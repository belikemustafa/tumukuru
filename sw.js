/* ==========================================================================
   TUMAKURU — Offline-First PWA Service Worker
   Caches app shell + last fetched Open-Meteo weather & live news JSON
   ========================================================================== */

const SHELL_CACHE = 'tumakuru-shell-v4';
const DATA_CACHE = 'tumakuru-data-v4';

const SHELL_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './styles/main.css',
  './scripts/i18n.js',
  './scripts/data.js',
  './scripts/weather.js',
  './scripts/news.js',
  './scripts/map.js',
  './scripts/app.js',
  './data/live-news.json',
  './assets/icon.svg',
  './assets/tumakuru-hero.jpg',
  './assets/tumakuru-food.jpg',
  './assets/tumakuru-madhugiri.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) => cache.addAll(SHELL_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k !== SHELL_CACHE && k !== DATA_CACHE)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Network-first with cache fallback for live Open-Meteo weather & news data
  const isLiveData =
    url.hostname.includes('open-meteo.com') ||
    url.pathname.endsWith('live-news.json');

  if (isLiveData) {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(DATA_CACHE).then((cache) => cache.put(request, copy));
          }
          return res;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  // Stale-while-revalidate for same-origin app shell assets
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(request).then((cached) => {
        const networkFetch = fetch(request)
          .then((res) => {
            if (res && res.ok) {
              const copy = res.clone();
              caches.open(SHELL_CACHE).then((cache) => cache.put(request, copy));
            }
            return res;
          })
          .catch(() => cached);

        return cached || networkFetch;
      })
    );
  }
});
