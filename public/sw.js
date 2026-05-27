// public/sw.js
self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  // يترك فارغاً لضمان عمل التثبيت دون تعقيد الكاش محلياً أثناء التطوير
});