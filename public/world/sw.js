const cacheName = 'think-sriram-world-v2';
const offline = '/world/offline.html';
const world = path => path === '/world' || path.startsWith('/world/');
const staticAsset = path => path.startsWith('/_next/static/') && !path.includes('webpack-hmr');

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll([offline, '/world/manifest.webmanifest', '/world/icon-192.png', '/world/icon-512.png'])).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('think-sriram-world-') && key !== cacheName).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

async function cacheDocument(path, response) {
  const cache = await caches.open(cacheName);
  response ??= await fetch(path, { cache: 'reload' });
  if (!response.ok || !response.headers.get('content-type')?.includes('text/html')) return;
  const copy = response.clone();
  const html = await response.text();
  const assets = [...new Set([...html.matchAll(/(?:href|src)="(\/_next\/static\/[^"]+)"/g)].map(match => match[1]))];
  await Promise.allSettled(assets.map(async asset => {
    if (!await cache.match(asset)) {
      const response = await fetch(asset);
      if (response.ok) await cache.put(asset, response);
    }
  }));
  await cache.put(path, copy);
}

self.addEventListener('message', event => {
  const { type, path } = event.data || {};
  if (type === 'CACHE_PAGE' && typeof path === 'string' && world(path)) {
    event.waitUntil(cacheDocument(path).catch(() => {}));
  }
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (request.mode === 'navigate' && world(url.pathname)) {
    event.respondWith(fetch(request).then(response => {
      event.waitUntil(cacheDocument(url.pathname, response.clone()).catch(() => {}));
      return response;
    }).catch(async () => (await caches.match(url.pathname)) || (await caches.match(offline))));
  } else if (staticAsset(url.pathname)) {
    event.respondWith(caches.open(cacheName).then(async cache => {
      const existing = await cache.match(request);
      if (existing && !url.search) return existing;
      const response = await fetch(request);
      if (response.ok) try { await cache.put(request, response.clone()); } catch {}
      return response;
    }));
  }
});
