import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
/**
 * The capability list. On the DSH page the agent's own skills and MCP servers
 * stay in front; capabilities every agent inherits sit in a disclosure and
 * open as compact rows. Other views keep a single flat list.
 */
import { useState } from 'react';
import { partitionReach, partitionSkillOrigin, skillCatalogNote } from '../../shared/filter.js';
import { needsAttention } from '../../shared/status.js';
import { Icon } from '../icons.js';
import { CapabilityCard } from './CapabilityCard.js';
/** How many cards a collapsed category keeps visible. */
const PREVIEW_COUNT = 3;
/** Per-category expand state. Each id opens and closes on its own. */
function useOpenBands() {
    const [openIds, setOpenIds] = useState(() => new Set());
    return {
        open: (id) => openIds.has(id),
        toggle: (id) => {
            setOpenIds((current) => {
                const next = new Set(current);
                if (next.has(id))
                    next.delete(id);
                else
                    next.add(id);
                return next;
            });
        },
    };
}
const BAND_COPY = {
    skill: {
        agentTitle: '本 Agent 的 Skill',
        agentHint: '装在这个 Agent 自己的技能目录里',
        globalTitle: '全局 Skill',
        globalHint: '来自 ~/.agents/skills，所有 Agent 共用',
        emptyTitle: '这个 Agent 还没有自己的 Skill',
        emptyHint: '装进这个 Agent 的技能目录后会出现在这里。内置技能和 ~/.agents/skills 里的全局技能分开放。',
        filteredTitle: '没有符合筛选的本 Agent Skill',
    },
    mcp: {
        agentTitle: '本 Agent 的 MCP',
        agentHint: '写在当前 profile、这个 Agent 会连接的服务',
        globalTitle: '全局 MCP',
        globalHint: 'Bundle 和继承配置，所有 Agent 共用',
        emptyTitle: '这个 Agent 还没有自己的 MCP',
        emptyHint: '装上之后会出现在这里。全局服务先收着，需要时再打开。',
        filteredTitle: '没有符合筛选的本 Agent MCP',
    },
};
/**
 * One list for the open view.
 * @param props - live state, the filtered items and the agents used by scope chips.
 * @returns the list, or the empty state when nothing matches.
 */
export function CapabilityList({ state, store, visible, agents }) {
    const bands = useOpenBands();
    const bridge = state.filter.scope === 'bridge';
    if (visible.length === 0) {
        return (_jsxs("div", { className: "ch-empty", children: [_jsx("div", { className: "ch-em-ico", children: _jsx(Icon, { name: "search" }) }), _jsx("h3", { children: "\u6CA1\u6709\u5339\u914D\u7684\u80FD\u529B" }), _jsx("p", { children: "\u6362\u4E2A\u5173\u952E\u8BCD\uFF0C\u6216\u6E05\u7A7A\u7B5B\u9009\u6761\u4EF6\u518D\u8BD5\u3002" }), _jsx("button", { type: "button", className: "ch-btn ch-sm", onClick: () => store.clearFilters(), children: "\u6E05\u7A7A\u7B5B\u9009" })] }));
    }
    const grid = state.listView === 'grid';
    if (state.filter.scope !== 'dsh') {
        if (state.filter.type !== 'skill') {
            return _jsx(CardColumn, { items: visible, agents: agents, store: store, bridge: bridge, grid: grid, compact: false, pending: state.pending, filter: state.filter });
        }
        return (_jsx(SkillOriginBands, { parts: partitionSkillOrigin(visible, state.filter), store: store, agents: agents, bridge: bridge, grid: grid, pending: state.pending, filter: state.filter, bands: bands }));
    }
    const parts = partitionReach(visible);
    if (state.filter.type === 'skill') {
        return (_jsx(SkillBands, { parts: partitionSkillOrigin(visible, state.filter), state: state, store: store, agents: agents, bridge: bridge, grid: grid, bands: bands }));
    }
    if (parts.global.length === 0) {
        return (_jsx(BandList, { bandId: "mcp:agent", items: parts.agent, bands: bands, children: shown => _jsx(CardColumn, { items: shown, agents: agents, store: store, bridge: bridge, grid: grid, compact: false, pending: state.pending, filter: state.filter }) }));
    }
    const copy = BAND_COPY[state.filter.type];
    const searching = state.filter.query.trim().length > 0;
    const filtered = state.filter.status !== 'all' || searching;
    const attention = parts.global.filter(item => needsAttention(item.status)).length;
    return (_jsxs("div", { className: "ch-bands", children: [_jsxs("section", { className: "ch-band", "aria-label": copy.agentTitle, children: [_jsxs("div", { className: "ch-band-label", children: [_jsx("h2", { children: copy.agentTitle }), _jsx("p", { children: copy.agentHint }), _jsx("span", { className: "ch-count", children: parts.agent.length })] }), parts.agent.length === 0 ? (_jsxs("div", { className: "ch-band-empty", children: [_jsx("h3", { children: filtered ? copy.filteredTitle : copy.emptyTitle }), _jsx("p", { children: filtered ? '换个关键词，或清空筛选条件再试。' : copy.emptyHint }), filtered ? (_jsx("button", { type: "button", className: "ch-btn ch-sm", onClick: () => store.clearFilters(), children: "\u6E05\u7A7A\u7B5B\u9009" })) : (_jsxs("button", { type: "button", className: "ch-btn ch-sm ch-primary", onClick: () => store.openInstall(), children: [_jsx(Icon, { name: "plus" }), "\u5B89\u88C5\u80FD\u529B"] }))] })) : (_jsx(BandList, { bandId: "mcp:agent", items: parts.agent, bands: bands, children: shown => _jsx(CardColumn, { items: shown, agents: agents, store: store, bridge: bridge, grid: grid, compact: false, pending: state.pending, filter: state.filter }) }))] }), _jsxs("section", { className: "ch-band", "aria-label": copy.globalTitle, children: [_jsxs("div", { className: "ch-band-label", children: [_jsx("h2", { children: copy.globalTitle }), _jsx("p", { children: copy.globalHint }), _jsxs("span", { className: "ch-band-side", children: [attention > 0 ? _jsxs("span", { className: "ch-badge ch-warn", children: [attention, " \u9879\u9700\u8981\u5904\u7406"] }) : null, _jsx("span", { className: "ch-count", children: parts.global.length })] })] }), _jsx(BandList, { bandId: "mcp:global", items: parts.global, bands: bands, children: shown => _jsx(CardColumn, { items: shown, agents: agents, store: store, bridge: bridge, grid: false, compact: true, pending: state.pending, filter: state.filter }) })] })] }));
}
/** DSH skills: the model catalog, then built-in, this agent, and the shared library. */
function SkillBands({ parts, state, store, agents, bridge, grid, bands }) {
    const copy = BAND_COPY.skill;
    const searching = state.filter.query.trim().length > 0;
    const filtered = state.filter.status !== 'all' || searching;
    const listed = [...parts.builtin, ...parts.agent, ...parts.global].filter(item => skillCatalogNote(item)?.listed === true);
    const globalOmitted = parts.global.filter(item => skillCatalogNote(item)?.listed === false).length;
    const attention = parts.global.filter(item => needsAttention(item.status)).length;
    return (_jsxs("div", { className: "ch-bands", children: [_jsxs("section", { className: "ch-band", "aria-label": "\u6709\u6548\u6280\u80FD", children: [_jsxs("div", { className: "ch-band-label", children: [_jsx("h2", { children: "\u6709\u6548\u6280\u80FD" }), _jsx("p", { children: "\u5199\u5165\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u7684 <available_skills>\uFF0C\u542B\u5185\u7F6E\u3001\u672C Agent \u4E0E\u5168\u5C40\u91CC\u6A21\u578B\u53EF\u8C03\u7528\u7684\u6280\u80FD" }), _jsx("span", { className: "ch-count", children: listed.length })] }), listed.length === 0 ? (_jsxs("div", { className: "ch-band-empty", children: [_jsx("h3", { children: filtered ? '没有符合筛选的有效技能' : '没有会进入模型目录的技能' }), _jsx("p", { children: "\u5DF2\u505C\u7528\u6216\u5173\u95ED\u4E86\u6A21\u578B\u8C03\u7528\u7684\u6280\u80FD\u7559\u5728\u4E0B\u9762\uFF0C\u5E76\u6807\u4E86\u539F\u56E0\u3002" })] })) : (_jsx(BandList, { bandId: "skill:catalog", items: listed, bands: bands, children: shown => _jsx(CardColumn, { items: shown, agents: agents, store: store, bridge: bridge, grid: false, compact: true, pending: state.pending, filter: state.filter }) }))] }), parts.builtin.length === 0 ? null : (_jsxs("section", { className: "ch-band", "aria-label": "\u5185\u7F6E Skill", children: [_jsxs("div", { className: "ch-band-label", children: [_jsx("h2", { children: "\u5185\u7F6E Skill" }), _jsx("p", { children: "\u968F\u4EA7\u54C1\u53D1\u5E03\uFF0C\u4E0D\u80FD\u5728\u8FD9\u91CC\u5378\u8F7D" }), _jsx("span", { className: "ch-count", children: parts.builtin.length })] }), _jsx(BandList, { bandId: "skill:builtin", items: parts.builtin, bands: bands, children: shown => _jsx(CardColumn, { items: shown, agents: agents, store: store, bridge: bridge, grid: grid, compact: false, pending: state.pending, filter: state.filter }) })] })), _jsxs("section", { className: "ch-band", "aria-label": copy.agentTitle, children: [_jsxs("div", { className: "ch-band-label", children: [_jsx("h2", { children: copy.agentTitle }), _jsx("p", { children: copy.agentHint }), _jsx("span", { className: "ch-count", children: parts.agent.length })] }), parts.agent.length === 0 ? (_jsxs("div", { className: "ch-band-empty", children: [_jsx("h3", { children: filtered ? copy.filteredTitle : copy.emptyTitle }), _jsx("p", { children: filtered ? '换个关键词，或清空筛选条件再试。' : copy.emptyHint }), filtered ? (_jsx("button", { type: "button", className: "ch-btn ch-sm", onClick: () => store.clearFilters(), children: "\u6E05\u7A7A\u7B5B\u9009" })) : (_jsxs("button", { type: "button", className: "ch-btn ch-sm ch-primary", onClick: () => store.openInstall(), children: [_jsx(Icon, { name: "plus" }), "\u5B89\u88C5\u80FD\u529B"] }))] })) : (_jsx(BandList, { bandId: "skill:agent", items: parts.agent, bands: bands, children: shown => _jsx(CardColumn, { items: shown, agents: agents, store: store, bridge: bridge, grid: grid, compact: false, pending: state.pending, filter: state.filter }) }))] }), parts.global.length === 0 ? null : (_jsxs("section", { className: "ch-band", "aria-label": copy.globalTitle, children: [_jsxs("div", { className: "ch-band-label", children: [_jsx("h2", { children: copy.globalTitle }), _jsx("p", { children: copy.globalHint }), _jsxs("span", { className: "ch-band-side", children: [globalOmitted > 0 ? _jsxs("span", { className: "ch-badge ch-warn", children: [globalOmitted, " \u4E2A\u4E0D\u5728\u6A21\u578B\u76EE\u5F55"] }) : null, attention > 0 ? _jsxs("span", { className: "ch-badge ch-warn", children: [attention, " \u9879\u9700\u8981\u5904\u7406"] }) : null, _jsx("span", { className: "ch-count", children: parts.global.length })] })] }), _jsx(BandList, { bandId: "skill:global", items: parts.global, bands: bands, children: shown => _jsx(CardColumn, { items: shown, agents: agents, store: store, bridge: bridge, grid: false, compact: true, pending: state.pending, filter: state.filter }) })] }))] }));
}
/** Other agents: built-in, that agent's own skills, then the shared library. */
function SkillOriginBands({ parts, store, agents, bridge, grid, pending, filter, bands }) {
    const copy = BAND_COPY.skill;
    const groups = [
        { id: 'skill:builtin', title: '内置 Skill', hint: '随产品发布，不能在这里卸载', items: parts.builtin },
        { id: 'skill:agent', title: copy.agentTitle, hint: copy.agentHint, items: parts.agent },
        { id: 'skill:global', title: copy.globalTitle, hint: copy.globalHint, items: parts.global },
    ];
    return (_jsx("div", { className: "ch-bands", children: groups.filter(group => group.items.length > 0).map(group => (_jsxs("section", { className: "ch-band", "aria-label": group.title, children: [_jsxs("div", { className: "ch-band-label", children: [_jsx("h2", { children: group.title }), _jsx("p", { children: group.hint }), _jsx("span", { className: "ch-count", children: group.items.length })] }), _jsx(BandList, { bandId: group.id, items: group.items, bands: bands, children: shown => (_jsx(CardColumn, { items: shown, agents: agents, store: store, bridge: bridge, grid: grid, compact: false, pending: pending, filter: filter })) })] }, group.id))) }));
}
/** First three cards, with a control that opens or closes only this category. */
function BandList({ bandId, items, bands, children }) {
    const expanded = bands.open(bandId);
    const shown = expanded ? items : items.slice(0, PREVIEW_COUNT);
    const hidden = items.length - shown.length;
    if (items.length <= PREVIEW_COUNT)
        return children(shown);
    const toggle = () => bands.toggle(bandId);
    return (_jsxs(_Fragment, { children: [expanded ? _jsx(BandToggle, { expanded: true, label: "\u6536\u8D77", onClick: toggle }) : null, children(shown), _jsx(BandToggle, { expanded: expanded, label: expanded ? '收起' : `更多 · 还有 ${hidden} 个`, onClick: toggle })] }));
}
/** Opens or closes one category. The expanded list repeats it above the cards. */
function BandToggle({ expanded, label, onClick }) {
    return (_jsxs("button", { type: "button", className: "ch-more", "aria-expanded": expanded, onClick: onClick, children: [label, _jsx(Icon, { name: "down", className: "ch-more-caret" })] }));
}
/** The card stack, full cards or the compact global index. */
function CardColumn({ items, agents, store, bridge, grid, compact, pending, filter }) {
    const className = compact ? 'ch-cards ch-dense' : grid ? 'ch-cards ch-grid' : 'ch-cards';
    return (_jsx("div", { className: className, children: items.map(item => (_jsx(CapabilityCard, { item: item, agents: agents, store: store, bridgeMissing: bridge, compact: compact, pending: pending.has(item.key), filter: filter }, `${item.key}:${item.owner}`))) }));
}
//# sourceMappingURL=CapabilityList.js.map