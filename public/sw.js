const CACHE_NAME = 'marah-kfula-pwa-v18';
const PRECACHE_URLS = [
  '/',
  '/styles.css',
  '/bundle.js',
  '/manifest.webmanifest',
  '/favicon.png',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/images/avi-right.jpg?v=2',
  '/images/noa-left.jpg?v=2',
  '/images/chani-haredi.jpg?v=2',
  '/images/rami-arab.jpg?v=2',
  '/images/clara-world.jpg?v=1',
  '/images/about-video-poster.jpg?v=5'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .catch(() => {})
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((key) => key !== CACHE_NAME).map((oldKey) => caches.delete(oldKey))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Never intercept cross-origin requests or API / audio-stream / video-range endpoints
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/__/') || url.pathname.startsWith('/api/') || url.pathname.startsWith('/video/')) return;

  // Network-first strategy so live daily editions and updates appear immediately when online,
  // falling back smoothly to the last cached edition when offline.
  event.respondWith(
    fetch(req)
      .then((networkRes) => {
        if (networkRes && networkRes.status === 200 && networkRes.type === 'basic') {
          const clone = networkRes.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => {});
        }
        return networkRes;
      })
      .catch(async () => {
        const cached = await caches.match(req);
        if (cached) return cached;
        if (req.mode === 'navigate') {
          const fallbackShell = await caches.match('/');
          if (fallbackShell) return fallbackShell;
        }
        throw new Error('Network unavailable and resource not cached');
      })
  );
});
