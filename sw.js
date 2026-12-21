// SWP CAD app: always the live website (PLANGEN works only online); a short offline note when there is no internet
const OFF = "/offline.html";
self.addEventListener("install", e => { e.waitUntil(caches.open("swp-offline-v1").then(c => c.add(OFF))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", e => {
  if (e.request.mode === "navigate")
    e.respondWith(fetch(e.request).catch(() => caches.match(OFF)));
});
