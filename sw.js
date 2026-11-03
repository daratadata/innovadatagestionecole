// Service worker InnovaData Gestion École — changer VERSION à chaque nouvelle livraison
const VERSION='idep-2026-10-v10';
const FILES=['./','index.html','manifest.webmanifest','xlsx.full.min.js','qrcode.js','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);if(u.origin!==location.origin)return;
  if(r.mode==='navigate'){e.respondWith(caches.match('index.html').then(m=>m||fetch(r)));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{if(x&&x.ok){const c=x.clone();caches.open(VERSION).then(h=>h.put(r,c))}return x})));
});
