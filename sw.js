const version='thinking-reader-v9'
const readerFiles=['books/fountainhead.pdf','vendor/pdfjs/pdf.min.mjs','vendor/pdfjs/pdf.worker.min.mjs']
const assets=['fountainhead-pdf.html','fountainhead-pdf.css','fountainhead-pdf.js','fountainhead.html','fountainhead.js','fountainhead.css','fountainhead-data.js','cliff-house.svg','wework.html','wework.js','cases.js','wework.css','index.html','./','style.css','app.js','data.js','notes.js','chip.js','tip.js','mobile.js','manifest.webmanifest','book.jpg','tip.png','icon180.png','icon192.png','icon512.png']
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version)
 await cache.addAll(assets.map(path=>new Request(path,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('thinking-reader-')&&key!==version)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 if(url.origin!==location.origin||event.request.method!=='GET')return
 const root=new URL(self.registration.scope).pathname
 if(!url.pathname.startsWith(root))return
 const requestPath=url.pathname.slice(root.length)||'./'
 const path=requestPath==='wework'?'wework.html':requestPath==='fountainhead'?'fountainhead.html':requestPath
 // Only cache the original book and PDF.js when the reader requests them.
 if(readerFiles.includes(path)){
  event.respondWith((async()=>{
   const cache=await caches.open(version)
   const local=await cache.match(path)
   if(local)return local
   const response=await fetch(event.request)
   if(response.status===200){
    try{await cache.put(path,response.clone())}catch{/* Reading still works if storage is full. */}
   }
   return response
  })())
  return
 }
 if(!assets.includes(path))return
 event.respondWith((async()=>{const cache=await caches.open(version);return await cache.match(path)||fetch(event.request)})())
})
