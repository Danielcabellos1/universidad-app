// Guarda la app en el móvil para que funcione sin conexión.
// Cambia VERSION al publicar una mejora: el móvil descarga la nueva al abrir la app con internet.
const VERSION = 'up-2026-12-20j';
const ARCHIVOS = ['./', './index.html', './estudio.css', './ampliacion.js', './data.js', './epub.js',
  './practica.js', './oposicion.js', './app.js', './jszip.min.js', './manifest.webmanifest',
  './iconos/icono-192.png', './iconos/icono-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // Primero la red (para recibir mejoras); sin conexión, la copia guardada.
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => {
    const copia = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copia)); return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
