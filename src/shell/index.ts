/**
 * Web Client entry. Mount the Host Remote contribution, then register the
 * left-sidebar icon and the `main` page. Copy stays direct Chinese: this page
 * deliberately does not pull the locale package.
 */
import type { Context } from '@deepseek-ai/cordis'
import { createElement } from 'react'
import type {} from '@deepseek-ai/dsh-api-gateway/client'
import type {} from '@deepseek-ai/dsh-client-ui-renderer/client'
import type {} from '@deepseek-ai/dsh-client-ui-slots'
import { CapabilityHubPage } from './App.js'
import { createApi } from './api.js'
import { CapabilityHubIcon } from './icons.js'
import { capabilityHubRemote } from './remote.js'
import type {} from './slots.js'
import { ensureStyles } from './styles.js'

/** Page key shared by the sidebar row and the centre slot. */
export const PANEL_ID = 'dsh-skill-mcp-hub'

/** Services required before apply. `remote:capabilityHub` (or legacy `remote.capabilityHub`) is mounted by apply. */
export const inject = ['slots', 'remote']

/**
 * Register the entry points.
 * @param ctx - browser plugin context.
 */
export async function apply(ctx: Context): Promise<void> {
  ensureStyles()
  await ctx.remote.$mount(capabilityHubRemote)
  // DSH >=0.4.0 uses colon-separated associated service keys (`remote:capabilityHub`),
  // while older hosts use dot-separated keys (`remote.capabilityHub`).
  const remoteKey = ctx.get('remote:capabilityHub' as never) !== undefined
    ? 'remote:capabilityHub'
    : 'remote.capabilityHub'
  ctx.inject([remoteKey as never], (hubCtx) => {
    const api = createApi(hubCtx.remote.capabilityHub)
    hubCtx.slots.inject('sidebar.panellist', () => hubCtx.slots.register({
      name: 'sidebar.panellist',
      id: PANEL_ID,
      order: 40,
      label: () => '能力中心「Skill / MCP」',
    }, CapabilityHubIcon))
    hubCtx.slots.inject('main', () => hubCtx.slots.register({
      name: 'main',
      key: PANEL_ID,
    }, () => createElement(CapabilityHubPage, { api })))
  })
}
