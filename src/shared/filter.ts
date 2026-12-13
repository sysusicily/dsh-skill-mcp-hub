/**
 * View filtering, sorting and statistics. The Client calls these pure functions
 * so every rule is testable without a browser.
 */
import { needsAttention, STATUS_LABEL } from './status.js'
import type { AgentId, CapabilityItem, CapabilityKind, CapabilityStatus } from './types.js'

/** Which of the three sidebar views is open. */
export type ScopeView = 'dsh' | 'other' | 'bridge'

/** The bridge sub-filter; only meaningful in the `bridge` view. */
export type BridgeMode = 'missing' | 'both' | 'dshonly'

/** Everything that narrows the visible list. */
export interface ViewFilter {
  scope: ScopeView
  agent: AgentId | 'all'
  bridge: BridgeMode
  type: CapabilityKind
  status: CapabilityStatus | 'all'
  query: string
  sort: 'default' | 'name' | 'status'
}

/**
 * Whether a DSH skill is advertised in the harness `<available_skills>` catalog,
 * and the short reason when it is not — or when a disable failed to hide it.
 */
export interface SkillCatalogNote {
  /** True when the model catalog includes this skill. */
  listed: boolean
  /** Badge shown for an omission or for a disable that did not take effect. */
  label?: string
  /** One sentence beside the badge. */
  detail?: string
}

/**
 * Classify one DSH skill the way `dsh-tool-skill` builds `<available_skills>`:
 * enabled and model-invocable. A preset that still publishes a masked skill
 * stays listed. Skills that are not installed in DSH are not catalog entries.
 * @param item - capability.
 * @returns the catalog note, or undefined for MCP and third-party-only skills.
 */
export function skillCatalogNote(item: CapabilityItem): SkillCatalogNote | undefined {
  if (item.kind !== 'skill' || item.skill === undefined || !item.installedScopes.includes('dsh')) return undefined
  const stale = item.statusDetail?.includes('停用记录已失效') === true
  if (item.skill.unenforced === true) {
    return {
      listed: true,
      label: '停用未挡住',
      detail: '页面记为已停用，但 Agent preset 仍发布同名技能，模型目录里仍然有它。',
    }
  }
  if (item.status === 'disabled' && stale) {
    return {
      listed: false,
      label: '来源已失效',
      detail: '停用记录指向的技能已经不在注册表里，不会进入模型目录。',
    }
  }
  if (item.status === 'disabled') {
    return {
      listed: false,
      label: '已停用',
      detail: '停用掩码把模型调用关掉了，不会写入 <available_skills>。',
    }
  }
  if (item.skill.modelInvocable === false) {
    return {
      listed: false,
      label: '模型不可调用',
      detail: 'frontmatter 写了 disable-model-invocation，只有用户输入 /名称 时才会把正文注入上下文。',
    }
  }
  if (stale) {
    return {
      listed: true,
      label: '停用未生效',
      detail: '停用记录没有挡住这项技能，模型目录里仍然有它。',
    }
  }
  return { listed: true }
}

/** One statistics card. */
export interface StatCard {
  label: string
  value: number | string
  sub: string
  tone: '' | 'good' | 'warn'
}

/**
 * Where a DSH capability takes effect.
 * `agent` is this agent's own skill directory plus built-in skills, and the
 * MCP rows it wrote. `global` is the shared `~/.agents/skills` library (and
 * inherited MCP config); the page keeps that behind a disclosure.
 */
export type CapabilityReach = 'agent' | 'global'

/**
 * Skill list groups, in display order.
 * Built-in skills ship with the product. Agent skills were installed into that
 * agent's own directory. Global skills live in `~/.agents/skills`.
 */
export type SkillOrigin = 'builtin' | 'agent' | 'global'

const SKILL_ORIGIN_RANK: Record<SkillOrigin, number> = { builtin: 0, agent: 1, global: 2 }

/** MCP rows this agent did not write: bundle/profile layers and inherited manager config. */
const GLOBAL_MCP_SOURCES = new Set(['profile-dsh', 'dsh-config'])

/**
 * Whether a path sits in the home-level shared skill library.
 * `~/.agents/skills` is the directory DSH scans as `user-agents`; `~/.agents/skill`
 * is accepted as the same library. A project `.agents/skills` does not match.
 * @param path - skill file or directory.
 * @returns true for the user-global agents root.
 */
function isUserAgentsSkillPath(path: string | undefined): boolean {
  if (path === undefined || path.length === 0) return false
  const normalized = path.replaceAll('\\', '/')
  return /^(?:~|(?:[A-Za-z]:)?\/(?:Users|home)\/[^/]+|\/root)\/\.agents\/skills?(?:\/|$)/.test(normalized)
}

/**
 * Classify one capability.
 * A skill is global when the registry marks it `user-agents` or its path is
 * under `~/.agents/skills`. Built-in skills and skills from the agent's own
 * roots (`~/.dsh/skills`, project `.dsh/skills`, project `.agents/skills`)
 * stay with the agent.
 * @param item - capability.
 * @returns which band the DSH page should put it in.
 */
export function capabilityReach(item: CapabilityItem): CapabilityReach {
  if (item.kind === 'skill') {
    const source = item.skill?.source ?? item.source
    const path = item.skill?.path ?? item.target
    return source === 'user-agents' || isUserAgentsSkillPath(path) ? 'global' : 'agent'
  }
  return GLOBAL_MCP_SOURCES.has(item.source) ? 'global' : 'agent'
}

/**
 * Split a filtered list into the agent band and the global band, preserving order.
 * @param items - already filtered and sorted.
 * @returns the two bands.
 */
export function partitionReach(items: CapabilityItem[]): { agent: CapabilityItem[]; global: CapabilityItem[] } {
  const agent: CapabilityItem[] = []
  const global: CapabilityItem[] = []
  for (const item of items) {
    if (capabilityReach(item) === 'global') global.push(item)
    else agent.push(item)
  }
  return { agent, global }
}

/** The skill copy the open view is classifying. */
function skillCopy(item: CapabilityItem, view: Pick<ViewFilter, 'scope' | 'agent'>): { source: string; sourceLabel: string; path: string } {
  const fallback = {
    source: item.skill?.source ?? item.source,
    sourceLabel: item.sourceLabel,
    path: item.skill?.path ?? item.target,
  }
  const places = item.skillPlaces
  if (places === undefined || places.length === 0 || (view.scope === 'other' && view.agent === 'all')) return fallback
  const agent = view.scope === 'other' ? view.agent : 'dsh'
  const place = places.find(entry => entry.agent === agent)
  if (place === undefined) return fallback
  return {
    source: place.skill?.source ?? fallback.source,
    sourceLabel: place.sourceLabel,
    path: place.skill?.path ?? place.target,
  }
}

/**
 * Which skill group this row belongs to in the open view.
 * A specific agent uses that agent's copy, so a built-in stays in 内置 even
 * when another agent has its own install of the same name.
 * @param item - capability. MCP rows are not skill groups; callers skip them.
 * @param view - sidebar scope and selected agent.
 * @returns `builtin`, `agent`, or `global`.
 */
export function skillOrigin(item: CapabilityItem, view: Pick<ViewFilter, 'scope' | 'agent'>): SkillOrigin {
  const copy = skillCopy(item, view)
  if (copy.source === 'bundled' || copy.source === 'builtin' || copy.sourceLabel.endsWith('· 内置') || copy.sourceLabel.includes('Bundled')) {
    return 'builtin'
  }
  if (copy.source === 'user-agents' || copy.sourceLabel === '全局' || copy.sourceLabel === 'AGENTS · User' || isUserAgentsSkillPath(copy.path)) {
    return 'global'
  }
  return 'agent'
}

/**
 * Split skills into built-in, this agent, and global, preserving order.
 * @param items - already filtered. Non-skills are ignored.
 * @param view - sidebar scope and selected agent.
 * @returns the three groups.
 */
export function partitionSkillOrigin(
  items: readonly CapabilityItem[],
  view: Pick<ViewFilter, 'scope' | 'agent'>,
): { builtin: CapabilityItem[]; agent: CapabilityItem[]; global: CapabilityItem[] } {
  const builtin: CapabilityItem[] = []
  const agent: CapabilityItem[] = []
  const global: CapabilityItem[] = []
  for (const item of items) {
    if (item.kind !== 'skill') continue
    const origin = skillOrigin(item, view)
    if (origin === 'builtin') builtin.push(item)
    else if (origin === 'global') global.push(item)
    else agent.push(item)
  }
  return { builtin, agent, global }
}

/** Default filter state used by the page. */
export const DEFAULT_FILTER: ViewFilter = {
  scope: 'dsh',
  agent: 'all',
  bridge: 'missing',
  type: 'skill',
  status: 'all',
  query: '',
  sort: 'default',
}

/**
 * Whether an item is installed outside DSH.
 * @param item - capability.
 * @returns true when at least one non-DSH agent installs it.
 */
export function installedExternally(item: CapabilityItem): boolean {
  return item.installedScopes.some(scope => scope !== 'dsh')
}

/**
 * Whether an item belongs to the open view.
 * @param item - capability.
 * @param view - scope and sub-filter.
 * @returns true when the item belongs.
 */
export function inScope(item: CapabilityItem, view: Pick<ViewFilter, 'scope' | 'agent' | 'bridge'>): boolean {
  const inDsh = item.installedScopes.includes('dsh')
  const external = installedExternally(item)
  if (view.scope === 'dsh') return inDsh
  if (view.scope === 'other') {
    if (!external) return false
    return view.agent === 'all' || item.installedScopes.includes(view.agent)
  }
  if (view.bridge === 'missing') return !inDsh && external
  if (view.bridge === 'both') return inDsh && external
  return inDsh && !external
}

/**
 * Count external capabilities DSH does not have.
 * @param items - every capability.
 * @returns the "待引入" count.
 */
export function bridgeMissingCount(items: CapabilityItem[]): number {
  return items.filter(item => !item.installedScopes.includes('dsh') && installedExternally(item)).length
}

function haystack(item: CapabilityItem): string {
  return [
    item.name,
    item.key,
    item.description,
    item.source,
    item.sourceLabel,
    item.target,
    ...item.tools.map(tool => `${tool.name} ${tool.description}`),
  ].join(' ').toLowerCase()
}

/**
 * Apply the type, status and keyword filters, then sort.
 * @param items - every capability.
 * @param filter - current view state.
 * @returns the items the list should render.
 */
export function visibleItems(items: CapabilityItem[], filter: ViewFilter): CapabilityItem[] {
  const query = filter.query.trim().toLowerCase()
  const found = items.filter((item) => {
    if (!inScope(item, filter)) return false
    if (item.kind !== filter.type) return false
    if (filter.status !== 'all' && item.status !== filter.status) return false
    if (query.length > 0 && !haystack(item).includes(query)) return false
    return true
  })
  found.sort((left, right) => {
    if (filter.type === 'skill') {
      const rank = SKILL_ORIGIN_RANK[skillOrigin(left, filter)] - SKILL_ORIGIN_RANK[skillOrigin(right, filter)]
      if (rank !== 0) return rank
    }
    if (filter.sort === 'name') return left.name.localeCompare(right.name, 'zh-CN')
    if (filter.sort === 'status') return STATUS_LABEL[left.status].localeCompare(STATUS_LABEL[right.status], 'zh-CN')
    return 0
  })
  return found
}

/**
 * The status options offered for the selected type tab.
 * @param type - current type tab; there is no combined "all" tab.
 * @returns status values and their labels, starting with "all".
 */
export function statusOptions(type: CapabilityKind): Array<{ value: CapabilityStatus | 'all'; label: string }> {
  if (type === 'skill') {
    return [
      { value: 'all', label: '全部状态' },
      { value: 'enabled', label: '已启用' },
      { value: 'disabled', label: '已停用' },
    ]
  }
  return [
    { value: 'all', label: '全部状态' },
    { value: 'connected', label: '已连接' },
    { value: 'waiting-auth', label: '待授权' },
    { value: 'failed', label: '连接失败' },
    { value: 'disabled', label: '已停用' },
  ]
}

/**
 * Build the four statistics cards for the open view.
 * @param items - every capability.
 * @param view - scope and sub-filter.
 * @returns four cards in prototype order.
 */
export function statsFor(items: CapabilityItem[], view: Pick<ViewFilter, 'scope' | 'agent' | 'bridge'>): StatCard[] {
  const scoped = items.filter(item => inScope(item, view))
  const mcp = scoped.filter(item => item.kind === 'mcp')
  const skills = scoped.filter(item => item.kind === 'skill')
  const tools = mcp.reduce((total, item) => total + (item.toolCount ?? item.tools.length), 0)
  const enabled = skills.filter(item => item.status === 'enabled').length
  const attention = scoped.filter(item => needsAttention(item.status)).length

  if (view.scope === 'dsh') {
    const agentMcp = mcp.filter(item => capabilityReach(item) === 'agent')
    const globalMcp = mcp.length - agentMcp.length
    const agentSkills = skills.filter(item => capabilityReach(item) === 'agent')
    const globalSkills = skills.length - agentSkills.length
    const agentTools = agentMcp.reduce((total, item) => total + (item.toolCount ?? item.tools.length), 0)
    const agentConnected = agentMcp.filter(item => item.status === 'connected').length
    const agentEnabled = agentSkills.filter(item => item.status === 'enabled').length
    const listed = skills.filter(item => skillCatalogNote(item)?.listed === true).length
    const enabledText = globalSkills > 0
      ? `${agentEnabled} 个已启用 · 另有 ${globalSkills} 个全局`
      : `${agentEnabled} 个已启用`
    const percent = agentMcp.length === 0 ? 0 : Math.round(agentConnected / agentMcp.length * 100)
    return [
      {
        label: 'MCP 服务器',
        value: agentMcp.length,
        sub: globalMcp > 0 ? `另有 ${globalMcp} 个全局服务` : `共 ${agentTools} 个工具可用`,
        tone: '',
      },
      {
        label: '连接正常',
        value: agentConnected,
        sub: globalMcp > 0 ? `${percent}% 已握手，全局服务另计` : `${percent}% 的 MCP 已握手`,
        tone: agentConnected === agentMcp.length ? 'good' : 'warn',
      },
      {
        label: 'Skill',
        value: agentSkills.length + globalSkills,
        sub: `${enabledText} · ${listed} 个进入模型目录`,
        tone: '',
      },
      {
        label: '需要处理',
        value: attention,
        sub: attention === 0 ? '全部正常' : attention === 1 ? '1 项待处理' : '多项待处理',
        tone: attention === 0 ? 'good' : 'warn',
      },
    ]
  }

  const external = scoped.filter(item => item.status === 'configured').length
  const missing = scoped.filter(item => !item.installedScopes.includes('dsh')).length
  return [
    { label: 'MCP 服务器', value: mcp.length, sub: `共 ${tools} 个工具已配置`, tone: '' },
    { label: '已配置', value: external, sub: '只读来源，不探测进程', tone: 'good' },
    { label: 'Skill', value: skills.length, sub: `${enabled} 个可调用`, tone: '' },
    {
      label: '待引入',
      value: missing,
      sub: missing === 0 ? '没有待引入的项' : missing === 1 ? '1 项可引入' : '多项可引入',
      tone: missing === 0 ? 'good' : 'warn',
    },
  ]
}
