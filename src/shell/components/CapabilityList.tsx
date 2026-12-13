/**
 * The capability list. On the DSH page the agent's own skills and MCP servers
 * stay in front; capabilities every agent inherits sit in a disclosure and
 * open as compact rows. Other views keep a single flat list.
 */
import { useState, type ReactNode } from 'react'
import type { AgentView, CapabilityItem, CapabilityKind } from '../../shared/types.js'
import { partitionReach, partitionSkillOrigin, skillCatalogNote, type ViewFilter } from '../../shared/filter.js'
import { needsAttention } from '../../shared/status.js'
import { Icon } from '../icons.js'
import type { HubState, HubStore } from '../store.js'
import { CapabilityCard } from './CapabilityCard.js'

interface BandCopy {
  agentTitle: string
  agentHint: string
  globalTitle: string
  globalHint: string
  emptyTitle: string
  emptyHint: string
  filteredTitle: string
}

/** How many cards a collapsed category keeps visible. */
const PREVIEW_COUNT = 3

/** Per-category expand state. Each id opens and closes on its own. */
function useOpenBands(): { open: (id: string) => boolean; toggle: (id: string) => void } {
  const [openIds, setOpenIds] = useState<ReadonlySet<string>>(() => new Set())
  return {
    open: (id) => openIds.has(id),
    toggle: (id) => {
      setOpenIds((current) => {
        const next = new Set(current)
        if (next.has(id)) next.delete(id)
        else next.add(id)
        return next
      })
    },
  }
}

const BAND_COPY: Record<CapabilityKind, BandCopy> = {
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
}

/**
 * One list for the open view.
 * @param props - live state, the filtered items and the agents used by scope chips.
 * @returns the list, or the empty state when nothing matches.
 */
export function CapabilityList({ state, store, visible, agents }: {
  state: HubState
  store: HubStore
  visible: CapabilityItem[]
  agents: AgentView[]
}): ReactNode {
  const bands = useOpenBands()
  const bridge = state.filter.scope === 'bridge'
  if (visible.length === 0) {
    return (
      <div className="ch-empty">
        <div className="ch-em-ico"><Icon name="search" /></div>
        <h3>没有匹配的能力</h3>
        <p>换个关键词，或清空筛选条件再试。</p>
        <button type="button" className="ch-btn ch-sm" onClick={() => store.clearFilters()}>
          清空筛选
        </button>
      </div>
    )
  }

  const grid = state.listView === 'grid'
  if (state.filter.scope !== 'dsh') {
    if (state.filter.type !== 'skill') {
      return <CardColumn items={visible} agents={agents} store={store} bridge={bridge} grid={grid} compact={false} pending={state.pending} filter={state.filter} />
    }
    return (
      <SkillOriginBands
        parts={partitionSkillOrigin(visible, state.filter)}
        store={store}
        agents={agents}
        bridge={bridge}
        grid={grid}
        pending={state.pending}
        filter={state.filter}
        bands={bands}
      />
    )
  }

  const parts = partitionReach(visible)
  if (state.filter.type === 'skill') {
    return (
      <SkillBands
        parts={partitionSkillOrigin(visible, state.filter)}
        state={state}
        store={store}
        agents={agents}
        bridge={bridge}
        grid={grid}
        bands={bands}
      />
    )
  }
  if (parts.global.length === 0) {
    return (
      <BandList bandId="mcp:agent" items={parts.agent} bands={bands}>
        {shown => <CardColumn items={shown} agents={agents} store={store} bridge={bridge} grid={grid} compact={false} pending={state.pending} filter={state.filter} />}
      </BandList>
    )
  }

  const copy = BAND_COPY[state.filter.type]
  const searching = state.filter.query.trim().length > 0
  const filtered = state.filter.status !== 'all' || searching
  const attention = parts.global.filter(item => needsAttention(item.status)).length

  return (
    <div className="ch-bands">
      <section className="ch-band" aria-label={copy.agentTitle}>
        <div className="ch-band-label">
          <h2>{copy.agentTitle}</h2>
          <p>{copy.agentHint}</p>
          <span className="ch-count">{parts.agent.length}</span>
        </div>
        {parts.agent.length === 0 ? (
          <div className="ch-band-empty">
            <h3>{filtered ? copy.filteredTitle : copy.emptyTitle}</h3>
            <p>{filtered ? '换个关键词，或清空筛选条件再试。' : copy.emptyHint}</p>
            {filtered ? (
              <button type="button" className="ch-btn ch-sm" onClick={() => store.clearFilters()}>
                清空筛选
              </button>
            ) : (
              <button type="button" className="ch-btn ch-sm ch-primary" onClick={() => store.openInstall()}>
                <Icon name="plus" />
                安装能力
              </button>
            )}
          </div>
        ) : (
          <BandList bandId="mcp:agent" items={parts.agent} bands={bands}>
            {shown => <CardColumn items={shown} agents={agents} store={store} bridge={bridge} grid={grid} compact={false} pending={state.pending} filter={state.filter} />}
          </BandList>
        )}
      </section>

      <section className="ch-band" aria-label={copy.globalTitle}>
        <div className="ch-band-label">
          <h2>{copy.globalTitle}</h2>
          <p>{copy.globalHint}</p>
          <span className="ch-band-side">
            {attention > 0 ? <span className="ch-badge ch-warn">{attention} 项需要处理</span> : null}
            <span className="ch-count">{parts.global.length}</span>
          </span>
        </div>
        <BandList bandId="mcp:global" items={parts.global} bands={bands}>
          {shown => <CardColumn items={shown} agents={agents} store={store} bridge={bridge} grid={false} compact pending={state.pending} filter={state.filter} />}
        </BandList>
      </section>
    </div>
  )
}

/** DSH skills: the model catalog, then built-in, this agent, and the shared library. */
function SkillBands({ parts, state, store, agents, bridge, grid, bands }: {
  parts: { builtin: CapabilityItem[]; agent: CapabilityItem[]; global: CapabilityItem[] }
  state: HubState
  store: HubStore
  agents: AgentView[]
  bridge: boolean
  grid: boolean
  bands: { open: (id: string) => boolean; toggle: (id: string) => void }
}): ReactNode {
  const copy = BAND_COPY.skill
  const searching = state.filter.query.trim().length > 0
  const filtered = state.filter.status !== 'all' || searching
  const listed = [...parts.builtin, ...parts.agent, ...parts.global].filter(item => skillCatalogNote(item)?.listed === true)
  const globalOmitted = parts.global.filter(item => skillCatalogNote(item)?.listed === false).length
  const attention = parts.global.filter(item => needsAttention(item.status)).length

  return (
    <div className="ch-bands">
      <section className="ch-band" aria-label="有效技能">
        <div className="ch-band-label">
          <h2>有效技能</h2>
          <p>写入会话上下文的 &lt;available_skills&gt;，含内置、本 Agent 与全局里模型可调用的技能</p>
          <span className="ch-count">{listed.length}</span>
        </div>
        {listed.length === 0 ? (
          <div className="ch-band-empty">
            <h3>{filtered ? '没有符合筛选的有效技能' : '没有会进入模型目录的技能'}</h3>
            <p>已停用或关闭了模型调用的技能留在下面，并标了原因。</p>
          </div>
        ) : (
          <BandList bandId="skill:catalog" items={listed} bands={bands}>
            {shown => <CardColumn items={shown} agents={agents} store={store} bridge={bridge} grid={false} compact pending={state.pending} filter={state.filter} />}
          </BandList>
        )}
      </section>

      {parts.builtin.length === 0 ? null : (
        <section className="ch-band" aria-label="内置 Skill">
          <div className="ch-band-label">
            <h2>内置 Skill</h2>
            <p>随产品发布，不能在这里卸载</p>
            <span className="ch-count">{parts.builtin.length}</span>
          </div>
          <BandList bandId="skill:builtin" items={parts.builtin} bands={bands}>
            {shown => <CardColumn items={shown} agents={agents} store={store} bridge={bridge} grid={grid} compact={false} pending={state.pending} filter={state.filter} />}
          </BandList>
        </section>
      )}

      <section className="ch-band" aria-label={copy.agentTitle}>
        <div className="ch-band-label">
          <h2>{copy.agentTitle}</h2>
          <p>{copy.agentHint}</p>
          <span className="ch-count">{parts.agent.length}</span>
        </div>
        {parts.agent.length === 0 ? (
          <div className="ch-band-empty">
            <h3>{filtered ? copy.filteredTitle : copy.emptyTitle}</h3>
            <p>{filtered ? '换个关键词，或清空筛选条件再试。' : copy.emptyHint}</p>
            {filtered ? (
              <button type="button" className="ch-btn ch-sm" onClick={() => store.clearFilters()}>
                清空筛选
              </button>
            ) : (
              <button type="button" className="ch-btn ch-sm ch-primary" onClick={() => store.openInstall()}>
                <Icon name="plus" />
                安装能力
              </button>
            )}
          </div>
        ) : (
          <BandList bandId="skill:agent" items={parts.agent} bands={bands}>
            {shown => <CardColumn items={shown} agents={agents} store={store} bridge={bridge} grid={grid} compact={false} pending={state.pending} filter={state.filter} />}
          </BandList>
        )}
      </section>

      {parts.global.length === 0 ? null : (
        <section className="ch-band" aria-label={copy.globalTitle}>
          <div className="ch-band-label">
            <h2>{copy.globalTitle}</h2>
            <p>{copy.globalHint}</p>
            <span className="ch-band-side">
              {globalOmitted > 0 ? <span className="ch-badge ch-warn">{globalOmitted} 个不在模型目录</span> : null}
              {attention > 0 ? <span className="ch-badge ch-warn">{attention} 项需要处理</span> : null}
              <span className="ch-count">{parts.global.length}</span>
            </span>
          </div>
          <BandList bandId="skill:global" items={parts.global} bands={bands}>
            {shown => <CardColumn items={shown} agents={agents} store={store} bridge={bridge} grid={false} compact pending={state.pending} filter={state.filter} />}
          </BandList>
        </section>
      )}
    </div>
  )
}

/** Other agents: built-in, that agent's own skills, then the shared library. */
function SkillOriginBands({ parts, store, agents, bridge, grid, pending, filter, bands }: {
  parts: { builtin: CapabilityItem[]; agent: CapabilityItem[]; global: CapabilityItem[] }
  store: HubStore
  agents: AgentView[]
  bridge: boolean
  grid: boolean
  pending: ReadonlySet<string>
  filter: ViewFilter
  bands: { open: (id: string) => boolean; toggle: (id: string) => void }
}): ReactNode {
  const copy = BAND_COPY.skill
  const groups: Array<{ id: string; title: string; hint: string; items: CapabilityItem[] }> = [
    { id: 'skill:builtin', title: '内置 Skill', hint: '随产品发布，不能在这里卸载', items: parts.builtin },
    { id: 'skill:agent', title: copy.agentTitle, hint: copy.agentHint, items: parts.agent },
    { id: 'skill:global', title: copy.globalTitle, hint: copy.globalHint, items: parts.global },
  ]
  return (
    <div className="ch-bands">
      {groups.filter(group => group.items.length > 0).map(group => (
        <section className="ch-band" aria-label={group.title} key={group.id}>
          <div className="ch-band-label">
            <h2>{group.title}</h2>
            <p>{group.hint}</p>
            <span className="ch-count">{group.items.length}</span>
          </div>
          <BandList bandId={group.id} items={group.items} bands={bands}>
            {shown => (
              <CardColumn
                items={shown}
                agents={agents}
                store={store}
                bridge={bridge}
                grid={grid}
                compact={false}
                pending={pending}
                filter={filter}
              />
            )}
          </BandList>
        </section>
      ))}
    </div>
  )
}

/** First three cards, with a control that opens or closes only this category. */
function BandList({ bandId, items, bands, children }: {
  bandId: string
  items: CapabilityItem[]
  bands: { open: (id: string) => boolean; toggle: (id: string) => void }
  children: (shown: CapabilityItem[]) => ReactNode
}): ReactNode {
  const expanded = bands.open(bandId)
  const shown = expanded ? items : items.slice(0, PREVIEW_COUNT)
  const hidden = items.length - shown.length
  if (items.length <= PREVIEW_COUNT) return children(shown)
  const toggle = (): void => bands.toggle(bandId)
  return (
    <>
      {expanded ? <BandToggle expanded label="收起" onClick={toggle} /> : null}
      {children(shown)}
      <BandToggle expanded={expanded} label={expanded ? '收起' : `更多 · 还有 ${hidden} 个`} onClick={toggle} />
    </>
  )
}

/** Opens or closes one category. The expanded list repeats it above the cards. */
function BandToggle({ expanded, label, onClick }: {
  expanded: boolean
  label: string
  onClick: () => void
}): ReactNode {
  return (
    <button type="button" className="ch-more" aria-expanded={expanded} onClick={onClick}>
      {label}
      <Icon name="down" className="ch-more-caret" />
    </button>
  )
}

/** The card stack, full cards or the compact global index. */
function CardColumn({ items, agents, store, bridge, grid, compact, pending, filter }: {
  items: CapabilityItem[]
  agents: AgentView[]
  store: HubStore
  bridge: boolean
  grid: boolean
  compact: boolean
  pending: ReadonlySet<string>
  filter: ViewFilter
}): ReactNode {
  const className = compact ? 'ch-cards ch-dense' : grid ? 'ch-cards ch-grid' : 'ch-cards'
  return (
    <div className={className}>
      {items.map(item => (
        <CapabilityCard
          key={`${item.key}:${item.owner}`}
          item={item}
          agents={agents}
          store={store}
          bridgeMissing={bridge}
          compact={compact}
          pending={pending.has(item.key)}
          filter={filter}
        />
      ))}
    </div>
  )
}
