import type { AgentId, TrashItem } from '../shared/types.js';
import type { DisabledEntry } from './skills-state.js';
import type { ActivityLog } from './activity.js';
import type { SerialQueue } from './util.js';
import type { DshSkillsAdapter } from './dsh-skills.js';
import type { DshMcpAdapter } from './dsh-mcp.js';
import type { ExternalSkillRemover } from './external-skills.js';
/** A skill the bin can move back to its original path. */
export interface TrashSkillRecord {
    id: string;
    kind: 'skill';
    name: string;
    removedAt: number;
    origin: string;
    agent: AgentId;
    source: string;
    trashPath: string;
    originalPath: string;
    disabled?: DisabledEntry;
}
/** An MCP server the bin can insert again. */
export interface TrashMcpRecord {
    id: string;
    kind: 'mcp';
    name: string;
    removedAt: number;
    origin: string;
    mode: 'row' | 'dictionary';
    rowId: string;
    config: Record<string, unknown>;
}
/** One stored recycle-bin record. */
export type TrashRecord = TrashSkillRecord | TrashMcpRecord;
/** A record before the catalog assigns an id and time. */
export type TrashDraft = Omit<TrashSkillRecord, 'id' | 'removedAt'> | Omit<TrashMcpRecord, 'id' | 'removedAt'>;
/**
 * Confirm a path is one file, directory or symlink directly inside the trash
 * root. A trashed skill may itself be a symlink; restore and delete operate on
 * that link and never follow it to the original folder.
 * @param trashRoot - recycle-bin directory.
 * @param trashPath - candidate entry.
 */
export declare function assertTrashEntry(trashRoot: string, trashPath: string): Promise<void>;
/** On-disk index of recycle-bin records. */
export declare class TrashCatalog {
    private readonly directory;
    private items;
    private warnings;
    private loaded;
    private counter;
    constructor(directory: string);
    /** Directory that holds trashed skill files and the index. */
    get root(): string;
    /** Index path. */
    get path(): string;
    /**
     * Read the index once, skipping damaged records.
     * @returns the public list, newest first.
     */
    list(): Promise<TrashItem[]>;
    /**
     * Warnings from the last load.
     * @returns a copy.
     */
    problems(): string[];
    /**
     * Read one record.
     * @param id - catalog id.
     * @returns the record, or undefined.
     */
    get(id: string): Promise<TrashRecord | undefined>;
    /**
     * Append one record.
     * @param draft - skill or MCP payload.
     * @returns the stored record.
     */
    add(draft: TrashDraft): Promise<TrashRecord>;
    /**
     * Forget one record without deleting its files.
     * @param id - catalog id.
     * @returns the removed record, or undefined.
     */
    drop(id: string): Promise<TrashRecord | undefined>;
    private load;
    private persist;
}
interface BinDeps {
    catalog: TrashCatalog;
    skills: DshSkillsAdapter;
    external: ExternalSkillRemover;
    mcp: DshMcpAdapter;
    queue: SerialQueue;
    activity: ActivityLog;
}
/** Restore and permanent delete for the catalog. */
export declare class TrashBin {
    private readonly deps;
    constructor(deps: BinDeps);
    /** Public rows for the page. */
    list(): Promise<TrashItem[]>;
    /** Load warnings, after {@link list} or on their own. */
    problems(): string[];
    /**
     * Put one item back where it was uninstalled from.
     * @param id - catalog id.
     * @returns the mutation result.
     */
    restore(id: string): Promise<{
        ok: true;
        message: string;
    }>;
    /**
     * Delete one item permanently.
     * @param id - catalog id.
     * @returns the mutation result.
     */
    discard(id: string): Promise<{
        ok: true;
        message: string;
    }>;
}
export {};
//# sourceMappingURL=trash.d.ts.map