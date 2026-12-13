/**
 * The right-hand detail drawer. MCP shows overview/config/scope/tools; Skill
 * shows overview/definition/scope. Status text and diagnostics come straight
 * from the Host snapshot.
 */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import type { AgentView, CapabilityItem, McpDraftInput, McpEditDraft, SkillContentView, SkillPlace } from '../../shared/types.js'
import { skillCatalogNote } from '../../shared/filter.js'
import { Icon } from '../icons.js'
import { copyText, useFocusTrap, usePresence } from '../hooks.js'
import type { HubState, HubStore } from '../store.js'
import { selectSelected } from '../store.js'
import {
  agentsById, canRemoveFrom, canUninstall, diagnostic, DSH_ONLY_HINT, inDsh, READ_ONLY_HINT, skillPathsFor,
  sourceText, statusLabel, targetId, uninstallBlockedReason, updatedText,
} from '../view.js'
import { Avatar, Section, StatusBadge } from './common.js'
import { PathLine, SkillDoc } from './SkillDoc.js'

/** One key/value row. */
function Kv({ term, children }: { term: string; children: ReactNode }): ReactNode {
  return (
    <>
      <dt>{term}</dt>
      <dd>{children}</dd>
    </>
  )
}

/** Parse a JSON object of string values, e.g. `env` or `headers`. */
function parseRecord(text: string, label: string): Record<string, string> {
  if (text.trim().length === 0) return {}
  const value: unknown = JSON.parse(text)
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error(`${label} 必须是 JSON 对象`)
  }
  const output: Record<string, string> = {}
  for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
    if (typeof entry !== 'string') throw new Error(`${label}.${key} 必须是字符串`)
    output[key] = entry
  }
  return output
}

/**
 * Editable form for one inserted MCP row. The Host hands back placeholders (or
 * masks without a credentials service), so saving an untouched form keeps the
 * credential working.
 */
function McpEditor({ name, store }: { name: string; store: HubStore }): ReactNode {
  const [draft, setDraft] = useState<McpEditDraft | null>(null)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [formError, setFormError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [reload, setReload] = useState(0)
  const [transport, setTransport] = useState<'stdio' | 'streamable-http'>('stdio')
  const [command, setCommand] = useState('')
  const [argsText, setArgsText] = useState('')
  const [envText, setEnvText] = useState('{}')
  const [cwd, setCwd] = useState('')
  const [url, setUrl] = useState('')
  const [headersText, setHeadersText] = useState('{}')

  useEffect(() => {
    let active = true
    setDraft(null)
    setLoadError(null)
    void store.mcpDraft(name).then(
      (value) => {
        if (!active) return
        setDraft(value)
        setTransport(value.transport)
        const config = value.config
        setCommand(typeof config.command === 'string' ? config.command : '')
        setArgsText(Array.isArray(config.args) ? config.args.filter(part => typeof part === 'string').join('\n') : '')
        setEnvText(JSON.stringify(config.env ?? {}, null, 2))
        setCwd(typeof config.cwd === 'string' ? config.cwd : '')
        setUrl(typeof config.url === 'string' ? config.url : '')
        setHeadersText(JSON.stringify(config.headers ?? {}, null, 2))
      },
      (error: unknown) => { if (active) setLoadError(error instanceof Error ? error.message : '读取配置失败') },
    )
    return () => { active = false }
  }, [name, store, reload])

  const save = (): void => {
    setFormError(null)
    let input: McpDraftInput
    try {
      const args = argsText.split('\n').map(part => part.trim()).filter(part => part.length > 0)
      input = transport === 'stdio'
        ? { name, transport, command: command.trim(), args, env: parseRecord(envText, 'env'), ...(cwd.trim().length === 0 ? {} : { cwd: cwd.trim() }) }
        : { name, transport, url: url.trim(), headers: parseRecord(headersText, 'headers') }
    } catch (error) {
      setFormError(error instanceof Error ? error.message : '配置格式不正确')
      return
    }
    setSaving(true)
    void store.updateMcp(name, input).then(
      () => { setReload(value => value + 1) },
      () => {},
    ).finally(() => setSaving(false))
  }

  if (loadError !== null) return <div className="ch-errorbar"><Icon name="alert" />{loadError}</div>
  if (draft === null) {
    return (
      <div className="ch-loading" style={{ padding: '30px 0' }}>
        <div className="ch-spinner" />
        正在读取配置…
      </div>
    )
  }

  return (
    <>
      <label className="ch-field">
        <span>传输方式</span>
        <select
          className="ch-select2"
          value={transport}
          onChange={(event) => setTransport(event.target.value === 'streamable-http' ? 'streamable-http' : 'stdio')}
        >
          <option value="stdio">stdio（本地命令）</option>
          <option value="streamable-http">Streamable HTTP</option>
        </select>
      </label>
      {transport === 'stdio' ? (
        <>
          <label className="ch-field">
            <span>命令</span>
            <input className="ch-input" value={command} onChange={(event) => setCommand(event.target.value)} />
          </label>
          <label className="ch-field">
            <span>参数（每行一个）</span>
            <textarea className="ch-textarea" value={argsText} onChange={(event) => setArgsText(event.target.value)} />
          </label>
          <label className="ch-field">
            <span>环境变量（JSON）</span>
            <textarea className="ch-textarea" value={envText} onChange={(event) => setEnvText(event.target.value)} />
          </label>
          <label className="ch-field">
            <span>工作目录（可选）</span>
            <input className="ch-input" value={cwd} onChange={(event) => setCwd(event.target.value)} />
          </label>
        </>
      ) : (
        <>
          <label className="ch-field">
            <span>URL</span>
            <input className="ch-input" value={url} onChange={(event) => setUrl(event.target.value)} />
          </label>
          <label className="ch-field">
            <span>请求头（JSON）</span>
            <textarea className="ch-textarea" value={headersText} onChange={(event) => setHeadersText(event.target.value)} />
          </label>
        </>
      )}
      {formError !== null ? <div className="ch-errorbar"><Icon name="alert" />{formError}</div> : null}
      {draft.credentialFields.length > 0 ? (
        <p className="ch-faint" style={{ fontSize: 11.5 }}>
          凭据字段 {draft.credentialFields.join('、')} 以占位符保存；保持原样不会丢失已存凭据。
        </p>
      ) : null}
      <div className="ch-code-bar">
        <button type="button" className="ch-btn ch-sm ch-primary" disabled={saving} onClick={save}>
          <Icon name="check" />
          {saving ? '保存中…' : '保存配置'}
        </button>
      </div>
    </>
  )
}

/** One agent row in the install-scope matrix. */
function ScopeRow({ agent, item, pending, store }: {
  agent: AgentView
  item: CapabilityItem
  pending: boolean
  store: HubStore
}): ReactNode {
  const on = item.installedScopes.includes(agent.id)
  const skill = item.kind === 'skill'
  const externalUninstall = skill && agent.id !== 'dsh' && on && !pending && canRemoveFrom(item, agent.id)
  const dshWrite = agent.id === 'dsh' && agent.writable && !pending && (!on || !skill || item.managed.canRemove)
  const writable = dshWrite || externalUninstall
  const label = agent.id === 'dsh'
    ? (on
      ? (skill && !item.managed.canRemove ? uninstallBlockedReason(item) : `从 ${agent.name} 卸载`)
      : `安装到 ${agent.name}`)
    : externalUninstall
      ? `从 ${agent.name} 卸载`
      : on && skill
        ? uninstallBlockedReason(item, agent.id)
        : READ_ONLY_HINT
  return (
    <div className="ch-matrix-row">
      <i className="ch-dot" style={{ '--ch-agent': agent.color } as CSSProperties} />
      <div style={{ minWidth: 0, flex: 1 }}>
        <b style={{ fontWeight: 600 }}>{agent.name}</b>
        <br />
        <span className="ch-faint" style={{ fontSize: 11 }}>{agent.sub}</span>
      </div>
        <span className={on ? 'ch-state on' : 'ch-state'}>{on ? '已安装' : '未安装'}</span>
      <button
        type="button"
        className={writable ? `ch-textbtn${on ? ' ch-quiet-danger' : ''}` : 'ch-mini'}
        disabled={!writable}
        aria-label={label}
        title={label}
        onClick={() => {
          if (!writable) return
          if (on) store.openUninstall(item.key, agent.id === 'dsh' ? undefined : agent.id)
          else void store.installKey(item.key)
        }}
      >
        {writable ? (on ? '卸载' : '安装') : <Icon name={on ? 'check' : 'plus'} />}
      </button>
    </div>
  )
}

/** Failure, credential and "not in DSH" notes shared by both overviews. */
function StatusNotes({ item, installed, ownerName }: {
  item: CapabilityItem
  installed: boolean
  ownerName?: string
}): ReactNode {
  const detail = diagnostic(item)
  const waiting = item.status === 'failed' || item.status === 'reconnecting' || item.status === 'waiting-auth' || item.status === 'waiting-credential'
  return (
    <>
      {detail !== undefined && waiting ? (
        <div className="ch-impact">
          <Icon name={item.status === 'failed' ? 'alert' : 'shield'} />
          <div>
            {item.status === 'failed' ? '最近一次失败：' : statusLabel(item)}
            <span className="ch-mono" style={{ marginLeft: 4 }}>{detail}</span>
          </div>
        </div>
      ) : null}
      {item.needsCredential ? (
        <div className="ch-impact">
          <Icon name="shield" />
          <div>该服务器需要凭据。配置中的敏感值始终以掩码显示，明文不会进入页面或导出。</div>
        </div>
      ) : null}
      {!installed ? (
        <div className="ch-impact">
          <Icon name="info" />
          <div>
            {item.kind === 'skill'
              ? canUninstall(item)
                ? `这项能力当前只在 ${ownerName ?? item.sourceLabel} 中安装。可以卸载这一份 Skill；该 Agent 的 MCP 配置仍只读。`
                : `这项能力当前只在 ${ownerName ?? item.sourceLabel} 中安装。${uninstallBlockedReason(item)}`
              : `这项能力当前只在 ${ownerName ?? item.sourceLabel} 中安装。${DSH_ONLY_HINT}。`}
          </div>
        </div>
      ) : null}
    </>
  )
}

/** One plain sentence for the model catalog. The raw note is written for the card badge. */
function catalogSentence(item: CapabilityItem, note: { listed: boolean; label?: string; detail?: string }): string | undefined {
  switch (note.label) {
    case '模型不可调用':
      return `模型不会自动选用它。只有输入 /${item.name} 时，正文才会进入对话。`
    case '已停用':
      return '已停用，模型在对话里看不到它。'
    case '来源已失效':
      return '这份技能已经不在了，模型看不到它。'
    case '停用未挡住':
    case '停用未生效':
      return '页面上记为停用，但模型目录里仍然有它。'
    default:
      return note.listed ? '模型可以在对话里选用它。' : note.detail
  }
}

/** Skill overview: what it does, who can call it, then this agent's own path. */
function SkillOverview({ item, place, places, ownerName, showCatalog, onCopy }: {
  item: CapabilityItem
  place: SkillPlace
  places: SkillPlace[]
  ownerName?: string
  /** DSH catalog notes apply only while the DSH copy is the one on screen. */
  showCatalog: boolean
  onCopy: (text: string) => void
}): ReactNode {
  const facts = place.skill ?? item.skill
  const catalog = showCatalog ? skillCatalogNote(item) : undefined
  const hint = catalog === undefined ? undefined : catalogSentence(item, catalog)
  const modelOn = facts?.modelInvocable === true
  const userOn = facts?.userInvocable === true
  const several = places.length > 1
  return (
    <>
      <div className="ch-read">
        <p className="ch-skill-lead">
          {item.description.length > 0 ? item.description : '暂无描述'}
        </p>
        <div className="ch-pillrow" aria-label="调用方式">
          <span className={modelOn ? 'ch-badge ch-ok' : 'ch-badge ch-warn'}>
            {modelOn ? '模型可调用' : '模型不可调用'}
          </span>
          <span className={userOn ? 'ch-badge ch-info' : 'ch-badge'}>
            {userOn ? '用户可调用' : '用户不可调用'}
          </span>
        </div>
        {hint !== undefined ? <p className="ch-hintline">{hint}</p> : null}
        <dl className="ch-kv ch-facts">
          <Kv term="标识"><span className="ch-mono">{item.key}</span></Kv>
          <Kv term="来源">
            {several ? places.map(entry => entry.sourceLabel).join(' · ') : (place.sourceLabel || place.source || '—')}
            {!several && ownerName !== undefined && ownerName !== place.sourceLabel ? ` · ${ownerName}` : ''}
          </Kv>
          <Kv term="最近更新">{updatedText(item)}</Kv>
        </dl>
      </div>
      {places.map(entry => entry.target.length === 0 ? null : (
        <div key={entry.agent}>
          {several ? <p className="ch-faint" style={{ fontSize: 11.5, margin: '12px 0 0' }}>{entry.sourceLabel}</p> : null}
          <PathLine path={entry.target} onCopy={() => onCopy(entry.target)} />
        </div>
      ))}
      <StatusNotes item={item} installed={inDsh(item)} {...(ownerName === undefined ? {} : { ownerName })} />
    </>
  )
}

/** The drawer for one selected capability. */
export function Drawer({ state, store, width = 468 }: {
  state: HubState
  store: HubStore
  /** Pixel width. Wide panes pass a larger value so the panel meets the main column. */
  width?: number
}): ReactNode {
  const item = selectSelected(state)
  const open = state.drawerOpen && item !== undefined
  const mounted = usePresence(open, 240)
  const ref = useRef<HTMLElement | null>(null)
  useFocusTrap(open, ref)
  const [content, setContent] = useState<SkillContentView | null>(null)
  const [contentError, setContentError] = useState<string | null>(null)

  const skill = item?.kind === 'skill'
  const tab = skill && state.drawerTab === 'tools' ? 'overview' : state.drawerTab
  const name = item?.name
  const places = skill && item !== undefined ? skillPathsFor(item, state.filter) : []
  const place = places[0]
  const contentAgent = place !== undefined && place.agent !== 'dsh' ? place.agent : undefined

  useEffect(() => {
    setContent(null)
    setContentError(null)
  }, [name, tab])

  useEffect(() => {
    if (item === undefined || item.kind !== 'skill' || tab !== 'config') return
    let active = true
    setContent(null)
    setContentError(null)
    const pendingContent = contentAgent === undefined
      ? store.skillContent(item.name)
      : store.skillContent(item.name, contentAgent)
    void pendingContent.then(
      (value) => { if (active) setContent(value) },
      (error: unknown) => { if (active) setContentError(error instanceof Error ? error.message : '读取定义失败') },
    )
    return () => { active = false }
  }, [item, tab, store, contentAgent])

  if (!mounted || item === undefined) return null

  const agents = state.snapshot?.agents ?? []
  const byId = agentsById(state.snapshot)
  const installed = inDsh(item)
  const pending = state.pending.has(item.key)
  const totalTools = item.toolCount ?? item.tools.length
  const agentForOwner = byId.get(place?.agent ?? item.owner)
  const headerSource = place === undefined
    ? sourceText(item)
    : places.length === 1
      ? place.sourceLabel
      : places.map(entry => entry.sourceLabel).join(' · ')

  const copy = (text: string): void => {
    void copyText(text).then(ok => store.toast(ok ? '已复制到剪贴板' : '复制失败，请手动选择', ok ? 'ok' : 'error'))
  }

  const tabs = skill
    ? ([['overview', '概览'], ['config', '定义'], ['scope', '安装范围']] as const)
    : ([['overview', '概览'], ['config', '配置'], ['scope', '安装范围'], ['tools', `工具 (${totalTools})`]] as const)

  const listed = agents.filter(agent => agent.id === 'dsh' || agent.available || item.installedScopes.includes(agent.id))
  const hiddenAgents = agents.length - listed.length
  const matrix = (
    <div className="ch-matrix">
      {listed.map((agent) => (
        <ScopeRow key={agent.id} agent={agent} item={item} pending={pending} store={store} />
      ))}
      {hiddenAgents > 0 ? (
        <p className="ch-matrix-note">另外 {hiddenAgents} 个 Agent 在本机没有配置，不在这里列出。</p>
      ) : null}
    </div>
  )

  return (
    <aside
      ref={ref}
      className={open ? 'ch-drawer show' : 'ch-drawer'}
      style={{ '--ch-drawer-w': `${width}px` } as CSSProperties}
      role="dialog"
      aria-modal={open}
      aria-label="能力详情"
      aria-hidden={!open}
    >
      <div className="ch-drawer-head">
        <div className="ch-row">
          <Avatar name={item.name} skill={skill} />
          <div className="ch-drawer-id">
            <div className="ch-titleline">
              <h2>{item.name}</h2>
              <StatusBadge item={item} />
            </div>
            <div className="ch-sub">{skill ? 'Skill' : 'MCP 服务器'} · {headerSource}</div>
          </div>
          <button
            type="button"
            className="ch-icon-btn ch-ghost ch-close"
            aria-label="关闭"
            onClick={() => store.closeDrawer()}
          >
            <Icon name="close" />
          </button>
        </div>
        <div className="ch-tabs" role="tablist">
          {tabs.map(([value, label]) => (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={tab === value}
              className={tab === value ? 'active' : ''}
              onClick={() => store.setDrawerTab(value)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="ch-drawer-body">
        {tab === 'overview' ? (
          skill && place !== undefined ? (
            <SkillOverview
              item={item}
              place={place}
              places={places}
              showCatalog={place.agent === 'dsh'}
              onCopy={copy}
              {...(agentForOwner === undefined ? {} : { ownerName: agentForOwner.name })}
            />
          ) : (
            <>
              <Section title="状态">
                <dl className="ch-kv">
                  <Kv term="运行状态"><StatusBadge item={item} /></Kv>
                  <Kv term="标识"><span className="ch-mono">{item.key}</span></Kv>
                  <Kv term="连接方式"><span className="ch-mono">{item.target || '—'}</span></Kv>
                  <Kv term="工具数量">{item.toolCountKnown ? `${totalTools} 个` : '未探测'}</Kv>
                  <Kv term="最近更新">{updatedText(item)}</Kv>
                  <Kv term="来源">
                    {item.sourceLabel || item.source || '—'}
                    {agentForOwner !== undefined && agentForOwner.name !== item.sourceLabel ? ` · ${agentForOwner.name}` : ''}
                  </Kv>
                </dl>
              </Section>
              <Section title="说明">
                <p className="ch-prose">
                  {item.description.length > 0 ? item.description : '暂无描述'}
                </p>
              </Section>
              <StatusNotes
                item={item}
                installed={installed}
                {...(agentForOwner === undefined ? {} : { ownerName: agentForOwner.name })}
              />
            </>
          )
        ) : null}

        {tab === 'config' ? (
          skill ? (
            contentError !== null ? (
              <div className="ch-errorbar"><Icon name="alert" />{contentError}</div>
            ) : content === null ? (
              <div className="ch-loading" style={{ padding: '48px 0' }}>
                <div className="ch-spinner" />
                正在读取定义…
              </div>
            ) : (
              <SkillDoc
                markdown={content.markdown}
                truncated={content.truncated}
                onCopy={copy}
                {...(content.path === undefined ? {} : { path: content.path })}
              />
            )
          ) : item.managed.canEdit ? (
            <>
              <Section title="服务器配置">
                <McpEditor name={item.name} store={store} />
              </Section>
              <Section title="写入位置">
                <p style={{ fontSize: 12.5, color: 'var(--ch-muted)', margin: 0 }}>
                  {state.snapshot?.profilePatchPath ?? 'cordis.patch.yml'} → <span className="ch-mono">insert</span> 补丁行，保存后由 profile 热重载接管。
                </p>
              </Section>
            </>
          ) : (
            <>
              <Section title="服务器配置">
                <pre className="ch-code">{JSON.stringify(item.config ?? {}, null, 2)}</pre>
                <div className="ch-code-bar">
                  <button
                    type="button"
                    className="ch-btn ch-sm"
                    onClick={() => copy(JSON.stringify(item.config ?? {}, null, 2))}
                  >
                    <Icon name="copy" />
                    复制（凭据用占位符）
                  </button>
                </div>
              </Section>
              <Section title="写入位置">
                <p style={{ fontSize: 12.5, color: 'var(--ch-muted)', margin: 0 }}>
                  {state.snapshot?.profilePatchPath ?? 'cordis.patch.yml'} → <span className="ch-mono">insert</span> 补丁行，保存后由 profile 热重载接管。
                </p>
                <p className="ch-faint" style={{ fontSize: 11.5, marginTop: 8 }}>
                  来源只读：{item.managed.readOnlyReason ?? DSH_ONLY_HINT}。
                </p>
              </Section>
            </>
          )
        ) : null}

        {tab === 'scope' ? (
          <Section title="安装位置">
            <p className="ch-scope-lead">
              同名能力在每个 Agent 里各自生效。安装只写入 DeepSeek Harness。用户安装的 Skill 可以从对应 Agent 卸载，DSH Bundled 和各 Agent 自带的内置技能除外；其它 Agent 的 MCP 配置只读。
            </p>
            {matrix}
          </Section>
        ) : null}

        {tab === 'tools' ? (
          <>
            <Section title="已注册工具">
              {item.tools.length > 0 ? item.tools.map(tool => (
                <div className="ch-tool-row" key={tool.name}>
                  <code>{tool.name}</code>
                  <span>{tool.description}</span>
                </div>
              )) : (
                <p className="ch-muted" style={{ fontSize: 12.5 }}>
                  {item.toolCountKnown ? '连接成功但暂未发现工具。' : '未探测（只读来源不启动进程）。'}
                </p>
              )}
            </Section>
            <Section title="工具命名">
              <pre className="ch-code">{`mcp__${targetId(item)}__<tool>`}</pre>
            </Section>
          </>
        ) : null}
      </div>
      <div className="ch-drawer-foot">
        <button
          type="button"
          className="ch-btn ch-ghost"
          disabled
          title={DSH_ONLY_HINT}
          aria-label={`安装到其它 Agent（${DSH_ONLY_HINT}）`}
        >
          <Icon name="bridge" />
          安装到其它 Agent
        </button>
        <button
          type="button"
          className="ch-btn"
          disabled={!item.managed.canRestart || pending}
          title={item.kind === 'skill' ? '重新扫描 Skill 目录' : item.managed.canRestart ? '重启连接' : DSH_ONLY_HINT}
          onClick={() => { void store.restart(item) }}
        >
          <Icon name="refresh" />
          重启
        </button>
        <button
          type="button"
          className="ch-btn ch-danger"
          disabled={!canUninstall(item) || pending}
          title={canUninstall(item) ? '卸载' : uninstallBlockedReason(item)}
          onClick={() => store.openUninstall(item.key)}
        >
          <Icon name="trash" />
          卸载
        </button>
      </div>
    </aside>
  )
}
