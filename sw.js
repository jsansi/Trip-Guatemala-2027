/* Funciona sin internet: guarda la app y usa la red cuando hay. Sube VERSION al publicar cambios. */
const VERSION = "gt27-v48";
const FILES = ["./", "index.html", "styles.css", "atitlan.html", "atitlan.css", "atitlan.js", "data.js", "app.js", "manifest.webmanifest", "img/icon.svg", "assets/fonts/anton-400-latin.woff2", "assets/fonts/anton-400-latin-ext.woff2", "assets/fonts/work-sans-latin.woff2", "assets/fonts/work-sans-latin-ext.woff2"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Red primero (para ver cambios); caché si no hay señal
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((r) => { const c = r.clone(); caches.open(VERSION).then((ca) => ca.put(e.request, c)); return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match("index.html")))
  );
});
