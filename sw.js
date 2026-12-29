const key='sh-trip-20271229-v2';
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./','./manifest.webmanifest','./icon192.png','./icon512.png'])).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(self.clients.claim());
self.onfetch=e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(key).then(async c=>{const k=e.request.mode==='navigate'?'./':e.request;try{const r=await fetch(e.request);if(r.ok)await c.put(k,r.clone());return r}catch{return c.match(k)}}))}