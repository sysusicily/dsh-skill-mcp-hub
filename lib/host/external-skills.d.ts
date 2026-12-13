import type { AgentId, MutationResult, SkillContentView } from '../shared/types.js';
import { type AgentContext } from './interop/agents.js';
import type { ExternalScanner } from './interop/scan.js';
import type { ActivityLog } from './activity.js';
import { type SerialQueue } from './util.js';
import { type TrashCatalog, type TrashSkillRecord } from './trash.js';
import type { UndoRegistry } from './undo.js';
interface RemoverDeps {
    scanner: ExternalScanner;
    context: AgentContext;
    queue: SerialQueue;
    undo: UndoRegistry;
    activity: ActivityLog;
    trashRoot: string;
    /** Recycle bin. Absent when a caller only needs the move itself. */
    trash?: TrashCatalog;
}
/** Remove skill directories discovered under third-party agents. */
export declare class ExternalSkillRemover {
    private readonly deps;
    constructor(deps: RemoverDeps);
    /**
     * Find a user-level or global copy. A skill that exists only as a product
     * built-in, or only in a project directory, is refused.
     * @param definition - the agent being uninstalled from.
     * @param name - skill name.
     * @returns the scanned skill and the root it was found under.
     */
    private locate;
    /**
     * Read the skill file that still lives in this agent's directory.
     * Importing into DSH copies the files; this read stays on the original path.
     * @param agent - agent whose skill root holds the files.
     * @param name - skill name.
     * @returns the definition at that agent's path.
     */
    content(agent: AgentId, name: string): Promise<SkillContentView>;
    /**
     * Move one agent's copy of a skill into the trash.
     * @param agent - agent whose skill root holds the files.
     * @param name - skill name.
     * @returns the mutation result with an undo token.
     */
    remove(agent: AgentId, name: string): Promise<MutationResult>;
    /**
     * Move one trashed external skill back into that agent's skill root.
     * @param record - recycle-bin record.
     */
    restoreTrash(record: TrashSkillRecord): Promise<void>;
}
/** Trash directory shared with DSH skill removal. */
export declare function skillTrashRoot(dshHome: string): string;
export {};
//# sourceMappingURL=external-skills.d.ts.map