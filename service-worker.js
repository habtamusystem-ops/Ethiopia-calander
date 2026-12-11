const CACHE_NAME = 'eth-calendar-cache-v1';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './storage.js',
  './calendar.js',
  './holidays.js',
  './reminders.js',
  './script.js',
  './manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});