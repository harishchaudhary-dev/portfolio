// Offline support: app shell is cached; API data is network-first with cached fallback.
const CACHE = "portfolio-v2";
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(["/", "/manifest.webmanifest", "/icon-192.png"])));
  self.skipWaiting();
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;
  if (url.pathname.startsWith("/api/admin")) return; // never cache private admin data
  const networkFirst = url.pathname.startsWith("/api/") || req.mode === "navigate";
  e.respondWith(
    networkFirst
      ? fetch(req).then((r) => { caches.open(CACHE).then((c) => c.put(req, r.clone())); return r; }).catch(() => caches.match(req).then((m) => m || caches.match("/")))
      : caches.match(req).then((m) => m || fetch(req).then((r) => { caches.open(CACHE).then((c) => c.put(req, r.clone())); return r; }))
  );
});
