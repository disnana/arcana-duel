const PREFIX='arcana-duel-pwa-';
const CACHE=PREFIX+'2b44cdca905c';
const ASSETS=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable.png','./apple-touch-icon.png'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})))));});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim();})());});
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
if(req.mode==='navigate'){event.respondWith((async()=>{try{return await fetch(req);}catch{return await (await caches.open(CACHE)).match('./index.html');}})());return;}
if(ASSETS.some(path=>new URL(path,self.registration.scope).href===req.url))event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match(req)||await fetch(req);})());});
