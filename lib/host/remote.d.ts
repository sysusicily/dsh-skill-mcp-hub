/**
 * The Host Remote surface. Every method re-validates its wire arguments before
 * it touches configuration or the filesystem; the TypeScript types are only a
 * compile-time contract.
 */
import type { Context } from '@deepseek-ai/cordis';
import { TypertRemoteService } from '@deepseek-ai/dsh-typert-protocol';
import type { BulkImportResult, CatalogItem, HubSnapshot, InstallResult, McpEditDraft, MutationResult, ParsedMcpPreview, ProbeView, SkillContentView, UndoResult } from '../shared/types.js';
import type { DshMcpAdapter } from './dsh-mcp.js';
import type { DshSkillsAdapter } from './dsh-skills.js';
import type { ExternalSkillRemover } from './external-skills.js';
import type { InstallCoordinator } from './install.js';
import type { SnapshotBuilder } from './snapshot.js';
import type { UndoRegistry } from './undo.js';
import type { TrashBin } from './trash.js';
interface RemoteDeps {
    ctx: Context;
    builder: SnapshotBuilder;
    mcp: DshMcpAdapter;
    skills: DshSkillsAdapter;
    externalSkills: ExternalSkillRemover;
    installs: InstallCoordinator;
    undo: UndoRegistry;
    trash: TrashBin;
}
/** Namespace service mounted as `ctx.capabilityHub`. */
export declare class CapabilityHubRemote extends TypertRemoteService {
    private readonly deps;
    private readonly watchers;
    private readonly lifetime;
    constructor(ctx: Context, deps: RemoteDeps);
    private touch;
    /** Read the current page state. */
    snapshot(): Promise<HubSnapshot>;
    /**
     * Stream snapshots while they change.
     * @param signal - caller cancellation.
     * @returns the initial snapshot and every later revision.
     */
    watch(signal: AbortSignal): AsyncIterable<HubSnapshot>;
    /** Parse pasted configuration into a masked preview. */
    parseMcpConfig(text: string): Promise<ParsedMcpPreview>;
    /** Install selected preview items. */
    installParsed(token: string, indices: number[]): Promise<InstallResult>;
    /** Install one MCP server from the install dialog. */
    installMcp(input: unknown): Promise<InstallResult>;
    /** Update one inserted MCP row. */
    updateMcp(name: string, input: unknown): Promise<MutationResult>;
    /** Remove one inserted MCP row. */
    removeMcp(name: string): Promise<MutationResult>;
    /** Enable or disable one MCP row. */
    setMcpEnabled(name: string, enabled: boolean): Promise<MutationResult>;
    /** Restart one MCP server. */
    restartMcp(name: string): Promise<MutationResult>;
    /** Probe one MCP server. */
    probeMcp(name: string): Promise<ProbeView>;
    /** Read the edit draft of one inserted row. */
    getMcpDraft(name: string): Promise<McpEditDraft>;
    /** Install one skill from a directory, file or Git URL. */
    installSkill(input: unknown): Promise<InstallResult>;
    /** Install one skill from an uploaded zip / tar.gz archive. */
    installSkillArchive(input: unknown): Promise<InstallResult>;
    /**
     * Remove one skill. `dsh` removes the DSH copy unless it is bundled; any
     * other agent id removes that agent's user-installed skill files. Built-in
     * skill directories are refused.
     *
     * The parameter is named `agentScope` on purpose. SRC mode treats a
     * parameter named `agent` as the Agent lookup and rewrites its wire field
     * to `agentId`, which the page cannot satisfy with a plain agent id.
     */
    removeSkill(name: string, agentScope?: string): Promise<MutationResult>;
    /** Mask or unmask one skill. */
    setSkillEnabled(name: string, enabled: boolean): Promise<MutationResult>;
    /** Re-read one skill from disk. */
    restartSkill(name: string): Promise<MutationResult>;
    /**
     * Read one skill's definition for the drawer.
     * `dsh` reads the copy under DSH. Any other agent reads the file still in
     * that agent's skill directory.
     */
    getSkillContent(name: string, agent: string): Promise<SkillContentView>;
    /** List the local catalog. */
    listCatalog(): Promise<CatalogItem[]>;
    /** Install catalog entries by name. */
    installCatalog(names: string[]): Promise<BulkImportResult>;
    /** Import external capabilities into DSH. */
    importCapabilities(keys: string[], target: string): Promise<BulkImportResult>;
    /** Put one recycle-bin item back. */
    restoreTrash(id: string): Promise<MutationResult>;
    /** Delete one recycle-bin item permanently. */
    discardTrash(id: string): Promise<MutationResult>;
    /** Redeem one undo token. */
    undo(token: string): Promise<UndoResult>;
    /** Force the next observation to rebuild and wake every watcher. */
    refresh(): Promise<void>;
    /** End every stream and watcher; called from the plugin's disposal effect. */
    dispose(): void;
}
export {};
//# sourceMappingURL=remote.d.ts.map