const CACHE='waypoint-v1';
const FILES=['./','./index.html','./styles.css','./app.js','./data.js','./model.js','./manifest.webmanifest','./icon.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('waypoint-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
 const scope=new URL(self.registration.scope);
 if(!new URL(req.url).pathname.startsWith(scope.pathname))return;
 if(req.mode==='navigate'){event.respondWith(fetch(req).catch(()=>caches.match(new URL('index.html',scope))));return}
 event.respondWith(caches.match(req).then(cached=>cached||fetch(req)));
});
