// Offline support: network first, cached copy when offline.
const C = 'ifa-v4';
const SHELL = ['./', 'index.html', 'app.css', 'app.js', 'cloud.js', 'art.js', 'manifest.webmanifest', 'data/skills.json', 'icons/icon-192.png'];
self.addEventListener('install', e => {e.waitUntil(caches.open(C).then(c => c.addAll(SHELL))); self.skipWaiting()});
self.addEventListener('activate', e => {e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k))))); self.clients.claim()});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  // the Firebase SDK (login) is cached too, so a signed-in phone still opens offline
  const fb = u.origin === 'https://www.gstatic.com' && u.pathname.startsWith('/firebasejs/');
  if (e.request.method !== 'GET' || (u.origin !== location.origin && !fb)) return;
  e.respondWith(fetch(e.request).then(r => {const copy = r.clone(); caches.open(C).then(c => c.put(e.request, copy)); return r}).catch(() => caches.match(e.request)));
});
