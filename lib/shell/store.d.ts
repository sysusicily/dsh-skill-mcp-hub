/**
 * One external store for the whole page. The Remote stream feeds snapshots in;
 * the page reads them with `useSyncExternalStore`; every mutation keeps a
 * pending key, an optimistic status and, where the Host offers one, a 5-second
 * undo toast.
 */
import type { AgentId, BulkImportResult, CapabilityItem, CapabilityKind, CatalogItem, HubSnapshot, InstallItemResult, InstallResult, ParsedMcpPreview, SkillArchiveInstallInput, SkillInstallInput } from '../shared/types.js';
import { type ViewFilter } from '../shared/filter.js';
import { STATUS_LABEL } from '../shared/status.js';
import type { HubApi } from './api.js';
/** Which side panel the page shows. */
export type ListView = 'list' | 'grid';
/** Drawer tabs. */
export type DrawerTab = 'overview' | 'config' | 'scope' | 'tools';
/** Install dialog tabs. */
export type InstallTab = 'paste' | 'discover' | 'skill' | 'catalog';
/** Source tabs offered for each capability kind, first one is the default. */
export declare const INSTALL_TABS: Record<CapabilityKind, readonly InstallTab[]>;
/** Toast lifetime, matching the Host undo window. */
export declare const TOAST_MS = 5000;
/** One visible toast. */
export interface Toast {
    id: number;
    text: string;
    undoToken?: string;
    expiresAt: number;
    tone: 'ok' | 'error';
}
/** The open dialog, if any. */
export type ModalState = {
    kind: 'install';
    only?: string;
} | {
    kind: 'uninstall';
    key: string;
    agent?: AgentId;
} | {
    kind: 'activity';
} | {
    kind: 'trash';
} | null;
/** Everything the page renders. */
export interface HubState {
    snapshot: HubSnapshot | null;
    connection: 'connecting' | 'live' | 'offline';
    error: string | null;
    filter: ViewFilter;
    /** Immediate search-box value; `filter.query` follows after the debounce. */
    queryDraft: string;
    listView: ListView;
    /** Whether the DSH page's global band is open. Search reveals it without flipping this. */
    globalOpen: boolean;
    selectedKey: string | null;
    drawerOpen: boolean;
    drawerTab: DrawerTab;
    modal: ModalState;
    installKind: CapabilityKind;
    installTab: InstallTab;
    pending: ReadonlySet<string>;
    toasts: Toast[];
}
/** Readable message from any thrown value. */
export declare function errorText(error: unknown): string;
/** One-line summary of a bulk result. */
export declare function bulkSummary(result: BulkImportResult | InstallResult, verb: string): string;
/** The first error in a bulk result, for the toast detail. */
export declare function bulkError(result: BulkImportResult | InstallResult): string | undefined;
/** A store shared by the sidebar panel and the centre page. */
export declare class HubStore {
    private readonly api;
    private state;
    private readonly listeners;
    private disposed;
    private started;
    private stream;
    private retryTimer;
    private queryTimer;
    private toastSeq;
    private readonly toastTimers;
    /** In-flight silent rescan started by a view switch. */
    private quietScan;
    private quietScanAgain;
    constructor(api: HubApi);
    readonly subscribe: (listener: () => void) => (() => void);
    readonly getState: () => HubState;
    private emit;
    private patch;
    /** Start the snapshot stream. Repeated calls are inert. */
    start(): void;
    private connect;
    /** Force an immediate reconnect after the page shows the offline bar. */
    reconnect(): void;
    /** Reload one snapshot now, independent of the stream. */
    reload(): Promise<void>;
    dispose(): void;
    setScope(scope: ViewFilter['scope']): void;
    setAgent(agent: AgentId | 'all'): void;
    setType(type: ViewFilter['type']): void;
    /**
     * Rebuild the snapshot in the background. The current list stays on screen;
     * a later revision replaces it when the scan finds a change.
     */
    private scanQuietly;
    private runQuietScan;
    setStatus(status: ViewFilter['status']): void;
    setSort(sort: ViewFilter['sort']): void;
    setBridge(bridge: ViewFilter['bridge']): void;
    /** 120ms debounce so typing does not filter the whole list per keystroke. */
    setQuery(text: string): void;
    focusSearch(): void;
    clearFilters(): void;
    setListView(view: ListView): void;
    /** Open or close the global capability band on the DSH page. */
    setGlobalOpen(open: boolean): void;
    openItem(key: string): void;
    closeDrawer(): void;
    setDrawerTab(tab: DrawerTab): void;
    /** Opens on the page's current MCP/Skill tab, or on the kind of `only`. */
    openInstall(only?: string): void;
    openInstallTab(tab: InstallTab, only?: string): void;
    setInstallKind(kind: CapabilityKind): void;
    setInstallTab(tab: InstallTab): void;
    private installKindFor;
    openUninstall(key: string, agent?: AgentId): void;
    openActivity(): void;
    openTrash(): void;
    /** Put one recycle-bin item back and refresh the page. */
    restoreTrash(id: string): Promise<void>;
    /** Delete one recycle-bin item permanently. */
    discardTrash(id: string): Promise<void>;
    closeModal(): void;
    /** Esc closes the modal first, then the drawer. */
    escape(): void;
    toast(text: string, tone?: 'ok' | 'error', undoToken?: string): void;
    dismissToast(id: number): void;
    undo(toastId: number): Promise<void>;
    private isPending;
    private pendingWith;
    private replaceItem;
    private itemOf;
    private afterMutation;
    private toggleItem;
    toggle(key: string): Promise<void>;
    restart(item: CapabilityItem): Promise<void>;
    /** Remove one capability after the confirmation dialog. */
    confirmRemove(): Promise<void>;
    /** Install one external capability into DSH. */
    installKey(key: string): Promise<void>;
    /** Install every missing external capability. */
    installAll(keys: string[]): Promise<void>;
    private reportBulk;
    parseMcpConfig(text: string): Promise<ParsedMcpPreview>;
    installParsed(token: string, indices: number[]): Promise<void>;
    installSkill(input: SkillInstallInput): Promise<void>;
    installSkillArchive(input: SkillArchiveInstallInput): Promise<void>;
    /** Read the editable draft of one inserted MCP row. */
    mcpDraft(name: string): Promise<import("../shared/types.js").McpEditDraft>;
    updateMcp(name: string, input: unknown): Promise<void>;
    listCatalog(): Promise<CatalogItem[]>;
    installCatalog(names: string[]): Promise<void>;
    /**
     * Read one skill body for the drawer.
     * Omit `agent` (or pass `dsh`) to read the DSH copy. Another agent id reads
     * the file that still lives in that agent's directory.
     */
    skillContent(name: string, agent?: AgentId): Promise<import("../shared/types.js").SkillContentView>;
}
/** Visible items for one store state. */
export declare function selectVisible(state: HubState): CapabilityItem[];
/** Statistics for one store state. */
export declare function selectStats(state: HubState): import("../shared/filter.js").StatCard[];
/** Selected item, if the drawer can show one. */
export declare function selectSelected(state: HubState): CapabilityItem | undefined;
export { STATUS_LABEL };
export type { InstallItemResult };
//# sourceMappingURL=store.d.ts.map