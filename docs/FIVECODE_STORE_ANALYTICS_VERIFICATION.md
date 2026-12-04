# FiveCode Store — Vercel Web Analytics & GA4/GTM Verification

**Date:** 2026-12-04  
**Vercel Project:** `khamsa-web`  
**Production Domain:** `https://www.khamsaprogramming.com`

---

## 1. Pre-Change Inspection Findings
- **Package Installed:** `@vercel/analytics` `^2.0.1` already present in `frontend/package.json` (line 22).
- **Import & Mounting:** `import { Analytics } from '@vercel/analytics/next';` mounted **once** in root `frontend/src/app/layout.tsx` (line 262), covering both the educational site (`/`, `/articles`, `/frontend`, `/academy`, `/videos`) and `/FiveStore` without duplication.
- **Root Cause of Prior `HTTP 404`:** Vercel Web Analytics injects its runtime script proxy (`/_vercel/insights/script.js` / obfuscated chunk path) during a fresh Production build **after** Web Analytics is enabled in the Vercel Dashboard. Deployments built prior to enablement return `404` for the script endpoint.
- **GA4 / GTM & Custom Events Architecture:**
  - GA4 (`G-69ERC50LB1`) and GTM (`GTM-PCT67FXD`) remain active with `strategy="lazyOnload"` in `frontend/src/app/layout.tsx`.
  - Custom FiveStore conversion events (`view_software_product`, `click_whatsapp`, `open_quote_modal`, `submit_quote_request`) continue firing PII-free via `window.dataLayer` / `gtag` (no Pro Vercel plan upgrade required).

---

## 2. Validation & Live Verification
*(Updated automatically upon completion of post-push live verification.)*
