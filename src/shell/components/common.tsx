/**
 * Small presentational pieces shared by the page, cards and drawer.
 */
import type { CSSProperties, MouseEvent, ReactNode } from 'react'
import type { AgentView, CapabilityItem } from '../../shared/types.js'
import { skillCatalogNote } from '../../shared/filter.js'
import { Icon } from '../icons.js'
import { canRemoveFrom, colorFor, initialOf, READ_ONLY_HINT, statusLabel, statusTone, uninstallBlockedReason } from '../view.js'
import type { HubStore } from '../store.js'

/** The deterministic square/tile avatar. */
export function Avatar({ name, skill }: { name: string; skill: boolean }): ReactNode {
  return (
    <div
      className={skill ? 'ch-avatar ch-skill' : 'ch-avatar'}
      style={{ '--ch-av': colorFor(name) } as CSSProperties}
      aria-hidden="true"
    >
      {initialOf(name)}
    </div>
  )
}

/**
 * Badge and one-line reason for a skill the model catalog omits, or for a
 * disable that did not actually remove it from `<available_skills>`.
 */
export function CatalogMark({ item }: { item: CapabilityItem }): ReactNode {
  const note = skillCatalogNote(item)
  if (note?.label === undefined || note.detail === undefined) return null
  return (
    <p className="ch-catalog-note">
      <span className={note.listed ? 'ch-badge ch-info' : 'ch-badge ch-warn'}>{note.label}</span>
      <span>{note.detail}</span>
    </p>
  )
}

/** Status chip with the prototype's dot. */
export function StatusBadge({ item }: { item: CapabilityItem }): ReactNode {
  const tone = statusTone(item)
  return (
    <span className={tone.length > 0 ? `ch-badge ch-${tone}` : 'ch-badge'}>
      <b />
      {statusLabel(item)}
    </span>
  )
}

/** How many third-party chips stay visible before the rest collapse to a count. */
const VISIBLE_SCOPE_CHIPS = 4

/**
 * Where this capability is installed.
 * Uninstalled third-party agents are omitted. A missing DSH install stays as
 * one `+ DSH` chip. An installed skill chip uninstalls that agent's copy;
 * MCP chips stay read-only.
 */
export function ScopeChips({ item, agents, store, disabled, busy = false }: {
  item: CapabilityItem
  agents: AgentView[]
  store: HubStore
  disabled?: boolean
  /** An install into DSH is already in flight for this item. */
  busy?: boolean
}): ReactNode {
  const stop = (event: MouseEvent): void => {
    event.preventDefault()
    event.stopPropagation()
  }
  const dsh = agents.find(agent => agent.id === 'dsh')
  const dshInstalled = dsh !== undefined && item.installedScopes.includes('dsh')
  const dshLocked = item.kind === 'skill' && dshInstalled && !item.managed.canRemove
  const dshWritable = dsh !== undefined && dsh.writable && !(disabled ?? false) && !busy && !dshLocked
  const others = agents.filter(agent => agent.id !== 'dsh' && item.installedScopes.includes(agent.id))
  const overflow = others.length > VISIBLE_SCOPE_CHIPS ? others.slice(VISIBLE_SCOPE_CHIPS) : []
  const shown = overflow.length > 0 ? others.slice(0, VISIBLE_SCOPE_CHIPS) : others
  const dshLabel = dsh === undefined
    ? ''
    : dshLocked
      ? uninstallBlockedReason(item)
      : busy
        ? `正在把 ${item.name} 引入 ${dsh.name}`
        : dshInstalled
          ? `从 ${dsh.name} 卸载`
          : `安装到 ${dsh.name}`

  return (
    <div className="ch-scopeline" aria-label="安装范围">
      {dsh !== undefined ? (
        <button
          type="button"
          className={dshInstalled ? 'ch-chip on' : 'ch-chip add'}
          disabled={!dshWritable}
          title={dshLabel}
          aria-label={dshLabel}
          onClick={(event) => {
            stop(event)
            if (!dshWritable) return
            if (dshInstalled) store.openUninstall(item.key)
            else void store.installKey(item.key)
          }}
        >
          {dshInstalled ? dsh.short : `+ ${dsh.short}`}
        </button>
      ) : null}
      {shown.map((agent) => {
        const skillCopy = item.kind === 'skill' && canRemoveFrom(item, agent.id)
        const label = skillCopy
          ? `从 ${agent.name} 卸载`
          : item.kind === 'skill'
            ? uninstallBlockedReason(item, agent.id)
            : `${agent.name}已安装。${READ_ONLY_HINT}`
        return (
          <button
            key={agent.id}
            type="button"
            className="ch-chip ext"
            style={{ '--ch-agent': agent.color, color: agent.color, borderColor: agent.color } as CSSProperties}
            disabled={!skillCopy || (disabled ?? false)}
            title={label}
            aria-label={label}
            onClick={(event) => {
              stop(event)
              if (!skillCopy || (disabled ?? false)) return
              store.openUninstall(item.key, agent.id)
            }}
          >
            {agent.short}
          </button>
        )
      })}
      {overflow.length > 0 ? (
        <span className="ch-chip more" title={overflow.map(agent => agent.name).join('、')}>
          +{overflow.length}
        </span>
      ) : null}
    </div>
  )
}

/** One titled block inside the drawer. */
export function Section({ title, children }: { title: string; children: ReactNode }): ReactNode {
  return (
    <div className="ch-section">
      <h4>{title}</h4>
      {children}
    </div>
  )
}

/** Copy-to-clipboard button used by the drawer. */
export function CopyButton({ text, label = '复制' }: { text: string; label?: string }): ReactNode {
  return (
    <button
      type="button"
      className="ch-btn ch-sm"
      onClick={() => {
        void navigator.clipboard?.writeText(text).catch(() => {})
      }}
    >
      <Icon name="copy" />
      {label}
    </button>
  )
}
