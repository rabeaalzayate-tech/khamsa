# FiveCode Store — Complete Purchase Flow, WhatsApp Payment & Customer Purchases Report

**Date:** 2026-12-04  
**Scope:** End-to-End Shopping Cart, Checkout, WhatsApp Payment, Payment Proof Review, Order Tracking, Customer Purchases Hub, Admin Payment Review & In-App Notification Architecture (NO SMTP)  
**Status:** Verified Locally & on Isolated Staging (`u180961711_khamsa_staging`) — Ready for Controlled Release

---

## 1. System Architecture Summary

FiveCode Store reuses and completes the production-hardened e-commerce architecture without disrupting the Educational Platform (`/`), Quote Request system (`/FiveStore/products/*` → `/FiveStore/admin/quotes`), or existing database schema:

- **Storefront & Cart:** Persistent client cart (`CartContext.tsx`, `CartDrawer.tsx`, `/FiveStore/cart`) with currency-isolation enforcement (cannot mix `EGP` and `USD` in the same cart/order) and server-side price validation (`POST /api/v1/public/store/orders/validate`).
- **Checkout & Guest Order Security:** `POST /api/v1/public/store/orders/checkout` creates the order in `PENDING` / `AWAITING_PAYMENT` state, calculates all prices strictly server-side from database records, and issues a `HttpOnly`, `SameSite`, `Secure` guest session cookie (`fc_guest_<orderNumber>`). Raw access tokens are **never** exposed in JSON responses.
- **WhatsApp Payment & Proof Submission:** After checkout, customers are redirected to `/FiveStore/order/success/[orderNumber]` with a pre-filled WhatsApp click-to-chat message (plus manual copy fallback) and an inline **Payment Proof Submission** form (`POST /api/v1/public/store/orders/:orderNumber/payment-proof`) that transitions the order to `UNDER_REVIEW` / `PAYMENT_UNDER_REVIEW`. Customers can **never** self-mark an order `PAID`.
- **Admin Payment Approval & Entitlements:** Admins review orders and payment references in `/FiveStore/admin/orders` (with currency filter, review queue toggle, and inline Confirm/Reject actions) and `/FiveStore/admin/orders/[id]`. Confirming payment (`POST /api/v1/admin/store/payments/orders/:orderId/confirm`) runs in an atomic Prisma `$transaction` (`maxWait: 10000, timeout: 15000`), enforces `409 Conflict` against double confirmation, increments product sales count, unlocks `StoreDownload` entitlements (Private R2 Signed URLs), and issues `SoftwareLicense` keys where applicable.
- **Customer Purchases & Tracking Hub:** Customers view all orders, submit payment references, track status transitions, and download purchased digital files (strictly after `PAID`) from `/FiveStore/account`, `/FiveStore/account/purchases`, `/FiveStore/orders/track`, `/FiveStore/my-downloads`, and `/FiveStore/my-licenses`.

---

## 2. Database Schema Verification

**Zero Prisma schema migrations were required.** The existing Production & Staging schema (`backend/prisma/schema.prisma`) already supports the complete purchase lifecycle:

| Model / Enum | Purpose |
|---|---|
| `StoreOrder` | Order header, server-calculated totals (`subtotalMinor`, `discountMinor`, `totalMinor`), `currency` (`EGP`/`USD`), `paymentStatus`, `orderStatus`, hashed guest access token & single-use claim code |
| `StoreOrderItem` | Immutable purchase snapshot (`unitPriceMinor`, `discountMinor`, `totalMinor`, `snapshot`, `selectedDeliveryType`, `installationStatus`) |
| `StorePayment` | Payment method (`WHATSAPP`, `MANUAL_TRANSFER`, etc.), `status` (`PENDING`, `UNDER_REVIEW`, `PAID`, `FAILED`, `REFUNDED`), customer `reference`, `notes`, `verifiedById`, `verifiedAt` |
| `StoreOrderActivity` | Full audit trail (`ORDER_CREATED`, `PAYMENT_PROOF_SUBMITTED`, `PAYMENT_CONFIRMED`, `PAYMENT_REJECTED`, etc.) |
| `StoreDownload` | Per-order, per-product Private R2 download entitlement (`isActive`, `downloadCount`, `downloadLimit`, `expiresAt`) |
| `SoftwareLicense` | Hashed license keys & activation tracking provisioned upon `PAID` |

---

## 3. Backend Implementation Summary

### New & Updated Files
- [order-notification.service.ts](file:///d:/khamsa/backend/src/modules/store/orders/order-notification.service.ts) — **NO SMTP / Extensible Channel Architecture**: defines `OrderNotificationChannel` (`registerChannel()`) with `InAppOrderNotificationChannel` active by default. Zero `nodemailer` / email calls in the order lifecycle; future channels (WhatsApp Business API, Push, or Email) can be plugged in without changing order or payment services.
- [order.validation.ts](file:///d:/khamsa/backend/src/modules/store/orders/order.validation.ts) — Added `submitPaymentProofSchema` (`paymentMethod?`, `reference` 3–255 chars, `notes?`) and `currency` (`EGP`/`USD`) filter in `listAdminOrdersQuerySchema`.
- [order.service.ts](file:///d:/khamsa/backend/src/modules/store/orders/order.service.ts) — Added:
  - `submitPaymentProof(orderId, dto)` with atomic `$transaction` (`PENDING` → `UNDER_REVIEW` / `PAYMENT_UNDER_REVIEW`), blocking `PAID`, `CANCELLED`, and `REFUNDED` orders.
  - `getAdminOrderNotifications(limit)` returning live counters (`unreadCount`, `newOrdersCount`, `awaitingPaymentReviewCount`) and structured in-app notifications whose `isActionRequired` flag automatically flips to `false` once Admin reviews the order.
  - Safe `payments` projection in `listOrdersByGuestCookies` and `getAuthorizedCustomerOrder`.
  - `currency` filter and latest `payments` summary in `listAdminOrders`.
  - Hardened interactive Prisma `$transaction` timeout (`maxWait: 10000, timeout: 15000`) to prevent remote MySQL `P2028` timeouts.
- [order.controller.ts](file:///d:/khamsa/backend/src/modules/store/orders/order.controller.ts) & [order.routes.ts](file:///d:/khamsa/backend/src/modules/store/orders/order.routes.ts) — Exposed `POST /api/v1/public/store/orders/:orderNumber/payment-proof` and `GET /api/v1/admin/store/orders/notifications`.
- [payment.service.ts](file:///d:/khamsa/backend/src/modules/store/payments/payment.service.ts) — Wired `orderNotificationService.notifyPaymentConfirmed` & `notifyPaymentRejected` (in-app channel) after atomic `$transaction` resolves, with `15s` transaction timeout.

---

## 4. Frontend Implementation Summary

### Storefront & Customer Hub
- [order.utils.ts](file:///d:/khamsa/frontend/src/features/store/orders/order.utils.ts) — Extended `CustomerOrder` with typed `payments` and `downloads` summaries.
- [store.api.ts](file:///d:/khamsa/frontend/src/lib/api/store.api.ts) — Added `storeApi.submitPaymentProof(orderNumber, payload)`.
- [OrderSuccessClient.tsx](file:///d:/khamsa/frontend/src/features/store/components/OrderSuccessClient.tsx) — Added inline **Payment Proof Submission** panel when `PENDING`/`FAILED`, review status card when `UNDER_REVIEW`, and direct CTA to `/FiveStore/account/purchases` when `PAID`.
- [CustomerPurchasesClient.tsx](file:///d:/khamsa/frontend/src/features/store/components/CustomerPurchasesClient.tsx) — Unified customer purchases dashboard showing summary metrics, filter tabs (`الكل`, `مكتمل / جاهز`, `قيد الانتظار`), inline payment proof submission, WhatsApp follow-up CTA, explicit locked notice before payment, and Private R2 Signed URL download buttons unlocked strictly when `paymentStatus === 'PAID'`.
- [account/page.tsx](file:///d:/khamsa/frontend/src/app/FiveStore/(storefront)/account/page.tsx) & [account/purchases/page.tsx](file:///d:/khamsa/frontend/src/app/FiveStore/(storefront)/account/purchases/page.tsx) — Customer Account & Purchases routes (`noindex, nofollow`).
- [orders/track/page.tsx](file:///d:/khamsa/frontend/src/app/FiveStore/(storefront)/orders/track/page.tsx) — Canonical order tracking route (`noindex, nofollow`, alongside `/FiveStore/order/track`).
- [StoreHeader.tsx](file:///d:/khamsa/frontend/src/features/store/components/StoreHeader.tsx) — Added `مشترياتي وحسابي` (`/FiveStore/account/purchases`) and `تتبع طلباتي` (`/FiveStore/orders/track`) to desktop portal menu and mobile drawer.

### Admin Orders Payment Review & In-App Notification Center
- [store-admin.api.ts](file:///d:/khamsa/frontend/src/lib/api/store-admin.api.ts) — Added `currency` filter parameter, `payments` summary on `AdminOrderSummary`, and `getOrderNotifications()`.
- [AdminNotificationsBell.tsx](file:///d:/khamsa/frontend/src/features/store/components/admin/AdminNotificationsBell.tsx) & [StoreAdminShell.tsx](file:///d:/khamsa/frontend/src/features/store/components/admin/StoreAdminShell.tsx) — Live Admin Notification Bell in the top bar showing unread counters (new orders + payment proofs awaiting review), status badges (`بانتظار المراجعة` vs `تمت المراجعة`), and direct order links.
- [admin/orders/page.tsx](file:///d:/khamsa/frontend/src/app/FiveStore/(admin)/admin/orders/page.tsx) — Added `EGP`/`USD` currency filter, one-click `طلبات بانتظار مراجعة الدفع` toggle, latest payment reference display, one-click **WhatsApp customer contact** button, and inline **Confirm** / **Reject** payment buttons that immediately refresh notifications.

---

## 5. Verification & Test Evidence

| Verification Suite | Environment | Result |
|---|---|---|
| Backend TypeScript Build (`tsc`) | Local | **PASS** (0 errors) |
| Backend Vitest (`store`, `phase12-integration`, `phase11-1-security`, `r2-credential-isolation`) | Local | **PASS** (4 files, **31/31 tests passed**) |
| Staging E2E Purchase Lifecycle (11 assertions: validate → checkout → block unpaid download `403` → submit proof `UNDER_REVIEW` → `my-orders` → admin filter → admin confirm `PAID` → block double confirm `409` → unlock download `200` → admin reject `FAILED/CANCELLED` → block proof on cancelled `400` + full DB cleanup) | Remote Staging DB (`u180961711_khamsa_staging`) | **PASS** (11/11 checks passed, 0 residual rows) |
| Frontend `next typegen` + `tsc --noEmit` + `next build` | Local | **PASS** (196/196 routes built cleanly) |
| Frontend Scoped ESLint (all 10 modified/created files) | Local | **PASS** (0 errors, 0 warnings) |

---

## 6. Security & Commercial Safeguards Confirmed

- **Zero Client-Side Price Trust:** Checkout recalculates all totals from database product records.
- **Zero Mixed-Currency Orders:** `EGP` and `USD` cannot be mixed in a single order; Admin Analytics and Admin Orders filter keep them strictly separated.
- **Zero Self-Approval:** Customers can only transition unpaid orders to `UNDER_REVIEW`; only authenticated `ADMIN` users can transition to `PAID`.
- **Zero Pre-Payment File Leakage:** `/public/store/downloads/list` and `/generate` return `403 Forbidden` until `paymentStatus === 'PAID'`.
- **Idempotency & Concurrency:** Double payment confirmation returns `409 Conflict`; Prisma interactive transactions hardened to `15s` timeout for remote MariaDB reliability.
- **Production Safety:** No database migrations (`prisma db push`) or test orders were executed against Production (`u180961711_khamsa_cms`).
