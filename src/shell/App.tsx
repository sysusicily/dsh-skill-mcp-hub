/**
 * The centre page. It owns the store's lifetime, measures the container for the
 * three prototype breakpoints, and composes the sidebar, header, stats, cards
 * and the portalled overlays.
 */
import {
  useEffect, useRef, useState, useSyncExternalStore,
  type ChangeEvent, type ReactNode,
} from 'react'
import type { CapabilityItem } from '../shared/types.js'
import { Icon } from './icons.js'
import type { HubApi } from './api.js'
import { HubStore, selectStats, selectVisible } from './store.js'
import { ensureStyles } from './styles.js'
import { CapabilityList } from './components/CapabilityList.js'
import { Drawer } from './components/Drawer.js'
import { DialogHost, Scrim, Toasts } from './components/Dialogs.js'
import { Portal, type ChSize } from './components/Portal.js'
import { Sidebar } from './components/Sidebar.js'
import { Toolbar } from './components/Toolbar.js'

/** Floor for the detail drawer. Wider panes raise this so the panel meets the main column. */
const DRAWER_MIN_PX = 468
/** Space left between the main column's right edge and the drawer. */
const DRAWER_GAP_PX = 24

/**
 * Drawer width that absorbs the empty band to the right of the main column.
 * Below the floor the drawer stays put and overlays the column, as on a normal window.
 * @param contentRight - main column's right edge, in viewport pixels.
 * @param viewportWidth - layout viewport width.
 * @returns the drawer width in pixels.
 */
export function fittedDrawerWidth(contentRight: number, viewportWidth: number): number {
  if (contentRight <= 0 || viewportWidth <= 0) return DRAWER_MIN_PX
  return Math.max(DRAWER_MIN_PX, Math.round(viewportWidth - contentRight - DRAWER_GAP_PX))
}

/** mac key hint for the search box. */
function keyHint(): string {
  if (typeof navigator === 'undefined') return '⌘ K'
  return /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'Ctrl K'
}

/** Download the visible items with secrets already masked by the Host. */
function exportVisible(items: CapabilityItem[], view: string, agent: string): void {
  const data = {
    generatedAt: new Date().toISOString(),
    view,
    agent,
    secretFieldsMasked: true,
    items: items.map(item => ({ ...item, agent: item.owner, secretFieldsMasked: true })),
  }
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'capability-hub-export.json'
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}

/** Header copy per view. */
function pageCopy(state: ReturnType<HubStore['getState']>): {
  eyebrow: string
  title: string
  description: string
  crumb: string
} {
  if (state.filter.scope === 'dsh') {
    return {
      eyebrow: '当前 profile',
      title: 'DSH 能力',
      description: '先看会写入模型目录的技能，再按内置、这个 Agent 自己的技能、全局技能分组。进不了目录的会标出原因。',
      crumb: 'DSH 能力',
    }
  }
  if (state.filter.scope === 'other') {
    const selected = state.snapshot?.agents.find(agent => agent.id === state.filter.agent)
    const title = selected?.name ?? '其它 Agent'
    return {
      eyebrow: '本机配置',
      title,
      description: '查看各 Agent 的本机 MCP 配置与 Skill 目录。用户安装的 Skill 可以卸载，DSH Bundled 和各 Agent 自带的内置技能除外。MCP 仍只读，也可把缺失的能力引入 DSH。',
      crumb: `其它 Agent / ${selected?.name ?? '全部'}`,
    }
  }
  return {
    eyebrow: '差异视图',
    title: '待引入',
    description: '本机其它 Agent 已有、DSH 还没有的能力。确认后只搬运配置结构，凭据用占位符。',
    crumb: '待引入',
  }
}

/**
 * Mount the page against one API.
 * @param props - the Host Remote face.
 * @returns the page.
 */
export function CapabilityHubPage({ api }: { api: HubApi }): ReactNode {
  const [store] = useState(() => new HubStore(api))
  const state = useSyncExternalStore(store.subscribe, store.getState, store.getState)
  const root = useRef<HTMLDivElement | null>(null)
  const [size, setSize] = useState<ChSize>('wide')
  const [drawerWidth, setDrawerWidth] = useState(DRAWER_MIN_PX)
  const [hint] = useState(keyHint)

  useEffect(() => {
    ensureStyles()
    store.start()
    return () => store.dispose()
  }, [store])

  useEffect(() => {
    const node = root.current
    if (node === null) return
    const measure = (): void => {
      const width = node.getBoundingClientRect().width
      const next: ChSize = width <= 520 ? 'small' : width <= 860 ? 'narrow' : width <= 1180 ? 'medium' : 'wide'
      setSize(next)
      if (next === 'narrow' || next === 'small') {
        setDrawerWidth(DRAWER_MIN_PX)
        return
      }
      const main = node.querySelector('.ch-main')
      const contentRight = main instanceof HTMLElement ? main.getBoundingClientRect().right : 0
      setDrawerWidth(fittedDrawerWidth(contentRight, window.innerWidth))
    }
    measure()
    window.addEventListener('resize', measure)
    if (typeof ResizeObserver === 'undefined') {
      return () => window.removeEventListener('resize', measure)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent): void => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        store.focusSearch()
        return
      }
      if (event.key === 'Escape') store.escape()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [store])

  const snapshot = state.snapshot
  const visible = selectVisible(state)
  const stats = selectStats(state)
  const copy = pageCopy(state)
  const missing = snapshot?.bridgeMissingCount ?? 0
  const warnings = snapshot?.warnings ?? []

  return (
    <div className="dsh-skill-mcp-hub" ref={root} data-ch-size={size}>
      <div className="ch-app">
        <Sidebar state={state} store={store} />
        <main className="ch-main">
          <div className="ch-topbar">
            <div className="ch-crumb">
              <span>设置</span>
              <Icon name="down" size={12} />
              <b>{copy.crumb}</b>
            </div>
            <div className="ch-top-actions">
              <label className="ch-searchbox">
                <Icon name="search" />
                <input
                  data-ch-search
                  value={state.queryDraft}
                  placeholder="搜索能力、工具、来源…"
                  aria-label="搜索"
                  onChange={(event: ChangeEvent<HTMLInputElement>) => store.setQuery(event.target.value)}
                />
                <kbd>{hint}</kbd>
              </label>
            </div>
          </div>

          <div className="ch-page-head">
            <div>
              <p className="ch-eyebrow">{copy.eyebrow}</p>
              <h1>{copy.title}</h1>
              <p className="ch-lede">{copy.description}</p>
            </div>
            <div className="ch-head-actions">
              <button
                type="button"
                className="ch-btn"
                disabled={snapshot === null}
                onClick={() => {
                  if (snapshot === null) return
                  exportVisible(visible, state.filter.scope, state.filter.agent)
                  store.toast(`已导出 ${visible.length} 项配置（凭据已掩码）`)
                }}
              >
                <Icon name="export" />
                导出 JSON
              </button>
              <button type="button" className="ch-btn ch-primary" onClick={() => store.openInstall()}>
                <Icon name="plus" />
                安装能力
              </button>
            </div>
          </div>

          {state.connection === 'offline' ? (
            <div className="ch-errorbar">
              <Icon name="alert" />
              <span>本地管理 API 已断开{state.error !== null ? `：${state.error}` : ''}。仍在显示最后一次快照。</span>
              <button type="button" className="ch-btn ch-sm" onClick={() => store.reconnect()}>重新连接</button>
            </div>
          ) : null}

          {warnings.length > 0 ? (
            <div className="ch-errorbar" style={{ background: 'var(--ch-amber-soft)', borderColor: '#ecd9b2', color: '#765015' }}>
              <Icon name="alert" />
              <span>{warnings.slice(0, 3).join(' · ')}{warnings.length > 3 ? ` · 还有 ${warnings.length - 3} 条` : ''}</span>
            </div>
          ) : null}

          {snapshot === null ? (
            <div className="ch-loading">
              <div className="ch-spinner" />
              正在读取 DSH 能力…
            </div>
          ) : (
            <>
              {state.filter.scope === 'dsh' && missing > 0 ? (
                <div className="ch-notice">
                  <Icon name="spark" />
                  <div>本机其它 Agent 有 <b>{missing} 项</b>能力尚未装到 DSH。</div>
                  <button type="button" className="ch-btn ch-sm" onClick={() => store.setScope('bridge')}>
                    查看待引入
                    <Icon name="down" />
                  </button>
                </div>
              ) : null}

              <div className="ch-stats">
                {stats.map(card => (
                  <div className="ch-stat" key={card.label}>
                    <div className="ch-label">{card.label}</div>
                    <div className="ch-num">{card.value}</div>
                    <div className={card.tone.length > 0 ? `ch-sub ch-${card.tone}` : 'ch-sub'}>{card.sub}</div>
                  </div>
                ))}
              </div>

              <Toolbar state={state} store={store} visible={visible} />
              <CapabilityList state={state} store={store} visible={visible} agents={snapshot.agents} />
            </>
          )}
        </main>
      </div>

      <Portal size={size}>
        <Scrim state={state} store={store} />
        <Drawer state={state} store={store} width={drawerWidth} />
        <DialogHost state={state} store={store} />
        <Toasts state={state} store={store} />
      </Portal>
    </div>
  )
}
