/* Minimal service worker for the family meal app.
   It deliberately does NOT cache pages or API calls, so the app always
   loads fresh from the network and nothing about current behaviour changes.
   It exists so the app registers a service worker with a fetch handler,
   which browsers require for installability. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (event) { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;
  event.respondWith(fetch(event.request));
});
