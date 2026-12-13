/**
 * Presentation helpers shared by the cards, the sidebar and the drawer. None of
 * them invents data: an unknown tool count, update time or diagnostic is shown
 * as unknown rather than as a plausible-looking mock.
 */
import type { ViewFilter } from '../shared/filter.js'
import type { AgentId, AgentView, CapabilityItem, HubSnapshot, SkillPlace } from '../shared/types.js'
import { STATUS_LABEL, STATUS_TONE } from '../shared/status.js'

/** Deterministic avatar colour from a display name, matching the prototype hash. */
export function colorFor(name: string): string {
  const colors = ['#3c6f8f', '#8a6a3d', '#5b6f9c', '#8a5377', '#467a63', '#a05a4e', '#6b6a92']
  let hash = 0
  for (let index = 0; index < name.length; index += 1) {
    hash = (hash * 31 + name.charCodeAt(index)) >>> 0
  }
  return colors[hash % colors.length] ?? colors[0]!
}

/** First character shown by the avatar tile. */
export function initialOf(name: string): string {
  return (name.trim().charAt(0) || '?').toUpperCase()
}

/** Lookup map for the snapshot's agents. */
export function agentsById(snapshot: HubSnapshot | null): Map<AgentId, AgentView> {
  return new Map((snapshot?.agents ?? []).map(agent => [agent.id, agent]))
}

/** Short label for an agent chip. */
export function shortOf(agent: AgentView | undefined, id: AgentId): string {
  return agent?.short ?? id.slice(0, 3).toUpperCase()
}

/** Human status label. */
export function statusLabel(item: CapabilityItem): string {
  return STATUS_LABEL[item.status]
}

/** Badge tone class for a status. */
export function statusTone(item: CapabilityItem): string {
  return STATUS_TONE[item.status]
}

/** Whether the capability is present in DSH. */
export function inDsh(item: CapabilityItem): boolean {
  return item.installedScopes.includes('dsh')
}

/** The path this item shows when no per-agent copy was recorded. */
function ownSkillPlace(item: CapabilityItem): SkillPlace {
  return {
    agent: item.owner,
    source: item.source,
    sourceLabel: item.sourceLabel,
    target: item.target,
    ...(item.skill === undefined ? {} : { skill: item.skill }),
  }
}

/** Every recorded copy of a skill, or the item itself when it was never folded. */
export function skillPlacesOf(item: CapabilityItem): SkillPlace[] {
  if (item.skillPlaces !== undefined && item.skillPlaces.length > 0) return item.skillPlaces
  return [ownSkillPlace(item)]
}

/**
 * The skill copy the open view is looking at.
 * DSH and the bridge keep the DSH copy when one exists. Another agent's view
 * uses that agent's path, which stays on disk after the skill is copied into DSH.
 * @param item - capability.
 * @param filter - the sidebar view.
 * @returns the copy to show.
 */
export function skillPlaceFor(item: CapabilityItem, filter: Pick<ViewFilter, 'scope' | 'agent'>): SkillPlace {
  const places = skillPlacesOf(item)
  if (filter.scope === 'other') {
    if (filter.agent !== 'all') {
      const match = places.find(place => place.agent === filter.agent)
      if (match !== undefined) return match
    } else {
      const external = places.find(place => place.agent !== 'dsh')
      if (external !== undefined) return external
    }
  }
  return places.find(place => place.agent === 'dsh')
    ?? places.find(place => place.agent === item.owner)
    ?? ownSkillPlace(item)
}

/**
 * Paths the overview lists. A specific agent shows one path. "其它 Agent / 全部"
 * lists every non-DSH copy, so a shared name does not collapse onto the DSH path.
 * @param item - capability.
 * @param filter - the sidebar view.
 * @returns the copies to render.
 */
export function skillPathsFor(item: CapabilityItem, filter: Pick<ViewFilter, 'scope' | 'agent'>): SkillPlace[] {
  if (filter.scope === 'other' && filter.agent === 'all') {
    const external = skillPlacesOf(item).filter(place => place.agent !== 'dsh')
    if (external.length > 0) return external
  }
  return [skillPlaceFor(item, filter)]
}

/**
 * Whether the card and drawer uninstall control can remove this item.
 * Skills follow `canRemove` even when they are not installed in DSH. MCP still
 * uninstalls only from DSH.
 * @param item - capability.
 * @returns true when the primary uninstall control is enabled.
 */
export function canUninstall(item: CapabilityItem): boolean {
  if (item.kind === 'skill') return item.managed.canRemove
  return inDsh(item) && item.managed.canRemove
}

/**
 * Which agent an uninstall confirmation removes from.
 * An explicit agent wins. Otherwise a DSH-installed item (and every MCP row)
 * targets DSH, and an external-only skill targets its owner.
 * @param item - capability.
 * @param agent - agent chosen from a scope row, when the user named one.
 * @returns the agent id sent to the Host.
 */
export function uninstallTarget(item: CapabilityItem, agent?: AgentId): AgentId {
  if (agent !== undefined) return agent
  if (item.kind !== 'skill' || item.installedScopes.includes('dsh')) return 'dsh'
  return item.owner
}

/**
 * Whether this agent's copy of a skill may be uninstalled.
 * User-level skills and the global `~/.agents` library are writable. Project
 * copies and product built-ins are not. MCP stays limited to a removable DSH row.
 * @param item - capability.
 * @param agent - agent whose copy would be removed.
 * @returns true when that copy is a user or global skill.
 */
export function canRemoveFrom(item: CapabilityItem, agent: AgentId): boolean {
  if (item.kind !== 'skill') return agent === 'dsh' && item.managed.canRemove
  if (item.removableScopes !== undefined) return item.removableScopes.includes(agent)
  return item.managed.canRemove
}

/** Source recorded for one agent's copy, or for the item when no agent is named. */
function copySource(item: CapabilityItem, agent?: AgentId): string | undefined {
  if (agent === undefined) return item.skill?.source ?? item.source
  const place = skillPlacesOf(item).find(entry => entry.agent === agent)
  if (place?.skill?.source !== undefined) return place.skill.source
  if (agent === item.owner) return item.skill?.source ?? item.source
  return undefined
}

/**
 * Why a skill uninstall control is disabled.
 * DSH Bundled, another agent's built-in skills, and project skills stay installed.
 * @param item - capability.
 * @param agent - agent whose copy is blocked, when the control is per-agent.
 * @returns the sentence shown on the disabled control.
 */
export function uninstallBlockedReason(item: CapabilityItem, agent?: AgentId): string {
  const source = copySource(item, agent)
  if (item.kind === 'skill' && source === 'bundled') return 'DSH Bundled 技能不能卸载'
  if (item.kind === 'skill' && (source === 'builtin' || (agent === undefined && item.managed.readOnlyReason === 'builtin'))) {
    return '内置技能不能卸载'
  }
  if (item.kind === 'skill' && (source === 'project-dsh' || source === 'project-agents' || (agent === undefined && item.managed.readOnlyReason === 'project'))) {
    return '项目里的 Skill 不能卸载'
  }
  if (item.kind === 'skill' && agent !== undefined && !canRemoveFrom(item, agent)) return '项目里的 Skill 不能卸载'
  return item.managed.readOnlyReason ?? DSH_ONLY_HINT
}

/** The source line the meta row shows when the view has not picked a copy. */
export function sourceText(item: CapabilityItem): string {
  if (item.kind === 'skill') return item.sourceLabel || item.skill?.source || item.source
  return item.sourceLabel || item.source
}

/**
 * Source line for the copy this view is looking at.
 * A skill imported into DSH keeps the other agent's label on that agent's page.
 * The DSH page is the one that shows `DSH · User`.
 * @param item - capability.
 * @param filter - the sidebar view.
 * @returns the label to render beside the folder icon.
 */
export function viewSourceText(item: CapabilityItem, filter: Pick<ViewFilter, 'scope' | 'agent'>): string {
  if (item.kind !== 'skill') return sourceText(item)
  const labels = [...new Set(
    skillPathsFor(item, filter).map(place => place.sourceLabel.trim()).filter(label => label.length > 0),
  )]
  return labels.length > 0 ? labels.join(' · ') : sourceText(item)
}

/** The tool meta the card and overview show. */
export function toolText(item: CapabilityItem): string {
  if (item.kind !== 'mcp') return sourceText(item)
  if (!item.toolCountKnown) return '未探测'
  const count = item.toolCount ?? item.tools.length
  return `${count} 个工具`
}

/** The update time, or an em dash when a read-only source cannot report one. */
export function updatedText(item: CapabilityItem): string {
  if (item.updatedAt === undefined) return '—'
  const date = new Date(item.updatedAt)
  if (Number.isNaN(date.getTime())) return '—'
  const now = new Date()
  const sameDay = date.getFullYear() === now.getFullYear()
    && date.getMonth() === now.getMonth()
    && date.getDate() === now.getDate()
  if (sameDay) return `今天 ${date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}`
  return date.toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric' })
}

/** The mono identifier under an MCP name. */
export function targetId(item: CapabilityItem): string {
  return item.managed.serverName ?? item.name
}

/** Whether an item has a real failure/pending diagnostic to show. */
export function diagnostic(item: CapabilityItem): string | undefined {
  return item.statusDetail ?? item.error?.message
}

/** Why a non-DSH chip is disabled. */
export const READ_ONLY_HINT = '只读，不会修改该 Agent 配置'

/** Why a non-DSH row cannot be toggled in the drawer. */
export const DSH_ONLY_HINT = 'capability-hub 只写入 DSH；其它 Agent 仅只读展示'
