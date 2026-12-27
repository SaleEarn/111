/* Storefront page designer. UI-only template selection; paid checkout is intentionally not enabled. */
(function () {
  'use strict';

  const TEMPLATES = [
    { id: 'classic', name: 'Classic', tag: 'DEFAULT', note: 'A familiar Sale Earn storefront, refreshed with a clean, balanced layout.', accent: '#5b50df', bg: '#f6f7fc', ink: '#1b2440', price: 0 },
    { id: 'aurora', name: 'Aurora', tag: 'CREATOR PICK', note: 'Layered colour, a luminous hero and confident creator-first typography.', accent: '#6955ed', bg: '#f0efff', ink: '#211a42', price: 0 },
    { id: 'noir', name: 'Noir Gold', tag: 'SIGNATURE', note: 'A premium night-mode showcase with restrained gold details.', accent: '#d9ad55', bg: '#101114', ink: '#f8f1e2', price: 0 },
    { id: 'editorial', name: 'Editorial', tag: 'REFINED', note: 'Warm paper, expressive headlines and a boutique magazine rhythm.', accent: '#a75c46', bg: '#f6f1e9', ink: '#30251f', price: 0 },
    { id: 'studio', name: 'Studio', tag: 'CREATOR STUDIO', note: 'A precise, modular layout with crisp cyan and generous product space.', accent: '#087f9c', bg: '#edf7f8', ink: '#152c37', price: 0 },
    { id: 'bloom', name: 'Bloom', tag: 'SOFT & WARM', note: 'A welcoming, rounded storefront with peach, rose and soft contrast.', accent: '#c45878', bg: '#fff2f1', ink: '#3d2330', price: 0 },
    { id: 'pulse', name: 'Pulse', tag: 'BOLD ENERGY', note: 'A high-impact digital shop with electric colour and sharp visual edges.', accent: '#2b7cff', bg: '#101725', ink: '#eef5ff', price: 0 },
    { id: 'custom', name: 'Build your own', tag: 'CUSTOM', note: 'Shape the palette, typography, hero, product cards and page width yourself.', accent: '#6557df', bg: '#f4f5fb', ink: '#20243a', price: 0 }
  ];
  const MODES = [
    { id: 'light', label: 'Light' },
    { id: 'dark', label: 'Dark' },
    { id: 'vivid', label: 'Vivid' }
  ];
  const PALETTES = {
    classic: {
      light: { accent: '#5b50df', bg: '#f6f7fc', ink: '#1b2440', surface: '#ffffff' },
      dark: { accent: '#a79dff', bg: '#191a20', ink: '#f2f2f8', surface: '#242630' },
      vivid: { accent: '#4935db', bg: '#eceaff', ink: '#22184c', surface: '#ffffff' }
    },
    aurora: {
      light: { accent: '#6955ed', bg: '#f0efff', ink: '#211a42', surface: '#ffffff' },
      dark: { accent: '#b2a4ff', bg: '#17142a', ink: '#f5f0ff', surface: '#24203b' },
      vivid: { accent: '#7b39e8', bg: '#e9efff', ink: '#22194d', surface: '#ffffff' }
    },
    noir: {
      light: { accent: '#9a6d24', bg: '#f5f0e6', ink: '#2b241b', surface: '#fffdf8' },
      dark: { accent: '#d9ad55', bg: '#101114', ink: '#f8f1e2', surface: '#19191b' },
      vivid: { accent: '#ffc857', bg: '#211a12', ink: '#fff7e9', surface: '#2d2418' }
    },
    editorial: {
      light: { accent: '#a75c46', bg: '#f6f1e9', ink: '#30251f', surface: '#fffaf3' },
      dark: { accent: '#e7a28b', bg: '#211b19', ink: '#f4e9df', surface: '#2e2522' },
      vivid: { accent: '#c44736', bg: '#fff0e7', ink: '#3d1f1a', surface: '#fffaf3' }
    },
    studio: {
      light: { accent: '#087f9c', bg: '#edf7f8', ink: '#152c37', surface: '#ffffff' },
      dark: { accent: '#61d9e5', bg: '#10232d', ink: '#effbff', surface: '#19333e' },
      vivid: { accent: '#006fdf', bg: '#e5f2ff', ink: '#102b4c', surface: '#ffffff' }
    },
    bloom: {
      light: { accent: '#c45878', bg: '#fff2f1', ink: '#3d2330', surface: '#fffaf9' },
      dark: { accent: '#f39bb2', bg: '#271922', ink: '#fff1f4', surface: '#38222f' },
      vivid: { accent: '#e94f72', bg: '#ffe4e9', ink: '#471b2b', surface: '#fff7f8' }
    },
    pulse: {
      light: { accent: '#246ee8', bg: '#edf4ff', ink: '#142440', surface: '#ffffff' },
      dark: { accent: '#65f0d1', bg: '#101725', ink: '#eef5ff', surface: '#182337' },
      vivid: { accent: '#00a8ff', bg: '#101827', ink: '#f2fbff', surface: '#172a3a' }
    },
    custom: {
      light: { accent: '#6557df', bg: '#f4f5fb', ink: '#20243a', surface: '#ffffff' },
      dark: { accent: '#aaa0ff', bg: '#171923', ink: '#f5f5fa', surface: '#252735' },
      vivid: { accent: '#ef4fa3', bg: '#fff0f8', ink: '#35152d', surface: '#fffaff' }
    }
  };
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const appState = () => { try { return S; } catch (_) { return window.S || {}; } };
  const currentRoute = () => String(window.routeNow?.() || location.hash.replace(/^#/, '') || 'home').split('?')[0];
  const currentSeller = () => { try { return window.currentSeller?.() || null; } catch (_) { return null; } };
  const sellerId = () => String(currentSeller()?.id || appState().currentUser?.sellerId || '');
  const themeFor = (sid = sellerId()) => appState().storeThemes?.[sid] || {};
  const templateById = (id) => TEMPLATES.find((x) => x.id === id) || TEMPLATES[0];
  const validMode = (mode) => MODES.some((x) => x.id === mode) ? mode : 'light';
  const paletteFor = (id, mode = 'light') => PALETTES[id]?.[validMode(mode)] || PALETTES.classic.light;
  const liveMode = () => validMode(themeFor().pageMode || defaultMode());
  const priceTable = () => appState().platformConfig?.storePagePrices || {};
  const storeName = () => currentSeller()?.name || appState().sellers?.[sellerId()]?.name || 'Your Store';
  const safeHex = (value, fallback) => /^#[0-9a-f]{6}$/i.test(String(value || '')) ? value : fallback;
  const clamp = (n, min, max) => Math.max(min, Math.min(max, Number(n) || min));

  const style = document.createElement('style');
  style.id = 'se-store-designer-style';
  style.textContent = `
  .se-store-design-cta{position:relative;isolation:isolate;display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:44px;padding:0 16px;border:1px solid #6558e8;border-radius:12px;background:linear-gradient(110deg,#5146df,#8069f5);color:#fff!important;font:800 13px/1.2 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;white-space:nowrap;text-decoration:none;box-shadow:0 8px 22px rgba(80,68,213,.22);cursor:pointer;animation:seStoreCtaPulse 2.3s ease-in-out infinite}
  .se-store-design-cta:hover{filter:brightness(1.06);transform:translateY(-1px)}.se-store-design-cta:focus-visible{outline:3px solid rgba(101,88,232,.34);outline-offset:3px}.se-store-design-cta svg{width:17px;height:17px;flex:none;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
  @keyframes seStoreCtaPulse{0%,100%{box-shadow:0 7px 20px rgba(80,68,213,.20)}50%{box-shadow:0 9px 30px rgba(80,68,213,.46),0 0 0 5px rgba(102,87,232,.09)}}
  .se-store-designer{--se-sd-ink:#20243a;--se-sd-muted:#697085;max-width:1180px;margin:0 auto;padding:clamp(16px,2.8vw,32px);color:var(--se-sd-ink);font:14px/1.5 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;box-sizing:border-box}.se-store-designer *{box-sizing:border-box}.se-store-designer button,.se-store-preview-overlay button{font:inherit;cursor:pointer}.se-store-design-heading{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;margin:0 0 20px}.se-store-design-heading h1{margin:0 0 5px;font-size:clamp(24px,3vw,34px);line-height:1.15;letter-spacing:-.035em}.se-store-design-heading p{margin:0;color:var(--se-sd-muted);max-width:680px}.se-store-design-actions{display:flex;flex-wrap:wrap;gap:8px;flex:none}.se-store-button{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:44px;padding:0 14px;border:1px solid #dedfec;border-radius:11px;background:#fff;color:#292d40;font-weight:750;text-decoration:none}.se-store-button:hover{border-color:#8175ed;background:#f8f7ff}.se-store-button.primary{border-color:#5b50df;background:#5b50df;color:#fff}.se-store-button:disabled{opacity:.52;cursor:not-allowed}.se-store-livebar{display:flex;align-items:center;justify-content:space-between;gap:14px;margin:18px 0 24px;padding:16px 18px;border:1px solid #e4e3ef;border-radius:16px;background:linear-gradient(135deg,#fff,#f8f7ff);box-shadow:0 8px 24px rgba(32,34,61,.05)}.se-store-livebar-copy{min-width:0}.se-store-livebar-copy small{display:block;color:#696e83;font-size:11px;font-weight:850;letter-spacing:.1em;text-transform:uppercase}.se-store-livebar-copy strong{display:block;margin-top:3px;font-size:16px}.se-store-livebar-actions{display:flex;align-items:center;justify-content:flex-end;gap:8px;flex-wrap:wrap}.se-store-switcher{display:flex;flex-wrap:wrap;gap:6px}.se-store-switcher button{min-height:36px;padding:0 11px;border:1px solid #e1e1ed;border-radius:999px;background:#fff;color:#52566b;font-size:12px;font-weight:750}.se-store-switcher button[aria-pressed="true"]{border-color:#6558e8;background:#f0eeff;color:#4539bf}
  .se-store-gallery-head{display:flex;align-items:end;justify-content:space-between;gap:12px;margin:0 0 12px}.se-store-gallery-head h2,.se-store-custom-head h2{margin:0;font-size:19px;letter-spacing:-.02em}.se-store-gallery-head p,.se-store-custom-head p{margin:3px 0 0;color:var(--se-sd-muted);font-size:13px}.se-store-template-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.se-store-template-card{min-width:0;overflow:hidden;border:1px solid #e5e4ef;border-radius:18px;background:#fff;box-shadow:0 8px 24px rgba(27,31,57,.055);transition:transform .16s,border-color .16s,box-shadow .16s}.se-store-template-card:hover{transform:translateY(-2px);border-color:#c4bdf4;box-shadow:0 13px 32px rgba(27,31,57,.1)}.se-store-template-card.is-active{border:2px solid #6357e5;box-shadow:0 0 0 4px rgba(99,87,229,.1)}.se-store-thumb{height:158px;position:relative;overflow:hidden;padding:14px;background:var(--thumb-bg,#f2f2fc);color:var(--thumb-ink,#20243a)}.se-store-thumb[data-template="aurora"]{--thumb-bg:radial-gradient(circle at 85% 0,#b8b2ff,transparent 42%),linear-gradient(135deg,#f1efff,#edf8ff);--thumb-ink:#221e44}.se-store-thumb[data-template="noir"]{--thumb-bg:radial-gradient(circle at 82% 5%,#5d4720,transparent 38%),linear-gradient(135deg,#0d0e11,#1c1b1c);--thumb-ink:#f7f0df}.se-store-thumb[data-template="editorial"]{--thumb-bg:linear-gradient(135deg,#f8f1e5,#eee3d6);--thumb-ink:#34251d}.se-store-thumb[data-template="studio"]{--thumb-bg:linear-gradient(135deg,#d9f4f4,#e7efff);--thumb-ink:#173541}.se-store-thumb[data-template="custom"]{--thumb-bg:linear-gradient(135deg,#ece8ff,#f4f5fb);--thumb-ink:#272348}.se-thumb-top{display:flex;align-items:center;gap:7px;font-size:9px;font-weight:800}.se-thumb-logo{width:18px;height:18px;display:grid;place-items:center;border-radius:6px;background:var(--thumb-ink);color:var(--thumb-bg);font-size:8px}.se-thumb-hero{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:12px;padding:10px;border:1px solid color-mix(in srgb,var(--thumb-ink) 14%,transparent);border-radius:10px;background:color-mix(in srgb,var(--thumb-bg) 72%,white 28%)}.se-thumb-hero b{display:block;font-size:14px;line-height:1.1;letter-spacing:-.03em}.se-thumb-hero span{display:block;margin-top:4px;font-size:8px;opacity:.72}.se-thumb-chip{flex:none;padding:5px 7px;border-radius:999px;background:#6758e8;color:white;font-size:7px;font-weight:800}.se-thumb-products{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-top:8px}.se-thumb-products i{height:35px;border:1px solid color-mix(in srgb,var(--thumb-ink) 13%,transparent);border-radius:7px;background:linear-gradient(140deg,color-mix(in srgb,var(--thumb-ink) 13%,transparent),color-mix(in srgb,var(--thumb-bg) 65%,white 35%))}.se-store-card-body{padding:14px 15px 15px}.se-store-card-title{display:flex;align-items:flex-start;justify-content:space-between;gap:8px}.se-store-card-title h3{margin:0;font-size:16px;line-height:1.25;letter-spacing:-.02em}.se-store-badge{display:inline-flex;flex:none;padding:4px 7px;border-radius:999px;background:#f1efff;color:#5144ce;font-size:9px;font-weight:850;letter-spacing:.04em}.se-store-card-body p{min-height:40px;margin:7px 0 12px;color:#697085;font-size:12px;line-height:1.5}.se-store-price{font-size:11px;font-weight:850;color:#268152}.se-store-card-actions{display:flex;gap:8px}.se-store-card-actions .se-store-button{flex:1;min-width:0;padding:0 8px;font-size:12px}.se-store-card-actions .se-store-button.primary{flex:1.2}.se-store-lock-note{margin:8px 0 0!important;color:#9a5b19!important;font-size:11px!important;min-height:0!important}
  .se-store-custom-panel{margin-top:22px;padding:20px;border:1px solid #e4e3ef;border-radius:18px;background:#fff}.se-store-custom-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:16px}.se-store-custom-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.se-store-control{display:grid;gap:6px;min-width:0}.se-store-control>span{font-size:12px;font-weight:800}.se-store-control input[type="color"]{width:100%;height:44px;padding:4px;border:1px solid #dedfec;border-radius:10px;background:#fff}.se-store-control select{width:100%;min-height:44px;padding:0 11px;border:1px solid #dedfec;border-radius:10px;background:#fff;color:#25293c;font:inherit}.se-store-control input[type="range"]{width:100%;accent-color:#6357e5}.se-store-range-label{display:flex;align-items:center;justify-content:space-between;gap:8px;color:#62697b;font-size:11px}.se-store-custom-foot{display:flex;justify-content:flex-end;gap:8px;margin-top:16px}.se-store-footnote{margin:12px 0 0;color:#6a7080;font-size:11px;line-height:1.5}
  .se-store-preview-overlay{position:fixed;inset:0;z-index:2147483001;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(12,15,29,.72);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}.se-store-preview-dialog{display:flex;flex-direction:column;width:min(1100px,100%);height:min(92dvh,900px);overflow:hidden;border:1px solid rgba(255,255,255,.24);border-radius:20px;background:#f7f8fc;box-shadow:0 26px 90px rgba(0,0,0,.35)}.se-store-preview-toolbar{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 14px;border-bottom:1px solid #e6e6ee;background:#fff}.se-store-preview-toolbar strong{display:block;font-size:13px}.se-store-preview-toolbar small{display:block;color:#737789;font-size:11px}.se-store-preview-tools{display:flex;gap:6px}.se-store-preview-tools button{min-height:38px;padding:0 11px;border:1px solid #dedfec;border-radius:9px;background:#fff;color:#33364a;font-weight:750}.se-store-preview-tools button[aria-pressed="true"]{border-color:#6558e8;background:#f1efff;color:#4c40c5}.se-store-preview-tools button.se-preview-close{width:40px;padding:0;font-size:20px}.se-store-preview-stage{flex:1;min-height:0;overflow:auto;padding:18px;background:#eceef5}.se-store-preview-frame{min-height:100%;margin:0 auto;overflow:hidden;border:1px solid #d9dbe5;border-radius:14px;background:#fff;box-shadow:0 10px 35px rgba(22,28,51,.12);transition:width .18s}.se-store-preview-frame.is-mobile{width:min(390px,100%);min-height:680px;max-height:100%;border-radius:24px}.se-store-preview-page{--sp-accent:#5b50df;--sp-bg:#f6f7fc;--sp-ink:#1b2440;--sp-radius:18px;min-height:100%;padding:18px 5.5% 34px;background:var(--sp-bg);color:var(--sp-ink);font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}.se-store-preview-nav{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 auto 16px;max-width:1050px;font-size:11px;font-weight:800}.se-store-preview-brand{display:flex;align-items:center;gap:8px;min-width:0}.se-store-preview-logo{width:30px;height:30px;display:grid;place-items:center;flex:none;border-radius:10px;background:var(--sp-accent);color:#fff;font-size:10px}.se-store-preview-hero{display:grid;grid-template-columns:1.3fr .8fr;align-items:center;gap:20px;max-width:1050px;margin:0 auto 17px;padding:clamp(20px,4vw,40px);border:1px solid color-mix(in srgb,var(--sp-ink) 11%,transparent);border-radius:var(--sp-radius);background:color-mix(in srgb,var(--sp-bg) 74%,white 26%);box-shadow:0 14px 35px rgba(22,27,52,.07)}.se-store-preview-kicker{font-size:9px;font-weight:850;letter-spacing:.15em;text-transform:uppercase;color:var(--sp-accent)}.se-store-preview-hero h1{margin:8px 0;font-size:clamp(24px,4.2vw,44px);line-height:1.02;letter-spacing:-.045em}.se-store-preview-hero p{max-width:520px;margin:0;color:color-mix(in srgb,var(--sp-ink) 75%,transparent);font-size:12px;line-height:1.65}.se-store-preview-hero button{margin-top:14px;min-height:38px;padding:0 14px;border:0;border-radius:10px;background:var(--sp-accent);color:#fff;font-size:11px;font-weight:850}.se-store-preview-feature{padding:12px;border:1px solid color-mix(in srgb,var(--sp-accent) 38%,transparent);border-radius:14px;background:color-mix(in srgb,var(--sp-bg) 70%,white 30%)}.se-store-preview-feature-art{height:115px;display:grid;place-items:center;margin-bottom:9px;border-radius:10px;background:linear-gradient(135deg,color-mix(in srgb,var(--sp-accent) 50%,#1c2242),#151927);color:#fff;font-size:11px;font-weight:850;text-align:center;padding:12px}.se-store-preview-feature b{display:block;font-size:11px;line-height:1.35}.se-store-preview-stats{display:flex;gap:18px;max-width:1050px;margin:0 auto 22px;color:var(--sp-accent);font-size:10px;font-weight:800}.se-store-preview-products{max-width:1050px;margin:0 auto}.se-store-preview-products h2{margin:0;font-size:19px;letter-spacing:-.03em}.se-store-preview-products>p{margin:3px 0 12px;color:#737789;font-size:11px}.se-store-preview-product-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.se-store-preview-product{overflow:hidden;border:1px solid color-mix(in srgb,var(--sp-ink) 12%,transparent);border-radius:var(--sp-radius);background:color-mix(in srgb,var(--sp-bg) 75%,white 25%)}.se-store-preview-product-art{height:105px;display:grid;place-items:center;background:linear-gradient(145deg,color-mix(in srgb,var(--sp-accent) 22%,var(--sp-bg)),color-mix(in srgb,var(--sp-accent) 5%,white));color:var(--sp-accent);font-size:11px;font-weight:850;text-align:center;padding:12px}.se-store-preview-product-info{padding:9px}.se-store-preview-product-info b{display:block;font-size:10px;line-height:1.35}.se-store-preview-product-info span{display:block;margin-top:6px;color:var(--sp-accent);font-size:10px;font-weight:850}.se-store-preview-page[data-template="noir"]{--sp-bg:#101114;--sp-ink:#f8f1e2}.se-store-preview-page[data-template="noir"] .se-store-preview-hero,.se-store-preview-page[data-template="noir"] .se-store-preview-feature,.se-store-preview-page[data-template="noir"] .se-store-preview-product{background:#19191b}.se-store-preview-page[data-template="editorial"]{font-family:Georgia,"Times New Roman",serif}.se-store-preview-page[data-template="editorial"] .se-store-preview-hero{background:#fbf7ef}.se-store-preview-page[data-template="studio"] .se-store-preview-hero{background:linear-gradient(120deg,#e4faf9,#f0f3ff)}.se-store-preview-page[data-template="aurora"] .se-store-preview-hero{background:radial-gradient(circle at 100% 0,#dcd6ff,transparent 48%),linear-gradient(120deg,#f9f7ff,#f0faff)}
  .se-storefront{--se-store-accent:#5b50df;--se-store-bg:#f6f7fc;--se-store-ink:#1b2440;--se-store-radius:18px;--se-store-scale:1;--se-store-cols:3;background:var(--se-store-bg)!important;color:var(--se-store-ink)!important;min-height:100vh}.se-storefront .container{max-width:1180px}.se-storefront .profile-head{padding:clamp(17px,3vw,30px);border:1px solid color-mix(in srgb,var(--se-store-ink) 12%,transparent);border-radius:var(--se-store-radius);background:color-mix(in srgb,var(--se-store-bg) 76%,white 24%);box-shadow:0 12px 34px rgba(22,28,52,.06)}.se-storefront .profile-meta h1{font-size:calc(clamp(26px,3.2vw,38px)*var(--se-store-scale));letter-spacing:-.04em}.se-storefront .seller-products{grid-template-columns:repeat(var(--se-store-cols),minmax(0,1fr));gap:16px}.se-storefront .seller-products.list-view{grid-template-columns:1fr}.se-storefront .seller-products>*{border-radius:var(--se-store-radius);overflow:hidden;border-color:color-mix(in srgb,var(--se-store-ink) 12%,transparent)}.se-storefront .seller-tools .btn.primary,.se-storefront .seller-action-buttons .btn.primary{background:var(--se-store-accent);border-color:var(--se-store-accent)}.se-storefront.se-storefront-aurora{--se-store-accent:#6955ed;--se-store-bg:#f0efff;--se-store-ink:#211a42;background:radial-gradient(circle at 88% 2%,#d4d0ff 0,transparent 28%),linear-gradient(145deg,#f7f5ff,#eef9ff)!important}.se-storefront.se-storefront-aurora .profile-head{border-color:#c6c0f5;background:linear-gradient(120deg,rgba(255,255,255,.94),rgba(247,247,255,.82))}.se-storefront.se-storefront-noir{--se-store-accent:#d9ad55;--se-store-bg:#101114;--se-store-ink:#f8f1e2;background:radial-gradient(circle at 85% 0,#382c16,transparent 32%),#101114!important}.se-storefront.se-storefront-noir .profile-head,.se-storefront.se-storefront-noir .seller-products>*{background:#19191b!important;border-color:#514226!important;color:#f8f1e2!important}.se-storefront.se-storefront-noir .muted,.se-storefront.se-storefront-noir .section-head p{color:#bbb5a7!important}.se-storefront.se-storefront-editorial{--se-store-accent:#a75c46;--se-store-bg:#f6f1e9;--se-store-ink:#30251f;background:linear-gradient(145deg,#fbf7ef,#f2e9de)!important;font-family:Georgia,"Times New Roman",serif}.se-storefront.se-storefront-editorial .profile-head,.se-storefront.se-storefront-editorial .seller-products>*{background:#fbf7ef!important;border-color:#e5d8c9!important}.se-storefront.se-storefront-editorial .profile-meta h1,.se-storefront.se-storefront-editorial .section-head h2{font-family:Georgia,"Times New Roman",serif}.se-storefront.se-storefront-studio{--se-store-accent:#087f9c;--se-store-bg:#edf7f8;--se-store-ink:#152c37;background:radial-gradient(circle at 90% 5%,#ccf0ee,transparent 30%),linear-gradient(145deg,#f3fbfb,#eef2ff)!important}.se-storefront.se-storefront-studio .profile-head{background:linear-gradient(115deg,#e7fbfa,#f4f6ff);border-color:#b9e4e2}.se-storefront.se-storefront-custom .profile-head,.se-storefront.se-storefront-custom .seller-products>*{background:color-mix(in srgb,var(--se-store-bg) 72%,white 28%)}
  .se-store-preview-page[data-template="noir"] .se-store-preview-products>p{color:#c0b9aa}.se-store-preview-page[data-template="noir"] .se-store-preview-product-info span{color:#e5c36f}
  @media(max-width:900px){.se-store-template-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.se-store-preview-hero{grid-template-columns:1fr .75fr}}
  @media(max-width:640px){.se-store-design-cta{width:100%;white-space:normal}.se-store-design-heading,.se-store-livebar,.se-store-custom-head{align-items:stretch;flex-direction:column}.se-store-livebar-actions{justify-content:flex-start}.se-store-template-grid{grid-template-columns:1fr}.se-store-thumb{height:174px}.se-store-custom-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.se-store-preview-overlay{padding:8px}.se-store-preview-dialog{height:calc(100dvh - 16px);border-radius:16px}.se-store-preview-toolbar{align-items:flex-start}.se-store-preview-tools{gap:4px}.se-store-preview-tools button{padding:0 8px;font-size:11px}.se-store-preview-stage{padding:9px}.se-store-preview-page{padding:14px 12px 24px}.se-store-preview-hero{grid-template-columns:1fr;padding:20px}.se-store-preview-feature{max-width:100%}.se-store-preview-product-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.se-store-preview-product-art{height:90px}.se-storefront .seller-products{grid-template-columns:repeat(2,minmax(0,1fr))}.se-storefront .seller-products.list-view{grid-template-columns:1fr}}
  @media(max-width:390px){.se-store-custom-grid{grid-template-columns:1fr}.se-store-preview-tools button[data-preview-device="desktop"]{display:none}.se-store-preview-product-grid{grid-template-columns:1fr}.se-store-preview-product-art{height:120px}.se-storefront .seller-products{grid-template-columns:1fr}}
  @media(prefers-reduced-motion:reduce){.se-store-design-cta{animation:none!important;transition:none!important}.se-store-template-card{transition:none!important}}
  html[data-theme="dark"] .se-store-designer{color:#eff1fa}html[data-theme="dark"] .se-store-livebar,html[data-theme="dark"] .se-store-template-card,html[data-theme="dark"] .se-store-custom-panel{background:#171f32;border-color:#3b4760;color:#eff1fa}html[data-theme="dark"] .se-store-livebar{background:linear-gradient(135deg,#171f32,#20213d)}html[data-theme="dark"] .se-store-card-body p,html[data-theme="dark"] .se-store-gallery-head p,html[data-theme="dark"] .se-store-custom-head p{color:#bbc5d7}html[data-theme="dark"] .se-store-button,html[data-theme="dark"] .se-store-switcher button{background:#202b42;color:#f1f3fb;border-color:#46536c}html[data-theme="dark"] .se-store-button.primary{background:#6556e8;border-color:#8177f5}html[data-theme="dark"] .se-store-control select,html[data-theme="dark"] .se-store-control input[type="color"]{background:#11192b;color:#f2f4fb;border-color:#46536c}html[data-theme="dark"] .se-store-preview-toolbar{background:#151c2d;color:#f1f3fb;border-color:#3c465c}html[data-theme="dark"] .se-store-preview-tools button{background:#202b42;color:#f1f3fb;border-color:#46536c}
  `;
  document.head.appendChild(style);

  const polishStyle = document.createElement('style');
  polishStyle.id = 'se-store-designer-polish';
  polishStyle.textContent = `
  .se-store-design-cta{transition:transform .18s ease,filter .18s ease,box-shadow .25s ease}
  .se-store-design-heading>div:first-child{min-width:0}
  .se-store-designer{animation:seDesignerEnter .34s ease-out both}
  .se-store-template-card{animation:seTemplateIn .42s cubic-bezier(.2,.7,.2,1) both}
  .se-store-template-card:nth-child(2){animation-delay:.035s}.se-store-template-card:nth-child(3){animation-delay:.07s}.se-store-template-card:nth-child(4){animation-delay:.105s}.se-store-template-card:nth-child(5){animation-delay:.14s}.se-store-template-card:nth-child(6){animation-delay:.175s}.se-store-template-card:nth-child(7){animation-delay:.21s}.se-store-template-card:nth-child(8){animation-delay:.245s}
  .se-store-template-card.is-active .se-store-thumb:after{content:\"LIVE DESIGN\";position:absolute;right:10px;top:10px;padding:5px 8px;border:1px solid rgba(255,255,255,.44);border-radius:999px;background:rgba(30,28,53,.72);color:#fff;font-size:8px;font-weight:900;letter-spacing:.08em;backdrop-filter:blur(6px)}
  .se-store-mode-block{display:grid;gap:7px;margin:0 0 12px}
  .se-store-mode-caption{color:#62697c;font-size:10px;font-weight:850;letter-spacing:.06em;text-transform:uppercase}
  .se-store-mode-switch{display:flex;gap:5px;flex-wrap:wrap}
  .se-store-mode-switch button{min-height:32px;padding:0 10px;border:1px solid #e1e2eb;border-radius:9px;background:#fff;color:#555a6c;font-size:11px;font-weight:750;transition:background .15s,border-color .15s,color .15s,transform .15s}
  .se-store-mode-switch button:hover{transform:translateY(-1px);border-color:#aaa2ed}
  .se-store-mode-switch button[aria-pressed=\"true\"]{border-color:#6558e8;background:#f0eeff;color:#483dc2;box-shadow:inset 0 0 0 1px rgba(101,88,232,.08)}
  .se-store-thumb{transition:background .24s ease,color .24s ease}
  .se-store-thumb[data-template=\"bloom\"]{--thumb-bg:radial-gradient(circle at 90% 2%,#ffd1d6,transparent 37%),linear-gradient(145deg,#fff0ee,#fce8ef);--thumb-ink:#54283b}
  .se-store-thumb[data-template=\"pulse\"]{--thumb-bg:radial-gradient(circle at 85% 0,#176e9a,transparent 42%),linear-gradient(135deg,#101725,#18223a);--thumb-ink:#f1fbff}
  .se-store-thumb[data-template=\"bloom\"] .se-thumb-hero{border-radius:22px 10px 22px 10px}
  .se-store-thumb[data-template=\"pulse\"] .se-thumb-hero{border-radius:5px;border-color:#34d8ff;box-shadow:0 0 15px #0cb7ff30}
  .se-store-thumb[data-mode=\"dark\"]{--thumb-bg:linear-gradient(135deg,#181923,#292a37);--thumb-ink:#f6f4ff}
  .se-store-thumb[data-mode=\"vivid\"]{filter:saturate(1.25)}
  .se-store-thumb[data-template=\"noir\"][data-mode=\"light\"]{--thumb-bg:linear-gradient(135deg,#faf3e4,#e8d9b9);--thumb-ink:#2b241b}
  .se-store-thumb[data-template=\"noir\"][data-mode=\"vivid\"]{--thumb-bg:radial-gradient(circle at 80% 0,#825600,transparent 45%),linear-gradient(135deg,#21190d,#302313);--thumb-ink:#fff5d8}
  .se-store-thumb[data-template=\"editorial\"] .se-thumb-hero{border-radius:3px;border-left:3px solid #a75c46}
  .se-store-thumb[data-template=\"studio\"] .se-thumb-products i{border-radius:3px}
  .se-store-preview-dialog{animation:sePreviewEnter .22s cubic-bezier(.2,.7,.2,1) both}
  .se-store-preview-page{transition:background .25s,color .25s}
  .se-store-preview-page[data-template=\"classic\"] .se-store-preview-hero{border-radius:14px}
  .se-store-preview-page[data-template=\"aurora\"] .se-store-preview-hero{background:radial-gradient(circle at 100% 0,#dcd6ff,transparent 48%),linear-gradient(120deg,#f9f7ff,#f0faff);border-color:#c6c0f5}
  .se-store-preview-page[data-template=\"noir\"] .se-store-preview-nav{font-family:Georgia,\"Times New Roman\",serif;letter-spacing:.02em}
  .se-store-preview-page[data-template=\"editorial\"] .se-store-preview-hero{border-width:0 0 1px;border-radius:0;box-shadow:none}
  .se-store-preview-page[data-template=\"studio\"] .se-store-preview-product{border-radius:6px}
  .se-store-preview-page[data-template=\"bloom\"] .se-store-preview-hero,.se-store-preview-page[data-template=\"bloom\"] .se-store-preview-product{border-radius:26px}
  .se-store-preview-page[data-template=\"pulse\"] .se-store-preview-hero{border-radius:8px;border-color:var(--sp-accent);box-shadow:0 0 28px color-mix(in srgb,var(--sp-accent) 18%,transparent)}
  .se-store-preview-page[data-template=\"custom\"] .se-store-preview-products{max-width:var(--sp-width,1050px)}
  .se-store-preview-page[data-mode=\"dark\"]{background:var(--sp-bg);color:var(--sp-ink)}
  .se-store-preview-page[data-mode=\"dark"] .se-store-preview-hero,.se-store-preview-page[data-mode=\"dark"] .se-store-preview-feature,.se-store-preview-page[data-mode=\"dark"] .se-store-preview-product{background:var(--sp-surface,#242630);border-color:rgba(255,255,255,.16)}
  .se-store-preview-page[data-mode=\"vivid\"] .se-store-preview-kicker{font-weight:950}
  .se-store-preview-page[data-mode=\"vivid\"] .se-store-preview-hero{box-shadow:0 16px 44px color-mix(in srgb,var(--sp-accent) 16%,transparent)}
  .se-storefront[data-se-store-mode=\"dark\"] .profile-head,.se-storefront[data-se-store-mode=\"dark\"] .seller-products>*{background:var(--se-store-surface,#242630)!important;border-color:rgba(255,255,255,.18)!important;color:var(--se-store-ink)!important}
  .se-storefront[data-se-store-mode=\"dark\"] .muted,.se-storefront[data-se-store-mode=\"dark\"] .section-head p{color:rgba(255,255,255,.72)!important}
  .se-storefront[data-se-store-mode=\"vivid\"] .profile-head{box-shadow:0 16px 42px color-mix(in srgb,var(--se-store-accent) 18%,transparent)}
  .se-storefront.se-storefront-aurora .profile-head{position:relative;overflow:hidden}
  .se-storefront.se-storefront-aurora .profile-head:after{content:\"\";position:absolute;inset:0 auto 0 0;width:4px;background:linear-gradient(180deg,var(--se-store-accent),transparent);pointer-events:none}
  .se-storefront.se-storefront-noir .profile-meta h1{font-family:Georgia,\"Times New Roman\",serif;font-weight:650;letter-spacing:.01em}
  .se-storefront.se-storefront-editorial .seller-products>*{box-shadow:none!important;border-radius:4px!important}
  .se-storefront.se-storefront-studio .seller-products>*{border-radius:8px!important;box-shadow:0 8px 22px rgba(8,127,156,.08)}
  .se-storefront.se-storefront-bloom{background-image:radial-gradient(ellipse at 95% 3%,#ffdce1 0,transparent 25%),linear-gradient(150deg,var(--se-store-bg),#fff9f7)!important}
  .se-storefront.se-storefront-bloom .profile-head{border-radius:28px 12px 28px 12px!important;background:color-mix(in srgb,var(--se-store-surface,#fffaf9) 91%,var(--se-store-accent) 9%)}
  .se-storefront.se-storefront-bloom .seller-products>*{border-radius:24px 10px 24px 10px!important;box-shadow:0 9px 25px rgba(126,55,84,.09)}
  .se-storefront.se-storefront-pulse{background-image:radial-gradient(circle at 90% 2%,color-mix(in srgb,var(--se-store-accent) 20%,transparent),transparent 28%),linear-gradient(155deg,var(--se-store-bg),#101725)!important}
  .se-storefront.se-storefront-pulse .profile-head{border-radius:9px!important;border-color:color-mix(in srgb,var(--se-store-accent) 45%,transparent)!important;box-shadow:0 0 28px color-mix(in srgb,var(--se-store-accent) 12%,transparent)}
  .se-storefront.se-storefront-pulse .seller-products>*{border-radius:8px!important;border-color:color-mix(in srgb,var(--se-store-accent) 38%,transparent)!important}
  .se-storefront.se-storefront-custom{--se-store-columns:3;--se-store-width:1180px;--se-store-font:system-ui,-apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif}
  .se-storefront.se-storefront-custom .container{max-width:var(--se-store-width)!important}
  .se-storefront.se-storefront-custom .profile-head,.se-storefront.se-storefront-custom .seller-products>*{background:var(--se-store-surface,#fff)!important;color:var(--se-store-ink)!important;border-radius:var(--se-store-radius)!important}
  .se-storefront.se-storefront-custom .seller-products{grid-template-columns:repeat(var(--se-store-columns),minmax(0,1fr))!important}
  .se-storefront.se-storefront-custom .profile-meta h1{font-family:var(--se-store-font)!important;font-size:calc(clamp(26px,3.2vw,38px)*var(--se-store-scale))!important}
  .se-storefront.se-storefront-custom[data-se-store-hero=\"center\"] .profile-head{justify-content:center;text-align:center;flex-wrap:wrap}
  .se-storefront.se-storefront-custom[data-se-store-hero=\"center\"] .profile-logo{margin:0 auto}
  .se-storefront.se-storefront-custom[data-se-store-hero=\"minimal\"] .profile-head{background:transparent!important;border-width:0 0 1px!important;box-shadow:none!important;border-radius:0!important}
  .se-storefront .profile-head,.se-storefront .seller-products>*{animation:seStoreRise .42s cubic-bezier(.2,.7,.2,1) both}
  .se-storefront .seller-products>*:nth-child(2){animation-delay:.045s}.se-storefront .seller-products>*:nth-child(3){animation-delay:.09s}.se-storefront .seller-products>*:nth-child(4){animation-delay:.135s}.se-storefront .seller-products>*:nth-child(5){animation-delay:.18s}.se-storefront .seller-products>*:nth-child(6){animation-delay:.225s}
  @media(hover:hover){.se-storefront .seller-products>*{transition:transform .2s ease,box-shadow .2s ease}.se-storefront .seller-products>*:hover{transform:translateY(-4px);box-shadow:0 15px 32px rgba(20,26,48,.13)}}
  @media(max-width:640px){.se-store-mode-switch button{min-height:36px;padding:0 9px}.se-store-mode-block{margin-bottom:10px}.se-store-template-card.is-active .se-store-thumb:after{top:8px;right:8px}.se-storefront.se-storefront-custom .seller-products{grid-template-columns:repeat(2,minmax(0,1fr))!important}.se-storefront.se-storefront-custom[data-se-store-layout=\"list\"] .seller-products{grid-template-columns:1fr!important}}
  @media(max-width:390px){.se-storefront.se-storefront-custom .seller-products{grid-template-columns:1fr!important}}
  @keyframes seDesignerEnter{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}
  @keyframes seTemplateIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
  @keyframes sePreviewEnter{from{opacity:0;transform:translateY(8px) scale(.985)}to{opacity:1;transform:translateY(0) scale(1)}}
  @keyframes seStoreRise{from{opacity:.4;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
  @media(prefers-reduced-motion:reduce){.se-store-designer,.se-store-template-card,.se-store-preview-dialog,.se-storefront .profile-head,.se-storefront .seller-products>*{animation:none!important}.se-store-design-cta,.se-store-template-card,.se-store-mode-switch button,.se-store-preview-page{transition:none!important}}
  html[data-theme=\"dark\"] .se-store-mode-caption{color:#bbc5d7}html[data-theme=\"dark\"] .se-store-mode-switch button{background:#202b42;color:#d7deed;border-color:#46536c}html[data-theme=\"dark\"] .se-store-mode-switch button[aria-pressed=\"true\"]{background:#302b5a;color:#f4f1ff;border-color:#a99eff}
  .se-store-overline{display:block;margin:0 0 7px;color:#6358d5;font-size:10px;font-weight:900;letter-spacing:.14em}
  .se-store-live-mode{display:inline-flex;vertical-align:middle;margin-left:6px;padding:4px 8px;border:1px solid #e1def8;border-radius:999px;background:#f1efff;color:#5144ce;font-size:10px;font-weight:800}
  .se-store-live-modes{display:grid;gap:4px}.se-store-live-modes .se-store-mode-caption{font-size:9px}
  .se-store-thumb{background:radial-gradient(circle at 90% 0,color-mix(in srgb,var(--thumb-accent) 27%,transparent),transparent 40%),linear-gradient(145deg,var(--thumb-surface),color-mix(in srgb,var(--thumb-surface) 85%,var(--thumb-accent) 15%))}
  .se-store-thumb[data-mode="dark"]{background:radial-gradient(circle at 92% 0,color-mix(in srgb,var(--thumb-accent) 32%,transparent),transparent 42%),linear-gradient(145deg,var(--thumb-surface),color-mix(in srgb,var(--thumb-surface) 82%,#000 18%))}
  .se-store-thumb[data-mode="vivid"]{background:radial-gradient(circle at 90% 0,color-mix(in srgb,var(--thumb-accent) 44%,transparent),transparent 44%),linear-gradient(145deg,var(--thumb-surface),color-mix(in srgb,var(--thumb-surface) 76%,var(--thumb-accent) 24%))}
  .se-thumb-logo-img{width:20px;height:20px;flex:none;border-radius:7px;object-fit:cover}.se-thumb-logo{width:20px;height:20px;flex:none}
  .se-thumb-hero{background:color-mix(in srgb,var(--thumb-surface) 84%,white 16%);border-color:color-mix(in srgb,var(--thumb-ink) 18%,transparent)}.se-thumb-chip{background:var(--thumb-accent)}
  .se-thumb-products i{position:relative;display:grid;place-items:center;overflow:hidden;padding:3px;background:color-mix(in srgb,var(--thumb-surface) 82%,var(--thumb-accent) 18%);color:var(--thumb-ink);font-size:7px;font-style:normal;font-weight:750;text-align:center}.se-thumb-products img{width:100%;height:100%;position:absolute;inset:0;object-fit:cover}.se-thumb-products span{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
  .se-store-preview-tools{align-items:center;flex-wrap:wrap;justify-content:flex-end}.se-store-preview-mode-switch{gap:4px}.se-store-preview-mode-switch button{min-height:34px;padding:0 9px;font-size:10px}
  .se-store-preview-logo-img{width:30px;height:30px;flex:none;border-radius:10px;object-fit:cover}.se-store-preview-feature-img{display:block;width:100%;height:145px;margin-bottom:9px;border-radius:10px;object-fit:cover;background:#e6e8ef}
  .se-store-preview-product-art{position:relative;overflow:hidden}.se-store-preview-product-art img{width:100%;height:100%;position:absolute;inset:0;object-fit:cover}.se-store-preview-product-art span{position:relative;z-index:1;max-width:100%;padding:8px}.se-store-preview-product-grid{grid-template-columns:repeat(var(--sp-columns,3),minmax(0,1fr))}
  .se-store-preview-page[data-template="classic"] .se-store-preview-hero{border-radius:14px}
  .se-store-preview-page[data-template="aurora"] .se-store-preview-hero{background:radial-gradient(circle at 100% 0,#dcd6ff,transparent 48%),linear-gradient(120deg,#f9f7ff,#f0faff);border-color:#c6c0f5}
  .se-store-preview-page[data-template="noir"] .se-store-preview-nav,.se-store-preview-page[data-template="editorial"] .se-store-preview-hero h1{font-family:Georgia,"Times New Roman",serif;letter-spacing:.01em}
  .se-store-preview-page[data-template="editorial"] .se-store-preview-hero{border-width:0 0 1px;border-radius:0;box-shadow:none}
  .se-store-preview-page[data-template="studio"] .se-store-preview-hero{grid-template-columns:1.1fr .9fr;border-radius:10px}.se-store-preview-page[data-template="studio"] .se-store-preview-product{border-radius:6px}
  .se-store-preview-page[data-template="bloom"] .se-store-preview-hero{grid-template-columns:1.15fr .85fr;background:linear-gradient(135deg,#fff7f3,#ffe7ec);border-radius:26px}.se-store-preview-page[data-template="bloom"] .se-store-preview-product{border-radius:24px}
  .se-store-preview-page[data-template="pulse"] .se-store-preview-hero{grid-template-columns:1.25fr .75fr;background:linear-gradient(120deg,#101725,#172b44);color:#eef5ff;border-radius:8px;border-color:var(--sp-accent);box-shadow:0 0 28px color-mix(in srgb,var(--sp-accent) 18%,transparent)}.se-store-preview-page[data-template="pulse"] .se-store-preview-hero p,.se-store-preview-page[data-template="pulse"] .se-store-preview-products>p{color:rgba(238,245,255,.74)}
  .se-store-preview-page[data-template="custom"] .se-store-preview-hero{grid-template-columns:1.2fr .8fr;background:var(--sp-surface);max-width:var(--sp-width,1050px)}.se-store-preview-page[data-template="custom"][data-hero="center"] .se-store-preview-hero{grid-template-columns:1fr;text-align:center}.se-store-preview-page[data-template="custom"][data-hero="minimal"] .se-store-preview-hero{grid-template-columns:1fr;border-width:0 0 1px;border-radius:0;box-shadow:none}.se-store-preview-page[data-template="custom"][data-button="outline"] .se-store-preview-hero button{border:1px solid var(--sp-accent);background:transparent;color:var(--sp-accent)}.se-store-preview-page[data-template="custom"][data-font="editorial"]{font-family:Georgia,"Times New Roman",serif}
  .se-store-preview-page[data-mode="dark"] .se-store-preview-hero,.se-store-preview-page[data-mode="dark"] .se-store-preview-feature,.se-store-preview-page[data-mode="dark"] .se-store-preview-product{background:var(--sp-surface);border-color:rgba(255,255,255,.16)}.se-store-preview-page[data-mode="dark"] .se-store-preview-products>p{color:rgba(255,255,255,.66)}.se-store-preview-page[data-mode="vivid"] .se-store-preview-hero{border-color:color-mix(in srgb,var(--sp-accent) 52%,transparent)}
  .se-storefront[data-se-store-mode="dark"] .profile-head,.se-storefront[data-se-store-mode="dark"] .seller-products>*{background:var(--se-store-surface)!important}.se-storefront[data-se-store-mode="vivid"] .seller-products>*{border-color:color-mix(in srgb,var(--se-store-accent) 32%,transparent)!important}
  .se-storefront.se-storefront-aurora .profile-head{background-image:radial-gradient(circle at 95% 0,color-mix(in srgb,var(--se-store-accent) 13%,transparent),transparent 38%),linear-gradient(120deg,var(--se-store-surface),color-mix(in srgb,var(--se-store-surface) 88%,var(--se-store-accent) 12%))}
  .se-storefront.se-storefront-editorial .seller-products>*{border-width:0 0 1px!important}.se-storefront.se-storefront-bloom .profile-head{border-radius:30px 12px 30px 12px!important}.se-storefront.se-storefront-pulse .profile-meta h1{letter-spacing:-.055em;text-shadow:0 0 24px color-mix(in srgb,var(--se-store-accent) 30%,transparent)}
  .se-storefront.se-storefront-custom .container{max-width:var(--se-store-width,1080px)!important}.se-storefront.se-storefront-custom .seller-products{grid-template-columns:repeat(var(--se-store-columns,3),minmax(0,1fr))!important}.se-storefront.se-storefront-custom .profile-meta h1{font-family:var(--se-store-font,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif)!important}.se-storefront.se-storefront-custom[data-se-store-hero="center"] .profile-head{flex-direction:column;align-items:center}.se-storefront.se-storefront-custom[data-se-store-hero="minimal"] .profile-head{border-width:0 0 1px!important}.se-storefront.se-storefront-custom[data-se-store-button="outline"] .seller-action-buttons .btn.primary{background:transparent!important;color:var(--se-store-accent)!important}
  .se-store-mode-switch button:focus-visible,.se-store-button:focus-visible{outline:3px solid rgba(101,88,232,.34);outline-offset:2px}
  .se-store-custom-mode-row{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 16px;padding:12px 14px;border:1px solid #e6e4f1;border-radius:12px;background:#faf9ff}.se-store-custom-mode-row>strong{font-size:12px}.se-store-custom-grid{grid-template-columns:repeat(4,minmax(0,1fr))}.se-store-custom-panel{border-radius:20px}.se-store-control input[type="color"]{cursor:pointer}
  @media(max-width:880px){.se-store-custom-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
  @media(max-width:760px){.se-store-livebar-actions{justify-content:flex-start}.se-store-live-modes{width:100%}.se-store-preview-toolbar{flex-wrap:wrap}.se-store-preview-toolbar>div:first-child{min-width:100%}.se-store-preview-tools{width:100%;justify-content:flex-start}.se-store-preview-mode-switch{margin-right:auto}.se-store-preview-hero{grid-template-columns:1fr!important}}
  @media(max-width:600px){.se-store-custom-mode-row{align-items:flex-start;flex-direction:column}.se-store-custom-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.se-store-preview-tools{gap:5px}.se-store-preview-mode-switch{width:100%;justify-content:flex-start}.se-store-preview-tools button{flex:1}.se-store-preview-tools button.se-preview-close{flex:0 0 40px}.se-store-preview-product-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.se-store-livebar{align-items:flex-start}.se-store-livebar-actions{width:100%}}
  @media(max-width:390px){.se-store-custom-grid{grid-template-columns:1fr}.se-store-preview-product-grid{grid-template-columns:1fr}}
  html[data-theme="dark"] .se-store-custom-mode-row{background:#1d2435;border-color:#3f4961}
  /* Keep the seven page personalities while letting each saved mood drive real storefront colours. */
  .se-storefront{background:radial-gradient(circle at 92% 0,color-mix(in srgb,var(--se-store-accent) 12%,transparent),transparent 31%),var(--se-store-bg)!important;color:var(--se-store-ink)!important}
  .se-storefront[data-se-store-mode="dark"] .profile-head,.se-storefront[data-se-store-mode="dark"] .seller-products>*{background:var(--se-store-surface)!important;color:var(--se-store-ink)!important}
  .se-storefront[data-se-store-mode="vivid"] .profile-head{background:linear-gradient(125deg,color-mix(in srgb,var(--se-store-surface) 78%,var(--se-store-accent) 22%),var(--se-store-surface))!important}
  .se-storefront.se-storefront-classic .profile-head,.se-storefront.se-storefront-classic .seller-products>*{background:var(--se-store-surface)!important}
  .se-storefront.se-storefront-aurora .profile-head{background:radial-gradient(circle at 95% 0,color-mix(in srgb,var(--se-store-accent) 20%,transparent),transparent 38%),linear-gradient(120deg,var(--se-store-surface),color-mix(in srgb,var(--se-store-surface) 88%,var(--se-store-accent) 12%))!important}
  .se-storefront.se-storefront-noir .profile-head,.se-storefront.se-storefront-noir .seller-products>*{background:var(--se-store-surface)!important;border-color:color-mix(in srgb,var(--se-store-accent) 35%,transparent)!important;color:var(--se-store-ink)!important}
  .se-storefront.se-storefront-editorial .profile-head,.se-storefront.se-storefront-editorial .seller-products>*{background:var(--se-store-surface)!important;border-color:color-mix(in srgb,var(--se-store-ink) 16%,transparent)!important}
  .se-storefront.se-storefront-studio .profile-head,.se-storefront.se-storefront-studio .seller-products>*{background:var(--se-store-surface)!important;border-color:color-mix(in srgb,var(--se-store-accent) 28%,transparent)!important}
  .se-storefront.se-storefront-bloom .profile-head,.se-storefront.se-storefront-bloom .seller-products>*{background:var(--se-store-surface)!important;border-color:color-mix(in srgb,var(--se-store-accent) 24%,transparent)!important}
  .se-storefront.se-storefront-pulse .profile-head,.se-storefront.se-storefront-pulse .seller-products>*{background:var(--se-store-surface)!important;border-color:color-mix(in srgb,var(--se-store-accent) 40%,transparent)!important}
  .se-storefront.se-storefront-custom .profile-head,.se-storefront.se-storefront-custom .seller-products>*{background:var(--se-store-surface)!important;color:var(--se-store-ink)!important}
  .se-storefront.se-storefront-custom[data-se-store-hero="minimal"] .profile-head{background:transparent!important}
  .se-storefront[data-se-store-button="outline"] .seller-action-buttons .btn.primary{background:transparent!important;color:var(--se-store-accent)!important}
  .se-storefront .muted,.se-storefront .section-head p{color:color-mix(in srgb,var(--se-store-ink) 68%,transparent)!important}
  .se-storefront[data-se-store-mode="dark"] .muted,.se-storefront[data-se-store-mode="dark"] .section-head p{color:color-mix(in srgb,var(--se-store-ink) 72%,transparent)!important}
  .se-store-preview-page[data-template="custom"] .se-store-preview-product-grid{grid-template-columns:repeat(var(--sp-columns,3),minmax(0,1fr))}
  .se-store-preview-page[data-template="custom"][data-layout="list"] .se-store-preview-product-grid{grid-template-columns:1fr}
  .se-store-preview-page[data-template="custom"][data-layout="list"] .se-store-preview-product{display:grid;grid-template-columns:minmax(90px,160px) 1fr;align-items:center}
  .se-store-preview-page[data-template="custom"][data-layout="list"] .se-store-preview-product-art{height:100%;min-height:90px}
  .se-store-preview-page[data-template="custom"][data-hero="center"] .se-store-preview-feature{max-width:520px;margin:0 auto}
  .se-store-preview-page[data-template="custom"][data-hero="minimal"] .se-store-preview-feature{display:none}
  .se-store-preview-page[data-template="classic"] .se-store-preview-hero{background:var(--sp-surface)}
  .se-store-preview-page[data-template="aurora"] .se-store-preview-hero{background:radial-gradient(circle at 100% 0,color-mix(in srgb,var(--sp-accent) 22%,transparent),transparent 45%),var(--sp-surface)}
  .se-store-preview-page[data-template="noir"] .se-store-preview-hero,.se-store-preview-page[data-template="noir"] .se-store-preview-feature,.se-store-preview-page[data-template="noir"] .se-store-preview-product{background:var(--sp-surface);border-color:color-mix(in srgb,var(--sp-accent) 35%,transparent)}
  .se-store-preview-page[data-template="editorial"] .se-store-preview-hero{border-width:0 0 1px;border-radius:0;box-shadow:none;background:var(--sp-surface)}
  .se-store-preview-page[data-template="studio"] .se-store-preview-hero{border-left:4px solid var(--sp-accent);background:var(--sp-surface)}
  .se-store-preview-page[data-template="bloom"] .se-store-preview-hero{border-radius:28px 12px 28px 12px;background:linear-gradient(135deg,var(--sp-surface),color-mix(in srgb,var(--sp-accent) 12%,var(--sp-surface)))}
  .se-store-preview-page[data-template="pulse"] .se-store-preview-hero{border-width:2px;background:linear-gradient(145deg,var(--sp-surface),color-mix(in srgb,var(--sp-accent) 15%,var(--sp-surface)));box-shadow:0 16px 35px color-mix(in srgb,var(--sp-accent) 14%,transparent)}
  .se-store-preview-page[data-mode="dark"] .se-store-preview-products>p{color:color-mix(in srgb,var(--sp-ink) 72%,transparent)}
  @media(max-width:640px){.se-store-preview-page[data-template="custom"][data-layout="list"] .se-store-preview-product{grid-template-columns:100px 1fr}.se-storefront.se-storefront-custom .seller-products{grid-template-columns:repeat(2,minmax(0,1fr))!important}.se-storefront.se-storefront-custom[data-se-store-layout="list"] .seller-products{grid-template-columns:1fr!important}}
  @media(max-width:390px){.se-storefront.se-storefront-custom .seller-products{grid-template-columns:1fr!important}}
  @media(prefers-reduced-motion:reduce){.se-storefront .seller-products>*:hover{transform:none!important}}
  `;
  document.head.appendChild(polishStyle);
  const choiceStyle = document.createElement('style');
  choiceStyle.id = 'se-store-page-choice-style';
  choiceStyle.textContent = `
  .se-store-choice-overlay{position:fixed;inset:0;z-index:2147483002;display:grid;place-items:center;padding:clamp(10px,3vw,28px);background:rgba(10,14,28,.72);backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px);animation:seChoiceFade .18s ease-out}
  .se-store-choice-dialog{width:min(940px,100%);max-height:92dvh;overflow:auto;border:1px solid #e6e7ef;border-radius:22px;background:#fff;color:#212536;box-shadow:0 28px 90px rgba(0,0,0,.34);padding:clamp(16px,2.5vw,26px);animation:seChoiceRise .24s cubic-bezier(.2,.7,.2,1)}
  .se-store-choice-head{display:flex;align-items:flex-start;justify-content:space-between;gap:18px;margin-bottom:15px}.se-store-choice-head h2{margin:0 0 5px;font-size:clamp(22px,3vw,30px);line-height:1.15;letter-spacing:-.035em}.se-store-choice-head p{margin:0;color:#6f7484;line-height:1.5}.se-store-choice-close{display:grid;place-items:center;flex:none;width:44px;height:44px;border:1px solid #e2e3ea;border-radius:12px;background:#f8f8fb;color:#33384b;font-size:24px;cursor:pointer}
  .se-store-choice-preview{overflow:hidden;margin-bottom:16px;border:1px solid #e2e4ed;border-radius:16px;background:#f1f2f7}.se-store-choice-preview-label{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 13px;background:#fff;border-bottom:1px solid #e2e4ed;font-size:10px;letter-spacing:.08em}.se-store-choice-preview-label span{color:#6d7181;font-weight:850}.se-store-choice-preview-label b{color:#5347c9;font-size:11px;letter-spacing:0;text-transform:capitalize}.se-store-choice-frame{height:clamp(175px,25vh,245px);overflow:hidden;pointer-events:none}.se-store-choice-frame .se-store-preview-page{min-height:0;padding:10px 14px 18px}.se-store-choice-frame .se-store-preview-nav{margin-bottom:8px}.se-store-choice-frame .se-store-preview-hero{padding:18px;margin-bottom:9px}.se-store-choice-frame .se-store-preview-feature-img{height:78px}.se-store-choice-frame .se-store-preview-stats{margin-bottom:0}
  .se-store-choice-options{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.se-store-choice-option{display:grid;grid-template-columns:42px minmax(0,1fr) 76px;align-items:center;gap:12px;min-width:0;min-height:102px;padding:14px;border:1px solid #e0e2eb;border-radius:15px;background:#fff;color:#222638;text-align:left;cursor:pointer;transition:transform .16s,border-color .16s,box-shadow .16s}.se-store-choice-option:hover{transform:translateY(-2px);border-color:#8578ef;box-shadow:0 8px 24px rgba(76,64,197,.12)}.se-store-choice-option:focus-visible,.se-store-choice-close:focus-visible{outline:3px solid #8a7cf0;outline-offset:2px}.se-store-choice-option>span:nth-child(2){display:grid;gap:5px}.se-store-choice-option b{font-size:13px;line-height:1.3}.se-store-choice-option small{color:#707586;font-size:11px;line-height:1.45}.se-store-choice-icon{display:grid;place-items:center;width:40px;height:40px;border:1px solid #dedafc;border-radius:12px;background:#f1efff;color:#584bd4;font-size:20px;font-weight:850}.se-store-choice-icon svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
  .se-store-choice-mini{display:grid;gap:5px;justify-items:end}.se-store-choice-mini i{display:block;width:63px;height:8px;border:1px solid #d9dbe5;border-radius:5px;background:#f0f1f5}.se-store-choice-mini-main i:first-child{height:17px;width:63px;background:linear-gradient(90deg,#dcd8ff,#edf8ff);border-color:#c8c3ec}.se-store-choice-mini-main i:nth-child(2){width:47px}.se-store-choice-mini-button{grid-template-columns:1fr 1fr;align-items:center}.se-store-choice-mini-button i:first-child{grid-column:1/3;width:63px;height:9px}.se-store-choice-mini-button i:nth-child(2){width:27px;background:#e9e6ff;border-color:#c9c3f3}.se-store-choice-mini-button i:nth-child(3){width:27px}.se-store-choice-footnote{margin:12px 0 0;color:#737789;font-size:11px;line-height:1.5}
  .se-storefront .seller-action-buttons{flex-wrap:wrap;align-items:center}.se-storefront .se-store-secondary-link{min-height:44px;white-space:nowrap;background:var(--se-store-accent)!important;border-color:var(--se-store-accent)!important;color:#fff!important}.se-storefront .se-store-main-channel-link{margin:0 0 12px}
  .se-store-extra-page{display:flex;align-items:center;justify-content:space-between;gap:14px;margin:0 0 20px;padding:14px 16px;border:1px solid #dfdfee;border-radius:14px;background:#fbfaff}.se-store-extra-page>div:first-child{display:grid;gap:3px}.se-store-extra-page strong{font-size:14px}.se-store-extra-page small{color:#6e7384;font-size:11px}.se-store-extra-page>div:last-child{display:flex;flex-wrap:wrap;gap:8px}
  html[data-theme="dark"] .se-store-extra-page{background:#171f32;border-color:#3b4760;color:#f0f2fb}html[data-theme="dark"] .se-store-extra-page small{color:#c0c8d8}
  .se-storefront.se-storefront-noir .profile-head{border-top:2px solid var(--se-store-accent)}.se-storefront.se-storefront-editorial .profile-head{border-radius:0;box-shadow:none}.se-storefront.se-storefront-studio .profile-head{border-inline-start:5px solid var(--se-store-accent);border-radius:8px}.se-storefront.se-storefront-bloom .profile-head{border-radius:34px 12px 34px 12px}.se-storefront.se-storefront-pulse .profile-head{background:linear-gradient(120deg,color-mix(in srgb,var(--se-store-surface) 84%,var(--se-store-accent) 16%),var(--se-store-surface))!important;box-shadow:0 14px 36px color-mix(in srgb,var(--se-store-accent) 18%,transparent)}
  .se-storefront .profile-head{animation:seChannelReveal .4s cubic-bezier(.2,.7,.2,1) both}.se-storefront .seller-products>*{animation:seProductReveal .36s ease-out both}.se-storefront .seller-products>*:nth-child(2){animation-delay:.035s}.se-storefront .seller-products>*:nth-child(3){animation-delay:.07s}.se-storefront .seller-products>*:nth-child(4){animation-delay:.105s}.se-storefront .seller-products>*:hover{transform:translateY(-3px);box-shadow:0 14px 28px rgba(20,25,40,.1)}
  .se-storefront[data-se-store-mode="dark"]{background:radial-gradient(circle at 92% 0,color-mix(in srgb,var(--se-store-accent) 15%,transparent),transparent 34%),linear-gradient(145deg,var(--se-store-bg),color-mix(in srgb,var(--se-store-bg) 82%,#000 18%))!important;color:var(--se-store-ink)!important}
  .se-storefront[data-se-store-mode="dark"] .profile-head,.se-storefront[data-se-store-mode="dark"] .seller-products>*{background:var(--se-store-surface)!important;color:var(--se-store-ink)!important;border-color:color-mix(in srgb,var(--se-store-accent) 30%,var(--se-store-ink) 12%)!important}
  .se-storefront[data-se-store-mode="dark"] .profile-meta h1,.se-storefront[data-se-store-mode="dark"] .section-head h2,.se-storefront[data-se-store-mode="dark"] .stats,.se-storefront[data-se-store-mode="dark"] .seller-tools{color:var(--se-store-ink)!important}
  .se-storefront[data-se-store-mode="dark"] .muted,.se-storefront[data-se-store-mode="dark"] .section-head p{color:color-mix(in srgb,var(--se-store-ink) 74%,transparent)!important}
  .se-storefront[data-se-store-mode="dark"] .seller-tools .btn:not(.primary),.se-storefront[data-se-store-mode="dark"] .seller-action-buttons .btn:not(.primary){background:var(--se-store-surface)!important;color:var(--se-store-ink)!important;border-color:color-mix(in srgb,var(--se-store-ink) 26%,transparent)!important}
  .se-storefront[data-se-store-mode="dark"] .seller-tools .btn.primary,.se-storefront[data-se-store-mode="dark"] .seller-action-buttons .btn.primary{background:var(--se-store-accent)!important;color:#fff!important;border-color:var(--se-store-accent)!important}
  .se-storefront[data-se-store-mode="dark"] .se-store-main-channel-link{background:var(--se-store-surface)!important;color:var(--se-store-ink)!important;border-color:color-mix(in srgb,var(--se-store-ink) 26%,transparent)!important}
  @keyframes seChoiceFade{from{opacity:0}to{opacity:1}}@keyframes seChoiceRise{from{opacity:0;transform:translateY(10px) scale(.99)}to{opacity:1;transform:none}}@keyframes seChannelReveal{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}@keyframes seProductReveal{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
  html[data-theme="dark"] .se-store-choice-dialog{background:#191b22;color:#f4f5fa;border-color:rgba(255,255,255,.18)}html[data-theme="dark"] .se-store-choice-head p,html[data-theme="dark"] .se-store-choice-footnote,html[data-theme="dark"] .se-store-choice-option small{color:#c0c4d0}html[data-theme="dark"] .se-store-choice-close,html[data-theme="dark"] .se-store-choice-option{background:#22242c;color:#f4f5fa;border-color:rgba(255,255,255,.18)}html[data-theme="dark"] .se-store-choice-preview{background:#17191f;border-color:rgba(255,255,255,.16)}html[data-theme="dark"] .se-store-choice-preview-label{background:#22242c;border-color:rgba(255,255,255,.16)}html[data-theme="dark"] .se-store-choice-preview-label b{color:#c2b9ff}html[data-theme="dark"] .se-store-choice-mini i{background:#353740;border-color:#4a4c57}html[data-theme="dark"] .se-store-choice-mini-main i:first-child{background:linear-gradient(90deg,#393353,#273742)}html[data-theme="dark"] .se-store-choice-icon{background:#302d4d;color:#ddd8ff;border-color:#514c79}
  @media(max-width:700px){.se-store-choice-overlay{padding:8px}.se-store-choice-dialog{max-height:96dvh;border-radius:16px;padding:15px}.se-store-choice-options{grid-template-columns:1fr}.se-store-choice-option{min-height:84px}.se-store-choice-frame{height:clamp(160px,23vh,205px)}.se-storefront .seller-action-buttons{gap:7px}.se-storefront .se-store-secondary-link{flex:1 1 100%}}
  @media(max-width:700px){.se-store-extra-page{align-items:stretch;flex-direction:column}.se-store-extra-page>div:last-child{width:100%}.se-store-extra-page>div:last-child button{flex:1}}
  @media(max-width:420px){.se-store-choice-option{grid-template-columns:38px minmax(0,1fr)}.se-store-choice-mini{display:none}.se-store-choice-preview-label{align-items:flex-start;flex-direction:column;gap:4px}.se-store-choice-frame .se-store-preview-hero{grid-template-columns:1fr}.se-store-choice-frame .se-store-preview-feature{display:none}}
  @media(prefers-reduced-motion:reduce){.se-store-choice-overlay,.se-store-choice-dialog,.se-storefront .profile-head,.se-storefront .seller-products>*{animation:none!important;transition:none!important}.se-storefront .seller-products>*:hover{transform:none!important}}

  /* Original creator-first storefront: strong identity, visible proof, generous product art. */
  .se-store-preview-page{position:relative;isolation:isolate;overflow:hidden;min-height:100%;padding:clamp(16px,3.4vw,38px) clamp(14px,5.5vw,68px) 30px;background:var(--sp-bg);color:var(--sp-ink);font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
  .se-store-preview-nav{position:relative;z-index:1;display:flex;align-items:center;justify-content:space-between;gap:16px;max-width:1120px;margin:0 auto 22px;padding:0 2px}
  .se-store-preview-brand{display:flex;align-items:center;gap:11px;min-width:0;color:var(--sp-ink)}.se-store-preview-logo-img,.se-store-preview-logo{width:48px;height:48px;flex:none;border-radius:15px;object-fit:cover;border:1px solid color-mix(in srgb,var(--sp-accent) 28%,transparent);box-shadow:0 4px 14px color-mix(in srgb,var(--sp-accent) 12%,transparent)}.se-store-preview-logo{display:grid;place-items:center;background:var(--sp-accent);color:#fff;font-size:13px;font-weight:900;letter-spacing:.04em}.se-store-preview-brand-copy{display:grid;gap:2px;min-width:0}.se-store-preview-brand-copy small,.se-store-preview-feature-details small{color:color-mix(in srgb,var(--sp-ink) 58%,transparent);font-size:9px;font-weight:850;letter-spacing:.13em}.se-store-preview-brand-copy b{overflow:hidden;color:var(--sp-ink);font-size:14px;font-weight:850;text-overflow:ellipsis;white-space:nowrap}
  .se-store-preview-nav-actions{display:flex;align-items:center;gap:8px;flex:none}.se-store-preview-nav-actions button{min-height:42px;padding:0 15px;border:1px solid color-mix(in srgb,var(--sp-ink) 15%,transparent);border-radius:12px;background:var(--sp-surface);color:var(--sp-ink);font-size:12px;font-weight:800;transition:transform .18s,border-color .18s,background .18s}.se-store-preview-nav-actions button:hover{transform:translateY(-2px);border-color:var(--sp-accent)}.se-store-preview-nav-actions .se-store-preview-follow{border-color:var(--sp-accent);background:var(--sp-accent);color:#fff}
  .se-store-preview-hero{position:relative;isolation:isolate;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(265px,.82fr);align-items:center;gap:clamp(20px,4vw,46px);max-width:1120px;min-height:350px;margin:0 auto 18px;padding:clamp(24px,4vw,50px);overflow:hidden;border:1px solid color-mix(in srgb,var(--sp-accent) 20%,transparent);border-radius:26px;background:linear-gradient(120deg,color-mix(in srgb,var(--sp-surface) 95%,var(--sp-accent) 5%),color-mix(in srgb,var(--sp-surface) 84%,var(--sp-accent) 16%));box-shadow:0 18px 54px color-mix(in srgb,var(--sp-accent) 10%,transparent)}
  .se-store-preview-hero:before{position:absolute;z-index:-1;content:"";width:270px;height:270px;right:-105px;top:-110px;border:1px solid color-mix(in srgb,var(--sp-accent) 25%,transparent);border-radius:50%;box-shadow:0 0 0 22px color-mix(in srgb,var(--sp-accent) 5%,transparent),0 0 0 46px color-mix(in srgb,var(--sp-accent) 4%,transparent);animation:seShowcaseOrbit 18s linear infinite}.se-store-preview-hero:after{position:absolute;z-index:-1;content:"";width:190px;height:190px;left:32%;bottom:-152px;border-radius:50%;background:color-mix(in srgb,var(--sp-accent) 14%,transparent);filter:blur(2px);animation:seShowcaseFloat 7s ease-in-out infinite}
  .se-store-preview-hero-copy{position:relative;z-index:1;min-width:0}.se-store-preview-kicker{display:flex;align-items:center;gap:8px;color:var(--sp-accent);font-size:9px;font-weight:900;letter-spacing:.16em;line-height:1.5}.se-store-preview-kicker>span{width:7px;height:7px;flex:none;border-radius:50%;background:var(--sp-accent);box-shadow:0 0 0 4px color-mix(in srgb,var(--sp-accent) 13%,transparent)}.se-store-preview-hero h1{max-width:680px;margin:14px 0 12px;color:var(--sp-ink);font-size:clamp(34px,4vw,48px);font-weight:850;line-height:1.02;letter-spacing:-.055em;overflow-wrap:anywhere}.se-store-preview-hero p{max-width:570px;margin:0;color:color-mix(in srgb,var(--sp-ink) 76%,transparent);font-size:14px;line-height:1.7}.se-store-preview-hero-actions{display:flex;align-items:center;gap:15px;flex-wrap:wrap;margin-top:23px}.se-store-preview-shop{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0 18px;border:1px solid var(--sp-accent);border-radius:12px;background:var(--sp-accent);color:#fff;font-size:12px;font-weight:850;box-shadow:0 8px 18px color-mix(in srgb,var(--sp-accent) 22%,transparent);transition:transform .18s,box-shadow .18s}.se-store-preview-shop:hover{transform:translateY(-2px);box-shadow:0 12px 24px color-mix(in srgb,var(--sp-accent) 28%,transparent)}.se-store-preview-delivery{color:color-mix(in srgb,var(--sp-ink) 66%,transparent);font-size:11px;font-weight:700}
  .se-store-preview-feature{position:relative;z-index:1;min-width:0;padding:12px;border:1px solid color-mix(in srgb,var(--sp-ink) 10%,transparent);border-radius:20px;background:var(--sp-surface);box-shadow:0 20px 42px rgba(20,24,38,.14);transform:rotate(1.2deg);transition:transform .25s ease}.se-store-preview-feature:hover{transform:rotate(0) translateY(-3px)}.se-store-preview-feature-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:2px 2px 10px;color:color-mix(in srgb,var(--sp-ink) 65%,transparent);font-size:9px;font-weight:900;letter-spacing:.12em}.se-store-preview-feature-mark{display:grid;place-items:center;width:28px;height:28px;border-radius:9px;background:color-mix(in srgb,var(--sp-accent) 13%,transparent);color:var(--sp-accent);font-size:16px}.se-store-preview-feature-media{position:relative;overflow:hidden;aspect-ratio:1.18;border-radius:13px;background:color-mix(in srgb,var(--sp-bg) 65%,var(--sp-accent) 35%)}.se-store-preview-feature-img{display:block;width:100%;height:100%;margin:0;object-fit:cover}.se-store-preview-feature-art{display:grid;place-items:center;width:100%;height:100%;padding:16px;background:linear-gradient(135deg,color-mix(in srgb,var(--sp-accent) 50%,#151927),#151927);color:#fff;text-align:center;font-size:14px;font-weight:900}.se-store-preview-feature-label{position:absolute;left:10px;bottom:10px;padding:6px 8px;border:1px solid rgba(255,255,255,.44);border-radius:8px;background:rgba(12,16,27,.78);color:#fff;font-size:8px;font-weight:900;letter-spacing:.1em;backdrop-filter:blur(8px)}.se-store-preview-feature-details{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;padding:12px 2px 3px}.se-store-preview-feature-details>div{display:grid;gap:5px;min-width:0}.se-store-preview-feature-details b{display:-webkit-box;overflow:hidden;color:var(--sp-ink);font-size:13px;line-height:1.35;-webkit-box-orient:vertical;-webkit-line-clamp:2}.se-store-preview-feature-details>strong{flex:none;color:var(--sp-accent);font-size:15px;font-weight:900}
  .se-store-preview-proof{display:grid;grid-template-columns:minmax(210px,1.15fr) repeat(3,minmax(0,1fr));gap:10px;max-width:1120px;margin:0 auto 38px}.se-store-preview-score,.se-store-preview-stat{position:relative;min-width:0;min-height:92px;padding:15px 16px;border:1px solid color-mix(in srgb,var(--sp-ink) 10%,transparent);border-radius:15px;background:var(--sp-surface);box-shadow:0 7px 20px rgba(24,28,44,.04)}.se-store-preview-score{display:grid;grid-template-columns:1fr auto;align-items:center;gap:8px 12px}.se-store-preview-score>div:first-child{display:grid;gap:4px}.se-store-preview-score>div:first-child small{color:var(--sp-accent);font-size:9px;font-weight:900;letter-spacing:.13em}.se-store-preview-score>div:first-child span{color:color-mix(in srgb,var(--sp-ink) 64%,transparent);font-size:10px}.se-store-preview-score>strong{color:var(--sp-ink);font-size:25px;font-weight:900;letter-spacing:-.04em}.se-store-preview-score>strong small{margin-left:2px;color:color-mix(in srgb,var(--sp-ink) 55%,transparent);font-size:10px;letter-spacing:0}.se-store-preview-score-track{grid-column:1/3;height:5px;overflow:hidden;border-radius:9px;background:color-mix(in srgb,var(--sp-ink) 12%,transparent)}.se-store-preview-score-track i{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,var(--sp-accent),color-mix(in srgb,var(--sp-accent) 54%,#65d7af));animation:seScoreFill .8s ease-out both}.se-store-preview-stat{display:grid;align-content:center;gap:5px}.se-store-preview-stat>strong{color:var(--sp-ink);font-size:clamp(19px,2.5vw,27px);font-weight:900;line-height:1;letter-spacing:-.05em}.se-store-preview-stat>span{color:color-mix(in srgb,var(--sp-ink) 62%,transparent);font-size:11px;font-weight:700}.se-store-preview-stat>i{position:absolute;right:13px;top:12px;display:grid;place-items:center;width:23px;height:23px;border-radius:8px;background:color-mix(in srgb,var(--sp-accent) 12%,transparent);color:var(--sp-accent);font-size:12px;font-style:normal}
  .se-store-preview-products{max-width:1120px;margin:0 auto}.se-store-preview-products-head{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin-bottom:15px}.se-store-preview-products-head>div{display:grid;gap:5px}.se-store-preview-products-head h2{margin:0;color:var(--sp-ink);font-size:clamp(22px,3vw,30px);font-weight:850;letter-spacing:-.04em}.se-store-preview-product-count{color:color-mix(in srgb,var(--sp-ink) 62%,transparent);font-size:11px;font-weight:750}.se-store-preview-product-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.se-store-preview-product{min-width:0;overflow:hidden;border:1px solid color-mix(in srgb,var(--sp-ink) 11%,transparent);border-radius:17px;background:var(--sp-surface);box-shadow:0 8px 24px rgba(23,29,47,.055);animation:sePreviewProductIn .42s cubic-bezier(.2,.7,.2,1) both;transition:transform .2s,border-color .2s,box-shadow .2s}.se-store-preview-product:nth-child(2){animation-delay:.05s}.se-store-preview-product:nth-child(3){animation-delay:.1s}.se-store-preview-product:hover{transform:translateY(-4px);border-color:color-mix(in srgb,var(--sp-accent) 42%,transparent);box-shadow:0 16px 32px rgba(23,29,47,.12)}.se-store-preview-product-art{position:relative;display:grid;place-items:center;width:100%;height:auto;box-sizing:border-box;overflow:hidden;aspect-ratio:1.22;background:color-mix(in srgb,var(--sp-bg) 74%,var(--sp-accent) 26%);color:var(--sp-ink);font-size:12px;font-weight:800;text-align:center}.se-store-preview-product-art img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .35s}.se-store-preview-product:hover .se-store-preview-product-art img{transform:scale(1.035)}.se-store-preview-product-art>span:not(.se-store-preview-art-chip){padding:14px}.se-store-preview-product-art span.se-store-preview-art-chip{position:absolute;left:10px;bottom:10px;z-index:2;max-width:calc(100% - 20px);overflow:hidden;padding:5px 8px;border:1px solid rgba(255,255,255,.4);border-radius:7px;background:rgba(12,16,27,.75);color:#fff;font-size:8px;font-weight:850;letter-spacing:.07em;text-overflow:ellipsis;white-space:nowrap;backdrop-filter:blur(8px)}.se-store-preview-product-info{display:grid;gap:5px;padding:13px}.se-store-preview-product-kicker{overflow:hidden;color:var(--sp-accent);font-size:8px;font-weight:900;letter-spacing:.12em;text-overflow:ellipsis;text-transform:uppercase;white-space:nowrap}.se-store-preview-product-info>b{display:-webkit-box;min-height:40px;overflow:hidden;color:var(--sp-ink);font-size:13px;line-height:1.45;-webkit-box-orient:vertical;-webkit-line-clamp:2}.se-store-preview-product-buy{display:flex;align-items:center;justify-content:space-between;gap:7px;margin-top:5px}.se-store-preview-product-buy>strong{color:var(--sp-ink);font-size:14px;font-weight:900}.se-store-preview-product-buy button{min-height:34px;padding:0 10px;border:1px solid color-mix(in srgb,var(--sp-accent) 38%,transparent);border-radius:9px;background:color-mix(in srgb,var(--sp-accent) 10%,var(--sp-surface));color:var(--sp-accent);font-size:10px;font-weight:850}.se-store-preview-footer{display:flex;justify-content:space-between;gap:12px;max-width:1120px;margin:25px auto 0;padding-top:12px;border-top:1px solid color-mix(in srgb,var(--sp-ink) 12%,transparent);color:color-mix(in srgb,var(--sp-ink) 59%,transparent);font-size:10px;font-weight:700}
  .se-store-preview-page[data-template="classic"] .se-store-preview-hero{border-radius:22px;background:linear-gradient(145deg,var(--sp-surface),color-mix(in srgb,var(--sp-surface) 90%,var(--sp-accent) 10%))}.se-store-preview-page[data-template="aurora"] .se-store-preview-hero{background:radial-gradient(circle at 98% 0,color-mix(in srgb,var(--sp-accent) 27%,transparent),transparent 39%),linear-gradient(128deg,var(--sp-surface),color-mix(in srgb,var(--sp-surface) 82%,#69d7d4 18%))}.se-store-preview-page[data-template="noir"]{color:var(--sp-ink)}.se-store-preview-page[data-template="noir"] .se-store-preview-hero{border-color:color-mix(in srgb,var(--sp-accent) 46%,transparent);background:radial-gradient(circle at 85% 10%,color-mix(in srgb,var(--sp-accent) 19%,transparent),transparent 40%),linear-gradient(135deg,var(--sp-surface),var(--sp-bg))}.se-store-preview-page[data-template="noir"] .se-store-preview-feature,.se-store-preview-page[data-template="noir"] .se-store-preview-score,.se-store-preview-page[data-template="noir"] .se-store-preview-stat,.se-store-preview-page[data-template="noir"] .se-store-preview-product{border-color:color-mix(in srgb,var(--sp-accent) 32%,transparent)}.se-store-preview-page[data-template="editorial"]{font-family:Georgia,"Times New Roman",serif}.se-store-preview-page[data-template="editorial"] .se-store-preview-hero{border-radius:4px 24px 4px 24px;box-shadow:none}.se-store-preview-page[data-template="editorial"] .se-store-preview-hero h1,.se-store-preview-page[data-template="editorial"] .se-store-preview-products-head h2{font-family:Georgia,"Times New Roman",serif;font-weight:600;letter-spacing:-.035em}.se-store-preview-page[data-template="studio"] .se-store-preview-hero{border-radius:12px;background-image:linear-gradient(90deg,color-mix(in srgb,var(--sp-accent) 7%,transparent) 1px,transparent 1px),linear-gradient(color-mix(in srgb,var(--sp-accent) 7%,transparent) 1px,transparent 1px);background-size:24px 24px;background-color:var(--sp-surface)}.se-store-preview-page[data-template="studio"] .se-store-preview-feature,.se-store-preview-page[data-template="studio"] .se-store-preview-product{border-radius:10px}.se-store-preview-page[data-template="bloom"] .se-store-preview-hero{border-radius:40px 14px 40px 14px;background:linear-gradient(135deg,color-mix(in srgb,var(--sp-surface) 88%,var(--sp-accent) 12%),color-mix(in srgb,var(--sp-surface) 72%,#f3c4d4 28%))}.se-store-preview-page[data-template="bloom"] .se-store-preview-feature,.se-store-preview-page[data-template="bloom"] .se-store-preview-product{border-radius:24px}.se-store-preview-page[data-template="pulse"] .se-store-preview-hero{border-radius:8px;border-width:2px;background:linear-gradient(125deg,var(--sp-surface),color-mix(in srgb,var(--sp-surface) 76%,var(--sp-accent) 24%));box-shadow:0 14px 42px color-mix(in srgb,var(--sp-accent) 17%,transparent)}.se-store-preview-page[data-template="pulse"] .se-store-preview-product-grid{gap:10px}.se-store-preview-page[data-template="pulse"] .se-store-preview-product{border-radius:8px}.se-store-preview-page[data-template="custom"][data-hero="center"] .se-store-preview-hero{grid-template-columns:1fr;text-align:center}.se-store-preview-page[data-template="custom"][data-hero="center"] .se-store-preview-kicker,.se-store-preview-page[data-template="custom"][data-hero="center"] .se-store-preview-hero-actions{justify-content:center}.se-store-preview-page[data-template="custom"][data-hero="minimal"] .se-store-preview-hero{grid-template-columns:1fr;border-width:0 0 1px;border-radius:0;box-shadow:none;background:transparent}.se-store-preview-page[data-template="custom"][data-hero="minimal"] .se-store-preview-feature{display:none}.se-store-preview-page[data-template="custom"][data-layout="list"] .se-store-preview-product-grid{grid-template-columns:1fr}.se-store-preview-page[data-template="custom"][data-layout="list"] .se-store-preview-product{display:grid;grid-template-columns:minmax(120px,.65fr) 1fr;align-items:center}.se-store-preview-page[data-template="custom"][data-layout="list"] .se-store-preview-product-art{height:100%;min-height:140px;aspect-ratio:auto}.se-store-preview-page[data-template="custom"][data-button="outline"] .se-store-preview-shop{background:transparent;color:var(--sp-accent)}
  .se-store-preview-page[data-mode="dark"]{background:var(--sp-bg);color:var(--sp-ink)}.se-store-preview-page[data-mode="dark"] .se-store-preview-nav,.se-store-preview-page[data-mode="dark"] .se-store-preview-brand-copy b,.se-store-preview-page[data-mode="dark"] .se-store-preview-hero h1,.se-store-preview-page[data-mode="dark"] .se-store-preview-feature-details b,.se-store-preview-page[data-mode="dark"] .se-store-preview-products-head h2,.se-store-preview-page[data-mode="dark"] .se-store-preview-product-info>b,.se-store-preview-page[data-mode="dark"] .se-store-preview-product-buy>strong{color:var(--sp-ink)}.se-store-preview-page[data-mode="dark"] .se-store-preview-hero,.se-store-preview-page[data-mode="dark"] .se-store-preview-feature,.se-store-preview-page[data-mode="dark"] .se-store-preview-score,.se-store-preview-page[data-mode="dark"] .se-store-preview-stat,.se-store-preview-page[data-mode="dark"] .se-store-preview-product{background:var(--sp-surface);border-color:color-mix(in srgb,var(--sp-accent) 25%,transparent)}.se-store-preview-page[data-mode="dark"] .se-store-preview-hero{background:linear-gradient(130deg,var(--sp-surface),color-mix(in srgb,var(--sp-surface) 82%,var(--sp-accent) 18%))}.se-store-preview-page[data-mode="dark"] .se-store-preview-nav-actions button:not(.se-store-preview-follow){background:var(--sp-surface);color:var(--sp-ink);border-color:color-mix(in srgb,var(--sp-ink) 20%,transparent)}.se-store-preview-page[data-mode="dark"] .se-store-preview-stat>span,.se-store-preview-page[data-mode="dark"] .se-store-preview-score>div:first-child span,.se-store-preview-page[data-mode="dark"] .se-store-preview-feature-top,.se-store-preview-page[data-mode="dark"] .se-store-preview-product-count,.se-store-preview-page[data-mode="dark"] .se-store-preview-footer{color:color-mix(in srgb,var(--sp-ink) 72%,transparent)}.se-store-preview-page[data-mode="dark"] .se-store-preview-product-buy button{background:color-mix(in srgb,var(--sp-accent) 16%,var(--sp-surface));color:var(--sp-accent)}
  .se-storefront.se-storefront-showcase{--se-showcase-line:color-mix(in srgb,var(--se-store-ink) 12%,transparent);background:radial-gradient(circle at 95% 0,color-mix(in srgb,var(--se-store-accent) 12%,transparent),transparent 28%),var(--se-store-bg)!important;color:var(--se-store-ink)!important}.se-storefront.se-storefront-showcase .container{width:min(1160px,calc(100% - 40px));max-width:1160px}.se-storefront.se-storefront-showcase .profile-head{position:relative;isolation:isolate;display:grid!important;gap:22px;padding:clamp(20px,3.5vw,38px)!important;overflow:hidden;border:1px solid var(--se-showcase-line)!important;border-radius:24px!important;background:linear-gradient(130deg,color-mix(in srgb,var(--se-store-surface) 93%,var(--se-store-accent) 7%),color-mix(in srgb,var(--se-store-surface) 84%,var(--se-store-accent) 16%))!important;box-shadow:0 16px 44px color-mix(in srgb,var(--se-store-accent) 10%,transparent)!important}.se-storefront.se-storefront-showcase .profile-head:after{position:absolute;z-index:-1;content:"";width:230px;height:230px;right:-105px;top:-120px;border:1px solid color-mix(in srgb,var(--se-store-accent) 22%,transparent);border-radius:50%;box-shadow:0 0 0 22px color-mix(in srgb,var(--se-store-accent) 5%,transparent),0 0 0 45px color-mix(in srgb,var(--se-store-accent) 4%,transparent);animation:seShowcaseOrbit 18s linear infinite;pointer-events:none}.se-storefront.se-storefront-showcase .se-storefront-masthead{display:flex;align-items:center;justify-content:space-between;gap:18px;min-width:0}.se-storefront.se-storefront-showcase .se-storefront-identity{display:flex;align-items:center;gap:15px;min-width:0}.se-storefront.se-storefront-showcase .profile-logo{width:64px;height:64px;flex:none;overflow:hidden;border:2px solid var(--se-store-surface);border-radius:19px;background:var(--se-store-accent);box-shadow:0 4px 16px color-mix(in srgb,var(--se-store-accent) 23%,transparent);color:#fff;font-size:17px;font-weight:900}.se-storefront.se-storefront-showcase .profile-logo img{display:block;width:100%;height:100%;object-fit:cover}.se-storefront.se-storefront-showcase .profile-meta{min-width:0}.se-storefront.se-storefront-showcase .profile-meta h1{margin:0 0 3px;font-size:clamp(25px,3.3vw,38px);font-weight:850;line-height:1.08;letter-spacing:-.05em;overflow-wrap:anywhere}.se-storefront.se-storefront-showcase .profile-meta>.muted{margin:0;color:color-mix(in srgb,var(--se-store-ink) 68%,transparent)!important;font-size:12px}.se-storefront.se-storefront-showcase .profile-meta>.pill{display:inline-flex;margin-top:8px;border:1px solid color-mix(in srgb,var(--se-store-accent) 20%,transparent);background:color-mix(in srgb,var(--se-store-accent) 9%,var(--se-store-surface));color:var(--se-store-accent);font-size:10px}.se-storefront.se-storefront-showcase .seller-action-buttons{display:flex;align-items:center;justify-content:flex-end;gap:8px;flex:none}.se-storefront.se-storefront-showcase .seller-action-buttons .btn{min-width:92px;min-height:44px;border:1px solid var(--se-showcase-line);border-radius:12px;background:var(--se-store-surface);color:var(--se-store-ink);font-weight:800}.se-storefront.se-storefront-showcase .seller-action-buttons .btn.primary{border-color:var(--se-store-accent);background:var(--se-store-accent);color:#fff}.se-storefront.se-storefront-showcase .se-store-proof-grid{display:grid;grid-template-columns:minmax(205px,1.2fr) repeat(3,minmax(0,1fr));gap:10px}.se-storefront.se-storefront-showcase .stats{display:contents!important}.se-storefront.se-storefront-showcase .stats>span,.se-storefront.se-storefront-showcase .seller-score-card{min-width:0;min-height:86px;margin:0!important;padding:14px 15px;border:1px solid var(--se-showcase-line)!important;border-radius:15px!important;background:var(--se-store-surface)!important;color:var(--se-store-ink)!important;box-shadow:0 5px 16px rgba(20,25,40,.045)!important}.se-storefront.se-storefront-showcase .stats>span{display:flex;flex-direction:column;justify-content:center;gap:4px;color:color-mix(in srgb,var(--se-store-ink) 64%,transparent)!important;font-size:11px;font-weight:700}.se-storefront.se-storefront-showcase .stats>span>b{color:var(--se-store-ink)!important;font-size:23px;font-weight:900;line-height:1;letter-spacing:-.04em}.se-storefront.se-storefront-showcase .seller-score-card{display:grid;align-content:center;gap:5px}.se-storefront.se-storefront-showcase .seller-score-head{gap:8px}.se-storefront.se-storefront-showcase .seller-score-head>div{gap:3px}.se-storefront.se-storefront-showcase .seller-score-head span{color:var(--se-store-accent)!important;font-size:9px}.se-storefront.se-storefront-showcase .seller-score-head b{font-size:11px}.se-storefront.se-storefront-showcase .seller-score-head strong{color:var(--se-store-ink)!important;font-size:23px}.se-storefront.se-storefront-showcase .seller-score-track{height:5px;margin-top:4px}.se-storefront.se-storefront-showcase .seller-score-scale{display:none}.se-storefront.se-storefront-showcase .seller-score-card.green .seller-score-head strong{color:#168557!important}.se-storefront.se-storefront-showcase .seller-score-card.yellow .seller-score-head strong{color:#aa7300!important}.se-storefront.se-storefront-showcase .seller-score-card.red .seller-score-head strong{color:#c83f4c!important}
  .se-storefront.se-storefront-showcase .seller-tools{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:20px 0 0;padding:12px;border:1px solid var(--se-showcase-line);border-radius:15px;background:var(--se-store-surface);box-shadow:0 5px 18px rgba(20,25,40,.035)}.se-storefront.se-storefront-showcase .seller-tools .btn{min-height:40px;border-radius:10px;font-size:12px;font-weight:800}.se-storefront.se-storefront-showcase .seller-tools .pill{display:inline-flex;align-items:center;min-height:32px;margin:0;padding:5px 10px;border:1px solid var(--se-showcase-line);border-radius:10px;background:color-mix(in srgb,var(--se-store-accent) 7%,var(--se-store-surface));color:color-mix(in srgb,var(--se-store-ink) 76%,transparent);font-size:10px;font-weight:750}.se-storefront.se-storefront-showcase .section-head{align-items:flex-end;margin:30px 0 14px!important}.se-storefront.se-storefront-showcase .section-head h2{font-size:clamp(22px,3vw,30px);font-weight:850;letter-spacing:-.04em}.se-storefront.se-storefront-showcase .section-head p{max-width:640px;color:color-mix(in srgb,var(--se-store-ink) 66%,transparent)!important;line-height:1.55}.se-storefront.se-storefront-showcase .seller-products{grid-template-columns:repeat(var(--se-store-cols,3),minmax(0,1fr))!important;gap:16px!important}.se-storefront.se-storefront-showcase .seller-products.list-view{grid-template-columns:1fr!important}.se-storefront.se-storefront-showcase .seller-products .product-card{position:relative;min-width:0;overflow:hidden;border:1px solid var(--se-showcase-line)!important;border-radius:17px!important;background:var(--se-store-surface)!important;color:var(--se-store-ink)!important;box-shadow:0 6px 20px rgba(20,25,40,.055);transition:transform .2s,border-color .2s,box-shadow .2s}.se-storefront.se-storefront-showcase .seller-products .product-card .thumb{height:auto!important;aspect-ratio:1.22!important;overflow:hidden;background:color-mix(in srgb,var(--se-store-bg) 70%,var(--se-store-accent) 30%)}.se-storefront.se-storefront-showcase .seller-products .product-card .thumb img{width:100%!important;height:100%!important;object-fit:cover!important;transition:transform .35s}.se-storefront.se-storefront-showcase .seller-products .product-card:hover .thumb img{transform:scale(1.035)}.se-storefront.se-storefront-showcase .seller-products .product-card .body{padding:14px!important;background:var(--se-store-surface)!important;color:var(--se-store-ink)!important}.se-storefront.se-storefront-showcase .seller-products .product-card h3{display:-webkit-box;min-height:42px;overflow:hidden;color:var(--se-store-ink)!important;font-size:14px;line-height:1.45;-webkit-box-orient:vertical;-webkit-line-clamp:2}.se-storefront.se-storefront-showcase .seller-products .product-card .price{color:var(--se-store-accent)!important;font-size:15px;font-weight:900}.se-storefront.se-storefront-showcase .seller-products .product-card .seller-line{color:color-mix(in srgb,var(--se-store-ink) 70%,transparent)!important}.se-storefront.se-storefront-showcase .seller-products .product-card .btn{min-height:40px;border-radius:10px;font-weight:800}.se-storefront.se-storefront-showcase .seller-products .product-card .plus,.se-storefront.se-storefront-showcase .seller-products .product-card .save-product{z-index:2;width:40px;height:40px;border:1px solid rgba(255,255,255,.72);border-radius:12px;box-shadow:0 5px 14px rgba(10,15,25,.17)}.se-storefront.se-storefront-showcase .seller-products .product-card:hover{transform:translateY(-3px);border-color:color-mix(in srgb,var(--se-store-accent) 42%,transparent)!important;box-shadow:0 16px 32px rgba(20,25,40,.11)}
  .se-storefront.se-storefront-noir.se-storefront-showcase .profile-head,.se-storefront.se-storefront-noir.se-storefront-showcase .stats>span,.se-storefront.se-storefront-noir.se-storefront-showcase .seller-score-card,.se-storefront.se-storefront-noir.se-storefront-showcase .seller-tools,.se-storefront.se-storefront-noir.se-storefront-showcase .seller-products .product-card{border-color:color-mix(in srgb,var(--se-store-accent) 36%,transparent)!important}.se-storefront.se-storefront-noir.se-storefront-showcase .profile-head{background:radial-gradient(circle at 92% 0,color-mix(in srgb,var(--se-store-accent) 17%,transparent),transparent 38%),var(--se-store-surface)!important}.se-storefront.se-storefront-editorial.se-storefront-showcase .profile-head{border-radius:3px 24px 3px 24px!important;box-shadow:none!important}.se-storefront.se-storefront-editorial.se-storefront-showcase .profile-meta h1,.se-storefront.se-storefront-editorial.se-storefront-showcase .section-head h2{font-family:Georgia,"Times New Roman",serif;font-weight:600}.se-storefront.se-storefront-studio.se-storefront-showcase .profile-head{border-left:5px solid var(--se-store-accent)!important;border-radius:12px!important}.se-storefront.se-storefront-studio.se-storefront-showcase .seller-products .product-card{border-radius:10px!important}.se-storefront.se-storefront-bloom.se-storefront-showcase .profile-head{border-radius:36px 14px 36px 14px!important}.se-storefront.se-storefront-bloom.se-storefront-showcase .stats>span,.se-storefront.se-storefront-bloom.se-storefront-showcase .seller-score-card,.se-storefront.se-storefront-bloom.se-storefront-showcase .seller-products .product-card{border-radius:23px!important}.se-storefront.se-storefront-pulse.se-storefront-showcase .profile-head{border-width:2px!important;box-shadow:0 12px 38px color-mix(in srgb,var(--se-store-accent) 16%,transparent)!important}.se-storefront.se-storefront-pulse.se-storefront-showcase .seller-products .product-card{border-radius:9px!important}
  .se-storefront.se-storefront-showcase[data-se-store-mode="dark"] .profile-head,.se-storefront.se-storefront-showcase[data-se-store-mode="dark"] .stats>span,.se-storefront.se-storefront-showcase[data-se-store-mode="dark"] .seller-score-card,.se-storefront.se-storefront-showcase[data-se-store-mode="dark"] .seller-tools,.se-storefront.se-storefront-showcase[data-se-store-mode="dark"] .seller-products .product-card,.se-storefront.se-storefront-showcase[data-se-store-mode="dark"] .seller-products .product-card .body{background:var(--se-store-surface)!important;color:var(--se-store-ink)!important;border-color:color-mix(in srgb,var(--se-store-accent) 24%,transparent)!important}.se-storefront.se-storefront-showcase[data-se-store-mode="dark"] .seller-action-buttons .btn:not(.primary){background:var(--se-store-surface)!important;color:var(--se-store-ink)!important;border-color:color-mix(in srgb,var(--se-store-ink) 23%,transparent)!important}.se-storefront.se-storefront-showcase[data-se-store-mode="dark"] .seller-score-head strong,.se-storefront.se-storefront-showcase[data-se-store-mode="dark"] .stats>span>b,.se-storefront.se-storefront-showcase[data-se-store-mode="dark"] .seller-products .product-card h3,.se-storefront.se-storefront-showcase[data-se-store-mode="dark"] .seller-products .product-card .price{color:var(--se-store-ink)!important}
  @media(max-width:900px){.se-store-preview-hero{grid-template-columns:minmax(0,1fr) minmax(220px,.78fr)}.se-store-preview-proof{grid-template-columns:repeat(4,minmax(0,1fr))}.se-store-preview-score{grid-column:span 1}.se-storefront.se-storefront-showcase .se-store-proof-grid{grid-template-columns:repeat(4,minmax(0,1fr))}.se-storefront.se-storefront-showcase .seller-products{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
  @media(max-width:640px){.se-store-preview-page{padding:15px 13px 24px}.se-store-preview-nav{gap:8px;margin-bottom:15px}.se-store-preview-logo-img,.se-store-preview-logo{width:40px;height:40px;border-radius:13px}.se-store-preview-nav-actions{gap:5px}.se-store-preview-nav-actions button{min-height:40px;padding:0 10px;font-size:11px}.se-store-preview-brand-copy b{max-width:150px;font-size:12px}.se-store-preview-hero{grid-template-columns:1fr;gap:19px;min-height:0;margin-bottom:12px;padding:22px 18px;border-radius:20px}.se-store-preview-hero h1{margin:11px 0 9px;font-size:clamp(32px,10vw,46px)}.se-store-preview-hero p{font-size:14px}.se-store-preview-feature{transform:none}.se-store-preview-feature-media{aspect-ratio:1.5}.se-store-preview-proof{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:28px}.se-store-preview-score{grid-column:1/-1;min-height:78px}.se-store-preview-stat{min-height:74px;padding:12px}.se-store-preview-stat>strong{font-size:23px}.se-store-preview-products-head{align-items:flex-start;flex-direction:column;gap:6px}.se-store-preview-product-grid{grid-template-columns:1fr;gap:10px}.se-store-preview-product{display:grid;grid-template-columns:minmax(110px,.78fr) minmax(0,1.22fr);align-items:stretch;border-radius:14px}.se-store-preview-product-art{height:100%;min-height:135px;aspect-ratio:auto}.se-store-preview-product-info{align-content:center;gap:5px;padding:12px}.se-store-preview-product-info>b{min-height:0;font-size:13px}.se-store-preview-footer{flex-direction:column;gap:5px}.se-storefront.se-storefront-showcase .container{width:calc(100% - 28px)}.se-storefront.se-storefront-showcase .profile-head{gap:16px;padding:18px!important;border-radius:19px!important}.se-storefront.se-storefront-showcase .se-storefront-masthead{align-items:flex-start;flex-direction:column}.se-storefront.se-storefront-showcase .se-storefront-identity{gap:11px}.se-storefront.se-storefront-showcase .profile-logo{width:50px;height:50px;border-radius:15px}.se-storefront.se-storefront-showcase .seller-action-buttons{width:100%;justify-content:stretch}.se-storefront.se-storefront-showcase .seller-action-buttons .btn{flex:1}.se-storefront.se-storefront-showcase .se-store-proof-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.se-storefront.se-storefront-showcase .seller-score-card{grid-column:1/-1}.se-storefront.se-storefront-showcase .stats>span,.se-storefront.se-storefront-showcase .seller-score-card{min-height:74px;padding:12px}.se-storefront.se-storefront-showcase .stats>span{font-size:10px}.se-storefront.se-storefront-showcase .stats>span>b{font-size:20px}.se-storefront.se-storefront-showcase .seller-score-card{min-height:80px}.se-storefront.se-storefront-showcase .seller-tools{gap:6px;padding:9px}.se-storefront.se-storefront-showcase .seller-tools .btn{flex:1 1 auto}.se-storefront.se-storefront-showcase .section-head{align-items:flex-start;flex-direction:column;gap:5px;margin-top:24px!important}.se-storefront.se-storefront-showcase .seller-products{grid-template-columns:1fr!important;gap:11px!important}.se-storefront.se-storefront-showcase .seller-products.grid-view .product-card{display:grid!important;grid-template-columns:minmax(110px,.78fr) minmax(0,1.22fr);align-items:stretch}.se-storefront.se-storefront-showcase .seller-products.grid-view .product-card .thumb{height:100%!important;min-height:150px!important;aspect-ratio:auto!important}.se-storefront.se-storefront-showcase .seller-products .product-card .body{min-width:0;padding:11px!important}.se-storefront.se-storefront-showcase .seller-products .product-card h3{min-height:0;font-size:13px}.se-storefront.se-storefront-showcase .seller-products .product-card .plus,.se-storefront.se-storefront-showcase .seller-products .product-card .save-product{width:36px;height:36px}.se-storefront.se-storefront-showcase .seller-products .product-card .plus{left:8px!important;right:auto!important;top:8px!important}.se-storefront.se-storefront-showcase .seller-products .product-card .save-product{left:52px!important;right:auto!important;top:8px!important}}
  @media(max-width:390px){.se-store-preview-brand-copy b{max-width:118px}.se-store-preview-nav-actions button{padding:0 8px;font-size:10px}.se-store-preview-product-art{min-height:124px}.se-storefront.se-storefront-showcase .container{width:calc(100% - 22px)}.se-storefront.se-storefront-showcase .profile-head{padding:15px!important}.se-storefront.se-storefront-showcase .profile-meta h1{font-size:25px}.se-storefront.se-storefront-showcase .seller-products.grid-view .product-card{grid-template-columns:108px minmax(0,1fr)}}
  @keyframes seShowcaseOrbit{to{transform:rotate(360deg)}}@keyframes seShowcaseFloat{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(0,-10px,0)}}@keyframes seScoreFill{from{width:0;opacity:.5}to{opacity:1}}@keyframes sePreviewProductIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
  @media(prefers-reduced-motion:reduce){.se-store-preview-hero:before,.se-store-preview-hero:after,.se-store-preview-score-track i,.se-store-preview-product,.se-storefront.se-storefront-showcase .profile-head,.se-storefront.se-storefront-showcase .seller-products>*{animation:none!important;transition:none!important}.se-store-preview-feature:hover,.se-store-preview-product:hover,.se-storefront.se-storefront-showcase .seller-products .product-card:hover{transform:none!important}}
  `;
  document.head.appendChild(choiceStyle);
  const storefrontPolishStyle = document.createElement('style');
  storefrontPolishStyle.textContent = `
  .se-store-choice-option[aria-pressed="true"]{border-color:#7769ea;box-shadow:0 0 0 2px rgba(112,96,232,.12),0 8px 22px rgba(76,64,197,.10)}
  .se-storefront.se-storefront-showcase .profile-head:after{right:32px;width:190px;height:190px;top:-98px;box-shadow:0 0 0 16px color-mix(in srgb,var(--se-store-accent) 5%,transparent),0 0 0 32px color-mix(in srgb,var(--se-store-accent) 4%,transparent)}
  .se-store-choice-frame{transition:background-color .22s ease}
  .se-store-choice-frame .se-store-preview-page,.se-store-choice-frame .se-store-choice-channel-preview{animation:seChoicePreviewIn .24s ease both}
  @keyframes seChoicePreviewIn{from{opacity:.68;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}
  .se-store-preview-page .se-store-preview-page-link{min-height:30px;margin:0 0 0 2px;padding:0 9px;border:1px solid color-mix(in srgb,var(--sp-accent) 34%,transparent);border-radius:9px;background:color-mix(in srgb,var(--sp-accent) 10%,var(--sp-bg));color:var(--sp-accent);font-size:9px;font-weight:850;white-space:nowrap}
  .se-store-choice-channel-preview{min-height:100%;padding:15px 16px 20px;background:#f7f8fb;color:#202638;font:12px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif}
  .se-choice-channel-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:5px 2px 14px;border-bottom:1px solid #e4e7ef}
  .se-choice-channel-identity{display:flex;align-items:center;gap:10px;min-width:0}
  .se-choice-channel-identity>img,.se-choice-channel-identity>span{width:40px;height:40px;flex:none;display:grid;place-items:center;overflow:hidden;border-radius:12px;background:#5b50df;color:#fff;font-weight:850}
  .se-choice-channel-identity>img{object-fit:cover}
  .se-choice-channel-identity>div{display:grid;min-width:0;gap:1px}
  .se-choice-channel-identity small,.se-choice-channel-products>div>small,.se-choice-channel-products article small{color:#777e90;font-size:8px;font-weight:850;letter-spacing:.11em}
  .se-choice-channel-identity b{overflow:hidden;font-size:14px;text-overflow:ellipsis;white-space:nowrap}
  .se-choice-channel-identity em{color:#71788a;font-size:9px;font-style:normal}
  .se-choice-channel-actions{display:flex;align-items:center;justify-content:flex-end;gap:6px;flex-wrap:wrap}
  .se-choice-channel-actions button{min-height:30px;padding:0 9px;border:1px solid #dfe3ed;border-radius:9px;background:#fff;color:#253047;font-size:9px;font-weight:800;white-space:nowrap}
  .se-choice-channel-actions .se-choice-channel-page-link{border-color:#dcd7ff;background:#f0eeff;color:#5144c4}
  .se-choice-channel-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:12px 0}
  .se-choice-channel-stats>div{display:grid;align-content:center;gap:3px;min-height:52px;padding:9px 10px;border:1px solid #e3e6ef;border-radius:10px;background:#fff}
  .se-choice-channel-stats>div:first-child{grid-column:span 1}
  .se-choice-channel-stats small{color:#747b8d;font-size:8px;font-weight:750}
  .se-choice-channel-stats b{font-size:15px;line-height:1.1}
  .se-choice-channel-stats i{color:#81889a;font-size:8px;font-style:normal}
  .se-choice-channel-products{display:grid;gap:8px;margin-top:7px}
  .se-choice-channel-products h3{margin:2px 0 0;font-size:16px}
  .se-choice-channel-products article{display:grid;grid-template-columns:100px minmax(0,1fr);align-items:center;gap:12px;max-width:390px;padding:8px;border:1px solid #e3e6ef;border-radius:11px;background:#fff}
  .se-choice-channel-products article>img,.se-choice-channel-art{width:100px;height:66px;object-fit:cover;border-radius:7px;background:linear-gradient(135deg,#343044,#d5a84d)}
  .se-choice-channel-art{display:grid;place-items:center;color:#fff;font-size:9px;font-weight:800}
  .se-choice-channel-products article>div{display:grid;gap:4px;min-width:0}
  .se-choice-channel-products article b{overflow:hidden;font-size:11px;text-overflow:ellipsis;white-space:nowrap}
  .se-choice-channel-products article strong{color:#5144c4;font-size:11px}
  .se-store-choice-channel-preview[data-mode="dark"]{background:#080e19;color:#eef3ff}
  .se-store-choice-channel-preview[data-mode="dark"] .se-choice-channel-head{border-color:#263247}
  .se-store-choice-channel-preview[data-mode="dark"] .se-choice-channel-identity em,.se-store-choice-channel-preview[data-mode="dark"] .se-choice-channel-identity small,.se-store-choice-channel-preview[data-mode="dark"] .se-choice-channel-products small,.se-store-choice-channel-preview[data-mode="dark"] .se-choice-channel-stats small{color:#a9b5c8}
  .se-store-choice-channel-preview[data-mode="dark"] .se-choice-channel-actions button,.se-store-choice-channel-preview[data-mode="dark"] .se-choice-channel-stats>div,.se-store-choice-channel-preview[data-mode="dark"] .se-choice-channel-products article{border-color:#283348;background:#141d2d;color:#eef3ff}
  .se-store-choice-channel-preview[data-mode="dark"] .se-choice-channel-actions .se-choice-channel-page-link{border-color:#574e91;background:#292747;color:#d3caff}
  .se-store-choice-channel-preview[data-mode="dark"] .se-choice-channel-products article strong{color:#b8adff}
  .se-storefront.se-storefront-showcase .se-storefront-hero{position:relative;isolation:isolate;display:grid;grid-template-columns:minmax(0,1.12fr) minmax(230px,.78fr);align-items:center;gap:clamp(22px,4vw,50px);min-height:260px;margin:18px 0 24px;padding:clamp(24px,4vw,48px);overflow:hidden;border:1px solid var(--se-showcase-line);border-radius:24px;background:linear-gradient(135deg,var(--se-store-surface),color-mix(in srgb,var(--se-store-accent) 8%,var(--se-store-surface)));color:var(--se-store-ink);box-shadow:0 12px 32px rgba(20,25,40,.055);animation:seStoreHeroIn .48s cubic-bezier(.2,.8,.2,1) both}
  .se-storefront.se-storefront-showcase .se-storefront-hero:before{position:absolute;z-index:-1;content:"";width:250px;height:250px;right:25%;top:-195px;border-radius:50%;background:color-mix(in srgb,var(--se-store-accent) 12%,transparent);filter:blur(2px)}
  .se-storefront-hero-copy,.se-storefront-hero-feature{position:relative;z-index:1;min-width:0}
  .se-storefront-hero-kicker{display:inline-flex;align-items:center;gap:8px;color:var(--se-store-accent);font-size:10px;font-weight:900;letter-spacing:.14em;text-transform:uppercase}
  .se-storefront-hero-kicker:before{width:7px;height:7px;border-radius:50%;background:var(--se-store-accent);content:""}
  .se-storefront-hero-copy h2{max-width:660px;margin:12px 0 9px;color:var(--se-store-ink);font-size:clamp(30px,5vw,54px);font-weight:900;line-height:1.02;letter-spacing:-.055em;overflow-wrap:anywhere}
  .se-storefront-hero-copy p{max-width:540px;margin:0;color:color-mix(in srgb,var(--se-store-ink) 72%,transparent);font-size:15px;line-height:1.65}
  .se-storefront-hero-actions{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-top:20px}
  .se-storefront-hero-action{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:44px;padding:0 16px;border:1px solid var(--se-store-accent);border-radius:11px;background:var(--se-store-accent);color:#fff!important;font-size:13px;font-weight:850;cursor:pointer;transition:transform .18s,box-shadow .18s}
  .se-storefront-hero-action:hover{transform:translateY(-2px);box-shadow:0 8px 22px color-mix(in srgb,var(--se-store-accent) 23%,transparent)}
  .se-storefront-hero-delivery{color:color-mix(in srgb,var(--se-store-ink) 65%,transparent);font-size:11px;font-weight:700}
  .se-storefront-hero-feature{padding:11px;border:1px solid color-mix(in srgb,var(--se-store-accent) 24%,transparent);border-radius:17px;background:color-mix(in srgb,var(--se-store-surface) 88%,var(--se-store-bg));box-shadow:0 12px 30px rgba(20,25,40,.10)}
  .se-storefront-hero-feature-media{position:relative;aspect-ratio:1.46;overflow:hidden;border-radius:11px;background:linear-gradient(135deg,color-mix(in srgb,var(--se-store-accent) 38%,var(--se-store-bg)),var(--se-store-bg))}
  .se-storefront-hero-feature-media img{width:100%;height:100%;display:block;object-fit:cover;transition:transform .45s}
  .se-storefront-hero-feature-fallback{display:grid;width:100%;height:100%;place-items:center;padding:18px;background:radial-gradient(circle at 50% 0,color-mix(in srgb,var(--se-store-accent) 35%,transparent),transparent 55%),linear-gradient(145deg,var(--se-store-surface),var(--se-store-bg));color:var(--se-store-accent);font-size:12px;font-weight:900;letter-spacing:.14em;text-align:center}
  .se-storefront-hero-feature:hover .se-storefront-hero-feature-media img{transform:scale(1.04)}
  .se-storefront-hero-feature-label{position:absolute;left:10px;bottom:10px;padding:6px 8px;border:1px solid rgba(255,255,255,.32);border-radius:7px;background:rgba(12,17,26,.72);color:#fff;font-size:8px;font-weight:900;letter-spacing:.12em}
  .se-storefront-hero-feature-copy{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:end;gap:9px;padding:11px 2px 2px}
  .se-storefront-hero-feature-copy small{display:block;margin-bottom:4px;color:var(--se-store-accent);font-size:8px;font-weight:900;letter-spacing:.12em}
  .se-storefront-hero-feature-copy b{display:-webkit-box;overflow:hidden;color:var(--se-store-ink);font-size:12px;line-height:1.4;-webkit-box-orient:vertical;-webkit-line-clamp:2}
  .se-storefront-hero-feature-copy strong{color:var(--se-store-accent);font-size:13px;white-space:nowrap}
  .se-storefront.se-storefront-classic .se-storefront-hero{border-radius:20px;background:var(--se-store-surface)}
  .se-storefront.se-storefront-aurora .se-storefront-hero{background:radial-gradient(circle at 95% 4%,color-mix(in srgb,var(--se-store-accent) 23%,transparent),transparent 35%),linear-gradient(125deg,var(--se-store-surface),color-mix(in srgb,#5ad9d1 13%,var(--se-store-bg)))}
  .se-storefront.se-storefront-aurora .se-storefront-hero-feature{border-radius:24px;animation:seStoreFloat 7s ease-in-out infinite}
  .se-storefront.se-storefront-noir .se-storefront-hero{border-color:color-mix(in srgb,var(--se-store-accent) 46%,transparent);background:radial-gradient(circle at 86% 8%,color-mix(in srgb,var(--se-store-accent) 16%,transparent),transparent 36%),linear-gradient(135deg,var(--se-store-surface),var(--se-store-bg))}
  .se-storefront.se-storefront-noir .se-storefront-hero-copy h2,.se-storefront.se-storefront-noir .section-head h2{font-family:Georgia,"Times New Roman",serif;font-weight:650;letter-spacing:-.025em}
  .se-storefront.se-storefront-noir .se-storefront-hero-feature{border-color:color-mix(in srgb,var(--se-store-accent) 48%,transparent);box-shadow:0 12px 34px color-mix(in srgb,var(--se-store-accent) 10%,transparent)}
  .se-storefront.se-storefront-editorial .se-storefront-hero{grid-template-columns:minmax(0,1fr) minmax(250px,.72fr);border-radius:4px 26px 4px 26px;background:linear-gradient(105deg,var(--se-store-surface) 0 62%,color-mix(in srgb,var(--se-store-accent) 10%,var(--se-store-surface)) 100%);box-shadow:none}
  .se-storefront.se-storefront-editorial .se-storefront-hero-copy h2,.se-storefront.se-storefront-editorial .section-head h2{font-family:Georgia,"Times New Roman",serif;font-weight:600;letter-spacing:-.035em}
  .se-storefront.se-storefront-editorial .se-storefront-hero-feature{border-radius:3px 18px 3px 18px}
  .se-storefront.se-storefront-studio .se-storefront-hero{border-left:6px solid var(--se-store-accent);border-radius:12px;background:linear-gradient(90deg,color-mix(in srgb,var(--se-store-accent) 7%,var(--se-store-surface)),var(--se-store-surface) 55%)}
  .se-storefront.se-storefront-studio .se-storefront-hero-feature{border-radius:8px}
  .se-storefront.se-storefront-bloom .se-storefront-hero{border-radius:38px 14px 38px 14px;background:radial-gradient(circle at 4% 100%,color-mix(in srgb,var(--se-store-accent) 13%,transparent),transparent 34%),linear-gradient(135deg,var(--se-store-surface),color-mix(in srgb,var(--se-store-accent) 8%,var(--se-store-surface)))}
  .se-storefront.se-storefront-bloom .se-storefront-hero-feature{border-radius:24px;animation:seStoreFloat 8s ease-in-out infinite}
  .se-storefront.se-storefront-pulse .se-storefront-hero{border:2px solid color-mix(in srgb,var(--se-store-accent) 76%,transparent);border-radius:10px;background:linear-gradient(120deg,var(--se-store-bg),color-mix(in srgb,var(--se-store-accent) 12%,var(--se-store-surface)));box-shadow:0 12px 38px color-mix(in srgb,var(--se-store-accent) 14%,transparent)}
  .se-storefront.se-storefront-pulse .se-storefront-hero-kicker{animation:seStorePulse 2.8s ease-in-out infinite}
  .se-storefront.se-storefront-pulse .se-storefront-hero-feature{border-radius:9px}
  .se-storefront.se-storefront-noir .se-storefront-hero-action{color:#211a12!important}
  .se-storefront.se-storefront-editorial .se-storefront-hero-action{border-radius:2px 12px 2px 12px}
  .se-storefront.se-storefront-studio .se-storefront-hero-action{border-radius:7px}
  .se-storefront.se-storefront-bloom .se-storefront-hero-action{border-radius:16px 8px 16px 8px}
  .se-storefront.se-storefront-pulse .se-storefront-hero-action{border-radius:7px}
  .se-storefront.se-storefront-aurora .seller-products .product-card{border-radius:22px!important}
  .se-storefront.se-storefront-noir .seller-products .product-card{border-color:color-mix(in srgb,var(--se-store-accent) 31%,transparent)!important}
  .se-storefront.se-storefront-editorial .seller-products:not(.list-view){grid-template-columns:repeat(2,minmax(0,1fr))!important}
  .se-storefront.se-storefront-studio .seller-products .product-card{border-radius:9px!important}
  .se-storefront.se-storefront-bloom .seller-products .product-card{border-radius:24px!important}
  .se-storefront.se-storefront-pulse .seller-products:not(.list-view){grid-template-columns:repeat(4,minmax(0,1fr))!important}
  .se-storefront.se-storefront-showcase .seller-action-buttons .se-store-secondary-link,.seller-profile .seller-action-buttons .se-store-secondary-link{width:auto!important;min-width:0!important;min-height:36px!important;padding:0 10px!important;border-radius:9px!important;font-size:11px!important;line-height:1.2;white-space:nowrap;flex:0 0 auto}
  .seller-profile .seller-action-buttons .se-store-secondary-link{justify-self:start}
  @keyframes seStoreHeroIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
  @keyframes seStoreFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
  @keyframes seStorePulse{0%,100%{text-shadow:0 0 0 transparent}50%{text-shadow:0 0 16px color-mix(in srgb,var(--se-store-accent) 46%,transparent)}}
  @media(max-width:760px){.se-storefront.se-storefront-showcase .se-storefront-hero,.se-storefront.se-storefront-editorial .se-storefront-hero{grid-template-columns:1fr;gap:20px;min-height:0;padding:22px}.se-storefront .se-storefront-hero-feature{max-width:520px}.se-storefront.se-storefront-pulse .seller-products:not(.list-view){grid-template-columns:repeat(2,minmax(0,1fr))!important}}
  @media(max-width:520px){.se-storefront.se-storefront-showcase .se-storefront-hero{margin:12px 0 18px;padding:18px;border-radius:18px}.se-storefront .se-storefront-hero-copy h2{font-size:32px}.se-storefront .se-storefront-hero-feature-media{aspect-ratio:1.65}.se-storefront.se-storefront-editorial .seller-products:not(.list-view){grid-template-columns:1fr!important}.se-storefront.se-storefront-pulse .seller-products:not(.list-view){grid-template-columns:1fr!important}.se-choice-channel-head{align-items:flex-start;flex-direction:column}.se-choice-channel-actions{justify-content:flex-start}.se-choice-channel-stats{grid-template-columns:repeat(2,minmax(0,1fr))}}
  @media(prefers-reduced-motion:reduce){.se-store-choice-frame .se-store-preview-page,.se-store-choice-frame .se-store-choice-channel-preview,.se-storefront.se-storefront-showcase .se-storefront-hero,.se-storefront.se-storefront-aurora .se-storefront-hero-feature,.se-storefront.se-storefront-bloom .se-storefront-hero-feature,.se-storefront.se-storefront-pulse .se-storefront-hero-kicker{animation:none!important;transition:none!important}.se-storefront-hero-feature:hover .se-storefront-hero-feature-media img,.se-storefront-hero-action:hover{transform:none!important}}
  /* Consistent compact product cards for both the channel and designed pages. */
  #app .seller-profile .seller-products.grid-view:not(.list-view){display:grid!important;grid-template-columns:repeat(auto-fill,minmax(240px,1fr))!important;gap:16px!important;align-items:stretch}
  #app .seller-profile .seller-products.grid-view:not(.list-view) .product-card{width:100%!important;max-width:280px;min-width:0!important}
  #app .seller-profile .seller-products.grid-view:not(.list-view) .product-card .thumb{height:auto!important;min-height:0!important;aspect-ratio:16/10!important}
  #app .seller-profile .seller-products.grid-view .product-card .plus,#app .seller-profile .seller-products.grid-view .product-card .save-product{top:8px!important;bottom:auto!important;width:40px!important;height:40px!important}
  #app .seller-profile .seller-products.grid-view .product-card .plus{right:8px!important;left:auto!important}
  #app .seller-profile .seller-products.grid-view .product-card .save-product{right:54px!important;left:auto!important}
  .seller-profile .seller-action-buttons .se-store-secondary-link{position:relative;overflow:hidden;min-height:44px!important;padding:0 14px!important;border:1px solid #7462f2!important;background:linear-gradient(115deg,#4c3cca,#7658df)!important;color:#fff!important;font-size:13px!important;font-weight:800!important;box-shadow:0 4px 15px rgba(91,72,215,.28);isolation:isolate}
  .seller-profile .seller-action-buttons .se-store-secondary-link::after{content:"";position:absolute;z-index:-1;inset:-60% auto -60% -55%;width:35%;transform:skewX(-20deg);background:linear-gradient(90deg,transparent,rgba(255,255,255,.28),transparent);animation:sePageLinkShine 4s ease-in-out infinite}
  .seller-profile .seller-action-buttons .se-store-secondary-link:focus-visible{outline:3px solid #a69bff;outline-offset:3px}
  @keyframes sePageLinkShine{0%,35%{left:-55%}65%,100%{left:125%}}
  @media(max-width:760px){#app .seller-profile .seller-products.grid-view:not(.list-view){grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}#app .seller-profile .seller-products.grid-view:not(.list-view) .product-card{max-width:none}.seller-profile .seller-action-buttons .se-store-secondary-link{width:100%!important}}
  @media(max-width:760px){
    #app .seller-profile.se-storefront .profile-head{grid-template-columns:minmax(0,1fr)!important}
    #app .seller-profile.se-storefront .se-storefront-masthead{grid-column:1/-1;width:100%;min-width:0}
    #app .seller-profile.se-storefront .se-storefront-identity{width:100%;min-width:0}
    #app .seller-profile.se-storefront .profile-meta{min-width:0;flex:1}
    #app .seller-profile .seller-products.grid-view .product-card .plus,#app .seller-profile .seller-products.grid-view .product-card .save-product{top:8px!important;bottom:auto!important;width:40px!important;height:40px!important}
    #app .seller-profile .seller-products.grid-view .product-card .plus{right:8px!important}
    #app .seller-profile .seller-products.grid-view .product-card .save-product{right:54px!important;left:auto!important}
    #app .seller-profile .seller-products.grid-view .product-card .body>div:last-child{left:10px!important;right:10px!important;bottom:10px!important}
  }
  @media(max-width:350px){#app .seller-profile .seller-products.grid-view:not(.list-view){grid-template-columns:minmax(0,1fr)!important}#app .seller-profile .seller-products.grid-view:not(.list-view) .product-card{max-width:280px}}
  @media(prefers-reduced-motion:reduce){.seller-profile .seller-action-buttons .se-store-secondary-link::after{animation:none}}
  `;
  document.head.appendChild(storefrontPolishStyle);
  const storefrontCarouselStyle = document.createElement('style');
  storefrontCarouselStyle.id = 'se-storefront-professional-banners';
  storefrontCarouselStyle.textContent = `
  .se-storefront-hero-carousel{position:relative;isolation:isolate;margin:20px 0 18px;overflow:hidden;border:1px solid color-mix(in srgb,var(--se-store-accent,#6955ed) 28%,transparent);border-radius:25px;background:#211853;box-shadow:0 16px 38px rgba(35,28,91,.14)}
  .se-storefront-hero-viewport{position:relative}.se-storefront-hero-carousel .se-storefront-hero-slide{min-height:300px;margin:0!important;padding:clamp(24px,4vw,44px)!important;border:0!important;border-radius:inherit!important;background:linear-gradient(118deg,#211853 0%,#4430b8 58%,#3274c7 100%)!important;color:#fff!important;box-shadow:none!important;grid-template-columns:minmax(0,1.12fr) minmax(220px,.72fr)!important;animation:seStoreBannerEnter .36s ease-out both}
  .se-storefront-hero-carousel .se-storefront-hero-slide[data-slide="1"]{background:linear-gradient(118deg,#243675 0%,#3f58bd 56%,#3479cc 100%)!important}.se-storefront-hero-carousel .se-storefront-hero-slide[data-slide="2"]{background:linear-gradient(118deg,#302154 0%,#5140aa 56%,#3479b8 100%)!important}
  .se-storefront-hero-carousel .se-storefront-hero-slide[hidden]{display:none!important}.se-storefront-hero-carousel .se-storefront-hero-slide:before{position:absolute;z-index:0;content:"";width:320px;height:320px;right:19%;top:-250px;border:1px solid rgba(255,255,255,.19);border-radius:50%;box-shadow:0 0 0 30px rgba(255,255,255,.035),0 0 0 65px rgba(255,255,255,.022);pointer-events:none}
  .se-storefront-hero-carousel .se-storefront-hero-copy,.se-storefront-hero-carousel .se-storefront-hero-feature{z-index:1}.se-storefront-hero-carousel .se-storefront-hero-kicker{color:#e8e4ff}.se-storefront-hero-carousel .se-storefront-hero-kicker:before{background:#a9efd0;box-shadow:0 0 0 4px rgba(169,239,208,.14)}.se-storefront-hero-carousel .se-storefront-hero-copy h2{max-width:620px;color:#fff!important;font-size:clamp(30px,4vw,48px)}.se-storefront-hero-carousel .se-storefront-hero-copy p{color:rgba(255,255,255,.9)!important;font-size:14px}.se-storefront-hero-carousel .se-storefront-hero-delivery{color:rgba(255,255,255,.86)!important}
  .se-storefront-hero-carousel .se-storefront-hero-feature{border-color:rgba(255,255,255,.42);background:rgba(255,255,255,.96);box-shadow:0 18px 38px rgba(10,14,41,.24);transform:rotate(1.2deg)}.se-storefront-hero-carousel .se-storefront-hero-feature-media{aspect-ratio:1.64;background:#f1efff}.se-storefront-hero-carousel .se-storefront-hero-feature-media img{object-fit:cover}.se-storefront-hero-carousel .se-storefront-hero-feature-media.is-fallback{display:grid;place-items:center;background:radial-gradient(circle at 70% 30%,#d9d4ff,transparent 23%),linear-gradient(135deg,#f6f4ff,#d9eaff)}.se-storefront-hero-carousel .se-storefront-hero-feature-media.is-fallback:before{content:"✦";color:#6051da;font-size:54px}.se-storefront-hero-carousel .se-storefront-hero-feature-label{background:rgba(27,24,59,.78);font-size:8px}.se-storefront-hero-carousel .se-storefront-hero-feature-copy b{color:#20243a}.se-storefront-hero-carousel .se-storefront-hero-feature-copy small{color:#5b50df}.se-storefront-hero-carousel .se-storefront-hero-feature-copy strong{color:#493cc9}
  .se-storefront-hero-controls{position:absolute;z-index:3;right:18px;bottom:15px;display:flex;align-items:center;gap:8px;padding:5px 7px;border:1px solid rgba(255,255,255,.24);border-radius:13px;background:rgba(19,18,54,.25);backdrop-filter:blur(9px)}.se-storefront-hero-count{min-width:44px;color:#fff;font:800 10px/1 system-ui,sans-serif;letter-spacing:.08em;text-align:center}.se-storefront-hero-dots{display:flex;align-items:center;gap:5px}.se-storefront-hero-dots button{width:8px;height:8px;min-width:8px;min-height:8px;padding:0;border:0;border-radius:999px;background:rgba(255,255,255,.48);cursor:pointer;transition:width .2s,background .2s}.se-storefront-hero-dots button[aria-current="true"]{width:21px;background:#fff}.se-storefront-hero-controls>[data-store-banner-step]{display:grid;place-items:center;width:32px;height:32px;min-height:32px;padding:0;border:1px solid rgba(255,255,255,.34);border-radius:9px;background:rgba(255,255,255,.13);color:#fff;font-size:16px;cursor:pointer}.se-storefront-hero-controls button:focus-visible{outline:3px solid #fff;outline-offset:2px}
  .se-storefront-hero-carousel .se-storefront-hero-actions{margin-top:17px}.se-storefront-hero-carousel .se-storefront-hero-action{border-color:#fff;background:#fff;color:#35278c!important}.se-storefront-hero-carousel .se-storefront-hero-action:hover{background:#f0edff;box-shadow:0 7px 20px rgba(10,14,41,.18)}
  .seller-profile.se-storefront .seller-products>.dash-card{grid-column:1/-1;width:100%;max-width:none!important;min-height:150px;display:grid;align-content:center;justify-items:center;padding:30px;text-align:center;border:1px dashed color-mix(in srgb,var(--se-store-accent) 30%,#dfe2ed)!important;background:linear-gradient(135deg,color-mix(in srgb,var(--se-store-accent) 5%,#fff),#fff)!important}.seller-profile.se-storefront .seller-products>.dash-card h3{margin:0 0 5px;font-size:18px}.seller-profile.se-storefront .seller-products>.dash-card p{margin:0;color:color-mix(in srgb,var(--se-store-ink) 66%,transparent)}
  html[data-theme="dark"] .se-storefront-hero-carousel{border-color:rgba(255,255,255,.16);box-shadow:0 18px 44px rgba(0,0,0,.25)}html[data-theme="dark"] .se-storefront-hero-carousel .se-storefront-hero-feature{background:#121b2a;border-color:rgba(255,255,255,.24)}html[data-theme="dark"] .se-storefront-hero-carousel .se-storefront-hero-feature-copy small{color:#b8aaff!important}html[data-theme="dark"] .se-storefront-hero-carousel .se-storefront-hero-feature-copy b{color:#f2f5fb!important}html[data-theme="dark"] .se-storefront-hero-carousel .se-storefront-hero-feature-copy strong{color:#d8cdff!important}html[data-theme="dark"] .seller-profile.se-storefront .seller-products>.dash-card{background:linear-gradient(135deg,#1b2237,#1e253b)!important;border-color:#48516a!important;color:#f1f3fb!important}html[data-theme="dark"] .seller-profile.se-storefront .seller-products>.dash-card p{color:#bbc5d7}
  @keyframes seStoreBannerEnter{from{opacity:.45;transform:translateX(9px)}to{opacity:1;transform:translateX(0)}}
  @media(max-width:760px){.se-storefront-hero-carousel{margin:15px 0;border-radius:20px}.se-storefront-hero-carousel .se-storefront-hero-slide{grid-template-columns:minmax(0,1fr) minmax(92px,.42fr)!important;gap:12px;min-height:258px;padding:20px 16px 55px!important}.se-storefront-hero-carousel .se-storefront-hero-copy h2{font-size:clamp(25px,6.5vw,34px)}.se-storefront-hero-carousel .se-storefront-hero-copy p{font-size:13px;line-height:1.5}.se-storefront-hero-carousel .se-storefront-hero-feature{padding:7px;border-radius:12px}.se-storefront-hero-carousel .se-storefront-hero-feature-media{aspect-ratio:1/1}.se-storefront-hero-carousel .se-storefront-hero-feature-copy{grid-template-columns:1fr;gap:4px;padding:8px 1px 1px}.se-storefront-hero-carousel .se-storefront-hero-feature-copy strong{font-size:11px}.se-storefront-hero-carousel .se-storefront-hero-feature-copy b{font-size:10px}.se-storefront-hero-controls{right:10px;bottom:9px;gap:6px;padding:4px 6px}.se-storefront-hero-controls>[data-store-banner-step]{width:30px;height:30px;min-height:30px}.se-storefront-hero-count{font-size:9px}.se-storefront.se-storefront-showcase .profile-head{margin-top:12px!important}}
  @media(max-width:420px){.se-storefront-hero-carousel .se-storefront-hero-slide{grid-template-columns:minmax(0,1fr) 78px!important;gap:8px;padding:17px 12px 54px!important;min-height:250px}.se-storefront-hero-carousel .se-storefront-hero-copy h2{font-size:24px}.se-storefront-hero-carousel .se-storefront-hero-copy p{font-size:12px}.se-storefront-hero-carousel .se-storefront-hero-actions{gap:7px;margin-top:13px}.se-storefront-hero-carousel .se-storefront-hero-action{min-height:42px;padding:0 10px;font-size:11px}.se-storefront-hero-carousel .se-storefront-hero-delivery{font-size:9px}.se-storefront-hero-carousel .se-storefront-hero-feature-label{left:5px;bottom:5px;padding:4px 5px;font-size:6px}.se-storefront-hero-controls{right:8px;bottom:8px}.seller-profile.se-storefront .seller-products>.dash-card{padding:20px 14px}}
  @media(prefers-reduced-motion:reduce){.se-storefront-hero-carousel .se-storefront-hero-slide{animation:none!important}.se-storefront-hero-controls button,.se-storefront-hero-dots button{transition:none!important}}
  `;
  document.head.appendChild(storefrontCarouselStyle);
  const templateExperienceStyle = document.createElement('style');
  templateExperienceStyle.id = 'se-store-template-experience';
  templateExperienceStyle.textContent = `
  /* Each storefront gets its own visual language and a restrained animated backdrop. */
  .se-store-preview-frame{box-sizing:border-box;container-type:inline-size;container-name:se-store-preview}
  .se-store-preview-page,.se-store-preview-page *{box-sizing:border-box}
  .se-store-preview-page{position:relative;isolation:isolate;overflow:hidden;min-width:0}
  .se-store-preview-hero{position:relative;overflow:hidden}
  .se-store-preview-hero::before{right:1%;top:0;width:min(32%,270px);height:auto;aspect-ratio:1}
  .se-store-preview-hero::after{left:32%;bottom:0;width:190px;height:64px}
  .se-store-preview-feature{transform:none!important}
  .se-store-preview-feature-media>.se-store-preview-feature-art{width:100%;height:100%;margin:0}
  .se-store-preview-page::before,.se-store-preview-page::after{position:absolute;z-index:0;display:block;content:"";pointer-events:none}
  .se-store-preview-page::before{top:-15%;right:-9%;width:min(42cqw,440px);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--sp-accent) 22%,transparent),transparent 68%);filter:blur(12px);opacity:.55}
  .se-store-preview-page::after{right:5%;bottom:8%;width:150px;height:150px;border:1px solid color-mix(in srgb,var(--sp-accent) 16%,transparent);border-radius:50%;opacity:.36}
  .se-store-preview-page>*{position:relative;z-index:1}
  .se-store-preview-page[data-template="classic"]::before{left:auto;right:-8%;top:-18%;background:radial-gradient(circle at 45% 45%,color-mix(in srgb,var(--sp-accent) 24%,transparent),transparent 69%);animation:seClassicBackdrop 19s ease-in-out infinite alternate}
  .se-store-preview-page[data-template="classic"]::after{left:-45px;right:auto;bottom:10%;width:190px;height:190px;box-shadow:0 0 0 18px color-mix(in srgb,var(--sp-accent) 4%,transparent);animation:seClassicRing 30s linear infinite}
  .se-store-preview-page[data-template="aurora"]::before{top:-24%;right:-10%;width:min(55cqw,560px);background:radial-gradient(ellipse at 40% 45%,rgba(134,112,255,.36),rgba(87,217,211,.16) 46%,transparent 72%);filter:blur(20px);animation:seAuroraBackdrop 17s ease-in-out infinite alternate}
  .se-store-preview-page[data-template="aurora"]::after{left:10%;right:auto;bottom:13%;width:220px;height:75px;border:0;border-radius:50%;background:radial-gradient(ellipse,rgba(89,206,204,.14),transparent 72%);filter:blur(12px);animation:seAuroraMist 13s ease-in-out infinite alternate}
  .se-store-preview-page[data-template="noir"]{--sp-bg:#101114;--sp-ink:#f8f1e2;--sp-surface:#19191b;--sp-accent:#d9ad55;background:radial-gradient(ellipse at 50% -20%,#332817,var(--sp-bg) 54%)}
  .se-store-preview-page[data-template="noir"]::before{top:-7%;right:-4%;width:390px;background:radial-gradient(circle,rgba(227,186,94,.2),rgba(160,113,39,.08) 42%,transparent 70%);filter:blur(5px);animation:seNoirGlow 8s ease-in-out infinite alternate}
  .se-store-preview-page[data-template="noir"]::after{inset:0;width:auto;height:auto;border:0;border-radius:0;background-image:radial-gradient(circle at 18% 22%,rgba(255,232,176,.6) 0 1px,transparent 2px),radial-gradient(circle at 73% 28%,rgba(255,232,176,.46) 0 1px,transparent 2px),radial-gradient(circle at 86% 64%,rgba(255,232,176,.45) 0 1px,transparent 2px),radial-gradient(circle at 34% 77%,rgba(255,232,176,.42) 0 1px,transparent 2px);opacity:.4;animation:seNoirTwinkle 5s ease-in-out infinite alternate}
  .se-store-preview-page[data-template="noir"] .se-store-preview-hero,.se-store-preview-page[data-template="noir"] .se-store-preview-feature,.se-store-preview-page[data-template="noir"] .se-store-preview-score,.se-store-preview-page[data-template="noir"] .se-store-preview-stat,.se-store-preview-page[data-template="noir"] .se-store-preview-product{background:var(--sp-surface);border-color:rgba(217,173,85,.3)}
  .se-store-preview-page[data-template="noir"] .se-store-preview-kicker,.se-store-preview-page[data-template="noir"] .se-store-preview-rating>strong>span,.se-store-preview-page[data-template="noir"] .se-store-preview-review>span{color:#efc66f}
  .se-store-preview-page[data-template="editorial"]::before{top:7%;right:6%;width:2px;height:140px;aspect-ratio:auto;border-radius:0;background:linear-gradient(180deg,transparent,var(--sp-accent),transparent);filter:none;opacity:.22;transform:rotate(12deg);animation:seEditorialLine 15s ease-in-out infinite alternate}
  .se-store-preview-page[data-template="editorial"]::after{left:-50px;right:auto;bottom:8%;width:210px;height:210px;border-color:color-mix(in srgb,var(--sp-accent) 18%,transparent);animation:seClassicRing 32s linear infinite reverse}
  .se-store-preview-page[data-template="editorial"] .se-store-preview-hero{border-radius:3px 28px 3px 28px;box-shadow:none}
  .se-store-preview-page[data-template="editorial"] .se-store-preview-hero h1,.se-store-preview-page[data-template="editorial"] .se-store-preview-products-head h2{font-family:Georgia,"Times New Roman",serif;font-weight:600;letter-spacing:-.04em}
  .se-store-preview-page[data-template="studio"]::before{inset:0;width:auto;aspect-ratio:auto;border-radius:0;background-image:linear-gradient(color-mix(in srgb,var(--sp-accent) 11%,transparent) 1px,transparent 1px),linear-gradient(90deg,color-mix(in srgb,var(--sp-accent) 11%,transparent) 1px,transparent 1px);background-size:32px 32px;filter:none;opacity:.34;animation:seStudioGrid 28s linear infinite}
  .se-store-preview-page[data-template="studio"]::after{right:7%;top:17%;bottom:auto;width:160px;height:160px;border:1px dashed color-mix(in srgb,var(--sp-accent) 28%,transparent);border-radius:18px;transform:rotate(45deg);animation:seStudioTile 20s linear infinite}
  .se-store-preview-page[data-template="studio"] .se-store-preview-hero{border-left:5px solid var(--sp-accent);border-radius:10px;background-color:var(--sp-surface)}
  .se-store-preview-page[data-template="studio"] .se-store-preview-feature,.se-store-preview-page[data-template="studio"] .se-store-preview-product{border-radius:9px}
  .se-store-preview-page[data-template="bloom"]::before{top:4%;right:-12%;width:min(47cqw,430px);background:radial-gradient(circle at 40% 45%,rgba(255,170,191,.38),rgba(249,210,169,.19) 48%,transparent 72%);filter:blur(15px);animation:seBloomBackdrop 12s ease-in-out infinite alternate}
  .se-store-preview-page[data-template="bloom"]::after{left:4%;right:auto;bottom:7%;width:145px;height:145px;border:0;background:radial-gradient(circle,rgba(244,156,185,.17),transparent 70%);filter:blur(8px);animation:seBloomBackdrop 16s ease-in-out infinite alternate-reverse}
  .se-store-preview-page[data-template="bloom"] .se-store-preview-hero,.se-store-preview-page[data-template="bloom"] .se-store-preview-feature,.se-store-preview-page[data-template="bloom"] .se-store-preview-product{border-radius:28px 12px 28px 12px}
  .se-store-preview-page[data-template="pulse"]{background-image:linear-gradient(135deg,color-mix(in srgb,var(--sp-bg) 87%,var(--sp-accent) 13%),var(--sp-bg))}
  .se-store-preview-page[data-template="pulse"]::before{inset:-30%;width:auto;aspect-ratio:1;border-radius:50%;background:conic-gradient(from 0deg,transparent 0 54%,color-mix(in srgb,var(--sp-accent) 30%,transparent) 65%,transparent 78%);filter:blur(10px);opacity:.55;animation:sePulseOrbit 28s linear infinite}
  .se-store-preview-page[data-template="pulse"]::after{left:0;right:0;top:0;bottom:auto;width:100%;height:2px;border:0;border-radius:0;background:linear-gradient(90deg,transparent,var(--sp-accent),transparent);filter:drop-shadow(0 0 8px var(--sp-accent));opacity:.32;animation:sePulseScan 12s linear infinite}
  .se-store-preview-page[data-template="pulse"] .se-store-preview-hero{border:2px solid color-mix(in srgb,var(--sp-accent) 72%,transparent);border-radius:8px;background:linear-gradient(120deg,var(--sp-surface),color-mix(in srgb,var(--sp-surface) 78%,var(--sp-accent) 22%))}
  .se-store-preview-page[data-template="pulse"][data-mode="light"] .se-store-preview-hero p,.se-store-preview-page[data-template="pulse"][data-mode="light"] .se-store-preview-products>p{color:color-mix(in srgb,var(--sp-ink) 80%,transparent)!important}
  .se-store-preview-page[data-template="pulse"] .se-store-preview-product{border-radius:8px}
  .se-store-preview-page[data-template="custom"]::before{background:radial-gradient(circle at 42% 43%,color-mix(in srgb,var(--sp-accent) 24%,transparent),color-mix(in srgb,var(--sp-accent) 8%,transparent) 48%,transparent 71%);animation:seCustomBackdrop 23s ease-in-out infinite alternate}
  .se-store-preview-page[data-template="custom"]::after{animation:seClassicRing 35s linear infinite}
  .se-store-preview-rating>strong{display:flex;align-items:center;gap:5px;font-size:clamp(19px,2.4cqw,27px)}
  .se-store-preview-rating>strong>span{color:#c18b28;font-size:.78em}
  .se-store-preview-rating>span{max-width:100%;line-height:1.35}
  .se-store-preview-review{display:flex!important;align-items:center;gap:4px;margin-top:0!important;color:color-mix(in srgb,var(--sp-ink) 70%,transparent)!important;font-size:10px!important;font-weight:800}
  .se-store-preview-review>span{color:#c18b28}
  .se-store-preview-review small{color:color-mix(in srgb,var(--sp-ink) 58%,transparent);font-size:9px;font-weight:700}
  .se-store-preview-page[data-mode="dark"] .se-store-preview-rating>strong>span,.se-store-preview-page[data-mode="dark"] .se-store-preview-review>span{color:#f0c86e}
  .se-store-thumb{position:relative;isolation:isolate}
  .se-store-thumb::before{position:absolute;z-index:0;inset:-25%;content:"";border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--thumb-ink) 18%,transparent),transparent 68%);pointer-events:none;animation:seThumbDrift 13s ease-in-out infinite alternate}
  .se-thumb-top,.se-thumb-hero,.se-thumb-products{position:relative;z-index:1}
  .se-store-thumb[data-template="noir"]::before{background:radial-gradient(circle,rgba(208,164,78,.34),transparent 68%);animation:seNoirGlow 8s ease-in-out infinite alternate}
  .se-store-thumb[data-template="studio"]::before{inset:0;border-radius:0;background-image:linear-gradient(rgba(8,127,156,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(8,127,156,.12) 1px,transparent 1px);background-size:18px 18px;animation:seStudioGrid 24s linear infinite}
  .se-store-thumb[data-template="pulse"]::before{background:conic-gradient(from 0deg,transparent 0 58%,rgba(52,216,255,.4) 70%,transparent 82%);animation:sePulseOrbit 18s linear infinite}
  .se-store-template-card:hover .se-store-thumb::before{opacity:.8}
  @container se-store-preview (min-width: 760px){
    .se-store-preview-page[data-template="aurora"] .se-store-preview-hero{grid-template-columns:minmax(0,.88fr) minmax(0,1.12fr);min-height:400px;border-radius:40px 12px 40px 12px}
    .se-store-preview-page[data-template="aurora"] .se-store-preview-hero-copy{order:2}
    .se-store-preview-page[data-template="aurora"] .se-store-preview-feature{order:1}
    .se-store-preview-page[data-template="bloom"] .se-store-preview-hero{grid-template-columns:minmax(0,1.15fr) minmax(250px,.85fr);border-radius:54px 16px 54px 16px}
    .se-store-preview-page[data-template="bloom"] .se-store-preview-hero-copy{display:flex;flex-direction:column;align-items:center;text-align:center}
    .se-store-preview-page[data-template="bloom"] .se-store-preview-hero-copy>p{margin-right:auto;margin-left:auto}
    .se-store-preview-page[data-template="bloom"] .se-store-preview-hero-actions{justify-content:center}
    .se-store-preview-page[data-template="editorial"] .se-store-preview-hero{grid-template-columns:minmax(0,.84fr) minmax(0,1.16fr)}
    .se-store-preview-page[data-template="editorial"] .se-store-preview-hero-copy{order:2}
    .se-store-preview-page[data-template="editorial"] .se-store-preview-feature{order:1}
    .se-store-preview-page[data-template="editorial"] .se-store-preview-product-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
    .se-store-preview-page[data-template="studio"] .se-store-preview-product-grid{grid-template-columns:repeat(4,minmax(0,1fr))}
    .se-store-preview-page[data-template="studio"] .se-store-preview-proof{grid-template-columns:minmax(190px,1.1fr) repeat(4,minmax(0,1fr))}
    .se-store-preview-page[data-template="pulse"] .se-store-preview-product-grid{grid-template-columns:repeat(4,minmax(0,1fr))}
  }
  @container se-store-preview (min-width: 901px){
    .se-store-preview-proof{grid-template-columns:minmax(190px,1.15fr) repeat(4,minmax(0,1fr))}
  }
  @container se-store-preview (max-width: 900px){
    .se-store-preview-proof{grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}
    .se-store-preview-score,.se-store-preview-stat{padding:12px;min-height:82px}
    .se-store-preview-rating>span{font-size:10px}
  }
  @container se-store-preview (max-width: 640px){
    .se-store-preview-page{padding:16px 14px 26px}
    .se-store-preview-nav{display:grid;grid-template-columns:minmax(0,1fr);align-items:start;justify-content:stretch;gap:10px;margin-bottom:16px}
    .se-store-preview-brand{width:100%;min-width:0}
    .se-store-preview-brand-copy{min-width:0}
    .se-store-preview-brand-copy b{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;word-break:normal;overflow-wrap:normal}
    .se-store-preview-nav-actions{display:flex;width:100%;min-width:0;flex-wrap:wrap;justify-content:flex-start;gap:7px}
    .se-store-preview-nav-actions button{min-width:0;min-height:44px;padding:0 11px;font-size:11px;white-space:nowrap}
    .se-store-preview-hero{display:grid;grid-template-columns:minmax(0,1fr)!important;gap:18px;min-height:0;margin-bottom:15px;padding:20px 17px}
    .se-store-preview-hero-copy,.se-store-preview-feature{width:100%;min-width:0;max-width:none}
    .se-store-preview-hero-copy{order:0!important}
    .se-store-preview-feature{order:1!important}
    .se-store-preview-hero h1{max-width:100%;margin:10px 0 9px;font-size:clamp(30px,8.8cqw,42px);line-height:1.02;letter-spacing:-.045em;word-break:normal;overflow-wrap:break-word;hyphens:none}
    .se-store-preview-hero p{font-size:14px}
    .se-store-preview-hero-actions{gap:9px}
    .se-store-preview-proof{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:25px}
    .se-store-preview-score{grid-column:1/-1;min-height:78px}
    .se-store-preview-stat{min-height:74px;padding:12px}
    .se-store-preview-stat>strong{font-size:22px}
    .se-store-preview-products-head{align-items:flex-start;flex-direction:column;gap:7px}
    .se-store-preview-product-grid{grid-template-columns:1fr!important;gap:10px}
    .se-store-preview-product{display:grid;grid-template-columns:minmax(100px,.75fr) minmax(0,1.25fr);align-items:stretch}
    .se-store-preview-product-art{height:100%;min-height:126px;aspect-ratio:auto}
    .se-store-preview-product-info{align-content:center;min-width:0;gap:6px;padding:11px}
    .se-store-preview-product-info>b{min-height:0;font-size:13px;overflow-wrap:anywhere}
    .se-store-preview-product-buy{flex-wrap:wrap}
    .se-store-preview-footer{align-items:flex-start;flex-direction:column;gap:6px}
    .se-store-preview-page[data-template="editorial"] .se-store-preview-product-grid{grid-template-columns:1fr!important}
    .se-store-preview-page[data-template="studio"] .se-store-preview-product-grid,.se-store-preview-page[data-template="pulse"] .se-store-preview-product-grid{grid-template-columns:1fr!important}
  }
  @container se-store-preview (max-width: 420px){
    .se-store-preview-page{padding-right:12px;padding-left:12px}
    .se-store-preview-nav-actions{gap:6px}
    .se-store-preview-nav-actions button{padding:0 9px}
    .se-store-preview-proof{gap:7px}
    .se-store-preview-product{grid-template-columns:minmax(92px,.72fr) minmax(0,1.28fr)}
    .se-store-preview-product-art{min-height:116px}
  }
  @media(max-width:640px){
    .se-store-preview-overlay{padding:5px}
    .se-store-preview-dialog{width:100%;height:calc(100dvh - 10px);max-height:none;border-radius:14px}
    .se-store-preview-toolbar{flex-wrap:wrap;gap:9px;padding:10px}
    .se-store-preview-toolbar>div:first-child{flex:1 1 100%;min-width:0}
    .se-store-preview-tools{display:flex;width:100%;flex-wrap:wrap;gap:6px}
    .se-store-preview-tools button{min-height:44px;flex:1 1 auto;padding:0 9px}
    .se-store-preview-tools button.se-preview-close{flex:0 0 44px;width:44px}
    .se-store-preview-stage{padding:8px}
    .se-store-preview-footer{justify-content:stretch!important;padding:9px}
    .se-store-preview-footer .se-store-button{min-height:44px;flex:1}
  }
  @keyframes seClassicBackdrop{to{transform:translate3d(-10%,12%,0) scale(1.08)}}
  @keyframes seClassicRing{to{transform:rotate(360deg)}}
  @keyframes seAuroraBackdrop{to{transform:translate3d(-12%,9%,0) scale(1.12)}}
  @keyframes seAuroraMist{to{transform:translate3d(28px,-12px,0) scale(1.15)}}
  @keyframes seNoirGlow{to{transform:translate3d(-14px,18px,0);opacity:.7}}
  @keyframes seNoirTwinkle{to{opacity:.16;transform:translateY(5px)}}
  @keyframes seEditorialLine{to{transform:translate3d(-18px,12px,0) rotate(12deg);opacity:.42}}
  @keyframes seStudioGrid{to{background-position:32px 32px}}
  @keyframes seStudioTile{to{transform:rotate(405deg)}}
  @keyframes seBloomBackdrop{to{transform:translate3d(-18px,15px,0) scale(1.12)}}
  @keyframes sePulseOrbit{to{transform:rotate(360deg)}}
  @keyframes sePulseScan{from{transform:translateY(-8vh)}to{transform:translateY(86vh)}}
  @keyframes seCustomBackdrop{to{transform:translate3d(-16px,20px,0) scale(1.1)}}
  @keyframes seThumbDrift{to{transform:translate3d(12%,9%,0) scale(1.18)}}
  @keyframes seLiveBackdrop{to{transform:translate3d(-24px,18px,0) scale(1.1)}}
  @keyframes seLiveOrbit{to{transform:rotate(360deg)}}
  @keyframes seLiveScan{from{transform:translateY(-35%)}to{transform:translateY(155%)}}
  .se-storefront.se-storefront-showcase .se-storefront-hero:before{animation:seLiveBackdrop 18s ease-in-out infinite alternate}
  .se-storefront.se-storefront-showcase .se-storefront-hero:after{position:absolute;z-index:0;right:-45px;bottom:-80px;width:190px;height:190px;border:1px solid color-mix(in srgb,var(--se-store-accent) 22%,transparent);border-radius:50%;box-shadow:0 0 0 16px color-mix(in srgb,var(--se-store-accent) 5%,transparent),0 0 0 34px color-mix(in srgb,var(--se-store-accent) 4%,transparent);content:"";pointer-events:none;animation:seLiveOrbit 34s linear infinite}
  .se-storefront.se-storefront-showcase .se-storefront-hero-copy,.se-storefront.se-storefront-showcase .se-storefront-hero-feature{z-index:1}
  .se-storefront.se-storefront-aurora .se-storefront-hero:before,.se-store-preview-page[data-template="aurora"] .se-store-preview-hero:before{animation:seAuroraBackdrop 17s ease-in-out infinite alternate}
  .se-storefront.se-storefront-noir .se-storefront-hero:before{background:radial-gradient(circle,color-mix(in srgb,var(--se-store-accent) 24%,transparent),transparent 70%);animation:seNoirGlow 8s ease-in-out infinite alternate}
  .se-storefront.se-storefront-editorial .se-storefront-hero:before{width:2px;height:55%;border-radius:0;background:linear-gradient(180deg,transparent,var(--se-store-accent),transparent);filter:none;animation:seEditorialLine 15s ease-in-out infinite alternate}
  .se-storefront.se-storefront-studio .se-storefront-hero:before{inset:0;width:auto;height:auto;border-radius:0;background-image:linear-gradient(color-mix(in srgb,var(--se-store-accent) 11%,transparent) 1px,transparent 1px),linear-gradient(90deg,color-mix(in srgb,var(--se-store-accent) 11%,transparent) 1px,transparent 1px);background-size:30px 30px;filter:none;animation:seStudioGrid 28s linear infinite}
  .se-storefront.se-storefront-bloom .se-storefront-hero:before{background:radial-gradient(circle,color-mix(in srgb,var(--se-store-accent) 22%,transparent),transparent 70%);animation:seBloomBackdrop 13s ease-in-out infinite alternate}
  .se-storefront.se-storefront-pulse .se-storefront-hero:before{background:conic-gradient(from 0deg,transparent 0 55%,color-mix(in srgb,var(--se-store-accent) 34%,transparent) 67%,transparent 80%);animation:sePulseOrbit 26s linear infinite}
  .se-storefront.se-storefront-pulse .se-storefront-hero:after{background:linear-gradient(90deg,transparent,var(--se-store-accent),transparent);filter:drop-shadow(0 0 8px var(--se-store-accent));animation:seLiveScan 12s linear infinite}
  .se-storefront.se-storefront-classic .se-storefront-hero:before{animation:seClassicBackdrop 19s ease-in-out infinite alternate}
  .se-storefront.se-storefront-custom .se-storefront-hero:before{animation:seCustomBackdrop 23s ease-in-out infinite alternate}
  @media(prefers-reduced-motion:reduce){
    .se-store-preview-page::before,.se-store-preview-page::after,.se-store-thumb::before,.se-storefront.se-storefront-showcase .se-storefront-hero::before,.se-storefront.se-storefront-showcase .se-storefront-hero::after{animation:none!important;scroll-behavior:auto!important}
  }
  `;
  document.head.appendChild(templateExperienceStyle);
  function readCustomDesign() {
    const accent = document.getElementById('seStoreCustomAccent')?.value;
    const bg = document.getElementById('seStoreCustomBg')?.value;
    const ink = document.getElementById('seStoreCustomInk')?.value;
    const surface = document.getElementById('seStoreCustomSurface')?.value;
    const layout = document.getElementById('seStoreCustomLayout')?.value;
    const columns = document.getElementById('seStoreCustomColumns')?.value;
    const radius = document.getElementById('seStoreCustomRadius')?.value;
    const scale = document.getElementById('seStoreCustomScale')?.value;
    const width = document.getElementById('seStoreCustomWidth')?.value;
    const hero = document.getElementById('seStoreCustomHero')?.value;
    const font = document.getElementById('seStoreCustomFont')?.value;
    const button = document.getElementById('seStoreCustomButton')?.value;
    const mode = validMode(document.querySelector('#seStoreCustomPanel')?.dataset.customMode || themeFor().customDesign?.mode || 'light');
    return {
      accent: safeHex(accent, paletteFor('custom', mode).accent), background: safeHex(bg, paletteFor('custom', mode).bg),
      text: safeHex(ink, paletteFor('custom', mode).ink), surface: safeHex(surface, paletteFor('custom', mode).surface),
      layout: layout === 'list' ? 'list' : 'grid', columns: clamp(columns, 2, 4), radius: clamp(radius, 8, 32),
      scale: clamp(scale, .86, 1.2), width: clamp(width, 860, 1180),
      hero: ['split', 'center', 'minimal'].includes(hero) ? hero : 'split',
      font: font === 'editorial' ? 'editorial' : 'system',
      button: button === 'outline' ? 'outline' : 'solid', mode
    };
  }
  function getPublicStoreProducts(sid) {
    let all = [];
    try { all = Array.isArray(window.SE_PUBLIC_CATALOG) && window.SE_PUBLIC_CATALOG_READY ? window.SE_PUBLIC_CATALOG : (typeof window.studioVisibleProducts === 'function' ? window.studioVisibleProducts() : (appState().products || [])); } catch (_) { all = appState().products || []; }
    return (all || []).filter((p) => String(p?.sellerId) === String(sid) && !p?.deleted && p?.status !== 'DELETED');
  }
  function previewVars(id, custom = null, mode = 'light') {
    const base = templateById(id), palette = paletteFor(id, mode), design = custom || (id === 'custom' ? themeFor().customDesign || {} : {});
    const vars = { accent: palette.accent, bg: palette.bg, ink: palette.ink, surface: palette.surface, radius: 18, scale: 1, columns: 3, width: 1050 };
    if (id === 'custom') {
      vars.accent = safeHex(design.accent, palette.accent); vars.bg = safeHex(design.background, palette.bg); vars.ink = safeHex(design.text, palette.ink);
      vars.surface = safeHex(design.surface, palette.surface);
      vars.radius = clamp(design.radius ?? 18, 8, 32); vars.scale = clamp(design.scale ?? 1, .86, 1.2);
      vars.columns = clamp(design.columns ?? 3, 2, 4); vars.width = clamp(design.width ?? 1080, 860, 1180);
    }
    return vars;
  }
  function previewStyle(id, design = null, mode = 'light') {
    const v = previewVars(id, design, mode);
    return `--sp-accent:${v.accent};--sp-bg:${v.bg};--sp-ink:${v.ink};--sp-surface:${v.surface};--sp-radius:${v.radius}px;--sp-scale:${v.scale};--sp-columns:${v.columns};--sp-width:${v.width}px`;
  }
  function safeImageUrl(value) {
    const raw = String(value || '').trim();
    return /^https:\/\//i.test(raw) || /^data:image\/(?:png|jpe?g|webp|gif);base64,/i.test(raw) ? raw : '';
  }
  function previewSellerScore(sid, store) {
    try { if (typeof window.getSellerScore === 'function') return Math.round(Number(window.getSellerScore(sid)) || 0); } catch (_) {}
    const score = store.score ?? store.sellerScore;
    return score === undefined || score === null || score === '' ? '—' : Math.round(Number(score) || 0);
  }
  function previewSellerSales(products, store) {
    try {
      if (typeof window.seSalesTotalDisplay === 'function') {
        const markup = window.seSalesTotalDisplay(products);
        const parsed = document.createElement('template');
        parsed.innerHTML = String(markup || '');
        const label = String(parsed.content.textContent || '').trim();
        if (label) return label;
      }
    } catch (_) {}
    const sales = store.sales ?? store.totalSales ?? store.salesCount;
    return sales === undefined || sales === null || sales === '' ? '—' : String(sales);
  }
  function previewProductRating(productId) {
    const rows = appState().reviews?.[String(productId)];
    const ratings = (Array.isArray(rows) ? rows : [])
      .filter((review) => !['DELETED', 'REMOVED', 'REJECTED'].includes(String(review?.status || '').toUpperCase()))
      .map((review) => Number(review?.rating ?? review?.stars))
      .filter((rating) => Number.isFinite(rating) && rating >= 1 && rating <= 5);
    const average = ratings.length
      ? (ratings.reduce((sum, value) => sum + value, 0) / ratings.length).toFixed(1)
      : '—';
    return { average, count: ratings.length };
  }
  function previewSellerRating(products) {
    const ratings = (products || []).flatMap((product) => {
      const rows = appState().reviews?.[String(product?.id)];
      return (Array.isArray(rows) ? rows : [])
        .filter((review) => !['DELETED', 'REMOVED', 'REJECTED'].includes(String(review?.status || '').toUpperCase()))
        .map((review) => Number(review?.rating ?? review?.stars))
        .filter((rating) => Number.isFinite(rating) && rating >= 1 && rating <= 5);
    });
    const average = ratings.length
      ? (ratings.reduce((sum, value) => sum + value, 0) / ratings.length).toFixed(1)
      : '—';
    return {
      average,
      count: ratings.length,
      countLabel: ratings.length ? `${ratings.length} ${ratings.length === 1 ? 'review' : 'reviews'}` : 'No reviews yet',
      accessible: ratings.length ? `${average} out of 5 from ${ratings.length} buyer reviews` : 'No buyer ratings yet',
    };
  }
  function createStorePreview(id, design = null, mode = 'light', includeSecondaryPage = true) {
    const sid = sellerId(), store = currentSeller() || appState().sellers?.[sid] || {};
    const allProducts = getPublicStoreProducts(sid);
    const products = allProducts.slice(0, 6);
    const headline = store.name || storeName();
    const tagline = themeFor(sid).tagline || store.bio || 'A handpicked collection from this creator.';
    const featured = products[0];
    const productCards = products.map((p) => {
      const image = safeImageUrl(p.image || p.cover || p.thumbnail || p.imageUrl);
      const category = String(p.category || p.type || 'DIGITAL DOWNLOAD').slice(0, 36);
      const productRating = previewProductRating(p.id);
      const price = esc(typeof window.money === 'function' ? window.money(p.price) : `₹${Number(p.price || 0).toLocaleString('en-IN')}`);
      return `<article class="se-store-preview-product"><div class="se-store-preview-product-art">${image ? `<img src="${esc(image)}" alt="${esc(p.title || p.name || 'Product artwork')}" loading="lazy">` : `<span>${esc(category)}</span>`}<span class="se-store-preview-art-chip">${esc(category)}</span></div><div class="se-store-preview-product-info"><span class="se-store-preview-product-kicker">${esc(category)}</span><b>${esc(p.title || p.name || 'Digital product')}</b>${productRating.count ? `<span class="se-store-preview-review" aria-label="${productRating.average} out of 5 from ${productRating.count} reviews"><span aria-hidden="true">★</span> ${productRating.average}<small>· ${productRating.count}</small></span>` : ''}<div class="se-store-preview-product-buy"><strong>${price}</strong><button type="button" aria-label="Preview product action">View item&nbsp;↗</button></div></div></article>`;
    }).join('') || '<article class="se-store-preview-product"><div class="se-store-preview-product-art"><span>Your first product artwork appears here</span></div><div class="se-store-preview-product-info"><span class="se-store-preview-product-kicker">YOUR NEXT DROP</span><b>Your first published product</b><div class="se-store-preview-product-buy"><strong>—</strong><button type="button">View item&nbsp;↗</button></div></div></article>';
    const initials = String(headline).trim().split(/\s+/).slice(0, 2).map((x) => x[0] || '').join('').toUpperCase() || 'SE';
    const logo = safeImageUrl(store.logo);
    const featuredImage = safeImageUrl(featured?.image || featured?.cover || featured?.thumbnail || featured?.imageUrl);
    const previewDesign = design || (id === 'custom' ? themeFor().customDesign || {} : {});
    const previewHero = ['split', 'center', 'minimal'].includes(previewDesign.hero) ? previewDesign.hero : 'split';
    const previewFont = previewDesign.font === 'editorial' ? 'editorial' : 'system';
    const previewButton = previewDesign.button === 'outline' ? 'outline' : 'solid';
    const previewLayout = previewDesign.layout === 'list' ? 'list' : 'grid';
    const score = previewSellerScore(sid, store), sales = previewSellerSales(products, store);
    const rating = previewSellerRating(allProducts);
    const secondaryPage = includeSecondaryPage ? themeFor(sid).secondaryPage : null;
    const secondaryTemplate = TEMPLATES.find((item) => item.id === secondaryPage?.template);
    const featuredPrice = featured ? esc(typeof window.money === 'function' ? window.money(featured.price) : `₹${Number(featured.price || 0).toLocaleString('en-IN')}`) : 'Explore';
    return `<div class="se-store-preview-page" data-template="${esc(id)}" data-mode="${esc(validMode(mode))}" data-hero="${previewHero}" data-font="${previewFont}" data-button="${previewButton}" data-layout="${previewLayout}" style="${previewStyle(id, previewDesign, mode)}">
      <header class="se-store-preview-nav">
        <div class="se-store-preview-brand">${logo ? `<img class="se-store-preview-logo-img" src="${esc(logo)}" alt="">` : `<span class="se-store-preview-logo">${esc(initials)}</span>`}<span class="se-store-preview-brand-copy"><small>${store.username ? `@${esc(store.username)}` : 'CREATOR STUDIO'}</small><b>${esc(headline)}</b></span></div>
        <div class="se-store-preview-nav-actions"><button type="button" class="se-store-preview-follow">＋&nbsp; Follow</button><button type="button" class="se-store-preview-share" aria-label="Share store">↗&nbsp; Share</button>${secondaryTemplate ? `<button type="button" class="se-store-preview-page-link">↗&nbsp; ${esc(secondaryPage.label || `${secondaryTemplate.name} page`)}</button>` : ''}</div>
      </header>
      <section class="se-store-preview-hero">
        <div class="se-store-preview-hero-copy"><div class="se-store-preview-kicker"><span></span> INDEPENDENT CREATOR&nbsp; / &nbsp;DIGITAL GOODS</div><h1>${esc(headline)}</h1><p>${esc(tagline)}</p><div class="se-store-preview-hero-actions"><button type="button" class="se-store-preview-shop">Explore collection&nbsp; <span aria-hidden="true">↗</span></button><span class="se-store-preview-delivery">Instant digital delivery</span></div></div>
        <aside class="se-store-preview-feature"><div class="se-store-preview-feature-top"><span>THE FEATURED DROP</span><span class="se-store-preview-feature-mark" aria-hidden="true">✳</span></div><div class="se-store-preview-feature-media">${featuredImage ? `<img class="se-store-preview-feature-img" src="${esc(featuredImage)}" alt="${esc(featured?.title || 'Featured product artwork')}" loading="lazy">` : `<div class="se-store-preview-feature-art">${esc(featured?.category || 'FEATURED COLLECTION')}</div>`}<span class="se-store-preview-feature-label">CREATOR PICK</span></div><div class="se-store-preview-feature-details"><div><small>FEATURED PRODUCT</small><b>${esc(featured?.title || 'Your featured product')}</b></div><strong>${featuredPrice}</strong></div></aside>
      </section>
      <section class="se-store-preview-proof" aria-label="Creator storefront statistics"><div class="se-store-preview-score"><div><small>CREATOR SCORE</small><span>Trusted channel</span></div><strong>${esc(score)}<small>/100</small></strong><div class="se-store-preview-score-track"><i style="width:${typeof score === 'number' ? Math.max(0, Math.min(100, score)) : 0}%"></i></div></div><div class="se-store-preview-stat se-store-preview-rating" aria-label="${esc(rating.accessible)}"><strong>${rating.count ? `<span aria-hidden="true">★</span> ${esc(rating.average)}` : esc(rating.average)}</strong><span>Buyer rating · ${esc(rating.countLabel)}</span><i aria-hidden="true">★</i></div><div class="se-store-preview-stat"><strong>${allProducts.length || 0}</strong><span>Products</span><i aria-hidden="true">↗</i></div><div class="se-store-preview-stat"><strong>${esc(Number(store.followers || 0).toLocaleString('en-IN'))}</strong><span>Followers</span><i aria-hidden="true">＋</i></div><div class="se-store-preview-stat"><strong>${esc(sales)}</strong><span>Sales</span><i aria-hidden="true">✳</i></div></section>
      <section class="se-store-preview-products"><div class="se-store-preview-products-head"><div><span class="se-store-preview-kicker">MADE TO BE DISCOVERED</span><h2>Explore the collection</h2></div><span class="se-store-preview-product-count">${products.length || 0} curated items</span></div><div class="se-store-preview-product-grid">${productCards}</div></section>
      <footer class="se-store-preview-footer"><span>${esc(templateById(id).name)} storefront concept</span><span>Thoughtfully made · ready to explore</span></footer>
    </div>`;
  }

  function selectionText(id, mode) {
    const theme = themeFor(), price = Math.max(0, Number(priceTable()[id] ?? templateById(id).price) || 0);
    const unlocked = price === 0 || theme.pageTemplate === id || (theme.ownedPages || []).includes(id);
    if (!unlocked) return { label: 'Purchase unavailable', disabled: true };
    if (theme.pageTemplate === id && liveMode() === validMode(mode)) return { label: 'Currently live', disabled: false };
    return { label: id === 'custom' ? 'Use custom page' : 'Use this design', disabled: false };
  }

  function createChannelButtonPreview(id) {
    const sid = sellerId(), store = appState().sellers?.[sid] || currentSeller() || {};
    const theme = themeFor(sid);
    const activeTemplate = TEMPLATES.some((item) => item.id === theme.pageTemplate) ? theme.pageTemplate : null;
    const page = templateById(id);
    if (activeTemplate) {
      const activeMode = validMode(theme.pageMode || defaultMode());
      const design = activeTemplate === 'custom' ? theme.customDesign || {} : null;
      const currentPage = createStorePreview(activeTemplate, design, activeMode, false);
      return currentPage.replace(
        /(<div class="se-store-preview-nav-actions">[\s\S]*?)(<\/div>)/,
        `$1<button type="button" class="se-store-preview-page-link">↗&nbsp; ${esc(page.name)} page</button>$2`
      );
    }
    const products = getPublicStoreProducts(sid);
    const featured = products[0] || null;
    const logo = safeImageUrl(store.logo);
    const image = safeImageUrl(featured?.image || featured?.cover || featured?.thumbnail || featured?.imageUrl);
    const name = store.name || storeName();
    const initials = String(name).trim().split(/\s+/).slice(0, 2).map((part) => part[0] || '').join('').toUpperCase() || 'SE';
    const score = previewSellerScore(sid, store);
    const sales = previewSellerSales(products, store);
    const price = featured
      ? esc(typeof window.money === 'function' ? window.money(featured.price) : `₹${Number(featured.price || 0).toLocaleString('en-IN')}`)
      : '—';
    return `<div class="se-store-choice-channel-preview" data-mode="${document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'}">
      <header class="se-choice-channel-head">
        <div class="se-choice-channel-identity">${logo ? `<img src="${esc(logo)}" alt="">` : `<span>${esc(initials)}</span>`}<div><small>CREATOR CHANNEL</small><b>${esc(name)}</b><em>${esc(store.username ? `@${store.username}` : 'Independent creator')}</em></div></div>
        <div class="se-choice-channel-actions"><button type="button">Follow</button><button type="button">↗ Share</button><button type="button" class="se-choice-channel-page-link">↗ ${esc(page.name)} page</button></div>
      </header>
      <div class="se-choice-channel-stats"><div><small>SELLER SCORE</small><b>${esc(score)}<i>/100</i></b></div><div><b>${products.length}</b><small>Products</small></div><div><b>${esc(Number(store.followers || 0).toLocaleString('en-IN'))}</b><small>Followers</small></div><div><b>${esc(sales)}</b><small>Sales</small></div></div>
      <section class="se-choice-channel-products"><div><small>YOUR CHANNEL STAYS THE SAME</small><h3>Store Products</h3></div><article>${image ? `<img src="${esc(image)}" alt="${esc(featured?.title || 'Featured product')}" loading="lazy">` : '<div class="se-choice-channel-art">Featured product</div>'}<div><small>FEATURED PRODUCT</small><b>${esc(featured?.title || 'Your published products')}</b><strong>${price}</strong></div></article></section>
    </div>`;
  }

  function openPreview(id, design = null, initialMode = 'light') {
    let previewMode = validMode(initialMode);
    const sourceDesign = design || (id === 'custom' ? themeFor().customDesign || {} : null);
    const designForMode = (mode) => {
      if (id !== 'custom' || !sourceDesign) return sourceDesign;
      const selectedMode = validMode(sourceDesign.mode || initialMode);
      if (validMode(mode) === selectedMode) return sourceDesign;
      const palette = paletteFor('custom', mode);
      return { ...sourceDesign, accent: palette.accent, background: palette.bg, text: palette.ink, surface: palette.surface, mode: validMode(mode) };
    };
    document.querySelector('.se-store-preview-overlay')?.remove();
    const overlay = document.createElement('div'); overlay.className = 'se-store-preview-overlay'; overlay.setAttribute('role', 'presentation');
    const selection = selectionText(id, previewMode);
    overlay.innerHTML = `<section class="se-store-preview-dialog" role="dialog" aria-modal="true" aria-label="Storefront preview"><header class="se-store-preview-toolbar"><div><strong>Preview · ${esc(templateById(id).name)}</strong><small>Only you can see this preview. Your public store is unchanged until you select this page.</small></div><div class="se-store-preview-tools"><div class="se-store-mode-switch se-store-preview-mode-switch" role="group" aria-label="Preview colour mode">${MODES.map((m) => `<button type="button" data-preview-mode="${m.id}" aria-pressed="${String(previewMode === m.id)}">${m.label}</button>`).join('')}</div><button type="button" data-preview-device="desktop" aria-pressed="true">Desktop</button><button type="button" data-preview-device="mobile" aria-pressed="false">Mobile</button><button type="button" class="se-preview-close" aria-label="Close preview">×</button></div></header><div class="se-store-preview-stage"><div class="se-store-preview-frame">${createStorePreview(id, designForMode(previewMode), previewMode)}</div></div><footer class="se-store-preview-toolbar" style="justify-content:flex-end"><button type="button" class="se-store-button" data-preview-close>Close preview</button><button type="button" class="se-store-button primary" data-preview-select="${esc(id)}" ${selection.disabled ? 'disabled' : ''}>${selection.label}</button></footer></section>`;
    document.body.appendChild(overlay);
    let closeOnEscape;
    const close = () => { overlay.remove(); document.removeEventListener('keydown', closeOnEscape); };
    overlay.addEventListener('click', (event) => {
      if (event.target === overlay || event.target.closest('[data-preview-close],.se-preview-close')) { close(); return; }
      const device = event.target.closest('[data-preview-device]');
      if (device) {
        const mobile = device.dataset.previewDevice === 'mobile';
        overlay.querySelector('.se-store-preview-frame')?.classList.toggle('is-mobile', mobile);
        overlay.querySelectorAll('[data-preview-device]').forEach((b) => b.setAttribute('aria-pressed', String(b === device)));
        return;
      }
      const modeButton = event.target.closest('[data-preview-mode]');
      if (modeButton) {
        previewMode = validMode(modeButton.dataset.previewMode);
        overlay.querySelectorAll('[data-preview-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b === modeButton)));
        const frame = overlay.querySelector('.se-store-preview-frame'), wasMobile = frame?.classList.contains('is-mobile');
        if (frame) { frame.innerHTML = createStorePreview(id, designForMode(previewMode), previewMode); frame.classList.toggle('is-mobile', wasMobile); }
        const action = overlay.querySelector('[data-preview-select]'), next = selectionText(id, previewMode);
        if (action) { action.textContent = next.label; action.disabled = next.disabled; }
        return;
      }
      const select = event.target.closest('[data-preview-select]');
      if (select) {
        const selectedId = select.dataset.previewSelect;
        const selectedDesign = designForMode(previewMode);
        close();
        openPageChoice(selectedId, previewMode, selectedDesign);
      }
    });
    closeOnEscape = (event) => { if (event.key === 'Escape' && overlay.isConnected) close(); };
    document.addEventListener('keydown', closeOnEscape);
  }
  function openPageChoice(id, mode = defaultMode(id), design = null) {
    const page = templateById(id), selectedMode = validMode(mode);
    const selectedDesign = design || (id === 'custom' ? themeFor().customDesign || {} : null);
    document.querySelector('.se-store-choice-overlay')?.remove();
    const overlay = document.createElement('div');
    overlay.className = 'se-store-choice-overlay';
    overlay.innerHTML = `<section class="se-store-choice-dialog" role="dialog" aria-modal="true" aria-labelledby="seStoreChoiceTitle">
      <header class="se-store-choice-head">
        <div><span class="se-store-overline">PUBLISH YOUR DESIGN</span><h2 id="seStoreChoiceTitle">Where should ${esc(page.name)} appear?</h2><p>Preview this page, then choose how it joins your creator channel.</p></div>
        <button type="button" class="se-store-choice-close" data-choice-close aria-label="Close">×</button>
      </header>
      <div class="se-store-choice-preview">
        <div class="se-store-choice-preview-label"><span>LIVE RESULT PREVIEW</span><b data-choice-preview-label>${esc(page.name)} · ${esc(selectedMode)} · Main page</b></div>
        <div class="se-store-choice-frame">${createStorePreview(id, selectedDesign, selectedMode)}</div>
      </div>
      <div class="se-store-choice-options">
        <button type="button" class="se-store-choice-option" data-choice="main" aria-pressed="true">
          <span class="se-store-choice-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"></rect><path d="M8 9h8M8 13h8M8 17h4"></path></svg></span>
          <span><b>Set as the main channel page</b><small>Replace the current storefront design. Your creator score, follow/share actions and products stay on the page.</small></span>
          <span class="se-store-choice-mini se-store-choice-mini-main" aria-hidden="true"><i></i><i></i><i></i></span>
        </button>
        <button type="button" class="se-store-choice-option" data-choice="button" aria-pressed="false">
          <span class="se-store-choice-icon" aria-hidden="true">＋</span>
          <span><b>Add a page button to my channel</b><small>Keep the current main page and add a button that opens this design. Visitors still see the same score, follow/share actions and products.</small></span>
          <span class="se-store-choice-mini se-store-choice-mini-button" aria-hidden="true"><i></i><i></i><i></i></span>
        </button>
      </div>
      <p class="se-store-choice-footnote">Your complete channel keeps its existing seller details and actions on desktop and mobile.</p>
    </section>`;
    document.body.appendChild(overlay);
    const choiceOptions = overlay.querySelector('.se-store-choice-options');
    const previewFrame = overlay.querySelector('.se-store-choice-frame');
    const previewLabel = overlay.querySelector('[data-choice-preview-label]');
    const renderChoicePreview = (choice) => {
      const isButton = choice === 'button';
      previewFrame.innerHTML = isButton
        ? createChannelButtonPreview(id)
        : createStorePreview(id, selectedDesign, selectedMode);
      previewFrame.dataset.choiceOutcome = isButton ? 'button' : 'main';
      previewLabel.textContent = isButton
        ? `Current channel · ${page.name} button`
        : `${page.name} · ${selectedMode} · Main page`;
      choiceOptions.querySelectorAll('[data-choice]').forEach((option) => {
        option.setAttribute('aria-pressed', String(option.dataset.choice === choice));
      });
    };
    choiceOptions.addEventListener('pointerover', (event) => {
      const option = event.target.closest('[data-choice]');
      if (option && choiceOptions.contains(option)) renderChoicePreview(option.dataset.choice);
    });
    choiceOptions.addEventListener('pointerleave', () => {
      if (!choiceOptions.contains(document.activeElement)) renderChoicePreview('main');
    });
    choiceOptions.addEventListener('focusin', (event) => {
      const option = event.target.closest('[data-choice]');
      if (option && choiceOptions.contains(option)) renderChoicePreview(option.dataset.choice);
    });
    choiceOptions.addEventListener('focusout', () => {
      requestAnimationFrame(() => {
        if (!choiceOptions.contains(document.activeElement)) renderChoicePreview('main');
      });
    });
    let closeOnEscape;
    const close = () => { overlay.remove(); document.removeEventListener('keydown', closeOnEscape); };
    overlay.addEventListener('click', (event) => {
      if (event.target === overlay || event.target.closest('[data-choice-close]')) { close(); return; }
      const choice = event.target.closest('[data-choice]');
      if (!choice) return;
      close();
      if (choice.dataset.choice === 'main') selectTemplate(id, selectedMode, selectedDesign);
      else addSecondaryPage(id, selectedMode, selectedDesign);
    });
    closeOnEscape = (event) => { if (event.key === 'Escape' && overlay.isConnected) close(); };
    document.addEventListener('keydown', closeOnEscape);
  }
  function addSecondaryPage(id, mode, design = null) {
    if (!TEMPLATES.some((x) => x.id === id)) return;
    const sid = sellerId();
    if (!sid) { window.toast?.('Seller account is not ready yet. Please try again.'); return; }
    const existing = themeFor(sid);
    const price = Math.max(0, Number(priceTable()[id] ?? templateById(id).price) || 0);
    const owned = Array.isArray(existing.ownedPages) && existing.ownedPages.includes(id);
    if (price > 0 && existing.pageTemplate !== id && !owned) {
      window.toast?.(`This page is priced at ₹${price}. Secure page checkout is not enabled yet; the page cannot be added until purchase support is completed.`);
      return;
    }
    mode = validMode(mode);
    const customDesign = id === 'custom' ? (design || readCustomDesign()) : null;
    const themes = appState().storeThemes || (appState().storeThemes = {});
    themes[sid] = {
      ...existing,
      secondaryPage: {
        template: id,
        mode,
        ...(id === 'custom' ? { customDesign: { ...customDesign, mode } } : {}),
        label: `${templateById(id).name} page`
      }
    };
    try { window.save?.(); } catch (error) { console.error('Could not save secondary storefront page', error); }
    window.toast?.(`${templateById(id).name} page button added to your channel.`);
    window.render?.();
  }
  function selectTemplate(id, mode = 'light', selectedDesign = null) {
    if (!TEMPLATES.some((x) => x.id === id)) return;
    const sid = sellerId(); if (!sid) { window.toast?.('Seller account is not ready yet. Please try again.'); return; }
    const existing = themeFor(sid), price = Math.max(0, Number(priceTable()[id] ?? templateById(id).price) || 0);
    const owned = Array.isArray(existing.ownedPages) && existing.ownedPages.includes(id);
    if (price > 0 && existing.pageTemplate !== id && !owned) { window.toast?.(`This page is priced at ₹${price}. Secure page checkout is not enabled yet; the page cannot be activated until purchase support is completed.`); return; }
    const themes = appState().storeThemes || (appState().storeThemes = {});
    mode = validMode(mode);
    let customDesign = selectedDesign || existing.customDesign || {};
    if (id === 'custom') {
      const preset = paletteFor('custom', mode);
      const sameCustomMode = !!selectedDesign || (existing.pageTemplate === 'custom' && liveMode() === mode && Object.keys(customDesign).length);
      customDesign = {
        ...customDesign,
        ...(sameCustomMode ? {} : { accent: preset.accent, background: preset.bg, text: preset.ink, surface: preset.surface }),
        mode,
        layout: customDesign.layout || existing.layout || 'grid',
        radius: customDesign.radius || 18,
        scale: customDesign.scale || 1,
        columns: customDesign.columns || 3,
        width: customDesign.width || 1080,
        hero: customDesign.hero || 'split',
        font: customDesign.font || 'system',
        button: customDesign.button || 'solid'
      };
    }
    themes[sid] = { ...existing, pageTemplate: id, pageMode: mode, ...(id === 'custom' ? { customDesign } : {}) };
    if (id === 'custom') themes[sid].layout = themes[sid].customDesign.layout || themes[sid].layout || 'grid';
    try { window.save?.(); } catch (error) { console.error('Could not save storefront selection', error); }
    window.toast?.(`${templateById(id).name} · ${MODES.find((m) => m.id === mode)?.label || 'Light'} mode is now your live storefront.`);
    window.render?.();
  }
  function currentTemplate() { return TEMPLATES.some((x) => x.id === themeFor().pageTemplate) ? themeFor().pageTemplate : 'aurora'; }
  function defaultMode() { return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'; }
  function modeButtons(templateId, selectedMode, attrName = 'data-template-mode') {
    return `<div class="se-store-mode-switch" role="group" aria-label="${esc(templateById(templateId).name)} colour modes">${MODES.map((m) => `<button type="button" ${attrName}="${templateId}" data-mode-choice="${m.id}" aria-pressed="${String(selectedMode === m.id)}">${m.label}</button>`).join('')}</div>`;
  }
  function thumbProductMarkup(products) {
    return products.length ? products.map((p) => {
      const image = safeImageUrl(p.image || p.cover || p.thumbnail || p.imageUrl);
      return `<i>${image ? `<img src="${esc(image)}" alt="" loading="lazy">` : `<span>${esc(String(p.category || p.type || 'Digital product').slice(0, 15))}</span>`}</i>`;
    }).join('') : '<i><span>Products</span></i><i><span>Downloads</span></i><i><span>Creator picks</span></i>';
  }
  function buildTemplateCard(t, active, prices) {
    const price = Math.max(0, Number(prices[t.id] ?? t.price) || 0);
    const locked = price > 0 && currentTemplate() !== t.id && !(themeFor().ownedPages || []).includes(t.id);
    const custom = t.id === 'custom', selectedMode = active ? liveMode() : defaultMode(t.id);
    const palette = paletteFor(t.id, selectedMode), products = getPublicStoreProducts(sellerId()).slice(0, 3);
    const logo = safeImageUrl(currentSeller()?.logo);
    return `<article class="se-store-template-card ${active ? 'is-active' : ''}" data-template-card="${t.id}" data-selected-mode="${selectedMode}"><div class="se-store-thumb" data-template="${t.id}" data-mode="${selectedMode}" style="--thumb-surface:${palette.bg};--thumb-accent:${palette.accent};--thumb-ink:${palette.ink}" aria-hidden="true"><div class="se-thumb-top">${logo ? `<img class="se-thumb-logo-img" src="${esc(logo)}" alt="">` : '<span class="se-thumb-logo">SE</span>'}<span>${esc(storeName())}’s Store</span></div><div class="se-thumb-hero"><div><b>${custom ? 'Your own storefront' : esc(t.name + ' collection')}</b><span>${custom ? 'Built around your brand' : esc(String(currentSeller()?.name || 'Creator store'))}</span></div><span class="se-thumb-chip">${custom ? 'DESIGN' : 'SHOP'}</span></div><div class="se-thumb-products">${thumbProductMarkup(products)}</div></div><div class="se-store-card-body"><div class="se-store-card-title"><h3>${esc(t.name)}</h3><span class="se-store-badge">${esc(t.tag)}</span></div><p>${esc(t.note)}</p><div class="se-store-mode-block"><span class="se-store-mode-caption">Choose a look</span>${modeButtons(t.id, selectedMode)}</div><div class="se-store-card-title" style="align-items:center;margin:0 0 10px"><span class="se-store-price">${price === 0 ? 'FREE' : `₹${price.toLocaleString('en-IN')}`}${active ? ' · LIVE' : ''}</span>${locked ? '<span class="se-store-badge" style="background:#fff0df;color:#995611">LOCKED</span>' : ''}</div><div class="se-store-card-actions"><button type="button" class="se-store-button" data-preview-template="${t.id}">Preview</button><button type="button" class="se-store-button primary" data-select-template="${t.id}" ${locked ? 'disabled' : ''}>${custom ? active ? 'Edit custom page' : 'Customize' : active ? 'Live page' : locked ? 'Not available' : 'Use page'}</button></div>${locked ? '<p class="se-store-lock-note">Secure checkout is not enabled yet.</p>' : ''}</div></article>`;
  }
  function customPanelMarkup() {
    const d = themeFor().customDesign || {}, active = currentTemplate() === 'custom';
    const mode = validMode(d.mode || defaultMode('custom')), preset = paletteFor('custom', mode);
    const accent = safeHex(d.accent, preset.accent), bg = safeHex(d.background, preset.bg), ink = safeHex(d.text, preset.ink), surface = safeHex(d.surface, preset.surface);
    const layout = d.layout === 'list' ? 'list' : 'grid', columns = clamp(d.columns ?? 3, 2, 4), radius = clamp(d.radius ?? 18, 8, 32), scale = clamp(d.scale ?? 1, .86, 1.2), width = clamp(d.width ?? 1080, 860, 1180);
    const hero = ['split', 'center', 'minimal'].includes(d.hero) ? d.hero : 'split', font = d.font === 'editorial' ? 'editorial' : 'system', button = d.button === 'outline' ? 'outline' : 'solid';
    return `<section class="se-store-custom-panel" id="seStoreCustomPanel" data-custom-mode="${mode}"><div class="se-store-custom-head"><div><span class="se-store-overline">YOUR BRAND KIT</span><h2>Build your own storefront</h2><p>Set your colours, page structure and product presentation. Preview before saving.</p></div>${active ? '<span class="se-store-badge">CUSTOM PAGE LIVE</span>' : '<span class="se-store-badge">SAVED PER SELLER</span>'}</div><div class="se-store-custom-mode-row"><strong>Starting mood</strong>${modeButtons('custom', mode, 'data-custom-mode-choice')}</div><div class="se-store-custom-grid"><label class="se-store-control"><span>Brand accent</span><input id="seStoreCustomAccent" type="color" value="${accent}" aria-label="Custom page accent colour"></label><label class="se-store-control"><span>Page background</span><input id="seStoreCustomBg" type="color" value="${bg}" aria-label="Custom page background colour"></label><label class="se-store-control"><span>Product card surface</span><input id="seStoreCustomSurface" type="color" value="${surface}" aria-label="Product card background colour"></label><label class="se-store-control"><span>Main text</span><input id="seStoreCustomInk" type="color" value="${ink}" aria-label="Custom page text colour"></label><label class="se-store-control"><span>Product layout</span><select id="seStoreCustomLayout"><option value="grid" ${layout === 'grid' ? 'selected' : ''}>Responsive grid</option><option value="list" ${layout === 'list' ? 'selected' : ''}>Compact list</option></select></label><label class="se-store-control"><span>Desktop grid columns</span><select id="seStoreCustomColumns"><option value="2" ${columns === 2 ? 'selected' : ''}>2 products across</option><option value="3" ${columns === 3 ? 'selected' : ''}>3 products across</option><option value="4" ${columns === 4 ? 'selected' : ''}>4 products across</option></select></label><label class="se-store-control"><span>Store intro layout</span><select id="seStoreCustomHero"><option value="split" ${hero === 'split' ? 'selected' : ''}>Split hero</option><option value="center" ${hero === 'center' ? 'selected' : ''}>Centered identity</option><option value="minimal" ${hero === 'minimal' ? 'selected' : ''}>Minimal editorial</option></select></label><label class="se-store-control"><span>Typography</span><select id="seStoreCustomFont"><option value="system" ${font === 'system' ? 'selected' : ''}>Modern sans</option><option value="editorial" ${font === 'editorial' ? 'selected' : ''}>Editorial serif</option></select></label><label class="se-store-control"><span>Button finish</span><select id="seStoreCustomButton"><option value="solid" ${button === 'solid' ? 'selected' : ''}>Solid brand button</option><option value="outline" ${button === 'outline' ? 'selected' : ''}>Outline button</option></select></label><label class="se-store-control"><span>Card corners</span><span class="se-store-range-label"><small>Square</small><output id="seStoreRadiusOutput">${radius}px</output><small>Rounded</small></span><input id="seStoreCustomRadius" type="range" min="8" max="32" value="${radius}" aria-label="Product card corner radius"></label><label class="se-store-control"><span>Heading scale</span><span class="se-store-range-label"><small>Compact</small><output id="seStoreScaleOutput">${Math.round(scale * 100)}%</output><small>Large</small></span><input id="seStoreCustomScale" type="range" min="0.86" max="1.2" step="0.02" value="${scale}" aria-label="Store heading size"></label><label class="se-store-control"><span>Page width</span><span class="se-store-range-label"><small>Focused</small><output id="seStoreWidthOutput">${width}px</output><small>Wide</small></span><input id="seStoreCustomWidth" type="range" min="860" max="1180" step="20" value="${width}" aria-label="Store page maximum width"></label></div><div class="se-store-custom-foot"><button type="button" class="se-store-button" data-preview-template="custom">Preview custom page</button><button type="button" class="se-store-button primary" data-save-custom>Save custom page</button></div><p class="se-store-footnote">The storefront adjusts its product layout for phones automatically. Your product, price, checkout and delivery settings are not changed.</p></section>`;
  }
  function designerMarkup() {
    const active = currentTemplate(), live = templateById(active), prices = priceTable();
    const extraPage = themeFor().secondaryPage, extraTemplate = TEMPLATES.find((x) => x.id === extraPage?.template);
    const switchButtons = [TEMPLATES[0], ...(active !== 'classic' ? [live] : [])].filter((x, i, a) => a.findIndex((y) => y.id === x.id) === i);
    return `<section class="se-store-designer" data-se-store-designer><div class="se-store-design-heading"><div><span class="se-store-overline">YOUR BRAND · YOUR STORE</span><h1>Make your storefront yours</h1><p>Choose a distinct look, compare real products and buyer ratings, then check desktop and mobile before publishing.</p></div><div class="se-store-design-actions"><button type="button" class="se-store-button" data-go-store-settings>← Store settings</button><button type="button" class="se-store-button primary" data-preview-active>Preview live page</button></div></div><div class="se-store-livebar"><div class="se-store-livebar-copy"><small>Your live storefront</small><strong>${esc(live.name)}${active === 'classic' ? ' · Default' : ''} <span class="se-store-live-mode">${esc(MODES.find((m) => m.id === liveMode())?.label || 'Light')} mode</span></strong><div class="se-store-switcher" aria-label="Live storefront page choices">${switchButtons.map((t) => `<button type="button" data-select-template="${t.id}" data-select-live-page aria-pressed="${String(active === t.id)}">${esc(t.name)}${t.id === 'classic' ? ' · Default' : ' · Live'}</button>`).join('')}</div></div><div class="se-store-livebar-actions"><div class="se-store-live-modes"><span class="se-store-mode-caption">Live mode</span>${modeButtons(active, liveMode(), 'data-live-mode')}</div><button type="button" class="se-store-button" data-preview-active>Preview</button><span class="se-store-badge">${Number(prices[active] ?? live.price) === 0 ? 'FREE' : `₹${Number(prices[active]).toLocaleString('en-IN')}`}</span></div></div>${extraTemplate ? `<section class="se-store-extra-page" aria-label="Extra channel page"><div><span class="se-store-overline">EXTRA CHANNEL PAGE</span><strong>${esc(extraPage.label || `${extraTemplate.name} page`)}</strong><small>This button appears alongside Share and Follow on your public channel.</small></div><div><button type="button" class="se-store-button" data-preview-secondary>Preview page</button><button type="button" class="se-store-button" data-remove-secondary>Remove page button</button></div></section>` : ''}<div class="se-store-gallery-head"><div><h2>Seven designs. Three moods each.</h2><p>Classic stays as your default. Every page can be Light, Dark or Vivid; choose one to make it live.</p></div><span class="se-store-badge">7 TEMPLATES + CUSTOM</span></div><div class="se-store-template-grid">${TEMPLATES.map((t) => buildTemplateCard(t, t.id === active, prices)).join('')}</div>${customPanelMarkup()}<p class="se-store-footnote">All page designs are free right now. Admin prices can be updated, but secure purchase checkout must be completed before paid pages can be activated.</p></section>`;
  }
  function renderDesignerPage(force = false) {
    if (currentRoute() !== 'dashboard/store-design') return;
    const app = document.getElementById('app'); if (!app) return;
    if (!force && app.querySelector('.se-store-designer')) return;
    const sid = sellerId();
    const content = sid ? designerMarkup() : '<section class="se-store-designer"><h1>Seller account not ready</h1><p>Please sign in to your seller account, then reopen the page designer.</p><button class="se-store-button" data-go-store-settings>Return to Store Settings</button></section>';
    const markup = typeof window.dashShell === 'function' ? window.dashShell('settings', content) : `<main class="se-store-designer">${content}</main>`;
    if (typeof window.seRenderSellerShell === 'function') window.seRenderSellerShell(markup, currentRoute()); else app.innerHTML = markup;
    if (sid) bindDesignerEvents(app);
  }
  function mountShortcut() {
    if (currentRoute() !== 'dashboard/settings') return;
    const field = document.getElementById('setName'), card = field?.closest('.dash-card');
    const head = card?.querySelector('.section-head'); if (!head) return;
    const title = head.querySelector('h2'); if (title && title.textContent.trim() !== 'Your store details') title.textContent = 'Your store details';
    if (head.querySelector('.se-store-design-cta')) return;
    const button = document.createElement('button'); button.type = 'button'; button.className = 'se-store-design-cta'; button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5 16.8 6.7a2.1 2.1 0 0 1 3 3L7 22H4v-2.5ZM14.5 9l3 3M5 5h5M7.5 2.5v5M17 16h4M19 14v4"/></svg><span>Design your store page</span>';
    button.addEventListener('click', () => window.go?.('dashboard/store-design'));
    head.appendChild(button);
  }
  function applyCustomMode(root, mode) {
    const panel = root.querySelector('#seStoreCustomPanel'); if (!panel) return;
    mode = validMode(mode); panel.dataset.customMode = mode;
    const preset = paletteFor('custom', mode);
    [['seStoreCustomAccent', preset.accent], ['seStoreCustomBg', preset.bg], ['seStoreCustomSurface', preset.surface], ['seStoreCustomInk', preset.ink]].forEach(([id, value]) => { const input = root.querySelector(`#${id}`); if (input) input.value = value; });
    panel.querySelectorAll('[data-custom-mode-choice]').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.modeChoice === mode)));
    const card = root.querySelector('[data-template-card="custom"]'); if (card) applyCardMode(card, mode);
  }
  function applyCardMode(card, mode) {
    if (!card) return;
    mode = validMode(mode); card.dataset.selectedMode = mode;
    const id = card.dataset.templateCard, thumb = card.querySelector('.se-store-thumb'), palette = paletteFor(id, mode);
    if (thumb) {
      thumb.dataset.mode = mode;
      thumb.style.setProperty('--thumb-surface', palette.bg);
      thumb.style.setProperty('--thumb-accent', palette.accent);
      thumb.style.setProperty('--thumb-ink', palette.ink);
    }
    card.querySelectorAll('[data-template-mode]').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.modeChoice === mode)));
  }
  const boundDesignerRoots = new WeakSet();
  function bindDesignerEvents(root) {
    if (boundDesignerRoots.has(root)) return;
    boundDesignerRoots.add(root);
    root.addEventListener('click', (event) => {
      const button = event.target.closest('button'); if (!button) return;
      if (button.hasAttribute('data-go-store-settings')) { window.go?.('dashboard/settings'); return; }
      if (button.hasAttribute('data-preview-active')) { openPreview(currentTemplate(), themeFor().customDesign || null, liveMode()); return; }
      if (button.hasAttribute('data-preview-secondary')) {
        const page = themeFor().secondaryPage;
        if (page) openPreview(page.template, page.customDesign || null, validMode(page.mode || defaultMode()));
        return;
      }
      if (button.hasAttribute('data-remove-secondary')) {
        const sid = sellerId(), existing = themeFor(sid), table = appState().storeThemes || (appState().storeThemes = {});
        table[sid] = { ...existing };
        delete table[sid].secondaryPage;
        try { window.save?.(); } catch (error) { console.error('Could not remove secondary storefront page', error); }
        window.toast?.('Extra channel page button removed.');
        window.render?.();
        return;
      }
      if (button.hasAttribute('data-custom-mode-choice')) { applyCustomMode(root, button.dataset.modeChoice); return; }
      if (button.hasAttribute('data-template-mode')) { applyCardMode(button.closest('[data-template-card]'), button.dataset.modeChoice); return; }
      if (button.hasAttribute('data-live-mode')) { selectTemplate(currentTemplate(), button.dataset.modeChoice); return; }
      if (button.hasAttribute('data-preview-template')) {
        const id = button.dataset.previewTemplate, card = button.closest('[data-template-card]');
        const customDesign = id === 'custom' ? readCustomDesign() : null;
        const mode = card?.dataset.selectedMode || (id === currentTemplate() ? liveMode() : customDesign?.mode || defaultMode(id));
        openPreview(id, customDesign, mode); return;
      }
      if (button.hasAttribute('data-select-template')) {
        const id = button.dataset.selectTemplate, card = button.closest('[data-template-card]');
        const mode = card?.dataset.selectedMode || (id === currentTemplate() ? liveMode() : defaultMode(id));
        if (id === 'custom' && !button.hasAttribute('data-select-live-page')) {
          applyCustomMode(root, mode);
          root.querySelector('#seStoreCustomPanel')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
          return;
        }
        if (button.hasAttribute('data-select-live-page')) selectTemplate(id, mode);
        else openPageChoice(id, mode, id === 'custom' ? readCustomDesign() : null);
        return;
      }
      if (button.hasAttribute('data-save-custom')) {
        const d = readCustomDesign();
        openPageChoice('custom', d.mode, d);
        return;
      }
    });
    root.addEventListener('input', (event) => {
      if (event.target?.id === 'seStoreCustomRadius') { const out = root.querySelector('#seStoreRadiusOutput'); if (out) out.textContent = `${event.target.value}px`; }
      if (event.target?.id === 'seStoreCustomScale') { const out = root.querySelector('#seStoreScaleOutput'); if (out) out.textContent = `${Math.round(Number(event.target.value) * 100)}%`; }
      if (event.target?.id === 'seStoreCustomWidth') { const out = root.querySelector('#seStoreWidthOutput'); if (out) out.textContent = `${event.target.value}px`; }
    });
  }
  function buildLiveStoreHero(sid, template) {
    const store = appState().sellers?.[sid] || currentSeller() || {};
    const theme = themeFor(sid);
    const products = getPublicStoreProducts(sid).slice(0, 3);
    const name = store.name || storeName();
    const tagline = theme.tagline || store.bio || 'Explore digital products and resources from this creator.';
    const storeImage = safeImageUrl(theme.banner || store.banner || store.logo) || '/saleearn-logo.png';
    const money = product => product
      ? esc(typeof window.money === 'function' ? window.money(product.price) : `₹${Number(product.price || 0).toLocaleString('en-IN')}`)
      : 'Explore';
    const productDesc = product => String(product?.description || product?.shortDescription || product?.summary || '').replace(/\s+/g, ' ').trim().slice(0, 150);
    const slides = [
      { kicker:'CREATOR STOREFRONT', title:name, text:tagline, media:storeImage, mediaAlt:'', label:'WELCOME TO THE STORE', featureTitle:name, featureMeta:'Digital creator store', featurePrice:`${products.length} ${products.length === 1 ? 'product' : 'products'}`, action:'Explore products', marketplace:false },
      products[0] ? {
        kicker:'FEATURED PRODUCT', title:products[0].title || products[0].name || 'Featured product',
        text:productDesc(products[0]) || 'Open the listing to review its price, included files and delivery details.',
        media:safeImageUrl(products[0].image || products[0].cover || products[0].thumbnail || products[0].imageUrl) || storeImage,
        mediaAlt:products[0].title || products[0].name || 'Featured product', label:'FEATURED IN THIS STORE',
        featureTitle:products[0].title || products[0].name || 'Featured product', featureMeta:'Available in this store', featurePrice:money(products[0]), action:'Explore products', marketplace:false
      } : {
        kicker:'SALEEARN MARKETPLACE', title:'Discover digital products',
        text:'Browse creative resources on SaleEarn and explore this store again when new listings are available.',
        media:storeImage, mediaAlt:'', label:'CREATOR MARKETPLACE', featureTitle:'Explore digital products', featureMeta:'Browse the marketplace', featurePrice:'Discover', action:'Browse marketplace', marketplace:true
      },
      products[1] ? {
        kicker:'MORE FROM THIS CREATOR', title:products[1].title || products[1].name || 'More from this creator',
        text:productDesc(products[1]) || 'Explore the listing for full product details and delivery information.',
        media:safeImageUrl(products[1].image || products[1].cover || products[1].thumbnail || products[1].imageUrl) || storeImage,
        mediaAlt:products[1].title || products[1].name || 'Store product', label:'MORE FROM THIS STORE',
        featureTitle:products[1].title || products[1].name || 'Store product', featureMeta:'Explore the full listing', featurePrice:money(products[1]), action:'Explore products', marketplace:false
      } : {
        kicker:'MADE FOR CREATIVE WORK', title:'Find tools for your next idea',
        text:'Explore digital downloads and resources from independent creators on SaleEarn.',
        media:storeImage, mediaAlt:'', label:'DIGITAL CREATOR MARKETPLACE', featureTitle:'A new idea starts here', featureMeta:'Explore more creators', featurePrice:'SaleEarn', action:'Browse marketplace', marketplace:true
      }
    ];
    const slideMarkup = slides.map((slide, index) => `<article class="se-storefront-hero se-storefront-hero-slide" data-slide="${index}"${index ? ' hidden' : ''}>
      <div class="se-storefront-hero-copy">
        <span class="se-storefront-hero-kicker">${esc(slide.kicker)}</span>
        <h2>${esc(slide.title)}</h2><p>${esc(slide.text)}</p>
        <div class="se-storefront-hero-actions"><button type="button" class="se-storefront-hero-action" ${slide.marketplace ? 'data-se-store-market' : 'data-se-store-hero-action'}>${esc(slide.action)} <span aria-hidden="true">↗</span></button><span class="se-storefront-hero-delivery">Instant digital delivery</span></div>
      </div>
      <aside class="se-storefront-hero-feature" aria-label="${esc(slide.label)}">
        <div class="se-storefront-hero-feature-media">${slide.media ? `<img src="${esc(slide.media)}" alt="${esc(slide.mediaAlt)}" loading="lazy">` : `<div class="se-storefront-hero-feature-fallback">${esc(slide.label)}</div>`}<span class="se-storefront-hero-feature-label">${esc(slide.label)}</span></div>
        <div class="se-storefront-hero-feature-copy"><div><small>${esc(slide.featureMeta)}</small><b>${esc(slide.featureTitle)}</b></div><strong>${esc(slide.featurePrice)}</strong></div>
      </aside>
    </article>`).join('');
    return `<section class="se-storefront-hero-carousel" data-se-store-carousel data-live-template="${esc(template)}" aria-label="Featured store banners">
      <div class="se-storefront-hero-viewport">${slideMarkup}</div>
      <div class="se-storefront-hero-controls" aria-label="Store banner controls"><span class="se-storefront-hero-count" aria-live="polite">01 / 03</span><div class="se-storefront-hero-dots">${slides.map((_,index)=>`<button type="button" data-store-banner-index="${index}" aria-label="Show store banner ${index+1}"${index===0?' aria-current="true"':''}></button>`).join('')}</div><button type="button" data-store-banner-step="-1" aria-label="Previous store banner">←</button><button type="button" data-store-banner-step="1" aria-label="Next store banner">→</button></div>
    </section>`;
  }

  function arrangeSellerProfileHeader(html, heroMarkup = '') {
    return html.replace(/(<div class="profile-head" style="margin-top:15px">)([\s\S]*?)(<\/div>\s*)(?=<div class="seller-tools">)/, (match, opening, inner, closing) => {
      const holder = document.createElement('div');
      holder.innerHTML = `${opening}${inner}${closing}`;
      const head = holder.firstElementChild;
      if (!head) return match;
      const direct = Array.from(head.children);
      const logo = direct.find((node) => node.classList.contains('profile-logo'));
      const meta = direct.find((node) => node.classList.contains('profile-meta'));
      const actionWrap = direct.find((node) => node.classList.contains('seller-profile-actions'));
      const stats = meta?.querySelector('.stats');
      const score = actionWrap?.querySelector('.seller-score-card');
      const buttons = actionWrap?.querySelector('.seller-action-buttons');
      if (!logo || !meta || !stats || !buttons) return match;
      const shareButton = buttons.querySelector('.share-btn');
      const followButton = Array.from(buttons.querySelectorAll('button')).find((button) => !button.classList.contains('share-btn') && !button.hasAttribute('data-se-store-secondary-link') && /\b(?:un)?follow\b/i.test(button.textContent));
      if (followButton && shareButton) buttons.prepend(followButton);
      stats.classList.add('se-storefront-stats');
      stats.setAttribute('aria-label', 'Creator products, followers and sales');
      const metricNodes = Array.from(stats.children).filter((node) => node.matches('span'));
      metricNodes.forEach((item, index) => item.dataset.metric = ['followers', 'products', 'sales'][index] || 'metric');
      metricNodes.sort((a, b) => ['products', 'followers', 'sales'].indexOf(a.dataset.metric) - ['products', 'followers', 'sales'].indexOf(b.dataset.metric));
      stats.replaceChildren(...metricNodes);
      stats.remove();
      const masthead = document.createElement('div');
      masthead.className = 'se-storefront-masthead';
      const identity = document.createElement('div');
      identity.className = 'se-storefront-identity';
      identity.append(logo, meta);
      masthead.append(identity, buttons);
      const proof = document.createElement('div');
      proof.className = 'se-store-proof-grid';
      if (score) proof.append(score);
      proof.append(stats);
      head.replaceChildren(masthead);
      return `${opening}${head.innerHTML}${closing}${proof.outerHTML}${heroMarkup}`;
    });
  }
  function installPublicStoreTemplate() {
    if (typeof window.sellerProfile !== 'function' || window.__seStoreProfileWrapped) return;
    const original = window.sellerProfile;
    window.sellerProfile = function (id, ...args) {
      let html = original.call(this, id, ...args);
      if (typeof html !== 'string' || !html.includes('<main class="page seller-profile">')) return html;
      const sid = String(id || ''), theme = themeFor(sid);
      const secondaryView = window.__seStorePageOverride?.sellerId === sid ? window.__seStorePageOverride : null;
      const pageTemplate = secondaryView?.template || (TEMPLATES.some((x) => x.id === theme.pageTemplate) ? theme.pageTemplate : 'aurora');
      const template = TEMPLATES.some((x) => x.id === pageTemplate) ? pageTemplate : 'aurora';
      const showDesignedPage = !!secondaryView || !theme.secondaryPage;
      const t = templateById(template), mode = defaultMode(), palette = paletteFor(template, mode);
      const custom = template === 'custom' ? (secondaryView?.customDesign || theme.customDesign || {}) : {};
      const useCustomColors = template === 'custom' && validMode(custom.mode || 'light') === mode;
      const accent = useCustomColors ? safeHex(custom.accent, palette.accent) : palette.accent, bg = useCustomColors ? safeHex(custom.background, palette.bg) : palette.bg, ink = useCustomColors ? safeHex(custom.text, palette.ink) : palette.ink, surface = useCustomColors ? safeHex(custom.surface, palette.surface) : palette.surface;
      const radius = clamp(custom.radius ?? 18, 10, 32), scale = clamp(custom.scale ?? 1, .86, 1.2);
      const layout = custom.layout === 'list' ? 'list' : 'grid', cols = template === 'custom' ? (layout === 'list' ? 1 : clamp(custom.columns ?? 3, 2, 4)) : 3;
      const width = clamp(custom.width ?? 1080, 860, 1180), hero = ['split', 'center', 'minimal'].includes(custom.hero) ? custom.hero : 'split';
      const font = custom.font === 'editorial' ? "Georgia,'Times New Roman',serif" : "system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif";
      const button = custom.button === 'outline' ? 'outline' : 'solid';
      const attrs = `class="page seller-profile se-storefront se-storefront-showcase se-storefront-${template}" data-se-store-template="${template}" data-se-store-mode="${mode}" data-se-store-secondary="${secondaryView ? 'true' : 'false'}" data-se-store-layout="${layout}" data-se-store-hero="${hero}" data-se-store-font="${custom.font === 'editorial' ? 'editorial' : 'system'}" data-se-store-button="${button}" style="--se-store-accent:${accent};--se-store-bg:${bg};--se-store-ink:${ink};--se-store-surface:${surface};--se-store-radius:${radius}px;--se-store-scale:${scale};--se-store-cols:${cols};--se-store-columns:${cols};--se-store-width:${width}px;--se-store-font:${font}"`;
      if (showDesignedPage) html = html.replace('<main class="page seller-profile">', `<main ${attrs}>`);
      if (secondaryView) {
        html = html.replace(/<button class="btn" onclick="goBack\(\)">[^<]*<\/button>/, '<button type="button" class="btn se-store-main-channel-link" onclick="window.seStoreExitPageView()">← Main channel</button>');
      } else {
        const secondary = theme.secondaryPage;
        if (secondary && TEMPLATES.some((x) => x.id === secondary.template)) {
          const secondaryName = templateById(secondary.template).name;
          const pageButton = `<button type="button" class="btn primary se-store-secondary-link" data-se-store-secondary-link="true" data-store-id="${esc(sid)}" aria-label="Open ${esc(secondaryName)} page"><span aria-hidden="true">↗</span> ${esc(`Explore ${secondaryName}`)}</button>`;
          html = html.replace(/(<div class="seller-action-buttons">)([\s\S]*?)(<\/div>)/, `$1$2${pageButton}$3`);
        }
      }
      if (!showDesignedPage) return html;
      const bannerCleaner = document.createElement('div');
      bannerCleaner.innerHTML = html;
      bannerCleaner.querySelectorAll('main.seller-profile .store-banner').forEach((banner) => banner.remove());
      html = bannerCleaner.innerHTML;
      html = arrangeSellerProfileHeader(html, buildLiveStoreHero(sid, template));
      return html;
    };
    window.__seStoreProfileWrapped = true;
    window.seStoreOpenPageView = function (sid) {
      const ownerId = String(sid || ''), page = themeFor(ownerId).secondaryPage;
      if (!page || !TEMPLATES.some((x) => x.id === page.template)) return;
      window.__seStorePageOverride = {
        sellerId: ownerId,
        template: page.template,
        mode: defaultMode(),
        customDesign: page.customDesign || null
      };
      window.render?.();
    };
    window.seStoreExitPageView = function () {
      window.__seStorePageOverride = null;
      window.render?.();
    };
    document.addEventListener('click', (event) => {
      const button = event.target.closest('[data-se-store-secondary-link]');
      if (button) window.seStoreOpenPageView?.(button.dataset.storeId);
    });
  }
  function buildPricingCard() {
    const prices = priceTable();
    return `<section class="admin-card se-admin-store-page-pricing"><div class="section-head"><div><h2>Store page prices</h2><div class="sub">Set the INR price for each storefront page. All are currently free unless you change a value.</div></div><span class="admin-pill success">FREE NOW</span></div><div class="se-admin-page-price-grid">${TEMPLATES.map((t) => `<label class="field"><span>${esc(t.name)}${t.id === 'classic' ? ' · Default' : ''}</span><div class="se-admin-page-price-input"><span>₹</span><input type="number" min="0" max="1000000" step="1" inputmode="numeric" id="seAdminStorePrice_${t.id}" value="${Math.max(0, Number(prices[t.id] ?? t.price) || 0)}" aria-label="${esc(t.name)} page price in rupees"></div></label>`).join('')}</div><p class="se-store-footnote">Important: non-zero prices are shown in the seller designer, but pages cannot be purchased or activated until secure checkout and server-verified ownership are implemented.</p><button type="button" class="se-store-button primary" data-save-store-prices>Save page prices</button></section>`;
  }
  function installAdminPricingPanel() {
    if (typeof window.adminControlCenter !== 'function' || window.__seStorePricingWrapped) return;
    const original = window.adminControlCenter;
    window.adminControlCenter = function (...args) {
      const html = original.apply(this, args);
      if (typeof html !== 'string' || !html.includes('Control future transaction settings.')) return html;
      if (html.includes('se-admin-store-page-pricing')) return html;
      const last = html.lastIndexOf('</div>');
      return last >= 0 ? html.slice(0, last) + buildPricingCard() + html.slice(last) : html + buildPricingCard();
    };
    window.__seStorePricingWrapped = true;
  }
  window.seSaveStorePagePrices = function () {
    if (typeof window.adminOnly !== 'function' || !window.adminOnly()) return;
    const next = {};
    for (const t of TEMPLATES) {
      const input = document.getElementById(`seAdminStorePrice_${t.id}`);
      const amount = Number(input?.value);
      if (!Number.isFinite(amount) || amount < 0 || amount > 1000000) { window.toast?.(`Enter a valid price for ${t.name} (₹0 to ₹10,00,000).`); input?.focus(); return; }
      next[t.id] = Math.round(amount);
    }
    const s = appState(); s.platformConfig = s.platformConfig || {}; s.platformConfig.storePagePrices = next;
    try { window.adminAudit?.('Updated store page prices', 'Storefront templates', { prices: next }); } catch (_) {}
    try { window.save?.(); } catch (error) { console.error('Could not save store page prices', error); }
    window.toast?.('Store page prices saved.'); window.render?.();
  };
  document.addEventListener('click', (event) => { if (event.target.closest('[data-save-store-prices]')) window.seSaveStorePagePrices?.(); });

  let activeStoreHero = null, storeHeroTimer = 0;
  function syncStoreHeroCarousel() {
    const root = document.querySelector('.se-storefront-hero-carousel');
    if (root === activeStoreHero) return;
    clearInterval(storeHeroTimer); storeHeroTimer = 0; activeStoreHero = root;
    if (!root) return;
    root.querySelectorAll('.se-storefront-hero-feature-media img').forEach(img => img.addEventListener('error', () => {
      img.hidden = true;
      img.closest('.se-storefront-hero-feature-media')?.classList.add('is-fallback');
    }, { once: true }));
    const slides = [...root.querySelectorAll('.se-storefront-hero-slide')];
    const dots = [...root.querySelectorAll('[data-store-banner-index]')];
    const count = root.querySelector('.se-storefront-hero-count');
    let index = 0;
    const paint = next => {
      index = (next + slides.length) % slides.length;
      slides.forEach((slide, i) => { slide.hidden = i !== index; });
      dots.forEach((dot, i) => { if (i === index) dot.setAttribute('aria-current', 'true'); else dot.removeAttribute('aria-current'); });
      if (count) count.textContent = `${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    };
    root.addEventListener('click', event => {
      const dot = event.target.closest('[data-store-banner-index]');
      if (dot) { paint(Number(dot.dataset.storeBannerIndex)); return; }
      const step = event.target.closest('[data-store-banner-step]');
      if (step) { paint(index + Number(step.dataset.storeBannerStep)); return; }
      if (event.target.closest('[data-se-store-market]')) window.go?.('market');
    });
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) storeHeroTimer = setInterval(() => { if (!document.hidden && !root.matches(':hover') && !root.contains(document.activeElement)) paint(index + 1); }, 6800);
  }

  function syncUi() {
    if (!window.__seStoreHeroActionBound) {
      window.__seStoreHeroActionBound = true;
      document.addEventListener('click', (event) => {
        if (!event.target.closest('[data-se-store-hero-action]')) return;
        const target = document.querySelector('.se-storefront .seller-products') || document.querySelector('.se-storefront .section-head');
        target?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      });
    }
    if (!currentRoute().startsWith('seller/')) window.__seStorePageOverride = null;
    if (currentRoute() === 'dashboard/store-design') renderDesignerPage();
    else mountShortcut();
    installPublicStoreTemplate();
    syncStoreHeroCarousel();
    installAdminPricingPanel();
  }
  const originalRender = window.render;
  if (typeof originalRender === 'function' && !window.__seStoreDesignerRenderWrapped) {
    window.__seStoreDesignerRenderWrapped = true;
    window.render = function (...args) {
      if (!currentRoute().startsWith('seller/')) window.__seStorePageOverride = null;
      const result = originalRender.apply(this, args);
        if (currentRoute() === 'dashboard/store-design') renderDesignerPage(true);
      setTimeout(syncUi, 0);
      return result;
    };
  }
  let syncTimer = 0;
  const observer = new MutationObserver(() => { clearTimeout(syncTimer); syncTimer = setTimeout(syncUi, 60); });
  if (document.body) observer.observe(document.body, { childList: true, subtree: true });
  // A system appearance change may update the root without a route render.
  new MutationObserver(() => {
    const live = document.querySelector('.seller-profile.se-storefront[data-se-store-mode]');
    if (live && live.dataset.seStoreMode !== defaultMode()) window.render?.();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  window.addEventListener('hashchange', () => setTimeout(syncUi, 0));
  syncUi();
})();
