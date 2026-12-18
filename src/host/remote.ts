/**
 * The Host Remote surface. Every method re-validates its wire arguments before
 * it touches configuration or the filesystem; the TypeScript types are only a
 * compile-time contract.
 */
import type { Context } from '@deepseek-ai/cordis'
import { Remote, TypertRemoteService } from '@deepseek-ai/dsh-typert-protocol'
import type {
  BulkImportResult, CatalogItem, HubSnapshot, InstallResult, McpEditDraft, MutationResult, ParsedMcpPreview, ProbeView,
  SkillContentView, UndoResult,
} from '../shared/types.js'
import { hubError } from '../shared/errors.js'
import { isAgentId, parseIndices, parseKeys, parseTarget, readOptionalString, readString } from '../shared/parse.js'
import type { DshMcpAdapter } from './dsh-mcp.js'
import type { DshSkillsAdapter } from './dsh-skills.js'
import type { ExternalSkillRemover } from './external-skills.js'
import type { InstallCoordinator } from './install.js'
import type { SnapshotBuilder } from './snapshot.js'
import type { UndoRegistry } from './undo.js'
import type { TrashBin } from './trash.js'

interface RemoteDeps {
  ctx: Context
  builder: SnapshotBuilder
  mcp: DshMcpAdapter
  skills: DshSkillsAdapter
  externalSkills: ExternalSkillRemover
  installs: InstallCoordinator
  undo: UndoRegistry
  trash: TrashBin
}

/** Namespace service mounted as `ctx.capabilityHub`. */
export class CapabilityHubRemote extends TypertRemoteService {
  private readonly deps: RemoteDeps
  private readonly watchers = new Set<() => void>()
  private readonly lifetime = new AbortController()

  constructor(ctx: Context, deps: RemoteDeps) {
    super(ctx, 'capabilityHub')
    this.deps = deps
  }

  private touch(): void {
    for (const notify of this.watchers) notify()
  }

  /** Read the current page state. */
  @Remote
  async snapshot(): Promise<HubSnapshot> {
    return this.deps.builder.build()
  }

  /**
   * Stream snapshots while they change.
   * @param signal - caller cancellation.
   * @returns the initial snapshot and every later revision.
   */
  @Remote({ mode: 'stream' })
  async *watch(signal: AbortSignal): AsyncIterable<HubSnapshot> {
    const lifetime = AbortSignal.any([signal, this.lifetime.signal])
    let dirty = true
    let wake: (() => void) | undefined
    const notify = (): void => {
      dirty = true
      const resolve = wake
      wake = undefined
      resolve?.()
    }
    this.watchers.add(notify)
    const interval = setInterval(notify, 2000)
    interval.unref?.()
    const managerAbort = new AbortController()
    const managerLoop = (async () => {
      try {
        for await (const views of this.deps.ctx.mcpManager.watch(managerAbort.signal)) {
          void views
          notify()
        }
      } catch {
        // The manager's watch ends when its service disposes.
      }
    })()
    const onAbort = (): void => { notify() }
    lifetime.addEventListener('abort', onAbort, { once: true })
    try {
      let last: string | undefined
      while (!lifetime.aborted) {
        if (!dirty) await new Promise<void>((resolve) => { wake = resolve })
        if (lifetime.aborted) break
        dirty = false
        await new Promise<void>((resolve) => {
          const timer = setTimeout(resolve, 100)
          timer.unref?.()
        })
        if (lifetime.aborted) break
        dirty = false
        let snapshot: HubSnapshot
        try {
          snapshot = await this.deps.builder.build()
        } catch {
          continue
        }
        if (snapshot.revision === last) continue
        last = snapshot.revision
        yield snapshot
      }
    } finally {
      this.watchers.delete(notify)
      lifetime.removeEventListener('abort', onAbort)
      clearInterval(interval)
      managerAbort.abort()
      await managerLoop.catch(() => {})
    }
  }

  /** Parse pasted configuration into a masked preview. */
  @Remote
  async parseMcpConfig(text: string): Promise<ParsedMcpPreview> {
    return this.deps.installs.parseMcpConfig(text)
  }

  /** Install selected preview items. */
  @Remote
  async installParsed(token: string, indices: number[]): Promise<InstallResult> {
    try {
      return await this.deps.installs.installParsed(readString(token, 'token', 128), parseIndices(indices))
    } finally {
      this.touch()
    }
  }

  /** Install one MCP server from the install dialog. */
  @Remote
  async installMcp(input: unknown): Promise<InstallResult> {
    try {
      return await this.deps.mcp.install(input)
    } finally {
      this.touch()
    }
  }

  /** Update one inserted MCP row. */
  @Remote
  async updateMcp(name: string, input: unknown): Promise<MutationResult> {
    try {
      return await this.deps.mcp.update(readString(name, 'name', 64), input)
    } finally {
      this.touch()
    }
  }

  /** Remove one inserted MCP row. */
  @Remote
  async removeMcp(name: string): Promise<MutationResult> {
    try {
      return await this.deps.mcp.remove(readString(name, 'name', 64))
    } finally {
      this.touch()
    }
  }

  /** Enable or disable one MCP row. */
  @Remote
  async setMcpEnabled(name: string, enabled: boolean): Promise<MutationResult> {
    if (typeof enabled !== 'boolean') throw hubError('capability-hub/invalid-input', 'enabled 必须是布尔值', { field: 'enabled' })
    try {
      return await this.deps.mcp.setEnabled(readString(name, 'name', 64), enabled)
    } finally {
      this.touch()
    }
  }

  /** Restart one MCP server. */
  @Remote
  async restartMcp(name: string): Promise<MutationResult> {
    try {
      return await this.deps.mcp.restart(readString(name, 'name', 64))
    } finally {
      this.touch()
    }
  }

  /** Probe one MCP server. */
  @Remote
  async probeMcp(name: string): Promise<ProbeView> {
    return this.deps.mcp.probe(readString(name, 'name', 64))
  }

  /** Read the edit draft of one inserted row. */
  @Remote
  async getMcpDraft(name: string): Promise<McpEditDraft> {
    return this.deps.mcp.draft(readString(name, 'name', 64))
  }

  /** Install one skill from a directory, file or Git URL. */
  @Remote
  async installSkill(input: unknown): Promise<InstallResult> {
    try {
      return await this.deps.skills.install(input)
    } finally {
      this.touch()
    }
  }

  /** Install one skill from an uploaded zip / tar.gz archive. */
  @Remote
  async installSkillArchive(input: unknown): Promise<InstallResult> {
    try {
      return await this.deps.skills.installArchive(input)
    } finally {
      this.touch()
    }
  }

  /**
   * Remove one skill. `dsh` removes the DSH copy unless it is bundled; any
   * other agent id removes that agent's user-installed skill files. Built-in
   * skill directories are refused.
   *
   * The parameter is named `agentScope` on purpose. SRC mode treats a
   * parameter named `agent` as the Agent lookup and rewrites its wire field
   * to `agentId`, which the page cannot satisfy with a plain agent id.
   */
  @Remote
  async removeSkill(name: string, agentScope?: string): Promise<MutationResult> {
    const skillName = readString(name, 'name', 64)
    const requested = readOptionalString(agentScope, 'agentScope', 32)?.trim() ?? ''
    const scope = requested.length === 0 ? 'dsh' : requested
    if (!isAgentId(scope)) throw hubError('capability-hub/invalid-input', '未知的 Agent', { field: 'agentScope' })
    try {
      return scope === 'dsh'
        ? await this.deps.skills.remove(skillName)
        : await this.deps.externalSkills.remove(scope, skillName)
    } finally {
      this.touch()
    }
  }

  /** Mask or unmask one skill. */
  @Remote
  async setSkillEnabled(name: string, enabled: boolean): Promise<MutationResult> {
    if (typeof enabled !== 'boolean') throw hubError('capability-hub/invalid-input', 'enabled 必须是布尔值', { field: 'enabled' })
    try {
      return await this.deps.skills.setEnabled(readString(name, 'name', 64), enabled)
    } finally {
      this.touch()
    }
  }

  /** Re-read one skill from disk. */
  @Remote
  async restartSkill(name: string): Promise<MutationResult> {
    try {
      return await this.deps.skills.restart(readString(name, 'name', 64))
    } finally {
      this.touch()
    }
  }

  /**
   * Read one skill's definition for the drawer.
   * `dsh` reads the copy under DSH. Any other agent reads the file still in
   * that agent's skill directory.
   */
  @Remote
  async getSkillContent(name: string, agent: string): Promise<SkillContentView> {
    const skillName = readString(name, 'name', 64)
    const scope = readString(agent, 'agent', 32)
    if (scope === 'dsh') return this.deps.skills.content(skillName)
    if (!isAgentId(scope)) throw hubError('capability-hub/invalid-input', '未知的 Agent', { field: 'agent' })
    return this.deps.externalSkills.content(scope, skillName)
  }

  /** List the local catalog. */
  @Remote
  async listCatalog(): Promise<CatalogItem[]> {
    return this.deps.installs.listCatalog()
  }

  /** Install catalog entries by name. */
  @Remote
  async installCatalog(names: string[]): Promise<BulkImportResult> {
    try {
      return await this.deps.installs.installCatalog(names)
    } finally {
      this.touch()
    }
  }

  /** Import external capabilities into DSH. */
  @Remote
  async importCapabilities(keys: string[], target: string): Promise<BulkImportResult> {
    try {
      return await this.deps.installs.importCapabilities(parseKeys(keys), parseTarget(target))
    } finally {
      this.touch()
    }
  }

  /** Put one recycle-bin item back. */
  @Remote
  async restoreTrash(id: string): Promise<MutationResult> {
    try {
      return await this.deps.trash.restore(readString(id, 'id', 80))
    } finally {
      this.touch()
    }
  }

  /** Delete one recycle-bin item permanently. */
  @Remote
  async discardTrash(id: string): Promise<MutationResult> {
    try {
      return await this.deps.trash.discard(readString(id, 'id', 80))
    } finally {
      this.touch()
    }
  }

  /** Redeem one undo token. */
  @Remote
  async undo(token: string): Promise<UndoResult> {
    try {
      const status = await this.deps.undo.undo(readString(token, 'token', 128))
      return { status }
    } finally {
      this.touch()
    }
  }

  /** Force the next observation to rebuild and wake every watcher. */
  @Remote
  async refresh(): Promise<void> {
    try {
      await this.deps.skills.refresh()
    } catch {
      // An unreadable registry surfaces on the next page build.
    }
    this.touch()
  }

  /** End every stream and watcher; called from the plugin's disposal effect. */
  dispose(): void {
    this.lifetime.abort(new Error('capability-hub disposed'))
    this.watchers.clear()
  }
}
