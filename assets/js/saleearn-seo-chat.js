/* Public, static-page adapter for the shared help UI. Snapshot data is not a live catalog. */
(function () {
  'use strict';
  window.__seStaticHelp = true;
  let product = null;
  for (const tag of document.querySelectorAll('script[type="application/ld+json"]')) {
    try {
      const row = JSON.parse(tag.textContent);
      if (row['@type'] === 'Product' && row.sku && row.name) {
        product = {id: String(row.sku), title: String(row.name), description: String(row.description || ''), price: row.offers?.price ?? '', image: Array.isArray(row.image) ? row.image[0] : row.image || '', status: 'active', approvalStatus: 'APPROVED'};
        break;
      }
    } catch (_) {}
  }
  window.studioVisibleProducts = () => product ? [product] : [];
  window.routeNow = () => product ? 'product/' + encodeURIComponent(product.id) : 'market';
  window.seCleanPathForRoute = (route) => {
    if (route.startsWith('product/')) return '/product/' + route.slice(8);
    if (route === 'dashboard/overview') return '/seller-dashboard/overview';
    return '/';
  };
  window.go = (route) => { location.href = window.seCleanPathForRoute(route); };
  window.startSelling = () => { location.href = '/seller-dashboard/overview'; };

  // Long static product descriptions collapse without removing or rewriting content.
  for (const section of document.querySelectorAll('section.description, .prose')) {
    if (section.dataset.seStaticMoreReady) continue;
    const heading = section.querySelector(':scope > h2, :scope > h3');
    const children = Array.from(section.children).filter(child => child !== heading);
    const total = children.reduce((sum, child) => sum + String(child.textContent || '').length, 0);
    if (total < 360 || !children.length) continue;
    const content = document.createElement('div');
    content.className = 'se-static-more-content';
    children.forEach(child => content.appendChild(child));
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'se-static-more'; button.textContent = 'More...';
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', 'Show more description');
    button.addEventListener('click', () => {
      const expanded = content.classList.toggle('is-expanded');
      button.textContent = expanded ? 'Less' : 'More...';
      button.setAttribute('aria-expanded', String(expanded));
      button.setAttribute('aria-label', expanded ? 'Show less description' : 'Show more description');
    });
    section.append(content, button);
    const updateVisibility = () => { if (content.getClientRects().length && !content.classList.contains('is-expanded')) button.hidden = content.scrollHeight <= content.clientHeight + 1; };
    requestAnimationFrame(updateVisibility);
    if (window.ResizeObserver) new ResizeObserver(updateVisibility).observe(content);
    section.dataset.seStaticMoreReady = 'true';
  }
})();
