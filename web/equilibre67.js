// V67 · Équilibre de la progression (demandé par le joueur) :
// - ateliers rangés par niveau, prix qui montent régulièrement (de 50 à 28 500 pièces jusqu'au niveau 36, puis +2 500 par niveau) ;
// - un bâtiment verrouillé affiche son prix (pour s'y préparer) au lieu de « Installer » ;
// - déblocages payants : pêche 10 000, village 20 000 (embarcadère 9 000 et mine 19 000 dans monde65.js) ;
// - abeilles : 3 par niveau de ruche (ruche niveaux 1 à 3), 1 000 / 2 500 / 4 000 pièces l'abeille, plus de miel par récolte.
// Les prix des animaux et des poules sont dans jeu63.js (price67, henPrice63), le moulin (30 pièces) dans tuto53.js.
// Sauvegarde : s.fish67, s.vill67, s.bees67, s.hive67 (entiers). Chargé en dernier.

// ---------- 1. Ateliers : niveau et prix ----------
const lvl67={15:2,13:4,14:5,16:6,17:7,32:8,33:9,53:10,54:11,34:12,35:13,55:14,36:15,56:16,57:17,58:20,59:25,81:30,82:33,83:36}
const fee67={15:0,13:50,14:200,16:650,17:1000,32:1300,33:1600,53:2000,54:2100,34:2200,35:2250,55:2700,36:3000,56:3250,57:3500,58:7000,59:12500,81:17500,82:20000,83:28500}
// courbe des prix (niveau → pièces) pour les 32 ateliers de la V64
const curve67=[[4,50],[5,200],[6,650],[7,1000],[8,1300],[9,1600],[10,2000],[11,2100],[12,2200],[13,2250],[14,2700],[15,3000],[16,3250],[17,3500],[20,7000],[25,12500],[30,17500],[33,20000],[36,28500]]
function priceAt67(L){
 if(L>36)return 28500+(L-36)*2500
 for(let i=1;i<curve67.length;i++){const [a,pa]=curve67[i-1],[b,pb]=curve67[i];if(L<=b)return pa+(pb-pa)*(L-a)/(b-a)}
 return 50
}
const feedIds67=new Set(recipes[shopIndex(15)].map(r=>r.id))
for(let k=13;k<=115;k++){
 if(!isShop(k)||siteLevel18[k]==null)continue
 const old=siteLevel18[k],L=lvl67[k]??old,fee=fee67[k]??Math.round(priceAt67(L)/100)*100,i=shopIndex(k)
 siteLevel18[k]=L;fees['site'+k]=fee;shopPrice[i]=fee
 const m=machines18.find(o=>o.k===k);if(m)m.fee=fee
 if(k!==15)for(const r of recipes[i])r.lvl=Math.max(L,(r.lvl||1)+L-old)
}

// ---------- 2. Bâtiment verrouillé : on montre son prix ----------
const siteRow0_67=siteRow19
siteRow19=function(k){
 let h=siteRow0_67(k)
 if(!fees['site'+k])h=h.replace(/>0 pièces · /,'>Gratuit · ')
 if(!/locked18/.test(h))return h
 const fee=fees['site'+k]||0,txt=fee?fee.toLocaleString('fr-FR')+' pièces':'Gratuit'
 return h.replace(/🔒 Niveau (\d+)/,'🔒 Niveau $1 · '+txt).replace(/>Installer<\/button>/,'>'+txt+'</button>')
}

// ---------- 3. Pêche (niveau 24 puis 10 000 pièces) et village (niveau 10 puis 20 000 pièces) ----------
function buy67(what){
 const c=what==='fish'?10000:20000
 if(s.money<c)return note('Il faut '+c.toLocaleString('fr-FR')+' pièces')
 s.money-=c;s[what==='fish'?'fish67':'vill67']=1
 change(what==='fish'?'🎣 La zone de pêche est ouverte ! Touche l’étang pour lancer ta ligne.':'🏘️ Le village t’ouvre ses portes !',30);closePanel()
}
const panel0_67=panel
panel=function(m){
 if(m==='village'&&!s.vill67&&!viewing17){
  if(levelNow()<10)return note('🔒 Le village s’ouvre au niveau 10')
  panel0_67('gift');mode='vill67'
  $('modal').innerHTML='<button aria-label="Fermer" onclick="closePanel()" class="close wood">×</button><h2>🏘️ Le village</h2><p>Les villageois t’attendent : boutiques, commandes de paniers et visites à la ferme. Participe à la remise en état de la place pour ouvrir le village.</p>'+btn('Ouvrir le village · 20 000 pièces',"buy67('vill')",s.money<20000)
  return
 }
 if(m==='fish67'){
  panel0_67('gift');mode='fish67'
  $('modal').innerHTML='<button aria-label="Fermer" onclick="closePanel()" class="close wood">×</button><h2>🎣 La zone de pêche</h2><p>Le ponton de l’étang est à réparer. Une fois ouvert, touche l’étang pour lancer ta ligne et pêcher truites, carpes, perches et koïs.</p>'+btn('Ouvrir la pêche · 10 000 pièces',"buy67('fish')",s.money<10000)
  return
 }
 if(m==='bees67')return beesPanel67()
 return panel0_67(m)
}

// ---------- 4. Abeilles et ruche ----------
const beeLvl67=36,hiveUp67=[[40,12000],[50,30000]],beePrice67=[1000,2500,4000]
const hiveLv67=()=>Math.max(1,Math.min(3,s.hive67||1)),bees67=()=>Math.max(0,s.bees67||0),beeCap67=()=>3*hiveLv67()
const nextBee67=()=>beePrice67[Math.min(2,Math.floor(bees67()/3))]
function beeBuy67(){if(levelNow()<beeLvl67||bees67()>=beeCap67())return;const p=nextBee67();if(s.money<p)return note('Il faut '+p+' pièces');s.money-=p;s.bees67=bees67()+1;change('🐝 Une abeille de plus · '+bees67()+' / '+beeCap67());panel('bees67')}
function hiveUp67b(){const l=hiveLv67();if(l>=3)return;const [need,cost]=hiveUp67[l-1];if(levelNow()<need||s.money<cost)return;s.money-=cost;s.hive67=l+1;change('🍯 Ruche niveau '+(l+1)+' · jusqu’à '+beeCap67()+' abeilles');panel('bees67')}
function beesPanel67(){
 panel0_67('gift');mode='bees67'
 const l=hiveLv67(),n=bees67(),cap=beeCap67(),L=levelNow(),hive=items.find(o=>o[2]===30)
 let h='<button aria-label="Fermer" onclick="closePanel()" class="close wood">×</button><h2>🐝 Ruche et abeilles</h2>'+
  '<p>Ruche niveau <b>'+l+'</b> · <b>'+n+' / '+cap+'</b> abeilles · '+(1+Math.floor(n/2))+' pot'+(n>1?'s':'')+' de miel par récolte (+1 près des fleurs)</p>'+
  '<p class="bees67">'+Array.from({length:cap},(_,i)=>'<span class="'+(i<n?'on67':'')+'">🐝</span>').join('')+'</p>'
 if(!hive)h+='<p><i>Installe d’abord une ruche (Ma ferme → Animaux).</i></p>'
 else if(L<beeLvl67)h+='<p>🔒 Les abeilles s’achètent au niveau '+beeLvl67+' · '+beePrice67[0]+' pièces l’abeille</p>'
 else if(n<cap)h+=btn('Acheter une abeille · '+nextBee67().toLocaleString('fr-FR')+' pièces','beeBuy67()',s.money<nextBee67())
 if(l<3){const [need,cost]=hiveUp67[l-1];h+=btn((L<need?'🔒 Niveau '+need+' · ':'')+'Ruche niveau '+(l+1)+' · '+cost.toLocaleString('fr-FR')+' pièces','hiveUp67b()',!hive||L<need||s.money<cost)}
 $('modal').innerHTML=h
}
// plus d'abeilles = plus de miel
const gather0_67=gather11
gather11=function(o){
 if(o[2]!==30||!bees67())return gather0_67(o)
 if(left(o[5]||0))return note('Les abeilles travaillent · encore '+left(o[5])+' s')
 const near=typeof bloom21==='function'&&bloom21(o).length,n=1+Math.floor(bees67()/2)+(near?1:0)
 if(used(1)+n>s.caps[1])return panel('stock')
 s.stock[28]+=n;o[5]=Date.now()+(near?30000:45000);burst(...world(o));xp172(...world(o),4+2*n);drop18(.06,...world(o))
 change('+'+n+' pots de miel 🐝'+(near?' · fleurs à proximité 🌼':''),4+2*n)
}
// ligne « Abeilles » sous la ruche dans Ma ferme → Animaux
const listSites0_67=listSites
listSites=function(){
 let h=listSites0_67()
 if(siteTab19!==0)return h
 const tp=document.createElement('template');tp.innerHTML=h
 const r=[...tp.content.querySelectorAll('.row')].find(e=>/Ruche/.test(e.textContent))
 if(r){r.insertAdjacentHTML('afterend','<div class="row'+(levelNow()<beeLvl67?' locked18':'')+'"><div class="line"><span style="font-size:36px">🐝</span><div>Abeilles<small>'+(levelNow()<beeLvl67?'🔒 Niveau '+beeLvl67+' · '+beePrice67[0]+' pièces':bees67()+' / '+beeCap67()+' · ruche niveau '+hiveLv67())+'</small></div></div>'+btn('Voir',"panel('bees67')")+'</div>');h=tp.innerHTML}
 return h
}

document.head.insertAdjacentHTML('beforeend',`<style>
.bees67{font-size:22px;letter-spacing:4px;text-align:center;margin:.2em 0}.bees67 span{filter:grayscale(1);opacity:.35}.bees67 span.on67{filter:none;opacity:1}
</style>`)
