/* SaleEarn install shell: network-first navigation; no marketplace/API caching. */
const CACHE_NAME = 'saleearn-shell-v72';
// Keep install light: optional editor/designer/chat enhancements are cached on first use.
const SHELL_ASSETS = ['/assets/js/saleearn-seller-mobile-20261221.css?v=2', '/', '/manifest.webmanifest', '/updates.json', '/icon-192.png', '/icon-512.png', '/favicon.png', '/assets/js/saleearn-refresh.css?v=20261227-notifications3', '/assets/js/saleearn-mobile-refinement.css?v=20261216-performance1', '/assets/js/saleearn-mobile-refinement.js?v=20261216-performance1', '/assets/js/saleearn-routes.js?v=20261223-short-url2', '/assets/js/saleearn-interaction-performance.css?v=20261217-1', '/assets/js/saleearn-product-promotion.css?v=20261223-telegram2', '/assets/js/saleearn-product-promotion.js?v=20261223-telegram2', '/assets/js/saleearn-delivery-links.css?v=20261220-two-step-test1', '/assets/js/saleearn-delivery-links.js?v=20261220-two-step-test1', '/assets/js/saleearn-requested-ui.css?v=20261227-neutral-bell1', '/assets/js/saleearn-requested-ui.js?v=20261220-dark-panels4', '/assets/js/admin-product-review.css?v=20261219-1', '/assets/js/admin-product-review.js?v=20261219-1', '/assets/js/saleearn-accessibility-pass.css?v=20261220', '/assets/js/saleearn-accessibility-pass.js?v=20261220'];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.allSettled(SHELL_ASSETS.map(asset => cache.add(asset)));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('saleearn-shell-') && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  const url = new URL(request.url);
  if (request.mode === 'navigate') {
    let cacheWrite = Promise.resolve();
    const result = (async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          cacheWrite = cache.put(request, response.clone()).catch(() => {});
        }
        return response;
      } catch (_) {
        const cached = await caches.match(request);
        if (cached) return cached;
        // Static detail pages must never silently show the homepage at their URL.
        if (/^\/(?:catalog|categories|collections|guides|products)(?:\/|$)/.test(url.pathname)) return Response.error();
        return (await caches.match('/')) || Response.error();
      }
    })();
    event.respondWith(result);
    event.waitUntil(result.then(() => cacheWrite).catch(() => {}));
    return;
  }
  if (['/assets/js/saleearn-seller-mobile-20261221.css', '/manifest.webmanifest', '/updates.json', '/icon-192.png', '/icon-512.png', '/favicon.png', '/saleearn-logo.png', '/assets/js/saleearn-enhancements.js', '/assets/js/saleearn-store-designer.js', '/assets/js/saleearn-routes.js', '/assets/js/seller-dashboard-polish.js', '/assets/js/saleearn-refresh.css', '/assets/js/saleearn-mobile-refinement.css', '/assets/js/saleearn-mobile-refinement.js', '/assets/js/saleearn-interaction-performance.css', '/assets/js/saleearn-product-promotion.css', '/assets/js/saleearn-product-promotion.js', '/assets/js/saleearn-delivery-links.css', '/assets/js/saleearn-delivery-links.js', '/assets/js/saleearn-requested-ui.css', '/assets/js/saleearn-requested-ui.js', '/assets/js/admin-product-review.css', '/assets/js/admin-product-review.js', '/assets/js/saleearn-accessibility-pass.css', '/assets/js/saleearn-accessibility-pass.js'].includes(url.pathname) || url.pathname.startsWith('/updates/screenshots/')) {
    let cacheWrite = Promise.resolve();
    const result = (async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          cacheWrite = cache.put(request, response.clone()).catch(() => {});
        }
        return response;
      } catch (_) {
        return (await caches.match(request)) || Response.error();
      }
    })();
    event.respondWith(result);
    event.waitUntil(result.then(() => cacheWrite).catch(() => {}));
  }
});
