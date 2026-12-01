self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>self.clients.claim());
self.addEventListener('message',e=>{const d=e.data||{};if(d.type==='NOTIFY'){self.registration.showNotification(d.title,{body:d.body,tag:d.tag,requireInteraction:false})}});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(cs=>cs.length?cs[0].focus():self.clients.openWindow('./')))});
