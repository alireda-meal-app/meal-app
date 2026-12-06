/* Service worker for the family meal app.
   - Opens offline: the app shell, account.js and the CDN libraries are cached.
   - /api/ calls are never cached (they always go to the network). */
var CACHE = 'mk-shell-v2';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});
function putCache(req, res) {
  if (!res || !(res.ok || res.type === 'opaque')) return res;
  var copy = res.clone();
  caches.open(CACHE).then(function (c) { c.put(req, copy); }).catch(function () {});
  return res;
}
self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin === self.location.origin) {
    if (url.pathname.indexOf('/api/') === 0 || url.pathname === '/sw.js') return; // دايماً من النت
    var key = req.mode === 'navigate' ? new Request('/') : req;
    event.respondWith(
      fetch(req).then(function (res) { return putCache(key, res); }).catch(function () {
        return caches.match(key).then(function (hit) { return hit || Response.error(); });
      })
    );
    return;
  }
  // مكتبات خارجية (تصميم، أيقونات، خطوط): من الكاش الأول وتتحدث في الخلفية
  event.respondWith(
    caches.match(req).then(function (hit) {
      var net = fetch(req).then(function (res) { return putCache(req, res); }).catch(function () { return hit; });
      return hit || net;
    })
  );
});

// ---- إشعارات الويب ----
self.addEventListener('push', function (event) {
  var data = { title: 'نطبخ إيه النهارده؟', body: 'فيه جديد في غرفة العيلة', url: '/' };
  try { if (event.data) data = Object.assign(data, event.data.json()); } catch (e) {}
  event.waitUntil(Promise.all([
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: '/icons/icon-192.png',
      badge: '/icons/icon-192.png',
      dir: 'rtl',
      lang: 'ar',
      data: { url: data.url || '/' }
    }),
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
      list.forEach(function (c) { try { c.postMessage({ type: 'mk-push-received', body: data.body }); } catch (e) {} });
    })
  ]));
});
self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) { if ('focus' in list[i]) return list[i].focus(); }
    if (self.clients.openWindow) return self.clients.openWindow('/');
  }));
});
