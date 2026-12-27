Sale Earn — admin usability update (partial implementation)

This is a source package, not a deployed website. Back up the current site and database, deploy to staging first, and use the existing deployment workflow to upload the contents of site/. Do not replace a production site without testing.

Implemented in this package
- Manager directory: bounded scrolling and manager-name buttons that open the existing manager report. Existing server pagination and permissions remain unchanged.
- Recycle bin: store-name links, store-name search, existing scroll and individual restore/delete flows. Unknown store names are explicitly marked unavailable.
- Admin actions: search, action icons, readable names where present, and recorded action details.
- Seller Growth and Ranking: store-name buttons and scrollable lists; growth counts shown with the name.
- Risk Center: KPI drill-down, nested signal/event detail, evidence, and a fixed Scan button. A scan date is no longer presented as a recorded incident date. Signals remain advisory.
- Warning reports and seller Products Sold lists: independent scrolling.
- Reviews: existing review moderation and review insights are shown together; details added to each review. Legacy routes remain available.
- Emergency Controls: existing Security report cards are also shown there, and the separate sidebar entry is removed. Existing switches remain unchanged.
- Withdrawals: expandable Money Integrity Check and drill-down for pending/paid/cancelled requests. Sales & Earnings seller list can be expanded/collapsed.

Important limitations / remaining work
- This is NOT the full requested 18-point implementation. In particular: bulk permanent Delete All, new server-enforced emergency controls, full manager account/seller creation details, all Overview and Withdrawal KPI drilldowns, Collab Requests scrolling, richer seller/manager reports, and all cross-section navigation still require work and live-data validation.
- The existing server API must enforce authorization, security switches and safe product deletion; frontend-only switches do not establish server-side enforcement. Do not add a bulk-delete action until it atomically verifies that each product is still deleted, prevents accidental irreversible removal, handles partial failures, and writes a durable audit log.
- Report content is limited to fields present in existing client state. Unknown names/dates are not invented. The audit list may be limited by the existing app's 300-entry retention; this change does not add server history.
- Browser tests used local sample data with offline/mock integrations at desktop 1280px and mobile 390px. The actual site was loaded locally under an intercepted saleearn.com URL, with external services blocked. Authentication, real Supabase data/RLS, payments, persistence, manager API, destructive actions, deployment, and every requested interaction have NOT been verified.
- Test real data and permissions on staging, especially risk reports, moderation, emergency switches, seller links, and withdrawals. Test at desktop and mobile sizes before deployment.
