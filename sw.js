// Healthy PWA service worker.
const CACHE = 'healthy-pwa-v20';
const PRECACHE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './hx-slr.webp', './hx-qs.webp', './hx-heel.webp', './hx-bridge.webp', './hx-ham.webp', './hx-sts.webp', './hy-slr.webp', './hy-qs.webp', './hy-heel.webp', './hy-bridge.webp', './hy-ham.webp', './hy-sts.webp', './hz-slr-mid.webp', './hz-heel-mid.webp', './hz-bridge-mid.webp', './hz-ham-mid.webp', './hz-sts-mid.webp', './hz-sts-end.webp', './hx-clam.webp', './hx-sideleg.webp', './hx-wallsit.webp', './hx-calf.webp', './hx-kext.webp', './hx-stepup.webp', './hy-clam.webp', './hy-sideleg.webp', './hy-wallsit.webp', './hy-calf.webp', './hy-kext.webp', './hy-stepup.webp', './hz-clam-mid.webp', './hz-sideleg-mid.webp', './hz-wallsit-mid.webp', './hz-calf-mid.webp', './hz-kext-mid.webp', './hz-stepup-mid.webp', './hy-hipab.webp', './hz-hipab-mid.webp', './hx-hipab.webp', './hy-hcurl.webp', './hz-hcurl-mid.webp', './hx-hcurl.webp', './hy-wpush.webp', './hz-wpush-mid.webp', './hx-wpush.webp', './hy-press.webp', './hz-press-mid.webp', './hx-press.webp', './hy-curl.webp', './hz-curl-mid.webp', './hx-curl.webp', './hy-sback.webp', './hz-sback-mid.webp', './hx-sback.webp', './hy-ptilt.webp', './hz-ptilt-mid.webp', './hx-ptilt.webp', './hy-dbug.webp', './hx-dbug.webp'];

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
    if (e.request.method !== 'GET' || url.origin !== location.origin) return;
    if (e.request.mode === 'navigate') {
        e.respondWith(
            caches.match('./index.html').then((hit) => {
                const net = fetch(e.request, { cache: 'no-cache' }).then((r) => {
                    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put('./index.html', copy)); }
                    return r;
                });
                if (hit) { net.catch(() => {}); return hit; }
                return net;
            })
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
