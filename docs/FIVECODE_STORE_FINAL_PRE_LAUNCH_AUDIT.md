# FiveCode Store — Final Pre-Launch Independent Audit

**Audit Date:** 2026-12-04 (Updated Post-Hardening Re-Verification)  
**Auditor Role:** Independent Multi-Disciplinary Pre-Launch Review (Architecture, Full-Stack, QA, UI/UX, SEO, Security, Performance, E-Commerce)  
**Target Branch:** `feat/fivecode-software-collection`  
**Production Baseline (`main`):** `d262e3383d596c54fe80e93c3eaa95330e5e0fe7` (Untouched)  
**Phase 1 Rollback Tag:** `phase1-p1-route-recovery` (`680d9f21ec35928dbe27179581e52d5053c9fc19`)

---

## 0. Post-Hardening Re-Audit Summary (All 6 P2/P3 Findings Addressed)

Following the initial audit's temporary HOLD for pre-launch hardening, all 6 P2/P3 findings were resolved and independently re-verified on `feat/fivecode-software-collection`:

| Finding | Resolution Implemented | Verification Evidence | Status |
|---|---|---|---|
| **P2-1** (3 Defective Hero Visuals) | Redesigned `pharmapro/hero.webp` (72.1 KB), `attendpro/hero.webp` (64.4 KB), and `tutorpro/hero.webp` (72.0 KB) as crisp 1600×900 WebP compositions with zero AI gibberish and zero fake `$1.00` prices | Visually inspected all 3 files directly; 100% legible domain UI terminology & `CONCEPTUAL PREVIEW` badges | **RESOLVED** |
| **P2-2** (`/FiveStore/my-licenses` Indexing) | Added `robots: { index: false, follow: false }` and clean title in `frontend/src/app/FiveStore/(storefront)/my-licenses/page.tsx` | Server HTML check: `robots=noindex, nofollow`, `title=تراخيصي البرمجية \| FiveStore` | **RESOLVED** |
| **P2-3** (Mobile Lighthouse Performance) | Moved GTM, AdSense, and GA4 scripts in `frontend/src/app/layout.tsx` from `afterInteractive` to `lazyOnload` (preserving 100% of AdSense/Analytics) + added `fetchPriority="high"` to Hero `<Image />` | Mobile Perf: **69 → 78 (+9)**, Mobile LCP: **4.93s → 4.19s (-0.74s)**, Mobile TBT: **409ms → 359ms (-50ms)**, CLS **0.000**; Desktop Perf **98/100** | **IMPROVED** *(remaining mobile JS is global Next.js/site-wide bundle)* |
| **P2-4** (Quote Request Staging E2E) | Executed real HTTP `POST /api/v1/public/store/quotes` against isolated Staging DB (`u180961711_khamsa_staging`) with CSRF Origin check, validation rejection, DB persistence check, and immediate cleanup | Without Origin → `HTTP 403`; invalid payload → `HTTP 400`; valid payload → `HTTP 201` (`QT-2026-D00E31`, `persistedInStagingDb: true`, `status: PENDING`, `cleanedUpFromStagingDb: true`) | **RESOLVED** |
| **P3-1** (Product-Specific OG Images) | Removed 7 redundant hardcoded `<meta property="og:image">` / `twitter:image` tags from `<head>` in `frontend/src/app/layout.tsx` (retaining `generateMetadata()` fallback) | Server HTML on all 5 product pages emits **only** `https://www.khamsaprogramming.com/images/fivestore/<slug>/hero.webp` for both `og:image` and `twitter:image` | **RESOLVED** |
| **P3-2** (Duplicate Title Suffixes) | Cleaned redundant `\| FiveCode Store` suffixes in `software-collection.data.ts`, `products/[slug]/page.tsx`, and `my-licenses/page.tsx` | All 5 product titles end cleanly once in `\| FiveStore` (e.g. `PharmaPro — نظام إدارة الصيدليات والمخزون ونقاط البيع \| FiveStore`) | **RESOLVED** |

### Updated Final Decision
# **DECISION: GO (Post-Hardening Verified)**
- **0 P0 issues, 0 P1 issues, 0 unresolved visual/SEO/quote P2 blockers.**
- Ready for controlled commercial launch via the supported Quote Request + Official WhatsApp workflow upon separate explicit user approval to merge into `main` and deploy.

---

## 1. Executive Summary

An independent, read-only verification was executed against `feat/fivecode-software-collection` (local production build `next start -p 3000`, backend Vitest suite, Git diff & secret scan, visual inspection of all 20 WebP assets, 16-route HTTP/SEO inspection, Playwright verification, Lighthouse lab audits, and read-only Production health/security checks).

- **Technical, Functional, and Security Integrity:** **STRONG PASS.** Zero P0 and zero P1 issues were found. All 3 Phase 1 missing P1 routes and all 5 Phase 2 FiveCode Software Collection pages render cleanly, backend regression tests pass `31/31`, TypeScript and scoped ESLint pass with `0` errors, production build compiles `192/192` pages, private R2 storage remains isolated, Admin RBAC rejects unauthorized requests (`HTTP 401`), and unauthorized order access is blocked (`HTTP 403`).
- **Commercial Honesty:** **PASS.** Monthly SaaS, Annual SaaS, and Lifetime Source Code models are presented without fabricated prices, fake recurring checkout, fake live demos, or fake ratings. Quote requests target the real backend contract (`POST /api/v1/public/store/quotes`), and WhatsApp contact is dynamically fetched from official store settings (`GET /api/v1/public/store/settings`).
- **Independent Findings Requiring Attention (Non-Blocking P2/P3):** Direct visual inspection of the 5 AI-generated hero images uncovered visible AI text artifacts in 3 hero images (`pharmapro/hero.webp`, `attendpro/hero.webp`, `tutorpro/hero.webp`). Additionally, `/FiveStore/my-licenses` currently lacks `robots: noindex, nofollow`, and mobile LCP on product pages is `4.93s` (`69/100`) due to global root-layout JS/AdSense overhead (while Desktop Performance is `94–99/100` with `CLS 0.000`).

---

## 2. Final Decision

# **DECISION: GO**
*(Ready for a **controlled commercial launch** using only the currently supported Quote Request & WhatsApp workflow. This verdict does **NOT** authorize deployment or merging into `main`. Before merging to `main`, resolving P2-1 and P2-2 is strongly recommended for maximum brand polish and SEO hygiene.)*

---

## 3. Git & Release Integrity

| Check | Evidence / Result | Status |
|---|---|---|
| Current branch | `feat/fivecode-software-collection` | **PASS** |
| `HEAD` commit | `af313c784fd123d91b5c7d155aad3c5b2d97bc5a` | **PASS** |
| `main` commit (untouched) | `d262e3383d596c54fe80e93c3eaa95330e5e0fe7` | **PASS** |
| Rollback tag `phase1-p1-route-recovery` | Points to `680d9f21ec35928dbe27179581e52d5053c9fc19` | **PASS** |
| Commits ahead of `main` | 3 clean logical commits (`680d9f2`, `44175c0`, `af313c7`) | **PASS** |
| Diff summary (`main..HEAD`) | 37 files changed: **30 Added**, **7 Modified**, **0 Deleted** | **PASS** |
| Dependency / `package.json` changes | **0** | **PASS** |
| Config / Prisma / Env changes | **0** | **PASS** |
| Secret & hardcoded WhatsApp scan on `git diff main..HEAD` | `AKIA*=0`, `R2_PRIVATE_SECRET=0`, `201156807072=0`, `wa.me/[0-9]{8,}=0`, `BEGIN PRIVATE KEY=0`, `sk_live_=0`, `password=0` | **PASS** |
| Working tree hygiene | Pre-existing modified `backend/dist/*.js` (7 compiled files) and untracked historical `docs/*.md`, `backend/scripts/`, `tools/` outside branch commits | **NOTE (P3-3)** |

---

## 4. Storefront Route Audit (All 16 Routes)

Verified against local production server (`http://localhost:3000`, Next.js 16.3.6):

| Route | HTTP | Canonical | Robots | JSON-LD | Notes / Verdict |
|---|---:|---|---|---:|---|
| `/FiveStore` | 200 | `.../FiveStore` | `index, follow` | 4 | **PASS** — Renders 5 collection cards + dynamic DB sections |
| `/FiveStore/products` | 200 | `.../FiveStore/products` | `index, follow` | 4 | **PASS** — Filterable collection + `StoreCatalogExplorer` |
| `/FiveStore/products/pharmapro` | 200 | `.../products/pharmapro` | `index, follow` | 8 | **PASS** — Unique title, canonical, JSON-LD, 0 broken images |
| `/FiveStore/products/clinicflow` | 200 | `.../products/clinicflow` | `index, follow` | 8 | **PASS** — Unique title, canonical, JSON-LD, 0 broken images |
| `/FiveStore/products/gymmaster` | 200 | `.../products/gymmaster` | `index, follow` | 8 | **PASS** — Unique title, canonical, JSON-LD, 0 broken images |
| `/FiveStore/products/attendpro` | 200 | `.../products/attendpro` | `index, follow` | 8 | **PASS** — Unique title, canonical, JSON-LD, 0 broken images |
| `/FiveStore/products/tutorpro` | 200 | `.../products/tutorpro` | `index, follow` | 8 | **PASS** — Unique title, canonical, JSON-LD, 0 broken images |
| `/FiveStore/product/pharmapro` | 200 (streamed redirect) | — | — | — | **PASS (Info)** — Browser redirects cleanly to `/FiveStore/products/pharmapro` |
| `/FiveStore/category/[slug]` (invalid) | 200 (streamed 404) | — | `noindex` | 4 | **PASS** — Renders localized 404 page; valid DB category verified in Phase 1 |
| `/FiveStore/cart` | 200 | — | `noindex, nofollow` | 4 | **PASS** |
| `/FiveStore/checkout` | 200 | — | `noindex, nofollow` | 4 | **PASS** |
| `/FiveStore/my-downloads` | 200 | — | `noindex, nofollow` | 4 | **PASS** |
| `/FiveStore/my-licenses` | 200 | — | **`index, follow`** | 4 | **P2-2** — Missing `noindex, nofollow` on private customer route |
| `/FiveStore/order/track` | 200 | — | `noindex, nofollow` | 4 | **PASS** |
| `/FiveStore/order/success/[orderNumber]` | 200 | — | `noindex, nofollow` | 4 | **PASS** — Safe unauthorized lock message, zero PII leak |
| `/FiveStore/admin` | 200 | — | `noindex, nofollow` | 4 | **PASS** — Client auth guard + Backend `HTTP 401` RBAC |

---

## 5. Product-by-Product Visual Audit & 20-Asset Quality Table

All 20 assets exist under `frontend/public/images/fivestore/<product>/` as optimized WebP files (~914 KB total). **Provenance distinction:** 5 `hero.webp` images were generated via AI `image-generator` -> Sharp WebP; 15 UI images (`thumbnail.webp`, `dashboard-mockup.webp`, `features-showcase.webp`) were rendered from bespoke product-specific vector UI compositions via Sharp after `gemini-3.1-flash-image` returned `HTTP 503`.

| Product | Asset | Provenance | Dimensions | Format | Size (KB) | Independent Visual Quality Assessment | Verdict |
|---|---|---|---:|---|---:|---|---|
| PharmaPro | `hero.webp` | AI -> Sharp | 1600×900 | WebP | 49.6 | Clean medical blue/teal composition, **but** expiry pills literally read `"Clean"`/`"Amber"` and POS card shows `"Total $1.00"` | **P2-1** |
| PharmaPro | `thumbnail.webp` | Vector -> Sharp | 800×600 | WebP | 31.3 | Crisp clinical grid, legible at card size, zero gibberish | **PASS** |
| PharmaPro | `dashboard-mockup.webp` | Vector -> Sharp | 1600×1000 | WebP | 64.2 | Sharp pharmacy sidebar, KPIs, chart, batch expiry table, labeled `CONCEPTUAL PREVIEW` | **PASS** |
| PharmaPro | `features-showcase.webp` | Vector -> Sharp | 1400×900 | WebP | 54.3 | Clean 2×2 clinical bento cards, strong hierarchy | **PASS** |
| ClinicFlow | `hero.webp` | AI -> Sharp | 1600×900 | WebP | 45.6 | Serene pearl/cyan healthcare composition, crisp legible text (`ClinicFlow`, `Doctor Availability`, `Dr. Maya Lin`) | **PASS** |
| ClinicFlow | `thumbnail.webp` | Vector -> Sharp | 800×600 | WebP | 26.8 | Airy layered appointment schedule + blue pulse card | **PASS** |
| ClinicFlow | `dashboard-mockup.webp` | Vector -> Sharp | 1600×1000 | WebP | 50.3 | Distinct top-nav layout, weekly doctor calendar, waiting room queue | **PASS** |
| ClinicFlow | `features-showcase.webp` | Vector -> Sharp | 1400×900 | WebP | 64.6 | Distinct asymmetric editorial layout, clean typography | **PASS** |
| GymMaster | `hero.webp` | AI -> Sharp | 1600×900 | WebP | 85.9 | High-energy dark charcoal/orange/lime studio visual; crisp headline KPIs, minor micro-text artifacts on tiny trainer sub-captions | **PASS (minor P3)** |
| GymMaster | `thumbnail.webp` | Vector -> Sharp | 800×600 | WebP | 24.3 | Bold dark athletic cover with concentric orange/lime active ring | **PASS** |
| GymMaster | `dashboard-mockup.webp` | Vector -> Sharp | 1600×1000 | WebP | 47.4 | Dark-mode athletic command center, hourly pulse bars, renewal monitor | **PASS** |
| GymMaster | `features-showcase.webp` | Vector -> Sharp | 1400×900 | WebP | 41.6 | Sharp dark matte bento cards with orange/lime accents | **PASS** |
| AttendPro | `hero.webp` | AI -> Sharp | 1600×900 | WebP | 64.7 | Clean corporate navy/indigo isometric layout, **but** visible garbled AI text (`Core Houre`, `Employee attendlon`, `Maetemine tngneemoger`) | **P2-1** |
| AttendPro | `thumbnail.webp` | Vector -> Sharp | 800×600 | WebP | 22.6 | Structured corporate navy/indigo attendance matrix | **PASS** |
| AttendPro | `dashboard-mockup.webp` | Vector -> Sharp | 1600×1000 | WebP | 54.5 | Crisp corporate HR console, shift matrix, leave approvals, check-in ledger | **PASS** |
| AttendPro | `features-showcase.webp` | Vector -> Sharp | 1400×900 | WebP | 36.9 | Distinct 4-column Swiss corporate layout | **PASS** |
| TutorPro | `hero.webp` | AI -> Sharp | 1600×900 | WebP | 46.1 | Modern violet/blue EdTech glow, **but** prominent garbled lesson text (`Learning Soacher`, `Rsinny twosis`, `Full Monur!`, `Unhatag`) | **P2-1** |
| TutorPro | `thumbnail.webp` | Vector -> Sharp | 800×600 | WebP | 25.3 | Friendly violet/blue modular study group cards + mastery ring | **PASS** |
| TutorPro | `dashboard-mockup.webp` | Vector -> Sharp | 1600×1000 | WebP | 61.5 | Distinct violet-blue gradient sidebar, weekly timetable, mastery scores | **PASS** |
| TutorPro | `features-showcase.webp` | Vector -> Sharp | 1400×900 | WebP | 59.4 | Friendly modular EdTech bento showcase | **PASS** |

---

## 6. Commercial Accuracy Audit

Inspected `software-collection.data.ts`, `SoftwareProductDetailView.tsx`, `SoftwareCollectionSection.tsx`, and `SoftwareQuoteModal.tsx`:
- **No fabricated prices, discounts, recurring checkout, live demos, or fake ratings:** Verified. All 3 options (`MONTHLY_SAAS`, `ANNUAL_SAAS`, `LIFETIME_SOURCE_CODE`) explicitly display `"تواصل معنا لمعرفة السعر"` / `"Contact us for pricing"` and state that automated recurring checkout and instant source-code delivery are not active.
- **Conceptual UI Disclaimer:** Explicitly displayed in both the Hero section and Dashboard Preview section of all 5 product pages.
- **CTA Inventory:**
  - Hero Primary CTA → Opens `SoftwareQuoteModal` (pre-selected to product + `ANNUAL_SAAS`).
  - Hero Secondary CTA (`#pricing-models`) → Smooth-scrolls to commercial model comparison.
  - Hero / Modal / Final WhatsApp CTA → Dynamically builds `https://wa.me/<official_number>?text=...` ONLY when `whatsappNumber` is returned by `GET /api/v1/public/store/settings` (verified live on Production: `PROD_SETTINGS_HAS_WHATSAPP=True`). Hidden gracefully if unavailable.
  - Pricing Card CTAs (3 per page) → Open `SoftwareQuoteModal` pre-selected to `MONTHLY_SAAS`, `ANNUAL_SAAS`, or `LIFETIME_SOURCE_CODE`.
  - Collection Card CTAs → Navigate to `/FiveStore/products/<slug>` or open `SoftwareQuoteModal`.

---

## 7. Quote Request Integration (`POST /api/v1/public/store/quotes`)

- **Backend Schema Alignment (`backend/src/modules/store/quotes/quote.validation.ts`):** Verified exact match on `productId` (`null`), `customerName` (min 2), `customerEmail` (valid email), `customerPhone` (`^[+0-9\s()-]{8,30}$`), `customerCountry` (min 2), `requirements` (min 10, structured multi-line with product name + preferred model + notes), and `budgetRange`.
- **Frontend UX (`SoftwareQuoteModal.tsx`):** Verified accessible dialog (`role="dialog"`, `aria-modal="true"`, Escape & backdrop close), duplicate-submission lock (`submitGuardRef`), loading spinner, success state with `quoteNumber`, error alert, and Arabic/English validation messages (confirmed live in Playwright).
- **Live DB Write Test:** **NOT VERIFIED in this read-only audit** (strictly prohibited from creating DB records on Staging or Production during audit).

---

## 8. Security Audit (Non-Destructive & Read-Only Production Checks)

| Control | Evidence | Status |
|---|---|---|
| Production API Health | `GET https://api.khamsaprogramming.com/api/v1/health` → `HTTP 200` | **PASS** |
| Production Admin Endpoint Protection | `GET https://api.khamsaprogramming.com/api/v1/admin/store/products` (unauth) → `HTTP 401` | **PASS** |
| Production Order Protection | `GET https://api.khamsaprogramming.com/api/v1/public/store/orders/FC-2026-999999` (unauth) → `HTTP 403` | **PASS** |
| Production Pagination Fix | `GET https://api.khamsaprogramming.com/api/v1/public/store/products` → `{"page":1,"limit":12,"total":0,"totalPages":1,"hasNextPage":false,"hasPreviousPage":false}` | **PASS** |
| R2 Credential Isolation | `tests/r2-credential-isolation.test.ts` → **6/6 PASS** | **PASS** |
| Phase 11 Security & RBAC | `tests/phase11-1-security.test.ts` → **16/16 PASS** | **PASS** |
| Client-side XSS / Secrets | No unsafe user-HTML injection (`dangerouslySetInnerHTML` used strictly on static `JSON.stringify` JSON-LD); zero credentials in frontend bundle or diff | **PASS** |

---

## 9. SEO Audit

- **Sitemap (`/sitemap.xml`):** Verified exact count `= 1` for each of `pharmapro`, `clinicflow`, `gymmaster`, `attendpro`, `tutorpro`. Verified `SITEMAP_HAS_ORDER_SUCCESS=False` and `SITEMAP_HAS_ADMIN=False`.
- **Canonical URLs & Structured Data:** All 5 product pages emit exact self-referencing canonical URLs, `robots: index, follow`, `twitter:card=summary_large_image`, `BreadcrumbList`, and `SoftwareApplication` JSON-LD (no fake ratings or prices).
- **Internal Links:** `LEGACY_SINGULAR_LINKS=0` across `frontend/src/`.
- **SEO Findings:**
  - **P2-2:** `/FiveStore/my-licenses` emits `robots=index, follow` instead of `noindex, nofollow`.
  - **P3-1:** Global root `og:image` (`og-image.png`) appears before the product-specific `hero.webp` `og:image` tag.
  - **P3-2:** Title template appends `| FiveStore` to titles already ending in `| FiveCode Store`.

---

## 10. Performance Audit (Actual Lighthouse Measurements)

Measured on **2026-12-04** against local production build (`http://localhost:3000`, Next.js 16.3.6) via `technical-seo` MCP `run_lighthouse`:

| Page | Profile | Performance | SEO | LCP | CLS | TBT | Top Bottleneck |
|---|---|---:|---:|---:|---:|---:|---|
| `/FiveStore` | Desktop | **96/100** | **100/100** | 1.22s | 0.000 | 0ms | — |
| `/FiveStore/products` | Desktop | **99/100** | **100/100** | 0.98s | 0.000 | 0ms | — |
| `/FiveStore/products/pharmapro` | Desktop | **98/100** | **92/100** | 0.96s | 0.000 | 0ms | Unused JS (~130ms) |
| `/FiveStore/products/pharmapro` | Mobile | **69/100** | **92/100** | 4.93s | 0.000 | 409ms | Unused JS (~580ms) from root layout / AdSense |
| `/FiveStore/products/gymmaster` | Desktop | **94/100** | **92/100** | 1.49s | 0.004 | 0ms | Unused JS (~180ms) |
| `/FiveStore/products/tutorpro` | Desktop | **98/100** | **92/100** | 0.97s | 0.000 | 0ms | Unused JS (~130ms) |

*Note: Lighthouse numeric Accessibility and Best Practices category scores are not returned by the `technical-seo` MCP `run_lighthouse` wrapper and are therefore marked `NOT VERIFIED via Lighthouse` (accessibility was verified via DOM semantics and Playwright instead).*

---

## 11. Responsive & Accessibility Audit

- **Viewports verified (`390×844`, `768×1024`, `1024×768`, `1440×900`):** `overflowX: false` on all 4 breakpoints (`385<=390`, `762<=768`, `1018<=1024`).
- **RTL & LTR:** Both Arabic (`dir="rtl"`) and English (`dir="ltr"`) toggle cleanly with matching chevron/arrow directionality and localized labels.
- **Accessibility:** Semantic `<nav>`, `<section>`, `<article>`, `<h1>`–`<h3>` hierarchy, `role="dialog"`, `aria-modal="true"`, `aria-pressed`, `role="alert"`, visible `focus-visible` rings, and localized `alt` attributes on all 20 images.

---

## 12. Independent Regression Test Results

| Suite | Result | Baseline Comparison |
|---|---|---|
| Frontend `npx tsc --noEmit` | **PASS** (Exit 0) | Matches baseline |
| Frontend Scoped ESLint | **PASS** (Exit 0) | Matches baseline |
| Frontend `npm run build` | **PASS** (192/192 pages) | Matches baseline |
| Backend `tests/store.test.ts` | **7/7 PASS** | Matches baseline |
| Backend `tests/phase12-integration.test.ts` | **2/2 PASS** | Matches baseline |
| Backend `tests/phase11-1-security.test.ts` | **16/16 PASS** | Matches baseline |
| Backend `tests/r2-credential-isolation.test.ts` | **6/6 PASS** | Matches baseline |
| **Total Backend Vitest** | **31/31 PASS** | **Matches 31/31 baseline** |

---

## 13. Consolidated Issues List (P0 / P1 / P2 / P3)

- **P0 (Critical):** None (`0`).
- **P1 (High):** None (`0`).
- **P2 (Medium):**
  1. **P2-1 (Visual Polish):** `pharmapro/hero.webp`, `attendpro/hero.webp`, and `tutorpro/hero.webp` contain visible AI-generated text artifacts (`"Clean"/"Amber"` + `"Total $1.00"`, `"Core Houre"/"Employee attendlon"`, `"Learning Soacher"/"Full Monur!"`).
  2. **P2-2 (SEO Privacy):** `frontend/src/app/FiveStore/(storefront)/my-licenses/page.tsx` lacks `robots: { index: false, follow: false }`.
  3. **P2-3 (Mobile Performance):** Mobile LCP `4.93s` (`69/100`) on product detail pages due to global root-layout JavaScript & AdSense script loading (~580ms unused JS).
  4. **P2-4 (Unverified in Read-Only Audit):** Live Staging DB write through `SoftwareQuoteModal` → `POST /api/v1/public/store/quotes` was not executed to preserve read-only audit rules.
- **P3 (Low):**
  1. **P3-1:** Inherited global `og:image` (`og-image.png`) appears before the product's `hero.webp` `og:image` tag.
  2. **P3-2:** Title suffix duplication (`| FiveCode Store | FiveStore`).
  3. **P3-3:** Pre-existing untracked docs/scripts and modified `backend/dist/` in local working tree (not part of branch commits).

---

## 14. Exact Remediation Steps (Recommended Before Merging to `main`)

1. **Fix P2-1:** Replace `pharmapro/hero.webp`, `attendpro/hero.webp`, and `tutorpro/hero.webp` with crisp, zero-artifact hero visuals (either clean vector/Sharp renders matching the quality of the other 15 assets or re-generated AI images verified free of garbled text and `$1.00`).
2. **Fix P2-2:** Add `robots: { index: false, follow: false }` to `frontend/src/app/FiveStore/(storefront)/my-licenses/page.tsx`.
3. **Fix P3-1 & P3-2:** Remove `| FiveCode Store` from product `seo.title` strings (letting the layout template append `| FiveStore` once) and ensure product `openGraph.images` overrides inherited root OG image cleanly.
4. **Optional Post-Launch (P2-3):** Defer AdSense script loading on `/FiveStore` routes to improve Mobile LCP from `4.93s` toward `< 2.5s`.

---

## 15. Launch Prerequisites & Rollback Plan

### Launch Prerequisites (Separate Explicit Approval Required)
1. Decide whether to apply the quick P2-1 + P2-2 polish commit on `feat/fivecode-software-collection` first (recommended).
2. Explicitly approve merging `feat/fivecode-software-collection` into `main` and pushing to `origin` (triggers Vercel frontend deployment; no backend or DB changes needed).
3. Perform one controlled smoke check on live `https://www.khamsaprogramming.com/FiveStore` and `/FiveStore/products/pharmapro` post-deploy.

### Rollback Plan
- **Rollback Phase 2 only (keep Phase 1):** `git reset --hard phase1-p1-route-recovery` on `feat/fivecode-software-collection`.
- **Rollback Production after a future Vercel deploy:** Instant 1-click rollback in Vercel to deployment `C5RxVyZwSwpSqmzLGxJNkVhg7DUj` (`main` @ `d262e33`).
