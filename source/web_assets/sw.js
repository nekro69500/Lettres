/* Lettres : fonctionnement hors ligne. VERSION est remplacée à chaque publication. */
const VERSION = '__VERSION__';
const CACHE = 'lettres-' + VERSION;
const ESSENTIEL = ['./', './index.html', './manifest.webmanifest', './icone-192.png', './icone-512.png',
  './fond-noel.jpg', './fond-bois.jpg', './fond-jardin.jpg', './fond-mer.jpg', './fond-provence.jpg', './fond-nuit.jpg'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ESSENTIEL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('lettres-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;   // Firebase, liens externes : réseau direct
  if (u.pathname.endsWith('.mp3')) return;                                  // musiques : lues en flux
  e.respondWith(caches.open(CACHE).then(async c => {
    const enCache = await c.match(e.request, { ignoreSearch: true });
    const reseau = fetch(e.request).then(r => { if (r.ok && r.status === 200) c.put(e.request, r.clone()); return r; }).catch(() => enCache);
    return enCache || reseau;   // d'abord le cache (rapide, hors ligne), mise à jour en arrière-plan
  }));
});
