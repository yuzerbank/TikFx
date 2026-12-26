const CACHE = 'tickfx-v10';
const FILES = ['./', 'index.html', 'style.css', 'theme.css', 'theme.js', 'app.js', 'auth.js', 'install.js', 'menu.js', 'firebase-config.js', 'manifest.json', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/wordmark-day.png'];
self.addEventListener('install', e => {
  /* one missing file must never block installation */
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(FILES.map(f => c.add(f)))));
  self.skipWaiting();
});
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith('http')) return;
  e.respondWith(fetch(r).then(res => {
    if (res.ok && new URL(r.url).origin === location.origin) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)).catch(() => {}); }
    return res;
  }).catch(() => caches.match(r).then(hit => hit || (r.mode === 'navigate' ? caches.match('index.html') : undefined))));
});
