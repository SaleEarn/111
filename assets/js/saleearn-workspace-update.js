/* Workspace search: uses the same authorized, already-loaded admin data as the top search. */
(function(){
  'use strict';
  function install(){
    const side=document.querySelector('.admin-side');
    const nav=side?.querySelector('nav[aria-label="Admin navigation"]');
    if(!nav || side.querySelector('.se-admin-finder')) return;
    const wrap=document.createElement('div');wrap.className='se-admin-finder';
    wrap.innerHTML='<label for="se-admin-workspace-search">Search workspace</label><div class="se-admin-finder-box"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"></circle><path d="m16 16 4.5 4.5"></path></svg><input id="se-admin-workspace-search" type="search" placeholder="Search pages…" autocomplete="off" aria-label="Search admin workspace" aria-controls="se-admin-finder-results" aria-expanded="false"></div><div id="se-admin-finder-results" class="se-admin-finder-results" hidden></div>';
    nav.before(wrap);
    const input=wrap.querySelector('input'), results=wrap.querySelector('.se-admin-finder-results');
    const normalize=s=>String(s||'').toLocaleLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').trim();
    function close(){results.hidden=true;input.setAttribute('aria-expanded','false')}
    function draw(){
      let q=normalize(input.value); results.replaceChildren();if(!q){close();return}
      const pages=[...nav.querySelectorAll('.admin-link')].map(button=>({label:button.querySelector('.label')?.textContent?.trim()||button.textContent.trim(),type:'Page',run:()=>button.click()})).filter(x=>x.label&&normalize(x.label).includes(q));
      let records=[];try{
        if(typeof adminSearchResults==='function') records=adminSearchResults(q).map(x=>({label:x.label,type:x.type,meta:x.meta,run:()=>adminNav(x.route)}));
        if(typeof S!=='undefined'){
          const sellers=Object.entries(S.sellers||{}).filter(([id,x])=>normalize([id,x?.id,x?.name,x?.owner,x?.email].join(' ')).includes(q)).slice(0,4).map(([id,x])=>({label:x?.name||x?.owner||id,type:'Seller',run:()=>adminNav('seller/'+encodeURIComponent(x?.id||id))}));
          records=[...records,...sellers];
        }
      }catch(e){console.warn('Admin search unavailable',e)}
      const hits=[...pages,...records].slice(0,12);
      if(!hits.length){const empty=document.createElement('p');empty.className='se-admin-finder-empty';empty.textContent='No matching pages or loaded records. Try another search.';results.append(empty)}
      hits.forEach(hit=>{const b=document.createElement('button');b.type='button';const title=document.createElement('strong');title.textContent=hit.label;const detail=document.createElement('small');detail.textContent=[hit.type,hit.meta].filter(Boolean).join(' · ');b.append(title,detail);b.addEventListener('click',()=>{close();hit.run()});results.append(b)});
      results.hidden=false;input.setAttribute('aria-expanded','true');
    }
    input.addEventListener('input',draw);input.addEventListener('focus',()=>{if(input.value.trim())draw()});
    input.addEventListener('keydown',e=>{if(e.key==='Escape'){close();input.blur()}else if(e.key==='ArrowDown'){e.preventDefault();results.querySelector('button')?.focus()}else if(e.key==='Enter'&&!results.hidden){e.preventDefault();results.querySelector('button')?.click()}});
    results.addEventListener('keydown',e=>{const items=[...results.querySelectorAll('button')],i=items.indexOf(document.activeElement);if(e.key==='Escape'){close();input.focus()}else if(e.key==='ArrowDown'){e.preventDefault();items[Math.min(i+1,items.length-1)]?.focus()}else if(e.key==='ArrowUp'){e.preventDefault();if(i<=0)input.focus();else items[i-1]?.focus()}});
  }
  document.addEventListener('pointerdown',e=>{document.querySelectorAll('.se-admin-finder').forEach(w=>{if(!w.contains(e.target)){w.querySelector('.se-admin-finder-results').hidden=true;w.querySelector('input').setAttribute('aria-expanded','false')}})});
  const observer=new MutationObserver(()=>install());
  if(document.body){observer.observe(document.body,{childList:true,subtree:true});install()}
  else document.addEventListener('DOMContentLoaded',()=>{observer.observe(document.body,{childList:true,subtree:true});install()},{once:true});
})();
