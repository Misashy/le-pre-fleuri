// V66 · Événements (niveau 9) : un concours de 3 jours qui change tout seul, 6 thèmes en boucle (cycle de 18 jours).
// Chaque thème compte une action (récoltes, produits d'atelier, commandes, œufs, ventes, ou tout à la fois) ;
// 3 paliers : ruban de bronze, d'argent et d'or. Petite pastille sous la quête, fenêtre depuis la pastille ou Monde → Événement.
// Indépendant des fêtes de saison (fete20.js). Sauvegarde : s.ev66={k:numéro du concours,p:points,got:[paliers pris],rib:[bronze,argent,or]}.
// Dessins : planches evenements-1 et evenements-2 (PROMPTS2.md §11) ; tant qu'elles ne sont pas là, des émojis (ART66=false).
// Chargé après monde65.js.

const ART66=true
const evs66=[
 {n:'La grande moisson',e:'🌾',a:'v66_moisson',col:'#e0a83a',how:'Chaque champ récolté',on:{harvest:1}},
 {n:'La foire des artisans',e:'🧺',a:'v66_artisans',col:'#b86b3a',how:'Chaque produit d’atelier récupéré',on:{lot:1}},
 {n:'La course aux livraisons',e:'🚚',a:'v66_livraisons',col:'#3f8ac8',how:'Chaque commande livrée (camion, tableau, villageois)',on:{order:4}},
 {n:'La fête du poulailler',e:'🥚',a:'v66_poulailler',col:'#e88aa0',how:'Chaque œuf ramassé',on:{egg:1}},
 {n:'Le marché des producteurs',e:'🏪',a:'v66_marche',col:'#5aa33a',how:'Chaque produit vendu',on:{sell:1}},
 {n:'Le concours agricole',e:'🏆',a:'v66_concours',col:'#8a5ab0',how:'Récoltes, produits d’atelier et commandes',on:{harvest:1,lot:1,order:3}}]
const day66=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/86400000)
const num66=()=>Math.floor(day66()/3)
const cur66=()=>evs66[num66()%evs66.length]
const end66=()=>new Date((num66()+1)*3*86400000+new Date().getTimezoneOffset()*60000)
function ev66(){
 let e=s.ev66
 if(!e||typeof e!=='object')e=s.ev66={k:-1,p:0,got:[],rib:[0,0,0]}
 if(e.k!==num66()){e.k=num66();e.p=0;e.got=[];e.lv=levelNow()}
 return e
}
// paliers selon le niveau au début du concours
const goals66=()=>{const L=Math.max(9,ev66().lv||levelNow()),f=1+L/25;return [40,120,260].map(v=>Math.round(v*f/5)*5)}
const prize66=i=>{const L=Math.max(9,ev66().lv||levelNow());return [{c:40*L},{c:60*L,g:3},{c:100*L,g:8,box:1}][i]}
const ribbon66=['🥉','🥈','🥇'],ribName66=['Ruban de bronze','Ruban d’argent','Ruban d’or'],ribArt66=['v66_bronze','v66_argent','v66_or']
const pic66=(a,e,cls)=>ART66?'<img class="'+(cls||'')+'" src="'+a+'.webp" alt="">':'<span class="'+(cls||'')+' em66">'+e+'</span>'

function add66(kind,n){
 if(levelNow()<9)return
 const v=cur66().on[kind];if(!v)return
 const e=ev66(),g=goals66(),before=e.p;e.p+=v*n
 const crossed=g.findIndex(x=>before<x&&e.p>=x)
 if(crossed>=0){note(ribbon66[crossed]+' '+ribName66[crossed]+' à recevoir · '+cur66().n);pill66()}
 else if(Math.floor(before/10)!==Math.floor(e.p/10))pill66()
}
const progress0_66=progress
progress=function(event,n=1){const r=progress0_66(event,n);add66(event,n);return r}
const takeLot0_66=takeLot
takeLot=function(m){
 const a=s.works[shopIndex(active)],n=a?.jobs.length,j=a?.jobs[m],r=takeLot0_66.apply(this,arguments)
 if(a&&j&&a.jobs.length<n)add66('lot',j.n||1)
 return r
}
function take66(i){
 const e=ev66();if(e.got.includes(i)||e.p<goals66()[i])return
 const r=prize66(i);e.got.push(i);e.rib[i]++
 if(r.c)s.money+=r.c;if(r.g)earn53(r.g,ribName66[i])
 let box=''
 if(r.box&&typeof pick65==='function'){const ids=pick65(3);ids.forEach(id=>s.stock[id]+=3);box=' · '+ids.map(id=>'3 '+names[id]).join(' · ')}
 if(typeof jingle40==='function')jingle40([67,71,74,79,0,76,79,83],.1)
 change(ribbon66[i]+' '+ribName66[i]+' · +'+r.c+' pièces'+(r.g?' · +'+r.g+' 💎':'')+box,10+i*15);panel('ev66');pill66()
}
function fmtLeft66(){const ms=end66()-Date.now(),h=Math.floor(ms/3600000),d=Math.floor(h/24);return d?d+' j '+(h%24)+' h':h+' h '+Math.floor(ms%3600000/60000)+' min'}

// ---------- Fenêtre ----------
const panel0_66=panel
panel=function(m){
 if(m!=='ev66')return panel0_66(m)
 if(levelNow()<9)return note('🔒 Niveau 9')
 panel0_66('gift');mode='ev66'
 const v=cur66(),e=ev66(),g=goals66(),nx=evs66[(num66()+1)%evs66.length]
 let h='<button aria-label="Fermer" onclick="closePanel()" class="close wood">×</button><h2>Événement</h2>'+(ART66?'<img class="fan66" src="v66_fanions.webp" alt="">':'')+
  '<div class="head66" style="--c66:'+v.col+'">'+pic66(v.a,v.e,'big66')+'<div><b>'+v.n+'</b><small>Encore '+fmtLeft66()+' · Points : '+v.how.charAt(0).toLowerCase()+v.how.slice(1)+'</small></div><strong>'+e.p+' pts</strong></div>'+
  '<div class="bar66"><i style="width:'+Math.min(100,Math.round(100*e.p/g[2]))+'%"></i>'+g.map((x,i)=>'<em style="left:'+Math.round(100*x/g[2])+'%">'+ribbon66[i]+'</em>').join('')+'</div>'+
  '<div class="tiers66">'+g.map((x,i)=>{const r=prize66(i),ok=e.p>=x,got=e.got.includes(i)
   return '<div class="tier66'+(ok&&!got?' ready66':'')+(got?' got66':'')+'">'+pic66(ribArt66[i],ribbon66[i],'rib66')+'<b>'+ribName66[i]+'</b><small>'+x+' points</small><p>'+r.c+' pièces'+(r.g?' · '+r.g+' 💎':'')+(r.box?' · coffre':'')+'</p>'+
    (got?'<span class="done66">✓ Reçu</span>':btn(ok?'Recevoir':(x-e.p)+' pts','take66('+i+')',!ok))+'</div>'}).join('')+'</div>'+
  '<small class="next66">Rubans gagnés : 🥉 '+e.rib[0]+' · 🥈 '+e.rib[1]+' · 🥇 '+e.rib[2]+' · Prochain : '+nx.e+' '+nx.n+'</small>'
 $('modal').innerHTML=h
}

// ---------- Pastille sous la quête ----------
document.body.insertAdjacentHTML('beforeend','<button id="pill66" hidden onclick="panel(\'ev66\')"></button>')
function pill66(){
 const el=$('pill66');if(!el)return
 const show=levelNow()>=9&&!viewing17;el.hidden=!show;if(!show)return
 const v=cur66(),e=ev66(),g=goals66(),ready=g.some((x,i)=>e.p>=x&&!e.got.includes(i)),nxt=g.find(x=>e.p<x)
 el.style.setProperty('--c66',v.col);el.classList.toggle('ready66',ready)
 el.innerHTML=pic66(v.a,v.e,'pic66')+'<span class="t66"><b>'+v.n+'</b><span class="mini66"><i style="width:'+Math.min(100,Math.round(100*e.p/(nxt||g[2])))+'%"></i></span></span>'+(ready?'<b class="badge badge66">!</b>':'')
 const q=$('quest');if(q&&!q.hidden){const r=q.getBoundingClientRect();if(r.height){el.style.left=r.left+'px';el.style.top=(r.bottom+6)+'px'}}
}
setInterval(pill66,2000);setTimeout(pill66,1200)
document.getElementById('explore172')?.insertAdjacentHTML('beforeend','<button id="b66" onclick="panel(\'ev66\')"><span>'+(ART66?'<img class="ic65" src="v66_tente.webp" alt="">':'🎪')+'</span>Événement</button>')
setInterval(()=>{const b=$('b66');if(b)b.classList.toggle('locked65',levelNow()<9);if(mode==='ev66'&&ev66().k!==num66())panel('ev66')},5000)

document.head.insertAdjacentHTML('beforeend',`<style>
#pill66{position:fixed;left:2%;top:170px;z-index:5;display:flex;align-items:center;gap:6px;padding:3px 10px 3px 4px;border-radius:999px;border:2px solid #7a4a22;background:#fff6e0ee;box-shadow:0 2px 0 #0002;font:800 11px Trebuchet MS,sans-serif;color:#5a2f12;cursor:pointer;max-width:190px}
#pill66 .pic66{width:24px;height:24px;font-size:18px;display:grid;place-items:center;flex:none;object-fit:contain}
#pill66 .t66{display:grid;gap:2px;min-width:0}#pill66 .t66 b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mini66{display:block;height:5px;border-radius:3px;background:#e2cd9c;overflow:hidden}.mini66 i,.bar66 i{display:block;height:100%;background:var(--c66,#4f9a2e)}
#pill66.ready66{animation:glow66 1.6s ease-in-out infinite}#pill66 .badge66{position:absolute;top:-6px;right:-6px}
@keyframes glow66{50%{box-shadow:0 0 0 3px #ffd34d99}}
.head66{display:flex;align-items:center;gap:10px;padding:6px 12px;border-radius:14px;background:linear-gradient(90deg,color-mix(in srgb,var(--c66) 28%,#fff8e6),#fff8e6);border:2px solid var(--c66)}
.head66 .big66{width:48px;height:48px;font-size:36px;display:grid;place-items:center;object-fit:contain;flex:none}.head66>div{flex:1}.head66 b,.head66 small{display:block}.head66 strong{font-size:18px}
.bar66{position:relative;height:12px;margin:14px 6px 10px;border-radius:7px;background:#e2cd9c;border:2px solid #7a4a22;overflow:visible}.bar66 i{border-radius:5px}
.bar66 em{position:absolute;top:-11px;transform:translateX(-80%);font-style:normal;font-size:18px}
.tiers66{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.tier66{display:grid;justify-items:center;gap:2px;padding:6px;border-radius:12px;background:#fffaf0;border:2px solid #e2cd9c;text-align:center}
.tier66 .rib66{width:40px;height:40px;font-size:30px;display:grid;place-items:center;object-fit:contain}.tier66 p{margin:0;font-size:12px}
.tier66.ready66{border-color:#e0a100;box-shadow:0 0 0 2px #ffd34d88}.tier66.got66{opacity:.65}.done66{color:#3f9a2e;font-weight:900}
.fan66{display:block;height:38px;width:auto;margin:-12px auto 0}
.next66{display:block;text-align:center;opacity:.75;margin-top:6px}
@media (orientation:landscape) and (max-height:520px){#pill66{max-width:160px;padding:2px 8px 2px 3px}.tier66 .rib66{width:30px;height:30px;font-size:24px}}
</style>`)
