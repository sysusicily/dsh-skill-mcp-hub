/**
 * Persistent recycle bin. Uninstalled skills keep their files under the trash
 * directory; uninstalled MCP servers keep the config that can be inserted
 * again. The page only sees names and origins — the payload stays here.
 */
import { lstat, rename, rm } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { isAgentId } from '../shared/parse.js';
import { hubError, errorText } from '../shared/errors.js';
import { assertInside, exists, isDirectChild, readFileIfPresent, writeFileAtomic } from './util.js';
/** Largest index the catalog will read. Larger files are treated as damaged. */
const MAX_INDEX_BYTES = 2 * 1024 * 1024;
/**
 * Confirm a path is one file, directory or symlink directly inside the trash
 * root. A trashed skill may itself be a symlink; restore and delete operate on
 * that link and never follow it to the original folder.
 * @param trashRoot - recycle-bin directory.
 * @param trashPath - candidate entry.
 */
export async function assertTrashEntry(trashRoot, trashPath) {
    const resolved = assertInside(trashRoot, trashPath);
    if (!isDirectChild(trashRoot, resolved) || basename(resolved) === 'index.json') {
        throw new Error('path escapes the trash directory');
    }
    await lstat(resolved);
}
/** On-disk index of recycle-bin records. */
export class TrashCatalog {
    directory;
    items = [];
    warnings = [];
    loaded = false;
    counter = 0;
    constructor(directory) {
        this.directory = directory;
    }
    /** Directory that holds trashed skill files and the index. */
    get root() {
        return this.directory;
    }
    /** Index path. */
    get path() {
        return join(this.directory, 'index.json');
    }
    /**
     * Read the index once, skipping damaged records.
     * @returns the public list, newest first.
     */
    async list() {
        await this.load();
        return this.items
            .map(item => ({ id: item.id, kind: item.kind, name: item.name, removedAt: item.removedAt, origin: item.origin }))
            .sort((left, right) => right.removedAt - left.removedAt);
    }
    /**
     * Warnings from the last load.
     * @returns a copy.
     */
    problems() {
        return [...this.warnings];
    }
    /**
     * Read one record.
     * @param id - catalog id.
     * @returns the record, or undefined.
     */
    async get(id) {
        await this.load();
        return this.items.find(item => item.id === id);
    }
    /**
     * Append one record.
     * @param draft - skill or MCP payload.
     * @returns the stored record.
     */
    async add(draft) {
        await this.load();
        const record = JSON.parse(JSON.stringify({
            ...draft,
            id: `trash-${Date.now().toString(36)}-${(this.counter++).toString(36)}`,
            removedAt: Date.now(),
        }));
        this.items.push(record);
        await this.persist();
        return record;
    }
    /**
     * Forget one record without deleting its files.
     * @param id - catalog id.
     * @returns the removed record, or undefined.
     */
    async drop(id) {
        await this.load();
        const found = this.items.find(item => item.id === id);
        if (found === undefined)
            return undefined;
        this.items = this.items.filter(item => item.id !== id);
        await this.persist();
        return found;
    }
    async load() {
        if (this.loaded)
            return;
        this.loaded = true;
        const text = await readFileIfPresent(this.path, MAX_INDEX_BYTES);
        if (text === undefined)
            return;
        try {
            this.items = validateCatalog(JSON.parse(text));
            this.warnings = [];
        }
        catch (error) {
            const backup = `${this.path}.corrupt-${Date.now()}`;
            await rename(this.path, backup).catch(() => { });
            this.items = [];
            this.warnings = [`回收站记录损坏，已备份到 ${backup}：${errorText(error)}`];
        }
    }
    async persist() {
        const document = { version: 1, items: this.items };
        await writeFileAtomic(this.path, `${JSON.stringify(document, null, 2)}\n`);
    }
}
/** Restore and permanent delete for the catalog. */
export class TrashBin {
    deps;
    constructor(deps) {
        this.deps = deps;
    }
    /** Public rows for the page. */
    list() {
        return this.deps.catalog.list();
    }
    /** Load warnings, after {@link list} or on their own. */
    problems() {
        return this.deps.catalog.problems();
    }
    /**
     * Put one item back where it was uninstalled from.
     * @param id - catalog id.
     * @returns the mutation result.
     */
    async restore(id) {
        return this.deps.queue.run(async () => {
            const record = await this.deps.catalog.get(id);
            if (record === undefined) {
                throw hubError('capability-hub/not-found', '回收站里没有这一项', { key: id });
            }
            if (record.kind === 'skill') {
                if (record.agent === 'dsh')
                    await this.deps.skills.restoreTrash(record);
                else
                    await this.deps.external.restoreTrash(record);
            }
            else {
                await this.deps.mcp.restoreTrash(record);
            }
            await this.deps.catalog.drop(id);
            const label = record.kind === 'skill' ? 'Skill' : 'MCP';
            this.deps.activity.append('restore', `从回收站恢复${label}「${record.name}」`, false);
            return { ok: true, message: `已恢复「${record.name}」` };
        });
    }
    /**
     * Delete one item permanently.
     * @param id - catalog id.
     * @returns the mutation result.
     */
    async discard(id) {
        return this.deps.queue.run(async () => {
            const record = await this.deps.catalog.get(id);
            if (record === undefined) {
                throw hubError('capability-hub/not-found', '回收站里没有这一项', { key: id });
            }
            if (record.kind === 'skill' && await exists(record.trashPath)) {
                try {
                    await assertTrashEntry(this.deps.catalog.root, record.trashPath);
                }
                catch (error) {
                    throw hubError('capability-hub/read-only', `回收站项目「${record.name}」不在回收站目录内`, {
                        key: id,
                        reason: errorText(error),
                    });
                }
                await rm(record.trashPath, { recursive: true, force: true });
            }
            await this.deps.catalog.drop(id);
            this.deps.activity.append('discard', `从回收站删除「${record.name}」`, false);
            return { ok: true, message: `已从回收站删除「${record.name}」` };
        });
    }
}
function validateCatalog(value) {
    if (value === null || typeof value !== 'object' || Array.isArray(value))
        throw new Error('catalog is not an object');
    const items = value.items;
    if (!Array.isArray(items))
        throw new Error('catalog items missing');
    const records = [];
    for (const entry of items) {
        const record = validateRecord(entry);
        if (record !== undefined)
            records.push(record);
    }
    return records;
}
function validateRecord(value) {
    if (value === null || typeof value !== 'object')
        return undefined;
    const row = value;
    if (typeof row.id !== 'string' || typeof row.name !== 'string' || typeof row.origin !== 'string')
        return undefined;
    if (typeof row.removedAt !== 'number')
        return undefined;
    if (row.kind === 'skill')
        return validateSkill(row);
    if (row.kind === 'mcp')
        return validateMcp(row);
    return undefined;
}
function validateSkill(row) {
    if (!isAgentId(row.agent) || typeof row.source !== 'string')
        return undefined;
    if (typeof row.trashPath !== 'string' || typeof row.originalPath !== 'string')
        return undefined;
    const disabled = row.disabled === undefined ? undefined : validateDisabled(row.disabled);
    if (row.disabled !== undefined && disabled === undefined)
        return undefined;
    return {
        id: row.id,
        kind: 'skill',
        name: row.name,
        removedAt: row.removedAt,
        origin: row.origin,
        agent: row.agent,
        source: row.source,
        trashPath: row.trashPath,
        originalPath: row.originalPath,
        ...(disabled === undefined ? {} : { disabled }),
    };
}
function validateMcp(row) {
    if (row.mode !== 'row' && row.mode !== 'dictionary')
        return undefined;
    if (typeof row.rowId !== 'string')
        return undefined;
    if (row.config === null || typeof row.config !== 'object' || Array.isArray(row.config))
        return undefined;
    return {
        id: row.id,
        kind: 'mcp',
        name: row.name,
        removedAt: row.removedAt,
        origin: row.origin,
        mode: row.mode,
        rowId: row.rowId,
        config: row.config,
    };
}
function validateDisabled(value) {
    if (value === null || typeof value !== 'object')
        return undefined;
    const row = value;
    if (typeof row.name !== 'string' || typeof row.path !== 'string')
        return undefined;
    return {
        name: row.name,
        path: row.path,
        source: typeof row.source === 'string' ? row.source : 'user-dsh',
        description: typeof row.description === 'string' ? row.description : '',
        disabledAt: typeof row.disabledAt === 'number' ? row.disabledAt : Date.now(),
    };
}
//# sourceMappingURL=trash.js.map