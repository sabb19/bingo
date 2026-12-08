// La vecchia app (Supabase) è stata spostata su https://bingo.santaofficina.workers.dev/
// Questo service worker cancella la vecchia cache e si toglie da solo.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.map(x=>caches.delete(x)))).then(()=>self.registration.unregister()).then(()=>self.clients.matchAll()).then(cs=>cs.forEach(c=>c.navigate("https://bingo.santaofficina.workers.dev/"))))});
