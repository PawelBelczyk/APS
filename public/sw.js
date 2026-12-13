const CACHE_NAME = "akademia-aps-shell-v4";
const CACHE_PREFIX = "akademia-aps-shell-";
const APP_BASE = new URL("./", self.registration.scope);
const APP_ROOT = APP_BASE.pathname;
const INDEX_URL = new URL("index.html", APP_BASE).pathname;
const MANIFEST_URL = new URL("manifest.webmanifest", APP_BASE).pathname;
const ICON_URL = new URL("icons/aps.svg", APP_BASE).pathname;
const APP_SHELL = [APP_ROOT, INDEX_URL, MANIFEST_URL, ICON_URL];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
          .map((key) => caches.delete(key)),
      ),
    ),
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  if (request.mode === "navigate" && url.pathname.startsWith(APP_ROOT)) {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request);
          if (response.ok) {
            const cache = await caches.open(CACHE_NAME);
            await cache.put(APP_ROOT, response.clone());
          }
          return response;
        } catch {
          return (await caches.match(APP_ROOT)) || (await caches.match(INDEX_URL));
        }
      })(),
    );
    return;
  }

  const isAppAsset = ["script", "style", "image", "font", "worker"].includes(request.destination);
  if (!isAppAsset || !url.pathname.startsWith(APP_ROOT)) return;

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const response = await fetch(request);
        if (response.ok) await cache.put(request, response.clone());
        return response;
      } catch {
        const cached = await cache.match(request);
        if (cached) return cached;
        throw new Error("Ten zasób nie jest dostępny offline.");
      }
    })(),
  );
});
