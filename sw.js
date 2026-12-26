// Keeps the program's own files on the device so it opens without internet. Only these files are kept, never file data.
const SURUM = "768624817b";
const KUTU = "eksper-" + SURUM;
const DOSYALAR = ["panel.html", "manifest.webmanifest", "fonts/google-sans.css", "fonts/GoogleSans-Regular.ttf", "fonts/GoogleSans-Medium.ttf", "fonts/GoogleSans-Bold.ttf", "ikon/icon-192-navy.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(KUTU).then((c) => c.addAll(DOSYALAR.map((d) => new Request(d, { cache: "reload" })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith("eksper-") && x !== KUTU).map((x) => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || !DOSYALAR.some((d) => new URL(d, self.registration.scope).pathname === u.pathname)) return;
  // network first and past the browser's own 10-minute copy, so a new version shows at once; the kept copy only when there is no connection
  e.respondWith(fetch(e.request.url, { cache: "no-cache", credentials: "same-origin" }).catch(() => caches.match(e.request, { ignoreSearch: true, cacheName: KUTU })));
});
