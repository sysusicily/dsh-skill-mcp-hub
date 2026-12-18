/**
 * Client store tests: stream lifecycle, debounced search, view state, optimistic
 * toggles with rollback, uninstall + undo toasts, and the dsh-only guard.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  HubStore, TOAST_MS, bulkError, bulkSummary, selectSelected, selectStats, selectVisible,
  type HubState,
} from '../src/shell/store.js'
import type { HubApi } from '../src/shell/api.js'
import { DEFAULT_FILTER } from '../src/shared/filter.js'
import type { CapabilityItem, HubSnapshot, InstallResult, MutationResult } from '../src/shared/types.js'

function item(key: string, name: string, patch: Partial<CapabilityItem> = {}): CapabilityItem {
  const kind = key.startsWith('skill:') ? 'skill' : 'mcp'
  return {
    key,
    kind,
    name,
    description: '',
    status: kind === 'skill' ? 'enabled' : 'connected',
    source: 'user-dsh',
    sourceLabel: 'DSH · Profile Patch',
    owner: 'dsh',
    target: '/bin/x',
    tools: [],
    toolCountKnown: true,
    redactedFields: [],
    needsCredential: false,
    installedScopes: ['dsh'],
    managed: { canEdit: true, canToggle: true, canRestart: true, canRemove: true },
    ...patch,
  }
}

function snapshot(items: CapabilityItem[]): HubSnapshot {
  return {
    revision: 'r1',
    generatedAt: 1,
    agents: [{ id: 'dsh', name: 'DeepSeek Harness', short: 'DSH', color: '#000', sub: '', root: '', writable: true, available: true }],
    items,
    activity: [],
    trash: [],
    bridgeMissingCount: 0,
    warnings: [],
    credentialsAvailable: true,
  }
}

interface FakeApi extends HubApi {
  snapshotValue: HubSnapshot
  mutations: Array<[string, ...unknown[]]>
  undoCalls: string[]
  undoResult: 'undone' | 'expired' | 'unknown'
}

function fakeApi(initial: HubSnapshot): FakeApi {
  const api: FakeApi = {
    snapshotValue: initial,
    mutations: [],
    undoCalls: [],
    undoResult: 'undone',
    async snapshot() { return api.snapshotValue },
    watch() {
      async function* stream() {
        yield api.snapshotValue
        await new Promise<void>(() => {})
      }
      const iterator = stream()
      return Object.assign(iterator, { dispose: () => { void iterator.return?.(undefined) } })
    },
    async parseMcpConfig() { return { token: 't', items: [], warnings: [] } },
    async installParsed(token, indices) {
      api.mutations.push(['installParsed', token, indices])
      return { items: [{ key: 'mcp:a', name: 'a', ok: true }] }
    },
    async installMcp(input) {
      api.mutations.push(['installMcp', input])
      return { items: [] }
    },
    async updateMcp(name, input) {
      api.mutations.push(['updateMcp', name, input])
      return { ok: true }
    },
    async removeMcp(name) {
      api.mutations.push(['removeMcp', name])
      return { ok: true, message: `已移除「${name}」`, undoToken: 'undo-mcp' }
    },
    async setMcpEnabled(name, enabled) {
      api.mutations.push(['setMcpEnabled', name, enabled])
      return { ok: true }
    },
    async restartMcp(name) {
      api.mutations.push(['restartMcp', name])
      return { ok: true, message: `已重启「${name}」` }
    },
    async probeMcp() { return { ok: true, tools: [], toolCount: 0, durationMs: 0 } },
    async getMcpDraft(name) { return { name, transport: 'stdio', config: {}, credentialFields: [], hasStoredSecrets: false } },
    async installSkill(input) {
      api.mutations.push(['installSkill', input])
      return { items: [{ key: 'skill:x', name: 'x', ok: true }] }
    },
    async installSkillArchive(input) {
      api.mutations.push(['installSkillArchive', input])
      return { items: [{ key: 'skill:x', name: 'x', ok: true }] }
    },
    async removeSkill(name, agent = 'dsh') {
      api.mutations.push(['removeSkill', name, agent])
      return { ok: true, message: `已卸载「${name}」`, undoToken: 'undo-skill' }
    },
    async setSkillEnabled(name, enabled) {
      api.mutations.push(['setSkillEnabled', name, enabled])
      return { ok: true }
    },
    async restartSkill(name) {
      api.mutations.push(['restartSkill', name])
      return { ok: true, message: `已刷新「${name}」` }
    },
    async getSkillContent(name) { return { name, description: '', markdown: '', truncated: false } },
    async listCatalog() { return [] },
    async installCatalog(names) {
      api.mutations.push(['installCatalog', names])
      return { items: [], requested: names.length, installed: 0, skipped: 0, failed: 0 }
    },
    async importCapabilities(keys, target) {
      api.mutations.push(['importCapabilities', keys, target])
      return {
        items: keys.map(key => ({ key, name: key, ok: true })),
        requested: keys.length, installed: keys.length, skipped: 0, failed: 0,
      }
    },
    async restoreTrash(id) {
      api.mutations.push(['restoreTrash', id])
      return { ok: true, message: `已恢复「${id}」` }
    },
    async discardTrash(id) {
      api.mutations.push(['discardTrash', id])
      return { ok: true, message: `已从回收站删除「${id}」` }
    },
    async undo(token) {
      api.undoCalls.push(token)
      return { status: api.undoResult, message: '已撤销' }
    },
    async refresh() { api.mutations.push(['refresh']) },
  }
  return api
}

interface Deferred<T> { promise: Promise<T>; resolve(value: T): void; reject(error: unknown): void }

function deferred<T>(): Deferred<T> {
  let resolve!: (value: T) => void
  let reject!: (error: unknown) => void
  const promise = new Promise<T>((res, rej) => { resolve = res; reject = rej })
  return { promise, resolve, reject }
}

async function liveStore(api: FakeApi, items?: CapabilityItem[]): Promise<HubStore> {
  if (items !== undefined) api.snapshotValue = snapshot(items)
  const store = new HubStore(api)
  store.start()
  await vi.waitFor(() => { expect(store.getState().connection).toBe('live') })
  return store
}

describe('HubStore stream and view state', () => {
  let stores: HubStore[] = []

  beforeEach(() => { vi.useFakeTimers({ shouldAdvanceTime: true }) })
  afterEach(() => {
    for (const store of stores) store.dispose()
    stores = []
    vi.useRealTimers()
  })

  it('loads the first snapshot from the watch stream', async () => {
    const api = fakeApi(snapshot([]))
    const store = await liveStore(api)
    stores.push(store)
    expect(store.getState().snapshot?.revision).toBe('r1')
    expect(store.getState().error).toBeNull()
  })

  it('reloads on demand and records errors', async () => {
    const api = fakeApi(snapshot([]))
    const store = await liveStore(api)
    stores.push(store)
    api.snapshotValue = { ...snapshot([]), revision: 'r2' }
    await store.reload()
    expect(store.getState().snapshot?.revision).toBe('r2')

    api.snapshot = async () => { throw new Error('boom') }
    await store.reload()
    expect(store.getState().error).toBe('boom')
    expect(store.getState().snapshot?.revision).toBe('r2')
  })

  it('debounces search by 120ms and clears it', async () => {
    const api = fakeApi(snapshot([
      item('mcp:github', 'GitHub'),
      item('mcp:linear', 'Linear'),
    ]))
    const store = await liveStore(api)
    stores.push(store)
    store.setType('mcp')
    store.setQuery('git')
    expect(store.getState().queryDraft).toBe('git')
    expect(store.getState().filter.query).toBe('')
    expect(selectVisible(store.getState()).map(entry => entry.name)).toEqual(['GitHub', 'Linear'])

    await vi.advanceTimersByTimeAsync(119)
    expect(store.getState().filter.query).toBe('')
    await vi.advanceTimersByTimeAsync(1)
    expect(store.getState().filter.query).toBe('git')
    expect(selectVisible(store.getState()).map(entry => entry.name)).toEqual(['GitHub'])

    store.setQuery('lin')
    store.clearFilters()
    await vi.advanceTimersByTimeAsync(200)
    expect(store.getState().queryDraft).toBe('')
    // Clearing the filters keeps the open MCP/Skill tab.
    expect(store.getState().filter).toEqual({ ...DEFAULT_FILTER, type: 'mcp', scope: 'dsh' })
  })

  it('rescans quietly when the view changes and keeps the current snapshot on screen', async () => {
    const api = fakeApi(snapshot([item('skill:review', 'Review')]))
    const store = await liveStore(api)
    stores.push(store)
    api.snapshotValue = {
      ...snapshot([item('skill:review', 'Review'), item('skill:linked', 'linked')]),
      revision: 'r2',
    }
    store.setScope('other')
    expect(store.getState().snapshot?.revision).toBe('r1')
    expect(store.getState().connection).toBe('live')
    await vi.waitFor(() => { expect(store.getState().snapshot?.revision).toBe('r2') })
    expect(store.getState().snapshot?.items.map(entry => entry.name)).toEqual(['Review', 'linked'])
    expect(api.mutations.some(entry => entry[0] === 'refresh')).toBe(true)
  })

  it('keeps view state through filters and closes the drawer on navigation', async () => {
    const api = fakeApi(snapshot([
      item('mcp:github', 'GitHub', { installedScopes: ['dsh', 'cursor'] }),
      item('mcp:linear', 'Linear', { installedScopes: ['cursor'], owner: 'cursor', status: 'configured' }),
      item('skill:review', 'Review'),
    ]))
    const store = await liveStore(api)
    stores.push(store)
    store.setType('mcp')
    store.openItem('mcp:github')
    expect(store.getState().drawerOpen).toBe(true)
    expect(selectSelected(store.getState())?.name).toBe('GitHub')

    store.setAgent('cursor')
    expect(store.getState().filter.agent).toBe('cursor')
    expect(store.getState().drawerOpen).toBe(false)
    expect(store.getState().selectedKey).toBeNull()

    store.setScope('other')
    expect(store.getState().filter).toMatchObject({ scope: 'other', agent: 'all', status: 'all' })
    expect(selectVisible(store.getState()).map(entry => entry.name)).toEqual(['GitHub', 'Linear'])
    store.setType('mcp')
    store.setStatus('configured')
    store.setSort('name')
    store.setBridge('both')
    store.setListView('grid')
    expect(store.getState()).toMatchObject({
      listView: 'grid',
      filter: { scope: 'other', type: 'mcp', status: 'configured', sort: 'name', bridge: 'both' },
    })
    expect(selectStats(store.getState()).map(card => card.label)).toEqual(['MCP 服务器', '已配置', 'Skill', '待引入'])
  })

  it('closes modal before drawer on Escape', async () => {
    const api = fakeApi(snapshot([item('mcp:a', 'A')]))
    const store = await liveStore(api)
    stores.push(store)
    store.openItem('mcp:a')
    store.openActivity()
    store.escape()
    expect(store.getState().modal).toBeNull()
    expect(store.getState().drawerOpen).toBe(true)
    store.escape()
    expect(store.getState().drawerOpen).toBe(false)
  })

  it('tracks drawer tab and modal states independently', async () => {
    const api = fakeApi(snapshot([]))
    const store = await liveStore(api)
    stores.push(store)
    store.openInstall()
    expect(store.getState().modal).toEqual({ kind: 'install' })
    expect(store.getState()).toMatchObject({ installKind: 'skill', installTab: 'skill' })
    store.setInstallTab('catalog')
    expect(store.getState().installTab).toBe('catalog')
    store.setInstallKind('mcp')
    expect(store.getState()).toMatchObject({ installKind: 'mcp', installTab: 'catalog' })
    store.setInstallTab('paste')
    store.setInstallKind('skill')
    expect(store.getState()).toMatchObject({ installKind: 'skill', installTab: 'skill' })
    store.openInstallTab('discover', 'mcp:a')
    expect(store.getState()).toMatchObject({ installKind: 'mcp', installTab: 'discover', modal: { kind: 'install', only: 'mcp:a' } })
    store.closeModal()
    store.openUninstall('mcp:a')
    expect(store.getState().modal).toEqual({ kind: 'uninstall', key: 'mcp:a' })
    store.openTrash()
    expect(store.getState().modal).toEqual({ kind: 'trash' })
  })
})

describe('HubStore mutations', () => {
  let stores: HubStore[] = []
  beforeEach(() => { vi.useFakeTimers({ shouldAdvanceTime: true }) })
  afterEach(() => {
    for (const store of stores) store.dispose()
    stores = []
    vi.useRealTimers()
  })

  it('optimistically disables and restores the snapshot after success', async () => {
    const api = fakeApi(snapshot([item('mcp:github', 'GitHub')]))
    const store = await liveStore(api)
    stores.push(store)
    const gate = deferred<MutationResult>()
    api.setMcpEnabled = async (name, enabled) => {
      api.mutations.push(['setMcpEnabled', name, enabled])
      return gate.promise
    }
    const pending = store.toggle('mcp:github')
    expect(store.getState().pending.has('mcp:github')).toBe(true)
    expect(store.getState().snapshot?.items[0]?.status).toBe('disabled')

    gate.resolve({ ok: true, undoToken: 'undo-1', application: 'restart-required', message: '需要重启' })
    await pending
    expect(store.getState().pending.has('mcp:github')).toBe(false)
    expect(store.getState().snapshot?.items[0]?.status).toBe('connected')
    expect(store.getState().toasts.map(toast => toast.text)).toEqual(['已停用 GitHub', '需要重启'])
    expect(api.mutations.map(entry => entry[0])).toEqual(['setMcpEnabled', 'refresh'])
  })

  it('shows one toast when the host repeats the same toggle', async () => {
    const api = fakeApi(snapshot([item('skill:chao-go-sync', 'chao-go-sync')]))
    const store = await liveStore(api)
    stores.push(store)
    api.setSkillEnabled = async (name, enabled) => {
      api.mutations.push(['setSkillEnabled', name, enabled])
      return { ok: true, message: `已停用「${name}」`, undoToken: 'undo-skill' }
    }
    await store.toggle('skill:chao-go-sync')
    expect(store.getState().toasts.map(toast => toast.text)).toEqual(['已停用 chao-go-sync'])
    expect(store.getState().toasts[0]?.undoToken).toBe('undo-skill')
  })

  it('rolls status back when a toggle fails', async () => {
    const api = fakeApi(snapshot([item('mcp:github', 'GitHub')]))
    const store = await liveStore(api)
    stores.push(store)
    api.setMcpEnabled = async () => { throw new Error('host says no') }
    await store.toggle('mcp:github')
    expect(store.getState().snapshot?.items[0]?.status).toBe('connected')
    expect(store.getState().pending.size).toBe(0)
    expect(store.getState().toasts[0]?.text).toBe('host says no')
    expect(store.getState().toasts[0]?.tone).toBe('error')
  })

  it('does not write capabilities that are absent from DSH', async () => {
    const api = fakeApi(snapshot([
      item('mcp:linear', 'Linear', { installedScopes: ['cursor'], owner: 'cursor', status: 'configured' }),
    ]))
    const store = await liveStore(api)
    stores.push(store)
    await store.toggle('mcp:linear')
    expect(api.mutations).toEqual([])
    expect(store.getState().toasts[0]?.text).toBe('这项能力尚未安装到 DSH')
    expect(store.getState().toasts[0]?.tone).toBe('error')
  })

  it('ignores repeated clicks while pending', async () => {
    const api = fakeApi(snapshot([item('mcp:github', 'GitHub')]))
    const store = await liveStore(api)
    stores.push(store)
    const gate = deferred<MutationResult>()
    let calls = 0
    api.setMcpEnabled = async () => { calls += 1; return gate.promise }
    const first = store.toggle('mcp:github')
    await store.toggle('mcp:github')
    expect(calls).toBe(1)
    gate.resolve({ ok: true })
    await first
  })

  it('restarts an MCP server and shows connecting in the meantime', async () => {
    const api = fakeApi(snapshot([item('mcp:github', 'GitHub')]))
    const store = await liveStore(api)
    stores.push(store)
    const gate = deferred<MutationResult>()
    api.restartMcp = async (name) => { api.mutations.push(['restartMcp', name]); return gate.promise }
    const pending = store.restart(store.getState().snapshot!.items[0]!)
    expect(store.getState().snapshot?.items[0]?.status).toBe('connecting')
    gate.resolve({ ok: true, message: '已重启「GitHub」' })
    await pending
    expect(store.getState().snapshot?.items[0]?.status).toBe('connected')
    expect(store.getState().toasts[0]?.text).toBe('已重启「GitHub」')
  })

  it('refuses restart for read-only sources', async () => {
    const api = fakeApi(snapshot([
      item('mcp:github', 'GitHub', { managed: { canEdit: false, canToggle: false, canRestart: false, canRemove: false, readOnlyReason: 'external' } }),
    ]))
    const store = await liveStore(api)
    stores.push(store)
    await store.restart(store.getState().snapshot!.items[0]!)
    expect(api.mutations).toEqual([])
    expect(store.getState().toasts[0]?.text).toBe('只读来源，不能重启')
  })

  it('refreshes a skill without pretending it reconnects', async () => {
    const api = fakeApi(snapshot([item('skill:review', 'Review')]))
    const store = await liveStore(api)
    stores.push(store)
    const gate = deferred<MutationResult>()
    api.restartSkill = async (name) => { api.mutations.push(['restartSkill', name]); return gate.promise }
    const pending = store.restart(store.getState().snapshot!.items[0]!)
    expect(store.getState().snapshot?.items[0]?.status).toBe('enabled')
    gate.resolve({ ok: true, message: '已刷新「Review」' })
    await pending
    expect(api.mutations.map(entry => entry[0])).toEqual(['restartSkill', 'refresh'])
    expect(store.getState().toasts[0]?.text).toBe('已刷新「Review」')
    expect(store.getState().snapshot?.items[0]?.status).toBe('enabled')
  })

  it('saves an MCP draft and reports the Host message', async () => {
    const api = fakeApi(snapshot([item('mcp:github', 'GitHub')]))
    const store = await liveStore(api)
    stores.push(store)
    const draft = { name: 'github', transport: 'stdio', command: 'node' }
    await store.updateMcp('github', draft)
    expect(api.mutations.find(entry => entry[0] === 'updateMcp')).toEqual(['updateMcp', 'github', draft])
    expect(store.getState().toasts[0]?.text).toBe('已保存 github')

    api.updateMcp = async () => { throw new Error('bad config') }
    await expect(store.updateMcp('github', draft)).rejects.toThrow('bad config')
    expect(store.getState().toasts.at(-1)?.text).toBe('bad config')
  })

  it('tells the user a skill install is waiting for the watcher', async () => {
    const api = fakeApi(snapshot([]))
    const store = await liveStore(api)
    stores.push(store)
    api.installSkill = async (input) => {
      api.mutations.push(['installSkill', input])
      return { items: [{ key: 'skill:x', name: 'x', ok: true }], pendingRefresh: true }
    }
    await store.installSkill({ name: 'x', source: { kind: 'file', value: '/x.md' } })
    expect(store.getState().toasts.map(toast => toast.text)).toEqual(['已安装 1 项', '已安装，等待目录刷新后出现在列表'])
  })

  it('passes an uploaded archive to the Host and closes the dialog', async () => {
    const api = fakeApi(snapshot([]))
    const store = await liveStore(api)
    stores.push(store)
    store.openInstall()
    await store.installSkillArchive({ name: 'x', fileName: 'x.zip', data: 'UEsDBA==' })
    expect(api.mutations[0]).toEqual([
      'installSkillArchive',
      { name: 'x', fileName: 'x.zip', data: 'UEsDBA==' },
    ])
    expect(store.getState().modal).toBeNull()
    expect(store.getState().toasts[0]?.text).toBe('已安装 1 项')
  })

  it('removes after confirmation only when the item is writable', async () => {
    const api = fakeApi(snapshot([item('mcp:github', 'GitHub')]))
    const store = await liveStore(api)
    stores.push(store)
    store.openItem('mcp:github')
    store.openUninstall('mcp:github')
    await store.confirmRemove()
    expect(api.mutations.map(entry => entry[0])).toEqual(['removeMcp', 'refresh'])
    expect(store.getState().modal).toBeNull()
    expect(store.getState().drawerOpen).toBe(false)
    expect(store.getState().toasts[0]).toMatchObject({ text: '已移除「GitHub」', tone: 'ok', undoToken: 'undo-mcp' })
  })

  it('refuses uninstall for read-only sources and unknown keys', async () => {
    const api = fakeApi(snapshot([
      item('mcp:bundle', 'Bundle', { managed: { canEdit: false, canToggle: true, canRestart: true, canRemove: false } }),
    ]))
    const store = await liveStore(api)
    stores.push(store)
    store.openUninstall('mcp:bundle')
    await store.confirmRemove()
    expect(api.mutations).toEqual([])
    expect(store.getState().toasts[0]?.text).toContain('只读来源')

    store.openUninstall('mcp:missing')
    await store.confirmRemove()
    expect(store.getState().modal).toBeNull()
  })

  it('restores and permanently deletes recycle-bin items', async () => {
    const api = fakeApi(snapshot([]))
    const store = await liveStore(api)
    stores.push(store)
    store.openTrash()
    expect(store.getState().modal).toEqual({ kind: 'trash' })
    await store.restoreTrash('trash-1')
    await store.discardTrash('trash-2')
    expect(api.mutations.filter(entry => entry[0] !== 'refresh')).toEqual([
      ['restoreTrash', 'trash-1'],
      ['discardTrash', 'trash-2'],
    ])
    expect(store.getState().modal).toEqual({ kind: 'trash' })
    expect(store.getState().toasts.map(toast => toast.text)).toEqual(['已恢复「trash-1」', '已从回收站删除「trash-2」'])
  })

  it('uninstalls an external skill from its owner and blocks bundled skills', async () => {
    const api = fakeApi(snapshot([
      item('skill:review', 'review', {
        owner: 'cursor',
        installedScopes: ['cursor'],
        source: 'external',
        managed: { canEdit: false, canToggle: false, canRestart: false, canRemove: true, readOnlyReason: 'external' },
        skill: { modelInvocable: true, userInvocable: true, source: 'external', path: '/cursor/skills/review/SKILL.md' },
      }),
      item('skill:bundled', 'bundled', {
        source: 'bundled',
        sourceLabel: 'DSH · Bundled',
        managed: { canEdit: false, canToggle: true, canRestart: true, canRemove: false },
        skill: { modelInvocable: true, userInvocable: true, source: 'bundled' },
      }),
      item('skill:create-rule', 'create-rule', {
        owner: 'cursor',
        installedScopes: ['cursor'],
        removableScopes: [],
        sourceLabel: 'Cursor · 内置',
        managed: { canEdit: false, canToggle: false, canRestart: false, canRemove: false, readOnlyReason: 'builtin' },
        skill: { modelInvocable: true, userInvocable: true, source: 'builtin' },
      }),
      item('skill:project', 'dsh-responsive-ui', {
        source: 'project-agents',
        sourceLabel: 'AGENTS · Project',
        managed: { canEdit: false, canToggle: true, canRestart: true, canRemove: false },
        skill: {
          modelInvocable: true,
          userInvocable: true,
          source: 'project-agents',
          path: '/repo/.agents/skills/dsh-responsive-ui/SKILL.md',
        },
      }),
    ]))
    const store = await liveStore(api)
    stores.push(store)

    store.openUninstall('skill:review')
    await store.confirmRemove()
    expect(api.mutations[0]).toEqual(['removeSkill', 'review', 'cursor'])

    store.openUninstall('skill:bundled')
    await store.confirmRemove()
    expect(store.getState().toasts.at(-1)?.text).toBe('DSH Bundled 技能不能卸载')

    store.openUninstall('skill:project')
    await store.confirmRemove()
    expect(store.getState().toasts.at(-1)?.text).toBe('项目里的 Skill 不能卸载')

    store.openUninstall('skill:create-rule', 'cursor')
    await store.confirmRemove()
    expect(store.getState().toasts.at(-1)?.text).toBe('内置技能不能卸载')

    store.openUninstall('skill:review', 'claude')
    await store.confirmRemove()
    expect(store.getState().toasts.at(-1)?.text).toContain('没有安装')
  })

  it('installs a single external key and reports the bulk summary', async () => {
    const api = fakeApi(snapshot([
      item('mcp:linear', 'Linear', { installedScopes: ['cursor'], owner: 'cursor', status: 'configured' }),
    ]))
    const store = await liveStore(api)
    stores.push(store)
    await store.installKey('mcp:linear')
    expect(api.mutations[0]).toEqual(['importCapabilities', ['mcp:linear'], 'dsh'])
    expect(store.getState().toasts[0]?.text).toBe('已引入 1 项')
    expect(store.getState().pending.size).toBe(0)
  })

  it('installs all missing keys with progress and clears pending afterwards', async () => {
    const api = fakeApi(snapshot([]))
    const store = await liveStore(api)
    stores.push(store)
    let release!: () => void
    api.importCapabilities = async (keys, target) => {
      api.mutations.push(['importCapabilities', keys, target])
      await new Promise<void>((resolve) => { release = resolve })
      return {
        items: [
          { key: 'mcp:a', name: 'a', ok: true },
          { key: 'mcp:b', name: 'b', ok: false, skipped: true },
          { key: 'mcp:c', name: 'c', ok: false, error: 'boom' },
        ],
        requested: 3, installed: 1, skipped: 1, failed: 1,
      }
    }
    const pending = store.installAll(['mcp:a', 'mcp:b', 'mcp:c'])
    expect([...store.getState().pending]).toEqual(['mcp:a', 'mcp:b', 'mcp:c'])
    release()
    await pending
    expect(store.getState().pending.size).toBe(0)
    expect(store.getState().toasts[0]?.text).toBe('已引入 1 项 · 跳过 1 项 · 失败 1 项 · boom')
    expect(store.getState().toasts[0]?.tone).toBe('error')
  })

  it('reports an empty install-all and empty catalog selection', async () => {
    const api = fakeApi(snapshot([]))
    const store = await liveStore(api)
    stores.push(store)
    await store.installAll([])
    expect(store.getState().toasts[0]?.text).toBe('没有可引入的能力')
    await store.installCatalog([])
    expect(store.getState().toasts[1]?.text).toBe('请选择索引条目')
    expect(api.mutations).toEqual([])
  })

  it('installs parsed configs and closes the modal', async () => {
    const api = fakeApi(snapshot([]))
    const store = await liveStore(api)
    stores.push(store)
    store.openInstall()
    await store.installParsed('token', [0])
    expect(api.mutations[0]).toEqual(['installParsed', 'token', [0]])
    expect(store.getState().modal).toBeNull()
    expect(store.getState().toasts[0]?.text).toBe('已安装 1 项')

    api.installParsed = async () => { throw new Error('bad paste') }
    await expect(store.installParsed('t', [0])).rejects.toThrow('bad paste')
    expect(store.getState().toasts.some(toast => toast.text === 'bad paste')).toBe(true)
  })

  it('installs a skill and catalog batch through the API', async () => {
    const api = fakeApi(snapshot([]))
    const store = await liveStore(api)
    stores.push(store)
    store.openInstall()
    await store.installSkill({ name: 'x', source: { kind: 'file', value: '/x.md' } })
    expect(api.mutations[0]?.[0]).toBe('installSkill')
    expect(store.getState().modal).toBeNull()

    api.installCatalog = async (names) => {
      api.mutations.push(['installCatalog', names])
      return {
        items: [{ key: 'skill:x', name: 'x', ok: true }],
        undoToken: 'u', requested: 1, installed: 1, skipped: 0, failed: 0,
      }
    }
    await store.installCatalog(['x'])
    expect(api.mutations.some(entry => entry[0] === 'installCatalog')).toBe(true)
    expect(store.getState().toasts.some(toast => toast.text === '已安装 1 项')).toBe(true)
  })
})

describe('HubStore toasts and undo', () => {
  let stores: HubStore[] = []
  beforeEach(() => { vi.useFakeTimers({ shouldAdvanceTime: true }) })
  afterEach(() => {
    for (const store of stores) store.dispose()
    stores = []
    vi.useRealTimers()
  })

  it('auto dismisses after five seconds and keeps at most four', async () => {
    const api = fakeApi(snapshot([]))
    const store = await liveStore(api)
    stores.push(store)
    for (let index = 0; index < 6; index++) store.toast(`t${index}`)
    expect(store.getState().toasts.map(toast => toast.text)).toEqual(['t2', 't3', 't4', 't5'])
    await vi.advanceTimersByTimeAsync(TOAST_MS - 1)
    expect(store.getState().toasts).toHaveLength(4)
    await vi.advanceTimersByTimeAsync(1)
    expect(store.getState().toasts).toHaveLength(0)
  })

  it('redeems an undo token and reloads the snapshot', async () => {
    const api = fakeApi(snapshot([]))
    const store = await liveStore(api)
    stores.push(store)
    store.toast('removed', 'ok', 'undo-1')
    const id = store.getState().toasts[0]!.id
    api.snapshotValue = { ...snapshot([]), revision: 'r2' }
    await store.undo(id)
    expect(api.undoCalls).toEqual(['undo-1'])
    expect(store.getState().toasts.map(toast => toast.text)).toEqual(['已撤销'])
    expect(store.getState().snapshot?.revision).toBe('r2')
  })

  it('reports expired and unknown tokens', async () => {
    const api = fakeApi(snapshot([]))
    const store = await liveStore(api)
    stores.push(store)
    store.toast('a', 'ok', 'u1')
    api.undoResult = 'expired'
    await store.undo(store.getState().toasts[0]!.id)
    expect(store.getState().toasts[0]).toMatchObject({ text: '撤销已过期', tone: 'error' })

    api.undoResult = 'unknown'
    api.undo = async (token) => { api.undoCalls.push(token); return { status: 'unknown', message: '令牌已失效' } }
    store.toast('b', 'ok', 'u2')
    await store.undo(store.getState().toasts.at(-1)!.id)
    expect(store.getState().toasts.at(-1)?.text).toBe('令牌已失效')
  })

  it('ignores undo on a toast without a token', async () => {
    const api = fakeApi(snapshot([]))
    const store = await liveStore(api)
    stores.push(store)
    store.toast('plain')
    await store.undo(store.getState().toasts[0]!.id)
    expect(api.undoCalls).toEqual([])
    expect(store.getState().toasts).toHaveLength(1)
  })

  it('reports API errors during undo', async () => {
    const api = fakeApi(snapshot([]))
    const store = await liveStore(api)
    stores.push(store)
    store.toast('a', 'ok', 'u1')
    api.undo = async () => { throw new Error('lost') }
    await store.undo(store.getState().toasts[0]!.id)
    expect(store.getState().toasts[0]?.text).toBe('lost')
  })
})

describe('store helpers', () => {
  it('summarizes bulk results', () => {
    const result: InstallResult = {
      items: [
        { key: 'a', name: 'a', ok: true },
        { key: 'b', name: 'b', ok: false, skipped: true },
        { key: 'c', name: 'c', ok: false, error: 'bad' },
      ],
    }
    expect(bulkSummary(result, '已安装')).toBe('已安装 1 项 · 跳过 1 项 · 失败 1 项')
    expect(bulkError(result)).toBe('bad')
    expect(bulkSummary({ items: [] }, '已安装')).toBe('已安装 0 项')
    expect(bulkError({ items: [] })).toBeUndefined()
  })

  it('returns empty selectors before a snapshot arrives', () => {
    const state: HubState = {
      snapshot: null,
      connection: 'connecting',
      error: null,
      filter: DEFAULT_FILTER,
      queryDraft: '',
      listView: 'list',
      globalOpen: false,
      selectedKey: null,
      drawerOpen: false,
      drawerTab: 'overview',
      modal: null,
      installKind: 'mcp',
      installTab: 'paste',
      pending: new Set(),
      toasts: [],
    }
    expect(selectVisible(state)).toEqual([])
    expect(selectStats(state)).toEqual([])
    expect(selectSelected(state)).toBeUndefined()
  })
})
