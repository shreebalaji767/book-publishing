const CACHE='book-publishing-static-v45';
const BASE='/book-publishing/';
const CORE=[
  BASE,BASE+'index.html',
  BASE+'books/',BASE+'books/index.html',
  BASE+'about/',BASE+'about/index.html',
  BASE+'book/',BASE+'book/index.html',
  BASE+'read/',BASE+'read/index.html',
  BASE+'assets/site.css',BASE+'assets/site.js',
  BASE+'data/books.json',
  BASE+'data/chapters/architecture-of-power.json',
  BASE+'data/chapters/science-of-looking-busy.json',
  BASE+'data/chapters/my-dad-wasnt-rich-enough.json',
  BASE+'manifest.webmanifest',BASE+'favicon.svg',BASE+'assets/asterfold-mark.svg'
];

self.addEventListener('install',event=>{
  event.waitUntil(
    caches.open(CACHE)
      .then(cache=>cache.addAll(CORE.map(path=>new Request(path,{cache:'reload'}))))
      .then(()=>self.skipWaiting())
  );
});

self.addEventListener('activate',event=>{
  event.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(
        keys.filter(key=>key.startsWith('book-publishing-static-')&&key!==CACHE)
          .map(key=>caches.delete(key))
      ))
      .then(()=>self.clients.claim())
  );
});

async function findCached(request){
  const cache=await caches.open(CACHE);
  const exact=await cache.match(request);
  if(exact)return exact;

  const keys=await caches.keys();
  for(const key of keys){
    if(key===CACHE)continue;
    const match=await (await caches.open(key)).match(request);
    if(match)return match;
  }
  return null;
}

function pageFallback(pathname){
  if(pathname.startsWith(BASE+'read/'))return BASE+'read/';
  if(pathname.startsWith(BASE+'book/'))return BASE+'book/';
  if(pathname.startsWith(BASE+'books/'))return BASE+'books/';
  if(pathname.startsWith(BASE+'about/'))return BASE+'about/';
  return BASE;
}

self.addEventListener('fetch',event=>{
  const request=event.request;
  const requestUrl=new URL(request.url);
  if(request.method!=='GET'||requestUrl.origin!==location.origin||!requestUrl.pathname.startsWith(BASE))return;

  // Range requests are passed through; partial responses must never be cached.
  if(request.headers.has('range')){
    event.respondWith(fetch(request));
    return;
  }

  event.respondWith((async()=>{
    try{
      const response=await fetch(request,{cache:'no-store'});
      if(response.ok&&response.status===200){
        try{await (await caches.open(CACHE)).put(request,response.clone())}catch(error){}
      }
      return response;
    }catch(error){
      const exact=await findCached(request);
      if(exact)return exact;

      // GitHub Pages query-string routes share one static HTML shell.
      if(request.mode==='navigate'){
        const fallback=pageFallback(requestUrl.pathname);
        const shell=await findCached(new Request(fallback));
        if(shell)return shell;
        const indexShell=await findCached(new Request(fallback+'index.html'));
        if(indexShell)return indexShell;
      }

      return new Response(
        'This page is not available offline yet. Open it while online or save the book for offline reading.',
        {status:503,headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'}}
      );
    }
  })());
});
