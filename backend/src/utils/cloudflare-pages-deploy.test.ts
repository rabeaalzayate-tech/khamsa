import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { scheduleCloudflarePagesRebuild } from './cloudflare-pages-deploy';

describe('scheduleCloudflarePagesRebuild', () => {
  const originalHookUrl = process.env.CLOUDFLARE_PAGES_DEPLOY_HOOK_URL;

  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, status: 200 }));
    delete process.env.CLOUDFLARE_PAGES_DEPLOY_HOOK_URL;
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    if (originalHookUrl === undefined) {
      delete process.env.CLOUDFLARE_PAGES_DEPLOY_HOOK_URL;
    } else {
      process.env.CLOUDFLARE_PAGES_DEPLOY_HOOK_URL = originalHookUrl;
    }
  });

  it('does nothing when the optional hook is not configured', () => {
    scheduleCloudflarePagesRebuild('article-published');
    expect(fetch).not.toHaveBeenCalled();
  });

  it('coalesces multiple edits into one deploy-hook request', async () => {
    process.env.CLOUDFLARE_PAGES_DEPLOY_HOOK_URL =
      'https://api.cloudflare.com/client/v4/pages/webhooks/deploy_hooks/test-hook';

    scheduleCloudflarePagesRebuild('article-published');
    scheduleCloudflarePagesRebuild('product-published');

    await vi.advanceTimersByTimeAsync(10_000);
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch).toHaveBeenCalledWith(
      'https://api.cloudflare.com/client/v4/pages/webhooks/deploy_hooks/test-hook',
      { method: 'POST' },
    );
  });
});
