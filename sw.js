// Offline-Speicher für die App-Dateien (die Daten selbst liegen im Browser bzw. in der Dropbox)
const C = 'asp-v3';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (u.hostname.endsWith('dropboxapi.com') || u.hostname.endsWith('dropbox.com')) return;
  // Schriften: erst aus dem Speicher
  if (u.hostname.includes('fonts.g')) {
    e.respondWith(caches.open(C).then(c => c.match(e.request).then(r => r || fetch(e.request).then(n => { c.put(e.request, n.clone()); return n; }))));
    return;
  }
  if (u.origin !== location.origin) return;
  // App-Dateien: erst Netz (für Updates), sonst Speicher
  e.respondWith(fetch(e.request).then(n => {
    const copy = n.clone(); caches.open(C).then(c => c.put(e.request, copy)); return n;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
});
