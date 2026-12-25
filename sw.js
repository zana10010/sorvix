/* ئەپەکە لە مۆبایلەکەدا هەڵدەگرێت با بەبێ ئینتەرنێت کار بکات.
   کاتێک ئینتەرنێت هەبێت، وەشانی نوێ وەردەگرێت. */
const CACHE = 'sorvix-projects-1.1-1798200000000';
const FILES = ['./', 'index.html', 'style.css', 'data.js', 'art.js', 'text.js', 'app.js', 'manifest.webmanifest',
  'fonts/kufi-arabic.woff2', 'fonts/lexend-latin.woff2', 'fonts/vazirmatn-arabic.woff2', 'fonts/vazirmatn-latin.woff2',
  'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('sorvix-projects-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
