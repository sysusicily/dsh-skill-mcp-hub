import type { AgentId, CapabilityItem, CapabilityKind, CapabilityStatus } from './types.js';
/** Which of the three sidebar views is open. */
export type ScopeView = 'dsh' | 'other' | 'bridge';
/** The bridge sub-filter; only meaningful in the `bridge` view. */
export type BridgeMode = 'missing' | 'both' | 'dshonly';
/** Everything that narrows the visible list. */
export interface ViewFilter {
    scope: ScopeView;
    agent: AgentId | 'all';
    bridge: BridgeMode;
    type: CapabilityKind;
    status: CapabilityStatus | 'all';
    query: string;
    sort: 'default' | 'name' | 'status';
}
/**
 * Whether a DSH skill is advertised in the harness `<available_skills>` catalog,
 * and the short reason when it is not — or when a disable failed to hide it.
 */
export interface SkillCatalogNote {
    /** True when the model catalog includes this skill. */
    listed: boolean;
    /** Badge shown for an omission or for a disable that did not take effect. */
    label?: string;
    /** One sentence beside the badge. */
    detail?: string;
}
/**
 * Classify one DSH skill the way `dsh-tool-skill` builds `<available_skills>`:
 * enabled and model-invocable. A preset that still publishes a masked skill
 * stays listed. Skills that are not installed in DSH are not catalog entries.
 * @param item - capability.
 * @returns the catalog note, or undefined for MCP and third-party-only skills.
 */
export declare function skillCatalogNote(item: CapabilityItem): SkillCatalogNote | undefined;
/** One statistics card. */
export interface StatCard {
    label: string;
    value: number | string;
    sub: string;
    tone: '' | 'good' | 'warn';
}
/**
 * Where a DSH capability takes effect.
 * `agent` is this agent's own skill directory plus built-in skills, and the
 * MCP rows it wrote. `global` is the shared `~/.agents/skills` library (and
 * inherited MCP config); the page keeps that behind a disclosure.
 */
export type CapabilityReach = 'agent' | 'global';
/**
 * Skill list groups, in display order.
 * Built-in skills ship with the product. Agent skills were installed into that
 * agent's own directory. Global skills live in `~/.agents/skills`.
 */
export type SkillOrigin = 'builtin' | 'agent' | 'global';
/**
 * Classify one capability.
 * A skill is global when the registry marks it `user-agents` or its path is
 * under `~/.agents/skills`. Built-in skills and skills from the agent's own
 * roots (`~/.dsh/skills`, project `.dsh/skills`, project `.agents/skills`)
 * stay with the agent.
 * @param item - capability.
 * @returns which band the DSH page should put it in.
 */
export declare function capabilityReach(item: CapabilityItem): CapabilityReach;
/**
 * Split a filtered list into the agent band and the global band, preserving order.
 * @param items - already filtered and sorted.
 * @returns the two bands.
 */
export declare function partitionReach(items: CapabilityItem[]): {
    agent: CapabilityItem[];
    global: CapabilityItem[];
};
/**
 * Which skill group this row belongs to in the open view.
 * A specific agent uses that agent's copy, so a built-in stays in 内置 even
 * when another agent has its own install of the same name.
 * @param item - capability. MCP rows are not skill groups; callers skip them.
 * @param view - sidebar scope and selected agent.
 * @returns `builtin`, `agent`, or `global`.
 */
export declare function skillOrigin(item: CapabilityItem, view: Pick<ViewFilter, 'scope' | 'agent'>): SkillOrigin;
/**
 * Split skills into built-in, this agent, and global, preserving order.
 * @param items - already filtered. Non-skills are ignored.
 * @param view - sidebar scope and selected agent.
 * @returns the three groups.
 */
export declare function partitionSkillOrigin(items: readonly CapabilityItem[], view: Pick<ViewFilter, 'scope' | 'agent'>): {
    builtin: CapabilityItem[];
    agent: CapabilityItem[];
    global: CapabilityItem[];
};
/** Default filter state used by the page. */
export declare const DEFAULT_FILTER: ViewFilter;
/**
 * Whether an item is installed outside DSH.
 * @param item - capability.
 * @returns true when at least one non-DSH agent installs it.
 */
export declare function installedExternally(item: CapabilityItem): boolean;
/**
 * Whether an item belongs to the open view.
 * @param item - capability.
 * @param view - scope and sub-filter.
 * @returns true when the item belongs.
 */
export declare function inScope(item: CapabilityItem, view: Pick<ViewFilter, 'scope' | 'agent' | 'bridge'>): boolean;
/**
 * Count external capabilities DSH does not have.
 * @param items - every capability.
 * @returns the "待引入" count.
 */
export declare function bridgeMissingCount(items: CapabilityItem[]): number;
/**
 * Apply the type, status and keyword filters, then sort.
 * @param items - every capability.
 * @param filter - current view state.
 * @returns the items the list should render.
 */
export declare function visibleItems(items: CapabilityItem[], filter: ViewFilter): CapabilityItem[];
/**
 * The status options offered for the selected type tab.
 * @param type - current type tab; there is no combined "all" tab.
 * @returns status values and their labels, starting with "all".
 */
export declare function statusOptions(type: CapabilityKind): Array<{
    value: CapabilityStatus | 'all';
    label: string;
}>;
/**
 * Build the four statistics cards for the open view.
 * @param items - every capability.
 * @param view - scope and sub-filter.
 * @returns four cards in prototype order.
 */
export declare function statsFor(items: CapabilityItem[], view: Pick<ViewFilter, 'scope' | 'agent' | 'bridge'>): StatCard[];
//# sourceMappingURL=filter.d.ts.map