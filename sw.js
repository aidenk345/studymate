const CACHE='studymate-v250-shell-26rc';
const files=['./mate26.js','./index.html','./app.js?v=260','./manifest.json','./icon.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(files.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'})));await self.skipWaiting();})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of ['studymate-v01-shell','studymate-v02-shell','studymate-v10-shell','studymate-v13-shell','studymate-v16-shell','studymate-v161-shell'])await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
if(u.pathname===new URL('cloud-config.js',self.registration.scope).pathname){e.respondWith(fetch(r,{cache:'no-store'}));return;}
if(r.mode==='navigate'){e.respondWith(fetch(r,{cache:'no-store'}).catch(()=>caches.open(CACHE).then(c=>c.match('./index.html'))));return;}
if(!files.some(f=>new URL(f,self.registration.scope).href===r.url))return;
e.respondWith(fetch(r,{cache:'no-cache'}).catch(()=>caches.open(CACHE).then(c=>c.match(r))));});
