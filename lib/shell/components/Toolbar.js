import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { partitionReach, partitionSkillOrigin, statusOptions } from '../../shared/filter.js';
import { Icon } from '../icons.js';
import { inDsh } from '../view.js';
/** Count line. A skill list names each origin group that is actually present. */
function resultLabel(filter, visible) {
    if (filter.type === 'skill') {
        const parts = partitionSkillOrigin(visible, filter);
        const bits = [
            parts.builtin.length > 0 ? `内置 ${parts.builtin.length}` : '',
            parts.agent.length > 0 ? `本 Agent ${parts.agent.length}` : '',
            parts.global.length > 0 ? `全局 ${parts.global.length}` : '',
        ].filter(bit => bit.length > 0);
        if (bits.length > 1)
            return bits.join(' · ');
    }
    if (filter.scope !== 'dsh')
        return `${visible.length} 项`;
    const parts = partitionReach(visible);
    if (parts.global.length === 0)
        return `${visible.length} 项`;
    return `本 Agent ${parts.agent.length} · 全局 ${parts.global.length}`;
}
/**
 * The toolbar above the list.
 * @param props - current filter, visible result and actions.
 * @returns the toolbar.
 */
export function Toolbar({ state, store, visible }) {
    const filter = state.filter;
    const options = statusOptions(filter.type);
    const statusChoices = filter.scope === 'dsh'
        ? options
        : [
            ...options,
            ...(options.some(option => option.value === 'configured')
                ? []
                : [{ value: 'configured', label: '已配置' }]),
        ];
    const missing = visible.filter(item => !inDsh(item));
    const changeStatus = (event) => {
        store.setStatus(event.target.value);
    };
    const changeSort = (event) => {
        store.setSort(event.target.value);
    };
    return (_jsxs("div", { className: "ch-toolbar", children: [_jsxs("div", { className: "ch-seg", role: "group", "aria-label": "\u80FD\u529B\u7C7B\u578B", children: [_jsxs("button", { type: "button", className: filter.type === 'skill' ? 'active' : '', onClick: () => store.setType('skill'), children: [_jsx(Icon, { name: "spark" }), "Skill"] }), _jsxs("button", { type: "button", className: filter.type === 'mcp' ? 'active' : '', onClick: () => store.setType('mcp'), children: [_jsx(Icon, { name: "terminal" }), "MCP"] })] }), filter.scope === 'bridge' ? (_jsxs(_Fragment, { children: [_jsx("div", { className: "ch-seg", role: "group", "aria-label": "\u5DEE\u5F02\u8FC7\u6EE4", children: [
                            ['missing', '其它 Agent 有'],
                            ['both', '两边都有'],
                            ['dshonly', '仅 DSH 有'],
                        ].map(([value, label]) => (_jsx("button", { type: "button", className: filter.bridge === value ? 'active' : '', onClick: () => store.setBridge(value), children: label }, value))) }), filter.bridge === 'missing' && missing.length > 0 ? (_jsxs("button", { type: "button", className: "ch-btn ch-sm ch-primary", disabled: missing.some(item => state.pending.has(item.key)), onClick: () => { void store.installAll(missing.map(item => item.key)); }, children: [_jsx(Icon, { name: "bridge" }), missing.some(item => state.pending.has(item.key)) ? '引入中…' : '一键引入全部'] })) : null] })) : (_jsx("select", { className: "ch-select", value: filter.status, onChange: changeStatus, "aria-label": "\u72B6\u6001\u7B5B\u9009", children: statusChoices.map(option => (_jsx("option", { value: option.value, children: option.label }, option.value))) })), _jsxs("select", { className: "ch-select", value: filter.sort, onChange: changeSort, "aria-label": "\u6392\u5E8F", children: [_jsx("option", { value: "default", children: "\u9ED8\u8BA4\u6392\u5E8F" }), _jsx("option", { value: "name", children: "\u6309\u540D\u79F0" }), _jsx("option", { value: "status", children: "\u6309\u72B6\u6001" })] }), _jsx("div", { className: "ch-result-count", children: resultLabel(filter, visible) }), _jsxs("div", { className: "ch-viewtoggle", role: "group", "aria-label": "\u89C6\u56FE", children: [_jsx("button", { type: "button", className: state.listView === 'list' ? 'active' : '', "aria-label": "\u5217\u8868\u89C6\u56FE", "aria-pressed": state.listView === 'list', onClick: () => store.setListView('list'), children: _jsx(Icon, { name: "list" }) }), _jsx("button", { type: "button", className: state.listView === 'grid' ? 'active' : '', "aria-label": "\u5361\u7247\u89C6\u56FE", "aria-pressed": state.listView === 'grid', onClick: () => store.setListView('grid'), children: _jsx(Icon, { name: "card" }) })] })] }));
}
//# sourceMappingURL=Toolbar.js.map