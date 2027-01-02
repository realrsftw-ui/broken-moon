// Keeps a copy of the game on the device: starts fast and works offline. The page itself is always asked for first, so updates come at the next start.
const CORE = ["./","app.208e45297b.js","style.367649adbb.css","alegreya-sans-latin-500-normal.woff2","alegreya-sans-latin-700-normal.woff2","alegreya-sans-latin-800-normal.woff2","marcellus-latin-400-normal.woff2"], MEDIA = 'f/677c4b591d/', at = x => new URL(x, registration.scope).href, KEEP = CORE.map(at);
addEventListener('install', e => e.waitUntil(caches.open('bm-test').then(c => c.addAll(CORE)).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil((async () => { const c = await caches.open('bm-test'); for (const r of await c.keys()) if (!KEEP.includes(r.url) && !r.url.startsWith(at(MEDIA))) await c.delete(r); await clients.claim(); })()));
addEventListener('fetch', e => { const r = e.request, u = r.url.split(/[?#]/)[0]; if (r.method !== 'GET' || !u.startsWith(registration.scope)) return; // the test version beside it looks after itself
  if (r.mode === 'navigate') return e.respondWith((async () => { const c = await caches.open('bm-test'), old = await c.match(at('./')), net = fetch(r).then(a => { if (a.ok) e.waitUntil(c.put(at('./'), a.clone())); return a; });
    return old ? Promise.race([net.then(a => a.ok ? a : old.clone(), () => old.clone()), new Promise(ok => setTimeout(() => ok(old.clone()), 4000))]) : net; })());
  if (!KEEP.includes(u) && !u.startsWith(at('f/')) && !/\/(app|style)\.[0-9a-f]{10}\./.test(u)) return;
  e.respondWith((async () => { const c = await caches.open('bm-test'), had = await c.match(u); if (had) return had; const a = await fetch(r); if (a.ok) { const b = a.clone(); e.waitUntil(c.put(u, b).catch(() => {})); } return a; })()); });
