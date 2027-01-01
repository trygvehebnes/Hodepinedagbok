/* Henter alltid nyeste versjon når det er nett, og bruker lagret kopi uten nett. */
const CACHE='dagbok-v1';
const FILES=['./','icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const req=e.request,url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==location.origin)return;
  const key=req.mode==='navigate'?'./':req;
  e.respondWith(fetch(req.url,{cache:'no-cache'}).then(res=>{
    if(res.ok){const copy=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(key,copy)))}
    return res;
  }).catch(()=>caches.match(key).then(r=>r||Response.error())));
});
