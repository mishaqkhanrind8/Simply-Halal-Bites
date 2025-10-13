const CACHE_NAME = "my-pwa-cache-v2"; // Increment version to refresh cache
const OFFLINE_URL = "/offline.html";  // Fallback page when offline

// Files to pre-cache
const ASSETS_TO_CACHE = [
  "/",
  "/index.html",
  "/styles.css",
  "/script.js",
  "/assets/android-chrome-192x192.png",
  "/assets/android-chrome-512x512.png",
  OFFLINE_URL,
];

// INSTALL: Cache essential files
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ASSETS_TO_CACHE))
      .catch(err => console.error("Failed to cache assets:", err))
  );
  self.skipWaiting(); // Activate new SW immediately
});

// ACTIVATE: Remove old caches
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim(); // Take control of open pages
});

// FETCH: Offline-first strategy
self.addEventListener("fetch", event => {
  // Ignore requests like Chrome extensions or devtools
  if (event.request.url.startsWith("chrome-extension://")) return;

  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      if (cachedResponse) return cachedResponse; // Serve from cache

      // Try fetching from network
      return fetch(event.request)
        .then(response => {
          // Cache valid GET responses only
          if (!response || response.status !== 200 || response.type !== "basic") {
            return response;
          }
          const responseToCache = response.clone();
          caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, responseToCache);
          });
          return response;
        })
        .catch(() => {
          // Offline fallback for navigation requests
          if (event.request.mode === "navigate") {
            return caches.match(OFFLINE_URL);
          }
        });
    })
  );
});
