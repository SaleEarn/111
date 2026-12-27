/* Product traffic: batched, session-local impressions and detail opens. */
(() => {
  'use strict';
  const KEY='se_traffic_pending_v1', MAX=400, BATCH=100, FLUSH_MS=25000;
  let data={queue:[],batch:null};
  try { const saved=JSON.parse(sessionStorage.getItem(KEY)); if(saved && Array.isArray(saved.queue)) data={queue:saved.queue.slice(0,MAX),batch:saved.batch||null}; } catch (_) {}
  let timer=null, sending=false, retry=60000;
  const persist=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(data))}catch(_){}};
  function schedule(ms=FLUSH_MS,replace=false){if(timer){if(!replace)return;clearTimeout(timer)}timer=setTimeout(()=>{timer=null;void flush()},ms)}
  function add(id,type){id=String(id||''); if(!id||id.length>200||data.queue.length>=MAX)return;data.queue.push({id,type});persist();const ready=data.queue.length>=BATCH;schedule(ready?0:FLUSH_MS,ready)}
  function uuid(){return crypto.randomUUID ? crypto.randomUUID() : ([1e7]+-1e3+-4e3+-8e3+-1e11).replace(/[018]/g,c=>(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16))}
  async function flush(){
    if(sending)return; if(!navigator.onLine||!window.supabaseClient?.rpc){if(data.batch||data.queue.length)schedule(retry);return;}
    if(!data.batch){if(!data.queue.length)return;data.batch={id:uuid(),events:data.queue.splice(0,BATCH)};persist()}
    sending=true;
    try {const {error}=await window.supabaseClient.rpc('se_traffic_record_batch_v1',{p_batch_id:data.batch.id,p_events:data.batch.events}); if(error)throw error;data.batch=null;retry=60000;persist();if(data.queue.length)schedule(1000,true)}
    catch(_){schedule(retry,true);retry=Math.min(retry*2,900000)} finally {sending=false}
  }
  window.addEventListener('online',()=>schedule(1000,true));
  window.addEventListener('pagehide',()=>{if(data.batch||data.queue.length)void flush()});
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'){for(const t of timers.values())clearTimeout(t);timers.clear();flush()}else {scan();if(observer)for(const el of tracked){observer.unobserve(el);observer.observe(el)}schedule(1000)}});
  if(data.batch||data.queue.length)schedule(3000,true);
  const seen=new Set(), observed=new WeakSet(), tracked=new Set(), timers=new Map();
  let currentRoute='', opened=false, scanTimer=null;
  const route=()=>{try{return String(window.routeNow?.()||'')}catch(_){return ''}};
  const observer='IntersectionObserver' in window ? new IntersectionObserver(entries=>{
    for(const entry of entries){const el=entry.target,id=el.dataset.seTrackProduct;
      if(entry.isIntersecting && entry.intersectionRatio>=.5 && document.visibilityState==='visible' && !seen.has(id)){
        if(!timers.has(el))timers.set(el,setTimeout(()=>{timers.delete(el);if(el.isConnected&&document.visibilityState==='visible'&&!seen.has(id)){seen.add(id);add(id,'view')}},1000));
      } else if(timers.has(el)){clearTimeout(timers.get(el));timers.delete(el)}
    }
  },{threshold:[0,.5]}) : null;
  function scan(){
    const r=route();
    if(r!==currentRoute){currentRoute=r;opened=false;seen.clear();for(const t of timers.values())clearTimeout(t);timers.clear();}
    if(r.startsWith('product/')&&!opened){try{const key=decodeURIComponent(r.slice(8));const p=window.product?.(key);if(p?.id){opened=true;add(p.id,'click')}}catch(_){}}
    if(observer){for(const el of tracked)if(!el.isConnected){observer.unobserve(el);tracked.delete(el);if(timers.has(el)){clearTimeout(timers.get(el));timers.delete(el)}}document.querySelectorAll('#app [data-se-track-product]').forEach(el=>{if(!observed.has(el)){observed.add(el);tracked.add(el);observer.observe(el)}});}
    if(r==='dashboard/orders')mountStats();
  }
  function soon(){if(!scanTimer)scanTimer=setTimeout(()=>{scanTimer=null;scan()},150)}
  const root=document.getElementById('app');if(root)new MutationObserver(soon).observe(root,{childList:true,subtree:true});
  window.addEventListener('saleearn:route',soon);window.addEventListener('popstate',soon);window.addEventListener('load',soon);soon();

  // Merge notification rows without recreating their buttons or losing handlers.
  const previousOpen=window.openSENotifications;
  if(typeof previousOpen==='function') window.openSENotifications=function(...args){
    const result=previousOpen.apply(this,args), panel=document.querySelector('.se-notif-list');
    if(panel){let pending=false;const order=()=>{pending=false;const rows=[...panel.querySelectorAll('.se-notif-row,.se-product-alert-row')];rows.sort((a,b)=>{const unread=n=>n.classList.contains('unread')||n.classList.contains('is-unread');return Number(unread(b))-Number(unread(a))||((Date.parse(b.dataset.notificationTime)||0)-(Date.parse(a.dataset.notificationTime)||0))});const actual=[...panel.children].filter(n=>n.matches('.se-notif-row,.se-product-alert-row'));if(actual.length!==rows.length||rows.some((row,i)=>row!==actual[i]))rows.forEach(row=>panel.appendChild(row));};
      const mo=new MutationObserver(()=>{if(!pending){pending=true;queueMicrotask(order)}});mo.observe(panel,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});order();
    } return result;
  };
  const TOTALS_KEY='se_traffic_totals_v1',TOTALS_MAX_AGE=12*60*60*1000;
  let cache=null,inflight=null,token=0,persisted=null;
  try{const saved=JSON.parse(sessionStorage.getItem(TOTALS_KEY));if(saved&&typeof saved.uid==='string'&&Date.now()-Number(saved.time)<TOTALS_MAX_AGE&&Number.isFinite(Number(saved.value?.views))&&Number.isFinite(Number(saved.value?.clicks)))persisted={uid:saved.uid,time:Number(saved.time),value:{views:Number(saved.value.views),clicks:Number(saved.value.clicks)},persisted:true}}catch(_){}
  const nf=new Intl.NumberFormat('en-IN');
  function mountStats(){
    const c=document.querySelector('.dash-content');if(!c||c.querySelector('[data-se-traffic]'))return;
    const section=document.createElement('section');section.className='se-traffic-summary';section.dataset.seTraffic='';section.setAttribute('aria-label','Product traffic');
    section.innerHTML='<div class="se-traffic-head"><div><h2>Product traffic</h2><p>Activity across your products</p></div><button type="button" class="se-traffic-retry" aria-label="Refresh product traffic">Refresh</button></div><div class="se-traffic-grid"><div class="se-traffic-card"><span>Product views</span><strong data-traffic-views>—</strong><small>Product cards seen on screen</small></div><div class="se-traffic-card"><span>Product clicks</span><strong data-traffic-clicks>—</strong><small>Product detail pages opened</small></div></div><p class="se-traffic-note" role="status">Loading traffic…</p>';
    c.prepend(section);section.querySelector('button').addEventListener('click',()=>load(true));
    load(false);
  }
  function paint(state){for(const box of document.querySelectorAll('[data-se-traffic]')){box.querySelector('[data-traffic-views]').textContent=state?.value?nf.format(state.value.views):'—';box.querySelector('[data-traffic-clicks]').textContent=state?.value?nf.format(state.value.clicks):'—';box.querySelector('.se-traffic-note').textContent=state?.loading&&state?.value?'Showing saved totals while refreshing…':state?.error?(state?.value?'Refresh failed. Showing saved totals; try again.':'Traffic unavailable. Please retry.'):state?.loading?'Loading traffic…':state?.value?'Views count visible product cards; opens include direct links. Counts start after setup.':'Loading traffic…';const button=box.querySelector('button');button.disabled=!!state?.loading;button.textContent=state?.loading?'Refreshing…':state?.error?'Retry':'Refresh';button.setAttribute('aria-busy',state?.loading?'true':'false')}}
  async function load(force){
    const client=window.supabaseClient;if(!client?.auth||!client.rpc){paint({error:true});return}
    let session;try{const result=await client.auth.getSession();session=result.data?.session}catch(_){paint({error:true});return}
    const uid=session?.user?.id;if(!uid){if(inflight){inflight.controller?.abort();inflight=null;token++}cache=null;persisted=null;try{sessionStorage.removeItem(TOTALS_KEY)}catch(_){}paint({error:true});return}
    if(inflight&&inflight.uid!==uid){inflight.controller?.abort();inflight=null;token++}
    if(!cache&&persisted?.uid===uid)cache=persisted;
    if((persisted&&persisted.uid!==uid)||(cache&&cache.uid!==uid)){cache=null;persisted=null;try{sessionStorage.removeItem(TOTALS_KEY)}catch(_){}}
    if(cache?.uid===uid&&!force&&!cache.persisted&&Date.now()-cache.time<60000){paint(cache);return}
    if(inflight?.uid===uid)return inflight.promise;
    const request=++token,controller=new AbortController();let timer;
    const state={uid,controller,promise:null};inflight=state;paint(cache?.uid===uid?{...cache,loading:true}: {loading:true});
    state.promise=(async()=>{try{let query=client.rpc('se_traffic_seller_totals_v1');if(typeof query?.abortSignal==='function')query=query.abortSignal(controller.signal);const timeout=new Promise((_,reject)=>{timer=setTimeout(()=>{controller.abort();reject(Error('Traffic request timed out'))},10000)});const {data:result,error}=await Promise.race([query,timeout]);if(error)throw error;const value=Array.isArray(result)?result[0]:result;if(!value||!Number.isFinite(Number(value.views))||!Number.isFinite(Number(value.clicks)))throw Error('Invalid traffic report');
      const check=await client.auth.getSession();if(request!==token||check.data?.session?.user?.id!==uid)return false;
      cache={uid,time:Date.now(),value:{views:Number(value.views),clicks:Number(value.clicks)}};persisted=cache;try{sessionStorage.setItem(TOTALS_KEY,JSON.stringify(cache))}catch(_){}paint(cache);return true;
    }catch(_){if(request===token){paint(cache?.uid===uid?{...cache,error:true}:{error:true})}return false}finally{clearTimeout(timer);if(request===token)inflight=null}})();return state.promise;
  }
})();
