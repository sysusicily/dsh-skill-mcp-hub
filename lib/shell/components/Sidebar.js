import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * The 236px in-page sidebar: brand, three views, agent sub-navigation, tools
 * and the connection footer. Every count is recomputed from the live snapshot.
 */
import { useEffect } from 'react';
import { installedExternally } from '../../shared/filter.js';
import { Icon } from '../icons.js';
import { inDsh } from '../view.js';
/** Package version shown by the chip; kept in step with package.json. */
const VERSION = 'capability-hub v0.1.2';
/**
 * One sidebar.
 * @param props - live state and actions.
 * @returns the panel.
 */
export function Sidebar({ state, store }) {
    const snapshot = state.snapshot;
    const items = snapshot?.items ?? [];
    const agents = snapshot?.agents ?? [];
    const dshCount = items.filter(inDsh).length;
    // One row in「其它 Agent / 全部」, not one tally per Agent. The same capability
    // installed on Cursor and Claude counts once, matching the deduped list.
    const externalCount = items.filter(installedExternally).length;
    const bridgeCount = snapshot?.bridgeMissingCount ?? 0;
    const trashCount = snapshot?.trash.length ?? 0;
    // Only agents whose config or skill path exists on this machine. The scanner
    // still knows the full catalog; uninstalled rows stay out of the subnav.
    const installed = agents.filter(agent => agent.id !== 'dsh' && agent.available);
    const installedIds = installed.map(agent => agent.id).join('\0');
    const liveLabel = state.connection === 'live'
        ? '本地管理 API 已连接'
        : state.connection === 'connecting'
            ? '正在连接本地管理 API'
            : '本地管理 API 已断开';
    const openAgent = (id) => {
        if (state.filter.scope !== 'other')
            store.setScope('other');
        store.setAgent(id);
    };
    useEffect(() => {
        if (snapshot === null || state.filter.scope !== 'other' || state.filter.agent === 'all')
            return;
        if (installedIds.split('\0').includes(state.filter.agent))
            return;
        store.setAgent('all');
    }, [installedIds, snapshot, state.filter.agent, state.filter.scope, store]);
    return (_jsxs("aside", { className: "ch-sidebar", "aria-label": "\u80FD\u529B\u89C6\u56FE", children: [_jsxs("div", { className: "ch-brand", children: [_jsx("div", { className: "ch-mark", children: _jsx(Icon, { name: "hub", size: 18 }) }), _jsxs("div", { children: [_jsx("b", { children: "Capability Hub" }), _jsx("small", { children: "MCP \u00B7 Skill \u7EDF\u4E00\u7BA1\u7406" })] })] }), _jsx("div", { className: "ch-nav-label", children: "\u80FD\u529B\u89C6\u56FE" }), _jsxs("nav", { className: "ch-nav", "aria-label": "\u80FD\u529B\u89C6\u56FE", children: [_jsxs("button", { type: "button", className: state.filter.scope === 'dsh' ? 'ch-nav-item active' : 'ch-nav-item', onClick: () => store.setScope('dsh'), children: [_jsx(Icon, { name: "terminal" }), "DSH \u80FD\u529B", _jsx("span", { className: "ch-count", children: dshCount }), _jsx("span", { className: "ch-caret-slot", "aria-hidden": "true" })] }), _jsxs("button", { type: "button", className: state.filter.scope === 'other' ? 'ch-nav-item active open' : 'ch-nav-item', "aria-expanded": state.filter.scope === 'other', onClick: () => store.setScope('other'), children: [_jsx(Icon, { name: "grid" }), "\u5176\u5B83 Agent", _jsx("span", { className: "ch-count", title: "\u672C\u673A\u5176\u5B83 Agent \u4E0A\u7684\u80FD\u529B\u6761\u6570\uFF0C\u540C\u540D\u53EA\u8BA1\u4E00\u6B21", children: externalCount }), _jsx(Icon, { name: "down", className: "ch-caret" })] }), state.filter.scope === 'other' ? (_jsxs("div", { className: "ch-subnav", "aria-label": "Agent \u8FC7\u6EE4", children: [_jsx("button", { type: "button", className: state.filter.agent === 'all' ? 'active' : '', onClick: () => openAgent('all'), children: "\u5168\u90E8" }), installed.map(agent => (_jsxs("button", { type: "button", className: state.filter.agent === agent.id ? 'active' : '', title: agent.root, onClick: () => openAgent(agent.id), children: [_jsx("i", { className: "ch-dot", style: { '--ch-agent': agent.color } }), agent.name] }, agent.id))), installed.length === 0 ? (_jsx("p", { className: "ch-subnav-empty", children: "\u672C\u673A\u672A\u68C0\u6D4B\u5230\u5DF2\u5B89\u88C5\u7684 Agent" })) : null] })) : null, _jsxs("button", { type: "button", className: state.filter.scope === 'bridge' ? 'ch-nav-item active' : 'ch-nav-item', onClick: () => store.setScope('bridge'), children: [_jsx(Icon, { name: "bridge" }), "\u5F85\u5F15\u5165", _jsx("span", { className: "ch-count", children: bridgeCount }), _jsx("span", { className: "ch-caret-slot", "aria-hidden": "true" })] })] }), _jsx("div", { className: "ch-nav-label", children: "\u5DE5\u5177" }), _jsxs("button", { type: "button", className: "ch-nav-item", onClick: () => store.openTrash(), children: [_jsx(Icon, { name: "trash" }), "\u56DE\u6536\u7AD9", _jsx("span", { className: "ch-count", children: trashCount })] }), _jsxs("button", { type: "button", className: "ch-nav-item", onClick: () => store.openActivity(), children: [_jsx(Icon, { name: "clock" }), "\u64CD\u4F5C\u8BB0\u5F55"] }), _jsxs("div", { className: "ch-side-foot", children: [_jsxs("div", { className: "ch-plugin-chip", children: [_jsx(Icon, { name: "bolt" }), _jsxs("div", { children: [_jsx("b", { children: VERSION }), _jsx("br", {}), "web profile \u00B7 \u4EC5\u672C\u673A\u53EF\u89C1"] })] }), _jsxs("div", { className: state.connection === 'live' ? 'ch-live' : 'ch-live off', title: state.error ?? undefined, children: [_jsx("i", {}), liveLabel] }), state.snapshot?.profilePatchPath !== undefined ? (_jsxs("div", { className: "ch-plugin-chip ch-path-chip", children: [_jsx(Icon, { name: "clip" }), _jsx("div", { className: "ch-path-chip-text", children: state.snapshot.profilePatchPath }), _jsx("div", { className: "ch-path-tip", role: "tooltip", children: state.snapshot.profilePatchPath })] })) : null] })] }));
}
//# sourceMappingURL=Sidebar.js.map