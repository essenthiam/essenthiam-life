const CACHE='essenthiam-faith-beta-50sanctuary-beta7-entrada';
const ASSETS=['./index.html','./manifest.json','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./drive.html','./drive.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'}))).then(()=>self.skipWaiting()))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('essenthiam-faith-beta-')&&k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(CACHE).then(async c=>(await c.match(e.request,{ignoreSearch:e.request.mode==='navigate'}))||fetch(e.request).catch(async()=>e.request.mode==='navigate'?await c.match('./index.html'):Response.error())));
});
