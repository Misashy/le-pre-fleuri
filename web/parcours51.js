// V51 · Parcours de saison.
// 30 paliers à franchir pendant la saison en cours (mêmes saisons que la fête V20 : hiver, printemps, été, automne).
// Les points de saison viennent de tout ce que tu fais : récoltes, lots d'atelier, commandes, ventes à l'étal,
// œufs, moulin, wagonnets de la carrière, chapitres des villageois, cadeau du calendrier.
// Chaque palier donne une récompense ; les paliers 10, 20 et 30 offrent une décoration (au 30, celle de la saison).
// Au-delà du palier 30, chaque tranche de 150 points ouvre un coffre bonus.
// Sauvegarde (entiers) : s.pass51={key:clé de saison,pts:points,got:paliers reçus,box:coffres reçus}
const tiers51=30,box51=150
const pts51={harvest:1,sow:0,order:6,stand:3,egg:2,mill:2,lot:3,quarry:8,story:20,cal:5}
function need51(k){return 40+5*k} // points pour passer du palier k-1 au palier k
function at51(k){let n=0;for(let j=1;j<=k;j++)n+=need51(j);return n} // points cumulés pour atteindre k
function pass51(){
 let e=season20(),p=s.pass51
 if(!p||typeof p!=='object'||p.key!==e.key)p=s.pass51={key:e.key,pts:0,got:0,box:0}
 return p
}
function tier51(){let p=pass51(),k=0;while(k<tiers51&&p.pts>=at51(k+1))k++;return k}
function boxes51(){let p=pass51(),over=p.pts-at51(tiers51);return over>0?Math.floor(over/box51):0}
function claimable51(){return tier51()-pass51().got+Math.max(0,boxes51()-pass51().box)}
const fest51=[[76,73],[74,74],[0,0],[75,75]] // décor de fête des paliers 20 et 30, par saison (0 = décoration de boutique)
function shopDeco51(seed){let pool=Object.keys(deco28).map(Number).filter(k=>!deco28[k].fete&&!deco28[k].defi);return pool[seed%pool.length]}
function prize51(k){
 let e=season20(),f=fest51[e.i]
 if(k%10===0){let d=k===10?shopDeco51(e.key+k):f[k===20?0:1]||shopDeco51(e.key*3+k);return {txt:deco28[d].n+(k===30?' · 500 pièces':''),ico:'🎁',deco:d,coins:k===30?500:0,xp:k===30?80:30,big:1}}
 if(k%5===0)return {txt:(150+k*5)+' pièces · 30 XP',ico:'💰',coins:150+k*5,xp:30}
 if(k%3===0){let n=2+Math.floor(k/10);return {txt:n+' matériaux',ico:'🧰',mats:n}}
 if(k%4===2)return {txt:'Aliments × 2',ico:'🌾',feed:2}
 return {txt:(40+k*4)+' pièces',ico:'🪙',coins:40+k*4}
}
function give51(r){
 let got=[]
 if(r.coins){s.money+=r.coins;got.push(r.coins+' pièces')}
 if(r.mats){for(let n=0;n<r.mats;n++)s.mats18[Math.floor(Math.random()*6)]++;got.push(r.mats+' matériaux')}
 if(r.feed){for(let id of [...feed19,63])s.stock[id]+=r.feed;got.push('aliments')}
 if(r.deco){s.bag.push([0,0,r.deco]);got.push(deco28[r.deco].n+' (dans ton sac)')}
 return got
}
function claim51(){
 let p=pass51(),t=tier51(),got=[],xp=0
 while(p.got<t){p.got++;let r=prize51(p.got);got.push(...give51(r));xp+=r.xp||0}
 while(p.box<boxes51()){p.box++;s.money+=100;s.mats18[Math.floor(Math.random()*6)]++;got.push('coffre bonus')}
 if(!got.length)return
 if(typeof jingle40==='function')jingle40([72,76,79,84,88],.08)
 try{burst(...world(items.find(o=>o[2]===0)))}catch(e){}
 change('🛤️ Parcours de saison · '+got.slice(0,4).join(', ')+(got.length>4?'…':''),xp)
 if(mode==='pass51')panel('pass51')
}
// ---------- Points ----------
let gain51=0,toastT51=0
function earn51(kind,n=1){
 let v=(pts51[kind]||0)*n;if(!v||viewing17)return
 let p=pass51(),before=tier51();p.pts+=v;gain51+=v
 if(tier51()>before)note('🛤️ Palier '+tier51()+' du parcours de saison atteint !')
 badge51()
}
const progress0_51=progress
progress=function(event,n=1){if(event in pts51)earn51(event,1);return progress0_51(event,n)}
const takeLot0_51=takeLot
takeLot=function(m){let a=s.works?.reduce((u,w)=>u+(w?.jobs?.length||0),0)||0,r=takeLot0_51.apply(this,arguments),b=s.works?.reduce((u,w)=>u+(w?.jobs?.length||0),0)||0;if(b<a)earn51('lot',a-b);return r}
if(typeof back50==='function'){const back0_51=back50;back50=function(j){let a=q50().runs,r=back0_51(j);if(q50().runs>a)earn51('quarry');return r}}
if(typeof tell49==='function'){const tell0_51=tell49;tell49=function(i){let a=s.story49[i],r=tell0_51(i);if(s.story49[i]>a)earn51('story');return r}}
if(typeof claim47==='function'){const claim0_51=claim47;claim47=function(){let a=s.cal47.n,r=claim0_51();if(s.cal47.n>a)earn51('cal');return r}}
// ---------- Panneau ----------
function track51(){
 let p=pass51(),t=tier51(),h='<div class="track51">'
 for(let k=1;k<=tiers51;k++){
  let r=prize51(k),st=k<=p.got?'got51':k<=t?'ready51':k===t+1?'next51':''
  h+='<div class="tier51 '+st+(r.big?' big51':'')+'" data-k="'+k+'"><b>'+k+'</b><span>'+(k<=p.got?'✅':r.ico)+'</span><small>'+r.txt+'</small></div>'
 }
 return h+'<div class="tier51 box51'+(boxes51()>p.box?' ready51':'')+'"><b>+</b><span>🎁</span><small>Coffre bonus tous les '+box51+' points · '+p.box+' reçu'+(p.box>1?'s':'')+'</small></div></div>'
}
const panel0_51=panel
panel=function(m){
 if(m!=='pass51')return panel0_51(m)
 panel0_51('gift');mode='pass51'
 let e=season20(),p=pass51(),t=tier51(),end=e.end.toLocaleDateString('fr-FR',{day:'numeric',month:'long'})
 let cur=t<tiers51?p.pts-at51(t):0,need=t<tiers51?need51(t+1):1,pc=t<tiers51?Math.round(100*cur/need):100,n=claimable51()
 $('modal').innerHTML='<button aria-label="Fermer" onclick="closePanel()" class="close wood">×</button><h2>🛤️ Parcours de saison</h2>'+
  '<div class="head51" style="--c51:'+e.color+'"><span>'+e.sign+'</span><div><b>'+e.name+'</b><small>Jusqu’au '+end+' · '+p.pts+' points</small></div><strong>Palier '+t+' / '+tiers51+'</strong></div>'+
  '<div class="bar51"><i style="width:'+pc+'%"></i><em>'+(t<tiers51?cur+' / '+need+' points vers le palier '+(t+1):'Parcours terminé ! Coffres bonus : '+boxes51())+'</em></div>'+
  track51()+(n?btn('Recevoir '+n+' récompense'+(n>1?'s':''),'claim51()'):'<p class="hint51">Continue à jouer pour gagner des points.</p>')+
  '<details class="how51"><summary>Comment gagner des points ?</summary><ul><li>🌾 Récolte d’un champ : 1</li><li>🏭 Lot d’atelier récupéré : 3</li><li>🧺 Vente conclue à l’étal : 3</li><li>📋 Commande livrée : 6</li><li>🥚 Œufs, moulin : 2</li><li>⛏️ Wagonnet de la carrière : 8</li><li>📖 Chapitre d’un villageois : 20</li><li>📅 Cadeau du calendrier : 5</li></ul></details>'
 let el=document.querySelector('.tier51.ready51,.tier51.next51');if(el)el.scrollIntoView({block:'nearest',inline:'center'})
}
// ---------- Accès ----------
document.getElementById('explore172')?.insertAdjacentHTML('afterbegin','<button id="pass51" onclick="panel(\'pass51\')"><span>🛤️</span>Parcours</button>')
const dailyBoard0_51=dailyBoard
dailyBoard=function(){let t=tier51(),n=claimable51();return dailyBoard0_51()+'<div class="mission pass51m"><b>🛤️ Parcours de saison</b><small>Palier '+t+' / '+tiers51+(n?' · '+n+' à recevoir':'')+'</small>'+btn('Voir le parcours',"panel('pass51')")+'</div>'}
function badge51(){let n=claimable51();for(let id of ['pass51','explorer172']){let el=$(id);if(!el)continue;let b=el.querySelector('.badge51');if(n&&!b)el.insertAdjacentHTML('beforeend','<b class="badge badge51">🛤️</b>');else if(!n&&b)b.remove()}}
setTimeout(badge51,1500)
pass51()
document.head.insertAdjacentHTML('beforeend',`<style>
.head51{display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:14px;background:linear-gradient(90deg,color-mix(in srgb,var(--c51) 22%,#fff),#fff8e6);border:2px solid color-mix(in srgb,var(--c51) 55%,#e8d2a0)}
.head51>span{font-size:30px}.head51>div{flex:1}.head51 b,.head51 small{display:block}.head51 small{opacity:.8}
.bar51{position:relative;height:24px;border-radius:12px;background:#eadbb8;margin:8px 0;overflow:hidden;border:2px solid #d8bd85}
.bar51 i{position:absolute;inset:0 auto 0 0;background:linear-gradient(#ffe07a,#f2b822)}
.bar51 em{position:relative;display:block;text-align:center;font-style:normal;font-weight:800;font-size:13px;line-height:20px}
.track51{display:flex;gap:6px;overflow-x:auto;padding:6px 2px 10px;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch}
.tier51{flex:0 0 84px;scroll-snap-align:center;display:grid;justify-items:center;gap:2px;padding:6px 4px;border-radius:12px;border:2px solid #e2cd9c;background:#fffaf0;text-align:center;min-height:104px;opacity:.7}
.tier51 b{font-size:13px;opacity:.7}.tier51 span{font-size:24px}.tier51 small{font-size:11px;line-height:1.2}
.tier51.big51{flex-basis:100px;background:linear-gradient(#fff4f6,#ffe6ec);border-color:#f0a8bb}
.tier51.got51{opacity:.55;background:#eef7e6;border-color:#9cc77d}
.tier51.ready51{opacity:1;background:linear-gradient(#fff3b0,#ffe07a);border-color:#e0a100;box-shadow:0 0 0 3px #ffd34d88}
.tier51.next51{opacity:1;border-style:dashed;border-color:#e0a100}
.tier51.box51{flex-basis:110px}
.hint51{text-align:center;font-weight:700;opacity:.8}
.how51{margin-top:8px}.how51 ul{margin:.4em 0;padding-left:1.2em;line-height:1.6}
.pass51m{background:linear-gradient(#f3f8ff,#e4efff);border:2px solid #a9c4ee}
.pass51m small{display:block;margin:-2px 0 6px;opacity:.8}
</style>`)
