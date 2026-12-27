/* Product review helpers: send a product-specific seller warning through the
   existing Admin Warnings workflow, preserving its audit and seller-score rules. */
(function () {
  'use strict';

  const byId = (id) => document.getElementById(id);
  const escapeHtml = (value) => String(value == null ? '' : value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
  const getProduct = (id) => (Array.isArray(S.products) ? S.products : []).find((item) => String(item?.id) === String(id));

  window.seOpenProductAdminWarning = function (id) {
    if (typeof adminOnly !== 'function' || !adminOnly()) return;
    const product = getProduct(id);
    if (!product || !product.sellerId) {
      window.toast?.('Product or seller was not found. Refresh the review page and try again.');
      return;
    }
    const root = byId('modalRoot');
    if (!root) return;
    root.dataset.productWarningId = String(product.id);
    root.innerHTML = `<div class="modal-bg se-product-warning-bg"><section class="modal se-product-warning-modal" role="dialog" aria-modal="true" aria-labelledby="se-product-warning-title" aria-describedby="se-product-warning-help"><h2 id="se-product-warning-title">Send product warning</h2><p class="se-product-warning-name">${escapeHtml(product.title || 'Untitled product')}</p><p id="se-product-warning-help" class="muted">This notice will appear in the seller’s Warnings &amp; support area and be linked to this product.</p><input type="hidden" id="admSid" value="${escapeHtml(product.sellerId)}"><input type="hidden" id="admWarnProductId" value="${escapeHtml(product.id)}"><div class="field"><label for="admWarnTitle">Warning title</label><input id="admWarnTitle" maxlength="80" value="Product Fix Required" autocomplete="off"></div><div class="field"><label for="admWarnMsg">What does the seller need to fix?</label><textarea id="admWarnMsg" maxlength="2000" rows="5" placeholder="Explain the issue and the action needed. Avoid sharing sensitive account information."></textarea><small class="small muted">3–2000 characters. The seller will see this message with the product ID.</small></div><p id="se-product-warning-error" role="status" aria-live="polite"></p><div class="modal-footer"><button type="button" class="btn" data-product-warning-cancel>Cancel</button><button type="button" class="btn primary" id="se-product-warning-send">Send warning</button></div></section></div>`;
    root.querySelector('[data-product-warning-cancel]')?.addEventListener('click', () => window.closeModal?.());
    root.querySelector('#se-product-warning-send')?.addEventListener('click', window.seSubmitProductAdminWarning);
    root.querySelector('.se-product-warning-bg')?.addEventListener('click', (event) => {
      if (event.target === event.currentTarget) window.closeModal?.();
    });
    byId('admWarnMsg')?.focus();
  };

  window.seSubmitProductAdminWarning = function () {
    if (typeof adminOnly !== 'function' || !adminOnly()) return false;
    const root = byId('modalRoot');
    const id = String(root?.dataset.productWarningId || '');
    const product = getProduct(id);
    const title = String(byId('admWarnTitle')?.value || '').trim() || 'Product Fix Required';
    const message = String(byId('admWarnMsg')?.value || '').trim();
    const error = byId('se-product-warning-error');
    const button = byId('se-product-warning-send');
    if (!product || !product.sellerId || String(byId('admSid')?.value || '') !== String(product.sellerId) || String(byId('admWarnProductId')?.value || '') !== id) {
      if (error) error.textContent = 'Product details changed. Close this panel, refresh, and try again.';
      return false;
    }
    if (title.length > 80 || message.length < 3 || message.length > 2000) {
      if (error) error.textContent = message.length < 3 ? 'Enter at least 3 characters explaining what needs to be fixed.' : 'Keep the title under 80 characters and the message between 3 and 2000 characters.';
      byId('admWarnMsg')?.focus();
      return false;
    }
    if (typeof window.adminWarning !== 'function') {
      if (error) error.textContent = 'The Admin warning service is unavailable. Refresh and try again.';
      return false;
    }
    const before = new Set((S.warnings || []).map((warning) => String(warning?.id || '')));
    if (button) button.disabled = true;
    byId('admWarnTitle').value = title;
    byId('admWarnMsg').value = message;
    try {
      window.adminWarning();
      const created = (S.warnings || []).find((warning) => !before.has(String(warning?.id || '')) && String(warning?.productId || '') === id && String(warning?.sellerId || '') === String(product.sellerId));
      if (!created) {
        if (error) error.textContent = 'Warning was not saved. Check the seller and product, then try again.';
        if (button?.isConnected) button.disabled = false;
        return false;
      }
      window.closeModal?.();
      return true;
    } catch (failure) {
      console.error('Product warning could not be sent:', failure);
      if (error) error.textContent = 'Could not send the warning. Please try again.';
      if (button?.isConnected) button.disabled = false;
      return false;
    }
  };
})();
