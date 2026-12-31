'use strict';
const CACHE_VERSION = 'ministry-reader-bridge-v76';
const SHELL_CACHE = 'mr_private_shell_v1';
const LEGACY_SEEN_KEY = './__legacy_sw_cache_seen';
const SHELL_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './static/icon-192.png',
  './static/icon-512.png',
  './static/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => Promise.all(
        SHELL_ASSETS.map((u) => fetch(new Request(u, { cache: 'reload' }))
          .then((res) => (res && res.ok ? cache.put(u, res) : null))
          .catch(() => null))
      ))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      const hasLegacy = keys.some((k) => /^ministry-reader-v\d+/i.test(k) || (k.startsWith('ministry-reader-') && !k.startsWith('ministry-reader-bridge-') && k !== CACHE_VERSION));
      if (hasLegacy) {
        const sc = await caches.open(SHELL_CACHE);
        await sc.put(LEGACY_SEEN_KEY, new Response('1', { headers: { 'Content-Type': 'text/plain' } }));
      }
      await Promise.all(
        keys.filter((k) => k !== CACHE_VERSION && k !== SHELL_CACHE).map((k) => caches.delete(k))
      );
    } catch (_) {}
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('/update-manifest.json')) return;

  const isNav = req.mode === 'navigate' || url.pathname.endsWith('/ministry-reader-pro/') || url.pathname.endsWith('/ministry-reader-pro/index.html');
  if (isNav) {
    event.respondWith(
      fetch(new Request(req.url, { cache: 'no-cache' }))
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_VERSION).then((c) => c.put('./index.html', copy)).catch(() => {});
          }
          return res;
        })
        .catch(async () => {
          const c = await caches.open(CACHE_VERSION);
          return (await c.match('./index.html')) || (await c.match('./')) || Response.error();
        })
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.ok && url.pathname.includes('/static/')) {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => cached || Response.error());
    })
  );
});
