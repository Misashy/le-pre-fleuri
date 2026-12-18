// V63 · Pose des bâtiments au doigt, bouton Urgent compact, emplacements d'atelier en diamants,
// enclos améliorables (niveaux 1 à 3), poulailler 4 / 8 / 12 poules, pêche débloquée au niveau 24.
// Chargé après paysage62.js.

// ---------- 1. Poser un nouveau bâtiment en le faisant glisser ----------
// Avant : au toucher, glisser déplaçait la carte et un simple toucher construisait aussitôt là où on touchait.
// Maintenant : le premier toucher pose un aperçu sous le doigt ; on le fait glisser en restant appuyé
// (ou on touche ailleurs pour le déplacer), puis « Construire ici ». Sur ordinateur, le clic construit comme avant.
let site63=null
const siteTool63=()=>typeof tool==='string'&&tool.startsWith('site')
function siteBar63(){
 $('editing').innerHTML='<span>Fais glisser le bâtiment, puis valide</span> '+btn('Construire ici','place63()')+' '+btn('Annuler',"edit('')")
}
function place63(){
 if(!draft13||!site63)return
 const [i,j]=draft13.pos,keep={d:draft13,p:picked},n=items.length
 draft13=null;picked=null
 const [x,y]=iso(i,j);tap((x-X)*z+W/2,(y-Y)*z+H/2)
 if(items.length>n){site63=null;return}
 if(siteTool63()){draft13=keep.d;picked=keep.p}   // emplacement refusé : l'aperçu reste en place
}
{const down0_63=cv.onpointerdown
 cv.onpointerdown=function(e){
  if(e.pointerType!=='mouse'&&siteTool63()&&!draft13&&!pts.size&&!viewing17){
   const [i,j]=tile(...xy(e.clientX,e.clientY)),k=kind()
   picked=[i,j,k];draft13={pos:[i,j],flip:false};site63={k};siteBar63()
  }
  return down0_63.call(this,e)
 }}
{const edit0_63=edit;edit=function(k){site63=null;const r=edit0_63.apply(this,arguments);return r}}

// ---------- 2. Emplacements d'atelier : en diamants, de plus en plus chers ----------
const gemSlot63=n=>[2,3,5,8,12,18,25][Math.max(0,n-2)]||30
moreSlots=function(){
 const a=s.works[shopIndex(active)];if(a.slots>=9)return
 const g=gemSlot63(a.slots);if(!spend53(g,'emplacement'))return
 a.slots++;change('Nouvel emplacement · '+a.slots+' / 9')
}
{const s0_63=slots24;slots24=function(){
 const r=s0_63.apply(this,arguments)
 const b=box24.querySelector('.add24');if(b&&hud24){const a=s.works[shopIndex(hud24.k)];b.disabled=false;b.innerHTML='<b>＋</b><small>'+gemSlot63(a.slots)+' 💎</small>'}
 return r
}}
if(typeof workView==='function'){const wv0_63=workView;workView=function(){
 const a=s.works[shopIndex(active)],g=gemSlot63(a.slots)
 return wv0_63.apply(this,arguments).replace(/<button class="action" onclick="moreSlots\(\)"[^>]*>[^<]*<\/button>/,btn('+1 place · '+g+' 💎','moreSlots()'))
}}

// ---------- 3. Enclos améliorables ----------
// Niveau 1 de base ; chaque niveau ajoute la capacité de départ (penCap63 dans farm.js).
// Les animaux coûtent plus cher quand l'enclos se remplit (×1, ×4, ×8 par palier).
const upLvl63=[[8,18],[10,20],[12,24],[14,28],[16,30]],upCost63=[[20,20],[150,150],[300,300],[1000,1000],[900,2500]]   // V68 · l’abri coûte le même prix à chaque niveau
const priceBase63=animalPrice.slice(),priceMult63=[1,4,8]
// V67 · prix par animal selon l'abri rempli (= niveau d'enclos) : vaches, cochons, moutons, chèvres ; chevaux = base × 1/4/8
const price67=[[50,600,1150],[500,1400,2300],[800,2300,3800],[2150,3600,5050]]
const penLv63=a=>Math.max(1,Math.min(3,a.lv63||1))
function sync63(){
 s.herd.forEach((a,i)=>{const tier=Math.min(2,Math.floor(a.count/capBase63[i]));animalPrice[i]=(price67[i]||priceBase63.map(v=>[v,v*4,v*8])[i])[tier];a.large=penLv63(a)>=2})
}
function penUp63(i){
 const a=s.herd[i],l=penLv63(a);if(l>=3)return
 const need=upLvl63[i][l-1],cost=upCost63[i][l-1]
 if(levelNow()<need)return note('Amélioration au niveau '+need)
 if(s.money<cost)return note('Il faut '+cost+' pièces')
 s.money-=cost;a.lv63=l+1;sync63();revision++;change(herds[i]+' · enclos niveau '+(l+1)+' · '+penCap63(a)+' places')
}
function penUpRow63(a){
 const i=s.herd.indexOf(a),l=penLv63(a);if(i<0)return ''
 if(l>=3)return '<small class="up63">Enclos niveau 3 · '+penCap63(a)+' places (maximum)</small>'
 const need=upLvl63[i][l-1],cost=upCost63[i][l-1],lock=levelNow()<need
 return '<button class="go25 up63" onclick="penUp63('+i+')"'+(lock||s.money<cost?' disabled':'')+'>'+(lock?'🔒 Niv. '+need+' · ':'')+'Enclos niv. '+(l+1)+' · '+capBase63[i]*(l+1)+' places · '+cost+' 🪙</button>'
}
bigger14=function(){penUp63(penIndex(active))}

// ---------- 4. Poulailler : 4, 8 puis 12 poules ----------
// Chaque poule pond un œuf par repas ; il faut 1 aliment pour 6 poules (V68).
s.hens63??=4;s.coop63??=1
const coopCap63=[6,12,18],coopLvl63=[12,23],coopCost63=[5,5]   // V68 · 6 poules par abri, 5 pièces l’abri
const hens63=()=>Math.max(1,Math.min(s.hens63||4,coopCap63[(s.coop63||1)-1]))
const henPrice63=()=>s.hens63<6?20:s.hens63<12?140:270   // V67 · poule : 20 / 140 / 270 pièces selon le poulailler rempli
const henFeed63=()=>Math.ceil(hens63()/6)   // V68 · 1 aliment par abri de 6 poules
function henBuy63(){
 if(s.hens63>=coopCap63[s.coop63-1])return note('Poulailler plein · agrandis-le')
 const p=henPrice63();if(s.money<p)return note('Il faut '+p+' pièces')
 s.money-=p;s.hens63++;revision++;change('Nouvelle poule · '+s.hens63+' / '+coopCap63[s.coop63-1])
}
function coopUp63(){
 const l=s.coop63||1;if(l>=3)return
 const need=coopLvl63[l-1],cost=coopCost63[l-1]
 if(levelNow()<need)return note('Agrandissement au niveau '+need)
 if(s.money<cost)return note('Il faut '+cost+' pièces')
 s.money-=cost;s.coop63=l+1;revision++;change('Poulailler niveau '+(l+1)+' · '+coopCap63[l]+' places')
}
{const feed0_63=feed;feed=function(kind){
 if(kind===1&&!s.egg){
  const n=henFeed63();if(s.stock[63]<n)return note('Il faut '+n+' × '+names[63].toLowerCase()+' · tu en as '+s.stock[63])
  s.stock[63]-=n-1;const r=feed0_63(kind)
  if(s.egg){s.eggs20=hens63();save()}else s.stock[63]+=n-1
  return r
 }
 return feed0_63.apply(this,arguments)
}}
{const dp0_63=drawPen25;drawPen25=function(){
 dp0_63.apply(this,arguments);if(!pen25)return
 const tray=penBox25.querySelector('.tray24');if(!tray)return
 if(pen25.k===1){
  const n=henFeed63(),h=hens63(),l=s.coop63||1,cap=coopCap63[l-1]
  tray.innerHTML=tray.innerHTML.replace('1 aliment → 3 œufs',n+' aliment'+(n>1?'s':'')+' → '+h+' œufs').replace(/(<em class=")(ok24|no24)(">)(\d+)\/1</,(m,a,b,c2,q)=>a+(+q>=n?'ok24':'no24')+c2+q+'/'+n+'<')
  let row='<div class="hens63"><b>🐔 '+s.hens63+' / '+cap+' poules</b>'
  if(s.hens63<cap)row+='<button class="go25" data-a63="hen"'+(s.money<henPrice63()?' disabled':'')+'>＋ Une poule · '+henPrice63()+' 🪙</button>'
  if(l<3){const need=coopLvl63[l-1],cost=coopCost63[l-1],lock=levelNow()<need
   row+='<button class="go25" data-a63="coop"'+(lock||s.money<cost?' disabled':'')+'>'+(lock?'🔒 Niv. '+need+' · ':'')+'Poulailler niv. '+(l+1)+' · '+coopCap63[l]+' places · '+cost+' 🪙</button>'}
  tray.insertAdjacentHTML('beforeend',row+'</div>')
 }else tray.insertAdjacentHTML('beforeend',penUpRow63(s.herd[penIndex(pen25.k)]))
 placePen25()
}}
penBox25.addEventListener('click',e=>{
 const b=e.target.closest('[data-a63]');if(!b)return
 e.stopPropagation();if(b.dataset.a63==='hen')henBuy63();else coopUp63()
 if(pen25)drawPen25()
})

// Troupeaux nombreux : les animaux se rangent en grille dans l'enclos et rapetissent pour tenir.
let flockN63=0
{const f0_63=flock7;flock7=function(k,o,n,end){
 const baby=k!==3&&o&&isPen(o[2])&&s.herd[penIndex(o[2])]?.baby?1:0
 flockN63=n+baby;try{return f0_63.apply(this,arguments)}finally{flockN63=0}
}}
{const tr0_63=typeof trough53==='function'?trough53:null
 trough53=function(k,u,v){if(flockN63>4)return true;return tr0_63?tr0_63(k,u,v):false}}
{const cr0_63=critter;critter=function(k,x,y,j,n,feeding,sleep,growth=1,info=null){
 if(!(flockN63>4&&n>4))return cr0_63(k,x,y,j,n,feeding,sleep,growth,info)
 const hen=k===3,cols=n<=6?3:n<=8?4:5,rows=Math.ceil(n/cols),r=Math.floor(j/cols),inRow=Math.min(cols,n-r*cols),c0=j-r*cols
 const sx=hen?(n<=8?30:25):(n<=8?40:33),sy=hen?15:20,g=hen?(n<=8?.95:.82):(n<=8?.82:.7)
 const cx=x+(c0-(inRow-1)/2)*sx+(r%2?sx*.25:0),cy=y+40+(r-(rows-1)/2)*sy
 const off=hen?47:62   // décalage que critter applique à n impair ≥ 3 (voir pasture.js)
 return cr0_63(k,cx+off,cy-41+off*.45,j,2*j+3,feeding,sleep,growth*g/(1-j*.032),info)
}}
sync63();setInterval(sync63,1500)
{const ch0_63=change;change=function(){sync63();return ch0_63.apply(this,arguments)}}

// ---------- 5. Pêche débloquée au niveau 24 ----------
const fishLvl63=24
{const wt0_63=westTap9;westTap9=function(x,y){
 const u=x-lake9[0],v=y-lake9[1]
 if(levelNow()<fishLvl63&&(Math.hypot(u/245,v/137)<=1.15||Math.abs(u)<166&&Math.abs(v-182)<30/z)&&!(Math.hypot((x-town9[0])/335,(y-town9[1])/205)<1.15)){
  note('🎣 La pêche se débloque au niveau '+fishLvl63);return true}
 if(!s.fish67&&(Math.hypot(u/245,v/137)<=1.15||Math.abs(u)<166&&Math.abs(v-182)<30/z)&&!(Math.hypot((x-town9[0])/335,(y-town9[1])/205)<1.15)){panel('fish67');return true}
 return wt0_63(x,y)
}}

// ---------- 6. Styles ----------
document.head.insertAdjacentHTML('beforeend',`<style id="jeu63">
.add24{display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:0;padding:0!important;overflow:visible!important}
.add24 b{font-size:20px;line-height:1}
.add24 small{display:block;white-space:nowrap;font-size:10px!important;line-height:1.1;color:#fff}
.hens63{display:grid;justify-items:center;gap:3px;margin-top:4px;padding-top:4px;border-top:1.5px dashed #c9a06a}
.hens63 b{font-size:13px}
.up63{display:block;margin:5px auto 0;text-align:center}
@media (orientation:landscape) and (max-height:520px), (orientation:landscape) and (pointer:coarse) and (max-height:760px){
 html body #urgent19{gap:4px!important;padding:1px 7px 2px 3px!important;font-size:10.5px!important;border-width:5px 8px!important;border-image-width:5px 8px!important;border-radius:11px!important}
 html body #urgent19 span{width:20px!important;height:20px!important;font-size:12px!important}
 html body #urgent19 small{font-size:9px!important}
 html body #urgent19 .badge{font-size:9px!important;min-width:15px!important;top:-6px!important;right:-6px!important}
 html body .add24 b{font-size:15px}
 html body .add24 small{font-size:8.5px!important}
 html body .hens63 b{font-size:11px}
 html body .up63,html body .hens63 .go25{font-size:10.5px!important;padding:0 4px!important;margin-top:2px!important}
 html body.p53 .up63,html body.p53 .hens63 .go25{border-width:6px 9px!important;border-image-width:6px 9px!important}
}
</style>`)
