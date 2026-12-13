/**
 * Read-only scanner for other agents' MCP configuration and Skill directories.
 * Files are parsed as untrusted input: bounded reads, a fixed path table, one
 * directory level for skills, and mtime caching across snapshot rebuilds.
 */
import { join } from 'node:path';
import { exists, MAX_CONFIG_BYTES, mtimeOf, readFileIfPresent } from '../util.js';
import { EXTERNAL_AGENTS, isSharedSkillRoot } from './agents.js';
import { parseConfigText, sniffFormat } from './parse-config.js';
import { scanSkillRoots } from './skills.js';
/** mtime-keyed cache so the 2s poll does not re-parse unchanged files. */
export class ScanCache {
    files = new Map();
    /**
     * Read one file through the cache.
     * @param file - path to read.
     * @param projectCwd - workspace used for Claude Code project selection.
     * @param expectServers - whether a missing server container is a warning.
     * @returns servers and warnings.
     */
    async read(file, projectCwd, expectServers = true) {
        const key = `${expectServers ? 'strict' : 'quiet'}\u0000${file}`;
        const mtime = await mtimeOf(file);
        if (mtime === undefined)
            return { mtime: -1, servers: [], warnings: [] };
        const cached = this.files.get(key);
        if (cached !== undefined && cached.mtime === mtime)
            return cached;
        let text;
        try {
            text = await readFileIfPresent(file, MAX_CONFIG_BYTES);
        }
        catch (error) {
            const entry = {
                mtime,
                servers: [],
                warnings: [`${file}：${error instanceof Error ? error.message : String(error)}`],
            };
            this.files.set(key, entry);
            return entry;
        }
        if (text === undefined)
            return { mtime, servers: [], warnings: [] };
        try {
            const format = sniffFormat(file, text);
            const parsed = parseConfigText(text, format, projectCwd, { reportMissingContainer: expectServers });
            const entry = { mtime, servers: parsed.servers, warnings: parsed.warnings };
            this.files.set(key, entry);
            return entry;
        }
        catch (error) {
            const entry = {
                mtime,
                servers: [],
                warnings: [`${file}：${error instanceof Error ? error.message : String(error)}`],
            };
            this.files.set(key, entry);
            return entry;
        }
    }
    /** Drop cache entries for a path, used after an import touches DSH only. */
    invalidate(file) {
        for (const key of this.files.keys()) {
            if (key.endsWith(`\u0000${file}`))
                this.files.delete(key);
        }
    }
}
/** The scanner. */
export class ExternalScanner {
    context;
    cache = new ScanCache();
    constructor(context) {
        this.context = context;
    }
    /**
     * Scan every external agent.
     * @returns servers, skills, availability and warnings.
     */
    async scan() {
        const mcp = [];
        const skills = [];
        const warnings = [];
        const available = {};
        for (const definition of EXTERNAL_AGENTS) {
            let agentAvailable = false;
            for (const source of definition.mcpFiles(this.context)) {
                if (!(await exists(source.path)))
                    continue;
                agentAvailable = true;
                const result = await this.cache.read(source.path, this.context.cwd, source.expectServers);
                warnings.push(...result.warnings);
                for (const server of result.servers)
                    mcp.push({ agent: definition.id, file: source.path, server });
            }
            const roots = definition.skillRoots(this.context);
            const ownRoots = roots.filter(root => !isSharedSkillRoot(root, this.context));
            const sharedRoots = roots.filter(root => isSharedSkillRoot(root, this.context));
            if (ownRoots.length > 0) {
                const ownScan = await scanSkillRoots(ownRoots);
                warnings.push(...ownScan.warnings);
                for (const isAvailable of ownScan.available.values())
                    agentAvailable = agentAvailable || isAvailable;
                if (agentAvailable && sharedRoots.length > 0) {
                    const sharedScan = await scanSkillRoots(sharedRoots);
                    warnings.push(...sharedScan.warnings);
                    for (const [key, skill] of sharedScan.skills) {
                        if (!ownScan.skills.has(key))
                            ownScan.skills.set(key, skill);
                    }
                }
                for (const skill of ownScan.skills.values())
                    skills.push({ agent: definition.id, skill });
            }
            else if (agentAvailable && sharedRoots.length > 0) {
                const sharedScan = await scanSkillRoots(sharedRoots);
                warnings.push(...sharedScan.warnings);
                for (const skill of sharedScan.skills.values())
                    skills.push({ agent: definition.id, skill });
            }
            available[definition.id] = agentAvailable;
        }
        return { mcp, skills, available, warnings };
    }
    /**
     * Find the source file that holds one server, for the Host-side import draft.
     * @param agent - owning agent.
     * @param name - normalized server name.
     * @returns the normalized server, or undefined.
     */
    async findServer(agent, name) {
        const definition = EXTERNAL_AGENTS.find(entry => entry.id === agent);
        if (definition === undefined)
            return undefined;
        for (const source of definition.mcpFiles(this.context)) {
            const result = await this.cache.read(source.path, this.context.cwd, source.expectServers);
            const found = result.servers.find(server => server.name === name);
            if (found !== undefined)
                return found;
        }
        return undefined;
    }
    /**
     * Find one skill by normalized name under an agent's roots.
     * @param agent - owning agent.
     * @param name - normalized skill name.
     * @returns the scanned skill, or undefined.
     */
    async findSkill(agent, name) {
        const definition = EXTERNAL_AGENTS.find(entry => entry.id === agent);
        if (definition === undefined)
            return undefined;
        for (const root of definition.skillRoots(this.context)) {
            const scan = await scanSkillRoots([root]);
            const found = scan.skills.get(name);
            if (found !== undefined)
                return found;
        }
        return undefined;
    }
}
/** The path of a flat skill file inside a root, used by the installer. */
export function flatSkillPath(root, name) {
    return join(root, `${name}.md`);
}
//# sourceMappingURL=scan.js.map