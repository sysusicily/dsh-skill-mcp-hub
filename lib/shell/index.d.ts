/**
 * Web Client entry. Mount the Host Remote contribution, then register the
 * left-sidebar icon and the `main` page. Copy stays direct Chinese: this page
 * deliberately does not pull the locale package.
 */
import type { Context } from '@deepseek-ai/cordis';
/** Page key shared by the sidebar row and the centre slot. */
export declare const PANEL_ID = "dsh-skill-mcp-hub";
/** Services required before apply. `remote:capabilityHub` (or legacy `remote.capabilityHub`) is mounted by apply. */
export declare const inject: string[];
/**
 * Register the entry points.
 * @param ctx - browser plugin context.
 */
export declare function apply(ctx: Context): Promise<void>;
//# sourceMappingURL=index.d.ts.map