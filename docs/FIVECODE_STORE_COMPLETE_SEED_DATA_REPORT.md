# FiveCode Store — Complete Staging Seed Dataset & E2E Verification Report

**Date:** 2026-12-04  
**Environment:** Isolated Staging ONLY (`u180961711_khamsa_staging` + Private R2 Bucket `fivecode-store-staging`)  
**Production Impact:** **ZERO** (Production DB `u180961711_khamsa_cms` and Production R2 `khamsa-store-private` were never written to or modified)  
**Notification Policy:** **NO SMTP** (Zero emails or WhatsApp messages sent)

---

## 1. Seeded Dataset Summary

| Resource | Count | Notes |
|---|---:|---|
| Store Categories | **5** | `seed-pharmacy-management`, `seed-clinic-management`, `seed-gym-management`, `seed-hr-attendance`, `seed-education-centers` |
| Published Products (`INSTANT_DOWNLOAD`) | **5** | `seed-pharmapro`, `seed-clinicflow`, `seed-gymmaster`, `seed-attendpro`, `seed-tutorpro` |
| Private R2 Demo ZIP Packages (`fivecode-store-staging`) | **5** | Real ZIP archives (`README.md`, `PRODUCT_OVERVIEW.md`, `INSTALLATION_GUIDE.md`, `sample-config.json`, `demo-assets/preview-manifest.json`), clearly marked as Staging Demo Packages |
| Arabic Test Customers | **10** | Non-colliding `@demo.khamsa.local` emails & dummy `+201099900001..10` numbers |
| Realistic Seed Orders (`FC-SEED-2026-0001..10`) | **10** | Tagged `[SEED_DATA]` in `notes` & `internalNotes` across 15 distinct days |
| Staging Staff Accounts | **2** | `staging-admin@demo.khamsa.local` (`ADMIN`) & `staging-editor@demo.khamsa.local` (`EDITOR`) |

---

## 2. Seeded Orders Breakdown & Demo Revenue

| Status | Count | Order Numbers |
|---|---:|---|
| `PENDING` (`AWAITING_PAYMENT`) | **2** | `FC-SEED-2026-0001`, `FC-SEED-2026-0002` |
| `UNDER_REVIEW` (`PAYMENT_UNDER_REVIEW`) | **2** | `FC-SEED-2026-0003`, `FC-SEED-2026-0004` |
| `PAID` (`COMPLETED` / `PROCESSING`) | **3** | `FC-SEED-2026-0005` (12,000 EGP), `FC-SEED-2026-0006` (11,000 EGP), `FC-SEED-2026-0007` (7,500 EGP) |
| `FAILED` (`CANCELLED`) | **2** | `FC-SEED-2026-0008`, `FC-SEED-2026-0009` |
| `CANCELLED` (`PENDING`) | **1** | `FC-SEED-2026-0010` |
| **Total Seeded Orders** | **10** | — |

- **Total Demo Paid Revenue (EGP):** **30,500 EGP** (`3,050,000` minor units)
- **Total Demo Paid Revenue (USD):** **0 USD** (strictly separated; zero EGP/USD mixing)
- **Active Unread Admin Notifications:** **4** (`2` new orders + `2` payment proofs awaiting review)

---

## 3. Private R2 Upload, SHA-256 & Signed URL Verification (`fivecode-store-staging`)

| Product | Product ID | File Size (Bytes) | SHA-256 | Signed URL Download (120s TTL) |
|---|---|---:|---|---|
| `seed-pharmapro` | `1ef5018a-c80f-4ffa-84d6-6f15647de0f6` | 1,539 | `f06c3511...59cf9de` | **PASS (HTTP 200 + SHA-256 Match)** |
| `seed-clinicflow` | `caca9d1b-29fc-4a49-b4cc-4e8b7686d606` | 1,491 | `8f93aeac...c207e62` | **PASS (HTTP 200 + SHA-256 Match)** |
| `seed-gymmaster` | `9874762f-4f22-4307-b7cd-67fc080abdf0` | 1,508 | `b170174e...889a694` | **PASS (HTTP 200 + SHA-256 Match)** |
| `seed-attendpro` | `aaef89ad-5150-4a6d-8b85-e20acaa9e224` | 1,478 | `fa2af53c...da5b1c07` | **PASS (HTTP 200 + SHA-256 Match)** |
| `seed-tutorpro` | `b301e4b1-240e-45eb-bb62-f788b9308089` | 1,484 | `5322cc54...67cc95c` | **PASS (HTTP 200 + SHA-256 Match)** |

---

## 4. Full 12-Step Live Playwright E2E Verification (Customer + Admin)

Executed live in Chromium against `http://localhost:3000` connected to Staging Backend (`http://localhost:5050/api/v1` → `u180961711_khamsa_staging` + `fivecode-store-staging`):

| Step | Action | Result |
|---:|---|---|
| 1–2 | Browse `/FiveStore/products` | **PASS** — 5 categories & 5 `أضف للسلة` buttons rendered |
| 3 | Click `أضف للسلة` on `TutorPro` | **PASS** — Header badge updated to `السلة 1` |
| 4 | Open `/FiveStore/cart` & increment qty (`1 → 2`) | **PASS** — Live backend price validation succeeded (`hasValidationError: false`) |
| 5–6 | Fill `/FiveStore/checkout` & submit order | **PASS** — Created `FC-2026-000001`, cleared cart (`0`), redirected to `/FiveStore/order/success/FC-2026-000001` |
| 7 | Submit Payment Proof (`INSTAPAY-PW-2026`) | **PASS** — Order transitioned to `UNDER_REVIEW` (`قيد مراجعة الدفع`) |
| 8 | Verify `/FiveStore/account/purchases` before approval | **PASS** — Order visible with `قيد مراجعة الدفع` banner; download strictly locked |
| 9–10 | Login as Staging Admin → `/FiveStore/admin/orders` → Confirm Payment | **PASS** — All 10 seeded orders + `FC-2026-000001` + `INSTAPAY-PW-2026` visible; Notification Bell showed `5` unread; clicked `تأكيد` |
| 11–12 | Return to `/FiveStore/account/purchases` | **PASS** — Green `تم تأكيد الدفع بنجاح` banner visible + `seed-tutorpro-demo-v1.0.0.zip` download button unlocked (0 console errors) |

*(The extra Playwright order `FC-2026-000001` was cleaned up immediately afterward so Staging retains the exact 10 seeded orders.)*

---

## 5. RBAC & Security Verification Summary

Verified via **39/39 passing Vitest tests** (`store-rbac-security.test.ts` + `store.test.ts` + `phase11-1-security.test.ts` + `phase12-integration.test.ts` + `r2-credential-isolation.test.ts`):
- Guest blocked (`401`) from all Admin endpoints and redirected to `/login` in browser.
- Customer blocked (`401`/`403`) from self-approving `PAID`, accessing other customers' orders/downloads (IDOR), or downloading before `PAID`.
- Editor blocked (`403`) from payment approval, order management, settings, quotes, users, product pricing edits, and product publishing.
- Admin payment confirmation enforces amount/currency match (`400`), atomic transaction, and double-confirm protection (`409`).

---

## 6. Seed Data IDs Manifest & Safe Cleanup Instructions

### Seed Scripts
- **Idempotent Seed Script:** [seed-staging-demo.ts](file:///d:/khamsa/backend/scripts/seed-staging-demo.ts) (verified repeatable with 0 duplicates).
- **Safe Cleanup Script:** [cleanup-staging-demo.ts](file:///d:/khamsa/backend/scripts/cleanup-staging-demo.ts) (strictly locked to `u180961711_khamsa_staging` + `fivecode-store-staging`; deletes ONLY `FC-SEED-2026-*` orders, `seed-*` products/categories, their Staging R2 ZIPs, and `@demo.khamsa.local` staff accounts).

### How to Clean Up Staging Seed Data Anytime
```powershell
Set-Location d:\khamsa\backend
npx tsx scripts/cleanup-staging-demo.ts
```

### Seeded Record IDs
- **Staff:** `047eaacb-b970-457c-85a9-9688d906276d` (Admin), `ad3191a3-455f-4742-8dc5-6b77bc52f95a` (Editor)
- **Categories:** `458eeeb9-0c18-4f67-8dd9-5a3953a48d6a`, `792448e3-3693-4c6a-8d41-a8dc5e1296a6`, `f1826fb7-bf92-4274-b74b-f9b74a7d323e`, `11b26c97-3ee6-45f6-97af-8b78a9d9856d`, `8c4d654d-91c7-41ac-8411-303debba933c`
- **Products:** `1ef5018a-c80f-4ffa-84d6-6f15647de0f6`, `caca9d1b-29fc-4a49-b4cc-4e8b7686d606`, `9874762f-4f22-4307-b7cd-67fc080abdf0`, `aaef89ad-5150-4a6d-8b85-e20acaa9e224`, `b301e4b1-240e-45eb-bb62-f788b9308089`
- **Orders (`FC-SEED-2026-0001..0010`):** `699bf6d9-2ba4-4c38-b8bc-7d32074a159a`, `517b450a-ec2c-4b32-bd58-a6bb3555ce50`, `a3aa336f-768f-4601-aecd-ee027b29d49a`, `2f8afb2b-90a0-4562-b82a-fd3840303f17`, `a2f79ed8-2db9-430c-83f3-95f0cfc3d20e`, `f86c16e1-c098-4c6c-8f9c-76d8ec10847f`, `ef72eefa-ea87-4da6-957d-d43e45e201b2`, `0bd6684d-61b0-4111-82c8-2670a0509fa2`, `6803774a-3ed1-4fd7-b59c-571d4596de66`, `46b9f544-5f3d-495b-b7d3-ec8ece1e3aa9`
