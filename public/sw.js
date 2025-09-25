const VERSION='v1';const PRECACHE=`precache-${VERSION}`;const RUNTIME=`runtime-${VERSION}`;
const PRECACHE_URLS=['/','/index.html','/offline.html','/css/styles.css','/js/app.js','/js/db.js','/icons/icon-192.png','/icons/icon-512.png','/app.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(PRECACHE).then(c=>c.addAll(PRECACHE_URLS)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>![PRECACHE,RUNTIME].includes(k)).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET'){return}
  if(req.headers.get('accept')?.includes('text/html')){
    e.respondWith((async()=>{try{const fresh=await fetch(req);const cache=await caches.open(RUNTIME);cache.put(req,fresh.clone());return fresh}
    catch(_){const cache=await caches.open(PRECACHE);const cached=await cache.match(req);return cached||cache.match('/offline.html')}})());return}
  e.respondWith((async()=>{const cached=await caches.match(req);if(cached) return cached; const res=await fetch(req); const cache=await caches.open(RUNTIME); cache.put(req,res.clone()); return res})());
});