self.addEventListener('install', e => {
  console.log('Service Worker Installed');
});

self.addEventListener('fetch', e => {
  // optional caching logic
});