/* Fauzey Peanut service worker. GENERATED into out/sw.js by scripts/build-sw.mjs: edit this template, not the output.
 *
 * Strategy (tuned for weak connections):
 *  - Pages:        network first with a short timeout, falling back to the saved copy, then to /offline/.
 *  - Build assets: cache first (their filenames change whenever their content changes).
 *  - Images/fonts: serve saved copy immediately, refresh in the background.
 *  - Never touches non-GET requests, other origins, or anything outside the site's base path.
 *  - Respects the browser's "Data Saver" setting: only a small core is pre-saved in that case.
 */
const VERSION = '__VERSION__';
const BASE = '__BASE__';
const PAGES = `fauzey-pages-${VERSION}`;
const STATIC = `fauzey-static-${VERSION}`;
const RUNTIME = `fauzey-runtime-${VERSION}`;
const OFFLINE = `${BASE}/offline/`;
const NET_TIMEOUT_MS = 3500;

const PRECACHE = __PRECACHE__;

self.addEventListener('install', (event) => {
  const saveData = !!(self.navigator && self.navigator.connection && self.navigator.connection.saveData);
  const pages = saveData ? PRECACHE.corePages : PRECACHE.pages;
  const assets = saveData ? PRECACHE.coreAssets : PRECACHE.assets;
  event.waitUntil(
    (async () => {
      const [pc, sc] = await Promise.all([caches.open(PAGES), caches.open(STATIC)]);
      // allSettled: one failed file must not abort the whole install.
      await Promise.allSettled([
        ...pages.map((u) => pc.add(new Request(u, { cache: 'reload' }))),
        ...assets.map((u) => sc.add(new Request(u))),
      ]);
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener('activate', (event) => {
  const keep = new Set([PAGES, STATIC, RUNTIME]);
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys()) if (name.startsWith('fauzey-') && !keep.has(name)) await caches.delete(name);
      await self.clients.claim();
    })(),
  );
});

async function pageStrategy(event) {
  const req = event.request;
  const cache = await caches.open(PAGES);
  const cached = (await cache.match(req)) || (await cache.match(req, { ignoreSearch: true }));
  const network = fetch(req).then((res) => {
    if (res.ok && res.type === 'basic') cache.put(req, res.clone());
    return res;
  });
  event.waitUntil(network.catch(() => undefined)); // finish refreshing the saved copy even after we have responded
  if (!cached) {
    try { return await network; } catch { return (await cache.match(OFFLINE)) || Response.error(); }
  }
  return Promise.race([network.catch(() => cached), new Promise((resolve) => setTimeout(() => resolve(cached), NET_TIMEOUT_MS))]);
}

async function cacheFirst(req) {
  const cache = await caches.open(STATIC);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) cache.put(req, res.clone());
  return res;
}

async function staleWhileRevalidate(req) {
  const cache = await caches.open(RUNTIME);
  const hit = await cache.match(req);
  const refresh = fetch(req).then((res) => { if (res.ok && res.type === 'basic') cache.put(req, res.clone()); return res; });
  if (hit) { refresh.catch(() => undefined); return hit; }
  return refresh;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(`${BASE}/`)) return;

  if (req.mode === 'navigate') return void event.respondWith(pageStrategy(event));
  if (url.pathname.startsWith(`${BASE}/_next/static/`)) return void event.respondWith(cacheFirst(req));
  if (req.destination === 'image' || req.destination === 'font' || url.pathname.endsWith('.webmanifest')) return void event.respondWith(staleWhileRevalidate(req));
});
