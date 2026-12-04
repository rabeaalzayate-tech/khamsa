# FiveCode Store — Pending Owner Business & Legal Decisions

**Document Date:** 2026-12-04  
**Purpose:** Lists **only** the commercial, legal, and operational decisions that cannot safely be inferred from the codebase and require explicit approval from the business owner before publishing fixed commercial guarantees or running paid sales campaigns.

---

## 1. Digital Product & Software Refund Policy
1. **Undownloaded Digital Products:** What is the exact refund window (e.g., 7 days / 14 days / no refunds after manual confirmation)?
2. **Downloaded Digital Products / Source Code:** Confirm whether refunds are strictly excluded once files are downloaded (except verified defective/corrupted files).
3. **Custom Development & Tailoring Services:** Confirm milestone payment structure (e.g., non-refundable discovery/deposit %) and cancellation rules mid-project.

## 2. FiveCode Software Collection Delivery & Pricing (PharmaPro, ClinicFlow, GymMaster, AttendPro, TutorPro)
4. **Build & Delivery Timeline:** Since the 5 systems are currently conceptual UI previews, what is the standard delivery timeline promised to the first signing customer for each system?
5. **Commercial Pricing Tiers:** Confirm baseline pricing (or starting-from range) for:
   - Monthly SaaS Access
   - Annual SaaS Access
   - Lifetime Source Code License
6. **SaaS Hosting & Maintenance Scope:** Confirm whether Monthly/Annual SaaS includes cloud hosting, SSL, automated backups, and security updates, and specify user/branch limits per tier.
7. **Live Demo Roadmap:** Confirm whether/when an interactive sandbox demo will be built for each of the 5 products.

## 3. Source Code Licensing & Support Boundaries
8. **Commercial Usage & Resale Scope:** Confirm exact license tiers:
   - Single-business / single-domain use only, OR
   - Agency / multi-client commercial license (at a higher tier).
9. **Support & Warranty SLA:** Confirm response time (e.g., 24–48 business hours via WhatsApp/email), included bug-fix warranty window (e.g., 30 / 90 days post-delivery), and whether server installation is included or billed separately.

## 4. Operational Infrastructure Actions (Owner Console Access Required)
10. **Hostinger Daily Automated Database Backups:** Verify/enable automated daily MySQL backups in Hostinger hPanel for `u180961711_khamsa_cms` (Hostinger's MCP API does not expose backup schedule toggles).
11. **Vercel Web Analytics:** Enable **Web Analytics** in the Vercel Dashboard for the production frontend project (to activate `/_vercel/insights/script.js` and eliminate the browser `404` warning) — or confirm removal of `<Analytics />` if GA4/GTM is sufficient.
12. **Admin Quote Email Notifications (`SMTP_USER`, `SMTP_PASS`, `CONTACT_RECEIVER_EMAIL`):** Verify on Hostinger Node.js environment variables that `SMTP_USER`, `SMTP_PASS`, and `CONTACT_RECEIVER_EMAIL` are populated with the live inbox where you want instant FiveStore quote alerts delivered.
