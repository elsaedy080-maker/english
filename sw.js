// Keeps the app usable with no connection: newest files when online, saved copy when offline.
const CACHE = 'english-line-1', FILES = ['./', 'index.html', 'ngsl.js', 'stories.js', 'basics.js', 'level1.js', 'icon.png'];
const FONTS = ['https://fonts.googleapis.com', 'https://fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
// The page stores the big voice packs itself; drop any copy an older version of this file made.
self.addEventListener('activate', e => e.waitUntil(caches.open(CACHE).then(async c => { for (const k of await c.keys()) if (/voice-\d+\.bin/.test(k.url)) await c.delete(k); }).then(() => self.clients.claim())));

async function own(req) {
  const c = await caches.open(CACHE), old = await c.match(req, { ignoreSearch: true });
  const net = fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; });
  if (!old) return net;
  net.catch(() => {});
  // On a weak connection use the saved copy after 3 seconds.
  const slow = new Promise(r => setTimeout(r, 3000, old.clone()));
  return Promise.race([net.then(r => r.ok ? r : old, () => old), slow]);
}
async function font(req) {
  const c = await caches.open(CACHE), old = await c.match(req);
  if (old) return old;
  const r = await fetch(req);
  if (r.ok || r.type === 'opaque') c.put(req, r.clone());
  return r;
}
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const o = new URL(e.request.url).origin;
  if (/voice-\d+\.bin/.test(e.request.url)) return;
  if (o === self.location.origin) e.respondWith(own(e.request));
  else if (FONTS.includes(o)) e.respondWith(font(e.request));
});
