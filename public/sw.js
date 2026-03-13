self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('push', (event) => {
  const data = event.data ? event.data.json() : { title: 'Campus Cafe', body: 'New order', url: '/admin/orders' };
  event.waitUntil(
    self.registration.showNotification(data.title || 'Campus Cafe', {
      body: data.body,
      tag: data.tag || 'campus-cafe-order',
      data: { url: data.url || '/admin/orders' },
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = event.notification?.data?.url || '/admin/orders';
  event.waitUntil(clients.openWindow(targetUrl));
});
