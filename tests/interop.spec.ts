/**
 * Read-only interop tests: JSONC/TOML parsing, container normalization, every
 * supported external agent's file table, skill scanning, and failure handling.
 */
import { mkdir, mkdtemp, rm, symlink, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import {
  MISSING_CONTAINER_WARNING, extractServers, normalizeServer, parseConfigText, parseJsonDocument, parseTomlDocument,
  sniffFormat, sniffPastedFormat,
} from '../src/host/interop/parse-config.js'
import {
  bodyExcerpt, parseSkillDocument, scanSkillRoot, scanSkillRoots,
} from '../src/host/interop/skills.js'
import { ExternalScanner } from '../src/host/interop/scan.js'
import { EXTERNAL_AGENTS, isBuiltinSkillPath, type AgentContext } from '../src/host/interop/agents.js'

let workspace: string
let home: string
let agentsHome: string
let cwd: string

beforeEach(async () => {
  workspace = await mkdtemp(join(tmpdir(), 'dsh-ch-interop-'))
  home = join(workspace, 'home')
  agentsHome = join(workspace, 'agents')
  cwd = join(workspace, 'work')
  await mkdir(home, { recursive: true })
  await mkdir(cwd, { recursive: true })
})

afterEach(async () => {
  await rm(workspace, { recursive: true, force: true })
})

function context(extra: AgentContext['extra'] = {}): AgentContext {
  return { home, agentsHome, cwd, extra }
}

async function write(path: string, text: string): Promise<void> {
  await mkdir(join(path, '..'), { recursive: true })
  await writeFile(path, text, 'utf8')
}

describe('configuration parsing', () => {
  it('accepts JSONC comments and trailing commas', () => {
    const document = parseJsonDocument(`{
      // comment
      "mcpServers": {
        "github": { "command": "npx", "args": ["-y", "server",], },
      },
    }`)
    expect(extractServers(document).servers).toEqual([
      { name: 'github', transport: 'stdio', command: 'npx', args: ['-y', 'server'] },
    ])
    expect(() => parseJsonDocument('{ nope')).toThrow(/JSON/)
  })

  it('parses TOML and rejects invalid TOML with a Chinese diagnostic', () => {
    const document = parseTomlDocument(`
[mcp_servers.fetch]
command = "uvx"
args = ["mcp-server-fetch"]

[mcp_servers.docs]
url = "https://mcp.example.com/mcp"
`)
    expect(extractServers(document).servers).toEqual([
      { name: 'fetch', transport: 'stdio', command: 'uvx', args: ['mcp-server-fetch'] },
      { name: 'docs', transport: 'streamable-http', url: 'https://mcp.example.com/mcp' },
    ])
    expect(() => parseTomlDocument('[[[')).toThrow(/TOML/)
  })

  it('sniffs formats from file names and pasted text', () => {
    expect(sniffFormat('x.json', '{}')).toBe('json')
    expect(sniffFormat('x.jsonc', '{}')).toBe('jsonc')
    expect(sniffFormat('x.toml', '')).toBe('toml')
    expect(sniffFormat('config', '  [server]')).toBe('toml')
    expect(sniffFormat('config', '{"a":1}')).toBe('json')
    expect(sniffPastedFormat(' [mcp]')).toBe('toml')
    expect(sniffPastedFormat('{"mcpServers":{}}')).toBe('jsonc')
  })

  it('extracts every supported container shape', () => {
    const shapes = [
      { mcpServers: { a: { command: 'a' } } },
      { servers: { b: { command: 'b' } } },
      { mcp: { c: { type: 'local', command: ['c', '--flag'] } } },
      { mcp_servers: { d: { command: 'd' } } },
      { connectors: { e: { command: 'e' } } },
    ]
    const names = shapes.flatMap(shape => extractServers(shape).servers.map(server => server.name))
    expect(names).toEqual(['a', 'b', 'c', 'd', 'e'])
  })

  it('normalizes arrays, single servers and Claude project maps', () => {
    const array = extractServers({ mcpServers: [{ name: 'one', command: 'x' }, { id: 'two', url: 'https://x' }] })
    expect(array.servers.map(server => server.name)).toEqual(['one', 'two'])

    const single = extractServers({ name: 'solo', command: 'x', args: ['a'] })
    expect(single.servers).toEqual([{ name: 'solo', transport: 'stdio', command: 'x', args: ['a'] }])

    const project = extractServers({
      projects: {
        '/repo': { mcpServers: { projectServer: { command: 'p' } } },
        '/repo/sub': { mcpServers: { subServer: { command: 's' } } },
      },
    }, '/repo/sub/deep')
    expect(project.servers.map(server => server.name)).toEqual(['subServer'])
  })

  it('maps stdio, HTTP, local command arrays and remote serverUrl fields', () => {
    expect(normalizeServer('a', { command: ['npx', '-y', 'x'], environment: { A: 'b' } })).toEqual({
      server: { name: 'a', transport: 'stdio', command: 'npx', args: ['-y', 'x'], env: { A: 'b' } },
    })
    expect(normalizeServer('b', { type: 'remote', serverUrl: 'https://x', headers: { A: 'b' }, enabled: false })).toEqual({
      server: {
        name: 'b', transport: 'streamable-http', url: 'https://x', headers: { A: 'b' }, enabled: false,
      },
    })
    expect(normalizeServer('c', { type: 'local', command: ['uvx', 'tool'], cwd: '/tmp' })).toEqual({
      server: { name: 'c', transport: 'stdio', command: 'uvx', args: ['tool'], cwd: '/tmp' },
    })
    const sse = normalizeServer('d', { type: 'sse', url: 'https://sse' })
    expect('server' in sse ? sse.server : undefined).toMatchObject({
      transport: 'streamable-http', url: 'https://sse',
    })
    const httpUrl = normalizeServer('e', { httpUrl: 'https://http/mcp', command: 'ignored' })
    expect('server' in httpUrl ? httpUrl.server : undefined).toMatchObject({
      transport: 'streamable-http', url: 'https://http/mcp',
    })
    const disabled = normalizeServer('f', { command: 'x', disabled: true })
    expect('server' in disabled ? disabled.server : undefined).toMatchObject({ enabled: false })
  })

  it('reads nested mcp.servers, Amp keys and JSON5', () => {
    expect(extractServers({
      mcp: {
        timeout: 10,
        servers: { docs: { command: 'uvx', args: ['mcp-server-fetch'] } },
        legacy: { type: 'local', command: ['oc'] },
      },
    }).servers.map(server => server.name).sort()).toEqual(['docs', 'legacy'])
    expect(extractServers({ 'amp.mcpServers': { amp: { command: 'amp-mcp' } } }).servers).toEqual([
      { name: 'amp', transport: 'stdio', command: 'amp-mcp' },
    ])
    const json5 = parseJsonDocument(`{
      // openclaw
      mcp: { servers: { claw: { command: "openclaw-mcp" } } },
    }`)
    expect(extractServers(json5).servers).toEqual([
      { name: 'claw', transport: 'stdio', command: 'openclaw-mcp' },
    ])
    expect(parseConfigText(`
[[mcp_servers]]
name = "vibe"
command = "vibe-mcp"
`, 'toml').servers).toEqual([{ name: 'vibe', transport: 'stdio', command: 'vibe-mcp' }])
  })

  it('warns instead of throwing on malformed entries', () => {
    expect(normalizeServer('bad', 'text')).toEqual({ warning: 'bad：配置项不是对象，已跳过' })
    expect(normalizeServer('bad', {})).toEqual({ warning: 'bad：缺少 command，已跳过' })
    expect(normalizeServer('bad', { type: 'http' })).toEqual({ warning: 'bad：缺少 url，已跳过' })
    const parsed = extractServers({
      mcpServers: {
        good: { command: 'x' },
        bad: { command: '' },
      },
    })
    expect(parsed.servers).toHaveLength(1)
    expect(parsed.warnings).toEqual(['bad：缺少 command，已跳过'])
    expect(extractServers('text').warnings).toEqual(['配置根不是对象或数组'])
    expect(extractServers({ unrelated: true }).warnings).toEqual([MISSING_CONTAINER_WARNING])
  })

  it('stays quiet about a missing container only when told to', () => {
    const settings = { env: { A: '1' }, permissions: { allow: [] } }
    expect(extractServers(settings).warnings).toEqual([MISSING_CONTAINER_WARNING])
    expect(extractServers(settings, undefined, { reportMissingContainer: false }).warnings).toEqual([])
    // Non-container problems are still reported: only the container check is relaxed.
    const malformed = extractServers({ mcpServers: { bad: {} } }, undefined, { reportMissingContainer: false })
    expect(malformed.warnings).toEqual(['bad：缺少 command，已跳过'])
    expect(extractServers('text', undefined, { reportMissingContainer: false }).warnings).toEqual(['配置根不是对象或数组'])
  })

  it('handles empty and unreadable documents', () => {
    expect(parseConfigText('   ', 'json')).toEqual({ servers: [], warnings: [] })
    expect(extractServers([]).servers).toEqual([])
    expect(extractServers([1, { name: 'ok', command: 'x' }]).warnings).toEqual(['第 1 项不是对象，已跳过'])
    expect(extractServers([{ command: 'x' }]).warnings).toEqual(['第 1 项缺少名称，已跳过'])
  })
})

describe('skill documents', () => {
  it('parses frontmatter flags and body', () => {
    const document = parseSkillDocument(`---
name: my-skill
description: hello
disable-model-invocation: true
user-invocable: false
---
# Title

Body text.`)
    expect(document).toMatchObject({
      name: 'my-skill',
      description: 'hello',
      modelInvocable: false,
      userInvocable: false,
      frontmatter: { name: 'my-skill' },
    })
    expect(document.body).toContain('Body text.')
  })

  it('falls back to defaults without or with broken frontmatter', () => {
    expect(parseSkillDocument('plain body')).toMatchObject({
      modelInvocable: true, userInvocable: true, body: 'plain body', frontmatter: {},
    })
    expect(parseSkillDocument('---\n: :\n---\nbody').frontmatter).toBeDefined()
  })

  it('summarizes body text without fences or headings', () => {
    const excerpt = bodyExcerpt('```\ncode\n```\n# Heading\n\nFirst line\nSecond line')
    expect(excerpt).toBe('Heading First line Second line')
    expect(bodyExcerpt('x'.repeat(400), 10)).toHaveLength(10)
  })

  it('scans one directory level of bundles and flat files', async () => {
    const root = join(workspace, 'root')
    await write(join(root, 'bundle', 'SKILL.md'), '---\nname: bundle\ndescription: d\n---\nbody')
    await write(join(root, 'flat.md'), '---\nname: flat\ndescription: f\n---\nbody')
    await write(join(root, 'Bad Name', 'SKILL.md'), '---\nname: Bad Name\n---\nbody')
    await write(join(root, '.hidden', 'SKILL.md'), '---\nname: hidden\n---\nbody')
    await write(join(root, 'not-md.txt'), 'ignore')
    const scan = await scanSkillRoot(root)
    expect(scan.available).toBe(true)
    expect(scan.skills.map(skill => skill.name).sort()).toEqual(['bundle', 'flat'])
    expect(scan.skills.find(skill => skill.name === 'bundle')?.source).toBe('directory')
    expect(scan.skills.find(skill => skill.name === 'flat')?.source).toBe('file')
  })

  it('reports missing roots and folds duplicate names by root order', async () => {
    const first = join(workspace, 'first')
    const second = join(workspace, 'second')
    await write(join(first, 'same', 'SKILL.md'), '---\nname: same\ndescription: first\n---\nbody')
    await write(join(second, 'same', 'SKILL.md'), '---\nname: same\ndescription: second\n---\nbody')
    await write(join(second, 'other', 'SKILL.md'), '---\nname: other\n---\nbody')
    const scan = await scanSkillRoots([join(workspace, 'missing'), first, second])
    expect(scan.available.get(join(workspace, 'missing'))).toBe(false)
    expect(scan.skills.get('same')?.description).toBe('first')
    expect(scan.skills.get('other')).toBeDefined()
  })
})

describe('external scanner', () => {
  it('reads Claude, Cursor, CodeBuddy, WorkBuddy, Codex and OpenCode fixtures', async () => {
    await write(join(home, '.claude.json'), JSON.stringify({
      mcpServers: { claudeServer: { command: 'claude-mcp' } },
    }))
    await write(join(home, '.cursor/mcp.json'), JSON.stringify({
      mcpServers: { cursorServer: { url: 'https://cursor/mcp', headers: { Authorization: 'Bearer x' } } },
    }))
    await write(join(home, '.codebuddy/mcp.json'), JSON.stringify({
      mcpServers: [{ name: 'codebuddyServer', command: 'cb' }],
    }))
    await write(join(home, '.workbuddy/connectors.json'), JSON.stringify({
      connectors: { workbuddyServer: { type: 'http', url: 'https://wb/mcp' } },
    }))
    await write(join(home, '.codex/config.toml'), `
[mcp_servers.codexServer]
command = "codex-mcp"
args = ["--flag"]
`)
    await write(join(home, '.config/opencode/opencode.json'), JSON.stringify({
      mcp: { opencodeServer: { type: 'local', command: ['oc', 'serve'] } },
    }))
    await write(join(home, '.claude/skills/claude-skill/SKILL.md'), '---\nname: claude-skill\ndescription: x\n---\nbody')
    await write(join(home, '.cursor/skills/cursor-skill.md'), '---\nname: cursor-skill\n---\nbody')

    const scanner = new ExternalScanner(context())
    const scan = await scanner.scan()
    expect(scan.available.claude).toBe(true)
    expect(scan.available.cursor).toBe(true)
    expect(scan.available.codebuddy).toBe(true)
    expect(scan.available.workbuddy).toBe(true)
    expect(scan.available.codex).toBe(true)
    expect(scan.available.opencode).toBe(true)
    expect(scan.mcp.map(entry => entry.server.name).sort()).toEqual([
      'claudeServer', 'codebuddyServer', 'codexServer', 'cursorServer', 'opencodeServer', 'workbuddyServer',
    ])
    expect(scan.skills.map(entry => entry.skill.name).sort()).toEqual(['claude-skill', 'cursor-skill'])
    expect(scan.warnings).toEqual([])
  })

  it('records broken files as warnings and keeps scanning', async () => {
    await write(join(home, '.cursor/mcp.json'), '{ broken')
    await write(join(home, '.claude.json'), JSON.stringify({ mcpServers: { ok: { command: 'x' } } }))
    const scan = await new ExternalScanner(context()).scan()
    expect(scan.mcp.map(entry => entry.server.name)).toEqual(['ok'])
    expect(scan.warnings.some(warning => warning.includes('.cursor/mcp.json'))).toBe(true)
  })

  it('stays quiet about shared settings files that hold no servers', async () => {
    await write(join(home, '.claude.json'), JSON.stringify({ hasCompletedOnboarding: true, projects: {} }))
    await write(join(home, '.claude/settings.json'), JSON.stringify({ env: { A: '1' }, permissions: {} }))
    await write(join(home, '.codex/config.toml'), '[model_providers]\nname = "x"\n')
    await write(join(home, '.config/opencode/opencode.json'), JSON.stringify({ plugin: [] }))
    const scan = await new ExternalScanner(context()).scan()
    expect(scan.mcp).toEqual([])
    expect(scan.warnings).toEqual([])
    expect(scan.available.claude).toBe(true)
    expect(scan.available.codex).toBe(true)
  })

  it('warns when a dedicated MCP file holds no container', async () => {
    await write(join(home, '.cursor/mcp.json'), JSON.stringify({ unrelated: true }))
    const scan = await new ExternalScanner(context()).scan()
    expect(scan.mcp).toEqual([])
    expect(scan.warnings).toEqual([MISSING_CONTAINER_WARNING])
  })

  it('warns for an explicitly configured extra path with no container', async () => {
    const extraFile = join(workspace, 'extra', 'settings.json')
    await write(extraFile, JSON.stringify({ env: {} }))
    const scan = await new ExternalScanner(context({ cursor: { mcp: [extraFile] } })).scan()
    expect(scan.warnings).toEqual([MISSING_CONTAINER_WARNING])
  })

  it('skips files above the size bound', async () => {
    await write(join(home, '.cursor/mcp.json'), `{"padding":"${'x'.repeat(2 * 1024 * 1024)}"}`)
    const scan = await new ExternalScanner(context()).scan()
    expect(scan.mcp).toEqual([])
    expect(scan.warnings.some(warning => warning.includes('larger than'))).toBe(true)
  })

  it('marks agents without any configured path unavailable', async () => {
    const scan = await new ExternalScanner(context()).scan()
    expect(scan.mcp).toEqual([])
    expect(scan.skills).toEqual([])
    expect(scan.available.claude).toBe(false)
    expect(scan.available.opencode).toBe(false)
    expect(scan.available.antigravity).toBe(false)
    expect(scan.available.qwen).toBe(false)
  })

  it('reads Antigravity, OpenClaw and the added domestic and international layouts', async () => {
    await write(join(home, '.gemini/config/mcp_config.json'), JSON.stringify({
      mcpServers: { antigravityServer: { command: 'agy' } },
    }))
    await write(join(home, '.gemini/settings.json'), JSON.stringify({
      mcpServers: { geminiServer: { httpUrl: 'https://gemini/mcp' } },
    }))
    await write(join(home, '.openclaw/openclaw.json'), `{
      mcp: { servers: { openclawServer: { command: "openclaw-mcp" } } },
    }`)
    await write(join(home, '.copilot/mcp-config.json'), JSON.stringify({
      mcpServers: { copilotServer: { command: 'copilot-mcp' } },
    }))
    await write(join(home, '.kiro/settings/mcp.json'), JSON.stringify({
      mcpServers: { kiroServer: { command: 'kiro-mcp', disabled: true } },
    }))
    await write(join(home, '.factory/mcp.json'), JSON.stringify({
      mcpServers: { droidServer: { command: 'droid-mcp' } },
    }))
    await write(join(home, '.cline/data/settings/cline_mcp_settings.json'), JSON.stringify({
      mcpServers: { clineServer: { command: 'cline-mcp' } },
    }))
    await write(join(home, '.config/crush/crush.json'), JSON.stringify({
      mcp: { crushServer: { type: 'stdio', command: 'crush-mcp' } },
    }))
    await write(join(home, '.config/amp/settings.json'), JSON.stringify({
      'amp.mcpServers': { ampServer: { command: 'amp-mcp' } },
    }))
    await write(join(home, '.junie/mcp/mcp.json'), JSON.stringify({
      mcpServers: { junieServer: { command: 'junie-mcp' } },
    }))
    await write(join(home, '.grok/config.toml'), `
[mcp_servers.grokServer]
command = "grok-mcp"
`)
    await write(join(home, '.vibe/config.toml'), `
[[mcp_servers]]
name = "vibeServer"
command = "vibe-mcp"
`)
    await write(join(home, '.config/kilo/kilo.json'), JSON.stringify({
      mcp: { kiloServer: { type: 'local', command: ['kilo', 'mcp'] } },
    }))
    await write(join(home, '.qwen/settings.json'), JSON.stringify({
      mcpServers: { qwenServer: { command: 'qwen-mcp' } },
    }))
    await write(join(home, '.kimi-code/mcp.json'), JSON.stringify({
      mcpServers: { kimiServer: { url: 'https://kimi/mcp' } },
    }))
    await write(join(cwd, '.trae/mcp.json'), JSON.stringify({
      mcpServers: { traeServer: { command: 'trae-mcp' } },
    }))
    await write(join(home, '.qoder/settings.json'), JSON.stringify({
      mcpServers: { qoderServer: { command: 'qoder-mcp' } },
    }))
    await write(join(home, '.trae/skills/trae-skill/SKILL.md'), '---\nname: trae-skill\n---\nbody')

    const scan = await new ExternalScanner(context()).scan()
    expect(scan.warnings).toEqual([])
    expect(scan.available.antigravity).toBe(true)
    expect(scan.available.openclaw).toBe(true)
    expect(scan.available.trae).toBe(true)
    expect(scan.mcp.map(entry => entry.server.name).sort()).toEqual([
      'ampServer', 'antigravityServer', 'clineServer', 'copilotServer', 'crushServer', 'droidServer',
      'geminiServer', 'grokServer', 'junieServer', 'kiloServer', 'kimiServer', 'kiroServer',
      'openclawServer', 'qoderServer', 'qwenServer', 'traeServer', 'vibeServer',
    ])
    expect(scan.mcp.find(entry => entry.server.name === 'geminiServer')?.server).toMatchObject({
      transport: 'streamable-http', url: 'https://gemini/mcp',
    })
    expect(scan.mcp.find(entry => entry.server.name === 'kiroServer')?.server.enabled).toBe(false)
    expect(scan.skills.map(entry => entry.skill.name)).toEqual(['trae-skill'])
  })

  it('names Gemini without CLI and scans Antigravity, Gemini and other agents skill roots', async () => {
    expect(EXTERNAL_AGENTS.find(agent => agent.id === 'gemini')?.name).toBe('Gemini')

    await write(join(home, '.gemini/antigravity/skills/agy-skill/SKILL.md'), '---\nname: agy-skill\n---\nbody')
    await write(join(home, '.gemini/antigravity/builtin/skills/agy-builtin/SKILL.md'), '---\nname: agy-builtin\n---\nbody')
    await write(join(home, '.gemini/skills/gemini-skill/SKILL.md'), '---\nname: gemini-skill\n---\nbody')
    await write(join(agentsHome, 'skills/shared-skill/SKILL.md'), '---\nname: shared-skill\n---\nbody')
    // Workspace `.agents/skills` belongs to the current project, not external agents — even via a `.claude/skills` symlink.
    await write(join(cwd, '.agents/skills/project-only/SKILL.md'), '---\nname: project-only\n---\nbody')
    await mkdir(join(cwd, '.claude'), { recursive: true })
    await symlink(join(cwd, '.agents/skills'), join(cwd, '.claude/skills'), 'dir')
    await write(join(home, '.copilot/skills/copilot-skill/SKILL.md'), '---\nname: copilot-skill\n---\nbody')
    await write(join(home, '.factory/skills/droid-skill/SKILL.md'), '---\nname: droid-skill\n---\nbody')
    await write(join(home, '.config/amp/skills/amp-skill/SKILL.md'), '---\nname: amp-skill\n---\nbody')
    await write(join(home, '.junie/skills/junie-skill/SKILL.md'), '---\nname: junie-skill\n---\nbody')
    await write(join(home, '.grok/skills/grok-skill/SKILL.md'), '---\nname: grok-skill\n---\nbody')
    await write(join(home, '.kimi/skills/kimi-skill/SKILL.md'), '---\nname: kimi-skill\n---\nbody')
    await write(join(home, '.kilocode/skills/kilo-legacy/SKILL.md'), '---\nname: kilo-legacy\n---\nbody')
    await write(join(cwd, '.cursor/skills/cursor-local/SKILL.md'), '---\nname: cursor-local\n---\nbody')
    await write(join(cwd, '.codebuddy/skills/cb-local/SKILL.md'), '---\nname: cb-local\n---\nbody')
    await write(join(cwd, '.workbuddy/skills/wb-local/SKILL.md'), '---\nname: wb-local\n---\nbody')
    await write(join(cwd, '.codex/skills/codex-local/SKILL.md'), '---\nname: codex-local\n---\nbody')
    await write(join(cwd, '.opencode/skills/oc-local/SKILL.md'), '---\nname: oc-local\n---\nbody')

    const scan = await new ExternalScanner(context()).scan()
    expect(scan.warnings).toEqual([])
    expect(scan.available.antigravity).toBe(true)
    expect(scan.available.gemini).toBe(true)
    // Shared ~/.agents/skills must not mark uninstalled agents available.
    expect(scan.available.openclaw).toBe(false)
    expect(scan.available.kiro).toBe(false)
    expect(scan.skills.some(entry => entry.skill.name === 'project-only')).toBe(false)

    const byAgent = (agent: string) => scan.skills.filter(entry => entry.agent === agent).map(entry => entry.skill.name).sort()
    expect(byAgent('antigravity')).toEqual(['agy-builtin', 'agy-skill', 'shared-skill'])
    expect(byAgent('claude')).toEqual([])
    expect(byAgent('gemini')).toEqual(['gemini-skill', 'shared-skill'])
    expect(byAgent('copilot')).toEqual(['copilot-skill', 'shared-skill'])
    expect(byAgent('droid')).toEqual(['droid-skill'])
    expect(byAgent('amp')).toEqual(['amp-skill', 'shared-skill'])
    expect(byAgent('junie')).toEqual(['junie-skill', 'shared-skill'])
    expect(byAgent('grok')).toEqual(['grok-skill', 'shared-skill'])
    expect(byAgent('kimi')).toEqual(['kimi-skill', 'shared-skill'])
    expect(byAgent('kilo')).toEqual(['kilo-legacy', 'shared-skill'])
    expect(byAgent('cursor')).toEqual(['cursor-local', 'shared-skill'])
    expect(byAgent('codebuddy')).toEqual(['cb-local'])
    expect(byAgent('workbuddy')).toEqual(['wb-local'])
    expect(byAgent('codex')).toEqual(['codex-local', 'shared-skill'])
    expect(byAgent('opencode')).toEqual(['oc-local', 'shared-skill'])
  })

  it('scans Cursor and Antigravity built-ins and skips Codex system cache', async () => {
    await write(join(home, '.cursor/skills-cursor/create-rule/SKILL.md'), '---\nname: create-rule\n---\nbody')
    await write(join(home, '.cursor/skills/mine/SKILL.md'), '---\nname: mine\n---\nbody')
    await write(join(home, '.gemini/antigravity/builtin/contrib/skills/extra/SKILL.md'), '---\nname: extra\n---\nbody')
    await write(join(home, '.codex/skills/.system/skill-creator/SKILL.md'), '---\nname: skill-creator\n---\nbody')
    await write(join(home, '.codex/skills/mine-codex/SKILL.md'), '---\nname: mine-codex\n---\nbody')

    const ctx = context()
    expect(isBuiltinSkillPath(join(home, '.cursor/skills-cursor/create-rule/SKILL.md'), ctx)).toBe(true)
    expect(isBuiltinSkillPath(join(home, '.codex/skills/.system'), ctx)).toBe(true)
    expect(isBuiltinSkillPath(join(home, '.gemini/antigravity/builtin/skills'), ctx)).toBe(true)
    expect(isBuiltinSkillPath(join(home, '.gemini/antigravity-cli/builtin/skills'), ctx)).toBe(true)
    expect(isBuiltinSkillPath(join(home, '.cursor/skills/mine/SKILL.md'), ctx)).toBe(false)
    expect(isBuiltinSkillPath(join(home, '.claude/skills/review/SKILL.md'), ctx)).toBe(false)
    expect(isBuiltinSkillPath(join(home, '.codex/skills/mine-codex/SKILL.md'), ctx)).toBe(false)

    const scan = await new ExternalScanner(ctx).scan()
    const names = (agent: string) => scan.skills.filter(entry => entry.agent === agent).map(entry => entry.skill.name).sort()
    expect(names('cursor')).toEqual(['create-rule', 'mine'])
    expect(names('antigravity')).toEqual(['extra'])
    expect(names('codex')).toEqual(['mine-codex'])
  })

  it('honors configured extra paths and finds one server or skill', async () => {
    const extraFile = join(workspace, 'extra', 'mcp.json')
    await write(extraFile, JSON.stringify({ mcpServers: { extra: { command: 'x' } } }))
    const extraSkillRoot = join(workspace, 'extra-skills')
    await write(join(extraSkillRoot, 'extra-skill', 'SKILL.md'), '---\nname: extra-skill\n---\nbody')
    const ctx = context({ cursor: { mcp: [extraFile], skills: [extraSkillRoot] } })
    const scanner = new ExternalScanner(ctx)
    expect(await scanner.findServer('cursor', 'extra')).toMatchObject({ command: 'x' })
    expect(await scanner.findServer('cursor', 'missing')).toBeUndefined()
    expect(await scanner.findSkill('cursor', 'extra-skill')).toMatchObject({ name: 'extra-skill' })
    await expect(scanner.findSkill('cursor', 'nope')).resolves.toBeUndefined()
  })

  it('scans a skill directory that is a symlink to a folder outside the root', async () => {
    const outside = join(workspace, 'outside')
    await write(join(outside, 'SKILL.md'), '---\nname: linked-skill\ndescription: from a link\n---\nbody')
    const root = join(home, '.claude/skills')
    await mkdir(root, { recursive: true })
    await symlink(outside, join(root, 'linked-skill'), 'dir')
    const scan = await new ExternalScanner(context()).scan()
    expect(scan.skills.map(entry => entry.skill.name)).toEqual(['linked-skill'])
    expect(scan.skills[0]?.skill.description).toBe('from a link')
  })

  it('refuses a symlinked markdown file that escapes the skill root', async () => {
    const outside = join(workspace, 'secret.md')
    await write(outside, '---\nname: secret\ndescription: x\n---\nTOPSECRET')
    const root = join(home, '.claude/skills')
    await mkdir(root, { recursive: true })
    await symlink(outside, join(root, 'secret.md'))
    const scan = await new ExternalScanner(context()).scan()
    expect(scan.skills).toEqual([])
    expect(scan.warnings.some(warning => warning.includes('escapes'))).toBe(true)
  })
})
