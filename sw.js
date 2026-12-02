/* VVO Trainingsbank: alles lokaal na de eerste keer, zodat de app het op het veld ook
   zonder bereik doet. Verhoog VERSIE als er een nieuwe versie uit moet. */
const VERSIE = "v1";
const SCHIL = ["./", "index.html", "data.json", "manifest.webmanifest",
  "icon-192.png", "icon-512.png", "icon-180.png", "icon-maskable-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSIE).then((c) => c.addAll(SCHIL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k !== VERSIE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  const eigen = url.origin === self.location.origin;
  // data.json: eerst het net, anders de kopie. De rest: eerst de kopie.
  if (eigen && url.pathname.endsWith("data.json")) {
    e.respondWith(fetch(e.request)
      .then((r) => { const kopie = r.clone(); caches.open(VERSIE).then((c) => c.put(e.request, kopie)); return r; })
      .catch(() => caches.match(e.request)));
    return;
  }
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).then((resp) => {
    if (resp.ok && (eigen || url.hostname.endsWith("gstatic.com") || url.hostname.endsWith("googleapis.com"))) {
      const kopie = resp.clone(); caches.open(VERSIE).then((c) => c.put(e.request, kopie));
    }
    return resp;
  }).catch(() => eigen && e.request.mode === "navigate" ? caches.match("index.html") : undefined)));
});
