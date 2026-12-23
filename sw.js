var CACHE_NAME = "sangam-qt-pages-v2";
var ASSETS = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE_NAME).then(function (c) {
      return c.addAll(ASSETS);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (ks) {
      return Promise.all(
        ks
          .filter(function (k) { return k !== CACHE_NAME; })
          .map(function (k) { return caches.delete(k); })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener("fetch", function (e) {
  var u = new URL(e.request.url);
  if (u.origin !== self.location.origin || e.request.method !== "GET") return;

  var isFreshTarget =
    e.request.mode === "navigate" ||
    u.pathname.endsWith("/") ||
    u.pathname.endsWith("/index.html") ||
    u.pathname.endsWith("/readings.json");

  var fetchReq = isFreshTarget
    ? new Request(e.request.url, { cache: "no-cache" })
    : e.request;

  e.respondWith(
    fetch(fetchReq)
      .then(function (r) {
        if (r && r.status === 200) {
          var copy = r.clone();
          caches.open(CACHE_NAME).then(function (c) { c.put(e.request, copy); });
        }
        return r;
      })
      .catch(function () {
        return caches.match(e.request);
      })
  );
});
