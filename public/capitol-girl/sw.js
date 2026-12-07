/* Capitol Girl service worker: offline app shell, cached fonts, morning docket reminders. */
const SHELL='cg-shell-v3.0.0';
const FILES=['./','index.html','app.css','app.js','setup.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png'];

self.addEventListener('install',e=>{e.waitUntil(caches.open(SHELL).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('cg-shell-')&&k!==SHELL).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});

self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;const url=new URL(req.url);
  if(url.origin===location.origin&&url.pathname.startsWith(new URL('./',self.registration.scope).pathname)){
    // stale-while-revalidate: open instantly from cache, refresh in the background
    e.respondWith(caches.open(SHELL).then(async c=>{const hit=await c.match(req,{ignoreSearch:true})||(req.mode==='navigate'?await c.match('index.html'):null);
      const net=fetch(req).then(r=>{if(r&&r.ok)c.put(req,r.clone());return r;}).catch(()=>hit);return hit||net;}));return;}
  if(url.hostname==='fonts.googleapis.com'||url.hostname==='fonts.gstatic.com'){
    e.respondWith(caches.open('cg-fonts').then(async c=>{const hit=await c.match(req);if(hit)return hit;try{const r=await fetch(req);c.put(req,r.clone());return r;}catch(x){return new Response('',{status:504});}}));}
});

const pad=n=>String(n).padStart(2,'0');
const todayKey=()=>{const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());};
async function morningDocket(force){
  const c=await caches.open('cg-data');const r=await c.match('./cg-digest');if(!r)return;const dg=await r.json();
  const k=todayKey();const last=await c.match('./cg-notified');const lastK=last?await last.text():'';
  if(!force&&(lastK===k||new Date().getHours()<7))return;
  const tasks=(dg.dates&&dg.dates[k])||[];
  const body=(tasks.length?tasks.slice(0,4).join(', ')+'. ':'')+`Plus your ${dg.habits||8} non-negotiables.`;
  await self.registration.showNotification(tasks.length?`Today's docket: ${tasks.length} ${tasks.length===1?'item':'items'}`:`${dg.era||'Capitol Girl'}: new day`,{body,icon:'icons/icon-192.png',badge:'icons/icon-192.png',tag:'cg-docket'});
  await c.put('./cg-notified',new Response(k));
}
self.addEventListener('periodicsync',e=>{if(e.tag==='cg-docket')e.waitUntil(morningDocket(false));});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(ws=>{for(const w of ws){if('focus' in w)return w.focus();}return self.clients.openWindow('./');}));});
