/**
 * Agent definitions. Each entry names the MCP configuration files and Skill
 * roots this Hub reads for one third-party agent. MCP files are never written.
 * Skill uninstall may move one direct child of a user-level skill root, or of
 * the global `~/.agents` library, into the trash. Project roots and product
 * built-in roots stay read-only.
 * The `writable` flag stays false: the page still does not install into these agents.
 */
import { homedir } from 'node:os'
import { isAbsolute, join, relative, resolve } from 'node:path'
import type { AgentId, AgentView } from '../../shared/types.js'
import { expandHome } from '../util.js'

/** Roots and overrides used when resolving an agent's files. */
export interface AgentContext {
  home: string
  agentsHome: string
  /** Workspace root used for project-scoped files. */
  cwd: string
  /** Extra paths from the plugin config, merged after the defaults. */
  extra: Partial<Record<AgentId, { mcp?: string[]; skills?: string[] }>>
}

/** One file the scanner reads for MCP servers. */
export interface McpSource {
  path: string
  /**
   * Whether the file exists to hold MCP servers. General settings and state
   * files are `false`: finding no server container there only means nothing is
   * configured, so the scanner must not report it as a problem.
   */
  expectServers: boolean
}

/** One agent's file table. */
export interface AgentDefinition {
  id: AgentId
  name: string
  short: string
  color: string
  /** Path text shown in the UI, relative to home where possible. */
  sub: string
  /** Files that may hold MCP servers, in precedence order. */
  mcpFiles: (ctx: AgentContext) => McpSource[]
  /** Directories scanned for skills. */
  skillRoots: (ctx: AgentContext) => string[]
  /** The config path the UI names as this agent's root. */
  rootLabel: (ctx: AgentContext) => string
  /** Format of the first MCP file; later files are sniffed. */
  format: 'json' | 'jsonc' | 'toml'
}

/** Default workspace when the sandbox service publishes none. */
export function defaultAgentContext(extra: AgentContext['extra'] = {}): AgentContext {
  return {
    home: homedir(),
    agentsHome: process.env.DSH_AGENTS_HOME ?? join(homedir(), '.agents'),
    cwd: process.cwd(),
    extra,
  }
}

/** A file whose only job is holding MCP servers. */
const mcpFile = (path: string): McpSource => ({ path, expectServers: true })

/** A general settings or state file that may also carry an MCP section. */
const sharedFile = (path: string): McpSource => ({ path, expectServers: false })

/** Configured extra paths are explicit, so they count as MCP files. */
function mergeExtra(ctx: AgentContext, id: AgentId, kind: 'mcp' | 'skills'): string[] {
  const configured = ctx.extra[id]?.[kind] ?? []
  return configured.map(value => expandHome(value, ctx.home))
}

/** Extra MCP paths, treated as dedicated MCP files because the user named them. */
function extraMcpFiles(ctx: AgentContext, id: AgentId): McpSource[] {
  return mergeExtra(ctx, id, 'mcp').map(mcpFile)
}

/** True when `child` is `parent` or a path inside it. */
function within(parent: string, child: string): boolean {
  const base = resolve(parent)
  const target = resolve(child)
  const rel = relative(base, target)
  return rel === '' || (!rel.startsWith('..') && !isAbsolute(rel))
}

/**
 * Where a skill path lives.
 * Global `~/.agents` stays writable even though it also sits under the home
 * directory. A workspace path is project-level and stays read-only. Anything
 * else under the home directory is user-level.
 * @param path - skill file, skill directory, or skill root.
 * @param ctx - home, agents home, and workspace.
 * @returns `global`, `user`, or `project`.
 */
export function skillPlace(path: string, ctx: Pick<AgentContext, 'home' | 'agentsHome' | 'cwd'>): 'user' | 'global' | 'project' {
  if (within(ctx.agentsHome, path) || within(configDir(ctx.home, 'agents'), path)) return 'global'
  if (within(ctx.cwd, path) && resolve(path) !== resolve(ctx.cwd)) return 'project'
  if (within(ctx.home, path)) return 'user'
  return 'project'
}

/** User-level skills and the global `~/.agents` library can be uninstalled. */
export function isRemovableSkillPlace(place: 'user' | 'global' | 'project'): boolean {
  return place !== 'project'
}

/**
 * Product-shipped skill trees. The page still scans them. Uninstall does not.
 *
 * Only agents that drop built-ins into a directory this hub already scans are
 * listed. The others keep built-ins inside the install, off these roots, so a
 * skill found there was put there by the user:
 *
 * - Claude Code, CodeBuddy, WorkBuddy, Gemini, Qwen, OpenCode, OpenClaw,
 *   Copilot, Kiro, Droid, Cline, Crush, Amp, Junie, Grok, Vibe, Kilo, Kimi,
 *   Trae, Qoder: built-ins ship with the product, not in the user skills dir.
 * - Cursor: `~/.cursor/skills-cursor` is Cursor-managed. `~/.cursor/skills` is the user.
 * - Codex: `~/.codex/skills/.system` is the embedded cache. Other children of
 *   `~/.codex/skills` are user skills. The scanner skips the hidden cache.
 * - Antigravity: `~/.gemini/antigravity/builtin` and
 *   `~/.gemini/antigravity-cli/builtin` ship with the app. `skills`,
 *   `global_skills`, and `~/.gemini/config/skills` are user skills.
 *
 * @param path - skill root, skill directory, or skill file.
 * @param ctx - home directory used to resolve the built-in trees.
 * @returns true when the path is inside a product-managed skill tree.
 */
export function isBuiltinSkillPath(path: string, ctx: Pick<AgentContext, 'home'>): boolean {
  const roots = [
    join(ctx.home, '.cursor/skills-cursor'),
    join(ctx.home, '.codex/skills/.system'),
    join(ctx.home, '.gemini/antigravity/builtin'),
    join(ctx.home, '.gemini/antigravity-cli/builtin'),
  ]
  return roots.some(root => within(root, path))
}

/**
 * Shared skill roots read by multiple agents. Their presence alone does not
 * prove a particular agent is installed, so availability ignores them and the
 * scanner reads them only for agents that already have an own config or skill
 * directory on disk.
 */
export function isSharedSkillRoot(root: string, ctx: Pick<AgentContext, 'home' | 'agentsHome'>): boolean {
  const target = resolve(root)
  return target === resolve(join(ctx.agentsHome, 'skills'))
    || target === resolve(configDir(ctx.home, 'agents/skills'))
}

const claude: AgentDefinition = {
  id: 'claude',
  name: 'Claude Code',
  short: 'CC',
  color: '#b2623c',
  sub: '~/.claude',
  format: 'json',
  mcpFiles: (ctx) => [
    // Claude Code writes this state file on first run, so an MCP-free copy is normal.
    sharedFile(join(ctx.home, '.claude.json')),
    sharedFile(join(ctx.home, '.claude/settings.json')),
    mcpFile(join(ctx.cwd, '.mcp.json')),
    ...extraMcpFiles(ctx, 'claude'),
  ],
  skillRoots: (ctx) => [join(ctx.home, '.claude/skills'), join(ctx.cwd, '.claude/skills'), ...mergeExtra(ctx, 'claude', 'skills')],
  rootLabel: (ctx) => join(ctx.home, '.claude/settings.json'),
}

const cursor: AgentDefinition = {
  id: 'cursor',
  name: 'Cursor',
  short: 'CU',
  color: '#3a5d94',
  sub: '~/.cursor',
  format: 'json',
  mcpFiles: (ctx) => [mcpFile(join(ctx.home, '.cursor/mcp.json')), mcpFile(join(ctx.cwd, '.cursor/mcp.json')), ...extraMcpFiles(ctx, 'cursor')],
  skillRoots: (ctx) => [
    join(ctx.home, '.cursor/skills'),
    join(ctx.home, '.cursor/skills-cursor'),
    join(ctx.cwd, '.cursor/skills'),
    join(ctx.agentsHome, 'skills'),
    ...mergeExtra(ctx, 'cursor', 'skills'),
  ],
  rootLabel: (ctx) => join(ctx.home, '.cursor/mcp.json'),
}

const codebuddy: AgentDefinition = {
  id: 'codebuddy',
  name: 'CodeBuddy CLI',
  short: 'CB',
  color: '#7a5195',
  sub: '~/.codebuddy',
  format: 'json',
  mcpFiles: (ctx) => [mcpFile(join(ctx.home, '.codebuddy/mcp.json')), mcpFile(join(ctx.cwd, '.codebuddy/mcp.json')), ...extraMcpFiles(ctx, 'codebuddy')],
  skillRoots: (ctx) => [join(ctx.home, '.codebuddy/skills'), join(ctx.cwd, '.codebuddy/skills'), ...mergeExtra(ctx, 'codebuddy', 'skills')],
  rootLabel: (ctx) => join(ctx.home, '.codebuddy/mcp.json'),
}

const workbuddy: AgentDefinition = {
  id: 'workbuddy',
  name: 'WorkBuddy',
  short: 'WB',
  color: '#a06b24',
  sub: '~/.workbuddy',
  format: 'json',
  mcpFiles: (ctx) => [
    mcpFile(join(ctx.home, '.workbuddy/mcp.json')),
    mcpFile(join(ctx.home, '.workbuddy/connectors.json')),
    ...extraMcpFiles(ctx, 'workbuddy'),
  ],
  skillRoots: (ctx) => [join(ctx.home, '.workbuddy/skills'), join(ctx.cwd, '.workbuddy/skills'), ...mergeExtra(ctx, 'workbuddy', 'skills')],
  rootLabel: (ctx) => join(ctx.home, '.workbuddy/mcp.json'),
}

const codex: AgentDefinition = {
  id: 'codex',
  name: 'Codex CLI',
  short: 'CX',
  color: '#4f6b52',
  sub: '~/.codex',
  format: 'toml',
  mcpFiles: (ctx) => [
    // Codex keeps MCP servers beside models and TUI settings in one config file.
    sharedFile(join(ctx.home, '.codex/config.toml')),
    sharedFile(join(ctx.home, '.config/codex/config.toml')),
    sharedFile(join(ctx.cwd, '.codex/config.toml')),
    ...extraMcpFiles(ctx, 'codex'),
  ],
  skillRoots: (ctx) => [
    join(ctx.home, '.codex/skills'),
    join(ctx.cwd, '.codex/skills'),
    join(ctx.agentsHome, 'skills'),
    ...mergeExtra(ctx, 'codex', 'skills'),
  ],
  rootLabel: (ctx) => join(ctx.home, '.codex/config.toml'),
}

const opencode: AgentDefinition = {
  id: 'opencode',
  name: 'OpenCode',
  short: 'OC',
  color: '#6a5d8c',
  sub: '~/.config/opencode',
  format: 'json',
  mcpFiles: (ctx) => [
    // OpenCode's config carries plugins too, so MCP is only one of its sections.
    // `.jsonc` wins when both exist; the scanner folds duplicate server names.
    sharedFile(join(ctx.home, '.config/opencode/opencode.jsonc')),
    sharedFile(join(ctx.home, '.config/opencode/opencode.json')),
    sharedFile(join(ctx.cwd, 'opencode.jsonc')),
    sharedFile(join(ctx.cwd, 'opencode.json')),
    sharedFile(join(ctx.cwd, '.opencode/opencode.jsonc')),
    sharedFile(join(ctx.cwd, '.opencode/opencode.json')),
    ...extraMcpFiles(ctx, 'opencode'),
  ],
  skillRoots: (ctx) => [
    join(ctx.home, '.config/opencode/skills'),
    join(ctx.cwd, '.opencode/skills'),
    join(ctx.agentsHome, 'skills'),
    ...mergeExtra(ctx, 'opencode', 'skills'),
  ],
  rootLabel: (ctx) => join(ctx.home, '.config/opencode/opencode.json'),
}

/** %APPDATA% on Windows, ~/.config elsewhere. */
function configDir(home: string, ...parts: string[]): string {
  const base = process.platform === 'win32'
    ? (process.env.APPDATA ?? join(home, 'AppData/Roaming'))
    : join(home, '.config')
  return join(base, ...parts)
}

const antigravity: AgentDefinition = {
  id: 'antigravity',
  name: 'Antigravity',
  short: 'AG',
  color: '#5b6ee1',
  sub: '~/.gemini/antigravity',
  format: 'json',
  mcpFiles: (ctx) => [
    mcpFile(join(ctx.home, '.gemini/antigravity/mcp_config.json')),
    mcpFile(join(ctx.home, '.gemini/config/mcp_config.json')),
    mcpFile(join(ctx.cwd, '.agents/mcp_config.json')),
    ...extraMcpFiles(ctx, 'antigravity'),
  ],
  skillRoots: (ctx) => [
    join(ctx.home, '.gemini/antigravity/skills'),
    join(ctx.home, '.gemini/antigravity/global_skills'),
    join(ctx.home, '.gemini/antigravity/builtin/skills'),
    join(ctx.home, '.gemini/antigravity/builtin/contrib/skills'),
    join(ctx.home, '.gemini/config/skills'),
    join(ctx.cwd, '.agent/skills'),
    join(ctx.agentsHome, 'skills'),
    ...mergeExtra(ctx, 'antigravity', 'skills'),
  ],
  rootLabel: (ctx) => join(ctx.home, '.gemini/antigravity/mcp_config.json'),
}

const gemini: AgentDefinition = {
  id: 'gemini',
  name: 'Gemini',
  short: 'GM',
  color: '#3c7a9e',
  sub: '~/.gemini',
  format: 'json',
  mcpFiles: (ctx) => [
    sharedFile(join(ctx.home, '.gemini/settings.json')),
    sharedFile(join(ctx.cwd, '.gemini/settings.json')),
    ...extraMcpFiles(ctx, 'gemini'),
  ],
  skillRoots: (ctx) => [
    join(ctx.home, '.gemini/skills'),
    join(ctx.cwd, '.gemini/skills'),
    join(ctx.agentsHome, 'skills'),
    ...mergeExtra(ctx, 'gemini', 'skills'),
  ],
  rootLabel: (ctx) => join(ctx.home, '.gemini/settings.json'),
}

const openclaw: AgentDefinition = {
  id: 'openclaw',
  name: 'OpenClaw',
  short: 'OW',
  color: '#c45c26',
  sub: '~/.openclaw',
  format: 'json',
  mcpFiles: (ctx) => [
    // The file is JSON5 and holds channels and agents beside mcp.servers.
    sharedFile(join(ctx.home, '.openclaw/openclaw.json')),
    ...extraMcpFiles(ctx, 'openclaw'),
  ],
  skillRoots: (ctx) => [
    join(ctx.home, '.openclaw/skills'),
    join(ctx.agentsHome, 'skills'),
    ...mergeExtra(ctx, 'openclaw', 'skills'),
  ],
  rootLabel: (ctx) => join(ctx.home, '.openclaw/openclaw.json'),
}

const copilot: AgentDefinition = {
  id: 'copilot',
  name: 'GitHub Copilot CLI',
  short: 'CP',
  color: '#57606a',
  sub: '~/.copilot',
  format: 'json',
  mcpFiles: (ctx) => [
    mcpFile(join(ctx.home, '.copilot/mcp-config.json')),
    mcpFile(join(ctx.cwd, '.github/mcp.json')),
    ...extraMcpFiles(ctx, 'copilot'),
  ],
  skillRoots: (ctx) => [
    join(ctx.home, '.copilot/skills'),
    join(ctx.cwd, '.github/skills'),
    join(ctx.agentsHome, 'skills'),
    ...mergeExtra(ctx, 'copilot', 'skills'),
  ],
  rootLabel: (ctx) => join(ctx.home, '.copilot/mcp-config.json'),
}

const kiro: AgentDefinition = {
  id: 'kiro',
  name: 'Kiro',
  short: 'KR',
  color: '#8b5e3c',
  sub: '~/.kiro',
  format: 'json',
  mcpFiles: (ctx) => [
    mcpFile(join(ctx.home, '.kiro/settings/mcp.json')),
    mcpFile(join(ctx.cwd, '.kiro/settings/mcp.json')),
    ...extraMcpFiles(ctx, 'kiro'),
  ],
  skillRoots: (ctx) => [
    join(ctx.home, '.kiro/skills'),
    join(ctx.cwd, '.kiro/skills'),
    join(ctx.agentsHome, 'skills'),
    ...mergeExtra(ctx, 'kiro', 'skills'),
  ],
  rootLabel: (ctx) => join(ctx.home, '.kiro/settings/mcp.json'),
}

const droid: AgentDefinition = {
  id: 'droid',
  name: 'Factory Droid',
  short: 'FD',
  color: '#3d6b4f',
  sub: '~/.factory',
  format: 'json',
  mcpFiles: (ctx) => [
    mcpFile(join(ctx.home, '.factory/mcp.json')),
    mcpFile(join(ctx.cwd, '.factory/mcp.json')),
    ...extraMcpFiles(ctx, 'droid'),
  ],
  skillRoots: (ctx) => [
    join(ctx.home, '.factory/skills'),
    join(ctx.cwd, '.factory/skills'),
    ...mergeExtra(ctx, 'droid', 'skills'),
  ],
  rootLabel: (ctx) => join(ctx.home, '.factory/mcp.json'),
}

const cline: AgentDefinition = {
  id: 'cline',
  name: 'Cline CLI',
  short: 'CN',
  color: '#0e8a7d',
  sub: '~/.cline',
  format: 'json',
  mcpFiles: (ctx) => [
    mcpFile(join(ctx.home, '.cline/data/settings/cline_mcp_settings.json')),
    ...extraMcpFiles(ctx, 'cline'),
  ],
  skillRoots: (ctx) => [join(ctx.home, '.cline/skills'), join(ctx.cwd, '.cline/skills'), ...mergeExtra(ctx, 'cline', 'skills')],
  rootLabel: (ctx) => join(ctx.home, '.cline/data/settings/cline_mcp_settings.json'),
}

const crush: AgentDefinition = {
  id: 'crush',
  name: 'Crush',
  short: 'CR',
  color: '#c26b8a',
  sub: '~/.config/crush',
  format: 'json',
  mcpFiles: (ctx) => [
    sharedFile(join(ctx.home, '.config/crush/crush.json')),
    sharedFile(join(ctx.home, '.config/crush/crushrc')),
    sharedFile(join(ctx.cwd, 'crush.json')),
    sharedFile(join(ctx.cwd, '.crush.json')),
    sharedFile(join(ctx.cwd, '.crushrc')),
    ...extraMcpFiles(ctx, 'crush'),
  ],
  skillRoots: (ctx) => [
    join(ctx.home, '.config/crush/skills'),
    join(ctx.cwd, '.crush/skills'),
    configDir(ctx.home, 'agents/skills'),
    join(ctx.agentsHome, 'skills'),
    ...mergeExtra(ctx, 'crush', 'skills'),
  ],
  rootLabel: (ctx) => join(ctx.home, '.config/crush/crush.json'),
}

const amp: AgentDefinition = {
  id: 'amp',
  name: 'Amp',
  short: 'AM',
  color: '#5c6bc0',
  sub: '~/.config/amp',
  format: 'json',
  mcpFiles: (ctx) => [
    sharedFile(configDir(ctx.home, 'amp/settings.json')),
    sharedFile(join(ctx.cwd, '.amp/settings.json')),
    ...extraMcpFiles(ctx, 'amp'),
  ],
  skillRoots: (ctx) => [
    configDir(ctx.home, 'amp/skills'),
    configDir(ctx.home, 'agents/skills'),
    join(ctx.agentsHome, 'skills'),
    ...mergeExtra(ctx, 'amp', 'skills'),
  ],
  rootLabel: (ctx) => configDir(ctx.home, 'amp/settings.json'),
}

const junie: AgentDefinition = {
  id: 'junie',
  name: 'Junie',
  short: 'JN',
  color: '#c4476a',
  sub: '~/.junie',
  format: 'json',
  mcpFiles: (ctx) => [
    mcpFile(join(ctx.home, '.junie/mcp/mcp.json')),
    mcpFile(join(ctx.cwd, '.junie/mcp/mcp.json')),
    ...extraMcpFiles(ctx, 'junie'),
  ],
  skillRoots: (ctx) => [
    join(ctx.home, '.junie/skills'),
    join(ctx.cwd, '.junie/skills'),
    join(ctx.agentsHome, 'skills'),
    ...mergeExtra(ctx, 'junie', 'skills'),
  ],
  rootLabel: (ctx) => join(ctx.home, '.junie/mcp/mcp.json'),
}

const grok: AgentDefinition = {
  id: 'grok',
  name: 'Grok Build',
  short: 'GK',
  color: '#3d3a36',
  sub: '~/.grok',
  format: 'toml',
  mcpFiles: (ctx) => [
    sharedFile(join(ctx.home, '.grok/config.toml')),
    sharedFile(join(ctx.cwd, '.grok/config.toml')),
    ...extraMcpFiles(ctx, 'grok'),
  ],
  skillRoots: (ctx) => [
    join(ctx.home, '.grok/skills'),
    join(ctx.cwd, '.grok/skills'),
    join(ctx.agentsHome, 'skills'),
    ...mergeExtra(ctx, 'grok', 'skills'),
  ],
  rootLabel: (ctx) => join(ctx.home, '.grok/config.toml'),
}

const vibe: AgentDefinition = {
  id: 'vibe',
  name: 'Mistral Vibe',
  short: 'MV',
  color: '#d4783a',
  sub: '~/.vibe',
  format: 'toml',
  mcpFiles: (ctx) => [
    sharedFile(join(ctx.home, '.vibe/config.toml')),
    sharedFile(join(ctx.cwd, '.vibe/config.toml')),
    ...extraMcpFiles(ctx, 'vibe'),
  ],
  skillRoots: (ctx) => [join(ctx.home, '.vibe/skills'), join(ctx.cwd, '.vibe/skills'), ...mergeExtra(ctx, 'vibe', 'skills')],
  rootLabel: (ctx) => join(ctx.home, '.vibe/config.toml'),
}

const kilo: AgentDefinition = {
  id: 'kilo',
  name: 'Kilo Code',
  short: 'KO',
  color: '#6b7c3a',
  sub: '~/.config/kilo',
  format: 'json',
  mcpFiles: (ctx) => [
    sharedFile(join(ctx.home, '.config/kilo/kilo.jsonc')),
    sharedFile(join(ctx.home, '.config/kilo/kilo.json')),
    sharedFile(join(ctx.cwd, '.kilo/kilo.jsonc')),
    sharedFile(join(ctx.cwd, '.kilo/kilo.json')),
    sharedFile(join(ctx.cwd, 'kilo.jsonc')),
    sharedFile(join(ctx.cwd, 'kilo.json')),
    ...extraMcpFiles(ctx, 'kilo'),
  ],
  skillRoots: (ctx) => [
    join(ctx.home, '.kilo/skills'),
    join(ctx.home, '.kilocode/skills'),
    join(ctx.cwd, '.kilo/skills'),
    join(ctx.cwd, '.kilocode/skills'),
    join(ctx.agentsHome, 'skills'),
    ...mergeExtra(ctx, 'kilo', 'skills'),
  ],
  rootLabel: (ctx) => join(ctx.home, '.config/kilo/kilo.json'),
}

const qwen: AgentDefinition = {
  id: 'qwen',
  name: 'Qwen Code',
  short: 'QW',
  color: '#5a4a9a',
  sub: '~/.qwen',
  format: 'json',
  mcpFiles: (ctx) => [
    sharedFile(join(ctx.home, '.qwen/settings.json')),
    sharedFile(join(ctx.cwd, '.qwen/settings.json')),
    ...extraMcpFiles(ctx, 'qwen'),
  ],
  skillRoots: (ctx) => [join(ctx.home, '.qwen/skills'), join(ctx.cwd, '.qwen/skills'), ...mergeExtra(ctx, 'qwen', 'skills')],
  rootLabel: (ctx) => join(ctx.home, '.qwen/settings.json'),
}

const kimi: AgentDefinition = {
  id: 'kimi',
  name: 'Kimi Code',
  short: 'KM',
  color: '#1f4b99',
  sub: '~/.kimi-code',
  format: 'json',
  mcpFiles: (ctx) => [
    mcpFile(join(ctx.home, '.kimi-code/mcp.json')),
    mcpFile(join(ctx.cwd, '.kimi-code/mcp.json')),
    ...extraMcpFiles(ctx, 'kimi'),
  ],
  skillRoots: (ctx) => [
    join(ctx.home, '.kimi/skills'),
    join(ctx.home, '.kimi-code/skills'),
    join(ctx.cwd, '.kimi/skills'),
    join(ctx.cwd, '.kimi-code/skills'),
    configDir(ctx.home, 'agents/skills'),
    join(ctx.agentsHome, 'skills'),
    ...mergeExtra(ctx, 'kimi', 'skills'),
  ],
  rootLabel: (ctx) => join(ctx.home, '.kimi-code/mcp.json'),
}

const trae: AgentDefinition = {
  id: 'trae',
  name: 'Trae',
  short: 'TR',
  color: '#2b6cb0',
  sub: '~/.trae',
  format: 'json',
  mcpFiles: (ctx) => [
    mcpFile(join(ctx.cwd, '.trae/mcp.json')),
    ...extraMcpFiles(ctx, 'trae'),
  ],
  skillRoots: (ctx) => [join(ctx.home, '.trae/skills'), join(ctx.cwd, '.trae/skills'), ...mergeExtra(ctx, 'trae', 'skills')],
  rootLabel: (ctx) => join(ctx.cwd, '.trae/mcp.json'),
}

const qoder: AgentDefinition = {
  id: 'qoder',
  name: 'Qoder',
  short: 'QD',
  color: '#0f766e',
  sub: '~/.qoder',
  format: 'json',
  mcpFiles: (ctx) => [
    sharedFile(join(ctx.home, '.qoder/settings.json')),
    sharedFile(join(ctx.cwd, '.qoder/settings.json')),
    sharedFile(join(ctx.cwd, '.qoder/settings.local.json')),
    ...extraMcpFiles(ctx, 'qoder'),
  ],
  skillRoots: (ctx) => [join(ctx.home, '.qoder/skills'), join(ctx.cwd, '.qoder/skills'), ...mergeExtra(ctx, 'qoder', 'skills')],
  rootLabel: (ctx) => join(ctx.home, '.qoder/settings.json'),
}

/** Every external agent, in sidebar order; DSH is presented by the Host itself. */
export const EXTERNAL_AGENTS: readonly AgentDefinition[] = [
  claude, cursor, codebuddy, workbuddy, codex, opencode,
  antigravity, gemini, openclaw, copilot, kiro, droid, cline, crush, amp, junie, grok, vibe, kilo,
  qwen, kimi, trae, qoder,
]

/** DSH's own presentation. */
export const DSH_VIEW: AgentView = {
  id: 'dsh',
  name: 'DeepSeek Harness',
  short: 'DSH',
  color: '#0e6b60',
  sub: '当前 profile',
  root: 'cordis.patch.yml',
  writable: true,
  available: true,
}

/**
 * Build the agent rows the page shows.
 * @param ctx - resolved roots.
 * @param available - per-agent availability from the scanner.
 * @param dshRoot - the profile patch path.
 * @returns DSH first, external agents after it.
 */
export function agentViews(ctx: AgentContext, available: Partial<Record<AgentId, boolean>>, dshRoot: string): AgentView[] {
  const dsh: AgentView = { ...DSH_VIEW, root: dshRoot }
  const external = EXTERNAL_AGENTS.map((definition): AgentView => ({
    id: definition.id,
    name: definition.name,
    short: definition.short,
    color: definition.color,
    sub: definition.sub,
    root: definition.rootLabel(ctx),
    writable: false,
    available: available[definition.id] === true,
  }))
  return [dsh, ...external]
}
