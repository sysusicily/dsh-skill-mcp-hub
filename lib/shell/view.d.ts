/**
 * Presentation helpers shared by the cards, the sidebar and the drawer. None of
 * them invents data: an unknown tool count, update time or diagnostic is shown
 * as unknown rather than as a plausible-looking mock.
 */
import type { ViewFilter } from '../shared/filter.js';
import type { AgentId, AgentView, CapabilityItem, HubSnapshot, SkillPlace } from '../shared/types.js';
/** Deterministic avatar colour from a display name, matching the prototype hash. */
export declare function colorFor(name: string): string;
/** First character shown by the avatar tile. */
export declare function initialOf(name: string): string;
/** Lookup map for the snapshot's agents. */
export declare function agentsById(snapshot: HubSnapshot | null): Map<AgentId, AgentView>;
/** Short label for an agent chip. */
export declare function shortOf(agent: AgentView | undefined, id: AgentId): string;
/** Human status label. */
export declare function statusLabel(item: CapabilityItem): string;
/** Badge tone class for a status. */
export declare function statusTone(item: CapabilityItem): string;
/** Whether the capability is present in DSH. */
export declare function inDsh(item: CapabilityItem): boolean;
/** Every recorded copy of a skill, or the item itself when it was never folded. */
export declare function skillPlacesOf(item: CapabilityItem): SkillPlace[];
/**
 * The skill copy the open view is looking at.
 * DSH and the bridge keep the DSH copy when one exists. Another agent's view
 * uses that agent's path, which stays on disk after the skill is copied into DSH.
 * @param item - capability.
 * @param filter - the sidebar view.
 * @returns the copy to show.
 */
export declare function skillPlaceFor(item: CapabilityItem, filter: Pick<ViewFilter, 'scope' | 'agent'>): SkillPlace;
/**
 * Paths the overview lists. A specific agent shows one path. "其它 Agent / 全部"
 * lists every non-DSH copy, so a shared name does not collapse onto the DSH path.
 * @param item - capability.
 * @param filter - the sidebar view.
 * @returns the copies to render.
 */
export declare function skillPathsFor(item: CapabilityItem, filter: Pick<ViewFilter, 'scope' | 'agent'>): SkillPlace[];
/**
 * Whether the card and drawer uninstall control can remove this item.
 * Skills follow `canRemove` even when they are not installed in DSH. MCP still
 * uninstalls only from DSH.
 * @param item - capability.
 * @returns true when the primary uninstall control is enabled.
 */
export declare function canUninstall(item: CapabilityItem): boolean;
/**
 * Which agent an uninstall confirmation removes from.
 * An explicit agent wins. Otherwise a DSH-installed item (and every MCP row)
 * targets DSH, and an external-only skill targets its owner.
 * @param item - capability.
 * @param agent - agent chosen from a scope row, when the user named one.
 * @returns the agent id sent to the Host.
 */
export declare function uninstallTarget(item: CapabilityItem, agent?: AgentId): AgentId;
/**
 * Whether this agent's copy of a skill may be uninstalled.
 * User-level skills and the global `~/.agents` library are writable. Project
 * copies and product built-ins are not. MCP stays limited to a removable DSH row.
 * @param item - capability.
 * @param agent - agent whose copy would be removed.
 * @returns true when that copy is a user or global skill.
 */
export declare function canRemoveFrom(item: CapabilityItem, agent: AgentId): boolean;
/**
 * Why a skill uninstall control is disabled.
 * DSH Bundled, another agent's built-in skills, and project skills stay installed.
 * @param item - capability.
 * @param agent - agent whose copy is blocked, when the control is per-agent.
 * @returns the sentence shown on the disabled control.
 */
export declare function uninstallBlockedReason(item: CapabilityItem, agent?: AgentId): string;
/** The source line the meta row shows when the view has not picked a copy. */
export declare function sourceText(item: CapabilityItem): string;
/**
 * Source line for the copy this view is looking at.
 * A skill imported into DSH keeps the other agent's label on that agent's page.
 * The DSH page is the one that shows `DSH · User`.
 * @param item - capability.
 * @param filter - the sidebar view.
 * @returns the label to render beside the folder icon.
 */
export declare function viewSourceText(item: CapabilityItem, filter: Pick<ViewFilter, 'scope' | 'agent'>): string;
/** The tool meta the card and overview show. */
export declare function toolText(item: CapabilityItem): string;
/** The update time, or an em dash when a read-only source cannot report one. */
export declare function updatedText(item: CapabilityItem): string;
/** The mono identifier under an MCP name. */
export declare function targetId(item: CapabilityItem): string;
/** Whether an item has a real failure/pending diagnostic to show. */
export declare function diagnostic(item: CapabilityItem): string | undefined;
/** Why a non-DSH chip is disabled. */
export declare const READ_ONLY_HINT = "\u53EA\u8BFB\uFF0C\u4E0D\u4F1A\u4FEE\u6539\u8BE5 Agent \u914D\u7F6E";
/** Why a non-DSH row cannot be toggled in the drawer. */
export declare const DSH_ONLY_HINT = "capability-hub \u53EA\u5199\u5165 DSH\uFF1B\u5176\u5B83 Agent \u4EC5\u53EA\u8BFB\u5C55\u793A";
//# sourceMappingURL=view.d.ts.map