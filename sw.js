/* DeckLog service worker: lets the app open with no signal.
   The log data itself is kept offline by Firestore; this keeps the app's own files. */
const VERSION = 'decklog-v5';
const SHELL = [
  './',
  'index.html',
  'config.js',
  'qrcode.js',
  'manifest.webmanifest',
  'privacy.html',
  'icon-180.png',
  'icon-192.png',
  'icon-512.png',
  'https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js',
  'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth-compat.js',
  'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore-compat.js',
  'https://www.gstatic.com/firebasejs/10.14.1/firebase-app-check-compat.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {})))));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Never touch sign-in, database or AI traffic.
const PASS = /(firestore\.googleapis\.com|identitytoolkit|securetoken|firebaseinstallations|firebaseio\.com|\/__\/auth|workers\.dev|\/ask)/;

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || PASS.test(req.url)) return;
  const url = new URL(req.url);
  const own = url.origin === location.origin;
  const appFile = own && (req.mode === 'navigate' || /\/(index\.html|config\.js)?$/.test(url.pathname) || url.pathname.endsWith('config.js'));

  if (appFile) {
    // Network first so updates arrive straight away; the saved copy when there's no signal.
    e.respondWith(
      fetch(req, { cache: 'no-store' }).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req.mode === 'navigate' ? 'index.html' : req, copy)); }
        return res;
      }).catch(() => caches.match(req).then(r => r || caches.match('index.html')))
    );
    return;
  }

  // Firebase SDK, fonts and icons: saved copy first, refreshed in the background.
  if (own || /gstatic\.com|fonts\.googleapis\.com|fonts\.gstatic\.com/.test(url.host)) {
    e.respondWith(
      caches.match(req).then(hit => {
        const net = fetch(req).then(res => {
          if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
          return res;
        }).catch(() => hit);
        return hit || net;
      })
    );
  }
});
