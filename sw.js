// Molekarium offline: newest page from the network, the last one seen when there is no connection
const C='molekarium-1',P=['./','manifest.webmanifest','ikona-192.png','ikona-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(P)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin)return;
 const nav=r.mode==='navigate',key=nav?'./':r;
 const net=fetch(nav?new Request(u.href,{cache:'no-cache'}):r).then(async o=>{if(o.ok&&(!nav||u.pathname==='/'))await(await caches.open(C)).put(key,o.clone());return o});
 const old=()=>caches.match(key);
 e.respondWith(nav?Promise.race([net,new Promise((_,n)=>setTimeout(n,8000))]).catch(async()=>await old()||net):net.catch(async()=>await old()||Response.error()));
 e.waitUntil(net.catch(()=>{}))});
