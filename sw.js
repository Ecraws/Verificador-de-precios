/* Service worker del Verificador de Precios: permite usar la app sin conexión.
   - Archivos de la app y librerías: se guardan al primer uso.
   - index.html y catalogo.json: siempre se intenta bajar lo más nuevo; si no hay internet, usa lo guardado. */
const CACHE = "verificador-v2";
const BASICOS = ["./", "index.html", "manifest.webmanifest", "icono-192.png", "icono-512.png",
  "librerias/tailwind.js", "librerias/tailwind.css", "librerias/inter.css",
  "librerias/html5-qrcode.min.js", "librerias/xlsx.full.min.js"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(BASICOS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  const ruta = url.pathname;
  const siempreFresco = req.mode === "navigate" || /\/(index\.html|catalogo\.json)$/.test(ruta) || ruta.endsWith("/");
  if (siempreFresco) {
    e.respondWith(
      fetch(req, { cache: "no-store" })
        .then((r) => { if (r.ok && !url.search) { const copia = r.clone(); caches.open(CACHE).then((c) => c.put(url.pathname, copia)); } return r; })
        .catch(() => caches.match(url.pathname).then((r) => r || caches.match("index.html")))
    );
    return;
  }
  e.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((r) => {
      if (r.ok) { const copia = r.clone(); caches.open(CACHE).then((c) => c.put(req, copia)); }
      return r;
    }))
  );
});
