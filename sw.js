const CACHE_NAME = 'travel-expense-v1';
const ASSETS = ['./', './index.html', './manifest.json'];

// 安裝時將網頁核心檔案存入本機快取
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

// 啟動時清除舊版本快取
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// 攔截請求：非 API 請求優先讀取快取，離線時也能秒開網頁
self.addEventListener('fetch', (e) => {
  if (e.request.url.includes('script.google.com')) return; // Google API 不快取，交由前端佇列處理
  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request))
  );
});
