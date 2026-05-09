const CACHE_NAME = "gscheidhelfer-v2";
const urlsToCache = ["/","/apple-polish.css","/main.js","/hero-new.webp","/logo.webp"];
self.addEventListener("install",event=>{event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(urlsToCache)))});
self.addEventListener("fetch",event=>{event.respondWith(caches.match(event.request).then(response=>response||fetch(event.request)))});
