/**
 * Shared model tests: keys, masking, status mapping, filtering, statistics and
 * every runtime validator applied at the Remote boundary.
 */
import { describe, expect, it } from 'vitest'
import {
  capabilityKey, credentialPlaceholder, credentialRefFor, isSkillName, keepPlaceholder,
  normalizeMcpKey, normalizeSkillKey, rowIdFor, sanitizeServerName, uniqueServerName,
} from '../src/shared/keys.js'
import {
  configNeedsCredential, isSensitiveName, looksSecret, maskUrlCredentials, maskUrlQuery,
  placeholderConfig, redactConfig, SECRET_MASK,
} from '../src/shared/redact.js'
import { mapMcpStatus, needsAttention, STATUS_LABEL, STATUS_TONE, toolCountOf } from '../src/shared/status.js'
import {
  bridgeMissingCount, capabilityReach, DEFAULT_FILTER, inScope, installedExternally, partitionSkillOrigin, skillCatalogNote, skillOrigin, statsFor, statusOptions, visibleItems,
} from '../src/shared/filter.js'
import {
  InputError, isAgentId, parseIndices, parseKeys, parseMcpDraftInput, parseSkillArchiveInput,
  MAX_SKILL_DESCRIPTION, parseSkillInstallInput, parseTarget,
} from '../src/shared/parse.js'
import type { CapabilityItem, CapabilityStatus } from '../src/shared/types.js'

let sequence = 0

function item(patch: Partial<CapabilityItem> & Pick<CapabilityItem, 'key' | 'name'>): CapabilityItem {
  sequence += 1
  const kind = patch.key.startsWith('skill:') ? 'skill' : 'mcp'
  const { key, name, ...overrides } = patch
  return {
    key,
    kind,
    name,
    description: patch.description ?? '',
    status: patch.status ?? (kind === 'skill' ? 'enabled' : 'connected'),
    source: patch.source ?? 'user-dsh',
    sourceLabel: patch.sourceLabel ?? 'DSH · Profile Patch',
    owner: patch.owner ?? 'dsh',
    target: patch.target ?? '/bin/server',
    tools: patch.tools ?? [],
    toolCountKnown: patch.toolCountKnown ?? true,
    redactedFields: [],
    needsCredential: false,
    installedScopes: patch.installedScopes ?? ['dsh'],
    managed: patch.managed ?? {
      canEdit: true,
      canToggle: true,
      canRestart: true,
      canRemove: true,
    },
    ...overrides,
  }
}

describe('key normalization', () => {
  it('folds MCP names to lowercase kebab case', () => {
    expect(normalizeMcpKey('  GitHub_Server  ')).toBe('github-server')
    expect(normalizeMcpKey('A__B')).toBe('a-b')
    expect(normalizeMcpKey('---')).toBe('')
    expect(normalizeMcpKey('MiXeD Case')).toBe('mixed-case')
  })

  it('keeps valid skill names and repairs invalid comparison keys', () => {
    expect(normalizeSkillKey('my-skill')).toBe('my-skill')
    expect(normalizeSkillKey('My Skill!')).toBe('my-skill')
    expect(normalizeSkillKey('  ???  ')).toBe('')
    expect(isSkillName('my-skill-2')).toBe(true)
    expect(isSkillName('MySkill')).toBe(false)
    expect(isSkillName('my--skill')).toBe(false)
    expect(isSkillName('')).toBe(false)
  })

  it('builds page keys that fold the same way on both sides', () => {
    expect(capabilityKey('mcp', 'GitHub Server')).toBe('mcp:github-server')
    expect(capabilityKey('skill', 'My Skill')).toBe('skill:my-skill')
  })

  it('sanitizes server names within the manager grammar', () => {
    expect(sanitizeServerName('hello world')).toBe('hello-world')
    expect(sanitizeServerName('###')).toBe('server')
    expect(sanitizeServerName('a'.repeat(40))).toHaveLength(32)
    expect(sanitizeServerName('  -trimmed-  ')).toBe('trimmed')
  })

  it('picks free server names and row ids', () => {
    expect(uniqueServerName('github', [])).toBe('github')
    expect(uniqueServerName('github', ['github'])).toBe('github-2')
    expect(uniqueServerName('github', ['github', 'github-2'])).toBe('github-3')
    expect(uniqueServerName('x'.repeat(32), ['x'.repeat(32)])).toMatch(/-2$/)
    expect(rowIdFor('GitHub Server', [])).toBe('ch-mcp-github-server')
    expect(rowIdFor('github', ['ch-mcp-github'])).toBe('ch-mcp-github-2')
    expect(rowIdFor('!!!', [])).toBe('ch-mcp-server')
  })

  it('builds unique credential references', () => {
    expect(credentialRefFor('github', 'env.GITHUB_TOKEN')).toBe('CH_GITHUB_ENV_GITHUB_TOKEN')
    expect(credentialRefFor('github', 'env.GITHUB_TOKEN', ['CH_GITHUB_ENV_GITHUB_TOKEN']))
      .toBe('CH_GITHUB_ENV_GITHUB_TOKEN_2')
    expect(credentialRefFor('9lives', 'a-b')).toMatch(/^[A-Za-z_][A-Za-z0-9_]*$/)
    expect(credentialRefFor('', '')).toBe('CH_SERVER_SECRET')
  })

  it('recognizes and preserves placeholders', () => {
    expect(credentialPlaceholder('${credential:CH_A_B}')).toBe('CH_A_B')
    expect(credentialPlaceholder(' ${credential:CH_A_B} ')).toBe('CH_A_B')
    expect(credentialPlaceholder('plain')).toBeUndefined()
    expect(credentialPlaceholder('${credential:bad-ref}')).toBeUndefined()
    expect(credentialPlaceholder('Bearer ${credential:CH_A_B}')).toBe('CH_A_B')
    expect(keepPlaceholder('${credential:CH_A_B}')).toBe('${credential:CH_A_B}')
    expect(keepPlaceholder('Bearer ${credential:CH_A_B}')).toBe('Bearer ${credential:CH_A_B}')
    expect(keepPlaceholder('raw')).toBe('raw')
  })
})

describe('secret detection and masking', () => {
  it('recognizes sensitive field names and token shapes', () => {
    expect(isSensitiveName('GITHUB_TOKEN')).toBe(true)
    expect(isSensitiveName('apiKey')).toBe(true)
    expect(isSensitiveName('Authorization')).toBe(true)
    expect(isSensitiveName('password')).toBe(true)
    expect(isSensitiveName('command')).toBe(false)
    expect(looksSecret('ghp_abcdef')).toBe(true)
    expect(looksSecret('Bearer abc')).toBe(true)
    expect(looksSecret('hello')).toBe(false)
  })

  it('masks URL userinfo and secret query parameters only', () => {
    expect(maskUrlCredentials('https://user:pass@example.com/mcp')).toBe(`https://${SECRET_MASK}@example.com/mcp`)
    expect(maskUrlQuery('https://x/mcp?token=abc&page=2')).toBe(`https://x/mcp?token=${SECRET_MASK}&page=2`)
    expect(maskUrlQuery('https://x/mcp?page=2')).toBe('https://x/mcp?page=2')
  })

  it('masks nested env, headers and secret command flags', () => {
    const result = redactConfig({
      command: 'server',
      args: ['--token', 'ghp_secret'],
      env: { GITHUB_TOKEN: 'ghp_plain', PATH: '/usr/bin' },
      headers: { Authorization: 'Bearer abc', Accept: 'application/json' },
      url: 'https://user:pass@example.com/mcp?apiKey=xyz&page=1',
    })
    expect(result.value).toMatchObject({
      command: 'server',
      args: ['--token', SECRET_MASK],
      env: { GITHUB_TOKEN: SECRET_MASK, PATH: '/usr/bin' },
      headers: { Authorization: SECRET_MASK, Accept: 'application/json' },
    })
    expect(String(result.value.url)).not.toContain('pass')
    expect(String(result.value.url)).not.toContain('xyz')
    expect(result.masked.map(field => field.path)).toEqual(expect.arrayContaining([
      'args[1]', 'env.GITHUB_TOKEN', 'headers.Authorization', 'url',
    ]))
    expect(JSON.stringify(result.value)).not.toContain('ghp_plain')
  })

  it('keeps placeholders verbatim and records them', () => {
    const result = redactConfig({
      env: { TOKEN: '${credential:CH_FOO_TOKEN}' },
      headers: { Authorization: '${credential:CH_FOO_AUTH}' },
    })
    expect(result.value).toEqual({
      env: { TOKEN: '${credential:CH_FOO_TOKEN}' },
      headers: { Authorization: '${credential:CH_FOO_AUTH}' },
    })
    expect(result.hasPlaceholders).toBe(true)
    expect(result.masked).toEqual([
      { path: 'env.TOKEN', ref: 'CH_FOO_TOKEN' },
      { path: 'headers.Authorization', ref: 'CH_FOO_AUTH' },
    ])
  })

  it('replaces plaintext with generated placeholders and keeps the plaintext Host-side', () => {
    const result = placeholderConfig({ env: { GITHUB_TOKEN: 'ghp_plain' }, command: 'server' }, path => `REF_${path.replaceAll('.', '_')}`)
    expect(result.value).toEqual({ env: { GITHUB_TOKEN: '${credential:REF_env_GITHUB_TOKEN}' }, command: 'server' })
    expect(result.masked[0]).toMatchObject({ path: 'env.GITHUB_TOKEN', value: 'ghp_plain', ref: 'REF_env_GITHUB_TOKEN' })
    expect(configNeedsCredential(result.value)).toBe(true)
    expect(configNeedsCredential({ command: 'server' })).toBe(false)
  })

  it('keeps the auth-scheme prefix and stores only the token', () => {
    const result = placeholderConfig(
      { headers: { Authorization: 'Bearer sk-abc123' } },
      () => 'CH_GITHUB_HEADERS_AUTHORIZATION',
    )
    expect(result.value).toEqual({
      headers: { Authorization: 'Bearer ${credential:CH_GITHUB_HEADERS_AUTHORIZATION}' },
    })
    expect(result.masked).toEqual([{
      path: 'headers.Authorization',
      value: 'sk-abc123',
      ref: 'CH_GITHUB_HEADERS_AUTHORIZATION',
    }])
    expect(configNeedsCredential(result.value)).toBe(true)
    // A prefixed placeholder must round-trip as a placeholder, not as a secret.
    const again = redactConfig(result.value)
    expect(again.value).toEqual(result.value)
    expect(again.masked).toEqual([{ path: 'headers.Authorization', ref: 'CH_GITHUB_HEADERS_AUTHORIZATION' }])
  })

  it('does not hang on deep or cyclic-free structures', () => {
    const nested: Record<string, unknown> = {}
    let cursor = nested
    for (let index = 0; index < 40; index++) {
      const next: Record<string, unknown> = {}
      cursor.child = next
      cursor = next
    }
    cursor.token = 'plain'
    expect(() => redactConfig(nested)).not.toThrow()
  })
})

describe('status mapping', () => {
  it('maps every manager state', () => {
    const cases: Array<[CapabilityStatus, Parameters<typeof mapMcpStatus>[0]]> = [
      ['connected', { state: 'connected', toolCount: 3 }],
      ['connecting', { state: 'connecting' }],
      ['reconnecting', { state: 'reconnecting', lastError: 'retry' }],
      ['waiting-credential', { state: 'waiting-credentials' }],
      ['waiting-auth', { state: 'waiting-authorization', reason: 'oauth' }],
      ['disabled', { state: 'disabled' }],
      ['failed', { state: 'closed', result: 'x' }],
      ['failed', { state: 'failed', lastError: 'boom' }],
      ['disabled', undefined],
    ]
    for (const [status, input] of cases) expect(mapMcpStatus(input).status).toBe(status)
    expect(mapMcpStatus({ state: 'failed', lastError: 'boom' }).detail).toBe('boom')
    expect(mapMcpStatus({ state: 'closed' }).detail).toBe('连接已关闭')
  })

  it('reports tool counts only while connected', () => {
    expect(toolCountOf({ state: 'connected', toolCount: 4 })).toBe(4)
    expect(toolCountOf({ state: 'connecting' })).toBeUndefined()
    expect(toolCountOf(undefined)).toBeUndefined()
  })

  it('labels and tones every status', () => {
    for (const status of Object.keys(STATUS_LABEL) as CapabilityStatus[]) {
      expect(STATUS_LABEL[status].length).toBeGreaterThan(0)
      expect(STATUS_TONE[status]).toBeDefined()
    }
    expect(needsAttention('failed')).toBe(true)
    expect(needsAttention('waiting-auth')).toBe(true)
    expect(needsAttention('waiting-credential')).toBe(true)
    expect(needsAttention('connected')).toBe(false)
  })
})

describe('filtering, sorting and statistics', () => {
  const dshOnly = item({ key: 'mcp:alpha', name: 'Alpha', toolCount: 2 })
  const both = item({
    key: 'mcp:github', name: 'GitHub', status: 'failed', toolCount: 1,
    installedScopes: ['dsh', 'claude'],
  })
  const externalOnly = item({
    key: 'mcp:linear', name: 'Linear', status: 'configured', owner: 'cursor',
    installedScopes: ['cursor'], sourceLabel: 'Cursor', tools: [], toolCountKnown: false,
  })
  const skill = item({
    key: 'skill:review', name: 'Review', status: 'enabled',
    installedScopes: ['dsh'], skill: { modelInvocable: true, userInvocable: true, source: 'user-dsh' },
  })
  const items = [dshOnly, both, externalOnly, skill]

  it('scopes items per view', () => {
    expect(inScope(dshOnly, { scope: 'dsh', agent: 'all', bridge: 'missing' })).toBe(true)
    expect(inScope(externalOnly, { scope: 'dsh', agent: 'all', bridge: 'missing' })).toBe(false)
    expect(inScope(externalOnly, { scope: 'other', agent: 'all', bridge: 'missing' })).toBe(true)
    expect(inScope(externalOnly, { scope: 'other', agent: 'claude', bridge: 'missing' })).toBe(false)
    expect(inScope(both, { scope: 'other', agent: 'claude', bridge: 'missing' })).toBe(true)
    expect(inScope(externalOnly, { scope: 'bridge', agent: 'all', bridge: 'missing' })).toBe(true)
    expect(inScope(both, { scope: 'bridge', agent: 'all', bridge: 'both' })).toBe(true)
    expect(inScope(dshOnly, { scope: 'bridge', agent: 'all', bridge: 'dshonly' })).toBe(true)
    expect(installedExternally(dshOnly)).toBe(false)
    expect(installedExternally(both)).toBe(true)
    expect(bridgeMissingCount(items)).toBe(1)
  })

  it('filters by the Skill/MCP tab, status and keyword including tools', () => {
    const base = { ...DEFAULT_FILTER }
    expect(base.type).toBe('skill')
    expect(visibleItems(items, base).map(entry => entry.name)).toEqual(['Review'])
    expect(visibleItems(items, { ...base, type: 'mcp' }).map(entry => entry.name)).toEqual(['Alpha', 'GitHub'])
    expect(visibleItems(items, { ...base, type: 'mcp', status: 'failed' }).map(entry => entry.name)).toEqual(['GitHub'])
    expect(visibleItems(items, { ...base, type: 'mcp', query: 'github' }).map(entry => entry.name)).toEqual(['GitHub'])
    expect(visibleItems(items, { ...base, type: 'mcp', query: 'cursor' })).toEqual([])
    expect(visibleItems(items, { ...base, type: 'mcp', scope: 'other', query: 'cursor' }).map(entry => entry.name)).toEqual(['Linear'])
    const withTool = item({
      key: 'mcp:tools', name: 'Tools',
      tools: [{ name: 'search', description: 'search the web' }],
    })
    expect(visibleItems([...items, withTool], { ...base, type: 'mcp', query: 'web' }).map(entry => entry.name)).toEqual(['Tools'])
    expect(visibleItems(items, { ...base, query: 'missing' })).toEqual([])
  })

  it('sorts by name and status without mutating the input', () => {
    const unmodified = [...items]
    const byName = visibleItems(items, { ...DEFAULT_FILTER, type: 'mcp', sort: 'name' })
    expect(byName.map(entry => entry.name)).toEqual(['Alpha', 'GitHub'])
    expect(items).toEqual(unmodified)
    const byStatus = visibleItems(items, { ...DEFAULT_FILTER, type: 'mcp', sort: 'status' })
    expect(byStatus.map(entry => entry.status)).toEqual(['failed', 'connected'])
  })

  it('groups skills as built-in, then this agent, then global', () => {
    const view = { scope: 'other' as const, agent: 'cursor' as const, bridge: 'missing' as const }
    const skill = (
      name: string,
      source: string,
      sourceLabel: string,
      path: string,
    ): CapabilityItem => item({
      key: `skill:${name}`,
      name,
      source,
      sourceLabel,
      owner: 'cursor',
      installedScopes: ['cursor'],
      target: path,
      skill: { modelInvocable: true, userInvocable: true, source, path },
    })
    const global = skill('shared', 'external', '全局', '/Users/soso/.agents/skills/shared/SKILL.md')
    const own = skill('review', 'external', 'Cursor', '/Users/soso/.cursor/skills/review/SKILL.md')
    const builtin = skill('create-rule', 'builtin', 'Cursor · 内置', '/Users/soso/.cursor/skills-cursor/create-rule/SKILL.md')
    const zeta = skill('zeta', 'external', 'Cursor', '/Users/soso/.cursor/skills/zeta/SKILL.md')
    const bundled = item({
      key: 'skill:doctor',
      name: 'doctor',
      source: 'bundled',
      sourceLabel: 'DSH · Bundled',
      installedScopes: ['dsh'],
      skill: { modelInvocable: true, userInvocable: true, source: 'bundled' },
    })

    expect(skillOrigin(builtin, view)).toBe('builtin')
    expect(skillOrigin(own, view)).toBe('agent')
    expect(skillOrigin(global, view)).toBe('global')
    expect(skillOrigin(bundled, DEFAULT_FILTER)).toBe('builtin')
    expect(visibleItems([global, zeta, own, builtin], { ...DEFAULT_FILTER, ...view }).map(entry => entry.name)).toEqual([
      'create-rule', 'zeta', 'review', 'shared',
    ])
    expect(visibleItems([zeta, own, builtin], { ...DEFAULT_FILTER, ...view, sort: 'name' }).map(entry => entry.name)).toEqual([
      'create-rule', 'review', 'zeta',
    ])
    expect(partitionSkillOrigin([global, own, builtin], view)).toMatchObject({
      builtin: [{ name: 'create-rule' }],
      agent: [{ name: 'review' }],
      global: [{ name: 'shared' }],
    })

    const folded = item({
      key: 'skill:guide',
      name: 'guide',
      source: 'user-dsh',
      sourceLabel: 'DSH · User',
      installedScopes: ['dsh', 'cursor'],
      skill: { modelInvocable: true, userInvocable: true, source: 'user-dsh' },
      skillPlaces: [
        {
          agent: 'dsh',
          source: 'user-dsh',
          sourceLabel: 'DSH · User',
          target: '/Users/soso/.dsh/skills/guide/SKILL.md',
          skill: { modelInvocable: true, userInvocable: true, source: 'user-dsh' },
        },
        {
          agent: 'cursor',
          source: '/Users/soso/.cursor/skills-cursor/guide/SKILL.md',
          sourceLabel: 'Cursor · 内置',
          target: '/Users/soso/.cursor/skills-cursor/guide/SKILL.md',
          skill: { modelInvocable: true, userInvocable: true, source: 'builtin', path: '/Users/soso/.cursor/skills-cursor/guide/SKILL.md' },
        },
      ],
    })
    expect(skillOrigin(folded, DEFAULT_FILTER)).toBe('agent')
    expect(skillOrigin(folded, view)).toBe('builtin')
  })

  it('offers only meaningful status options', () => {
    expect(statusOptions('skill').map(option => option.value)).toEqual(['all', 'enabled', 'disabled'])
    expect(statusOptions('mcp').map(option => option.value)).toContain('connected')
    expect(statusOptions('mcp').map(option => option.value)).not.toContain('enabled')
  })

  it('builds DSH and external statistics cards', () => {
    const dshStats = statsFor(items, { scope: 'dsh', agent: 'all', bridge: 'missing' })
    expect(dshStats.map(card => card.label)).toEqual(['MCP 服务器', '连接正常', 'Skill', '需要处理'])
    expect(dshStats[0]?.value).toBe(2)
    expect(dshStats[2]?.value).toBe(1)
    expect(dshStats[3]?.value).toBe(1)

    const externalStats = statsFor(items, { scope: 'other', agent: 'all', bridge: 'missing' })
    expect(externalStats.map(card => card.label)).toEqual(['MCP 服务器', '已配置', 'Skill', '待引入'])
    expect(externalStats[1]?.value).toBe(1)
    expect(externalStats[3]?.value).toBe(1)
  })

  it('counts agent MCP up front and puts every skill in the Skill headline', () => {
    const bundled = item({
      key: 'skill:bundled', name: 'Bundled', status: 'enabled', source: 'bundled', sourceLabel: 'DSH · Bundled',
      skill: { modelInvocable: true, userInvocable: true, source: 'bundled' },
    })
    const project = item({
      key: 'skill:project', name: 'Project', status: 'enabled', source: 'project-dsh',
      skill: { modelInvocable: true, userInvocable: true, source: 'project-dsh' },
    })
    const inherited = item({
      key: 'mcp:inherited', name: 'Inherited', source: 'profile-dsh', sourceLabel: 'DSH · Bundle', status: 'failed',
    })
    const shared = item({
      key: 'skill:shared', name: 'Shared', status: 'enabled', source: 'user-agents', sourceLabel: 'AGENTS · User',
      skill: {
        modelInvocable: true, userInvocable: true, source: 'user-agents',
        path: '/Users/soso/.agents/skills/shared/SKILL.md',
      },
    })
    const sharedByPath = item({
      key: 'skill:alias', name: 'Alias', source: 'custom',
      skill: {
        modelInvocable: true, userInvocable: true, source: 'custom',
        path: '/home/dev/.agents/skill/alias/SKILL.md',
      },
    })
    const projectAgents = item({
      key: 'skill:local-agents', name: 'Local', source: 'project-agents',
      skill: {
        modelInvocable: true, userInvocable: true, source: 'project-agents',
        path: '/Users/soso/repo/.agents/skills/local/SKILL.md',
      },
    })
    expect(capabilityReach(skill)).toBe('agent')
    expect(capabilityReach(project)).toBe('agent')
    expect(capabilityReach(bundled)).toBe('agent')
    expect(capabilityReach(projectAgents)).toBe('agent')
    expect(capabilityReach(item({
      key: 'skill:runtime', name: 'Runtime', source: 'runtime',
      skill: { modelInvocable: true, userInvocable: false, source: 'runtime' },
    }))).toBe('agent')
    expect(capabilityReach(shared)).toBe('global')
    expect(capabilityReach(sharedByPath)).toBe('global')
    expect(capabilityReach(inherited)).toBe('global')
    expect(capabilityReach(item({ key: 'mcp:managed', name: 'Managed', source: 'dsh-config' }))).toBe('global')
    expect(capabilityReach(item({ key: 'mcp:extra', name: 'Extra', source: 'plugin-x' }))).toBe('agent')

    const stats = statsFor(
      [...items, bundled, project, inherited, shared],
      { scope: 'dsh', agent: 'all', bridge: 'missing' },
    )
    expect(stats[0]?.value).toBe(2)
    expect(stats[0]?.sub).toBe('另有 1 个全局服务')
    expect(stats[2]?.value).toBe(4)
    expect(stats[2]?.sub).toBe('3 个已启用 · 另有 1 个全局 · 4 个进入模型目录')
    expect(stats[3]?.value).toBe(2)
  })

  it('explains which DSH skills stay out of the model catalog', () => {
    expect(skillCatalogNote(skill)).toEqual({ listed: true })
    expect(skillCatalogNote(dshOnly)).toBeUndefined()
    expect(skillCatalogNote(item({
      key: 'skill:off', name: 'Off', status: 'disabled',
      skill: { modelInvocable: false, userInvocable: false, source: 'user-dsh' },
    }))).toMatchObject({ listed: false, label: '已停用' })
    expect(skillCatalogNote(item({
      key: 'skill:slash', name: 'Slash', status: 'enabled',
      skill: { modelInvocable: false, userInvocable: true, source: 'user-dsh' },
    }))).toMatchObject({ listed: false, label: '模型不可调用' })
    expect(skillCatalogNote(item({
      key: 'skill:gone', name: 'Gone', status: 'disabled', statusDetail: '停用记录已失效，可重新启用清理',
      skill: { modelInvocable: false, userInvocable: false, source: 'user-dsh' },
    }))).toMatchObject({ listed: false, label: '来源已失效' })
    expect(skillCatalogNote(item({
      key: 'skill:still', name: 'Still', status: 'disabled',
      skill: { modelInvocable: false, userInvocable: false, source: 'user-dsh', unenforced: true },
    }))).toMatchObject({ listed: true, label: '停用未挡住' })
    expect(skillCatalogNote(item({
      key: 'skill:stale-on', name: 'StaleOn', status: 'enabled', statusDetail: '停用记录已失效，可重新启用清理',
      skill: { modelInvocable: true, userInvocable: true, source: 'user-dsh' },
    }))).toMatchObject({ listed: true, label: '停用未生效' })
    expect(skillCatalogNote(item({
      key: 'skill:foreign', name: 'Foreign', status: 'configured', owner: 'cursor', installedScopes: ['cursor'],
      skill: { modelInvocable: true, userInvocable: true, source: 'external' },
    }))).toBeUndefined()
  })

  it('handles an empty list', () => {
    const stats = statsFor([], { scope: 'dsh', agent: 'all', bridge: 'missing' })
    expect(stats[1]?.value).toBe(0)
    expect(stats[3]?.sub).toBe('全部正常')
    expect(visibleItems([], DEFAULT_FILTER)).toEqual([])
  })
})

describe('runtime boundary validators', () => {
  it('accepts a stdio draft and rejects malformed fields', () => {
    expect(parseMcpDraftInput({
      name: ' github ', transport: 'stdio', command: 'npx', args: ['-y', 'x'], env: { A: 'b' },
    })).toMatchObject({ name: 'github', transport: 'stdio', command: 'npx', args: ['-y', 'x'] })

    expect(() => parseMcpDraftInput({ name: ' ', transport: 'stdio', command: 'x' })).toThrow(InputError)
    expect(() => parseMcpDraftInput({ name: 'x', transport: 'stdio' })).toThrow(/command/)
    expect(() => parseMcpDraftInput({ name: 'x', transport: 'streamable-http' })).toThrow(/url/)
    expect(() => parseMcpDraftInput({ name: 'x', transport: 'streamable-http', url: 'ftp://x' })).toThrow(/http/)
    expect(() => parseMcpDraftInput({ name: 'x', transport: 'grpc', command: 'x' })).toThrow(/transport/)
    expect(() => parseMcpDraftInput({ name: 'x', transport: 'stdio', command: 'x', args: [1] })).toThrow(/args/)
    expect(() => parseMcpDraftInput({ name: 'x', transport: 'stdio', command: 'x', env: { A: 1 } })).toThrow(/env/)
    expect(() => parseMcpDraftInput({ name: 'x', transport: 'stdio', command: 'x', toolCallTimeoutMs: 0 })).toThrow(/positive/)
    expect(() => parseMcpDraftInput(null)).toThrow(/object/)
  })

  it('accepts HTTP drafts and keeps optional fields absent', () => {
    const parsed = parseMcpDraftInput({ name: 'remote', transport: 'streamable-http', url: 'https://x/mcp' })
    expect(parsed).toEqual({ name: 'remote', transport: 'streamable-http', url: 'https://x/mcp' })
    expect('headers' in parsed).toBe(false)
  })

  it('validates skill install requests', () => {
    expect(parseSkillInstallInput({
      name: 'my-skill', source: { kind: 'directory', value: '/tmp/x' }, description: 'x',
    })).toEqual({ name: 'my-skill', source: { kind: 'directory', value: '/tmp/x' }, description: 'x' })
    const longDescription = '用于引入'.repeat(200)
    expect(longDescription.length).toBeGreaterThan(512)
    expect(parseSkillInstallInput({
      name: 'my-skill', source: { kind: 'directory', value: '/tmp/x' }, description: longDescription,
    }).description).toBe(longDescription)
    expect(() => parseSkillInstallInput({
      name: 'my-skill', source: { kind: 'directory', value: '/tmp/x' },
      description: 'x'.repeat(MAX_SKILL_DESCRIPTION + 1),
    })).toThrow(/too long/)
    expect(() => parseSkillInstallInput({ name: 'Bad Name', source: { kind: 'file', value: '/x.md' } })).toThrow(/kebab/)
    expect(() => parseSkillInstallInput({ name: 'ok', source: { kind: 'zip', value: '/x' } })).toThrow(/source.kind/)
    expect(() => parseSkillInstallInput({ name: 'ok', source: { kind: 'file', value: ' ' } })).toThrow(/required/)
  })

  it('validates uploaded skill archives', () => {
    expect(parseSkillArchiveInput({
      name: 'my-skill', fileName: 'my-skill.zip', data: 'UEsDBA==',
    })).toEqual({ name: 'my-skill', fileName: 'my-skill.zip', data: 'UEsDBA==' })
    expect(parseSkillArchiveInput({ name: '  ', fileName: 'x.zip', data: 'UEsDBA==' }))
      .toEqual({ fileName: 'x.zip', data: 'UEsDBA==' })
    expect(parseSkillArchiveInput({ fileName: 'x.zip', data: 'UEsDBA==' })).toEqual({ fileName: 'x.zip', data: 'UEsDBA==' })
    expect(() => parseSkillArchiveInput({ name: 'my.skill', fileName: 'x.zip', data: 'UEsDBA==' })).toThrow(/kebab/)
    expect(() => parseSkillArchiveInput({ name: 'ok', fileName: '../x.zip', data: 'UEsDBA==' })).toThrow(/path separators/)
    expect(() => parseSkillArchiveInput({ name: 'ok', fileName: 'x.rar', data: 'UEsDBA==' })).toThrow(/archive/)
    expect(() => parseSkillArchiveInput({ name: 'ok', fileName: 'x.zip', data: 'not base64!' })).toThrow(/base64/)
    expect(() => parseSkillArchiveInput({ name: 'ok', fileName: 'x.zip', data: '' })).toThrow(/required/)
  })

  it('normalizes indices and keys and refuses other targets', () => {
    expect(parseIndices([2, 0, 2, 1])).toEqual([0, 1, 2])
    expect(() => parseIndices([1.5])).toThrow(/integers/)
    expect(() => parseIndices([-1])).toThrow(/integers/)
    expect(() => parseIndices('1')).toThrow(/array/)
    expect(parseKeys(['a', ' a ', '', 'b'])).toEqual(['a', 'b'])
    expect(() => parseKeys(undefined)).toThrow(/required/)
    expect(parseTarget('dsh')).toBe('dsh')
    expect(() => parseTarget('claude')).toThrow(/dsh/)
    expect(isAgentId('cursor')).toBe(true)
    expect(isAgentId('unknown')).toBe(false)
  })
})

describe('performance', () => {
  it('filters and sorts 100 items in under 16ms per pass', () => {
    const items = Array.from({ length: 100 }, (_, index) => item({
      key: `mcp:server-${index}`,
      name: `server-${index}`,
      status: index % 2 === 0 ? 'connected' : 'failed',
      installedScopes: index % 3 === 0 ? ['dsh', 'cursor'] : ['dsh'],
    }))
    const filter = { ...DEFAULT_FILTER, type: 'mcp' as const, query: 'server', sort: 'name' as const }
    for (let warm = 0; warm < 5; warm += 1) visibleItems(items, filter)
    const started = performance.now()
    const passes = 20
    for (let pass = 0; pass < passes; pass += 1) {
      expect(visibleItems(items, filter)).toHaveLength(100)
    }
    expect((performance.now() - started) / passes).toBeLessThan(16)
  })
})
