SaleEarn — mobile and performance update (16 December 2026)

DEPLOYMENT
1. Back up the existing website and database before uploading.
2. Extract this ZIP and upload the CONTENTS of the site folder to the current website root, retaining CNAME, the assets folder, SEO pages, and all product pages.
3. This package is not deployed automatically. Use the existing GitHub Pages/hosting workflow. The HTTPS saleearn.com host check remains in place.
4. After deploying, close old website/PWA tabs and reload so the updated service worker takes control.

WHAT CHANGED
- The seller chat’s “Explore updates” panel and feature-guide preview have clearer surfaces, readable content, stronger browser-preview framing, improved navigation, and responsive spacing.
- Light/dark preview states are supported. Reduced-motion settings remain respected.
- The homepage no longer uses document.open/document.write to render its full application shell. Supabase setup now follows the shell, while the Cashfree SDK loads only when checkout starts.
- Large optional enhancements are deferred, static product/category pages prioritize their first visible image, and service-worker installation no longer pre-downloads large optional scripts.
- The duplicate 404 wrapper has been replaced with a compact responsive error page and clear marketplace recovery links.

TESTING AND LIMITATIONS
- Chromium QA at 1440px desktop and 390px mobile for updates, feature-guide, and dark mode. No viewport overflow or runtime errors in the tested panel states.
- Static pages, HTML structure, and script syntax were checked locally. Live authentication, backend, checkout, notifications, and real mobile keyboard behavior still need staging/production verification.
- Lighthouse 90+ remains a goal, not a guaranteed score. Verify the live deployment with PageSpeed/Lighthouse because hosting, cache headers, Supabase/CDN latency, and device/network settings affect the result.

STOREFRONT TEMPLATE REFRESH
- Refreshed all seven ready-made storefront designs plus the customizable template with distinct typography, colour, product layouts, and moving CSS backgrounds. Motion respects reduced-motion settings.
- Reworked the preview for phone widths, including the actual preview dialog, so seller names and controls wrap cleanly instead of colliding.
- Added seller and per-product buyer-rating summaries using real review records only. Stores without reviews show “No reviews yet”; no score is fabricated. Product, follower, sales, and creator-score details remain visible.
- Template previews were visually checked in Chromium at 1440px desktop and 390px mobile, including modal, dark, vivid, and no-review states. The page itself must still be deployed through the hosting workflow above.

DIRECT-LINK REFRESH FIX
- Known application-only URLs now recover through GitHub Pages’ 404 page and restore the original path, query, and fragment before the app renders. This fixes refreshes such as /seller-dashboard/store-page-design without hiding genuine unknown-page 404s.
- Upload the updated 404.html, index.html, service-worker.js, and assets/js/saleearn-routes.js together. The change is not live until the updated site is redeployed.

RESPONSIVE UI CLEANUP (17 December 2026)
- Reduced excess spacing in marketplace, seller storefront, product detail, seller dashboard, and product-entry layouts while keeping prices in their original content flow.
- Seller storefront product cards now stack at phone widths instead of squeezing multiple products into narrow columns. Empty seller metadata no longer reserves blank space.
- Product trust notes are styled as plain details. Long marketplace, seller, category-helper, and product-description copy can expand/collapse with small black, un-underlined More/Less text controls.
- Product titles and custom tags are title-cased as they are edited or added. The help chat now retains the open conversation when closed and reopened; refreshing the page starts a fresh chat.
- Local Chromium checks covered key marketplace, seller-storefront, product-detail, My Products, Add Product, and chat states at phone widths, plus desktop marketplace/storefront layouts. Syntax and HTML parsing checks passed. Live backend/auth/payment flows still require staging verification.

PRODUCT PROMOTION CHOOSER (17 December 2026)
- Approved live products in My Products now offer a Promote action with Website, Instagram, and YouTube choices. Website opens the existing ad campaign with that product preselected.
- Instagram now opens ChatAutoDM (https://www.chatautodm.com/ref/H56US3WZ) with a four-step comment-to-DM guide: connect an Instagram Business/Creator account, choose a post and keyword, write the DM and add the product link, then test and turn the automation on. Each step has an explicitly labeled example preview; these are illustrations, not screenshots of ChatAutoDM. My Products cards pass the selected product into the preview, which adapts its image, category, price and sample copy for Courses, Reel Content Pack, Editing Assets, Templates, Games, or another digital product. The Promote action is available on eligible live product cards; drafts and recycled items are not promoted. Account connection and automation setup happen on ChatAutoDM, not inside Sale Earn. The guide can switch between English and Hindi and remembers the choice on this device.
- The YouTube guide remains available, now with a clear example preview for every step. Sale Earn itself does not connect Instagram or send DMs.
- YouTube guide covers organic product-link sharing and optional YouTube Promote ads. The ads option requires a budget.
- Verified the channel chooser, guide navigation, selected-product ad handoff, external links, mobile and desktop layout, and no horizontal overflow in local Chromium. This UI does not itself connect Instagram or send DMs.
