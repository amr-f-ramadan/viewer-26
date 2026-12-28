// Offline copy of the viewer. Everything saved here stays encrypted; this file never sees the key.
const C='scans-1';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),s=new URL(self.registration.scope);
 if(r.method!=='GET'||u.origin!==s.origin||!u.pathname.startsWith(s.pathname))return;
 // image files: the saved copy when there is one (the page's download button saves them)
 if(u.pathname.endsWith('.bin')){e.respondWith(caches.open(C).then(async c=>(await c.match(u.href))||fetch(r)));return}
 // the start page: the newest one when online; without a connection, the page of the last complete download
 if(r.mode==='navigate'||u.pathname===s.pathname||u.pathname===s.pathname+'index.html'){e.respondWith((async()=>{const c=await caches.open(C);
   try{const x=await Promise.race([fetch(s.pathname,{cache:'no-store'}),new Promise((_,no)=>setTimeout(no,7000))]);if(!x.ok)throw 0;c.put(s.href+'__page',x.clone());return x}
   catch(_){return(await c.match(s.href+'__ok'))||(await c.match(s.href+'__page'))||Response.error()}})());return}
 // the icon and this file
 e.respondWith((async()=>{const c=await caches.open(C);try{const x=await fetch(r);if(x.ok)c.put(u.href,x.clone());return x}catch(_){return(await c.match(u.href))||Response.error()}})())});
