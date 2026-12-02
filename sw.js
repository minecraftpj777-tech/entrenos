/* Service worker: guarda el cargador y los iconos para que la app abra aunque no haya cobertura.
   Las llamadas a Google (tus datos) nunca se guardan aquí. */
var CACHE = 'mis-entrenos-v1';
var ARCHIVOS = ['./', 'index.html', 'manifest.webmanifest', 'icons/icono-32.png', 'icons/icono-180.png',
  'icons/icono-192.png', 'icons/icono-512.png', 'icons/icono-maskable-512.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ARCHIVOS); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;   // Google y datos: siempre por red
  // Primero la red (para recibir cambios del cargador); si no hay cobertura, la copia guardada
  e.respondWith(fetch(e.request).then(function (r) {
    var copia = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copia); }); return r;
  }).catch(function () {
    return caches.match(e.request).then(function (r) { return r || caches.match('index.html'); });
  }));
});
