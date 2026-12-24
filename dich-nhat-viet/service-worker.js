// Mở app nhanh và khi mất mạng. Trang luôn ưu tiên bản mới; thư viện nặng trong lib/ chỉ tải một lần.
const CACHE = 'dich-nhat-viet-v13', LIB = 'dich-lib-1';
const FILES = ['./', './index.html', './manifest.json', './kho.json', './icon-192.png', './icon-512.png'];
const LIBS = ['ort.wasm.min.js', 'ort-wasm-simd-threaded.mjs', 'ort-wasm-simd-threaded.wasm', 'silero_vad.onnx'].map((f) => './lib/' + f);

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(FILES.map((f) => c.add(f).catch(() => {})))));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(
    ks.filter((k) => k.startsWith('dich-') && k !== CACHE && k !== LIB).map((k) => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  // Không động tới các lệnh gọi Gemini
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const keep = (name) => (r) => {
    if (r.ok) { const copy = r.clone(); caches.open(name).then((c) => c.put(e.request, copy)); }
    return r;
  };
  if (LIBS.some((f) => url.pathname.endsWith(f.slice(1)))) {
    e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).then(keep(LIB))));
    return;
  }
  e.respondWith(fetch(e.request).then(keep(CACHE))
    .catch(() => caches.match(e.request).then((r) => r || caches.match('./index.html'))));
});
