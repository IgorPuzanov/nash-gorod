const prefix='nash-gorod-',cacheName=prefix+'0.7.0'
const files=['./','index.html','felt.png','knit.png','town.png','rooms.png','dolls.js','rig.js','world.js','interaction.js','game.js','ui.css','icon-192.png','icon-512.png','manifest.webmanifest']
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const c=await caches.open(cacheName)
 await c.addAll(files.map(f=>new Request(f,{cache:'reload'})))
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 if(event.request.method!=='GET'||!url.href.startsWith(self.registration.scope))return
 event.respondWith(caches.open(cacheName).then(async c=>(await c.match(event.request,{ignoreSearch:true}))||fetch(event.request)))
})

