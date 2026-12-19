self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', function (event) {
  // Jangan cache/cegat request lintas domain (Google Apps Script & CDN)
  if (event.request.url.indexOf(self.location.origin) !== 0) {
    return;
  }

  event.respondWith(
    fetch(event.request).catch(function () {
      return new Response(
        'Koneksi internet terputus. Periksa jaringan Anda lalu muat ulang aplikasi.',
        {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        }
      );
    })
  );
});