const key='spring-schedule-7d7020c8e4d55496';
const files=['./game.html','./game.webmanifest','./game-icon.svg'];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(key).then(cache=>cache.addAll(files.map(url=>new Request(url,{cache:'reload'})))));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(name=>name.startsWith('spring-schedule-')&&name!==key)
    .map(name=>caches.delete(name)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  const address=new URL(event.request.url);
  if(address.origin!==self.location.origin)return;
  const entry=files.find(file=>new URL(file,self.registration.scope).pathname===address.pathname);
  const main=event.request.mode==='navigate'&&address.pathname===new URL('./',self.registration.scope).pathname;
  if(!entry&&!main)return;
  event.respondWith(caches.open(key).then(cache=>cache.match(main?'./game.html':entry))
    .then(response=>response??fetch(event.request)));
});
