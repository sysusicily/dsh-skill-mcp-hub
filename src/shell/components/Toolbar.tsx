/**
 * Type/bridge segments, status and sort selects, result count and the
 * list/grid toggle.
 */
import type { ChangeEvent, ReactNode } from 'react'
import type { CapabilityItem } from '../../shared/types.js'
import { partitionReach, partitionSkillOrigin, statusOptions, type ViewFilter } from '../../shared/filter.js'
import { Icon } from '../icons.js'
import type { HubState, HubStore } from '../store.js'
import { inDsh } from '../view.js'

/** Count line. A skill list names each origin group that is actually present. */
function resultLabel(filter: ViewFilter, visible: CapabilityItem[]): string {
  if (filter.type === 'skill') {
    const parts = partitionSkillOrigin(visible, filter)
    const bits = [
      parts.builtin.length > 0 ? `内置 ${parts.builtin.length}` : '',
      parts.agent.length > 0 ? `本 Agent ${parts.agent.length}` : '',
      parts.global.length > 0 ? `全局 ${parts.global.length}` : '',
    ].filter(bit => bit.length > 0)
    if (bits.length > 1) return bits.join(' · ')
  }
  if (filter.scope !== 'dsh') return `${visible.length} 项`
  const parts = partitionReach(visible)
  if (parts.global.length === 0) return `${visible.length} 项`
  return `本 Agent ${parts.agent.length} · 全局 ${parts.global.length}`
}

/**
 * The toolbar above the list.
 * @param props - current filter, visible result and actions.
 * @returns the toolbar.
 */
export function Toolbar({ state, store, visible }: {
  state: HubState
  store: HubStore
  visible: CapabilityItem[]
}): ReactNode {
  const filter = state.filter
  const options = statusOptions(filter.type)
  const statusChoices = filter.scope === 'dsh'
    ? options
    : [
      ...options,
      ...(options.some(option => option.value === 'configured')
        ? []
        : [{ value: 'configured' as const, label: '已配置' }]),
    ]
  const missing = visible.filter(item => !inDsh(item))
  const changeStatus = (event: ChangeEvent<HTMLSelectElement>): void => {
    store.setStatus(event.target.value as HubState['filter']['status'])
  }
  const changeSort = (event: ChangeEvent<HTMLSelectElement>): void => {
    store.setSort(event.target.value as HubState['filter']['sort'])
  }

  return (
    <div className="ch-toolbar">
      <div className="ch-seg" role="group" aria-label="能力类型">
        <button
          type="button"
          className={filter.type === 'skill' ? 'active' : ''}
          onClick={() => store.setType('skill')}
        >
          <Icon name="spark" />
          Skill
        </button>
        <button
          type="button"
          className={filter.type === 'mcp' ? 'active' : ''}
          onClick={() => store.setType('mcp')}
        >
          <Icon name="terminal" />
          MCP
        </button>
      </div>
      {filter.scope === 'bridge' ? (
        <>
          <div className="ch-seg" role="group" aria-label="差异过滤">
            {([
              ['missing', '其它 Agent 有'],
              ['both', '两边都有'],
              ['dshonly', '仅 DSH 有'],
            ] as const).map(([value, label]) => (
              <button
                key={value}
                type="button"
                className={filter.bridge === value ? 'active' : ''}
                onClick={() => store.setBridge(value)}
              >
                {label}
              </button>
            ))}
          </div>
          {filter.bridge === 'missing' && missing.length > 0 ? (
            <button
              type="button"
              className="ch-btn ch-sm ch-primary"
              disabled={missing.some(item => state.pending.has(item.key))}
              onClick={() => { void store.installAll(missing.map(item => item.key)) }}
            >
              <Icon name="bridge" />
              {missing.some(item => state.pending.has(item.key)) ? '引入中…' : '一键引入全部'}
            </button>
          ) : null}
        </>
      ) : (
        <select className="ch-select" value={filter.status} onChange={changeStatus} aria-label="状态筛选">
          {statusChoices.map(option => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      )}
      <select className="ch-select" value={filter.sort} onChange={changeSort} aria-label="排序">
        <option value="default">默认排序</option>
        <option value="name">按名称</option>
        <option value="status">按状态</option>
      </select>
      <div className="ch-result-count">{resultLabel(filter, visible)}</div>
      <div className="ch-viewtoggle" role="group" aria-label="视图">
        <button
          type="button"
          className={state.listView === 'list' ? 'active' : ''}
          aria-label="列表视图"
          aria-pressed={state.listView === 'list'}
          onClick={() => store.setListView('list')}
        >
          <Icon name="list" />
        </button>
        <button
          type="button"
          className={state.listView === 'grid' ? 'active' : ''}
          aria-label="卡片视图"
          aria-pressed={state.listView === 'grid'}
          onClick={() => store.setListView('grid')}
        >
          <Icon name="card" />
        </button>
      </div>
    </div>
  )
}
