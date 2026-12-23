/* Offline support for Deutsch A2 zu zweit.
   Site files: opened from the saved copy at once. A new version (V below) is fetched as a whole in the background.
   Firebase scripts and fonts: cached on first use. Firestore itself keeps progress offline and syncs later. */
const V = 'a2-v38';
const CORE = ['./', 'index.html', 'style.css', 'look.css', 'art.js', 'app.js', 'firebase-config.js', 'manifest.json',
  'chapters/k01.js', 'chapters/k02.js', 'chapters/k03.js', 'chapters/k04.js', 'chapters/k05.js', 'chapters/k06.js', 'chapters/k07.js', 'chapters/k08.js', 'chapters/k09.js', 'chapters/k10.js', 'chapters/k11.js', 'chapters/k12.js', 'chapters/k13.js', 'chapters/extra.js', 'chapters/hoerhilfe.js', 'chapters/notiz.js', 'chapters/satz.js', 'chapters/exam.js', 'chapters/need.js', 'chapters/plus.js', 'i18n/k01.js', 'i18n/k02.js', 'i18n/k03.js', 'i18n/k04.js', 'i18n/k05.js', 'i18n/k06.js', 'i18n/k07.js', 'i18n/k08.js', 'i18n/k09.js', 'i18n/k10.js', 'i18n/k11.js', 'i18n/k12.js', 'i18n/k13.js', 'i18n/mehr.js', 'daily.js', 'audio.js',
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
    let old = false;
    for (const k of await caches.keys()) if (k !== V && k !== 'a2-words') { const m = /^a2-v(\d+)$/.exec(k); if (m && +m[1] < 35) old = true; await caches.delete(k); }
    await self.clients.claim();
    /* pages of version 34 and older could stay on the old version for days: bring them over once (answers are saved on the device).
       Not awaited: the page needs this worker to be active before it can load */
    if (old) for (const c of await self.clients.matchAll({ type: 'window' })) { const u = new URL(c.url); u.searchParams.set('v', V); c.navigate(u.href).catch(() => { }); }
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

/* the daily question and messages from the partner; the sender is .github/a2-push */
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch (x) { }
  e.waitUntil(self.registration.showNotification(d.t || 'Deutsch A2', { body: d.b || 'Your question of the day is ready.', icon: 'icons/icon-192.png', tag: d.g || 'a2-day', data: { u: d.u || '#frage' }, lang: 'de' }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close(); const u = (e.notification.data || {}).u || '#frage';
  e.waitUntil((async () => {
    const c = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).find(x => x.url.startsWith(self.registration.scope));
    if (c) { c.postMessage({ go: u }); return c.focus(); }
    return self.clients.openWindow(self.registration.scope + u);
  })());
});
