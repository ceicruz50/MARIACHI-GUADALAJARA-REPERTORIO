/* Service worker del paquete independiente de REPERTORIO MARIACHI GUADALAJARA.
   Vive en la RAÍZ del paquete, así que su alcance (./) cubre index.html y
   todo assets/. Estrategia: la copia guardada manda (cache-first) para todo
   lo del mismo origen; lo de otros orígenes (los PDF de los libros en
   Google Drive) NO se intercepta: la app los descarga o los lee de
   IndexedDB como siempre. */
var CACHE = "mg-app-ind-v2";
var SHELL = [
  "./",
  "index.html",
  "manifest.json",
  "sw.js",
  "assets/pdf.min.js",
  "assets/pdf.worker.min.js",
  "assets/jspdf.umd.min.js",
  "assets/fonts/cormorant-garamond.woff2",
  "assets/fonts/cormorant-garamond-italic.woff2",
  "assets/fonts/public-sans.woff2",
  "assets/logo-guadalajara.jpg",
  "assets/portada-foto.jpg",
  "assets/portada-trompetas.jpg",
  "assets/portada-armonias.jpg",
  "assets/portada-libro.jpg",
  "assets/icon-192.png",
  "assets/icon-512.png",
  "assets/apple-touch-icon.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(SHELL);
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;
  var url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return; /* Drive y CDN: no se tocan */
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(event.request).then(function (res) {
        if (res && (res.ok || res.type === "opaque")) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(event.request, copy); });
        }
        return res;
      });
    }).catch(function () {
      if (event.request.mode === "navigate") return caches.match("index.html");
      return Response.error();
    })
  );
});
