// Agenda Nocturna · Funciona sin conexión y se actualiza automáticamente al subir cambios.
const PREFIJO = 'agenda-pareja-';
const CACHE = PREFIJO + 'v3';
const ARCHIVOS = [
  './',
  './index.html',
  './css/styles.css',
  './js/holidays-mx.js',
  './js/recurrence.js',
  './js/qr.js',
  './js/sync.js',
  './js/app.js',
  './manifest.json',
  './icon-180.png',
  './icon-512.png',
  './icon-maskable-512.png'
];
const ESPERA_RED = 3500;

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(ARCHIVOS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(k => k.startsWith(PREFIJO) && k !== CACHE)
          .map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

function guardarEnCache(req, res) {
  if (res && res.ok && !new URL(req.url).search) {
    const copia = res.clone();
    caches.open(CACHE).then(c => c.put(req, copia));
  }
  return res;
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Las peticiones hacia Google Apps Script o fuentes externas siempre van directo a red
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith(new Promise(resolve => {
      let resuelto = false;
      const usarCopia = () => caches.match(req, { ignoreSearch: true })
        .then(r => r || caches.match('./index.html'))
        .then(r => {
          if (!resuelto && r) { resuelto = true; resolve(r); }
          return r;
        });

      const timer = setTimeout(usarCopia, ESPERA_RED);
      fetch(req)
        .then(r => {
          clearTimeout(timer);
          guardarEnCache(req, r);
          if (!resuelto) { resuelto = true; resolve(r); }
        })
        .catch(() => {
          clearTimeout(timer);
          usarCopia().then(r => {
            if (!resuelto) { resuelto = true; resolve(r || Response.error()); }
          });
        });
    }));
    return;
  }

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(copia => {
      const red = fetch(req).then(r => guardarEnCache(req, r)).catch(() => copia);
      return copia || red;
    })
  );
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  const destino = (event.notification.data && event.notification.data.url) || './';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clientes => {
      const activo = clientes.find(c => 'focus' in c);
      return activo ? activo.focus() : self.clients.openWindow(destino);
    })
  );
});
