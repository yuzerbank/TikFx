const CACHE = 'tickfx-v13';
const FILES = ['/', '/index.html', '/style.css', '/app.js', '/auth.js', '/install.js', '/menu.js', '/theme.js', '/theme.css', '/firebase-config.js', '/manifest.json', '/privacy.html', '/icons/apple-touch-icon.png', '/icons/icon-192.png', '/icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin !== location.origin && !/^(www|fonts)\.gstatic\.com$|^fonts\.googleapis\.com$/.test(u.hostname)) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok || r.type === 'opaque') { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r;
  }).catch(() => caches.match(e.request)));
});
