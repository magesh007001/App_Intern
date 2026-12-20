// Service worker for the fictional Campus Pocket Timetable.
// It keeps copies of the app's own files so the app can open with the network off.
// It never stores personal data. It runs only on http://127.0.0.1 (via serve.py) or on HTTPS.
// After any edit to this file, change CACHE_NAME (for example to v2) and reload the page twice.
const CACHE_NAME = 'campus-pocket-v1';

// Every file the app needs to open offline, relative to this file.
// './' is the address the app starts from (start_url); './index.html' is the same page by its file name.
// The page also loads app.js, links manifest.json, and uses the two icons.
const APP_FILES = [
  './',
  './index.html',
  './app.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_FILES))
      .then(() => console.log('[sw] cached ' + APP_FILES.length + ' files in ' + CACHE_NAME))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(names => Promise.all(names.filter(name => name !== CACHE_NAME).map(name => caches.delete(name))))
      .then(() => self.clients.claim())
  );
});

// Cache first, then network: a cached copy answers even when the network is off.
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request)));
});
