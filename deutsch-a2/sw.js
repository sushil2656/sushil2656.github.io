/* Offline support for Deutsch A2 zu zweit.
   Site files: opened from the saved copy at once. A new version (V below) is fetched as a whole in the background.
   Firebase scripts: cached on first use. Firestore itself keeps progress offline and syncs later. */
const V = 'a2-v62';
const CORE = ["./","index.html","all.css","all.js","a2.js","b1.js","firebase-config.js","manifest.json","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/map/1.webp","icons/map/10.webp","icons/map/11.webp","icons/map/12.webp","icons/map/2.webp","icons/map/21.webp","icons/map/22.webp","icons/map/23.webp","icons/map/24.webp","icons/map/25.webp","icons/map/26.webp","icons/map/27.webp","icons/map/28.webp","icons/map/29.webp","icons/map/3.webp","icons/map/30.webp","icons/map/31.webp","icons/map/32.webp","icons/map/4.webp","icons/map/5.webp","icons/map/6.webp","icons/map/7.webp","icons/map/8.webp","icons/map/9.webp","fonts/OFL.txt","fonts/figtree-ext.woff2","fonts/figtree-i.woff2","fonts/figtree.woff2","fonts/gabarito-ext.woff2","fonts/gabarito.woff2"];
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
    for (const k of await caches.keys()) if (k !== V && k !== 'a2-words' && k !== 'a2-audio' && k !== 'a2-pics') { const m = /^a2-v(\d+)$/.exec(k); if (m && +m[1] < 35) old = true; await caches.delete(k); }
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
  const lib = u.href.startsWith(FB);
  if (!own && !lib) return; // Firestore and login traffic go straight to the network
  if (own && u.pathname.includes('/audio/')) return; // stories and dialogues: the page keeps them itself, in the store 'a2-audio'
  if (own && u.pathname.endsWith('/datenschutz.html')) return; // a page of its own, not the course
  e.respondWith((async () => {
    const c = await caches.open(own && u.pathname.includes('/pics/') ? 'a2-pics' : V); // pictures stay when a new version comes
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
