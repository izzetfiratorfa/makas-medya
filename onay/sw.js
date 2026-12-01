// MAKAS onay — yalnız sayfanın kendisi önbellekte; veriler ve videolar her zaman ağdan
const KAP = "makas-onay-v1";
const DOSYALAR = ["./", "./index.html", "./manifest.json", "./ikon-192.png", "./ikon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(KAP).then(c => c.addAll(DOSYALAR))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== KAP).map(x => caches.delete(x)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(KAP).then(k => k.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match("./index.html"))));
});
