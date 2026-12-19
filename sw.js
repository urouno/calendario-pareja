// Agenda Nocturna · Funciona sin conexión y se actualiza automáticamente al subir cambios.
//
// Estrategia: los archivos de la app (HTML, JS, CSS, manifest) se piden SIEMPRE primero a la red
// (revalidando la caché HTTP) y solo se usa la copia guardada si no hay conexión o la red tarda.
// Así nunca se mezcla un app.js nuevo con un sync.js viejo. Los íconos sí salen de la caché.
// Ya no hace falta subir la versión a mano en cada publicación: el nombre solo cambia si se
// quiere forzar una limpieza total de la caché.
const PREFIJO = 'agenda-pareja-';
const CACHE = PREFIJO + 'v7';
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
  './icon-maskable-512.png',
  './icon.svg'
];
const ESPERA_RED = 3500;

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => Promise.all(ARCHIVOS.map(url =>
        // Un archivo que falle (404, sin red) no impide instalar el service worker
        fetch(new Request(url, { cache: 'reload' }))
          .then(r => (r && r.ok ? cache.put(url, r) : null))
          .catch(() => null)
      )))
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
  if (res && res.ok && res.type === 'basic' && !new URL(req.url).search) {
    const copia = res.clone();
    caches.open(CACHE).then(c => c.put(req, copia)).catch(() => {});
  }
  return res;
}

function esRecursoEstatico(url) {
  return /\.(png|jpg|jpeg|svg|ico|webp)$/i.test(url.pathname);
}

/** Red primero (revalidando la caché HTTP) con respaldo a la copia guardada. */
function redPrimero(req, respaldo) {
  return new Promise(resolve => {
    let resuelto = false;
    const usarCopia = () => caches.match(req, { ignoreSearch: true })
      .then(r => r || (respaldo ? caches.match(respaldo) : null))
      .then(r => {
        if (!resuelto && r) { resuelto = true; resolve(r); }
        return r;
      });

    const timer = setTimeout(usarCopia, ESPERA_RED);
    const reqRed = req.mode === 'navigate' ? req : new Request(req, { cache: 'no-cache' });
    fetch(reqRed)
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
  });
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Las peticiones hacia Google Apps Script o fuentes externas siempre van directo a red
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith(redPrimero(req, './index.html'));
    return;
  }

  if (esRecursoEstatico(url)) {
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then(copia => {
        const red = fetch(req).then(r => guardarEnCache(req, r)).catch(() => copia);
        return copia || red;
      })
    );
    return;
  }

  event.respondWith(redPrimero(req, null));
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
