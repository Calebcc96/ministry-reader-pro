const CACHE_VERSION = 'ministry-reader-v45';
const BASE = new URL('./', self.location.href).pathname;
const SHELL_URLS = [
  './',
  './manifest.json',
  './static/icon-192.png',
  './static/icon-512.png',
  './static/apple-touch-icon.png',
  './static/%E4%B8%BB%E6%81%A2%E5%BE%A9%E6%9B%B8%E5%A0%B1%E5%B0%8F%E5%B7%A5%E5%85%B7.js',
  './static/%E4%B8%BB%E6%81%A2%E5%BE%A9%E6%9B%B8%E5%A0%B1%E8%A9%A9%E6%AD%8C%E5%B0%8F%E5%B7%A5%E5%85%B7.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => Promise.all(
        SHELL_URLS.map((u) => fetch(new Request(u, { cache: 'reload' }))
          .then((res) => (res && res.ok ? cache.put(u, res) : null))
          .catch(() => null))
      ))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const path = url.pathname;
  const rel = path.startsWith(BASE) ? path.slice(BASE.length) : path.replace(/^\/+/, '');

  // Never duplicate large .json.gz offline packs or OTA patches in CacheStorage (~278 MB saved on iOS Safari;
  // unpacked articles are already persisted permanently inside OfflineIDB!)
  if ((rel.startsWith('static/packs/') && rel.endsWith('.json.gz')) || rel.startsWith('static/patches/')) {
    return;
  }

  const isShell = req.mode === 'navigate' || rel === '' || rel === 'index.html' || rel === 'manifest.json' || rel.startsWith('static/');
  const isCacheableApi = rel === 'api/catalog' || rel === 'api/packs' || rel === 'api/preload' ||
    rel.startsWith('api/bible/') || rel.startsWith('api/7cth/') || rel.startsWith('api/outline/');

  if (isShell || isCacheableApi) {
    const netReq = isShell ? new Request(req.url, { cache: 'no-cache' }) : req;
    event.respondWith(
      fetch(netReq)
        .then((res) => {
          const ct = (res && res.headers.get('content-type')) || '';
          const validApi = !isCacheableApi || ct.includes('json');
          if (res && res.ok && validApi) {
            const clone = res.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(req, clone)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req).then((cached) => {
          if (cached) return cached;
          if (req.mode === 'navigate') return caches.match('./');
          return new Response(JSON.stringify({ offline: true }), {
            status: 503,
            headers: { 'Content-Type': 'application/json; charset=utf-8' }
          });
        }))
    );
  }
});
