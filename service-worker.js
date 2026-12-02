const CACHE_NAME = 'little-creek-mbc-v2';
const APP_FILES = [
  './', './index.html', './about.html', './staff.html', './vision.html',
  './what-we-believe.html', './focus-students.html', './creek-kidz.html',
  './calendar.html', './sermons.html', './manifest.webmanifest',
  './assets/little-creek-logo.png', './assets/app-icon-192.png', './assets/app-icon-512.png',
  './assets/church-homepage.jpg', './assets/focus-students-logo.png',
  './assets/creek-kidz-logo.png', './assets/jason-howard.jpg',
  './assets/know-grow-go-vision-banners.png', './assets/vision-know.jpg',
  './assets/vision-grow.jpg', './assets/vision-go.jpg'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_FILES.map(path => new URL(path, self.registration.scope).toString()))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(fetch(request).then(response => {
    if (response && response.status === 200 && response.type === 'basic') {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
    }
    return response;
  }).catch(() => caches.match(request).then(cached => cached || (request.mode === 'navigate' ? caches.match(new URL('./index.html', self.registration.scope).toString()) : undefined))));
});
