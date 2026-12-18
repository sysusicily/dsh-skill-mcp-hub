/** Largest external configuration file the scanner reads. */
export declare const MAX_CONFIG_BYTES: number;
/** Largest `SKILL.md` body the page loads for the definition drawer. */
export declare const MAX_SKILL_BYTES: number;
/** Body bytes returned by `getSkillContent`. */
export declare const SKILL_CONTENT_LIMIT: number;
/** Largest single skill directory this plugin copies. */
export declare const MAX_SKILL_TOTAL_BYTES: number;
/** Largest file count in one skill directory. */
export declare const MAX_SKILL_FILES = 500;
/**
 * Resolve a path that must stay under a root.
 * @param root - allowed root.
 * @param target - path to check.
 * @returns the resolved path.
 * @throws when the path escapes the root.
 */
export declare function assertInside(root: string, target: string): string;
/**
 * Resolve a real path and confirm it stays under a root.
 * @param root - allowed root.
 * @param target - path to check.
 * @returns the real path.
 * @throws when the path is missing or escapes the root.
 */
export declare function assertRealInside(root: string, target: string): Promise<string>;
/**
 * Read a file, refusing anything above a size bound.
 * @param file - path to read.
 * @param limit - maximum bytes.
 * @returns the UTF-8 text.
 * @throws when the file is larger than the limit.
 */
export declare function readFileLimited(file: string, limit: number): Promise<string>;
/**
 * Read a file only when it exists; returns undefined for ENOENT and for oversize files.
 * @param file - path to read.
 * @param limit - maximum bytes.
 * @returns the text, or undefined.
 */
export declare function readFileIfPresent(file: string, limit: number): Promise<string | undefined>;
/**
 * Write a file through a temporary sibling and an atomic rename.
 * @param file - destination.
 * @param data - text payload.
 */
export declare function writeFileAtomic(file: string, data: string): Promise<void>;
/**
 * Whether a path exists.
 * @param file - candidate.
 * @returns true when accessible.
 */
export declare function exists(file: string): Promise<boolean>;
/**
 * Move a file or directory. A cross-device rename is copied, then the source is removed.
 * @param from - current path.
 * @param to - destination path.
 */
export declare function movePath(from: string, to: string): Promise<void>;
/**
 * Whether `target` is one file or directory directly inside `root`.
 * @param root - allowed parent.
 * @param target - candidate child.
 * @returns true when the relative path is a single segment.
 */
export declare function isDirectChild(root: string, target: string): boolean;
/**
 * Move one skill path into a timestamped trash directory.
 * @param trashRoot - directory that holds removed skills.
 * @param name - skill name, used only in the trash entry name.
 * @param target - file or directory to move.
 * @returns the trash path.
 */
export declare function moveIntoTrash(trashRoot: string, name: string, target: string): Promise<string>;
/**
 * List one directory, returning an empty list when it does not exist.
 * A symlink whose target is a directory counts as a directory, so a skill
 * folder that is only a link still shows up in the scan.
 * @param directory - path to list.
 * @returns entries with their types.
 */
export declare function listDirectory(directory: string): Promise<Array<{
    name: string;
    directory: boolean;
}>>;
/**
 * Expand a leading `~` against the user's home.
 * @param value - path that may start with `~`.
 * @param home - home directory.
 * @returns an absolute path.
 */
export declare function expandHome(value: string, home: string): string;
/**
 * Serial executor for filesystem mutations.
 * A call made from inside the running task joins that task. Import and catalog
 * installs already hold the queue, then call `skills.install` / `mcp.install`,
 * which take it again; waiting for the outer task there never finishes.
 */
export declare class SerialQueue {
    private tail;
    /** How many tasks on this queue are currently inside `run`. */
    private depth;
    /**
     * Run one task after every previously queued task settled.
     * @param task - work to run.
     * @returns the task's result.
     */
    run<T>(task: () => Promise<T>): Promise<T>;
    /** Run `task` as part of the queue turn that is already in progress. */
    private enter;
}
/**
 * Read a file's modification time.
 * @param file - candidate.
 * @returns milliseconds, or undefined when absent.
 */
export declare function mtimeOf(file: string): Promise<number | undefined>;
/**
 * Open a file and read its first bytes, used to sniff a format without loading it whole.
 * @param file - candidate.
 * @param bytes - prefix size.
 * @returns the prefix text.
 */
export declare function readPrefix(file: string, bytes?: number): Promise<string>;
//# sourceMappingURL=util.d.ts.map