// Guarda a página no aparelho. Abre a cópia salva na hora e busca a versão nova para a próxima visita.
const C='comparador-1',F=['./','manifest.webmanifest','icone-180.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('comparador-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const k=r.mode==='navigate'?'./':r.url;
 const net=fetch(r.url,{cache:'no-cache'}).then(async s=>{if(s.ok&&!s.redirected)await(await caches.open(C)).put(k,s.clone());return s});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(caches.open(C).then(c=>c.match(k)).then(s=>s||net));
});
