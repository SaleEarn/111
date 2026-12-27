/* Seller delivery-link checks and guided access help.
   This static-site flow never claims a provider link is public from its URL shape.
   Sellers open it in a signed-out browser context and record what they observed. */
(function saleEarnDeliveryLinks() {
  'use strict';

  const originalDiagnosis = window.deliveryLinkDiagnosis;
  const originalUpdateStatus = window.updateDeliveryLinkStatus;
  const originalSaveStep2 = window.saveStep2;
  const originalPublishProduct = window.publishProduct;
  if (typeof originalDiagnosis !== 'function' || typeof originalSaveStep2 !== 'function') return;

  const checks = new Map();
  const html = value => String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);

  function hostInfo(raw) {
    try {
      const u = new URL(String(raw || '').trim());
      if (u.protocol !== 'https:' || u.username || u.password) return null;
      const host = u.hostname.toLowerCase().replace(/^www\./, '');
      const providers = [
        [/^(drive|docs)\.google\.com$/, 'Google Drive'],
        [/^(?:[\w-]+\.)?dropbox\.com$/, 'Dropbox'],
        [/^(?:1drv\.ms|onedrive\.live\.com)$/, 'OneDrive'],
        [/^(?:[\w-]+\.)?mediafire\.com$/, 'MediaFire'],
        [/^(?:[\w-]+\.)?mega\.nz$/, 'MEGA'],
        [/^(?:[\w-]+\.)?box\.com$/, 'Box'],
        [/^(?:[\w-]+\.)?pcloud\.com$/, 'pCloud'],
        [/^(?:[\w-]+\.)?file\.io$/, 'File.io'],
        [/^(?:[\w-]+\.)?pixeldrain\.com$/, 'Pixeldrain']
      ];
      const match = providers.find(([re]) => re.test(host));
      if (!match) return null;
      return { url: u, host, name: match[1] };
    } catch (_) {
      return null;
    }
  }

  function diagnosis(raw) {
    const value = String(raw || '').trim();
    const base = originalDiagnosis(value);
    if (!value || base.level === 'error') return base;
    if (!hostInfo(value)) return base;
    return {
      level: 'info',
      title: 'Link format looks good · access not checked',
      message: 'This only confirms the supported URL format. Test it while signed out to see whether buyers can open the exact file.'
    };
  }
  window.deliveryLinkDiagnosis = diagnosis;

  function checkFor(index, url) {
    const result = checks.get(Number(index));
    return result && result.url === String(url || '').trim() ? result : null;
  }

  function statusFor(url, index) {
    const result = checkFor(index, url);
    if (result?.state === 'open') return {
      level: 'success',
      title: 'Guest-window check passed',
      message: 'You confirmed the correct file opened without signing in. This is your browser test, not an automatic provider API check.'
    };
    if (result?.state === 'private') return {
      level: 'warning',
      title: 'Sign-in or permission required',
      message: 'The link did not open for a signed-out visitor. Change its sharing access, then test it again.'
    };
    if (result?.state === 'unavailable') return {
      level: 'error',
      title: 'Page unavailable or wrong item',
      message: 'The link did not show the expected file. Check that it still exists and copy a fresh share link.'
    };
    if (result?.state === 'unclear') return {
      level: 'warning',
      title: 'Access is still unconfirmed',
      message: 'The result was unclear. Try again in a private window while signed out.'
    };
    return diagnosis(url);
  }

  function paintStatus(row) {
    const input = row?.querySelector('.pfLink');
    const box = row?.querySelector('[data-link-check]');
    if (!input || !box) return;
    const index = Number(row.dataset.index || 0);
    const d = statusFor(input.value, index);
    const next = `<strong>${html(d.title)}</strong><span>${html(d.message)}</span>`;
    if (box.className !== `delivery-link-status is-${d.level}`) box.className = `delivery-link-status is-${d.level}`;
    if (box.innerHTML !== next) box.innerHTML = next;
  }

  function updateSummary() {
    const box = document.getElementById('deliveryLinkSummary');
    if (!box) return;
    const inputs = [...document.querySelectorAll('#fileLinksWrap .pfLink')];
    const entries = inputs.map((input, index) => ({
      url: input.value.trim(),
      result: checkFor(index, input.value)
    })).filter(x => x.url);
    const errors = inputs.filter(input => diagnosis(input.value).level === 'error').length;
    const failed = entries.filter(x => x.result?.state === 'private' || x.result?.state === 'unavailable').length;
    const unclear = entries.filter(x => x.result?.state === 'unclear').length;
    const allOpen = inputs.length > 0 && inputs.every((input, index) =>
      input.value.trim() && checkFor(index, input.value)?.state === 'open');
    const confirm = document.getElementById('pfDeliveryLinkTested');
    if (confirm) confirm.checked = allOpen;

    function show(level, title, message) {
      const className = `delivery-link-summary is-${level}`;
      const content = `<strong>${html(title)}</strong><span>${html(message)}</span>`;
      if (box.className !== className) box.className = className;
      if (box.innerHTML !== content) box.innerHTML = content;
    }
    if (errors) {
      show('error', `${errors} link${errors === 1 ? '' : 's'} need a format fix`, 'Use a complete HTTPS share URL from one of the supported file providers.');
    } else if (failed) {
      show('warning', 'Some links need attention', 'Use “How to fix” beside the affected link, make the change at the file provider, then test again while signed out.');
    } else if (allOpen) {
      show('success', 'Guest-window checks recorded', 'You marked every link as opening the correct file without an account login. Re-test after changing any URL or its sharing settings.');
    } else if (unclear) {
      show('warning', 'Access is not confirmed yet', 'Open each delivery link in a private window while signed out. If the page is unclear, copy a fresh share link and try again.');
    } else {
      show('neutral', 'Test every delivery link before continuing', 'Open each link in a private window while signed out. A supported URL or a page that loads while you are signed in does not prove buyers can access the file.');
    }
  }

  function addActions(row) {
    if (!row) return;
    const field = row.querySelector('.file-link-fields > div:nth-child(2)');
    if (!field || field.querySelector('.se-dl-actions')) return;
    const actions = document.createElement('div');
    actions.className = 'se-dl-actions';
    actions.innerHTML = `<button type="button" class="se-dl-action se-dl-test" data-se-dl-action="test" data-link-index="${html(row.dataset.index || 0)}">↗ <span>Test link</span></button><button type="button" class="se-dl-action se-dl-fix" data-se-dl-action="fix" data-link-index="${html(row.dataset.index || 0)}">How to fix</button>`;
    field.appendChild(actions);
  }

  window.deliveryLinkStatusMarkup = function (url, index) {
    const d = statusFor(url, index);
    return `<div class="delivery-link-status is-${d.level}" data-link-check="${html(index)}" role="status" aria-live="polite"><strong>${html(d.title)}</strong><span>${html(d.message)}</span></div>`;
  };

  window.fileLinkRowMarkup = function (row, index) {
    const title = row?.title || `File ${Number(index) + 1}`;
    const url = row?.url || '';
    return `<div class="repeat-row file-link-row" data-index="${html(index)}"><div class="file-link-fields"><div><label class="small">Link Title *</label><input class="pfLinkTitle" value="${html(title)}" placeholder="e.g. Download Bundle"></div><div><label class="small">Secure URL *</label><input class="pfLink" value="${html(url)}" placeholder="https://drive.google.com/..." oninput="updateDeliveryLinkStatus(this)" onblur="updateDeliveryLinkStatus(this)" autocomplete="url" inputmode="url" aria-describedby="delivery-link-help-${html(index)}">${window.deliveryLinkStatusMarkup(url, index)}<div class="se-dl-actions"><button type="button" class="se-dl-action se-dl-test" data-se-dl-action="test" data-link-index="${html(index)}">↗ <span>Test link</span></button><button type="button" class="se-dl-action se-dl-fix" data-se-dl-action="fix" data-link-index="${html(index)}">How to fix</button></div><span class="se-dl-sr-only" id="delivery-link-help-${html(index)}">Test this link in a private window while signed out. Link format alone cannot confirm public access.</span></div></div><button type="button" class="btn danger" onclick="removeFileLink(${Number(index)})">Remove</button></div>`;
  };

  if (typeof originalUpdateStatus === 'function') {
    window.updateDeliveryLinkStatus = function (input) {
      const row = input?.closest?.('.file-link-row');
      if (row) {
        const index = Number(row.dataset.index || 0);
        const saved = checks.get(index);
        if (saved && saved.url !== String(input.value || '').trim()) checks.delete(index);
      }
      const result = originalUpdateStatus.apply(this, arguments);
      if (row) {
        addActions(row);
        paintStatus(row);
      }
      updateSummary();
      return result;
    };
  }

  function safeLink(raw) {
    const info = hostInfo(raw);
    if (!info) return null;
    if (diagnosis(raw).level === 'error') return null;
    return info;
  }

  function closePanel() {
    const root = document.getElementById('seDeliveryLinkOverlay');
    if (!root) return;
    document.removeEventListener('keydown', root.__keyHandler);
    root.remove();
    document.body.classList.remove('se-dl-lock');
    try { root.__returnFocus?.focus({ preventScroll: true }); } catch (_) {}
  }

  function providerSteps(info) {
    if (info?.name === 'Google Drive') return [
      ['1', 'Open the exact item in Google Drive', 'In My Drive, find the file or folder you are selling. Use its ⋮ menu or right-click it.'],
      ['2', 'Choose Share', 'Open the sharing dialog for that exact file or folder. Check that you did not copy a link to a different item.'],
      ['3', 'Change General access', 'Under General access, switch “Restricted” to “Anyone with the link”. If your organization blocks this option, ask its administrator or use another host.'],
      ['4', 'Keep the role as Viewer', 'Choose Viewer so buyers can open/download the file without being able to edit it. Select Done, then copy the share link again.'],
      ['5', 'Test as a buyer', 'Open the copied URL in a private/incognito window where you are signed out. Confirm it shows the correct file before saving the listing.']
    ];
    return [
      ['1', `Open the exact item in ${info?.name || 'your file provider'}`, 'Find the file you intend to deliver. Confirm it has not been moved, deleted, or replaced.'],
      ['2', 'Open its sharing settings', 'Look for the provider’s Share, Link settings, or Access control option. The wording can differ by provider.'],
      ['3', 'Allow link access', 'Set access so anyone with the link can view or download. Use a read-only/viewer role when the provider offers one.'],
      ['4', 'Copy a fresh share link', 'Save the provider’s sharing change, then use its Copy link action. Replace the URL in your listing with that exact link.'],
      ['5', 'Test as a buyer', 'Open the copied URL in a private/incognito window while signed out. If the item still asks for access, follow that provider’s sharing help or use another host.']
    ];
  }

  function mockDriveCard() {
    return `<div class="se-dl-drive-demo" aria-label="Example of the Google Drive sharing settings"><div class="se-dl-drive-head"><span class="se-dl-file-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M6 3.75h8l4 4V20a.25.25 0 0 1-.25.25h-11.5A.25.25 0 0 1 6 20V4a.25.25 0 0 1 .25-.25Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M14 4v4h4M9 12h6M9 15.5h6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></span><span><b>Share “Course”</b><small>Sharing settings example</small></span><span class="se-dl-demo-close" aria-hidden="true">×</span></div><div class="se-dl-drive-people"><b>People with access</b><span class="se-dl-avatar">M</span><span><b>You</b><small>Owner</small></span></div><div class="se-dl-drive-access"><b>General access</b><div class="se-dl-access-row"><span class="se-dl-globe" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.25" stroke="currentColor" stroke-width="1.6"/><path d="M3.9 12h16.2M12 3.75c2.15 2.3 3.2 5.05 3.2 8.25s-1.05 5.95-3.2 8.25c-2.15-2.3-3.2-5.05-3.2-8.25s1.05-5.95 3.2-8.25Z" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg></span><span><b>Anyone with the link</b><small>Anyone on the internet with the link can view</small></span><span class="se-dl-viewer">Viewer⌄</span></div></div><div class="se-dl-drive-actions"><span>↗ Copy link</span><b>Done</b></div><div class="se-dl-demo-caption"><span class="se-dl-pulse"></span> Keep access on <b>Anyone with the link</b> and role <b>Viewer</b></div></div>`;
  }

  function formatFixMarkup(raw) {
    let host = '';
    try { host = new URL(String(raw || '').trim()).hostname; } catch (_) {}
    return `<div class="se-dl-header"><div class="se-dl-icon" aria-hidden="true">!</div><div><p class="se-dl-eyebrow">HOW TO FIX · LINK FORMAT</p><h2 id="seDeliveryLinkTitle">Fix this delivery URL</h2><p class="se-dl-subtitle">The link is incomplete, unsupported, or not using HTTPS.</p></div><button type="button" class="se-dl-close" data-se-dl-close aria-label="Close">×</button></div><div class="se-dl-body"><div class="se-dl-steps"><article class="se-dl-step"><span class="se-dl-step-number">1</span><div><h3>Open the exact file at its provider</h3><p>Use that file’s own Share → Copy link action. Do not paste a provider home page, search result, or placeholder URL.</p></div></article><article class="se-dl-step"><span class="se-dl-step-number">2</span><div><h3>Paste the complete secure link</h3><p>Include <b>https://</b> and check that the full address has no missing characters or spaces.</p></div></article><article class="se-dl-step"><span class="se-dl-step-number">3</span><div><h3>Use a supported file provider</h3><p>Google Drive, Dropbox, OneDrive, MediaFire, MEGA, Box, pCloud, File.io, and Pixeldrain are supported. ${host ? `This URL currently uses <b>${html(host)}</b>.` : ''}</p></div></article><article class="se-dl-step"><span class="se-dl-step-number">4</span><div><h3>Test buyer access</h3><p>After the URL is accepted, open it in a private window while signed out and confirm the exact file loads.</p></div></article></div><div class="se-dl-footer-actions"><button type="button" class="se-dl-secondary" data-se-dl-close>Close</button></div></div>`;
  }

  function panelMarkup(mode, index, raw, resultState) {
    const info = safeLink(raw);
    if (mode === 'fix' && !info) return formatFixMarkup(raw);
    const title = mode === 'fix' ? 'Make this link buyer-accessible' : 'Test this delivery link';
    const provider = info?.name || 'File provider';
    const url = info ? info.url.href : '';
    if (mode === 'test') {
      const checkingResult = resultState === 'results';
      const intro = checkingResult
        ? `Check the new tab you opened from ${html(provider)}, then choose what you saw below.`
        : 'A correct-looking URL can still be private, deleted, or point to the wrong item.';
      const resultPanel = `<div class="se-dl-result-block" aria-live="polite"><p class="se-dl-result-title">What happened in the signed-out window?</p><div class="se-dl-result-options"><button type="button" data-se-dl-result="open" data-link-index="${html(index)}"><span class="se-dl-result-icon is-ok" aria-hidden="true">✓</span><span><b>Correct file opened</b><small>No sign-in or permission request</small></span></button><button type="button" data-se-dl-result="private" data-link-index="${html(index)}"><span class="se-dl-result-icon is-warn" aria-hidden="true">!</span><span><b>It asks me to sign in</b><small>Or says I need access / permission</small></span></button><button type="button" data-se-dl-result="unavailable" data-link-index="${html(index)}"><span class="se-dl-result-icon is-bad" aria-hidden="true">×</span><span><b>Page missing or wrong file</b><small>404, removed item, or unrelated page</small></span></button><button type="button" data-se-dl-result="unclear" data-link-index="${html(index)}"><span class="se-dl-result-icon is-neutral" aria-hidden="true">?</span><span><b>I’m not sure yet</b><small>Keep the link unverified</small></span></button></div><p class="se-dl-disclaimer">SaleEarn checks the URL format, not another provider’s private sharing settings. Only your signed-out browser test can confirm buyer access.</p><div class="se-dl-open-again"><a class="se-dl-secondary" data-se-dl-open-link data-link-index="${html(index)}" href="${html(url)}" target="_blank" rel="noopener noreferrer">Open link again <span aria-hidden="true">↗</span></a></div></div>`;
      const instructionPanel = `<div class="se-dl-test-steps"><div class="se-dl-test-step"><i aria-hidden="true">1</i><span><b>Use a private/incognito window</b><small>Make sure you are signed out of ${html(provider)}. This avoids testing with your own account access.</small></span></div><div class="se-dl-test-step"><i aria-hidden="true">2</i><span><b>Open the link and check the exact file</b><small>Confirm the page loads and shows the file or folder buyers should receive—not just a provider home page.</small></span></div><div class="se-dl-open-row"><a class="se-dl-open-link" data-se-dl-open-link data-link-index="${html(index)}" href="${html(url)}" target="_blank" rel="noopener noreferrer">Open link in a new tab <span aria-hidden="true">↗</span></a><span class="se-dl-url">${html(info?.host || '')}</span></div><p class="se-dl-before-note">After checking the new tab, come back here. We’ll then ask what you saw.</p></div>`;
      return `<div class="se-dl-header"><div class="se-dl-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M14 4h6v6M20 4l-9 9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></div><div><p class="se-dl-eyebrow">DELIVERY LINK CHECK · ${checkingResult ? 'STEP 2 OF 2' : 'STEP 1 OF 2'}</p><h2 id="seDeliveryLinkTitle">${title}</h2><p class="se-dl-subtitle">${intro}</p></div><button type="button" class="se-dl-close" data-se-dl-close aria-label="Close">×</button></div><div class="se-dl-body">${checkingResult ? resultPanel : instructionPanel}</div>`;
    }
    const steps = resultState === 'unavailable'
      ? [
        ['1', `Open the item in ${provider}`, 'Sign in to your storage account and confirm the exact file or folder still exists. Check that it was not moved to trash or replaced.'],
        ['2', 'Copy a fresh share link', 'Use Share → Copy link on the intended file itself. Avoid copying a folder, preview, or account-home URL by mistake.'],
        ['3', 'Replace the saved URL', 'Paste the new HTTPS share URL into this listing. If the file was deleted, restore it or upload the correct file first.'],
        ['4', 'Test the exact file again', 'Open the new link in a private window while signed out. Confirm the page shows the correct item, not only a provider landing page.']
      ]
      : providerSteps(info);
    const google = info?.name === 'Google Drive';
    return `<div class="se-dl-header"><div class="se-dl-icon" aria-hidden="true">✓</div><div><p class="se-dl-eyebrow">HOW TO FIX · ${html(provider.toUpperCase())}</p><h2 id="seDeliveryLinkTitle">${title}</h2><p class="se-dl-subtitle">Follow these steps, then return here and test again in a private window.</p></div><button type="button" class="se-dl-close" data-se-dl-close aria-label="Close">×</button></div><div class="se-dl-body"><div class="se-dl-help-layout"><div class="se-dl-steps">${steps.map(([n, heading, copy]) => `<article class="se-dl-step"><span class="se-dl-step-number">${n}</span><div><h3>${html(heading)}</h3><p>${html(copy)}</p></div></article>`).join('')}</div>${google ? mockDriveCard() : `<div class="se-dl-provider-tip"><span aria-hidden="true">↗</span><b>${html(provider)} sharing tip</b><p>Provider menus may change. Use the file’s own sharing settings, copy a fresh link, then test it while signed out.</p><a href="${html(url)}" target="_blank" rel="noopener noreferrer">Open this link to inspect it ↗</a></div>`}</div><div class="se-dl-footer-note"><span aria-hidden="true">i</span><p>Only mark access as confirmed after the exact file opens in a signed-out private window. If no one can access it, replace the link or choose another file host.</p></div><div class="se-dl-footer-actions"><button type="button" class="se-dl-secondary" data-se-dl-close>Close</button><button type="button" class="se-dl-primary" data-se-dl-retest data-link-index="${html(index)}">Test link again</button></div></div>`;
  }

  function openPanel(mode, index, raw, resultState) {
    const safe = safeLink(raw);
    if (!safe && mode !== 'fix') {
      window.toast?.('Enter a complete HTTPS link from a supported file provider first.');
      return;
    }
    closePanel();
    const root = document.createElement('div');
    root.id = 'seDeliveryLinkOverlay';
    root.className = 'se-dl-overlay';
    root.__returnFocus = document.activeElement;
    root.setAttribute('role', 'presentation');
    root.innerHTML = `<section class="se-dl-modal" role="dialog" aria-modal="true" aria-labelledby="seDeliveryLinkTitle" tabindex="-1">${panelMarkup(mode, index, raw, resultState)}</section>`;
    document.body.appendChild(root);
    document.body.classList.add('se-dl-lock');
    root.addEventListener('click', event => {
      if (event.target === root || event.target.closest('[data-se-dl-close]')) closePanel();
      const openLink = event.target.closest('[data-se-dl-open-link]');
      if (openLink) {
        // Let the regular target=_blank link complete its navigation first;
        // then replace only this modal with the result choices.
        const i = Number(openLink.closest('[data-link-index]')?.dataset.linkIndex || index);
        const input = document.querySelector(`#fileLinksWrap .file-link-row[data-index="${i}"] .pfLink`);
        window.setTimeout(() => {
          const activeRoot = document.getElementById('seDeliveryLinkOverlay');
          const modal = activeRoot?.querySelector('.se-dl-modal');
          if (!modal) return;
          modal.innerHTML = panelMarkup('test', i, input?.value || raw, 'results');
          modal.focus({ preventScroll: true });
          modal.querySelector('[data-se-dl-result]')?.focus({ preventScroll: true });
        }, 0);
        return;
      }
      const resultButton = event.target.closest('[data-se-dl-result]');
      if (resultButton) {
        const i = Number(resultButton.dataset.linkIndex || 0);
        const input = document.querySelector(`#fileLinksWrap .file-link-row[data-index="${i}"] .pfLink`);
        if (!input) return closePanel();
        const state = resultButton.dataset.seDlResult;
        checks.set(i, { url: input.value.trim(), state, at: Date.now() });
        const row = input.closest('.file-link-row');
        paintStatus(row);
        updateSummary();
        if (state === 'private' || state === 'unavailable') {
          closePanel();
          openPanel('fix', i, input.value, state);
        } else if (state === 'open') {
          closePanel();
          window.toast?.('Guest-window result saved for this link.');
        } else {
          closePanel();
        }
        return;
      }
      const retest = event.target.closest('[data-se-dl-retest]');
      if (retest) {
        const i = Number(retest.dataset.linkIndex || 0);
        const input = document.querySelector(`#fileLinksWrap .file-link-row[data-index="${i}"] .pfLink`);
        if (input) openPanel('test', i, input.value);
      }
    });
    root.__keyHandler = event => {
      if (event.key === 'Escape') return closePanel();
      if (event.key !== 'Tab') return;
      const focusable = [...root.querySelectorAll('a[href],button:not([disabled])')].filter(el => el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', root.__keyHandler);
    root.querySelector('.se-dl-modal')?.focus({ preventScroll: true });
    root.querySelector('.se-dl-close')?.focus({ preventScroll: true });
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('[data-se-dl-action]');
    if (!button) return;
    const row = button.closest('.file-link-row');
    const index = Number(button.dataset.linkIndex || row?.dataset.index || 0);
    const input = row?.querySelector('.pfLink');
    if (!input) return;
    event.preventDefault();
    const safe = safeLink(input.value);
    if (!safe && button.dataset.seDlAction !== 'fix') {
      window.toast?.('Enter a supported HTTPS link before testing it.');
      input.focus();
      return;
    }
    openPanel(button.dataset.seDlAction === 'fix' ? 'fix' : 'test', index, input.value);
  });

  function enhanceForm() {
    const wrap = document.getElementById('fileLinksWrap');
    if (!wrap) return;
    [...wrap.querySelectorAll('.file-link-row')].forEach(row => {
      addActions(row);
      paintStatus(row);
    });
    updateSummary();
  }

  if (typeof originalSaveStep2 === 'function') {
    window.saveStep2 = function () {
      enhanceForm();
      const inputs = [...document.querySelectorAll('#fileLinksWrap .pfLink')];
      const notPassed = inputs.findIndex((input, index) =>
        !input.value.trim() || checkFor(index, input.value)?.state !== 'open');
      if (notPassed >= 0) {
        const input = inputs[notPassed];
        const result = checkFor(notPassed, input.value);
        const title = result?.state === 'private'
          ? 'This link still needs public access'
          : result?.state === 'unavailable'
            ? 'This link did not open the expected file'
            : 'Test every link before continuing';
        const message = result?.state === 'private'
          ? 'Choose “How to fix”, update the provider sharing settings, then test again while signed out.'
          : result?.state === 'unavailable'
            ? 'Check that the item still exists, copy a fresh share URL, and test it again in a private window.'
            : 'Use “Test link” beside each URL. Continue only after the correct file opens without an account login.';
        if (typeof window.setDeliveryLinkSummary === 'function') window.setDeliveryLinkSummary(result?.state === 'unavailable' ? 'error' : 'warning', title, message);
        input.closest('.file-link-row')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        input.focus({ preventScroll: true });
        return;
      }
      const confirm = document.getElementById('pfDeliveryLinkTested');
      if (confirm) confirm.checked = true;
      return originalSaveStep2.apply(this, arguments);
    };
  }

  if (typeof originalPublishProduct === 'function') {
    window.publishProduct = function () {
      let app = {};
      try { app = typeof S !== 'undefined' ? S : (window.S || {}); } catch (_) { app = window.S || {}; }
      const draft = app?.draft;
      const links = Array.isArray(draft?.links) ? draft.links.filter(Boolean) : [];
      const everyPassed = links.length > 0 && links.every((url, index) =>
        checkFor(index, url)?.state === 'open');
      if (!everyPassed) {
        window.toast?.('Please re-test each delivery link in a signed-out window before publishing.');
        window.go?.(`dashboard/add2${draft?._editId ? `?edit=${encodeURIComponent(draft._editId)}` : ''}`);
        return;
      }
      return originalPublishProduct.apply(this, arguments);
    };
  }

  let enhanceQueued = false;
  function scheduleEnhance() {
    if (enhanceQueued) return;
    enhanceQueued = true;
    requestAnimationFrame(() => {
      enhanceQueued = false;
      enhanceForm();
    });
  }
  const previousRender = window.render;
  if (typeof previousRender === 'function') {
    window.render = function () {
      const result = previousRender.apply(this, arguments);
      scheduleEnhance();
      return result;
    };
  }
  const previousRenderFileLinks = window.renderFileLinks;
  if (typeof previousRenderFileLinks === 'function') {
    window.renderFileLinks = function () {
      const result = previousRenderFileLinks.apply(this, arguments);
      enhanceForm();
      return result;
    };
  }
  document.addEventListener('input', event => {
    const input = event.target.closest?.('#fileLinksWrap .pfLink');
    if (!input) return;
    const row = input.closest('.file-link-row');
    if (row) checks.delete(Number(row.dataset.index || 0));
    paintStatus(row);
    updateSummary();
  });
  document.addEventListener('change', event => {
    if (event.target.matches?.('#pfDeliveryLinkTested')) {
      const allPassed = [...document.querySelectorAll('#fileLinksWrap .pfLink')].every((input, index) =>
        input.value.trim() && checkFor(index, input.value)?.state === 'open');
      if (!allPassed) event.target.checked = false;
    }
  });
  enhanceForm();
})();