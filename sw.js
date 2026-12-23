const C='planlife-5',F=['./','index.html','manifest.json','three.min.js','base.js','musica.js','criatura.js','editor.js','f1-gota.js','terra.js','f2-bicho.js','f3-aldeia.js','globo.js','f4-nacoes.js','f5-cosmos.js','extras.js','cenas.js','main.js','chango.woff2','baloo500.woff2','baloo700.woff2','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('planlife')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
