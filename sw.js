// Agenda · Funciona sin conexión y se actualiza automáticamente al subir cambios.
//
// Estrategia: la app abre SIEMPRE con la copia guardada en el teléfono, así aparece al instante
// aunque la señal sea mala. Cada versión se descarga completa en su propia caché: o entran todos
// los archivos nuevos o ninguno, y nunca se mezcla un app.js nuevo con un sync.js viejo.
//
// IMPORTANTE: hay que subir el número de CACHE en cada publicación. Sin eso los teléfonos no se
// enteran de que hay cambios.
const PREFIJO = 'agenda-pareja-';
const CACHE = PREFIJO + 'v39';
const ARCHIVOS = [
  './',
  './index.html',
  './css/styles.css',
  './letras/instrument-sans.woff2',
  './letras/newsreader.woff2',
  './letras/newsreader-cursiva.woff2',
  './js/tema.js',
  './js/holidays-mx.js',
  './js/recurrence.js',
  './js/rapido.js',
  './js/ics.js',
  './js/qr.js',
  './js/sync.js',
  './js/movimiento.js',
  './js/app.js',
  './manifest.json',
  './icon-180.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './icon.svg'
];
// Las versiones hasta la v6 pedían todo a la red; al pasar desde ellas no hay que esperar
const ES_VERSION_VIEJA = k => /^agenda-pareja-v[1-6]$/.test(k);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const habia = await caches.keys();
    const cache = await caches.open(CACHE);
    try {
      // Si falta un solo archivo se cancela la instalación y sigue la versión anterior completa
      await cache.addAll(ARCHIVOS.map(url => new Request(url, { cache: 'reload' })));
    } catch (err) {
      await caches.delete(CACHE);
      throw err;
    }
    if (habia.some(ES_VERSION_VIEJA)) await self.skipWaiting();
  })());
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

// La app lo manda cuando la persona toca «Actualizar»
self.addEventListener('message', event => {
  if (event.data === 'activar') self.skipWaiting();
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Las peticiones hacia Google Apps Script siempre van directo a red
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.open(CACHE)
      .then(cache => cache.match(req.mode === 'navigate' ? './index.html' : req, { ignoreSearch: true }))
      .then(copia => copia || fetch(req))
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
