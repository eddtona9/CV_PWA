// Service Worker para CVV
const CACHE_NAME = "cvv-cache-v1";

// Archivos a cachear
const urlsToCache = [
  "./",
  "./landing.html",
  "./styles.css",
  "./img/avatar.png",
  "./img/avatar512.png",
  "./img/avatar384.png",
  "./img/avatar256.png",
  "./img/avatar192.png",
  "./img/avatar144.png",
  "./img/avatar128.png",
  "./img/avatar64.png",
  "./img/avatar32.png",
  "./img/avatar16.png",
  "./img/ccl.png",
  "./img/enlace.png",
  "./main.js",
];

// Escuchar el evento de instalación del Service Worker
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => {
        return cache.addAll(urlsToCache).then(() => {
          self.skipWaiting();
        });
      })
      .catch((err) => console.log("Error al cachear archivos: ", err)),
  );
});

// Escuchar el evento de fetch para servir los archivos cacheados
self.addEventListener("activate", (e) => {
  const cacheWhitelist = [CACHE_NAME];
  e.waitUntil(
    caches
      .keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheWhitelist.indexOf(cacheName) === -1) {
              return caches.delete(cacheName);
            }
          }),
        );
      })

      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => {
      if (response) {
        return response;
      }
      return fetch(e.request);
    }),
  );
});
