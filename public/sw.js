const CACHE_NAME = 'maroc-virtuallab-v4';
const ASSETS_CACHE_NAME = 'maroc-virtuallab-assets-v4';
const ACTIVE_CACHES = new Set([CACHE_NAME, ASSETS_CACHE_NAME]);

const APP_SHELL = ['/', '/index.html', '/favicon.svg', '/icon-192.png', '/manifest.json'];
const OPTIONAL_SHELL_ASSETS = ['/icon-512.png'];

// Immutable Vite hashed assets under /assets/* (lazy lab chunks, 3D scenes, styles, fonts, images)
const IMMUTABLE_ASSET_RE = /\.(?:js|mjs|css|woff2?|ttf|otf|png|jpe?g|webp|svg|wasm)$/i;

function isCacheableNonHtml(response, requireBasic = false) {
  if (!response || response.status !== 200) return false;
  if (requireBasic && response.type !== 'basic') return false;
  const contentType = (response.headers.get('content-type') || '').toLowerCase();
  return !contentType.includes('text/html');
}

function offlineResponse() {
  return new Response('Offline — Maroc VirtualLab 3D', {
    status: 503,
    statusText: 'Service Unavailable',
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then(async (cache) => {
        await cache.addAll(APP_SHELL);
        await Promise.allSettled(OPTIONAL_SHELL_ASSETS.map((asset) => cache.add(asset)));
      })
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => !ACTIVE_CACHES.has(key))
            .map((oldKey) => caches.delete(oldKey))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Never intercept localhost Vite dev server / HMR requests
  if (
    url.hostname === 'localhost' ||
    url.hostname === '127.0.0.1' ||
    url.pathname.startsWith('/@vite') ||
    url.pathname.startsWith('/@react-refresh') ||
    url.pathname.startsWith('/src/')
  ) {
    return;
  }

  // Only cache same-origin requests
  if (url.origin !== self.location.origin) return;

  // Navigation requests: network-first, cache under '/index.html' only
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const contentType = (response.headers.get('content-type') || '').toLowerCase();
          if (response && response.status === 200 && contentType.includes('text/html')) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('/index.html', copy));
          }
          return response;
        })
        .catch(async () => {
          const fallback = await caches.match('/index.html');
          if (fallback) return fallback;
          return offlineResponse();
        })
    );
    return;
  }

  // Vite content-hashed assets (/assets/*): smart cache-first with silent background refresh
  // Keeps ~12 kB lazy lab chunks, 3D scenes, fonts & icons 100% available offline on repeat visits.
  // Never caches HTML fallback responses as JS/CSS/PNG/font.
  if (url.pathname.startsWith('/assets/')) {
    const isImmutableAsset = IMMUTABLE_ASSET_RE.test(url.pathname);
    event.respondWith(
      caches.open(ASSETS_CACHE_NAME).then(async (assetCache) => {
        const cached = (await assetCache.match(request)) || (await caches.match(request));

        const fetchAndCache = () =>
          fetch(request).then((response) => {
            if (isCacheableNonHtml(response)) {
              const copy = response.clone();
              assetCache.put(request, copy).catch(() => {});
            }
            return response;
          });

        if (cached) {
          if (isImmutableAsset) {
            event.waitUntil(fetchAndCache().catch(() => {}));
          }
          return cached;
        }

        try {
          return await fetchAndCache();
        } catch {
          return offlineResponse();
        }
      })
    );
    return;
  }

  // Other same-origin requests: network-first with cache fallback & HTML guard
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (isCacheableNonHtml(response, true)) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(request);
        if (cached) return cached;
        return offlineResponse();
      })
  );
});
