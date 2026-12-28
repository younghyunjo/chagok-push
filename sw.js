// 내용 없는 푸시를 받으면 정해진 문구를 보여주고, 누르면 회고를 연다.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (e) {
  e.waitUntil(self.registration.showNotification('차곡', { body: '오늘 가장 마음에 남은 일은 뭐예요?', tag: 'evening', icon: 'icon-192.png' }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(function (list) {
    if (!list.length) return self.clients.openWindow('./?go=1');
    list[0].postMessage('go');
    return list[0].focus();
  }));
});
