SaleEarn website refresh — 16 December 2026

DEPLOYMENT
1. Back up the deployed website and database before replacing files.
2. Extract this ZIP and upload the CONTENTS of the site folder to the current hosting root. Keep CNAME, the assets folder, product pages and all SEO files together.
3. This package is not published automatically. Deploy it through the existing GitHub Pages/hosting workflow.
4. After deployment, close old website/PWA tabs and reload so the updated service worker takes control.

WHAT CHANGED
- The homepage is served as normal HTML instead of being rewritten from a large JavaScript string. The official HTTPS saleearn.com host check is retained.
- The Supabase connection is warmed early and initialized after the visible shell has parsed. Cashfree is requested only when checkout is started.
- Optional homepage enhancement scripts are deferred. Static catalogue/product pages defer their enhancements, prioritize the first visible product image, and keep lower images lazy-loaded.
- The service worker no longer downloads the large editor/designer/chat enhancement scripts during installation; those assets are cached when requested.
- The duplicate multi-megabyte 404 wrapper is now a small, accessible “page not found” page with clear links back to the marketplace.
- The chat “Explore updates” carousel and feature-guide previews now use clearer light/dark browser frames, stronger text hierarchy, and a roomier mobile layout.

QA AND SCORE NOTE
- Updated chat previews were rendered in Chromium at desktop and 390px mobile widths in light and dark themes; no horizontal viewport overflow or console errors were found.
- Static HTML, image dimensions/loading attributes, script ordering, and JavaScript syntax were checked locally.
- “90+” is the target, not a certified score: Lighthouse depends on the live host, device profile, network, and Supabase/CDN response. Run Lighthouse/PageSpeed after deployment to confirm the production score. Test real sign-in, checkout, notifications, and account routes on staging before replacing the live site.

STOREFRONT TEMPLATE REFRESH
- Refreshed all seven ready-made storefront designs plus the customizable template with distinct typography, colour, product layouts, and moving CSS backgrounds. Motion respects reduced-motion settings.
- Reworked the preview for phone widths, including the actual preview dialog, so seller names and controls wrap cleanly instead of colliding.
- Added seller and per-product buyer-rating summaries using real review records only. Stores without reviews show “No reviews yet”; no score is fabricated. Product, follower, sales, and creator-score details remain visible.
- Template previews were visually checked in Chromium at 1440px desktop and 390px mobile, including modal, dark, vivid, and no-review states. The page itself must still be deployed through the hosting workflow above.

DIRECT-LINK REFRESH FIX
- Known application-only URLs now recover through GitHub Pages’ 404 page and restore the original path, query, and fragment before the app renders. This fixes refreshes such as /seller-dashboard/store-page-design without hiding genuine unknown-page 404s.
- Upload the updated 404.html, index.html, service-worker.js, and assets/js/saleearn-routes.js together. The change is not live until the updated site is redeployed.

PARTNER INSIGHTS AND REFERRAL GUIDE — 17 December 2026
- Added a “How to promote” guide beside Referral Link on the Partner Insights overview and on the Referral Link page.
- Added English/Hindi selection, simple four-step sharing instructions, a sample message with the manager’s own link, and clear user/seller counting rules.
- Refreshed the Partner Insights workspace to use more screen width, balance the summary cards, and improve sidebar, card, callout, and mobile layouts.
- Checked desktop and phone previews; no horizontal viewport overflow or console errors were found. The referral URL wraps fully on mobile.
- This is a site-file update only. Deploy through the existing hosting workflow; it is not live until the updated package is deployed.


PERFORMANCE AND MOBILE TAP FEEDBACK — 17 December 2026
- The startup overlay now clears after the app is ready at DOMContentLoaded; it no longer waits for late images and other nonessential resources.
- Reduced the global notification fallback scan from every 2 seconds to every 15 seconds, with no polling while the page is hidden. Save/render/realtime hooks still update notifications immediately.
- The product-review countdown now skips all work outside product-management routes.
- Added mobile touch-action handling to avoid delayed/double-tap clicks, removed sticky tap-blue feedback, changed the active bottom tab to the site’s purple palette, and paused decorative marquees on touch devices. Keyboard focus remains visible.
- Local Chromium QA used a 4× CPU-throttled phone viewport; the homepage remained interactive while an image request was delayed, and page navigation updated normally. This is a local test, not a claim of live-network or production-host performance.

PERFORMANCE OPTIMIZATION — 17 December 2026
- Normal page renders no longer fingerprint and tag the entire page for the closed visual editor. Full indexing runs only when edits/custom blocks require it or when the editor opens.
- Scoped the visual-editor mutation observer to the app root, avoiding unrelated page changes.
- Normalized platform configuration is reused until a new config object is loaded, avoiding repeated deep cloning during navigation and renders.
- Verified locally with Chromium at a 390×844 viewport and 4× CPU throttling: DOMContentLoaded improved from about 2.77 s to 1.58 s in this test; page transitions settled in roughly 98–294 ms. No browser errors; inline and external JavaScript syntax checks passed.
- These are local test results, not a guarantee for every device, network, or production backend. Publish the updated site folder through the existing hosting workflow, then reload the site to use the new files.

MARKETPLACE GAMES MENU FIX — 17 December 2026
- The Games subcategory list now opens only when Games is selected and hides immediately for other categories; removed the one-frame open-then-close caused by conflicting always-open and delayed-hide rules.
- Verified category switching locally across Editing Assets, Games, Courses, and Templates. Games visibility stayed correct immediately and after the next task, with no browser errors.
