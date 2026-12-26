/* Meal Prep service worker: opens instantly and works offline, refreshes in the background. */
const SHELL='mp-shell-v1.0.0';
const FILES=['./','index.html','app.css','data.js','recipes.js','app.js','setup.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(SHELL).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('mp-shell-')&&k!==SHELL).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;const url=new URL(req.url);
  if(url.origin===location.origin&&url.pathname.startsWith(new URL(self.registration.scope).pathname)){
    // cached copy first, then update it; shared links arrive with a query string, so it is ignored
    const key=url.origin+url.pathname;
    e.respondWith(caches.open(SHELL).then(async c=>{const hit=await c.match(key)||(req.mode==='navigate'?await c.match('index.html'):null);
      const net=fetch(key).then(r=>{if(r&&r.ok)c.put(key,r.clone());return r;});if(hit){net.catch(()=>{});return hit;}return net;}));return;}
  if(url.hostname==='fonts.googleapis.com'||url.hostname==='fonts.gstatic.com'){
    e.respondWith(caches.open('mp-fonts').then(async c=>{const hit=await c.match(req);if(hit)return hit;try{const r=await fetch(req);c.put(req,r.clone());return r;}catch(x){return new Response('',{status:504});}}));}
});
