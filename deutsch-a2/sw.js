/* Offline support for Deutsch A2 zu zweit.
   Site files: opened from the saved copy at once. A new version (V below) is fetched as a whole in the background.
   Firebase scripts and fonts: cached on first use. Firestore itself keeps progress offline and syncs later. */
const V = 'a2-v32';
const CORE = ['./', 'index.html', 'style.css', 'look.css', 'art.js', 'app.js', 'firebase-config.js', 'manifest.json',
  'chapters/k01.js', 'chapters/k02.js', 'chapters/k03.js', 'chapters/k04.js', 'chapters/k05.js', 'chapters/k06.js', 'chapters/k07.js', 'chapters/k08.js', 'chapters/k09.js', 'chapters/k10.js', 'chapters/k11.js', 'chapters/k12.js', 'chapters/extra.js', 'chapters/exam.js', 'chapters/plus.js', 'i18n/k01.js', 'i18n/k02.js', 'i18n/k03.js', 'i18n/k04.js', 'i18n/k05.js', 'i18n/k06.js', 'i18n/k07.js', 'i18n/k08.js', 'i18n/k09.js', 'i18n/k10.js', 'i18n/k11.js', 'i18n/k12.js', 'audio.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
  ...Array.from({ length: 12 }, (x, i) => `icons/map/${i + 1}.webp`)];
const FB = 'https://www.gstatic.com/firebasejs/10.14.1/';
const EXTRA = [FB + 'firebase-app-compat.js', FB + 'firebase-auth-compat.js', FB + 'firebase-firestore-compat.js'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(V);
    await c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })));
    await Promise.all(EXTRA.map(u => c.add(new Request(u, { mode: 'no-cors' })).catch(() => { })));
    self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== V) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  const own = u.origin === location.origin;
  const lib = u.href.startsWith(FB) || u.host === 'fonts.googleapis.com' || u.host === 'fonts.gstatic.com';
  if (!own && !lib) return; // Firestore and login traffic go straight to the network
  e.respondWith((async () => {
    const c = await caches.open(V);
    const key = own && r.mode === 'navigate' ? 'index.html' : r;
    const hit = await c.match(key, { ignoreSearch: own });
    if (hit) return hit;
    const res = await fetch(r).catch(() => null);
    if (res && (res.ok || res.type === 'opaque')) c.put(key, res.clone());
    return res || Response.error();
  })());
});
