const CACHE_NAME = 'calc-cache-v1';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './manifest.json',
  'https://cdn-icons-png.flaticon.com/512/564/564619.png'
];

// ফাইলগুলো ক্যাশ মেমোরিতে সেভ করা
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(ASSETS);
    })
  );
});

// অফলাইনে ক্যাশ থেকে ফাইল রিড করা (নেট ছাড়া চলার আসল ট্রিক)
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(cachedResponse => {
      return cachedResponse || fetch(e.request);
    })
  );
});