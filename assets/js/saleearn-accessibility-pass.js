/* Keyboard access for existing SPA footer links. No global re-render observers. */
(function(){'use strict';
 document.addEventListener('keydown',function(event){
  if(event.key!=='Enter'||event.defaultPrevented||event.repeat)return;
  const link=event.target.closest?.('footer a[role="link"][tabindex="0"]:not([href])');
  if(link){event.preventDefault();link.click();}
 });
})();
