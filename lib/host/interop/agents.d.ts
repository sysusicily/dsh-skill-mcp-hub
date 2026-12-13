import type { AgentId, AgentView } from '../../shared/types.js';
/** Roots and overrides used when resolving an agent's files. */
export interface AgentContext {
    home: string;
    agentsHome: string;
    /** Workspace root used for project-scoped files. */
    cwd: string;
    /** Extra paths from the plugin config, merged after the defaults. */
    extra: Partial<Record<AgentId, {
        mcp?: string[];
        skills?: string[];
    }>>;
}
/** One file the scanner reads for MCP servers. */
export interface McpSource {
    path: string;
    /**
     * Whether the file exists to hold MCP servers. General settings and state
     * files are `false`: finding no server container there only means nothing is
     * configured, so the scanner must not report it as a problem.
     */
    expectServers: boolean;
}
/** One agent's file table. */
export interface AgentDefinition {
    id: AgentId;
    name: string;
    short: string;
    color: string;
    /** Path text shown in the UI, relative to home where possible. */
    sub: string;
    /** Files that may hold MCP servers, in precedence order. */
    mcpFiles: (ctx: AgentContext) => McpSource[];
    /** Directories scanned for skills. */
    skillRoots: (ctx: AgentContext) => string[];
    /** The config path the UI names as this agent's root. */
    rootLabel: (ctx: AgentContext) => string;
    /** Format of the first MCP file; later files are sniffed. */
    format: 'json' | 'jsonc' | 'toml';
}
/** Default workspace when the sandbox service publishes none. */
export declare function defaultAgentContext(extra?: AgentContext['extra']): AgentContext;
/**
 * Where a skill path lives.
 * Global `~/.agents` stays writable even though it also sits under the home
 * directory. A workspace path is project-level and stays read-only. Anything
 * else under the home directory is user-level.
 * @param path - skill file, skill directory, or skill root.
 * @param ctx - home, agents home, and workspace.
 * @returns `global`, `user`, or `project`.
 */
export declare function skillPlace(path: string, ctx: Pick<AgentContext, 'home' | 'agentsHome' | 'cwd'>): 'user' | 'global' | 'project';
/** User-level skills and the global `~/.agents` library can be uninstalled. */
export declare function isRemovableSkillPlace(place: 'user' | 'global' | 'project'): boolean;
/**
 * Shared skill roots read by multiple agents. Their presence alone does not
 * prove a particular agent is installed, so availability ignores them and the
 * scanner reads them only for agents that already have an own config or skill
 * directory on disk.
 */
export declare function isSharedSkillRoot(root: string, ctx: Pick<AgentContext, 'home' | 'agentsHome' | 'cwd'>): boolean;
/** Every external agent, in sidebar order; DSH is presented by the Host itself. */
export declare const EXTERNAL_AGENTS: readonly AgentDefinition[];
/** DSH's own presentation. */
export declare const DSH_VIEW: AgentView;
/**
 * Build the agent rows the page shows.
 * @param ctx - resolved roots.
 * @param available - per-agent availability from the scanner.
 * @param dshRoot - the profile patch path.
 * @returns DSH first, external agents after it.
 */
export declare function agentViews(ctx: AgentContext, available: Partial<Record<AgentId, boolean>>, dshRoot: string): AgentView[];
//# sourceMappingURL=agents.d.ts.map