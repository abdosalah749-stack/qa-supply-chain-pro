const CACHE='qa-pro-v2';
const CORE=['./','./index.html','./styles.css','./app.js','./manifest.webmanifest','./icon.svg'];
const XLSX_URL='https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js';
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(CORE);
  // Cache the Excel engine on the first online install so XLSX export can work offline later.
  try { const response=await fetch(XLSX_URL,{mode:'cors'}); if(response.ok) await cache.put(XLSX_URL,response); } catch(error) { /* app shell can still install; Excel needs one successful online load */ }
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(key=>key.startsWith('qa-pro-')&&key!==CACHE).map(key=>caches.delete(key)));
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET') return;
  const url=new URL(event.request.url);
  const isExcel=url.href===XLSX_URL;
  if(url.origin===self.location.origin||isExcel){
    event.respondWith((async()=>{
      const cache=await caches.open(CACHE);
      const cached=await cache.match(event.request);
      if(cached) return cached;
      try {
        const response=await fetch(event.request);
        if(response.ok) await cache.put(event.request,response.clone());
        return response;
      } catch(error) {
        if(url.origin===self.location.origin) return (await cache.match('./index.html'));
        throw error;
      }
    })());
  }
});
