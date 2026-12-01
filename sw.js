self.addEventListener('install',function(e){self.skipWaiting();});
self.addEventListener('activate',function(e){
e.waitUntil(caches.keys().then(function(k){return Promise.all(k.map(function(x){return caches.delete(x);}));}).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
if(e.request.method!=='GET')return;
e.respondWith(fetch(e.request).then(function(r){
var c=r.clone();caches.open('ts-v2').then(function(ch){ch.put(e.request,c);});return r;
}).catch(function(){return caches.match(e.request);}));
});
