// เก็บทั้งเว็บไว้ในเครื่องเพื่อเปิดแบบไม่ใช้เน็ต VERSION เปลี่ยนเองทุกครั้งที่ build
const VERSION='2b8e7aea0a',CACHE='drill-'+VERSION,FILES=["./", "fonts/sarabun-latin-400-normal.woff2", "fonts/sarabun-latin-500-normal.woff2", "fonts/sarabun-latin-700-normal.woff2", "fonts/sarabun-latin-800-normal.woff2", "fonts/sarabun-thai-400-normal.woff2", "fonts/sarabun-thai-500-normal.woff2", "fonts/sarabun-thai-700-normal.woff2", "fonts/sarabun-thai-800-normal.woff2", "icon-180.png", "icon-192.png", "icon-512.png", "manifest.webmanifest", "questions.json"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('drill-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(CACHE).then(async c=>await c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})||fetch(e.request)));
});
