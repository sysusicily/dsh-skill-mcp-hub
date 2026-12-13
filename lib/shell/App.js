import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
/**
 * The centre page. It owns the store's lifetime, measures the container for the
 * three prototype breakpoints, and composes the sidebar, header, stats, cards
 * and the portalled overlays.
 */
import { useEffect, useRef, useState, useSyncExternalStore, } from 'react';
import { Icon } from './icons.js';
import { HubStore, selectStats, selectVisible } from './store.js';
import { ensureStyles } from './styles.js';
import { CapabilityList } from './components/CapabilityList.js';
import { Drawer } from './components/Drawer.js';
import { DialogHost, Scrim, Toasts } from './components/Dialogs.js';
import { Portal } from './components/Portal.js';
import { Sidebar } from './components/Sidebar.js';
import { Toolbar } from './components/Toolbar.js';
/** Floor for the detail drawer. Wider panes raise this so the panel meets the main column. */
const DRAWER_MIN_PX = 468;
/** Space left between the main column's right edge and the drawer. */
const DRAWER_GAP_PX = 24;
/**
 * Drawer width that absorbs the empty band to the right of the main column.
 * Below the floor the drawer stays put and overlays the column, as on a normal window.
 * @param contentRight - main column's right edge, in viewport pixels.
 * @param viewportWidth - layout viewport width.
 * @returns the drawer width in pixels.
 */
export function fittedDrawerWidth(contentRight, viewportWidth) {
    if (contentRight <= 0 || viewportWidth <= 0)
        return DRAWER_MIN_PX;
    return Math.max(DRAWER_MIN_PX, Math.round(viewportWidth - contentRight - DRAWER_GAP_PX));
}
/** mac key hint for the search box. */
function keyHint() {
    if (typeof navigator === 'undefined')
        return '⌘ K';
    return /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'Ctrl K';
}
/** Download the visible items with secrets already masked by the Host. */
function exportVisible(items, view, agent) {
    const data = {
        generatedAt: new Date().toISOString(),
        view,
        agent,
        secretFieldsMasked: true,
        items: items.map(item => ({ ...item, agent: item.owner, secretFieldsMasked: true })),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'capability-hub-export.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
}
/** Header copy per view. */
function pageCopy(state) {
    if (state.filter.scope === 'dsh') {
        return {
            eyebrow: '当前 profile',
            title: 'DSH 能力',
            description: '先看会写入模型目录的技能，再按内置、这个 Agent 自己的技能、全局技能分组。进不了目录的会标出原因。',
            crumb: 'DSH 能力',
        };
    }
    if (state.filter.scope === 'other') {
        const selected = state.snapshot?.agents.find(agent => agent.id === state.filter.agent);
        const title = selected?.name ?? '其它 Agent';
        return {
            eyebrow: '本机配置',
            title,
            description: '查看各 Agent 的本机 MCP 配置与 Skill 目录。用户安装的 Skill 可以卸载，DSH Bundled 和各 Agent 自带的内置技能除外。MCP 仍只读，也可把缺失的能力引入 DSH。',
            crumb: `其它 Agent / ${selected?.name ?? '全部'}`,
        };
    }
    return {
        eyebrow: '差异视图',
        title: '待引入',
        description: '本机其它 Agent 已有、DSH 还没有的能力。确认后只搬运配置结构，凭据用占位符。',
        crumb: '待引入',
    };
}
/**
 * Mount the page against one API.
 * @param props - the Host Remote face.
 * @returns the page.
 */
export function CapabilityHubPage({ api }) {
    const [store] = useState(() => new HubStore(api));
    const state = useSyncExternalStore(store.subscribe, store.getState, store.getState);
    const root = useRef(null);
    const [size, setSize] = useState('wide');
    const [drawerWidth, setDrawerWidth] = useState(DRAWER_MIN_PX);
    const [hint] = useState(keyHint);
    useEffect(() => {
        ensureStyles();
        store.start();
        return () => store.dispose();
    }, [store]);
    useEffect(() => {
        const node = root.current;
        if (node === null)
            return;
        const measure = () => {
            const width = node.getBoundingClientRect().width;
            const next = width <= 520 ? 'small' : width <= 860 ? 'narrow' : width <= 1180 ? 'medium' : 'wide';
            setSize(next);
            if (next === 'narrow' || next === 'small') {
                setDrawerWidth(DRAWER_MIN_PX);
                return;
            }
            const main = node.querySelector('.ch-main');
            const contentRight = main instanceof HTMLElement ? main.getBoundingClientRect().right : 0;
            setDrawerWidth(fittedDrawerWidth(contentRight, window.innerWidth));
        };
        measure();
        window.addEventListener('resize', measure);
        if (typeof ResizeObserver === 'undefined') {
            return () => window.removeEventListener('resize', measure);
        }
        const observer = new ResizeObserver(measure);
        observer.observe(node);
        return () => {
            observer.disconnect();
            window.removeEventListener('resize', measure);
        };
    }, []);
    useEffect(() => {
        const onKeyDown = (event) => {
            if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
                event.preventDefault();
                store.focusSearch();
                return;
            }
            if (event.key === 'Escape')
                store.escape();
        };
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, [store]);
    const snapshot = state.snapshot;
    const visible = selectVisible(state);
    const stats = selectStats(state);
    const copy = pageCopy(state);
    const missing = snapshot?.bridgeMissingCount ?? 0;
    const warnings = snapshot?.warnings ?? [];
    return (_jsxs("div", { className: "dsh-skill-mcp-hub", ref: root, "data-ch-size": size, children: [_jsxs("div", { className: "ch-app", children: [_jsx(Sidebar, { state: state, store: store }), _jsxs("main", { className: "ch-main", children: [_jsxs("div", { className: "ch-topbar", children: [_jsxs("div", { className: "ch-crumb", children: [_jsx("span", { children: "\u8BBE\u7F6E" }), _jsx(Icon, { name: "down", size: 12 }), _jsx("b", { children: copy.crumb })] }), _jsx("div", { className: "ch-top-actions", children: _jsxs("label", { className: "ch-searchbox", children: [_jsx(Icon, { name: "search" }), _jsx("input", { "data-ch-search": true, value: state.queryDraft, placeholder: "\u641C\u7D22\u80FD\u529B\u3001\u5DE5\u5177\u3001\u6765\u6E90\u2026", "aria-label": "\u641C\u7D22", onChange: (event) => store.setQuery(event.target.value) }), _jsx("kbd", { children: hint })] }) })] }), _jsxs("div", { className: "ch-page-head", children: [_jsxs("div", { children: [_jsx("p", { className: "ch-eyebrow", children: copy.eyebrow }), _jsx("h1", { children: copy.title }), _jsx("p", { className: "ch-lede", children: copy.description })] }), _jsxs("div", { className: "ch-head-actions", children: [_jsxs("button", { type: "button", className: "ch-btn", disabled: snapshot === null, onClick: () => {
                                                    if (snapshot === null)
                                                        return;
                                                    exportVisible(visible, state.filter.scope, state.filter.agent);
                                                    store.toast(`已导出 ${visible.length} 项配置（凭据已掩码）`);
                                                }, children: [_jsx(Icon, { name: "export" }), "\u5BFC\u51FA JSON"] }), _jsxs("button", { type: "button", className: "ch-btn ch-primary", onClick: () => store.openInstall(), children: [_jsx(Icon, { name: "plus" }), "\u5B89\u88C5\u80FD\u529B"] })] })] }), state.connection === 'offline' ? (_jsxs("div", { className: "ch-errorbar", children: [_jsx(Icon, { name: "alert" }), _jsxs("span", { children: ["\u672C\u5730\u7BA1\u7406 API \u5DF2\u65AD\u5F00", state.error !== null ? `：${state.error}` : '', "\u3002\u4ECD\u5728\u663E\u793A\u6700\u540E\u4E00\u6B21\u5FEB\u7167\u3002"] }), _jsx("button", { type: "button", className: "ch-btn ch-sm", onClick: () => store.reconnect(), children: "\u91CD\u65B0\u8FDE\u63A5" })] })) : null, warnings.length > 0 ? (_jsxs("div", { className: "ch-errorbar", style: { background: 'var(--ch-amber-soft)', borderColor: '#ecd9b2', color: '#765015' }, children: [_jsx(Icon, { name: "alert" }), _jsxs("span", { children: [warnings.slice(0, 3).join(' · '), warnings.length > 3 ? ` · 还有 ${warnings.length - 3} 条` : ''] })] })) : null, snapshot === null ? (_jsxs("div", { className: "ch-loading", children: [_jsx("div", { className: "ch-spinner" }), "\u6B63\u5728\u8BFB\u53D6 DSH \u80FD\u529B\u2026"] })) : (_jsxs(_Fragment, { children: [state.filter.scope === 'dsh' && missing > 0 ? (_jsxs("div", { className: "ch-notice", children: [_jsx(Icon, { name: "spark" }), _jsxs("div", { children: ["\u672C\u673A\u5176\u5B83 Agent \u6709 ", _jsxs("b", { children: [missing, " \u9879"] }), "\u80FD\u529B\u5C1A\u672A\u88C5\u5230 DSH\u3002"] }), _jsxs("button", { type: "button", className: "ch-btn ch-sm", onClick: () => store.setScope('bridge'), children: ["\u67E5\u770B\u5F85\u5F15\u5165", _jsx(Icon, { name: "down" })] })] })) : null, _jsx("div", { className: "ch-stats", children: stats.map(card => (_jsxs("div", { className: "ch-stat", children: [_jsx("div", { className: "ch-label", children: card.label }), _jsx("div", { className: "ch-num", children: card.value }), _jsx("div", { className: card.tone.length > 0 ? `ch-sub ch-${card.tone}` : 'ch-sub', children: card.sub })] }, card.label))) }), _jsx(Toolbar, { state: state, store: store, visible: visible }), _jsx(CapabilityList, { state: state, store: store, visible: visible, agents: snapshot.agents })] }))] })] }), _jsxs(Portal, { size: size, children: [_jsx(Scrim, { state: state, store: store }), _jsx(Drawer, { state: state, store: store, width: drawerWidth }), _jsx(DialogHost, { state: state, store: store }), _jsx(Toasts, { state: state, store: store })] })] }));
}
//# sourceMappingURL=App.js.map