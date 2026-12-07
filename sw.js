const V = 'prazo-v15';
const ARQ = [
  './',
  'index.html',
  'css/style.css',
  'js/app.js',
  'js/palavras.js',
  'js/logica.js',
  'assets/icons/favicon.ico',
  'assets/icons/favicon.svg',
  'manifest.webmanifest',
  'assets/icons/icon-192.png',
  'assets/icons/icon-512.png',
  'assets/icons/icon-maskable-512.png'
];

self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(ARQ)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));

// Stale-while-revalidate: responde na hora com o cache e atualiza em segundo plano.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(V).then(async c => {
    const guardado = await c.match(e.request, { ignoreSearch: true });
    const rede = fetch(e.request)
      .then(r => { if (r.status === 200) c.put(e.request, r.clone()); return r; })
      .catch(() => guardado);
    return guardado || rede;
  }));
});
