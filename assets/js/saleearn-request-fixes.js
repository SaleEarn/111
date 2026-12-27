/* UI and responsiveness refinements for the seller workspace. */
(()=>{
'use strict';
const css=document.createElement('style');css.id='se-request-fixes';css.textContent=`
/* Code-built, illustrative seller tour (no product artwork). */
#se-onboard-root .se-modal-top{position:relative;min-height:205px;display:grid;place-items:center;padding:42px 34px 18px;box-sizing:border-box;background:radial-gradient(circle at 82% 15%,rgba(142,126,238,.22) 0,transparent 43%),linear-gradient(135deg,#f6f8ff,#e9edff 58%,#f2eaff)}
#se-onboard-root .se-tour-illustration{width:min(100%,410px);padding:0!important;background:none!important;min-height:0!important}
#se-onboard-root .se-tour-window{overflow:hidden;border:1px solid #d8deec;border-radius:10px;background:#fff;color:#283149;box-shadow:0 14px 30px rgba(54,65,101,.13)}
#se-onboard-root .se-tour-window-bar{height:25px;display:flex;gap:4px;align-items:center;padding:0 10px;background:#f3f5fb;border-bottom:1px solid #e5e9f2}
#se-onboard-root .se-tour-window-bar span{width:5px;height:5px;background:#c1c8d8;border-radius:50%}
#se-onboard-root .se-tour-window-bar b{font:700 8px system-ui;letter-spacing:.1em;color:#5a6480;margin-left:5px}
#se-onboard-root .se-tour-window-body{padding:12px}
#se-onboard-root .se-tour-window-heading{display:flex;align-items:center;gap:9px;text-align:left}
#se-onboard-root .se-tour-window-heading b,#se-onboard-root .se-tour-window-grid strong{display:block;font:700 12px/1.3 system-ui}
#se-onboard-root .se-tour-window-heading small,#se-onboard-root .se-tour-window-grid span{display:block;color:#68738b;font:10px/1.45 system-ui;margin-top:3px}
#se-onboard-root .se-tour-window-icon{display:grid;place-items:center;width:31px;height:31px;border-radius:8px;background:#eeeaff;color:#5947bd;font-size:16px}
#se-onboard-root .se-tour-window-grid{display:grid;grid-template-columns:1fr 90px;gap:10px;margin-top:12px;padding:10px;border:1px solid #e2e6f0;border-radius:8px;background:#f8f9fd;text-align:left}
#se-onboard-root .se-tour-window-grid small{display:block;color:#6654bd;font:700 8px system-ui;letter-spacing:.07em;margin-bottom:5px}
#se-onboard-root .se-tour-window-side{display:grid;align-content:center;gap:5px}#se-onboard-root .se-tour-window-side i{height:6px;border-radius:4px;background:#c9d0e0}#se-onboard-root .se-tour-window-side i:nth-child(2){width:75%;background:#7668e5}#se-onboard-root .se-tour-window-side i:nth-child(3){width:55%}
/* Keep the welcome, updates, and install panels coherent in light mode. */
:root:not([data-theme="dark"]) #se-onboard-root .se-modal-backdrop{background:rgba(41,49,73,.42);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
:root:not([data-theme="dark"]) #se-onboard-root .se-modal{border-color:#e0e5f0;box-shadow:0 24px 72px rgba(34,43,68,.2)}
:root:not([data-theme="dark"]) #se-onboard-root .se-modal-badge{border-color:#d8d4f2;background:rgba(255,255,255,.88);color:#51439d;box-shadow:0 4px 14px rgba(49,48,90,.08)}
:root:not([data-theme="dark"]) #se-onboard-root .se-modal-close{border-color:#d8deec;background:rgba(255,255,255,.92);color:#3a4054;box-shadow:0 4px 14px rgba(43,51,76,.12)}
:root:not([data-theme="dark"]) #se-onboard-root .se-modal-top img{background:#f5f7ff}
:root:not([data-theme="dark"]) #se-onboard-root .se-modal-top img.se-brand-image{background:radial-gradient(circle at 20% 20%,rgba(143,127,231,.18),transparent 32%),linear-gradient(135deg,#f6f8ff,#e9edff 58%,#f2eaff)}
:root:not([data-theme="dark"]) #se-onboard-root .se-update-code-art{background:radial-gradient(circle at 50% 45%,rgba(140,121,232,.18),transparent 38%),linear-gradient(125deg,#f5f7ff,#e8ecff 62%,#f3e9ff)}
:root:not([data-theme="dark"]) #se-onboard-root .se-update-code-art span{border-color:#d9d5f1;background:rgba(255,255,255,.86);color:#5a48bb;box-shadow:0 12px 28px rgba(63,61,112,.12)}
:root:not([data-theme="dark"]) #se-onboard-root .se-modal-footer{border-top:1px solid #edf0f6}
:root:not([data-theme="dark"]) #se-onboard-root .se-install-help{border-color:#e1e5f0;background:#f7f8fc}
:root:not([data-theme="dark"]) #se-onboard-root .se-install-help ol{color:#4d5870}
html[data-theme="dark"] #se-onboard-root .se-modal-backdrop{background:rgba(8,12,28,.72);backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px)}
html[data-theme="dark"] #se-onboard-root .se-modal-top{background:radial-gradient(circle at 82% 15%,#5b49a9 0,transparent 43%),linear-gradient(135deg,#101a35,#20204c)}
html[data-theme="dark"] #se-onboard-root .se-tour-window{border-color:#485374;background:#111b30;color:#f3f5ff;box-shadow:0 14px 35px #080d20a0}
html[data-theme="dark"] #se-onboard-root .se-tour-window-bar{background:#1a2540;border-color:#35415c}
html[data-theme="dark"] #se-onboard-root .se-tour-window-bar span{background:#8491ac}
html[data-theme="dark"] #se-onboard-root .se-tour-window-bar b{color:#d8dffa}
html[data-theme="dark"] #se-onboard-root .se-tour-window-heading small,html[data-theme="dark"] #se-onboard-root .se-tour-window-grid span{color:#adb9d3}
html[data-theme="dark"] #se-onboard-root .se-tour-window-icon{background:#50439a;color:#fff}
html[data-theme="dark"] #se-onboard-root .se-tour-window-grid{border-color:#35415c;background:#18243b}
html[data-theme="dark"] #se-onboard-root .se-tour-window-grid small{color:#b8adff}
html[data-theme="dark"] #se-onboard-root .se-tour-window-side i{background:#495577}
html[data-theme="dark"] #se-onboard-root .se-tour-window-side i:nth-child(2){background:#7668e5}
html[data-theme="dark"] #se-onboard-root .se-modal-badge{border-color:rgba(255,255,255,.33);background:rgba(13,18,43,.36);color:#fff}
html[data-theme="dark"] #se-onboard-root .se-modal-close{border-color:rgba(255,255,255,.5);background:rgba(12,16,36,.46);color:#fff}
html[data-theme="dark"] #se-onboard-root .se-update-code-art{background:radial-gradient(circle at 50% 45%,rgba(148,119,255,.3),transparent 36%),linear-gradient(125deg,#15214d,#5146e5 62%,#a94ce9)}
html[data-theme="dark"] #se-onboard-root .se-update-code-art span{border-color:rgba(255,255,255,.28);background:linear-gradient(145deg,rgba(255,255,255,.18),rgba(255,255,255,.06));color:#fff}
/* Keep the conversation, independently scrollable tools, and composer in view. */
.se-tour-help-menu.se-help-chat{height:min(600px,calc(100dvh - 100px))!important;max-height:calc(100dvh - 100px)!important;min-height:0!important;overflow:hidden!important}
.se-tour-help-menu.se-help-chat .se-help-chat-header,.se-tour-help-menu.se-help-chat .se-help-chat-form,.se-tour-help-menu.se-help-chat .se-mobile-tools-toggle{flex:0 0 auto}
.se-tour-help-menu.se-help-chat .se-help-chat-messages,.se-tour-help-menu.se-help-chat.se-updates-expanded .se-help-chat-messages{flex:1 1 125px!important;min-height:72px!important;max-height:none!important;overflow-y:auto!important;overscroll-behavior:contain}
.se-tour-help-menu.se-help-chat .se-help-chat-suggestions{flex:0 0 auto;min-height:0;max-height:205px!important;overflow-y:auto!important;overscroll-behavior:contain;padding:6px 12px 4px!important}.se-tour-help-menu.se-help-chat .se-help-chat-prompts{max-height:none!important;overflow:visible!important}.se-tour-help-menu.se-help-chat .se-help-chat-prompts button{min-height:42px!important}
.se-tour-help-menu.se-help-chat .se-chat-updates{flex:0 1 auto;min-height:0;display:flex;flex-direction:column;overflow:hidden}
.se-tour-help-menu.se-help-chat .se-help-updates{flex:0 0 auto}
.se-tour-help-menu.se-help-chat .se-chat-updates-list{flex:0 1 auto;min-height:0;max-height:170px!important;overflow-y:auto!important;overscroll-behavior:contain;scrollbar-width:thin}
.se-tour-help-menu.se-help-chat .se-help-chat-guides{flex:0 1 auto;min-height:0;max-height:90px;overflow-y:auto;overscroll-behavior:contain}
.se-tour-help-menu.se-help-chat .se-chat-updates-list::-webkit-scrollbar,.se-tour-help-menu.se-help-chat .se-help-chat-suggestions::-webkit-scrollbar,.se-tour-help-menu.se-help-chat .se-help-chat-guides::-webkit-scrollbar{width:8px}
.se-tour-help-menu.se-help-chat .se-chat-updates-list::-webkit-scrollbar-thumb,.se-tour-help-menu.se-help-chat .se-help-chat-suggestions::-webkit-scrollbar-thumb,.se-tour-help-menu.se-help-chat .se-help-chat-guides::-webkit-scrollbar-thumb{background:#9588d2;border:2px solid transparent;background-clip:padding-box;border-radius:8px}
/* Explicit light and dark guide preview surfaces. */
html[data-theme=dark] .se-guide-root .se-mini-window{background:#121d31!important;border-color:#44516a!important;color:#f0f3ff!important}
html[data-theme=dark] .se-guide-root .se-mini-top{background:#1a263d!important;border-color:#36435d!important;color:#cad2e4!important}
html[data-theme=dark] .se-guide-root .se-mini-top b,html[data-theme=dark] .se-guide-root .se-mini-heading b,html[data-theme=dark] .se-guide-root .se-mini-workspace-title b{color:#f2f3fb!important}
html[data-theme=dark] .se-guide-root .se-mini-body [class*="se-mini-"]{border-color:#3a4660}
html[data-theme=dark] .se-guide-root .se-mini-heading small,html[data-theme=dark] .se-guide-root .se-mini-top-label,html[data-theme=dark] .se-guide-root .se-mini-product{color:#bdc9de!important}
html[data-theme=dark] .se-guide-root .se-mini-workspace{background:#1b2840!important;border-color:#3a4660!important}
html[data-theme=dark] .se-guide-root .se-mini-workspace-title b{color:#eef2ff!important}
html[data-theme=dark] .se-guide-root .se-guide-back{background:#252b43!important;color:#f5f4ff!important;border:1px solid #687192!important}
html[data-theme=dark] .se-guide-root .se-guide-back:hover:not(:disabled){background:#373e5d!important}
.se-guide-root .se-guide-back:focus-visible,.se-guide-root .se-guide-next:focus-visible,.se-more-toggle:focus-visible,.product-description-toggle:focus-visible{outline:3px solid #aa9aff!important;outline-offset:2px!important}
.se-guide-root .se-guide-back:disabled{opacity:.5}
/* More / Less is a true expansion control, not an overlay. */
#app .se-more-toggle,#app .product-description-toggle{position:static!important;display:inline-flex!important;align-items:center;min-height:32px!important;padding:4px 6px!important;margin:4px 0 0 -6px!important;border:0!important;background:transparent!important;color:#5144c4!important;font-weight:700!important;text-decoration:none!important;cursor:pointer}
#app .se-more-toggle[hidden],#app .product-description-toggle[hidden]{display:none!important}
html[data-theme=dark] #app .se-more-toggle,html[data-theme=dark] #app .product-description-toggle{color:#c9beff!important}
#app .se-more-toggle:hover,#app .product-description-toggle:hover{text-decoration:underline!important}
#app .se-more-target.is-expanded{display:block!important;overflow:visible!important;-webkit-line-clamp:unset!important;max-height:none!important}
@media(max-width:767px){.se-tour-help-menu.se-help-chat.se-mobile-tools-open .se-help-chat-suggestions{display:block!important;flex:0 0 auto!important;max-height:min(220px,36dvh)!important;overflow-y:auto!important;overflow-x:hidden!important;padding:8px 12px 10px!important}.se-tour-help-menu.se-help-chat.se-mobile-tools-open .se-help-chat-prompts{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;max-height:none!important;gap:7px!important;overflow-x:hidden!important;overflow-y:visible!important;overscroll-behavior:contain;padding:0 0 3px!important}.se-tour-help-menu.se-help-chat.se-mobile-tools-open .se-help-chat-prompts button{flex:initial!important;width:100%!important;max-width:none!important;min-width:0!important;min-height:42px!important;white-space:normal!important;scroll-snap-align:none!important}.se-tour-help-menu.se-help-chat.se-mobile-tools-open .se-help-prompt-text{white-space:normal!important;overflow-wrap:anywhere}.se-tour-help-menu.se-help-chat{height:min(650px,calc(100dvh - 30px))!important;max-height:calc(100dvh - 30px)!important}.se-tour-help-menu.se-help-chat .se-chat-updates-list{max-height:125px!important}#se-onboard-root .se-modal-top{padding:43px 16px 14px;min-height:185px}}
/* Expanded topics get the available space rather than being clipped by the
   mobile tools' 17vh cap. The list itself scrolls; the composer stays visible. */
.se-tour-help-menu.se-help-chat.se-updates-expanded .se-chat-updates{display:flex!important;flex:1 1 220px!important;max-height:none!important;min-height:0!important}
.se-tour-help-menu.se-help-chat.se-updates-expanded .se-chat-updates-list{flex:1 1 auto!important;min-height:0!important;max-height:none!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch}
.se-tour-help-menu.se-help-chat.se-updates-expanded .se-help-chat-messages{flex:0 1 85px!important;min-height:48px!important;max-height:85px!important}
.se-tour-help-menu.se-help-chat.se-updates-expanded .se-help-chat-suggestions,
.se-tour-help-menu.se-help-chat.se-updates-expanded .se-help-chat-guides{display:none!important}
@media(prefers-reduced-motion:reduce){.se-help-updates,.se-help-updates:after{animation:none!important}}
`;document.head.appendChild(css);
// Only offer More when the product description is actually clipped.
function checkDescriptions(root=document){root.querySelectorAll?.('.product-description-wrap').forEach(w=>{const text=w.querySelector('.product-description-text'),button=w.querySelector('.product-description-toggle');if(!text||!button||w.dataset.seClipObserved)return;w.dataset.seClipObserved='1';const check=()=>{if(!text.getClientRects().length||text.classList.contains('expanded'))return;button.hidden=text.scrollHeight<=text.clientHeight+1;button.textContent='More...'};requestAnimationFrame(check);if(window.ResizeObserver)new ResizeObserver(check).observe(text);});}
checkDescriptions();new MutationObserver(records=>records.forEach(r=>r.addedNodes.forEach(n=>{if(n.nodeType===1){if(n.matches?.('.product-description-wrap'))checkDescriptions(n.parentElement);else checkDescriptions(n)}}))).observe(document.body,{childList:true,subtree:true});
})();
