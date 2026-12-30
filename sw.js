/* Offline cache for Fünf Timer (tobi375.github.io/fuenf-timer/).
   Several apps share the domain tobi375.github.io, and with it one cache storage.
   This worker therefore only ever touches caches whose name starts with its own prefix.
   For an update: upload the changed files and raise VERSION. */
const PREFIX = "fuenf-timer-gh-";
const VERSION = PREFIX + "v1";
const FONTS = PREFIX + "fonts";
const CORE = ["./", "./index.html", "./manifest.json", "./apple-touch-icon.png", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(VERSION).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys
        .filter((k) => k.startsWith(PREFIX) && k !== VERSION && k !== FONTS)
        .map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Google Fonts (only if a later version loads them): cache on first use.
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    event.respondWith(caches.open(FONTS).then((c) => c.match(req).then((hit) => hit ||
      fetch(req).then((res) => { if (res && (res.ok || res.type === "opaque")) c.put(req, res.clone()); return res; }))));
    return;
  }

  // Own files, only inside this app's folder: answer from the cache at once, refresh in the background.
  const scope = new URL(self.registration.scope);
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  const key = req.mode === "navigate" ? "./index.html" : req;
  event.respondWith(caches.open(VERSION).then((c) => c.match(key, { ignoreSearch: true }).then((hit) => {
    const fresh = fetch(req).then((res) => { if (res && res.ok) c.put(key, res.clone()); return res; }).catch(() => hit);
    if (hit) { event.waitUntil(fresh.catch(() => {})); return hit; }
    return fresh;
  })));
});
