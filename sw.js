// Najpierw sieć, a bez internetu ostatnia zapisana wersja
const C='planer-6',F=['./','manifest.webmanifest','promocje.json','ikona-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('planer-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin&&!/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
 e.respondWith((u.origin===location.origin?fetch(r.url,{cache:'no-cache'}):fetch(r)).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)))}return x}).catch(async()=>await caches.match(r,{ignoreSearch:true})||(r.mode==='navigate'?caches.match('./'):Response.error())))});
