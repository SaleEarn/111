SaleEarn UI refinement update

Implemented:
- Refined the desktop header spacing and dark-theme control contrast; corrected
  the cart button to a consistent 46px square with a clear 24px icon.
- Kept the live header-search recommendations and Marketplace search routing.
- Kept the seller-dashboard quick action that opens the storefront designer.
- Kept the dashboard storefront panel hide/restore control and the related
  storefront-design action in “Make your next sale easier.”
- Improved dark-theme readability for dashboard metrics, quick actions, chart
  empty states, seller profile stats, and the featured storefront card.
- Reordered public seller pages so seller identity and stats appear before the
  featured banner, and made the Featured view active by default when a store
  has a featured product.
- Kept the seller avatar circular and removed the redundant legacy banner.

Verification:
- Checked executable inline JavaScript and modified JavaScript syntax.
- Smoke-tested 25 public, marketplace, account, seller, and seller-dashboard
  routes in dark mode; no browser-console or page errors were found.
- Verified 390px mobile width with no horizontal page overflow.
- Verified the cart icon sizing, seller quick action, and dashboard panel
  hide/restore behavior in a local browser.
- Inspected the key home, marketplace, product, cart, seller, and dashboard
  screens in dark mode.

This update is in the supplied project files; it has not been deployed.