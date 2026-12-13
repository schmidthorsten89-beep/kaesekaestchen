// Service Worker für Käsekästchen: macht das Spiel installierbar und offline spielbar.
// VERSION bei jeder Änderung an den Dateien erhöhen – dann wird ein neuer Cache angelegt
// und der alte gelöscht.
const VERSION = '1';
const CACHE = 'kaesekaestchen-v' + VERSION;
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      // cache: 'reload' umgeht den HTTP-Cache des Browsers → wirklich frische Dateien.
      .then(cache => cache.addAll(ASSETS.map(url => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      // Nur eigene Caches aufräumen – die anderen Apps auf derselben Adresse bleiben unberührt.
      .then(keys => Promise.all(
        keys.filter(k => k.startsWith('kaesekaestchen-') && k !== CACHE).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

async function putInCache(key, res) {
  if (await caches.has(CACHE)) await (await caches.open(CACHE)).put(key, res);
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    // Seite: immer zuerst frisch vom Server, offline aus dem Cache.
    event.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then(res => {
          if (res.ok) event.waitUntil(putInCache('./index.html', res.clone()));
          return res;
        })
        .catch(() => caches.match('./index.html', { cacheName: CACHE }))
    );
    return;
  }

  // Übrige Dateien (Icons, Manifest): sofort aus dem Cache, im Hintergrund erneuern.
  event.respondWith((async () => {
    const hit = await caches.match(req, { cacheName: CACHE, ignoreSearch: true });
    const update = fetch(req, { cache: 'no-cache' })
      .then(async res => { if (res.ok) await putInCache(req, res.clone()); return res; })
      .catch(() => hit);
    if (hit) { event.waitUntil(update); return hit; }
    return update;
  })());
});
