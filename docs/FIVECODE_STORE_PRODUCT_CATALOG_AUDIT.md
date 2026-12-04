# FiveCode Store — Product & Services Catalog Audit

**Date:** 2026-12-04  
**Scope:** Complete inventory of existing Production DB records and live Storefront Showcase offerings (Read-Only Audit — zero modifications to Production).

---

## 1. Production Database Inventory (`u180961711_khamsa_cms`)

| Table / Endpoint | Live Count | Status |
|---|---:|---|
| `StoreCategory` (`GET /public/store/categories`) | **0** | Empty — requires at least 1 active category before publishing DB products |
| `StoreProduct` (`GET /public/store/products`) | **0** | Empty — no fixed-price digital products or templates published yet |
| Draft / Archived / Custom-Quote DB Products | **0** | None currently stored in Production `StoreProduct` |

---

## 2. Live Storefront Showcase Catalog (`FiveCode Software Collection`)

Source: [software-collection.data.ts](file:///d:/khamsa/frontend/src/features/store/software-collection/software-collection.data.ts)  
All 5 systems are currently published on `/FiveStore` and `/FiveStore/products/[slug]` as **Conceptual UI Previews / Quote-Only (`CUSTOM_QUOTE`)** across 3 commercial tiers (Monthly SaaS, Annual SaaS, Lifetime Source Code License):

| # | Product Name | Arabic Name | Slug | Category | Core Modules (8 each) | Current Sales Mode |
|---|---|---|---|---|---|---|
| 1 | **PharmaPro** | فارما برو — نظام إدارة الصيدليات | `pharmapro` | أنظمة إدارة الصيدليات | المخزون الدوائي، تتبع الصلاحية، POS، الموردين، النواقص، تقارير المبيعات، المشتريات، لوحة الأداء | Quote-Only (`CUSTOM_QUOTE`) |
| 2 | **ClinicFlow** | كلينيك فلو — نظام إدارة العيادات | `clinicflow` | أنظمة إدارة العيادات | المرضى، المواعيد، الأطباء، السجلات الطبية، الفواتير، تحليلات العيادة، سجل الزيارات، لوحة الإدارة | Quote-Only (`CUSTOM_QUOTE`) |
| 3 | **GymMaster** | جيم ماستر — نظام إدارة الصالات الرياضية | `gymmaster` | أنظمة الصالات الرياضية | العضويات، الحضور، المدربين، الاشتراكات، المدفوعات، ملفات الأعضاء، التحليلات، تنبيهات الانتهاء | Quote-Only (`CUSTOM_QUOTE`) |
| 4 | **AttendPro** | أتند برو — نظام حضور الموظفين والموارد البشرية | `attendpro` | أنظمة الموارد البشرية والحضور | الموظفين، الحضور والانصراف، التتبع، الغياب، الإجازات، الورديات، تقارير HR، تحليلات القوى العاملة | Quote-Only (`CUSTOM_QUOTE`) |
| 5 | **TutorPro** | تيوتر برو — نظام إدارة الدروس الخصوصية والمراكز التعليمية | `tutorpro` | أنظمة المراكز التعليمية | الطلاب، المعلمين، الجداول، المجموعات، الحضور، متابعة المدفوعات، تقدم الطلاب، التقارير التعليمية | Quote-Only (`CUSTOM_QUOTE`) |

---

## 3. Audit Conclusions

1. **Zero Duplicate Services:** No duplicate products exist in either Production DB or the storefront showcase.
2. **No Fixed-Price Cart Products Yet:** Because `StoreProduct` on Production currently has `0` rows, the Cart & Checkout flow cannot be used by customers until the owner approves the pricing table below and publishes the desired products into Production DB with real deliverables attached to `khamsa-store-private`.
3. **Database Schema Note:** The current Prisma schema (`StoreOrder`) is strictly designed for real orders and does **not** include a `DraftSales` or `ImportPreview` table. Therefore, initial draft sales records are maintained in an independent review document ([FIVECODE_STORE_INITIAL_SALES_DRAFT.md](file:///d:/khamsa/docs/FIVECODE_STORE_INITIAL_SALES_DRAFT.md)) and are **not** inserted into Production revenue tables.
