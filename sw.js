self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('push',event=>{
 let message={title:'Тандем',body:'В вашем доме есть новости.',tag:'home'};
 try{if(event.data)message={...message,...event.data.json()};}catch{}
 const icon=new URL('apple-icon.png',self.registration.scope).href;
 event.waitUntil(self.registration.showNotification(message.title,{body:message.body,icon,badge:icon,tag:message.tag}));
});
self.addEventListener('notificationclick',event=>{event.notification.close();event.waitUntil((async()=>{const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});for(const client of windows){if(client.url.startsWith(self.registration.scope)){await client.focus();client.postMessage({type:'refresh'});return;}}await self.clients.openWindow(self.registration.scope);})());});

