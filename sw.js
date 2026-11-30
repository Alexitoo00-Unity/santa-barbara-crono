// Service worker: a app ábrese aínda que non haxa cobertura.
// Rede primeiro (para que un commit novo en config.js chegue ao momento), caché se non hai rede.
const CACHE = "sbcrono-v1";
const FICHEIROS = ["./", "index.html", "config.js", "manifest.webmanifest", "icon.svg", "icon-192.png", "icon-512.png"];

self.addEventListener("install", (ev) => {
  ev.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHEIROS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (ev) => {
  ev.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (ev) => {
  const url = new URL(ev.request.url);
  if (ev.request.method !== "GET" || url.origin !== self.location.origin) return; // os envíos ao script non se tocan
  ev.respondWith(
    fetch(ev.request, { cache: "no-store" })
      .then((r) => {
        const copia = r.clone();
        caches.open(CACHE).then((c) => c.put(ev.request, copia));
        return r;
      })
      .catch(() => caches.match(ev.request, { ignoreSearch: true }))
  );
});
