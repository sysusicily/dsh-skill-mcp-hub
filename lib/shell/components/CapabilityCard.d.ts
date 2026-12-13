/**
 * One capability card in list or grid view. Scope chips name the agents that
 * actually have this capability. The switch and restart stay disabled outside
 * DSH. User-installed skills can be uninstalled. DSH Bundled skills and another
 * agent's built-in skills stay.
 */
import type { ReactNode } from 'react';
import { type ViewFilter } from '../../shared/filter.js';
import type { AgentView, CapabilityItem } from '../../shared/types.js';
import type { HubStore } from '../store.js';
/**
 * One item.
 * @param props - item, agent views and actions.
 * @returns the card.
 */
export declare function CapabilityCard({ item, agents, store, bridgeMissing, compact, pending, filter }: {
    item: CapabilityItem;
    agents: AgentView[];
    store: HubStore;
    bridgeMissing: boolean;
    /** Tight row used by the global band, where the job is scanning rather than managing. */
    compact?: boolean;
    /** This item's import or other mutation is in flight. */
    pending?: boolean;
    /** Sidebar view. A skill card shows that view's own source, not the folded DSH copy. */
    filter?: Pick<ViewFilter, 'scope' | 'agent'>;
}): ReactNode;
//# sourceMappingURL=CapabilityCard.d.ts.map