// A page that was opened once opens again without a connection: at a campsite, in a concert hall, abroad (kit/SITE.md, "Without a connection").
// The network always comes first, so nobody who is online ever gets an old page. To take it all back: put a sw.js online that deletes the caches and unregisters itself
const C='pages-1',MAX=60,AT=new URL('./',location.href).href,STAY=[AT,AT+'offline/',AT+'my/'];
const save=async(k,r)=>{const c=await caches.open(C);await c.put(k,r);const L=(await c.keys()).filter(x=>!STAY.includes(x.url));for(const x of L.slice(0,Math.max(0,L.length-MAX)))await c.delete(x)};
addEventListener('install',e=>{skipWaiting();e.waitUntil(Promise.allSettled(STAY.map(async u=>{const r=await fetch(u,{cache:'no-cache'});if(r.ok)await save(u,r)})))});
addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==C)await caches.delete(k);await clients.claim()})()));
addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url),page=q.mode==='navigate';
 if(q.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/cdn-cgi/')||!page&&!/\.(?:json|svg|png|ico|ics)$/.test(u.pathname))return;
 e.respondWith((async()=>{const k=u.origin+u.pathname.replace(/index\.html$/,'');
  try{const r=await fetch(q);if(r.ok&&r.type==='basic')e.waitUntil(save(k,r.clone()).catch(()=>{}));return r}
  catch{const c=await caches.open(C),o={ignoreVary:true};return await c.match(k,o)||page&&await c.match(AT+'offline/',o)||Response.error()}})())});
