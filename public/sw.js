// World Race offline shell Service Worker.
const SHELL_CACHE = 'worldrace-shell-v1';
const ASSET_CACHE = 'worldrace-assets-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k.startsWith('worldrace-shell-') && k !== SHELL_CACHE).map((k) => caches.delete(k)));
    } catch (e) {}
    await self.clients.claim();
  })());
});

async function putSafe(cache, key, resp) {
  try {
    if (resp && resp.ok) await cache.put(key, resp);
  } catch (e) {}
}

self.addEventListener('message', (event) => {
  const d = event.data || {};
  if (d.type !== 'worldrace-precache' || !Array.isArray(d.urls)) return;
  const urls = d.urls.slice(0, 12);
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    for (const u of urls) {
      try {
        const parsed = new URL(u, self.location.origin);
        if (parsed.origin !== self.location.origin) continue;
        const isHtml = parsed.pathname === '/' || parsed.pathname.endsWith('/index.html');
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 30000);
        const resp = await fetch(isHtml ? new Request(self.location.origin + '/', { cache: 'reload' }) : new Request(parsed.href), { signal: ctrl.signal }).finally(() => clearTimeout(timer));
        clearTimeout(timer);
        if (resp && resp.ok) {
          await cache.put(isHtml ? self.location.origin + '/' : parsed.href, resp);
        }
      } catch (e) {}
    }
  })());
});

function fetchWithTimeout(request, ms) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  return fetch(request, { signal: ctrl.signal }).finally(() => clearTimeout(timer));
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  if (req.headers && req.headers.has('range')) return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;

  // HTML navigations: network-first with timeout, fallback to cached '/' offline
  if (req.mode === 'navigate' || url.pathname === '/' || url.pathname.endsWith('/index.html')) {
    event.respondWith((async () => {
      const cache = await caches.open(SHELL_CACHE);
      try {
        const net = await fetchWithTimeout(req, 8000);
        if (net && net.ok && (net.headers.get('Content-Type') || '').includes('text/html')) {
          const copy = net.clone();
          await putSafe(cache, self.location.origin + '/', copy);
          return net;
        }
      } catch (e) {}
      const hit = await cache.match(self.location.origin + '/', { ignoreVary: true });
      if (hit) return hit;
      return new Response('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Offline</title></head><body style="font-family:system-ui;background:#0c1012;color:#f2f0ea;padding:32px"><h1>Noch offline</h1><p>Die Spielversion wurde auf diesem Gerät noch nicht im Cache gespeichert. Bitte einmal mit Internet laden.</p><button onclick="location.reload()" style="font-size:18px;padding:12px 22px;border-radius:10px;border:none;background:#f2c230;font-weight:700">Neu laden</button></body></html>', { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    })());
    return;
  }

  // App shell statics (hashed JS/CSS, fonts, kids images, Safari m4a fallback audio): cache-first
  const isShellStatic = url.pathname.startsWith('/assets/index-')
    || url.pathname.startsWith('/fonts/')
    || url.pathname.startsWith('/kids/')
    || (url.pathname.startsWith('/assets/audio/') && url.pathname.endsWith('.m4a'))
    || url.pathname === '/sw.js';
  if (!isShellStatic) return;

  event.respondWith((async () => {
    const cache = await caches.open(SHELL_CACHE);
    const hit = await cache.match(req, { ignoreVary: true });
    if (hit) return hit;
    try {
      const net = await fetchWithTimeout(req, 15000);
      if (net && net.ok) {
        await putSafe(cache, req, net.clone());
        return net;
      }
      return net || Response.error();
    } catch (e) {
      const anyHit = await caches.match(req, { ignoreVary: true });
      if (anyHit) return anyHit;
      return Response.error();
    }
  })());
});
