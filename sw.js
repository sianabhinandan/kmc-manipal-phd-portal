const CACHE_NAME = "kmc-phd-portal-v1";
const ASSETS = ["./", "./index.html", "./manifest.json", "./kmc-logo.jpg", "./mahe-logo.jpg"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
