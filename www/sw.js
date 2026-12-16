// App shell cached for offline use. Only this site's own files and Google Fonts are cached:
// Firestore, sign-in and other API calls always go to the network (backend.js keeps its own content cache).
const V = 'cc-v14';
const SHELL = ['./', 'index.html', 'app.js', 'backend.js', 'account.js', 'onboard.js', 'onboard.css', 'onboard-early.js', 'eligibility.js', 'colleges-india.js', 'josaa2025.js', 'firebase.js', 'directory.js', 'quiz.js', 'dir/index.json', 'manifest.json', 'icon-192.png', 'icon-512.png'];
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  const own = u.origin === self.location.origin && !u.pathname.startsWith('/__/'); // /__/ is Firebase's sign-in handler
  if (e.request.method !== 'GET' || !(own || FONT_HOSTS.includes(u.hostname))) return;
  // network first (fresh when online), cache fallback (offline)
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(V).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(m => m || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
