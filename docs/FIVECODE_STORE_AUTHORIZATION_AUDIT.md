# FiveCode Store — Complete Authentication & Authorization Audit

**Date:** 2026-12-04  
**Scope:** Full RBAC, Resource Ownership, IDOR Prevention, Payment Authorization, Private R2 Download Security & Session Hardening  
**Production Safety:** Zero changes made to Production database (`u180961711_khamsa_cms`); all tests executed locally and against isolated Staging (`u180961711_khamsa_staging`).

---

## 1. Executive Summary

A full code-level and HTTP-level security audit was performed across all FiveCode Store Backend APIs, authentication middlewares, Prisma services, Private R2 storage handlers, and Frontend route guards.

- **Existing Strengths Verified:**
  - All sensitive financial/admin endpoints (`/admin/store/orders`, `/payments`, `/downloads`, `/settings`, `/analytics`, `/customers`, `/licenses`, `/versions`, `/quotes`, `/admin/users`) enforce `authenticate` + `authorize(UserRole.ADMIN)`.
  - Customer/Guest order access uses CSPRNG 32-byte tokens stored as HMAC-SHA256 hashes (`timingSafeEqual`) inside `HttpOnly`, `Secure`, `SameSite`, `__Host-`-prefixed cookies (`__Host-fc_guest_<orderNumber>` in production). Raw tokens are never returned in JSON responses or URLs.
  - Private R2 downloads use 120-second presigned URLs (`PrivateStorageService`), enforce `paymentStatus === 'PAID'`, check active/expiry/download-limit guards, and never leak R2 object keys or credentials.
  - All state-changing public store endpoints enforce `verifyStoreCsrfOrigin` (Origin/Referer/Sec-Fetch-Site validation) and dedicated rate limiters (`storeCheckoutLimiter`, `storeDownloadLimiter`, `storeTrackingLimiter`, `storeLicenseLimiter`, `authLimiter`).
  - Frontend Axios client uses `withCredentials: true` (HttpOnly cookies) with zero `localStorage` token storage.

---

## 2. Vulnerabilities Discovered & Remediated

| # | Severity | Finding | Root Cause | Remediation Applied |
|---|---|---|---|---|
| 1 | **HIGH** | **`EDITOR` Privilege Escalation on Product Pricing & Publishing** | `POST /admin/store/products` and `PATCH /admin/store/products/:id` allowed `EDITOR` while `StoreProductService` blindly applied `status`, `originalPriceMinor`, `salePriceMinor`, `currency`, `discountEndsAt`, and `maxLicenses` — bypassing the `ADMIN`-only `/publish` endpoint. | Enforced service-layer RBAC in [product.service.ts](file:///d:/khamsa/backend/src/modules/store/products/product.service.ts) & [product.controller.ts](file:///d:/khamsa/backend/src/modules/store/products/product.controller.ts): `EDITOR` is strictly blocked (`403 Forbidden`) from creating/updating products to `PUBLISHED`/`ARCHIVED` or altering any pricing, currency, discount-end, or license-cap fields. |
| 2 | **MEDIUM** | **Deactivated or Demoted User Retained Access Until Access Token Expiry (up to 15 min)** | [auth.middleware.ts](file:///d:/khamsa/backend/src/middlewares/auth.middleware.ts) trusted JWT claims without checking live `user.isActive` or current `user.role` in the database. | Upgraded `authenticate` middleware to verify live `user.isActive` and sync `req.user.role` from the database on every authenticated request, blocking deactivated accounts immediately with `403 Forbidden`. |
| 3 | **MEDIUM** | **Missing Payment Amount / Currency Match Guard on Confirmation** | `StorePaymentService.confirmPayment` confirmed the latest payment record without explicitly verifying `latestPayment.amountMinor === order.totalMinor && latestPayment.currency === order.currency`. | Added strict amount and currency equality verification in [payment.service.ts](file:///d:/khamsa/backend/src/modules/store/payments/payment.service.ts) returning `400 Bad Request` on mismatch. |

---

## 3. Ownership & IDOR Verification

- **Orders (`/public/store/orders/:orderNumber`, `/my-orders`, `/:orderNumber/payment-proof`):** Ownership is resolved strictly from verified `HttpOnly` guest cookies (`authenticateGuestOrder` / `extractAllGuestCookieEntries`). Customer A's cookie cannot read, submit payment proof for, or download Customer B's order (`403 Forbidden`).
- **Downloads (`/public/store/downloads/list`, `/generate`):** Strictly bound to the verified `orderId`, `paymentStatus === 'PAID'`, `productId` present in `order.downloads`, `isActive === true`, unexpired `expiresAt`, and `downloadCount < downloadLimit`.
- **Licenses (`/public/store/licenses/my-licenses`, `/:id/rotate-key`):** Verified against `orderIds` derived from valid guest order cookies; rotating another customer's license returns `403 Forbidden`.
- **Versions (`/public/store/versions/product/:productId/:versionId/download`):** Verified against valid guest order cookies AND an active `SoftwareLicense` for that `productId`.

---

## 4. Modified Files

- [backend/src/middlewares/auth.middleware.ts](file:///d:/khamsa/backend/src/middlewares/auth.middleware.ts)
- [backend/src/modules/store/products/product.controller.ts](file:///d:/khamsa/backend/src/modules/store/products/product.controller.ts)
- [backend/src/modules/store/products/product.service.ts](file:///d:/khamsa/backend/src/modules/store/products/product.service.ts)
- [backend/src/modules/store/payments/payment.service.ts](file:///d:/khamsa/backend/src/modules/store/payments/payment.service.ts)
- [backend/tests/store-rbac-security.test.ts](file:///d:/khamsa/backend/tests/store-rbac-security.test.ts)

---

## 5. Deployment Status & Residual Risks

- **Local & Staging Status:** All fixes and 39/39 automated security tests pass; Staging E2E verified on `u180961711_khamsa_staging`.
- **Production Deployment Status:** Committed locally on `main`; awaiting explicit user confirmation before `git push origin main`.
- **Documented Future Enhancement (Non-Blocking):** Customers currently authenticate to orders via secure per-order `HttpOnly` guest cookies (and single-use Admin-issued claim codes for cross-device recovery). If a full email/password `CUSTOMER` account registration flow is desired later, it should reuse the existing `User` / JWT infrastructure with a dedicated `CUSTOMER` enum value and `userId` FK on `StoreOrder` tested via Staging migration first.
