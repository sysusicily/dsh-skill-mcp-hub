/**
 * One external store for the whole page. The Remote stream feeds snapshots in;
 * the page reads them with `useSyncExternalStore`; every mutation keeps a
 * pending key, an optimistic status and, where the Host offers one, a 5-second
 * undo toast.
 */
import type {
  AgentId, BulkImportResult, CapabilityItem, CapabilityKind, CapabilityStatus, CatalogItem,
  HubSnapshot, InstallItemResult, InstallResult, ParsedMcpPreview, SkillArchiveInstallInput, SkillInstallInput,
} from '../shared/types.js'
import { DEFAULT_FILTER, statsFor, visibleItems, type ViewFilter } from '../shared/filter.js'
import { STATUS_LABEL } from '../shared/status.js'
import type { HubApi } from './api.js'
import { canRemoveFrom, uninstallBlockedReason, uninstallTarget } from './view.js'

/** Which side panel the page shows. */
export type ListView = 'list' | 'grid'

/** Drawer tabs. */
export type DrawerTab = 'overview' | 'config' | 'scope' | 'tools'

/** Install dialog tabs. */
export type InstallTab = 'paste' | 'discover' | 'skill' | 'catalog'

/** Source tabs offered for each capability kind, first one is the default. */
export const INSTALL_TABS: Record<CapabilityKind, readonly InstallTab[]> = {
  mcp: ['paste', 'discover', 'catalog'],
  skill: ['skill', 'discover', 'catalog'],
}

/** Toast lifetime, matching the Host undo window. */
export const TOAST_MS = 5000

/** One visible toast. */
export interface Toast {
  id: number
  text: string
  undoToken?: string
  expiresAt: number
  tone: 'ok' | 'error'
}

/** The open dialog, if any. */
export type ModalState =
  | { kind: 'install'; only?: string }
  | { kind: 'uninstall'; key: string; agent?: AgentId }
  | { kind: 'activity' }
  | { kind: 'trash' }
  | null

/** Everything the page renders. */
export interface HubState {
  snapshot: HubSnapshot | null
  connection: 'connecting' | 'live' | 'offline'
  error: string | null
  filter: ViewFilter
  /** Immediate search-box value; `filter.query` follows after the debounce. */
  queryDraft: string
  listView: ListView
  /** Whether the DSH page's global band is open. Search reveals it without flipping this. */
  globalOpen: boolean
  selectedKey: string | null
  drawerOpen: boolean
  drawerTab: DrawerTab
  modal: ModalState
  installKind: CapabilityKind
  installTab: InstallTab
  pending: ReadonlySet<string>
  toasts: Toast[]
}

const INITIAL: HubState = {
  snapshot: null,
  connection: 'connecting',
  error: null,
  filter: { ...DEFAULT_FILTER },
  queryDraft: '',
  listView: 'list',
  globalOpen: false,
  selectedKey: null,
  drawerOpen: false,
  drawerTab: 'overview',
  modal: null,
  installKind: 'skill',
  installTab: 'skill',
  pending: new Set(),
  toasts: [],
}

/** Readable message from any thrown value. */
export function errorText(error: unknown): string {
  if (error instanceof Error && error.message.length > 0) return error.message
  return typeof error === 'string' && error.length > 0 ? error : '操作失败，请稍后重试'
}

/** One-line summary of a bulk result. */
export function bulkSummary(result: BulkImportResult | InstallResult, verb: string): string {
  const items = result.items
  const failed = items.filter(item => !item.ok && item.skipped !== true).length
  const skipped = items.filter(item => item.skipped === true).length
  const installed = items.filter(item => item.ok).length
  const parts = [`${verb} ${installed} 项`]
  if (skipped > 0) parts.push(`跳过 ${skipped} 项`)
  if (failed > 0) parts.push(`失败 ${failed} 项`)
  return parts.join(' · ')
}

/** The first error in a bulk result, for the toast detail. */
export function bulkError(result: BulkImportResult | InstallResult): string | undefined {
  return result.items.find(item => !item.ok && item.skipped !== true && item.error !== undefined)?.error
}

/** Host copy that only repeats the toggle the page already announces. */
function repeatsToggle(message: string | undefined, name: string, enabled: boolean): boolean {
  if (message === undefined) return false
  const verb = enabled ? '启用' : '停用'
  return message === `已${verb} ${name}` || message === `已${verb}「${name}」`
}

/** Best status after a successful toggle. */
function enabledStatus(item: CapabilityItem, enabled: boolean): CapabilityStatus {
  if (!enabled) return 'disabled'
  return item.kind === 'skill' ? 'enabled' : 'connected'
}

/** A store shared by the sidebar panel and the centre page. */
export class HubStore {
  private readonly api: HubApi
  private state: HubState = INITIAL
  private readonly listeners = new Set<() => void>()
  private disposed = false
  private started = false
  private stream: { dispose(): void } | undefined
  private retryTimer: ReturnType<typeof setTimeout> | undefined
  private queryTimer: ReturnType<typeof setTimeout> | undefined
  private toastSeq = 0
  private readonly toastTimers = new Map<number, ReturnType<typeof setTimeout>>()
  /** In-flight silent rescan started by a view switch. */
  private quietScan: Promise<void> | undefined
  private quietScanAgain = false

  constructor(api: HubApi) {
    this.api = api
  }

  readonly subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener)
    return () => {
      this.listeners.delete(listener)
    }
  }

  readonly getState = (): HubState => this.state

  private emit(): void {
    for (const listener of this.listeners) listener()
  }

  private patch(next: Partial<HubState>): void {
    this.state = { ...this.state, ...next }
    this.emit()
  }

  /** Start the snapshot stream. Repeated calls are inert. */
  start(): void {
    if (this.started || this.disposed) return
    this.started = true
    this.connect(0)
  }

  private connect(attempt: number): void {
    if (this.disposed) return
    this.patch({ connection: this.state.snapshot === null ? 'connecting' : 'live' })
    const consume = async (): Promise<void> => {
      const stream = this.api.watch()
      this.stream = stream
      for await (const snapshot of stream) {
        if (this.disposed) return
        this.patch({ snapshot, connection: 'live', error: null })
      }
      throw new Error('实时连接已断开')
    }
    void consume().catch((error: unknown) => {
      if (this.disposed) return
      this.patch({ connection: 'offline', error: errorText(error) })
      const delay = Math.min(1000 * 2 ** Math.min(attempt, 4), 8000)
      this.retryTimer = setTimeout(() => this.connect(attempt + 1), delay)
    })
  }

  /** Force an immediate reconnect after the page shows the offline bar. */
  reconnect(): void {
    if (this.disposed) return
    if (this.retryTimer !== undefined) {
      clearTimeout(this.retryTimer)
      this.retryTimer = undefined
    }
    this.stream?.dispose()
    this.stream = undefined
    this.connect(0)
  }

  /** Reload one snapshot now, independent of the stream. */
  async reload(): Promise<void> {
    try {
      const snapshot = await this.api.snapshot()
      if (!this.disposed) this.patch({ snapshot, connection: 'live', error: null })
    } catch (error) {
      if (!this.disposed) this.patch({ error: errorText(error) })
    }
  }

  dispose(): void {
    this.disposed = true
    this.stream?.dispose()
    this.stream = undefined
    if (this.retryTimer !== undefined) clearTimeout(this.retryTimer)
    if (this.queryTimer !== undefined) clearTimeout(this.queryTimer)
    this.quietScanAgain = false
    for (const timer of this.toastTimers.values()) clearTimeout(timer)
    this.toastTimers.clear()
    this.listeners.clear()
  }

  // ---------------------------------------------------------------- view state

  setScope(scope: ViewFilter['scope']): void {
    this.patch({
      filter: {
        ...this.state.filter,
        scope,
        agent: scope === 'other' ? 'all' : this.state.filter.agent,
        status: 'all',
      },
      selectedKey: null,
      drawerOpen: false,
      globalOpen: false,
    })
    this.scanQuietly()
  }

  setAgent(agent: AgentId | 'all'): void {
    this.patch({ filter: { ...this.state.filter, agent }, selectedKey: null, drawerOpen: false })
    this.scanQuietly()
  }

  setType(type: ViewFilter['type']): void {
    this.patch({ filter: { ...this.state.filter, type, status: 'all' } })
    this.scanQuietly()
  }

  /**
   * Rebuild the snapshot in the background. The current list stays on screen;
   * a later revision replaces it when the scan finds a change.
   */
  private scanQuietly(): void {
    if (this.disposed) return
    if (this.quietScan !== undefined) {
      this.quietScanAgain = true
      return
    }
    this.quietScan = this.runQuietScan()
  }

  private async runQuietScan(): Promise<void> {
    try {
      do {
        this.quietScanAgain = false
        try {
          await this.api.refresh()
        } catch {
          // The snapshot read below still runs; a failed wake-up is not fatal.
        }
        if (this.disposed) return
        await this.reload()
      } while (this.quietScanAgain && !this.disposed)
    } finally {
      this.quietScan = undefined
    }
  }

  setStatus(status: ViewFilter['status']): void {
    this.patch({ filter: { ...this.state.filter, status } })
  }

  setSort(sort: ViewFilter['sort']): void {
    this.patch({ filter: { ...this.state.filter, sort } })
  }

  setBridge(bridge: ViewFilter['bridge']): void {
    this.patch({ filter: { ...this.state.filter, bridge } })
  }

  /** 120ms debounce so typing does not filter the whole list per keystroke. */
  setQuery(text: string): void {
    this.patch({ queryDraft: text })
    if (this.queryTimer !== undefined) clearTimeout(this.queryTimer)
    this.queryTimer = setTimeout(() => {
      this.patch({ filter: { ...this.state.filter, query: text } })
    }, 120)
  }

  focusSearch(): void {
    const input = typeof document === 'undefined'
      ? null
      : document.querySelector<HTMLInputElement>('.dsh-skill-mcp-hub [data-ch-search]')
    input?.focus()
    input?.select()
  }

  clearFilters(): void {
    if (this.queryTimer !== undefined) clearTimeout(this.queryTimer)
    // The MCP/Skill tab is navigation, not a filter: clearing keeps it.
    this.patch({ queryDraft: '', filter: { ...this.state.filter, query: '', status: 'all' } })
  }

  setListView(view: ListView): void {
    this.patch({ listView: view })
  }

  /** Open or close the global capability band on the DSH page. */
  setGlobalOpen(open: boolean): void {
    this.patch({ globalOpen: open })
  }

  // -------------------------------------------------------------------- drawer

  openItem(key: string): void {
    this.patch({ selectedKey: key, drawerOpen: true, drawerTab: 'overview' })
  }

  closeDrawer(): void {
    // Keep `selectedKey` so the closing drawer still has content for its
    // 240ms exit transition; the next open replaces it.
    this.patch({ drawerOpen: false })
  }

  setDrawerTab(tab: DrawerTab): void {
    this.patch({ drawerTab: tab })
  }

  // -------------------------------------------------------------------- modals

  /** Opens on the page's current MCP/Skill tab, or on the kind of `only`. */
  openInstall(only?: string): void {
    const kind = this.installKindFor(only)
    this.patch({
      modal: { kind: 'install', ...(only === undefined ? {} : { only }) },
      installKind: kind,
      installTab: INSTALL_TABS[kind][0]!,
    })
  }

  openInstallTab(tab: InstallTab, only?: string): void {
    const kind = tab === 'paste' ? 'mcp' : tab === 'skill' ? 'skill' : this.installKindFor(only)
    this.patch({
      modal: { kind: 'install', ...(only === undefined ? {} : { only }) },
      installKind: kind,
      installTab: tab,
    })
  }

  setInstallKind(kind: CapabilityKind): void {
    if (kind === this.state.installKind) return
    const tab = this.state.installTab
    this.patch({
      installKind: kind,
      installTab: INSTALL_TABS[kind].includes(tab) ? tab : INSTALL_TABS[kind][0]!,
    })
  }

  setInstallTab(tab: InstallTab): void {
    this.patch({ installTab: tab })
  }

  private installKindFor(only: string | undefined): CapabilityKind {
    if (only?.startsWith('mcp:') === true) return 'mcp'
    if (only?.startsWith('skill:') === true) return 'skill'
    return this.state.filter.type
  }

  openUninstall(key: string, agent?: AgentId): void {
    this.patch({ modal: agent === undefined ? { kind: 'uninstall', key } : { kind: 'uninstall', key, agent } })
  }

  openActivity(): void {
    this.patch({ modal: { kind: 'activity' } })
  }

  openTrash(): void {
    this.patch({ modal: { kind: 'trash' } })
  }

  /** Put one recycle-bin item back and refresh the page. */
  async restoreTrash(id: string): Promise<void> {
    const key = `trash:${id}`
    if (this.isPending(key)) return
    this.patch({ pending: this.pendingWith(key, true) })
    try {
      const result = await this.api.restoreTrash(id)
      this.toast(result.message ?? '已恢复')
      await this.afterMutation()
    } catch (error) {
      this.toast(errorText(error), 'error')
    } finally {
      this.patch({ pending: this.pendingWith(key, false) })
    }
  }

  /** Delete one recycle-bin item permanently. */
  async discardTrash(id: string): Promise<void> {
    const key = `trash:${id}`
    if (this.isPending(key)) return
    this.patch({ pending: this.pendingWith(key, true) })
    try {
      const result = await this.api.discardTrash(id)
      this.toast(result.message ?? '已从回收站删除')
      await this.afterMutation()
    } catch (error) {
      this.toast(errorText(error), 'error')
    } finally {
      this.patch({ pending: this.pendingWith(key, false) })
    }
  }

  closeModal(): void {
    this.patch({ modal: null })
  }

  /** Esc closes the modal first, then the drawer. */
  escape(): void {
    if (this.state.modal !== null) {
      this.closeModal()
      return
    }
    if (this.state.drawerOpen) this.closeDrawer()
  }

  // -------------------------------------------------------------------- toasts

  toast(text: string, tone: 'ok' | 'error' = 'ok', undoToken?: string): void {
    const id = ++this.toastSeq
    const toast: Toast = {
      id,
      text,
      tone,
      ...(undoToken === undefined ? {} : { undoToken }),
      expiresAt: Date.now() + TOAST_MS,
    }
    this.patch({ toasts: [...this.state.toasts, toast].slice(-4) })
    const timer = setTimeout(() => {
      this.dismissToast(id)
    }, TOAST_MS)
    this.toastTimers.set(id, timer)
  }

  dismissToast(id: number): void {
    const timer = this.toastTimers.get(id)
    if (timer !== undefined) clearTimeout(timer)
    this.toastTimers.delete(id)
    this.patch({ toasts: this.state.toasts.filter(toast => toast.id !== id) })
  }

  async undo(toastId: number): Promise<void> {
    const toast = this.state.toasts.find(candidate => candidate.id === toastId)
    if (toast?.undoToken === undefined) return
    this.dismissToast(toastId)
    try {
      const result = await this.api.undo(toast.undoToken)
      if (result.status === 'undone') {
        this.toast(result.message ?? '已撤销')
      } else if (result.status === 'expired') {
        this.toast('撤销已过期', 'error')
      } else {
        this.toast(result.message ?? '撤销令牌已失效', 'error')
      }
    } catch (error) {
      this.toast(errorText(error), 'error')
    }
    await this.reload()
  }

  // --------------------------------------------------------------- mutations

  private isPending(key: string): boolean {
    return this.state.pending.has(key)
  }

  private pendingWith(key: string, active: boolean): ReadonlySet<string> {
    const next = new Set(this.state.pending)
    if (active) next.add(key)
    else next.delete(key)
    return next
  }

  private replaceItem(key: string, mutate: (item: CapabilityItem) => CapabilityItem): void {
    const snapshot = this.state.snapshot
    if (snapshot === null) return
    this.patch({
      snapshot: {
        ...snapshot,
        items: snapshot.items.map(item => (item.key === key ? mutate(item) : item)),
      },
    })
  }

  private itemOf(key: string): CapabilityItem | undefined {
    return this.state.snapshot?.items.find(item => item.key === key)
  }

  private async afterMutation(): Promise<void> {
    try {
      await this.api.refresh()
    } catch {
      // The watcher polls every 2s; a failed wake-up is not a business failure.
    }
    await this.reload()
  }

  private async toggleItem(item: CapabilityItem, enabled: boolean): Promise<void> {
    if (this.isPending(item.key)) return
    if (!item.installedScopes.includes('dsh')) {
      this.toast('这项能力尚未安装到 DSH', 'error')
      return
    }
    const previous = item.status
    this.patch({ pending: this.pendingWith(item.key, true) })
    this.replaceItem(item.key, current => ({ ...current, status: enabledStatus(current, enabled) }))
    try {
      const result = item.kind === 'skill'
        ? await this.api.setSkillEnabled(item.name, enabled)
        : await this.api.setMcpEnabled(item.name, enabled)
      const verb = enabled ? '已启用' : '已停用'
      const already = `「${item.name}」已经${enabled ? '启用' : '停用'}`
      if (result.message === already) {
        this.toast(result.message)
      } else {
        const echoed = repeatsToggle(result.message, item.name, enabled)
        const detail = echoed || result.message === undefined
          ? (result.application === 'restart-required' ? '需要重启后生效' : undefined)
          : result.message
        this.toast(`${verb} ${item.name}`, 'ok', result.undoToken)
        if (detail !== undefined && detail.length > 0) this.toast(detail)
      }
      await this.afterMutation()
    } catch (error) {
      this.replaceItem(item.key, current => ({ ...current, status: previous }))
      this.toast(errorText(error), 'error')
    } finally {
      this.patch({ pending: this.pendingWith(item.key, false) })
    }
  }

  async toggle(key: string): Promise<void> {
    const item = this.itemOf(key)
    if (item === undefined) return
    await this.toggleItem(item, item.status === 'disabled')
  }

  async restart(item: CapabilityItem): Promise<void> {
    if (this.isPending(item.key)) return
    if (!item.managed.canRestart) {
      this.toast(item.managed.readOnlyReason === 'external' ? '只读来源，不能重启' : '这个来源不支持重启', 'error')
      return
    }
    const previous = item.status
    this.patch({ pending: this.pendingWith(item.key, true) })
    // Skills have no process; a refresh keeps their status stable. MCP servers
    // show "connecting" until the manager reports the real state again.
    if (item.kind === 'mcp') {
      this.replaceItem(item.key, current => ({ ...current, status: 'connecting' }))
    }
    try {
      const result = item.kind === 'skill'
        ? await this.api.restartSkill(item.name)
        : await this.api.restartMcp(item.name)
      this.toast(result.message ?? (item.kind === 'skill' ? `已刷新 ${item.name}` : `已重启 ${item.name}`))
      await this.afterMutation()
    } catch (error) {
      if (item.kind === 'mcp') this.replaceItem(item.key, current => ({ ...current, status: previous }))
      this.toast(errorText(error), 'error')
    } finally {
      this.patch({ pending: this.pendingWith(item.key, false) })
    }
  }

  /** Remove one capability after the confirmation dialog. */
  async confirmRemove(): Promise<void> {
    const modal = this.state.modal
    if (modal?.kind !== 'uninstall') return
    const item = this.itemOf(modal.key)
    if (item === undefined) {
      this.closeModal()
      return
    }
    const agent = uninstallTarget(item, modal.agent)
    if (item.kind === 'mcp') {
      if (!item.installedScopes.includes('dsh') || !item.managed.canRemove) {
        this.closeModal()
        this.toast('这项能力由只读来源提供，无法在这里卸载', 'error')
        return
      }
    } else if (agent === 'dsh' && !item.managed.canRemove) {
      this.closeModal()
      const source = item.skill?.source ?? item.source
      const named = source === 'bundled' || source === 'project-dsh' || source === 'project-agents'
      this.toast(named ? uninstallBlockedReason(item) : '这项能力由只读来源提供，无法在这里卸载', 'error')
      return
    } else if (agent !== 'dsh' && !item.installedScopes.includes(agent)) {
      this.closeModal()
      this.toast('这项能力没有安装在所选 Agent 上', 'error')
      return
    } else if (item.kind === 'skill' && !canRemoveFrom(item, agent)) {
      this.closeModal()
      this.toast(uninstallBlockedReason(item, agent), 'error')
      return
    }
    if (this.isPending(item.key)) return
    this.patch({ pending: this.pendingWith(item.key, true) })
    try {
      const result = item.kind === 'skill'
        ? await this.api.removeSkill(item.name, agent)
        : await this.api.removeMcp(item.name)
      this.patch({ modal: null, drawerOpen: false, selectedKey: null })
      this.toast(result.message ?? `已卸载 ${item.name}`, 'ok', result.undoToken)
      await this.afterMutation()
    } catch (error) {
      this.toast(errorText(error), 'error')
    } finally {
      this.patch({ pending: this.pendingWith(item.key, false) })
    }
  }

  /** Install one external capability into DSH. */
  async installKey(key: string): Promise<void> {
    if (this.isPending(key)) return
    this.patch({ pending: this.pendingWith(key, true) })
    try {
      const result = await this.api.importCapabilities([key], 'dsh')
      this.reportBulk(result, '已引入')
      await this.afterMutation()
    } catch (error) {
      this.toast(errorText(error), 'error')
    } finally {
      this.patch({ pending: this.pendingWith(key, false) })
    }
  }

  /** Install every missing external capability. */
  async installAll(keys: string[]): Promise<void> {
    if (keys.length === 0) {
      this.toast('没有可引入的能力')
      return
    }
    const pending = new Set(this.state.pending)
    for (const key of keys) pending.add(key)
    this.patch({ pending })
    try {
      const result = await this.api.importCapabilities(keys, 'dsh')
      this.reportBulk(result, '已引入')
      await this.afterMutation()
    } catch (error) {
      this.toast(errorText(error), 'error')
    } finally {
      const next = new Set(this.state.pending)
      for (const key of keys) next.delete(key)
      this.patch({ pending: next })
    }
  }

  private reportBulk(result: BulkImportResult | InstallResult, verb: string): void {
    const text = bulkSummary(result, verb)
    const error = bulkError(result)
    this.toast(error === undefined ? text : `${text} · ${error}`, error === undefined ? 'ok' : 'error', result.undoToken)
  }

  async parseMcpConfig(text: string): Promise<ParsedMcpPreview> {
    return this.api.parseMcpConfig(text)
  }

  async installParsed(token: string, indices: number[]): Promise<void> {
    try {
      const result = await this.api.installParsed(token, indices)
      this.reportBulk(result, '已安装')
      this.patch({ modal: null })
      await this.afterMutation()
    } catch (error) {
      this.toast(errorText(error), 'error')
      throw error
    }
  }

  async installSkill(input: SkillInstallInput): Promise<void> {
    try {
      const result = await this.api.installSkill(input)
      this.reportBulk(result, '已安装')
      if (result.pendingRefresh === true) {
        this.toast('已安装，等待目录刷新后出现在列表')
      }
      this.patch({ modal: null })
      await this.afterMutation()
    } catch (error) {
      this.toast(errorText(error), 'error')
      throw error
    }
  }

  async installSkillArchive(input: SkillArchiveInstallInput): Promise<void> {
    try {
      const result = await this.api.installSkillArchive(input)
      this.reportBulk(result, '已安装')
      if (result.pendingRefresh === true) {
        this.toast('已安装，等待目录刷新后出现在列表')
      }
      this.patch({ modal: null })
      await this.afterMutation()
    } catch (error) {
      this.toast(errorText(error), 'error')
      throw error
    }
  }

  /** Read the editable draft of one inserted MCP row. */
  async mcpDraft(name: string) {
    return this.api.getMcpDraft(name)
  }

  async updateMcp(name: string, input: unknown): Promise<void> {
    try {
      const result = await this.api.updateMcp(name, input)
      this.toast(result.message ?? `已保存 ${name}`, 'ok', result.undoToken)
      await this.afterMutation()
    } catch (error) {
      this.toast(errorText(error), 'error')
      throw error
    }
  }

  async listCatalog(): Promise<CatalogItem[]> {
    return this.api.listCatalog()
  }

  async installCatalog(names: string[]): Promise<void> {
    if (names.length === 0) {
      this.toast('请选择索引条目', 'error')
      return
    }
    try {
      const result = await this.api.installCatalog(names)
      this.reportBulk(result, '已安装')
      await this.afterMutation()
    } catch (error) {
      this.toast(errorText(error), 'error')
    }
  }

  /**
   * Read one skill body for the drawer.
   * Omit `agent` (or pass `dsh`) to read the DSH copy. Another agent id reads
   * the file that still lives in that agent's directory.
   */
  async skillContent(name: string, agent?: AgentId) {
    return this.api.getSkillContent(name, agent ?? 'dsh')
  }
}

/** Visible items for one store state. */
export function selectVisible(state: HubState): CapabilityItem[] {
  return state.snapshot === null ? [] : visibleItems(state.snapshot.items, state.filter)
}

/** Statistics for one store state. */
export function selectStats(state: HubState) {
  return state.snapshot === null ? [] : statsFor(state.snapshot.items, state.filter)
}

/** Selected item, if the drawer can show one. */
export function selectSelected(state: HubState): CapabilityItem | undefined {
  if (state.selectedKey === null) return undefined
  return state.snapshot?.items.find(item => item.key === state.selectedKey)
}

export { STATUS_LABEL }
export type { InstallItemResult }
