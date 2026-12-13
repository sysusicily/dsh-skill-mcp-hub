import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { skillCatalogNote } from '../../shared/filter.js';
import { Icon } from '../icons.js';
import { canRemoveFrom, colorFor, initialOf, READ_ONLY_HINT, statusLabel, statusTone, uninstallBlockedReason } from '../view.js';
/** The deterministic square/tile avatar. */
export function Avatar({ name, skill }) {
    return (_jsx("div", { className: skill ? 'ch-avatar ch-skill' : 'ch-avatar', style: { '--ch-av': colorFor(name) }, "aria-hidden": "true", children: initialOf(name) }));
}
/**
 * Badge and one-line reason for a skill the model catalog omits, or for a
 * disable that did not actually remove it from `<available_skills>`.
 */
export function CatalogMark({ item }) {
    const note = skillCatalogNote(item);
    if (note?.label === undefined || note.detail === undefined)
        return null;
    return (_jsxs("p", { className: "ch-catalog-note", children: [_jsx("span", { className: note.listed ? 'ch-badge ch-info' : 'ch-badge ch-warn', children: note.label }), _jsx("span", { children: note.detail })] }));
}
/** Status chip with the prototype's dot. */
export function StatusBadge({ item }) {
    const tone = statusTone(item);
    return (_jsxs("span", { className: tone.length > 0 ? `ch-badge ch-${tone}` : 'ch-badge', children: [_jsx("b", {}), statusLabel(item)] }));
}
/** How many third-party chips stay visible before the rest collapse to a count. */
const VISIBLE_SCOPE_CHIPS = 4;
/**
 * Where this capability is installed.
 * Uninstalled third-party agents are omitted. A missing DSH install stays as
 * one `+ DSH` chip. An installed skill chip uninstalls that agent's copy;
 * MCP chips stay read-only.
 */
export function ScopeChips({ item, agents, store, disabled, busy = false }) {
    const stop = (event) => {
        event.preventDefault();
        event.stopPropagation();
    };
    const dsh = agents.find(agent => agent.id === 'dsh');
    const dshInstalled = dsh !== undefined && item.installedScopes.includes('dsh');
    const dshLocked = item.kind === 'skill' && dshInstalled && !item.managed.canRemove;
    const dshWritable = dsh !== undefined && dsh.writable && !(disabled ?? false) && !busy && !dshLocked;
    const others = agents.filter(agent => agent.id !== 'dsh' && item.installedScopes.includes(agent.id));
    const overflow = others.length > VISIBLE_SCOPE_CHIPS ? others.slice(VISIBLE_SCOPE_CHIPS) : [];
    const shown = overflow.length > 0 ? others.slice(0, VISIBLE_SCOPE_CHIPS) : others;
    const dshLabel = dsh === undefined
        ? ''
        : dshLocked
            ? uninstallBlockedReason(item)
            : busy
                ? `正在把 ${item.name} 引入 ${dsh.name}`
                : dshInstalled
                    ? `从 ${dsh.name} 卸载`
                    : `安装到 ${dsh.name}`;
    return (_jsxs("div", { className: "ch-scopeline", "aria-label": "\u5B89\u88C5\u8303\u56F4", children: [dsh !== undefined ? (_jsx("button", { type: "button", className: dshInstalled ? 'ch-chip on' : 'ch-chip add', disabled: !dshWritable, title: dshLabel, "aria-label": dshLabel, onClick: (event) => {
                    stop(event);
                    if (!dshWritable)
                        return;
                    if (dshInstalled)
                        store.openUninstall(item.key);
                    else
                        void store.installKey(item.key);
                }, children: dshInstalled ? dsh.short : `+ ${dsh.short}` })) : null, shown.map((agent) => {
                const skillCopy = item.kind === 'skill' && canRemoveFrom(item, agent.id);
                const label = skillCopy
                    ? `从 ${agent.name} 卸载`
                    : item.kind === 'skill'
                        ? uninstallBlockedReason(item, agent.id)
                        : `${agent.name}已安装。${READ_ONLY_HINT}`;
                return (_jsx("button", { type: "button", className: "ch-chip ext", style: { '--ch-agent': agent.color, color: agent.color, borderColor: agent.color }, disabled: !skillCopy || (disabled ?? false), title: label, "aria-label": label, onClick: (event) => {
                        stop(event);
                        if (!skillCopy || (disabled ?? false))
                            return;
                        store.openUninstall(item.key, agent.id);
                    }, children: agent.short }, agent.id));
            }), overflow.length > 0 ? (_jsxs("span", { className: "ch-chip more", title: overflow.map(agent => agent.name).join('、'), children: ["+", overflow.length] })) : null] }));
}
/** One titled block inside the drawer. */
export function Section({ title, children }) {
    return (_jsxs("div", { className: "ch-section", children: [_jsx("h4", { children: title }), children] }));
}
/** Copy-to-clipboard button used by the drawer. */
export function CopyButton({ text, label = '复制' }) {
    return (_jsxs("button", { type: "button", className: "ch-btn ch-sm", onClick: () => {
            void navigator.clipboard?.writeText(text).catch(() => { });
        }, children: [_jsx(Icon, { name: "copy" }), label] }));
}
//# sourceMappingURL=common.js.map