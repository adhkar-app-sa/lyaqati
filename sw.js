// Healthy PWA service worker.
const CACHE = 'healthy-pwa-v6';
const PRECACHE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './hx-slr.webp', './hx-qs.webp', './hx-heel.webp', './hx-bridge.webp', './hx-ham.webp', './hx-sts.webp'];

self.addEventListener('install', (e) => {
    e.waitUntil(caches.open(CACHE).then((c) => Promise.all(PRECACHE.map((u) => fetch(new Request(u, { cache: 'reload' })).then((r) => { if (!r.ok) throw new Error(u); return c.put(u, r); })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
            .then(() => self.clients.claim())
    );
});
self.addEventListener('fetch', (e) => {
    let url;
    try { url = new URL(e.request.url); } catch { return; }
    if (url.origin !== location.origin) return;
    if (e.request.mode === 'navigate') {
        e.respondWith(
            fetch(e.request, { cache: 'no-cache' }).then((r) => {
                if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
                return r;
            }).catch(() => caches.match(e.request).then((hit) => hit || caches.match('./index.html')))
        );
        return;
    }
    e.respondWith(
        caches.match(e.request).then((hit) => hit || fetch(e.request).then((r) => {
            if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
            return r;
        }).catch(() => caches.match(e.request)))
    );
});
