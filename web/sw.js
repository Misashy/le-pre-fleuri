// V38 · Le Pré Fleuri hors connexion.
// La page est demandée d'abord au réseau (pour recevoir les mises à jour), sinon prise dans le cache.
// Les fichiers versionnés (?v=) et les images sont servis depuis le cache puis rafraîchis en arrière-plan.
// Les appels /api/ ne sont jamais mis en cache.
const CACHE='pre-fleuri-v38'
self.addEventListener('install',e=>{
 e.waitUntil((async()=>{
  const cache=await caches.open(CACHE)
  const res=await fetch('./',{cache:'no-store'})
  await cache.put('./',res.clone())
  const html=await res.text()
  const list=[...html.matchAll(/(?:src|href)="([^"#:]+\.(?:js|css|webp|png|webmanifest)(?:\?v=\d+)?)"/g)].map(m=>m[1])
  await Promise.allSettled([...new Set(list)].map(u=>cache.add(u)))
  self.skipWaiting()
 })())
})
self.addEventListener('activate',e=>{
 e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k!==CACHE&&k.startsWith('pre-fleuri-'))await caches.delete(k)
  await self.clients.claim()
 })())
})
// Après une mise à jour, on retire les fichiers des versions précédentes (?v= différent).
async function prune(cache,res){
 const v=(await res.text()).match(/\?v=(\d+)/)?.[1];if(!v)return
 for(const r of await cache.keys()){const m=r.url.match(/\?v=(\d+)/);if(m&&m[1]!==v)await cache.delete(r)}
}
self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url)
 if(req.method!=='GET'||url.origin!==location.origin||url.pathname.includes('/api/'))return
 if(req.mode==='navigate'){
  e.respondWith((async()=>{
   try{const res=await fetch(req);if(res.ok){const cache=await caches.open(CACHE);await cache.put('./',res.clone());e.waitUntil(prune(cache,res.clone()))}return res}
   catch{return (await caches.match('./'))||Response.error()}
  })())
  return
 }
 e.respondWith((async()=>{
  const cache=await caches.open(CACHE),hit=await cache.match(req)
  const fresh=fetch(req).then(res=>{if(res.ok)cache.put(req,res.clone());return res}).catch(()=>null)
  if(hit){e.waitUntil(fresh);return hit}
  return (await fresh)||Response.error()
 })())
})
