# FiveCode Store — Unified Role & Permission Matrix

**Roles:** `PUBLIC / GUEST`, `CUSTOMER (Verified Order Session)`, `EDITOR`, `ADMIN`  
**Enforcement Layer:** Backend Express Middlewares (`authenticate`, `authorize`, `authenticateGuestOrder`, `verifyStoreCsrfOrigin`) + Service-Layer Ownership & Field Guards + Frontend UI Guards (`AdminOnlyGuard`).

---

## 1. Storefront & Customer Endpoints (`/api/v1/public/store/*`)

| Endpoint | Method | PUBLIC / GUEST | CUSTOMER (Owner Cookie) | CUSTOMER (Other Order) | EDITOR | ADMIN | Protection Mechanism |
|---|---|:---:|:---:|:---:|:---:|:---:|---|
| `/categories`, `/categories/:slug` | GET | Allow | Allow | Allow | Allow | Allow | Public active catalog |
| `/products`, `/featured`, `/best-sellers`, `/:slug` | GET | Allow | Allow | Allow | Allow | Allow | `PUBLISHED` products only |
| `/settings` | GET | Allow | Allow | Allow | Allow | Allow | Safe public settings only |
| `/orders/validate` | POST | Allow | Allow | Allow | Allow | Allow | Server-side price validation |
| `/orders/checkout` | POST | Allow | Allow | Allow | Allow | Allow | Rate limit + CSRF + server pricing + HttpOnly cookie |
| `/orders/my-orders` | GET | Empty `[]` | Own Orders Only | Blocked | Empty `[]` | Empty `[]` | Rate limit + CSRF + HMAC cookie verification |
| `/orders/claim` | POST | Valid Code Only | Valid Code Only | 403 | 403 | 403 | Rate limit + CSRF + atomic single-use claim code |
| `/orders/:orderNumber` | GET | 403 | Allow (Own) | 403 | 403 | 403 | Rate limit + CSRF + `authenticateGuestOrder` |
| `/orders/:orderNumber/payment-proof` | POST | 403 | Allow (`PENDING`→`UNDER_REVIEW`) | 403 | 403 | 403 | Rate limit + CSRF + `authenticateGuestOrder` (cannot set `PAID`) |
| `/downloads/list` | POST | 403 | Allow (Own + `PAID`) | 403 | 403 | 403 | Rate limit + CSRF + `authenticateGuestOrder` + `PAID` guard |
| `/downloads/generate` | POST | 403 | Allow (Own + `PAID` + limits) | 403 | 403 | 403 | Rate limit + CSRF + `authenticateGuestOrder` + R2 120s Signed URL |
| `/licenses/my-licenses` | GET | Empty `[]` | Own Licenses Only | Blocked | Empty `[]` | Empty `[]` | Rate limit + CSRF + verified order cookies |
| `/licenses/:id/rotate-key` | POST | 403 | Allow (Own Active) | 403 | 403 | 403 | Rate limit + CSRF + ownership check |
| `/versions/product/:id/:vid/download` | POST | 403 | Allow (Own Active License) | 403 | 403 | 403 | Rate limit + CSRF + cookie + active license check |
| `/quotes` | POST | Allow | Allow | Allow | Allow | Allow | Rate limit + CSRF + 60s dedupe |

---

## 2. Admin & Editorial Endpoints (`/api/v1/admin/*`)

| Endpoint Group | Methods | GUEST | CUSTOMER | EDITOR | ADMIN | Notes |
|---|---|:---:|:---:|:---:|:---:|---|
| `/admin/store/products` (list/get/duplicate) | GET, POST | 401 | 401 | Allow | Allow | Editorial access |
| `/admin/store/products` (create/update) | POST, PATCH | 401 | 401 | **Editorial Fields Only** (`403` on price/currency/publish) | Full Access | Service-layer RBAC enforced in `StoreProductService` |
| `/admin/store/products/:id/publish`, `unpublish`, `delete`, `/bulk` | PATCH, DELETE, POST | 401 | 401 | **403** | Allow | `authorize(UserRole.ADMIN)` |
| `/admin/store/categories` (list/create/update) | GET, POST, PATCH | 401 | 401 | Allow | Allow | Editorial catalog organization |
| `/admin/store/categories/:id` | DELETE | 401 | 401 | **403** | Allow | `authorize(UserRole.ADMIN)` |
| `/admin/store/orders/*` (incl. `/notifications`, `/status`, `/token/*`) | ALL | 401 | 401 | **403** | Allow | `authorize(UserRole.ADMIN)` |
| `/admin/store/payments/*` (`confirm`, `reject`, list) | ALL | 401 | 401 | **403** | Allow | `authorize(UserRole.ADMIN)` + atomic `$transaction` + amount/currency check |
| `/admin/store/downloads/*` (Private R2 upload/delete, entitlements) | ALL | 401 | 401 | **403** | Allow | `authorize(UserRole.ADMIN)` |
| `/admin/store/licenses/*` | ALL | 401 | 401 | **403** | Allow | `authorize(UserRole.ADMIN)` |
| `/admin/store/versions/*` | POST | 401 | 401 | **403** | Allow | `authorize(UserRole.ADMIN)` |
| `/admin/store/quotes/*` | GET, PATCH | 401 | 401 | **403** | Allow | `authorize(UserRole.ADMIN)` |
| `/admin/store/customers/*` | GET | 401 | 401 | **403** | Allow | `authorize(UserRole.ADMIN)` |
| `/admin/store/analytics/*` & `/dashboard/*` | GET | 401 | 401 | **403** | Allow | `authorize(UserRole.ADMIN)` (EGP & USD strictly separated) |
| `/admin/store/settings` | GET, PATCH | 401 | 401 | **403** | Allow | `authorize(UserRole.ADMIN)` |
| `/admin/users/*` | ALL | 401 | 401 | **403** | Allow | `authorize(UserRole.ADMIN)` |
