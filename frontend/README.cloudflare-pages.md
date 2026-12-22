# Cloudflare Pages static export

This frontend is configured to export static HTML to `out/`. Public article and store detail routes are rendered during the Pages build from the public Hostinger API. Login, cart, checkout, account, downloads, licenses, order status, and admin actions continue to call the API from the browser.

## Pages project settings

- Connected repository: `rabeaelzayate/khamsa-frontend` (private frontend-only mirror)
- Root directory: repository root (blank in Pages because the repository contains the frontend directly)
- If connecting the monorepo `khamsa` instead, set Root directory to `frontend`
- Framework preset: `Next.js (Static HTML Export)`
- Build command: `npm run build` (equivalent to `npx next build`)
- Build output directory: `out`
- Node.js: `22`

Set these build variables in Pages project settings:

- `NEXT_PUBLIC_API_URL`: public Hostinger API base URL, including `/api/v1`
- `NEXT_PUBLIC_SITE_URL`: the current canonical public site origin, with no path
- `NEXT_PUBLIC_ADSENSE_CLIENT`: keep the current public AdSense client value
- `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID`: keep the current public ads.txt publisher value

These values are public and are embedded into the browser bundle where used. Do not put API credentials, tokens, or other secrets in `NEXT_PUBLIC_*` variables or the frontend repository. The build's `postbuild` step copies `public/ads.txt` into `out/ads.txt`. If its publisher differs from `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID`, the build warns and preserves the checked-in file so the two values can be aligned.

## Content refresh

CMS articles, published products, and active categories are enumerated from the public API at build time. Their HTML and metadata, plus the generated sitemap, are refreshed on the next Pages deployment. Static files and curated articles remain available if the API cannot be reached during a build, but newly published API content will be absent from that build.

The Pages Deploy Hook `cms-publish-rebuild` targets the `main` branch. Its URL is stored only in Hostinger as `CLOUDFLARE_PAGES_DEPLOY_HOOK_URL`. The backend triggers it after public article publish/unpublish/update/delete, published-product changes, and store category changes. Requests are coalesced for 10 seconds so a burst of CMS edits starts one Pages build. Keep the hook URL out of Git and public files.

## Hostinger API and cookies

The browser sends credentialed requests to `NEXT_PUBLIC_API_URL`. Hostinger must allow the final frontend origin in its CORS policy with credentials enabled. Authentication cookies must be `Secure` and use cookie settings compatible with the relationship between the frontend and API hostnames. Test login and checkout from the final hostname before switching production traffic.

The Pages project currently lists `khamsaprogramming.com` and `www.khamsaprogramming.com` as custom-domain aliases, and the live site resolves to the Pages frontend. No DNS records or registrar settings were edited during this task. Keep the Hostinger API hostname and its DNS records unchanged.

Cloudflare Pages redirect rules are limited to paths on the Pages site. Redirecting the legacy `khamsa-web.vercel.app` hostname must be configured on that Vercel project if the old hostname is still in use.

## Static hosting behavior

Cloudflare Pages reads `public/_redirects` and `public/_headers` from the export. The Next.js image component uses unoptimized source URLs because Pages has no Next.js image optimizer. The existing public AdSense values are left unchanged. Compare the deployed `ads.txt` record with the AdSense client value in the AdSense account before connecting production traffic.
