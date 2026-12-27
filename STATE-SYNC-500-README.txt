SaleEarn: state sync HTTP 500 — 20 December 2026

What was changed in this package
- Coalesces ordinary state saves for 1.5 seconds (up to 4 seconds under continuous changes), reducing repeated full-JSON UPDATEs. Explicit transaction flushes can still run immediately when the server is healthy.
- Transaction flushes now respect an existing retry delay or paused sync instead of clearing it after errors. Pending changes remain in local storage / the existing account-scoped retry journal; a local save is NOT confirmation of a successful cloud save or payment.
- Service worker cache changed from v59 to v60.
- The conditional updated_at comparison, conflict/merge logic, database permissions, and security policies have not been bypassed or weakened.

Important: HTTP 500 is a server-side failure. This static-site package cannot inspect or fix the live Supabase database. The screenshot/error URL does not include the server's response body and does not prove the precise cause. The earlier archive mentions a statement timeout, but that needs verification for this specific request. These frontend changes reduce load and repeated retries; they do not guarantee the 500 is resolved.

Next steps
1. Back up the live site and deploy the complete contents of site/ to the web root. Reload after the new service worker activates. Keep any tabs with unsynced changes open; do not clear site data.
2. In browser DevTools > Network, select the failed saleearn_app_state request. Note the request method, time, HTTP status and redacted response body (message/code/details). Do not share authorization headers, JWTs, API keys, customer data or the JSON state.
3. At that same time check Supabase Dashboard > Logs > Postgres and API for the corresponding error and request. Inspect timeouts, locks, triggers, RLS policies and JSON row size as indicated by the actual error. A timeout, an RLS/trigger error, and resource exhaustion need different fixes.
4. Have the database owner investigate and fix the confirmed server issue after backup and testing. Do not blindly change RLS, raise statement timeouts, disable triggers, or replace conditional writes with unconditional updates.
5. After backend repair and deployment, while signed in, run saleEarnSyncStatus() in DevTools. If paused, retry explicitly with await saleEarnRetrySync(), then verify pending is false and changes survive a reload and a second session. If pending is true, keep the tab and browser storage intact and investigate; it is not saved to cloud yet. Test buyer, seller and admin flows, including concurrent edits.
