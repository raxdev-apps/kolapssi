/* Kolaps SI · service worker: igra deluje brez interneta in enkrat na dan opomni na dnevni izziv.
   Ob vsaki novi izdaji povečaj C, da igralci dobijo novo različico. */
const C = 'kolaps-4.0.0', S = 'stanje-kolaps';
const F = ['./', 'manifest.webmanifest', 'favicon.ico', 'icons/favicon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/badge-96.png', 'karta.webp', 'zima.webp', 'kamera.webp', 'kamere.js', 'road.webp', 'grass.webp'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting())));
// brišemo samo svoje stare različice: predpomnilnik si delijo vse igre na raxdevlab.com
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('kolaps-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
// skupni deli RAXDEV (prijava, denarnica, trgovina) gredo vedno iz omrežja; igra najprej s spleta, brez povezave iz shrambe
self.addEventListener('fetch', e => { if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const nova = () => fetch(e.request).then(r => { if (r.ok){ const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; });
  // zemljevidi so veliki in se med izdajami ne spreminjajo: najprej iz shrambe
  if (/\.(webp|mp3)$/.test(new URL(e.request.url).pathname)) return e.respondWith(caches.open(C).then(c => c.match(e.request)).then(r => r || nova()));
  e.respondWith(nova().catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('./') : Response.error())))); });
const obvesti = (n, b, u) => self.registration.showNotification(n, { body: b, icon: 'icons/icon-192.png', badge: 'icons/badge-96.png', lang: 'sl', tag: 'kolaps', data: { url: u } });
async function dnevni(){ const c = await caches.open(S), r = await c.match('stanje'); if (!r) return; const o = await r.json(), z = new Date(), d = z.toLocaleDateString('sv-SE', { timeZone: 'Europe/Ljubljana' }), h = +z.toLocaleString('en-GB', { timeZone: 'Europe/Ljubljana', hour: '2-digit', hour12: false });
  if (!o.on || o.done === d || o.last === d || h < 8 || h > 21) return;
  await c.put('stanje', new Response(JSON.stringify({ ...o, last: d }))); await obvesti(o.n || 'Slovenija spet stoji', o.b || 'Nov dnevni izziv je pripravljen.', './#dnevni'); }
self.addEventListener('periodicsync', e => { if (e.tag === 'kolaps-dnevni') e.waitUntil(dnevni()); });
self.addEventListener('notificationclick', e => { e.notification.close(); const u = new URL((e.notification.data || {}).url || './', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(a => { const w = a.find(q => q.url.startsWith(self.registration.scope)); return w ? w.navigate(u).then(q => (q || w).focus()) : self.clients.openWindow(u); })); });
