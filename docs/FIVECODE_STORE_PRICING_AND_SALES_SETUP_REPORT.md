# FiveCode Store — Pricing Proposal & Staging Sales Setup Report

**Date:** 2026-12-04  
**Production Write Status:** **PENDING OWNER APPROVAL** (Zero writes made to Production `u180961711_khamsa_cms`)  
**Staging QA Status:** **PASSED** (`u180961711_khamsa_staging` — 10 test orders verified & cleaned up)

---

## 1. Proposed Pricing Table (For Owner Review Before Saving to Production)

Pricing is calibrated to the **Egyptian market (EGP)** for local clinics/pharmacies/gyms/centers and the **International/Gulf market (USD)** for cross-border buyers.  
**Rule:** `EGP` and `USD` are never mixed in the same order.

### A. Lifetime Source Code License (شراء لمرة واحدة — مناسب للبيع الفوري بعد رفع الملف على R2 أو عرض سعر للتخصيص)

| المنتج | الوصف المختصر | السعر الأصلي (EGP) | السعر بعد الخصم (EGP) | السعر المقترح (USD) | نوع التسليم | ملف رقمي (R2)؟ | البيع الفوري أم عرض سعر؟ |
|---|---|---:|---:|---:|---|---|---|
| **PharmaPro** (`pharmapro`) | نظام إدارة الصيدليات والمخزون والصلاحية ونقاط البيع (8 وحدات) | 15,000 EGP | 12,000 EGP | $349 (خصم: $279) | `INSTANT_DOWNLOAD` + `LICENSE_ACTIVATION` | نعم (`.zip`) | بيع فوري للكود الجاهز / عرض سعر للتخصيص والتركيب |
| **ClinicFlow** (`clinicflow`) | نظام إدارة العيادات والمرضى والمواعيد والسجلات والفواتير (8 وحدات) | 14,000 EGP | 11,000 EGP | $329 (خصم: $259) | `INSTANT_DOWNLOAD` + `LICENSE_ACTIVATION` | نعم (`.zip`) | بيع فوري للكود الجاهز / عرض سعر للتخصيص |
| **GymMaster** (`gymmaster`) | نظام إدارة الصالات الرياضية والعضويات والمدربين والحضور (8 وحدات) | 12,000 EGP | 9,500 EGP | $279 (خصم: $219) | `INSTANT_DOWNLOAD` + `LICENSE_ACTIVATION` | نعم (`.zip`) | بيع فوري للكود الجاهز / عرض سعر للتخصيص |
| **AttendPro** (`attendpro`) | نظام حضور الموظفين والورديات والإجازات وتقارير HR (8 وحدات) | 11,000 EGP | 8,500 EGP | $259 (خصم: $199) | `INSTANT_DOWNLOAD` + `LICENSE_ACTIVATION` | نعم (`.zip`) | بيع فوري للكود الجاهز / عرض سعر للتخصيص |
| **TutorPro** (`tutorpro`) | نظام إدارة الدروس الخصوصية والمراكز التعليمية والطلاب (8 وحدات) | 10,000 EGP | 7,500 EGP | $229 (خصم: $179) | `INSTANT_DOWNLOAD` + `LICENSE_ACTIVATION` | نعم (`.zip`) | بيع فوري للكود الجاهز / عرض سعر للتخصيص |

### B. SaaS Subscription Tiers (اشتراك شهري / سنوي — مستضاف)

| المنتج | اشتراك شهري (EGP / USD) | اشتراك سنوي (EGP / USD) | نوع التسليم | ملاحظة |
|---|---:|---:|---|---|
| **PharmaPro** | 750 EGP / $25 | 6,000 EGP / $220 | `CUSTOM_QUOTE` / `INSTALLATION_SERVICE` | يتطلب إعداد استضافة وقاعدة بيانات — لا يحتاج ملف تنزيل |
| **ClinicFlow** | 700 EGP / $22 | 5,500 EGP / $199 | `CUSTOM_QUOTE` / `INSTALLATION_SERVICE` | يتطلب إعداد استضافة |
| **GymMaster** | 650 EGP / $19 | 5,000 EGP / $179 | `CUSTOM_QUOTE` / `INSTALLATION_SERVICE` | يتطلب إعداد استضافة |
| **AttendPro** | 600 EGP / $19 | 4,500 EGP / $169 | `CUSTOM_QUOTE` / `INSTALLATION_SERVICE` | يتطلب إعداد استضافة |
| **TutorPro** | 550 EGP / $17 | 4,000 EGP / $149 | `CUSTOM_QUOTE` / `INSTALLATION_SERVICE` | يتطلب إعداد استضافة |

**سبب التسعير:**
- الأنظمة الخمسة عبارة عن أنظمة أعمال كاملة (8 وحدات وظيفية لكل نظام)، لذا تسعير رخصة الكود المصدري بين `7,500 – 12,000 EGP` (بعد الخصم) تنافسي جداً مقارنة بتكلفة التطوير المخصص في السوق المصري (`40,000 – 120,000+ EGP`) ومناسب للشراء الفوري عبر واتساب/إنستاباي.

---

## 2. Approved & Saved Prices Status

- **Production Database (`u180961711_khamsa_cms`):** **0 prices saved yet** — awaiting your explicit approval of the pricing table above (and confirmation of which products have real `.zip` deliverables ready for `khamsa-store-private`).

---

## 3. Staging 10-Order Test Results (`u180961711_khamsa_staging`)

Executed 10 clearly labeled `TEST DATA` orders (`Test Customer 01` through `Test Customer 10`) on isolated Staging DB covering all 5 lifecycle states (`2 PENDING`, `2 UNDER_REVIEW`, `3 PAID`, `2 FAILED`, `1 CANCELLED`):

| Verification Metric | Expected | Actual on Staging | Status |
|---|---:|---:|---|
| Total Seeded Orders (`GET /admin/store/orders`) | 10 | **10** | **PASS** |
| Filter `paymentStatus=UNDER_REVIEW` | 2 | **2** | **PASS** |
| Filter `paymentStatus=PAID&currency=EGP` | 3 | **3** | **PASS** |
| Admin In-App Notifications (`GET /admin/store/orders/notifications`) | `unreadCount: 4` (`2 new + 2 review`) | **`unreadCount: 4` (`2 new + 2 review`)** | **PASS** |
| Admin Analytics (`GET /admin/store/analytics?period=30d&currency=EGP`) | `paidOrders: 3`, `rejectedOrders: 2`, `EGP: 30,500 EGP`, `USD: 0` | **`paidOrders: 3`, `rejectedOrders: 2`, `EGP: 3,050,000 minor (30,500 EGP)`, `USD: 0`** | **PASS** |
| Post-Test Staging Cleanup | 0 residual test rows | **All 10 test orders, 5 temp products & temp category deleted** | **PASS** |

---

## 4. Production Status & Items Requiring Owner Approval

1. **Production Status:** Clean & untouched (`0` fake orders, `0` fake revenue, `0` schema migrations).
2. **Decisions Needed From You Before Writing to Production:**
   - **اعتماد جدول الأسعار** أعلاه (أو تعديل أي سعر تريده).
   - **تحديد العملة الأساسية للكتالوج الأول** (`EGP` أو إنشاء نسخ منفصلة لـ `USD`).
   - **تحديد أي المنتجات جاهزة بملف `.zip` فعلي للرفع على `khamsa-store-private`** (المنتج الذي لا يملك ملفاً جاهزاً يُفضّل إبقاءه `CUSTOM_QUOTE` حتى يجهز ملفه).

**Related Reports:**
- [FIVECODE_STORE_PRODUCT_CATALOG_AUDIT.md](file:///d:/khamsa/docs/FIVECODE_STORE_PRODUCT_CATALOG_AUDIT.md)
- [FIVECODE_STORE_INITIAL_SALES_DRAFT.md](file:///d:/khamsa/docs/FIVECODE_STORE_INITIAL_SALES_DRAFT.md)
