const CACHE='book-publishing-static-v44';
const BASE='/book-publishing/';
const CORE=[
  BASE,BASE+'index.html',BASE+'books/',BASE+'books/index.html',
  BASE+'about/',BASE+'about/index.html',BASE+'book/',BASE+'book/index.html',
  BASE+'read/',BASE+'read/index.html',BASE+'assets/site.css',BASE+'assets/site.js',
  BASE+'data/books.json',BASE+'data/chapters/architecture-of-power.json',BASE+'data/chapters/science-of-looking-busy.json',BASE+'data/chapters/my-dad-wasnt-rich-enough.json',
  BASE+'manifest.webmanifest',BASE+'favicon.svg',BASE+'assets/asterfold-mark.svg'
];
self.addEventListener('install',event=>event.waitUntil(
  caches.open(CACHE).then(cache=>cache.addAll(CORE.map(path=>new Request(path,{cache:'reload'})))).then(()=>self.skipWaiting())
));
self.addEventListener('activate',event=>event.waitUntil(
  caches.keys()
    .then(keys=>Promise.all(keys.filter(k=>k.startsWith('book-publishing-static-')&&k!==CACHE).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim())
));
self.addEventListener('fetch',event=>{
  const req=event.request,url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==location.origin||!url.pathname.startsWith(BASE))return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    try{
      const response=await fetch(req,{cache:'no-store'});
      if(response.ok && response.status===200) { try { await cache.put(req,response.clone()); } catch(e) {} }
      return response;
    }catch(error){
      const cached=await cache.match(req);
      if(cached)return cached;
      const keys=await caches.keys();
      for(const key of keys){if(key!==CACHE){const saved=await (await caches.open(key)).match(req);if(saved)return saved}}
      return new Response('This page is not available offline.',{status:503,headers:{'Content-Type':'text/plain'}});
    }
  })());
});