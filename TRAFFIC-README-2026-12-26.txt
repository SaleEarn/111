SaleEarn product traffic: accurate counts with fewer backend requests

What this ZIP changes
- Product-card impressions count when the shared product card is at least 50% visible for one continuous second while the tab is foregrounded. A product is counted once per product per route visit.
- Product clicks count product-detail page opens, including direct links and reloads. Cart/save actions are excluded. These are event counts, not unique people.
- Events stay in sessionStorage and are sent in batches of up to 100. The client waits up to 25 seconds while active, flushes sooner at 100 events, and flushes when the page is hidden or closed. The queue is capped at 400. Retries reuse the same batch UUID and back off from 60 seconds to 15 minutes.
- The backend accepts up to 100 events per batch, rejects malformed events, rate-limits each address to 100 requests per 5-minute bucket, ignores inactive/missing products, and aggregates totals rather than storing every view/click.
- Seller totals require an authenticated session and filter with auth.uid() against products.seller_id. Direct access to traffic tables is revoked; product seller_id is indexed.
- The connected project already has an hourly pg_cron cleanup job for old rate-limit buckets and batch receipts; this optimization did not change its retention policy. The receipt table stores request IDs only, not event payloads. The dashboard report is cached in memory for 60 seconds and does not poll.

Live Supabase check
- Connected project: SaleEarn-India. The live products.id / seller_id / status types match the SQL assumptions.
- Live aggregate, batch-receipt, rate-limit tables and both RPCs were inspected. The existing hourly cleanup job is active.
- The recent log window showed traffic RPC 404s before 07:35 UTC, then successful 200 responses. The SQL setup sends a PostgREST schema reload notification; logs should be checked after deployment if any 404s return.
- Existing Supabase platform logs are managed by Supabase and cannot be erased by this ZIP. Larger client batches reduce new traffic-RPC requests/log rows; historical logs remain.

Deployment and limitations
- Backend SQL has been applied to the connected Supabase project. Deploy the contents of site/ to the existing website root from this ZIP to activate the larger client batches. GitHub was not connected or changed.
- Counts begin when tracking is active; historical events cannot be reconstructed. A browser can still lose pending events if storage is disabled or the queue fills. Public analytics can be influenced by bots despite the per-address limit.
- QA passed: Node syntax check and a mocked browser test confirmed 100 queued views are sent in one RPC. The live function limit, security-definer search path, grants, product key types, seller index and cleanup job were reviewed. A signed-in two-seller isolation test was not run, and no synthetic production events were sent.
