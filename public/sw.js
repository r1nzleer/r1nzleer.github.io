// El blog anterior guardaba sus páginas en el navegador de cada visita y las seguía mostrando.
// Este archivo ocupa el lugar del suyo: borra esas copias, se desinstala y recarga la página.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const nombre of await caches.keys()) await caches.delete(nombre);
  await self.clients.claim();
  await self.registration.unregister();
  for (const pagina of await self.clients.matchAll({ type: 'window' })) pagina.navigate(pagina.url).catch(() => {});
})()));
