import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * The right-hand detail drawer. MCP shows overview/config/scope/tools; Skill
 * shows overview/definition/scope. Status text and diagnostics come straight
 * from the Host snapshot.
 */
import { useEffect, useRef, useState } from 'react';
import { skillCatalogNote } from '../../shared/filter.js';
import { Icon } from '../icons.js';
import { copyText, useFocusTrap, usePresence } from '../hooks.js';
import { selectSelected } from '../store.js';
import { agentsById, canRemoveFrom, canUninstall, diagnostic, DSH_ONLY_HINT, inDsh, READ_ONLY_HINT, skillPathsFor, sourceText, statusLabel, targetId, uninstallBlockedReason, updatedText, } from '../view.js';
import { Avatar, Section, StatusBadge } from './common.js';
import { PathLine, SkillDoc } from './SkillDoc.js';
/** One key/value row. */
function Kv({ term, children }) {
    return (_jsxs(_Fragment, { children: [_jsx("dt", { children: term }), _jsx("dd", { children: children })] }));
}
/** Parse a JSON object of string values, e.g. `env` or `headers`. */
function parseRecord(text, label) {
    if (text.trim().length === 0)
        return {};
    const value = JSON.parse(text);
    if (value === null || typeof value !== 'object' || Array.isArray(value)) {
        throw new Error(`${label} 必须是 JSON 对象`);
    }
    const output = {};
    for (const [key, entry] of Object.entries(value)) {
        if (typeof entry !== 'string')
            throw new Error(`${label}.${key} 必须是字符串`);
        output[key] = entry;
    }
    return output;
}
/**
 * Editable form for one inserted MCP row. The Host hands back placeholders (or
 * masks without a credentials service), so saving an untouched form keeps the
 * credential working.
 */
function McpEditor({ name, store }) {
    const [draft, setDraft] = useState(null);
    const [loadError, setLoadError] = useState(null);
    const [formError, setFormError] = useState(null);
    const [saving, setSaving] = useState(false);
    const [reload, setReload] = useState(0);
    const [transport, setTransport] = useState('stdio');
    const [command, setCommand] = useState('');
    const [argsText, setArgsText] = useState('');
    const [envText, setEnvText] = useState('{}');
    const [cwd, setCwd] = useState('');
    const [url, setUrl] = useState('');
    const [headersText, setHeadersText] = useState('{}');
    useEffect(() => {
        let active = true;
        setDraft(null);
        setLoadError(null);
        void store.mcpDraft(name).then((value) => {
            if (!active)
                return;
            setDraft(value);
            setTransport(value.transport);
            const config = value.config;
            setCommand(typeof config.command === 'string' ? config.command : '');
            setArgsText(Array.isArray(config.args) ? config.args.filter(part => typeof part === 'string').join('\n') : '');
            setEnvText(JSON.stringify(config.env ?? {}, null, 2));
            setCwd(typeof config.cwd === 'string' ? config.cwd : '');
            setUrl(typeof config.url === 'string' ? config.url : '');
            setHeadersText(JSON.stringify(config.headers ?? {}, null, 2));
        }, (error) => { if (active)
            setLoadError(error instanceof Error ? error.message : '读取配置失败'); });
        return () => { active = false; };
    }, [name, store, reload]);
    const save = () => {
        setFormError(null);
        let input;
        try {
            const args = argsText.split('\n').map(part => part.trim()).filter(part => part.length > 0);
            input = transport === 'stdio'
                ? { name, transport, command: command.trim(), args, env: parseRecord(envText, 'env'), ...(cwd.trim().length === 0 ? {} : { cwd: cwd.trim() }) }
                : { name, transport, url: url.trim(), headers: parseRecord(headersText, 'headers') };
        }
        catch (error) {
            setFormError(error instanceof Error ? error.message : '配置格式不正确');
            return;
        }
        setSaving(true);
        void store.updateMcp(name, input).then(() => { setReload(value => value + 1); }, () => { }).finally(() => setSaving(false));
    };
    if (loadError !== null)
        return _jsxs("div", { className: "ch-errorbar", children: [_jsx(Icon, { name: "alert" }), loadError] });
    if (draft === null) {
        return (_jsxs("div", { className: "ch-loading", style: { padding: '30px 0' }, children: [_jsx("div", { className: "ch-spinner" }), "\u6B63\u5728\u8BFB\u53D6\u914D\u7F6E\u2026"] }));
    }
    return (_jsxs(_Fragment, { children: [_jsxs("label", { className: "ch-field", children: [_jsx("span", { children: "\u4F20\u8F93\u65B9\u5F0F" }), _jsxs("select", { className: "ch-select2", value: transport, onChange: (event) => setTransport(event.target.value === 'streamable-http' ? 'streamable-http' : 'stdio'), children: [_jsx("option", { value: "stdio", children: "stdio\uFF08\u672C\u5730\u547D\u4EE4\uFF09" }), _jsx("option", { value: "streamable-http", children: "Streamable HTTP" })] })] }), transport === 'stdio' ? (_jsxs(_Fragment, { children: [_jsxs("label", { className: "ch-field", children: [_jsx("span", { children: "\u547D\u4EE4" }), _jsx("input", { className: "ch-input", value: command, onChange: (event) => setCommand(event.target.value) })] }), _jsxs("label", { className: "ch-field", children: [_jsx("span", { children: "\u53C2\u6570\uFF08\u6BCF\u884C\u4E00\u4E2A\uFF09" }), _jsx("textarea", { className: "ch-textarea", value: argsText, onChange: (event) => setArgsText(event.target.value) })] }), _jsxs("label", { className: "ch-field", children: [_jsx("span", { children: "\u73AF\u5883\u53D8\u91CF\uFF08JSON\uFF09" }), _jsx("textarea", { className: "ch-textarea", value: envText, onChange: (event) => setEnvText(event.target.value) })] }), _jsxs("label", { className: "ch-field", children: [_jsx("span", { children: "\u5DE5\u4F5C\u76EE\u5F55\uFF08\u53EF\u9009\uFF09" }), _jsx("input", { className: "ch-input", value: cwd, onChange: (event) => setCwd(event.target.value) })] })] })) : (_jsxs(_Fragment, { children: [_jsxs("label", { className: "ch-field", children: [_jsx("span", { children: "URL" }), _jsx("input", { className: "ch-input", value: url, onChange: (event) => setUrl(event.target.value) })] }), _jsxs("label", { className: "ch-field", children: [_jsx("span", { children: "\u8BF7\u6C42\u5934\uFF08JSON\uFF09" }), _jsx("textarea", { className: "ch-textarea", value: headersText, onChange: (event) => setHeadersText(event.target.value) })] })] })), formError !== null ? _jsxs("div", { className: "ch-errorbar", children: [_jsx(Icon, { name: "alert" }), formError] }) : null, draft.credentialFields.length > 0 ? (_jsxs("p", { className: "ch-faint", style: { fontSize: 11.5 }, children: ["\u51ED\u636E\u5B57\u6BB5 ", draft.credentialFields.join('、'), " \u4EE5\u5360\u4F4D\u7B26\u4FDD\u5B58\uFF1B\u4FDD\u6301\u539F\u6837\u4E0D\u4F1A\u4E22\u5931\u5DF2\u5B58\u51ED\u636E\u3002"] })) : null, _jsx("div", { className: "ch-code-bar", children: _jsxs("button", { type: "button", className: "ch-btn ch-sm ch-primary", disabled: saving, onClick: save, children: [_jsx(Icon, { name: "check" }), saving ? '保存中…' : '保存配置'] }) })] }));
}
/** One agent row in the install-scope matrix. */
function ScopeRow({ agent, item, pending, store }) {
    const on = item.installedScopes.includes(agent.id);
    const skill = item.kind === 'skill';
    const externalUninstall = skill && agent.id !== 'dsh' && on && !pending && canRemoveFrom(item, agent.id);
    const dshWrite = agent.id === 'dsh' && agent.writable && !pending && (!on || !skill || item.managed.canRemove);
    const writable = dshWrite || externalUninstall;
    const label = agent.id === 'dsh'
        ? (on
            ? (skill && !item.managed.canRemove ? uninstallBlockedReason(item) : `从 ${agent.name} 卸载`)
            : `安装到 ${agent.name}`)
        : externalUninstall
            ? `从 ${agent.name} 卸载`
            : on && skill
                ? uninstallBlockedReason(item, agent.id)
                : READ_ONLY_HINT;
    return (_jsxs("div", { className: "ch-matrix-row", children: [_jsx("i", { className: "ch-dot", style: { '--ch-agent': agent.color } }), _jsxs("div", { style: { minWidth: 0, flex: 1 }, children: [_jsx("b", { style: { fontWeight: 600 }, children: agent.name }), _jsx("br", {}), _jsx("span", { className: "ch-faint", style: { fontSize: 11 }, children: agent.sub })] }), _jsx("span", { className: on ? 'ch-state on' : 'ch-state', children: on ? '已安装' : '未安装' }), _jsx("button", { type: "button", className: writable ? `ch-textbtn${on ? ' ch-quiet-danger' : ''}` : 'ch-mini', disabled: !writable, "aria-label": label, title: label, onClick: () => {
                    if (!writable)
                        return;
                    if (on)
                        store.openUninstall(item.key, agent.id === 'dsh' ? undefined : agent.id);
                    else
                        void store.installKey(item.key);
                }, children: writable ? (on ? '卸载' : '安装') : _jsx(Icon, { name: on ? 'check' : 'plus' }) })] }));
}
/** Failure, credential and "not in DSH" notes shared by both overviews. */
function StatusNotes({ item, installed, ownerName }) {
    const detail = diagnostic(item);
    const waiting = item.status === 'failed' || item.status === 'reconnecting' || item.status === 'waiting-auth' || item.status === 'waiting-credential';
    return (_jsxs(_Fragment, { children: [detail !== undefined && waiting ? (_jsxs("div", { className: "ch-impact", children: [_jsx(Icon, { name: item.status === 'failed' ? 'alert' : 'shield' }), _jsxs("div", { children: [item.status === 'failed' ? '最近一次失败：' : statusLabel(item), _jsx("span", { className: "ch-mono", style: { marginLeft: 4 }, children: detail })] })] })) : null, item.needsCredential ? (_jsxs("div", { className: "ch-impact", children: [_jsx(Icon, { name: "shield" }), _jsx("div", { children: "\u8BE5\u670D\u52A1\u5668\u9700\u8981\u51ED\u636E\u3002\u914D\u7F6E\u4E2D\u7684\u654F\u611F\u503C\u59CB\u7EC8\u4EE5\u63A9\u7801\u663E\u793A\uFF0C\u660E\u6587\u4E0D\u4F1A\u8FDB\u5165\u9875\u9762\u6216\u5BFC\u51FA\u3002" })] })) : null, !installed ? (_jsxs("div", { className: "ch-impact", children: [_jsx(Icon, { name: "info" }), _jsx("div", { children: item.kind === 'skill'
                            ? canUninstall(item)
                                ? `这项能力当前只在 ${ownerName ?? item.sourceLabel} 中安装。可以卸载这一份 Skill；该 Agent 的 MCP 配置仍只读。`
                                : `这项能力当前只在 ${ownerName ?? item.sourceLabel} 中安装。${uninstallBlockedReason(item)}`
                            : `这项能力当前只在 ${ownerName ?? item.sourceLabel} 中安装。${DSH_ONLY_HINT}。` })] })) : null] }));
}
/** One plain sentence for the model catalog. The raw note is written for the card badge. */
function catalogSentence(item, note) {
    switch (note.label) {
        case '模型不可调用':
            return `模型不会自动选用它。只有输入 /${item.name} 时，正文才会进入对话。`;
        case '已停用':
            return '已停用，模型在对话里看不到它。';
        case '来源已失效':
            return '这份技能已经不在了，模型看不到它。';
        case '停用未挡住':
        case '停用未生效':
            return '页面上记为停用，但模型目录里仍然有它。';
        default:
            return note.listed ? '模型可以在对话里选用它。' : note.detail;
    }
}
/** Skill overview: what it does, who can call it, then this agent's own path. */
function SkillOverview({ item, place, places, ownerName, showCatalog, onCopy }) {
    const facts = place.skill ?? item.skill;
    const catalog = showCatalog ? skillCatalogNote(item) : undefined;
    const hint = catalog === undefined ? undefined : catalogSentence(item, catalog);
    const modelOn = facts?.modelInvocable === true;
    const userOn = facts?.userInvocable === true;
    const several = places.length > 1;
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "ch-read", children: [_jsx("p", { className: "ch-skill-lead", children: item.description.length > 0 ? item.description : '暂无描述' }), _jsxs("div", { className: "ch-pillrow", "aria-label": "\u8C03\u7528\u65B9\u5F0F", children: [_jsx("span", { className: modelOn ? 'ch-badge ch-ok' : 'ch-badge ch-warn', children: modelOn ? '模型可调用' : '模型不可调用' }), _jsx("span", { className: userOn ? 'ch-badge ch-info' : 'ch-badge', children: userOn ? '用户可调用' : '用户不可调用' })] }), hint !== undefined ? _jsx("p", { className: "ch-hintline", children: hint }) : null, _jsxs("dl", { className: "ch-kv ch-facts", children: [_jsx(Kv, { term: "\u6807\u8BC6", children: _jsx("span", { className: "ch-mono", children: item.key }) }), _jsxs(Kv, { term: "\u6765\u6E90", children: [several ? places.map(entry => entry.sourceLabel).join(' · ') : (place.sourceLabel || place.source || '—'), !several && ownerName !== undefined && ownerName !== place.sourceLabel ? ` · ${ownerName}` : ''] }), _jsx(Kv, { term: "\u6700\u8FD1\u66F4\u65B0", children: updatedText(item) })] })] }), places.map(entry => entry.target.length === 0 ? null : (_jsxs("div", { children: [several ? _jsx("p", { className: "ch-faint", style: { fontSize: 11.5, margin: '12px 0 0' }, children: entry.sourceLabel }) : null, _jsx(PathLine, { path: entry.target, onCopy: () => onCopy(entry.target) })] }, entry.agent))), _jsx(StatusNotes, { item: item, installed: inDsh(item), ...(ownerName === undefined ? {} : { ownerName }) })] }));
}
/** The drawer for one selected capability. */
export function Drawer({ state, store, width = 468 }) {
    const item = selectSelected(state);
    const open = state.drawerOpen && item !== undefined;
    const mounted = usePresence(open, 240);
    const ref = useRef(null);
    useFocusTrap(open, ref);
    const [content, setContent] = useState(null);
    const [contentError, setContentError] = useState(null);
    const skill = item?.kind === 'skill';
    const tab = skill && state.drawerTab === 'tools' ? 'overview' : state.drawerTab;
    const name = item?.name;
    const places = skill && item !== undefined ? skillPathsFor(item, state.filter) : [];
    const place = places[0];
    const contentAgent = place !== undefined && place.agent !== 'dsh' ? place.agent : undefined;
    useEffect(() => {
        setContent(null);
        setContentError(null);
    }, [name, tab]);
    useEffect(() => {
        if (item === undefined || item.kind !== 'skill' || tab !== 'config')
            return;
        let active = true;
        setContent(null);
        setContentError(null);
        const pendingContent = contentAgent === undefined
            ? store.skillContent(item.name)
            : store.skillContent(item.name, contentAgent);
        void pendingContent.then((value) => { if (active)
            setContent(value); }, (error) => { if (active)
            setContentError(error instanceof Error ? error.message : '读取定义失败'); });
        return () => { active = false; };
    }, [item, tab, store, contentAgent]);
    if (!mounted || item === undefined)
        return null;
    const agents = state.snapshot?.agents ?? [];
    const byId = agentsById(state.snapshot);
    const installed = inDsh(item);
    const pending = state.pending.has(item.key);
    const totalTools = item.toolCount ?? item.tools.length;
    const agentForOwner = byId.get(place?.agent ?? item.owner);
    const headerSource = place === undefined
        ? sourceText(item)
        : places.length === 1
            ? place.sourceLabel
            : places.map(entry => entry.sourceLabel).join(' · ');
    const copy = (text) => {
        void copyText(text).then(ok => store.toast(ok ? '已复制到剪贴板' : '复制失败，请手动选择', ok ? 'ok' : 'error'));
    };
    const tabs = skill
        ? [['overview', '概览'], ['config', '定义'], ['scope', '安装范围']]
        : [['overview', '概览'], ['config', '配置'], ['scope', '安装范围'], ['tools', `工具 (${totalTools})`]];
    const listed = agents.filter(agent => agent.id === 'dsh' || agent.available || item.installedScopes.includes(agent.id));
    const hiddenAgents = agents.length - listed.length;
    const matrix = (_jsxs("div", { className: "ch-matrix", children: [listed.map((agent) => (_jsx(ScopeRow, { agent: agent, item: item, pending: pending, store: store }, agent.id))), hiddenAgents > 0 ? (_jsxs("p", { className: "ch-matrix-note", children: ["\u53E6\u5916 ", hiddenAgents, " \u4E2A Agent \u5728\u672C\u673A\u6CA1\u6709\u914D\u7F6E\uFF0C\u4E0D\u5728\u8FD9\u91CC\u5217\u51FA\u3002"] })) : null] }));
    return (_jsxs("aside", { ref: ref, className: open ? 'ch-drawer show' : 'ch-drawer', style: { '--ch-drawer-w': `${width}px` }, role: "dialog", "aria-modal": open, "aria-label": "\u80FD\u529B\u8BE6\u60C5", "aria-hidden": !open, children: [_jsxs("div", { className: "ch-drawer-head", children: [_jsxs("div", { className: "ch-row", children: [_jsx(Avatar, { name: item.name, skill: skill }), _jsxs("div", { className: "ch-drawer-id", children: [_jsxs("div", { className: "ch-titleline", children: [_jsx("h2", { children: item.name }), _jsx(StatusBadge, { item: item })] }), _jsxs("div", { className: "ch-sub", children: [skill ? 'Skill' : 'MCP 服务器', " \u00B7 ", headerSource] })] }), _jsx("button", { type: "button", className: "ch-icon-btn ch-ghost ch-close", "aria-label": "\u5173\u95ED", onClick: () => store.closeDrawer(), children: _jsx(Icon, { name: "close" }) })] }), _jsx("div", { className: "ch-tabs", role: "tablist", children: tabs.map(([value, label]) => (_jsx("button", { type: "button", role: "tab", "aria-selected": tab === value, className: tab === value ? 'active' : '', onClick: () => store.setDrawerTab(value), children: label }, value))) })] }), _jsxs("div", { className: "ch-drawer-body", children: [tab === 'overview' ? (skill && place !== undefined ? (_jsx(SkillOverview, { item: item, place: place, places: places, showCatalog: place.agent === 'dsh', onCopy: copy, ...(agentForOwner === undefined ? {} : { ownerName: agentForOwner.name }) })) : (_jsxs(_Fragment, { children: [_jsx(Section, { title: "\u72B6\u6001", children: _jsxs("dl", { className: "ch-kv", children: [_jsx(Kv, { term: "\u8FD0\u884C\u72B6\u6001", children: _jsx(StatusBadge, { item: item }) }), _jsx(Kv, { term: "\u6807\u8BC6", children: _jsx("span", { className: "ch-mono", children: item.key }) }), _jsx(Kv, { term: "\u8FDE\u63A5\u65B9\u5F0F", children: _jsx("span", { className: "ch-mono", children: item.target || '—' }) }), _jsx(Kv, { term: "\u5DE5\u5177\u6570\u91CF", children: item.toolCountKnown ? `${totalTools} 个` : '未探测' }), _jsx(Kv, { term: "\u6700\u8FD1\u66F4\u65B0", children: updatedText(item) }), _jsxs(Kv, { term: "\u6765\u6E90", children: [item.sourceLabel || item.source || '—', agentForOwner !== undefined && agentForOwner.name !== item.sourceLabel ? ` · ${agentForOwner.name}` : ''] })] }) }), _jsx(Section, { title: "\u8BF4\u660E", children: _jsx("p", { className: "ch-prose", children: item.description.length > 0 ? item.description : '暂无描述' }) }), _jsx(StatusNotes, { item: item, installed: installed, ...(agentForOwner === undefined ? {} : { ownerName: agentForOwner.name }) })] }))) : null, tab === 'config' ? (skill ? (contentError !== null ? (_jsxs("div", { className: "ch-errorbar", children: [_jsx(Icon, { name: "alert" }), contentError] })) : content === null ? (_jsxs("div", { className: "ch-loading", style: { padding: '48px 0' }, children: [_jsx("div", { className: "ch-spinner" }), "\u6B63\u5728\u8BFB\u53D6\u5B9A\u4E49\u2026"] })) : (_jsx(SkillDoc, { markdown: content.markdown, truncated: content.truncated, onCopy: copy, ...(content.path === undefined ? {} : { path: content.path }) }))) : item.managed.canEdit ? (_jsxs(_Fragment, { children: [_jsx(Section, { title: "\u670D\u52A1\u5668\u914D\u7F6E", children: _jsx(McpEditor, { name: item.name, store: store }) }), _jsx(Section, { title: "\u5199\u5165\u4F4D\u7F6E", children: _jsxs("p", { style: { fontSize: 12.5, color: 'var(--ch-muted)', margin: 0 }, children: [state.snapshot?.profilePatchPath ?? 'cordis.patch.yml', " \u2192 ", _jsx("span", { className: "ch-mono", children: "insert" }), " \u8865\u4E01\u884C\uFF0C\u4FDD\u5B58\u540E\u7531 profile \u70ED\u91CD\u8F7D\u63A5\u7BA1\u3002"] }) })] })) : (_jsxs(_Fragment, { children: [_jsxs(Section, { title: "\u670D\u52A1\u5668\u914D\u7F6E", children: [_jsx("pre", { className: "ch-code", children: JSON.stringify(item.config ?? {}, null, 2) }), _jsx("div", { className: "ch-code-bar", children: _jsxs("button", { type: "button", className: "ch-btn ch-sm", onClick: () => copy(JSON.stringify(item.config ?? {}, null, 2)), children: [_jsx(Icon, { name: "copy" }), "\u590D\u5236\uFF08\u51ED\u636E\u7528\u5360\u4F4D\u7B26\uFF09"] }) })] }), _jsxs(Section, { title: "\u5199\u5165\u4F4D\u7F6E", children: [_jsxs("p", { style: { fontSize: 12.5, color: 'var(--ch-muted)', margin: 0 }, children: [state.snapshot?.profilePatchPath ?? 'cordis.patch.yml', " \u2192 ", _jsx("span", { className: "ch-mono", children: "insert" }), " \u8865\u4E01\u884C\uFF0C\u4FDD\u5B58\u540E\u7531 profile \u70ED\u91CD\u8F7D\u63A5\u7BA1\u3002"] }), _jsxs("p", { className: "ch-faint", style: { fontSize: 11.5, marginTop: 8 }, children: ["\u6765\u6E90\u53EA\u8BFB\uFF1A", item.managed.readOnlyReason ?? DSH_ONLY_HINT, "\u3002"] })] })] }))) : null, tab === 'scope' ? (_jsxs(Section, { title: "\u5B89\u88C5\u4F4D\u7F6E", children: [_jsx("p", { className: "ch-scope-lead", children: "\u540C\u540D\u80FD\u529B\u5728\u6BCF\u4E2A Agent \u91CC\u5404\u81EA\u751F\u6548\u3002\u5B89\u88C5\u53EA\u5199\u5165 DeepSeek Harness\u3002\u7528\u6237\u5B89\u88C5\u7684 Skill \u53EF\u4EE5\u4ECE\u5BF9\u5E94 Agent \u5378\u8F7D\uFF0CDSH Bundled \u548C\u5404 Agent \u81EA\u5E26\u7684\u5185\u7F6E\u6280\u80FD\u9664\u5916\uFF1B\u5176\u5B83 Agent \u7684 MCP \u914D\u7F6E\u53EA\u8BFB\u3002" }), matrix] })) : null, tab === 'tools' ? (_jsxs(_Fragment, { children: [_jsx(Section, { title: "\u5DF2\u6CE8\u518C\u5DE5\u5177", children: item.tools.length > 0 ? item.tools.map(tool => (_jsxs("div", { className: "ch-tool-row", children: [_jsx("code", { children: tool.name }), _jsx("span", { children: tool.description })] }, tool.name))) : (_jsx("p", { className: "ch-muted", style: { fontSize: 12.5 }, children: item.toolCountKnown ? '连接成功但暂未发现工具。' : '未探测（只读来源不启动进程）。' })) }), _jsx(Section, { title: "\u5DE5\u5177\u547D\u540D", children: _jsx("pre", { className: "ch-code", children: `mcp__${targetId(item)}__<tool>` }) })] })) : null] }), _jsxs("div", { className: "ch-drawer-foot", children: [_jsxs("button", { type: "button", className: "ch-btn ch-ghost", disabled: true, title: DSH_ONLY_HINT, "aria-label": `安装到其它 Agent（${DSH_ONLY_HINT}）`, children: [_jsx(Icon, { name: "bridge" }), "\u5B89\u88C5\u5230\u5176\u5B83 Agent"] }), _jsxs("button", { type: "button", className: "ch-btn", disabled: !item.managed.canRestart || pending, title: item.kind === 'skill' ? '重新扫描 Skill 目录' : item.managed.canRestart ? '重启连接' : DSH_ONLY_HINT, onClick: () => { void store.restart(item); }, children: [_jsx(Icon, { name: "refresh" }), "\u91CD\u542F"] }), _jsxs("button", { type: "button", className: "ch-btn ch-danger", disabled: !canUninstall(item) || pending, title: canUninstall(item) ? '卸载' : uninstallBlockedReason(item), onClick: () => store.openUninstall(item.key), children: [_jsx(Icon, { name: "trash" }), "\u5378\u8F7D"] })] })] }));
}
//# sourceMappingURL=Drawer.js.map