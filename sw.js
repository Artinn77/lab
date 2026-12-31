// Keeps an offline copy. Data files have content-based names; the page itself is refreshed when online.
const V='lab-a383913ba6',F=["./", "manifest.json", "icon.png", "b737429e54fc.bin", "810daa37890f.bin", "44aa0945f739.bin", "66f517ba220b.bin", "80cb830bea11.bin"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lab-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||!e.request.url.startsWith(self.registration.scope))return;
 if(e.request.mode=='navigate')e.respondWith(fetch(e.request).then(r=>{if(!r.ok)throw 0;const c=r.clone();caches.open(V).then(x=>x.put('./',c));return r}).catch(()=>caches.match('./',{cacheName:V})));
 else e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
