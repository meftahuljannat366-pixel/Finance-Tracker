const CACHE='hisab-cache';
const FILES=['./','index.html','manifest.json','icon.svg'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
/* আগে ইন্টারনেট থেকে, না পেলে সেভ করা কপি */
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;
  e.respondWith(
    fetch(e.request,{cache:'no-cache'}).then(r=>{
      if(r.ok){ const copy=r.clone(); caches.open(CACHE).then(c=>c.put(e.request,copy)); }
      return r;
    }).catch(()=>caches.match(e.request,{ignoreSearch:true}))
  );
});
