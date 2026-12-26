const prefix='mountmount-'+self.registration.scope+'-'
const cacheName=prefix+'5f596bf79faf'
const files=['./','index.html','game.js','style.css','manifest.webmanifest','192.png','512.png']
self.addEventListener('install',event=>event.waitUntil(
 caches.open(cacheName).then(cache=>cache.addAll(files)).then(()=>self.skipWaiting())
))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==cacheName)await caches.delete(name)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return
 event.respondWith(caches.open(cacheName).then(c=>c.match(req,{ignoreSearch:true})).then(hit=>hit||fetch(req)))
})

