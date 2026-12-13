const C="mi-caddie-v3";
self.addEventListener("install",e=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.map(k=>caches.delete(k))))));
self.addEventListener("fetch",e=>e.respondWith(fetch(e.request).catch(()=>caches.match(e.request))));
self.addEventListener("push",e=>{let d={title:"Mi Caddie",body:"Tienes novedades"};try{d={...d,...e.data.json()}}catch(_){if(e.data)d.body=e.data.text()}
e.waitUntil(self.registration.showNotification(d.title,{body:d.body,icon:"icon.png",badge:"icon.png"}))});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.openWindow("./"))});
