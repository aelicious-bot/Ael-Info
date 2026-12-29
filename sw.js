// Network first, so results are always fresh; the cached copy is only used offline.
const CACHE = "ael-v1";
self.addEventListener("install", e => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put(e.request.url.split("?")[0], copy));
      return r;
    }).catch(() => caches.match(e.request.url.split("?")[0]))
  );
});
