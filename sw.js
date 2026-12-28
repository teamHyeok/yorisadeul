// A page that was opened once opens again without a connection: at a campsite, in a concert hall, abroad (kit/SITE.md, "Without a connection").
// The network always comes first, so nobody who is online ever gets an old page. To take it all back: put a sw.js online that deletes the caches and unregisters itself
const C='pages-1',MAX=60,AT=new URL('./',location.href).href,STAY=[AT,AT+'offline/',AT+'my/'];
const save=async(k,r)=>{const c=await caches.open(C);await c.put(k,r);const L=(await c.keys()).filter(x=>x.url.startsWith(AT)&&x.url.endsWith('/')&&!STAY.includes(x.url));for(const x of L.slice(0,Math.max(0,L.length-MAX)))await c.delete(x)};
addEventListener('install',e=>{skipWaiting();e.waitUntil(Promise.allSettled(STAY.map(async u=>{const r=await fetch(u,{cache:'no-cache'});if(r.ok)await save(u,r)})))});
// The very first navigation is already over by the time the worker is installed.
// Keep that landing page too. Never store a query or fragment from a shared link.
const pathOf=u=>u.origin+u.pathname.replace(/index\.html$/,'');
addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(/^pages-\d+$/.test(k)&&k!==C)await caches.delete(k);
 const open=await clients.matchAll({type:'window',includeUncontrolled:true});
 const pages=new Set(open.map(w=>pathOf(new URL(w.url))).filter(p=>p.startsWith(AT)&&p.endsWith('/')&&!STAY.includes(p)));
 await clients.claim();
 await Promise.allSettled([...pages].map(async p=>{
  const r=await fetch(p,{cache:'no-cache'});
  if(!r.ok||r.redirected||r.type!=='basic')return;
  // The first search can finish before activation, outside our fetch handler.
  // Its public index is shared by all queries. Keep only that fixed URL.
  if(p===AT+'find/'&&!navigator.connection?.saveData){
   const index=AT+'find/more.json';
   try{
    const entries=await fetch(index);
    if(entries.ok&&!entries.redirected&&entries.type==='basic'&&entries.headers.get('content-type')?.includes('json'))
     await save(index,entries)
   }catch{}
  }
  await save(p,r)
 }))
})()));
// A saved date or fee may have changed. Only add this reminder to the copy
// shown without a connection. Leave the stored page and its form values alone.
async function offlinePage(response,missing){
 const headers=new Headers(response.headers);
 for(const h of ['Content-Encoding','Content-Length','ETag'])headers.delete(h);
 const text=await response.text();
 const html=missing
  ?text.replaceAll('href="../','href="'+AT)
  :text.replace('<main id="main">','<main id="main"><p class="in noprint" role="status" id="offlineNote" style="padding-block:12px;color:var(--ink2);font-size:15px">인터넷이 끊겨 전에 열어 본 내용을 보여 드려요. 최신 정보는 연결된 뒤 확인하세요.</p>');
 return new Response(html,{headers})
}
addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url),page=q.mode==='navigate';
 if(q.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/cdn-cgi/')||!page&&!/\.(?:json|svg|png|ico|ics)$/.test(u.pathname))return;
 e.respondWith((async()=>{const k=pathOf(u);
  try{const r=await fetch(q);if(r.ok&&r.type==='basic')e.waitUntil(save(k,r.clone()).catch(()=>{}));return r}
  catch{
   const c=await caches.open(C),o={ignoreVary:true},hit=await c.match(k,o);
   if(!page)return hit||Response.error();
   if(hit)return k===AT+'offline/'?hit:offlinePage(hit,false);
   const other=await c.match(AT+'offline/',o);
   return other?offlinePage(other,true):Response.error()
  }
 })())
});
