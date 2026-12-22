import process from 'node:process';

const REBUILD_DEBOUNCE_MS = 10_000;
let rebuildTimer: NodeJS.Timeout | undefined;
let latestReason = 'public-content-updated';

/** Coalesce public CMS edits into a single Cloudflare Pages rebuild. */
export function scheduleCloudflarePagesRebuild(reason: string): void {
  const hookUrl = process.env.CLOUDFLARE_PAGES_DEPLOY_HOOK_URL?.trim();
  if (!hookUrl) return;

  latestReason = reason;
  if (rebuildTimer) clearTimeout(rebuildTimer);

  rebuildTimer = setTimeout(() => {
    rebuildTimer = undefined;
    const currentHookUrl = process.env.CLOUDFLARE_PAGES_DEPLOY_HOOK_URL?.trim();
    if (!currentHookUrl) return;

    void fetch(currentHookUrl, { method: 'POST' })
      .then(response => {
        if (!response.ok) {
          throw new Error(`Cloudflare Pages deploy hook returned HTTP ${response.status}`);
        }
        console.info(`[pages-rebuild] Triggered after ${latestReason}`);
      })
      .catch(error => {
        const message = error instanceof Error ? error.message : 'Unknown error';
        console.warn(`[pages-rebuild] Failed after ${latestReason}: ${message}`);
      });
  }, REBUILD_DEBOUNCE_MS);

  rebuildTimer.unref();
}
