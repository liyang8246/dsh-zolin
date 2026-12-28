/**
 * Zephyr's web tools over the TinyFish API: `web_search` through TinySearch and
 * `web_fetch` through TinyFetch. The preset mounts neither
 * `@deepseek-ai/dsh-tool-web` nor the old local fetcher, and both tools read the
 * `TINYFISH_API_KEY` credential reference that Settings writes.
 * @module @liyang8246/dsh-zephyr/tinyfish
 */

import type { Context } from '@deepseek-ai/cordis'
import type {} from '@deepseek-ai/dsh-credentials'
import type {} from '@deepseek-ai/dsh-tools'
import { applyFetchTool } from './fetch.js'
import { applySearchTool } from './search.js'

/** Cordis plugin name used by loader diagnostics. */
export const name = 'zephyr-tinyfish'

/** The tool registry and credential store this plugin uses. */
export const inject = ['tools', 'credentials']

/**
 * Register both tools and their prompt guidance. Every registration is
 * effect-scoped and disappears with the plugin.
 * @param ctx - the Agent-scoped plugin context.
 */
export function apply(ctx: Context): void {
  applySearchTool(ctx)
  applyFetchTool(ctx)
}
