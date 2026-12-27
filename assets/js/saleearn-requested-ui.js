/* SaleEarn requested UI refinements: clear global search, product suggestions, and seller actions. */
(() => {
  'use strict';
  const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
  const norm = (value) => String(value || '').toLowerCase().trim();
  const products = () => {
    let rows = [];
    try { if (typeof window.studioVisibleProducts === 'function') rows = window.studioVisibleProducts() || []; } catch (_) {}
    if (!rows.length) {
      try { rows = (window.S?.products || []).filter((p) => !p.deletedAt && !p.recycledAt); } catch (_) {}
    }
    const seen = new Set();
    return rows.filter((p) => p && p.id && !seen.has(String(p.id)) && seen.add(String(p.id)));
  };
  const score = (product, query) => {
    try { if (typeof window.searchRelevanceScore === 'function') return Number(window.searchRelevanceScore(product, query)) || 0; } catch (_) {}
    const q = norm(query), text = [product.title, product.category, ...(Array.isArray(product.tags) ? product.tags : [])].join(' ').toLowerCase();
    return text.includes(q) ? (String(product.title || '').toLowerCase().includes(q) ? 500 : 100) : 0;
  };
  const matching = (query) => products().map((product) => ({ product, score: score(product, query) })).filter((item) => item.score > 0).sort((a,b) => b.score - a.score || String(a.product.title || '').localeCompare(String(b.product.title || '')));
  const suggestions = (query, ranked) => {
    const tokens = norm(query).split(/\s+/).filter(Boolean).map((x) => x.replace(/s$/, ''));
    const candidates = new Map();
    for (const { product } of ranked.slice(0, 10)) {
      const values = [product.category, ...(Array.isArray(product.tags) ? product.tags : [])];
      for (const value of values) {
        const label = String(value || '').replace(/\s+/g, ' ').trim();
        const key = norm(label);
        if (label.length < 2 || key === norm(query) || candidates.has(key)) continue;
        const words = key.split(/\s+/).map((x) => x.replace(/s$/, ''));
        const relevance = tokens.reduce((n, token) => n + (words.some((word) => word.includes(token) || token.includes(word)) ? 1 : 0), 0);
        if (relevance) candidates.set(key, { label, relevance });
      }
    }
    return [...candidates.values()].sort((a,b) => b.relevance - a.relevance || a.label.localeCompare(b.label)).slice(0, 3).map((x) => x.label);
  };
  const money = (p) => {
    try { return typeof window.money === 'function' ? window.money(p.price) : `₹${Number(p.price || 0).toLocaleString('en-IN')}`; } catch (_) { return `₹${Number(p.price || 0).toLocaleString('en-IN')}`; }
  };
  const openMarketplace = (query) => {
    const q = String(query || '').trim();
    window.marketSearch = q;
    window.marketCategory = 'All';
    window.marketSub = 'All';
    document.querySelectorAll('.se-search-suggestions').forEach((node) => node.remove());
    let current = '';
    try { current = typeof window.route === 'function' ? window.route() : ''; } catch (_) {}
    if (current === 'market') window.render?.();
    else if (typeof window.go === 'function') window.go('market');
  };
  const cardMarkup = (p) => {
    const image = p.image || p.cover || p.thumbnail || p.imageUrl || '';
    const category = String(p.category || 'Digital product');
    return `<button type="button" class="se-search-product" role="option" data-se-search-product="${escapeHtml(p.id)}"><span class="se-search-thumb">${image ? `<img src="${escapeHtml(image)}" alt="" loading="lazy">` : '<span aria-hidden="true">▣</span>'}</span><span class="se-search-product-copy"><b>${escapeHtml(p.title || p.name || 'Digital product')}</b><small>${escapeHtml(category)}</small></span><span class="se-search-price">${escapeHtml(money(p))}</span></button>`;
  };
  function renderSuggestions(input) {
    const q = String(input.value || '').trim();
    const parent = input.closest('.search, .mobile-search');
    if (!parent) return;
    closeAll();
    parent.querySelector('.se-search-suggestions')?.remove();
    if (!q) return;
    const ranked = matching(q), keywords = suggestions(q, ranked);
    const menu = document.createElement('div');
    menu.className = 'se-search-suggestions';
    menu.setAttribute('role', 'listbox');
    menu.setAttribute('aria-label', 'Search suggestions');
    const keywordMarkup = keywords.length ? `<section class="se-search-group"><h3>Suggested keywords</h3>${keywords.map((label) => `<button type="button" class="se-search-keyword" role="option" data-se-search-keyword="${escapeHtml(label)}"><span aria-hidden="true">⌕</span>${escapeHtml(label)}</button>`).join('')}</section>` : '';
    const resultMarkup = ranked.length ? `<section class="se-search-group"><h3>Recommended products</h3>${ranked.slice(0, 4).map(({ product }) => cardMarkup(product)).join('')}</section>` : `<section class="se-search-empty" role="status">No close matches yet. Press Enter to browse all marketplace results.</section>`;
    const count = ranked.length;
    menu.innerHTML = `${keywordMarkup}${resultMarkup}<button type="button" class="se-search-all" data-se-search-all="true">Search marketplace${count ? ` · ${count} matching ${count === 1 ? 'product' : 'products'}` : ''}<span aria-hidden="true">→</span></button>`;
    parent.append(menu);
    input.setAttribute('aria-expanded', 'true');
    input.setAttribute('aria-controls', 'se-search-suggestions');
    menu.id = 'se-search-suggestions';
  }
  function closeAll(except) {
    document.querySelectorAll('.se-search-suggestions').forEach((menu) => { if (!except || !menu.contains(except)) menu.remove(); });
    document.querySelectorAll('.topbar .search input, .mobile-search input').forEach((input) => input.setAttribute('aria-expanded', 'false'));
  }
  document.addEventListener('input', (event) => {
    const input = event.target.closest('.topbar .search input, .mobile-search input');
    if (input) renderSuggestions(input);
  });
  document.addEventListener('focusin', (event) => {
    const input = event.target.closest('.topbar .search input, .mobile-search input');
    if (input && input.value.trim()) renderSuggestions(input);
  });
  document.addEventListener('keydown', (event) => {
    const input = event.target.closest('.topbar .search input, .mobile-search input');
    if (!input) return;
    if (event.key === 'Enter') { event.preventDefault(); openMarketplace(input.value); }
    else if (event.key === 'Escape') { closeAll(); input.setAttribute('aria-expanded', 'false'); }
    else if (event.key === 'ArrowDown') { const first = input.closest('.search, .mobile-search')?.querySelector('.se-search-suggestions [role="option"]'); if (first) { event.preventDefault(); first.focus(); } }
  });
  document.addEventListener('click', (event) => {
    const product = event.target.closest('[data-se-search-product]');
    if (product) { const id = product.dataset.seSearchProduct; closeAll(); if (id && typeof window.go === 'function') window.go(`product/${encodeURIComponent(id)}`); return; }
    const keyword = event.target.closest('[data-se-search-keyword]');
    if (keyword) { openMarketplace(keyword.dataset.seSearchKeyword || ''); return; }
    if (event.target.closest('[data-se-search-all]')) { const input = event.target.closest('.search, .mobile-search')?.querySelector('input'); openMarketplace(input?.value || ''); return; }
    if (!event.target.closest('.search, .mobile-search')) closeAll();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && event.target.closest('.se-search-suggestions')) closeAll();
  });
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.topbar .search input, .mobile-search input').forEach((input) => {
      input.setAttribute('aria-label', 'Search marketplace products');
      input.setAttribute('autocomplete', 'off');
    });
  });
})();
