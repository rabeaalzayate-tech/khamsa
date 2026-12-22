# Cloudflare Pages static export

This frontend is configured to export static HTML to `out/`. Public article and store detail routes are rendered during the Pages build from the public Hostinger API. Login, cart, checkout, account, downloads, licenses, order status, and admin actions continue to call the API from the browser.

## Pages project settings

- Root directory: `frontend`
- Framework preset: `Next.js (Static HTML Export)`
- Build command: `npm run build` (equivalent to `npx next build`)
- Build output directory: `out`
- Node.js: `22`

Set these build variables in Pages project settings:

- `NEXT_PUBLIC_API_URL`: public Hostinger API base URL, including `/api/v1`
- `NEXT_PUBLIC_SITE_URL`: the current canonical public site origin, with no path
- `NEXT_PUBLIC_ADSENSE_CLIENT`: keep the current public AdSense client value
- `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID`: keep the current public ads.txt publisher value

These values are public and are embedded into the browser bundle where used. Do not put API credentials, tokens, or other secrets in `NEXT_PUBLIC_*` variables or the frontend repository. The build's `postbuild` step writes `out/ads.txt` using the same publisher setting that the previous Route Handler used.

## Content refresh

CMS articles, published products, and active categories are enumerated from the public API at build time. Their HTML and metadata, plus the generated sitemap, are refreshed on the next Pages deployment. Static files and curated articles remain available if the API cannot be reached during a build, but newly published API content will be absent from that build.

To automate refreshes after CMS publish/unpublish events, create a Pages Deploy Hook and have a trusted server-side CMS/backend integration call it. Keep the hook URL as a backend secret. The current task changes frontend files only, so no CMS webhook or backend secret has been configured.

## Hostinger API and cookies

The browser sends credentialed requests to `NEXT_PUBLIC_API_URL`. Hostinger must allow the final frontend origin in its CORS policy with credentials enabled. Authentication cookies must be `Secure` and use cookie settings compatible with the relationship between the frontend and API hostnames. Test login and checkout from the final hostname before switching production traffic.

No custom domain or DNS changes are made by this repository configuration. Connect the domain to Pages only when the migration is explicitly approved. Keep the API hostname and Hostinger DNS records unchanged.

## Static hosting behavior

Cloudflare Pages reads `public/_redirects` and `public/_headers` from the export. The Next.js image component uses unoptimized source URLs because Pages has no Next.js image optimizer. The existing public AdSense values are left unchanged. Compare the deployed `ads.txt` record with the AdSense client value in the AdSense account before connecting production traffic.
