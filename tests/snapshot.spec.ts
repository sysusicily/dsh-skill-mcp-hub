/**
 * Snapshot folding: DSH owns duplicate keys, external copies only add scopes,
 * the bridge count follows the fold, and the revision tracks content.
 */
import { describe, expect, it } from 'vitest'
import { SnapshotBuilder } from '../src/host/snapshot.js'
import type { ExternalScan } from '../src/host/interop/scan.js'
import type { CapabilityItem } from '../src/shared/types.js'

function mcp(key: string, name: string, patch: Partial<CapabilityItem> = {}): CapabilityItem {
  return {
    key: `mcp:${key}`,
    kind: 'mcp',
    name,
    description: '',
    status: 'connected',
    source: 'user-dsh',
    sourceLabel: 'DSH · Profile Patch',
    owner: 'dsh',
    target: 'x',
    tools: [],
    toolCountKnown: true,
    redactedFields: [],
    needsCredential: false,
    installedScopes: ['dsh'],
    managed: { canEdit: true, canToggle: true, canRestart: true, canRemove: true },
    ...patch,
  }
}

function skill(key: string, name: string, patch: Partial<CapabilityItem> = {}): CapabilityItem {
  return {
    ...mcp(key, name),
    key: `skill:${key}`,
    kind: 'skill',
    status: 'enabled',
    target: '/skills/x',
    skill: { modelInvocable: true, userInvocable: true, source: 'user-dsh' },
    ...patch,
  }
}

function externalScan(patch: Partial<ExternalScan> = {}): ExternalScan {
  return { mcp: [], skills: [], available: {}, warnings: [], ...patch }
}

function builder(scan: ExternalScan, options: { mcpItems?: CapabilityItem[]; skillItems?: CapabilityItem[]; warnings?: string[] } = {}) {
  const activity = {
    list: () => [],
    append: () => undefined,
  }
  const deps = {
    ctx: {} as never,
    mcp: {
      list: async () => ({ items: options.mcpItems ?? [], warnings: options.warnings ?? [] }),
      credentialsAvailable: true,
    },
    skills: {
      list: async () => ({ items: options.skillItems ?? [], warnings: [] }),
    },
    scanner: { scan: async () => scan },
    agentContext: { home: '/home/u', agentsHome: '/home/u/.agents', cwd: '/repo', extra: {} },
    activity,
    trash: { list: async () => [], problems: () => [] },
    profilePatchPath: '/profile/cordis.patch.yml',
  }
  return new SnapshotBuilder(deps as never)
}

describe('SnapshotBuilder', () => {
  it('keeps DSH as owner and merges external installed scopes', async () => {
    const snapshot = await builder(externalScan({
      mcp: [{
        agent: 'claude',
        file: '/home/u/.claude.json',
        server: { name: 'GitHub', transport: 'stdio', command: 'gh', env: { GITHUB_TOKEN: 'ghp_plain' } },
      }],
      skills: [{
        agent: 'cursor',
        skill: {
          name: 'review', description: 'external', path: '/home/u/.cursor/skills/review/SKILL.md',
          source: 'directory', modelInvocable: true, userInvocable: false, bodyExcerpt: 'body',
          mtime: 1, root: '/home/u/.cursor/skills',
        },
      }],
    }), {
      mcpItems: [mcp('github', 'GitHub', { toolCount: 3 })],
      skillItems: [skill('review', 'review')],
    }).build()

    expect(snapshot.items).toHaveLength(2)
    const github = snapshot.items.find(entry => entry.key === 'mcp:github')
    expect(github?.owner).toBe('dsh')
    expect(github?.installedScopes).toEqual(['dsh', 'claude'])
    expect(github?.sourceLabel).toBe('DSH · Profile Patch')
    const review = snapshot.items.find(entry => entry.key === 'skill:review')
    expect(review?.owner).toBe('dsh')
    expect(review?.installedScopes).toEqual(['dsh', 'cursor'])
    expect(review?.target).toBe('/skills/x')
    expect(review?.skillPlaces).toEqual([
      expect.objectContaining({ agent: 'dsh', target: '/skills/x' }),
      expect.objectContaining({ agent: 'cursor', target: '/home/u/.cursor/skills/review/SKILL.md' }),
    ])
    expect(snapshot.bridgeMissingCount).toBe(0)
  })

  it('adds external-only capabilities with masked read-only views', async () => {
    const snapshot = await builder(externalScan({
      mcp: [{
        agent: 'claude',
        file: '/home/u/.claude.json',
        server: {
          name: 'remote', transport: 'streamable-http', url: 'https://user:pass@example.com/mcp?token=abc',
          headers: { Authorization: 'Bearer x' },
        },
      }],
      skills: [{
        agent: 'opencode',
        skill: {
          name: 'helper', description: '', path: '/home/u/.config/opencode/skills/helper/SKILL.md',
          source: 'file', modelInvocable: true, userInvocable: true, bodyExcerpt: 'help',
          mtime: 1, root: '/home/u/.config/opencode/skills',
        },
      }],
      available: { claude: true, opencode: true },
    })).build()

    const remote = snapshot.items.find(entry => entry.key === 'mcp:remote')
    expect(remote).toMatchObject({
      owner: 'claude',
      status: 'configured',
      sourceLabel: 'Claude Code',
      toolCountKnown: false,
      installedScopes: ['claude'],
      managed: { canEdit: false, canToggle: false, canRestart: false, canRemove: false, readOnlyReason: 'external' },
    })
    expect(remote?.target).not.toContain('pass')
    expect(remote?.target).not.toContain('token=abc')
    expect(remote?.redactedFields).toEqual(expect.arrayContaining(['url', 'headers.Authorization']))
    expect(remote?.config).not.toEqual(expect.objectContaining({ headers: { Authorization: 'Bearer x' } }))

    const helper = snapshot.items.find(entry => entry.key === 'skill:helper')
    expect(helper?.description).toBe('未提供描述')
    expect(helper?.managed.canRemove).toBe(true)
    expect(helper?.removableScopes).toEqual(['opencode'])
    expect(helper?.skill?.source).toBe('external')
    expect(snapshot.bridgeMissingCount).toBe(2)
    expect(snapshot.agents.find(agent => agent.id === 'claude')?.available).toBe(true)
    expect(snapshot.agents.find(agent => agent.id === 'cursor')?.available).toBe(false)
  })

  it('keeps a project skill of another agent read-only', async () => {
    const snapshot = await builder(externalScan({
      skills: [{
        agent: 'claude',
        skill: {
          name: 'local', description: '', path: '/repo/.claude/skills/local/SKILL.md',
          source: 'directory', modelInvocable: true, userInvocable: true, bodyExcerpt: '',
          mtime: 1, root: '/repo/.claude/skills',
        },
      }],
    })).build()
    const local = snapshot.items.find(entry => entry.key === 'skill:local')
    expect(local?.managed.canRemove).toBe(false)
    expect(local?.removableScopes).toEqual([])
    expect(local?.managed.readOnlyReason).toBe('project')
  })

  it('locks product built-in skills and still allows the user-installed copy', async () => {
    const skillFile = (
      agent: 'cursor' | 'antigravity' | 'codex',
      name: string,
      root: string,
    ) => ({
      agent,
      skill: {
        name, description: '', path: `${root}/${name}/SKILL.md`,
        source: 'directory' as const, modelInvocable: true, userInvocable: true, bodyExcerpt: '',
        mtime: 1, root,
      },
    })
    const snapshot = await builder(externalScan({
      skills: [
        skillFile('cursor', 'create-rule', '/home/u/.cursor/skills-cursor'),
        skillFile('cursor', 'review', '/home/u/.cursor/skills'),
        skillFile('antigravity', 'review', '/home/u/.gemini/antigravity/builtin/skills'),
        skillFile('codex', 'skill-creator', '/home/u/.codex/skills/.system'),
      ],
    })).build()

    const builtin = snapshot.items.find(entry => entry.key === 'skill:create-rule')
    expect(builtin?.sourceLabel).toBe('Cursor · 内置')
    expect(builtin?.skill?.source).toBe('builtin')
    expect(builtin?.managed).toMatchObject({ canRemove: false, readOnlyReason: 'builtin' })
    expect(builtin?.removableScopes).toEqual([])

    const system = snapshot.items.find(entry => entry.key === 'skill:skill-creator')
    expect(system?.sourceLabel).toBe('Codex CLI · 内置')
    expect(system?.managed.canRemove).toBe(false)

    const review = snapshot.items.find(entry => entry.key === 'skill:review')
    expect(review?.owner).toBe('cursor')
    expect(review?.managed.canRemove).toBe(true)
    expect(review?.removableScopes).toEqual(['cursor'])
    expect(review?.installedScopes).toEqual(['cursor', 'antigravity'])
    expect(review?.skillPlaces?.find(place => place.agent === 'antigravity')?.skill?.source).toBe('builtin')
  })

  it('labels skills scanned from the global ~/.agents root as 全局', async () => {
    const snapshot = await builder(externalScan({
      skills: [{
        agent: 'antigravity',
        skill: {
          name: 'browser-act', description: '', path: '/home/u/.agents/skills/browser-act/SKILL.md',
          source: 'directory', modelInvocable: true, userInvocable: true, bodyExcerpt: '',
          mtime: 1, root: '/home/u/.agents/skills',
        },
      }],
    })).build()
    const item = snapshot.items.find(entry => entry.key === 'skill:browser-act')
    expect(item?.sourceLabel).toBe('全局')
    expect(item?.owner).toBe('antigravity')
  })

  it('folds duplicates contributed by two external agents without losing scopes', async () => {
    const snapshot = await builder(externalScan({
      mcp: [
        { agent: 'claude', file: '/claude.json', server: { name: 'same', transport: 'stdio', command: 'x' } },
        { agent: 'cursor', file: '/cursor.json', server: { name: 'Same', transport: 'stdio', command: 'x' } },
      ],
      skills: [
        {
          agent: 'claude',
          skill: {
            name: 'dup', description: '', path: '/a', source: 'file', modelInvocable: true,
            userInvocable: true, bodyExcerpt: '', mtime: 1, root: '/a',
          },
        },
        {
          agent: 'cursor',
          skill: {
            name: 'dup', description: '', path: '/b', source: 'file', modelInvocable: true,
            userInvocable: true, bodyExcerpt: '', mtime: 1, root: '/b',
          },
        },
      ],
    })).build()

    expect(snapshot.items).toHaveLength(2)
    expect(snapshot.items.find(entry => entry.key === 'mcp:same')?.installedScopes).toEqual(['claude', 'cursor'])
    expect(snapshot.items.find(entry => entry.key === 'mcp:same')?.skillPlaces).toBeUndefined()
    const dup = snapshot.items.find(entry => entry.key === 'skill:dup')
    expect(dup?.installedScopes).toEqual(['claude', 'cursor'])
    expect(dup?.target).toBe('/a')
    expect(dup?.skillPlaces?.map(place => [place.agent, place.target])).toEqual([
      ['claude', '/a'],
      ['cursor', '/b'],
    ])
  })

  it('deduplicates warnings and keeps an empty snapshot stable', async () => {
    const build = builder(externalScan({ warnings: ['w', 'w'] }), { warnings: ['w'] })
    const first = await build.build()
    const second = await build.build()
    expect(first.warnings).toEqual(['w'])
    expect(first.revision).toBe(second.revision)
    expect(first.generatedAt).toBeLessThanOrEqual(second.generatedAt)
    expect(first.bridgeMissingCount).toBe(0)
    expect(first.items).toEqual([])
    expect(first.agents[0]?.id).toBe('dsh')
  })

  it('changes the revision when content changes', async () => {
    const scan = externalScan()
    const first = await builder(scan, { mcpItems: [mcp('a', 'A')] }).build()
    const second = await builder(scan, { mcpItems: [mcp('b', 'B')] }).build()
    expect(first.revision).not.toBe(second.revision)
  })
})
