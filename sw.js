/* English Start — offline ishlash uchun service worker */
const VERSION="v7";
const CACHE="english-start-"+VERSION;
const FILES=["./", "index.html", "data.js", "manifest.webmanifest", "fonts/Fredoka-Bold.ttf", "fonts/Nunito-Bold.ttf", "fonts/Nunito-ExtraBold.ttf", "fonts/Nunito-Regular.ttf", "img/icon-180.png", "img/icon-192.png", "img/icon-512.png", "img/logo.svg", "audio/p/good1.mp3", "audio/p/good2.mp3", "audio/p/good3.mp3", "audio/p/good4.mp3", "audio/p/good5.mp3", "audio/p/hello.mp3", "audio/p/oops.mp3", "audio/p/res0.mp3", "audio/p/res1.mp3", "audio/p/res2.mp3"];  /* so'z ovozlari (audio/w) birinchi eshitilganda xotiraga saqlanadi */
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  if(r.mode==="navigate"){ /* sahifa: avval internetdan (yangilanish uchun), bo'lmasa xotiradan */
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put("./",cp));return res}).catch(()=>caches.match("./")));return}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res})));
});
