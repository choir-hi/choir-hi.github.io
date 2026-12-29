// Data tidak disimpan di HP; hanya menampilkan pesan ramah saat offline.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response(
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width"><p style="font:18px system-ui;text-align:center;margin-top:40vh">Kamu sedang offline. Sambungkan internet lalu buka lagi.</p>',
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
