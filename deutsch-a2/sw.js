/* Offline support for Deutsch A2 zu zweit.
   Site files: network first (3 s), cached copy when offline.
   Firebase scripts and fonts: cached on first use. Firestore itself keeps progress offline and syncs later. */
const V = 'a2-v31';
const CORE = ['./', 'index.html', 'style.css', 'look.css', 'art.js', 'app.js', 'firebase-config.js', 'manifest.json',
  'chapters/k01.js', 'chapters/k02.js', 'chapters/k03.js', 'chapters/k04.js', 'chapters/k05.js', 'chapters/k06.js', 'chapters/k07.js', 'chapters/k08.js', 'chapters/k09.js', 'chapters/k10.js', 'chapters/k11.js', 'chapters/k12.js', 'chapters/extra.js', 'chapters/exam.js', 'i18n/k01.js', 'i18n/k02.js', 'i18n/k03.js', 'i18n/k04.js', 'i18n/k05.js', 'i18n/k06.js', 'i18n/k07.js', 'i18n/k08.js', 'i18n/k09.js', 'i18n/k10.js', 'i18n/k11.js', 'i18n/k12.js', 'audio.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
const FB = 'https://www.gstatic.com/firebasejs/10.14.1/';
const EXTRA = [FB + 'firebase-app-compat.js', FB + 'firebase-auth-compat.js', FB + 'firebase-firestore-compat.js'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(V);
    await c.addAll(CORE);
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
    if (lib && hit) return hit;
    const net = fetch(r).then(res => { if (res && (res.ok || res.type === 'opaque')) c.put(key, res.clone()); return res; }).catch(() => null);
    if (!hit) return (await net) || Response.error();
    // own files: try the network first (fresh content), fall back to the cached copy after 3 s or when offline
    const timeout = new Promise(res => setTimeout(() => res(null), 3000));
    const res = await Promise.race([net, timeout]);
    if (res && res.ok) return res;
    e.waitUntil(net);
    return hit;
  })());
});
