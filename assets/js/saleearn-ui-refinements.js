/* Compact, accessible page refinements; all original text remains available. */
(() => {
  'use strict';
  const capitalizeWords = value => String(value || '').replace(/(^|[\s,;:./()[\]{}&+_-])([\p{L}])/gu, (_, separator, letter) => separator + letter.toLocaleUpperCase());
  const makeMoreLess = (element, {lines = 2, threshold = 100, force = false} = {}) => {
    if (!element || element.dataset.seMoreReady) return;
    const text = String(element.textContent || '').trim();
    if (!force && text.length < threshold) return;
    element.dataset.seMoreReady = 'true';
    element.dataset.seMoreLines = String(lines);
    element.style.setProperty('--se-more-lines', String(lines));
    element.classList.add('se-more-target');
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'se-more-toggle';
    button.textContent = 'More...'; button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', 'Show more text');
    button.addEventListener('click', () => {
      const expanded = element.classList.toggle('is-expanded');
      button.textContent = expanded ? 'Less' : 'More...';
      button.setAttribute('aria-expanded', String(expanded));
      button.setAttribute('aria-label', expanded ? 'Show less text' : 'Show more text');
    });
    element.insertAdjacentElement('afterend', button);
    const updateVisibility = () => {
      if (!element.isConnected || !element.getClientRects().length) return;
      if (element.classList.contains('is-expanded')) { button.hidden = false; return; }
      button.hidden = element.scrollHeight <= element.clientHeight + 1;
    };
    requestAnimationFrame(updateVisibility);
    if (window.ResizeObserver) { const observer = new ResizeObserver(updateVisibility); observer.observe(element); }
    else window.addEventListener('resize', updateVisibility, {passive:true});
  };
  const normalizeListingField = field => {
    if (!field || !['pfTitle', 'tagInput', 'seTagTypeInput'].includes(field.id)) return;
    const next = capitalizeWords(field.value);
    if (next !== field.value) {
      field.value = next;
      field.dispatchEvent(new Event('input', {bubbles: true}));
    }
  };
  if (typeof window.seAddTagChipFromInput === 'function' && !window.seAddTagChipFromInput.__seCapitalizesTags) {
    const addTagChip = window.seAddTagChipFromInput;
    const addCapitalizedTagChip = function (...args) {
      normalizeListingField(document.getElementById('seTagTypeInput'));
      return addTagChip.apply(this, args);
    };
    addCapitalizedTagChip.__seCapitalizesTags = true;
    window.seAddTagChipFromInput = addCapitalizedTagChip;
  }
  document.addEventListener('focusout', event => normalizeListingField(event.target), true);
  document.addEventListener('click', event => {
    if (!event.target.closest('.dash-form')) return;
    const submit = event.target.closest('button[onclick*="saveStep1"],button[onclick*="saveStep2"]');
    if (!submit) return;
    normalizeListingField(document.getElementById('pfTitle'));
    normalizeListingField(document.getElementById('tagInput'));
  }, true);

  function enhance(root = document) {
    root.querySelectorAll?.('.category-tag-panel .small.muted').forEach(el => makeMoreLess(el, {lines: 1, threshold: 45, force: true}));
    root.querySelectorAll?.('.se-task-card p').forEach(el => makeMoreLess(el, {lines: 2, threshold: 85}));
    root.querySelectorAll?.('.page:has(.market-layout)>.page-title p').forEach(el => makeMoreLess(el, {lines: 1, threshold: 55}));
    root.querySelectorAll?.('.seller-profile .section-head p').forEach(el => makeMoreLess(el, {lines: 2, threshold: 120}));
  }
  const start = () => enhance(document);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once: true}); else start();
  const observer = new MutationObserver(records => {
    for (const record of records) for (const node of record.addedNodes) if (node.nodeType === 1) enhance(node);
  });
  observer.observe(document.body, {childList: true, subtree: true});

})();
