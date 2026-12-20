const C="saree-v7",F=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>fetch(u,{cache:"reload"}).then(r=>r.ok&&c.put(u,r)).catch(()=>{})))));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;
 if(new URL(r.url).origin===location.origin){
  e.respondWith(fetch(r.url,{cache:"no-cache"}).then(res=>{if(res.ok){const k=res.clone();caches.open(C).then(c=>c.put(r.url,k))}return res}).catch(()=>caches.match(r.url).then(x=>x||caches.match("./index.html"))))}
 else{e.respondWith(caches.match(r).then(x=>x||fetch(r).then(res=>{if(res&&(res.ok||res.type==="opaque")){const k=res.clone();caches.open(C).then(c=>c.put(r,k))}return res})))}});
