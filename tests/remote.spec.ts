/**
 * Remote contract: wire arguments are re-validated, mutations wake watchers and
 * the snapshot stream is revision-deduplicated and cancellable.
 */
import { describe, expect, it, vi } from 'vitest'
import { CapabilityHubRemote } from '../src/host/remote.js'
import type { HubSnapshot } from '../src/shared/types.js'

function snapshot(revision: string): HubSnapshot {
  return {
    revision,
    generatedAt: 1,
    profilePatchPath: '/tmp/cordis.patch.yml',
    agents: [],
    items: [],
    activity: [],
    trash: [],
    warnings: [],
    bridgeMissingCount: 0,
    credentialsAvailable: false,
  }
}

function remoteWith(overrides: Record<string, unknown> = {}) {
  const remote = Object.create(CapabilityHubRemote.prototype) as CapabilityHubRemote
  const deps = {
    ctx: { mcpManager: { watch: async function* () {} } },
    builder: { build: vi.fn(async () => snapshot('r1')) },
    mcp: {
      install: vi.fn(async () => ({ ok: true })),
      update: vi.fn(async () => ({ ok: true })),
      remove: vi.fn(async () => ({ ok: true })),
      setEnabled: vi.fn(async () => ({ ok: true })),
      restart: vi.fn(async () => ({ ok: true })),
      probe: vi.fn(async () => ({})),
      draft: vi.fn(async () => ({})),
    },
    skills: {
      install: vi.fn(async () => ({ ok: true })),
      remove: vi.fn(async () => ({ ok: true })),
      setEnabled: vi.fn(async () => ({ ok: true })),
      content: vi.fn(async () => ({})),
      refresh: vi.fn(async () => {}),
    },
    installs: {
      parseMcpConfig: vi.fn(async () => ({})),
      installParsed: vi.fn(async () => ({})),
      listCatalog: vi.fn(async () => []),
      installCatalog: vi.fn(async () => ({})),
      importCapabilities: vi.fn(async () => ({})),
    },
    undo: { undo: vi.fn(async () => 'ok') },
    ...overrides,
  }
  Object.assign(remote, {
    deps,
    watchers: new Set<() => void>(),
    lifetime: new AbortController(),
  })
  return { remote, deps }
}

describe('Remote contract', () => {
  it('delegates snapshot and refreshes watchers after mutations', async () => {
    const { remote, deps } = remoteWith()
    const listener = vi.fn()
    ;(remote as unknown as { watchers: Set<() => void> }).watchers.add(listener)
    expect(await remote.snapshot()).toMatchObject({ revision: 'r1' })
    await remote.updateMcp('github', { name: 'github' })
    expect(deps.mcp.update).toHaveBeenCalledWith('github', { name: 'github' })
    expect(listener).toHaveBeenCalled()
    await remote.refresh()
    expect(deps.skills.refresh).toHaveBeenCalled()
    expect(listener).toHaveBeenCalledTimes(2)
  })

  it('rejects malformed wire arguments before touching adapters', async () => {
    const { remote, deps } = remoteWith()
    await expect(remote.updateMcp(123 as never, {})).rejects.toThrow(/name/)
    await expect(remote.removeMcp('x'.repeat(65))).rejects.toThrow(/name/)
    await expect(remote.setMcpEnabled('github', 'yes' as never)).rejects.toThrow(/enabled/)
    await expect(remote.setSkillEnabled('review', 1 as never)).rejects.toThrow(/enabled/)
    await expect(remote.undo(5 as never)).rejects.toThrow(/token/)
    expect(deps.mcp.update).not.toHaveBeenCalled()
    expect(deps.undo.undo).not.toHaveBeenCalled()
  })

  it('streams each revision once and stops on abort', async () => {
    const { remote, deps } = remoteWith()
    let revision = 0
    deps.builder.build = vi.fn(async () => snapshot(`r${++revision}`))
    const abort = new AbortController()
    const iterator = remote.watch(abort.signal)[Symbol.asyncIterator]()
    const first = await iterator.next()
    expect(first.value?.revision).toBe('r1')
    await remote.refresh()
    const second = await iterator.next()
    expect(second.value?.revision).toBe('r2')
    abort.abort()
    await iterator.next()
    expect(await iterator.next()).toMatchObject({ done: true })
  })
})
