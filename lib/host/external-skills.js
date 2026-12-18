/**
 * Uninstall a skill that lives in another agent's skill directory. The scanner
 * is asked again at removal time; only a direct child of that agent's skill
 * root is moved into the trash. MCP configuration is never written.
 */
import { lstat, mkdir, readFile, realpath } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { capabilityKey, isSkillName, normalizeSkillKey } from '../shared/keys.js';
import { hubError, errorText } from '../shared/errors.js';
import { EXTERNAL_AGENTS, isBuiltinSkillPath, isRemovableSkillPlace, skillPlace } from './interop/agents.js';
import { formatSkillContent, scanSkillRoot } from './interop/skills.js';
import { isDirectChild, listDirectory, moveIntoTrash, movePath } from './util.js';
import { assertTrashEntry } from './trash.js';
/** Remove skill directories discovered under third-party agents. */
export class ExternalSkillRemover {
    deps;
    constructor(deps) {
        this.deps = deps;
    }
    /**
     * Find a user-level or global copy. A skill that exists only as a product
     * built-in, or only in a project directory, is refused.
     * @param definition - the agent being uninstalled from.
     * @param name - skill name.
     * @returns the scanned skill and the root it was found under.
     */
    async locate(definition, name) {
        const key = normalizeSkillKey(name);
        let sawProject = false;
        let sawBuiltin = false;
        for (const root of definition.skillRoots(this.deps.context)) {
            const scan = await scanSkillRoot(root);
            const skill = scan.skills.find(entry => normalizeSkillKey(entry.name) === key);
            if (skill === undefined)
                continue;
            if (isBuiltinSkillPath(root, this.deps.context) || isBuiltinSkillPath(skill.path, this.deps.context)) {
                sawBuiltin = true;
                continue;
            }
            if (!isRemovableSkillPlace(skillPlace(root, this.deps.context))) {
                sawProject = true;
                continue;
            }
            return { skill, root };
        }
        if (sawBuiltin) {
            const message = sawProject
                ? `Skill「${name}」在内置目录或项目目录中，不能卸载`
                : `Skill「${name}」是 ${definition.name} 的内置技能，不能卸载`;
            throw hubError('capability-hub/read-only', message, {
                key: capabilityKey('skill', name),
                reason: 'builtin',
            });
        }
        throw hubError(sawProject ? 'capability-hub/read-only' : 'capability-hub/not-found', sawProject ? `Skill「${name}」在项目目录中，不能卸载` : `未找到 Skill「${name}」`, { key: capabilityKey('skill', name), ...(sawProject ? { reason: 'project' } : {}) });
    }
    /**
     * Read the skill file that still lives in this agent's directory.
     * Importing into DSH copies the files; this read stays on the original path.
     * @param agent - agent whose skill root holds the files.
     * @param name - skill name.
     * @returns the definition at that agent's path.
     */
    async content(agent, name) {
        if (agent === 'dsh') {
            throw hubError('capability-hub/invalid-input', 'DSH 技能不从外部目录读取', { field: 'agent' });
        }
        if (!isSkillName(name)) {
            throw hubError('capability-hub/invalid-input', 'Skill 名必须是 kebab-case', { field: 'name' });
        }
        const skill = await this.deps.scanner.findSkill(agent, normalizeSkillKey(name));
        if (skill === undefined) {
            throw hubError('capability-hub/not-found', `未找到 Skill「${name}」`, { key: capabilityKey('skill', name) });
        }
        const text = await readFile(skill.path, 'utf8').catch(() => '');
        if (text.length === 0) {
            throw hubError('capability-hub/io-failed', `无法读取 Skill「${name}」的定义`, { path: skill.path, message: 'read failed' });
        }
        return formatSkillContent(skill.name, skill.path, text);
    }
    /**
     * Move one agent's copy of a skill into the trash.
     * @param agent - agent whose skill root holds the files.
     * @param name - skill name.
     * @returns the mutation result with an undo token.
     */
    async remove(agent, name) {
        if (agent === 'dsh') {
            throw hubError('capability-hub/invalid-input', 'DSH 技能不从外部目录卸载', { field: 'agent' });
        }
        if (!isSkillName(name)) {
            throw hubError('capability-hub/invalid-input', 'Skill 名必须是 kebab-case', { field: 'name' });
        }
        return this.deps.queue.run(async () => {
            const definition = EXTERNAL_AGENTS.find(entry => entry.id === agent);
            if (definition === undefined) {
                throw hubError('capability-hub/invalid-input', '未知的 Agent', { field: 'agent' });
            }
            const located = await this.locate(definition, name);
            const target = await skillEntryInRoot(located.root, located.skill);
            if (target === undefined) {
                throw hubError('capability-hub/not-found', `未找到 Skill「${name}」`, { key: capabilityKey('skill', name) });
            }
            // Confirm the entry is still there. A symlink is uninstalled by moving
            // the link itself; the folder it points at stays where it is.
            await lstat(target);
            let realRoot;
            try {
                realRoot = await realpath(located.root);
            }
            catch {
                throw hubError('capability-hub/read-only', `Skill「${name}」不在 ${definition.name} 的用户技能目录内，不能卸载`, {
                    key: capabilityKey('skill', name),
                    reason: 'project',
                });
            }
            if (!isDirectChild(located.root, target) && !isDirectChild(realRoot, target)) {
                throw hubError('capability-hub/read-only', `Skill「${name}」不在 ${definition.name} 的用户技能目录内，不能卸载`, {
                    key: capabilityKey('skill', name),
                    reason: 'project',
                });
            }
            const destination = await moveIntoTrash(this.deps.trashRoot, `${agent}-${name}`, target);
            const record = this.deps.trash === undefined ? undefined : await this.deps.trash.add({
                kind: 'skill',
                name,
                origin: definition.name,
                agent,
                source: 'external',
                trashPath: destination,
                originalPath: target,
            });
            const undoToken = this.deps.undo.register(async () => {
                await this.deps.queue.run(async () => {
                    if (await pathPresent(destination) && !(await pathPresent(target))) {
                        await mkdir(dirname(target), { recursive: true });
                        await movePath(destination, target);
                    }
                    if (record !== undefined)
                        await this.deps.trash?.drop(record.id);
                });
            });
            this.deps.activity.append('remove', `卸载 ${definition.name} 的 Skill「${name}」`, true);
            return { ok: true, message: `已从${definition.name}卸载「${name}」，可在 5 秒内撤销，或从回收站恢复`, undoToken };
        });
    }
    /**
     * Move one trashed external skill back into that agent's skill root.
     * @param record - recycle-bin record.
     */
    async restoreTrash(record) {
        if (record.agent === 'dsh') {
            throw hubError('capability-hub/invalid-input', 'DSH 技能不从外部目录恢复', { field: 'agent' });
        }
        const definition = EXTERNAL_AGENTS.find(entry => entry.id === record.agent);
        if (definition === undefined) {
            throw hubError('capability-hub/invalid-input', '未知的 Agent', { field: 'agent' });
        }
        if (isBuiltinSkillPath(record.originalPath, this.deps.context)) {
            throw hubError('capability-hub/read-only', `Skill「${record.name}」是 ${definition.name} 的内置技能，不能写回产品目录`, {
                key: capabilityKey('skill', record.name),
                reason: 'builtin',
            });
        }
        let allowed = false;
        for (const root of definition.skillRoots(this.deps.context)) {
            if (isBuiltinSkillPath(root, this.deps.context))
                continue;
            if (!isRemovableSkillPlace(skillPlace(root, this.deps.context)))
                continue;
            if (isDirectChild(root, record.originalPath)) {
                allowed = true;
                break;
            }
        }
        if (!allowed) {
            throw hubError('capability-hub/read-only', `Skill「${record.name}」的原位置不在 ${definition.name} 的用户技能目录内`, {
                key: capabilityKey('skill', record.name),
                reason: 'project',
            });
        }
        try {
            await assertTrashEntry(this.deps.trashRoot, record.trashPath);
        }
        catch (error) {
            throw hubError('capability-hub/read-only', `Skill「${record.name}」不在回收站目录内`, {
                key: capabilityKey('skill', record.name),
                reason: errorText(error),
            });
        }
        if (!(await pathPresent(record.trashPath))) {
            throw hubError('capability-hub/not-found', `回收站里已经没有 Skill「${record.name}」的文件`, {
                key: capabilityKey('skill', record.name),
            });
        }
        if (await pathPresent(record.originalPath)) {
            throw hubError('capability-hub/conflict', `Skill「${record.name}」的原位置已有文件，无法恢复`, {
                key: capabilityKey('skill', record.name),
            });
        }
        await mkdir(dirname(record.originalPath), { recursive: true });
        await movePath(record.trashPath, record.originalPath);
    }
}
/**
 * The direct child of `root` that published this skill. Matching uses the
 * resolved instruction file, so a skill folder that is a symlink still maps
 * back to the link sitting in the agent's skill root.
 */
async function skillEntryInRoot(root, skill) {
    const real = await realpath(skill.path).catch(() => skill.path);
    for (const entry of await listDirectory(root)) {
        if (entry.name.startsWith('.'))
            continue;
        const candidate = join(root, entry.name);
        if (skill.source === 'directory') {
            if (!entry.directory)
                continue;
            try {
                if (await realpath(join(candidate, 'SKILL.md')) === real)
                    return candidate;
            }
            catch {
                continue;
            }
            continue;
        }
        if (entry.directory || !entry.name.endsWith('.md'))
            continue;
        try {
            if (await realpath(candidate) === real)
                return candidate;
        }
        catch {
            continue;
        }
    }
    return undefined;
}
/** Whether a path exists, including a dangling symlink. */
async function pathPresent(path) {
    try {
        await lstat(path);
        return true;
    }
    catch {
        return false;
    }
}
/** Trash directory shared with DSH skill removal. */
export function skillTrashRoot(dshHome) {
    return join(dshHome, 'capability-hub', 'trash');
}
//# sourceMappingURL=external-skills.js.map