const C='datacenter-v4';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(caches.open(C).then(async c=>{try{const n=await fetch(r);if(n.ok)c.put(r,n.clone());return n}catch(x){const m=await c.match(r);if(m)return m;throw x}}))});
