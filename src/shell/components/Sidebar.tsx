/**
 * The 236px in-page sidebar: brand, three views, agent sub-navigation, tools
 * and the connection footer. Every count is recomputed from the live snapshot.
 */
import { useEffect, type CSSProperties, ReactNode } from 'react'
import { installedExternally } from '../../shared/filter.js'
import type { AgentId } from '../../shared/types.js'
import { Icon } from '../icons.js'
import type { HubState, HubStore } from '../store.js'
import { inDsh } from '../view.js'
/** Package version shown by the chip; kept in step with package.json. */
const VERSION = 'capability-hub v0.1.1'

/**
 * One sidebar.
 * @param props - live state and actions.
 * @returns the panel.
 */
export function Sidebar({ state, store }: { state: HubState; store: HubStore }): ReactNode {
  const snapshot = state.snapshot
  const items = snapshot?.items ?? []
  const agents = snapshot?.agents ?? []
  const dshCount = items.filter(inDsh).length
  // One row in「其它 Agent / 全部」, not one tally per Agent. The same capability
  // installed on Cursor and Claude counts once, matching the deduped list.
  const externalCount = items.filter(installedExternally).length
  const bridgeCount = snapshot?.bridgeMissingCount ?? 0
  const trashCount = snapshot?.trash.length ?? 0
  // Only agents whose config or skill path exists on this machine. The scanner
  // still knows the full catalog; uninstalled rows stay out of the subnav.
  const installed = agents.filter(agent => agent.id !== 'dsh' && agent.available)
  const installedIds = installed.map(agent => agent.id).join('\0')

  const liveLabel = state.connection === 'live'
    ? '本地管理 API 已连接'
    : state.connection === 'connecting'
      ? '正在连接本地管理 API'
      : '本地管理 API 已断开'

  const openAgent = (id: AgentId | 'all'): void => {
    if (state.filter.scope !== 'other') store.setScope('other')
    store.setAgent(id)
  }

  useEffect(() => {
    if (snapshot === null || state.filter.scope !== 'other' || state.filter.agent === 'all') return
    if (installedIds.split('\0').includes(state.filter.agent)) return
    store.setAgent('all')
  }, [installedIds, snapshot, state.filter.agent, state.filter.scope, store])

  return (
    <aside className="ch-sidebar" aria-label="能力视图">
      <div className="ch-brand">
        <div className="ch-mark"><Icon name="hub" size={18} /></div>
        <div>
          <b>Capability Hub</b>
          <small>MCP · Skill 统一管理</small>
        </div>
      </div>
      <div className="ch-nav-label">能力视图</div>
      <nav className="ch-nav" aria-label="能力视图">
        <button
          type="button"
          className={state.filter.scope === 'dsh' ? 'ch-nav-item active' : 'ch-nav-item'}
          onClick={() => store.setScope('dsh')}
        >
          <Icon name="terminal" />
          DSH 能力
          <span className="ch-count">{dshCount}</span>
          <span className="ch-caret-slot" aria-hidden="true" />
        </button>
        <button
          type="button"
          className={state.filter.scope === 'other' ? 'ch-nav-item active open' : 'ch-nav-item'}
          aria-expanded={state.filter.scope === 'other'}
          onClick={() => store.setScope('other')}
        >
          <Icon name="grid" />
          其它 Agent
          <span className="ch-count" title="本机其它 Agent 上的能力条数，同名只计一次">{externalCount}</span>
          <Icon name="down" className="ch-caret" />
        </button>
        {state.filter.scope === 'other' ? (
          <div className="ch-subnav" aria-label="Agent 过滤">
            <button
              type="button"
              className={state.filter.agent === 'all' ? 'active' : ''}
              onClick={() => openAgent('all')}
            >
              全部
            </button>
            {installed.map(agent => (
              <button
                key={agent.id}
                type="button"
                className={state.filter.agent === agent.id ? 'active' : ''}
                title={agent.root}
                onClick={() => openAgent(agent.id)}
              >
                <i className="ch-dot" style={{ '--ch-agent': agent.color } as CSSProperties} />
                {agent.name}
              </button>
            ))}
            {installed.length === 0 ? (
              <p className="ch-subnav-empty">本机未检测到已安装的 Agent</p>
            ) : null}
          </div>
        ) : null}
        <button
          type="button"
          className={state.filter.scope === 'bridge' ? 'ch-nav-item active' : 'ch-nav-item'}
          onClick={() => store.setScope('bridge')}
        >
          <Icon name="bridge" />
          待引入
          <span className="ch-count">{bridgeCount}</span>
          <span className="ch-caret-slot" aria-hidden="true" />
        </button>
      </nav>
      <div className="ch-nav-label">工具</div>
      <button type="button" className="ch-nav-item" onClick={() => store.openTrash()}>
        <Icon name="trash" />
        回收站
        <span className="ch-count">{trashCount}</span>
      </button>
      <button type="button" className="ch-nav-item" onClick={() => store.openActivity()}>
        <Icon name="clock" />
        操作记录
      </button>
      <div className="ch-side-foot">
        <div className="ch-plugin-chip">
          <Icon name="bolt" />
          <div>
            <b>{VERSION}</b>
            <br />
            web profile · 仅本机可见
          </div>
        </div>
        <div className={state.connection === 'live' ? 'ch-live' : 'ch-live off'} title={state.error ?? undefined}>
          <i />
          {liveLabel}
        </div>
        {state.snapshot?.profilePatchPath !== undefined ? (
          <div className="ch-plugin-chip ch-path-chip">
            <Icon name="clip" />
            <div className="ch-path-chip-text">{state.snapshot.profilePatchPath}</div>
            <div className="ch-path-tip" role="tooltip">{state.snapshot.profilePatchPath}</div>
          </div>
        ) : null}
      </div>
    </aside>
  )
}
