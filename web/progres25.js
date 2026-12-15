// V25 · progression jusqu'au niveau 40 : outils, obstacles à défricher, terrain plus grand, récompenses de niveau,
// et 16 recettes du niveau 21 au niveau 40. La courbe d'XP (need25, total25, lv25, curve25) est dans game.js.
// Chargé après atelier24.js.

// ---------- Outils ----------
const tools25=[
 {name:'Hache',svg:'<path d="M14 34 27 9" stroke="#8b5a2b" stroke-width="4" stroke-linecap="round"/><path d="M24 6c6-3 12 1 12 8-4-1-8 0-11 3Z" fill="#b8c4cc" stroke="#4a5560" stroke-width="2" stroke-linejoin="round"/>'},
 {name:'Pioche',svg:'<path d="M20 36V10" stroke="#8b5a2b" stroke-width="4" stroke-linecap="round"/><path d="M5 13q15-10 30 0l-3 2q-12-7-24 0Z" fill="#9aa6ae" stroke="#4a5560" stroke-width="2" stroke-linejoin="round"/>'},
 {name:'Pelle',svg:'<path d="M20 22V5" stroke="#8b5a2b" stroke-width="4" stroke-linecap="round"/><path d="M15 4h10" stroke="#8b5a2b" stroke-width="4" stroke-linecap="round"/><path d="M13 22h14v7q0 7-7 9-7-2-7-9Z" fill="#b8c4cc" stroke="#4a5560" stroke-width="2" stroke-linejoin="round"/>'}]
const toolPic25=(i,w=30)=>'<svg class="tool25" width="'+w+'" height="'+w+'" viewBox="0 0 40 40" aria-label="'+tools25[i].name+'">'+tools25[i].svg+'</svg>'
s.tools25??=[3,3,3]
if(!Array.isArray(s.tools25)||s.tools25.length!==3)s.tools25=[3,3,3]
function giveTool25(i,n=1,u,v){
 s.tools25[i]+=n
 let tag=document.createElement('span'),x=W/2,y=H*.36
 if(u!=null){x=clamp(W/2+(u-X)*z,70,W-70);y=clamp(H/2+(v-Y)*z-70,96,H-70)}
 tag.className='drop18 tool25drop';tag.innerHTML=toolPic25(i,26)+'+'+n+' '+tools25[i].name
 tag.style.left=x+'px';tag.style.top=y+'px';document.body.append(tag);setTimeout(()=>tag.remove(),1900)
}
// Les outils tombent avec les matériaux : récoltes, animaux, ateliers, commandes, cadeaux
const drop0_25=drop18
drop18=function(rate,u,v){
 let r=drop0_25(rate,u,v)
 if(!viewing17&&Math.random()<rate*.45)giveTool25(Math.floor(Math.random()*3),1,u,v)
 return r
}

// ---------- Obstacles ----------
// [nom, outil, quantité, XP, verbe]
const obst25={5:['Sapin',0,1,6,'Couper'],6:['Rocher',1,1,6,'Casser'],60:['Souche',2,1,5,'Déterrer'],61:['Gros rocher',1,2,12,'Casser']}
function clear25(o){
 let [name,ti,n,xp]=obst25[o[2]]
 if(s.tools25[ti]<n)return note('Il faut '+n+' '+tools25[ti].name.toLowerCase()+(n>1?'s':'')+' · tu en as '+s.tools25[ti]+'. Les outils se gagnent en jouant.')
 s.tools25[ti]-=n
 let [x,y]=world(o);items.splice(items.indexOf(o),1);revision++
 let coins=8+Math.floor(levelNow()/2),gain=xp+Math.floor(levelNow()/4)
 s.money+=coins;s.cleared25=(s.cleared25||0)+1
 if(!quiet172())burst(x,y);xp172(x,y,gain);drop18(.5,x,y)
 if(Math.random()<.2){let t=Math.floor(Math.random()*3);giveTool25(t,1,x,y)}
 close25();change(name+' retiré · +'+coins+' pièces',gain)
}
// Toucher un obstacle : une bulle avec l'outil nécessaire
let obstBox25=null
function tapObstacle25(o){
 close25();if(hud24)close24()
 let [name,ti,n,,verb]=obst25[o[2]],ok=s.tools25[ti]>=n,[x,y]=world(o)
 let e=document.createElement('div');e.className='obst25'
 e.innerHTML='<b>'+name+'</b><div class="need25 '+(ok?'ok24':'no24')+'">'+toolPic25(ti,34)+'<em>'+s.tools25[ti]+'/'+n+'</em></div>'+
  (ok?'<button class="make24">'+verb+'</button>':'<small>Gagne des '+tools25[ti].name.toLowerCase()+'s avec les commandes, les récoltes et les ateliers.</small>')
 e.querySelector('button')?.addEventListener('click',()=>clear25(o))
 document.body.append(e);obstBox25={e,o}
 let u=(x-X)*z+W/2,v=(y-Y)*z+H/2-60*z
 e.style.left=clamp(u-e.offsetWidth/2,6,W-e.offsetWidth-6)+'px';e.style.top=clamp(v-e.offsetHeight,64,H-e.offsetHeight-90)+'px'
}
function close25(){obstBox25?.e.remove();obstBox25=null}
const tap0_25=tap
tap=function(u,v){if(obstBox25){close25();return}return tap0_25(u,v)}
const panel0_25=panel
panel=function(m){close25();return panel0_25(m)}
// Le mode Défricher utilise aussi les outils
const manage0_25=manage
manage=function(o,i,j){if(tool==='clear'&&o&&obst25[o[2]])return clear25(o);return manage0_25(o,i,j)}

// Dessin de la souche et du gros rocher
const thing0_25=thing
thing=function(o,x,y,decor=false){
 let k=o[2]
 if(k===60){
  shade(x,y+4,34,11,.5)
  for(let a of [-1,1])line(x+a*10,y+2,x+a*22,y+7,5,'#6b4020')
  poly7('#8b5a2b',[x-15,y+3],[x-13,y-18],[x+13,y-18],[x+15,y+3])
  oval(x,y+3,15,6,'#8b5a2b');oval(x,y-18,13,6,'#e8c48a');oval(x,y-18,8,3.6,'#c99a5a');oval(x,y-18,3,1.4,'#a87540')
  line(x-6,y-12,x-6,y-1,2,'#6b4020');line(x+5,y-13,x+5,y,2,'#6b4020')
  oval(x+13,y-2,5,3,'#5f9b3a');oval(x-14,y,4,2.4,'#6fae45')
  targets.push({obj:o,x,y:y+8,w:50,h:42});return
 }
 if(k===61){
  shade(x,y+5,46,14,.55)
  puff(x-9,y-10,22,18,'#b9c0c4','#6f7980');puff(x+12,y-6,17,14,'#c7cdd0','#788288');puff(x,y-21,14,11,'#d3d8da','#808a90')
  line(x-15,y-16,x-7,y-9,2,'#7d878d');line(x+6,y-10,x+13,y-4,2,'#7d878d')
  oval(x-17,y+2,5,2.5,'#6fae45');oval(x+19,y+3,4,2,'#5f9b3a')
  targets.push({obj:o,x,y:y+9,w:62,h:50});return
 }
 return thing0_25(o,x,y,decor)
}

// Nouveaux obstacles : sur les terrains achetés, et quelques-uns une seule fois sur une ferme existante
function sprinkle25(cells,rate,max=99,kinds=null){
 let n=0
 for(let [i,j] of cells){
  if(n>=max)break
  if(Math.random()>=rate||i===-2||!inside(i,j)||i===b[0]||i===b[1]||j===b[2]||j===b[3])continue
  if(items.some(o=>o[2]!==8&&(size(o)>0||o[2]>=30&&o[2]<=31)&&Math.max(Math.abs(o[0]+placeOffset(o)-i),Math.abs(o[1]+placeOffset(o)-j))<=size(o)+1.6))continue
  let k=kinds?kinds[n%kinds.length]:[5,6,60,60,61][Math.floor(Math.random()*5)]
  if(valid(i,j,[i,j,k])){items.push([i,j,k]);n++}
 }
 if(n)revision++
 return n
}
const buyLand0_25=buyLand
buyLand=function(){
 let old=b.slice();buyLand0_25()
 let k=b.findIndex((v,n)=>v!==old[n]);if(k<0)return
 let cells=[],lo=Math.min(old[k],b[k]),hi=Math.max(old[k],b[k])
 for(let i=b[0];i<=b[1];i++)for(let j=b[2];j<=b[3];j++){let c=k<2?i:j;if(c>=lo&&c<=hi&&c!==old[k])cells.push([i,j])}
 if(sprinkle25(cells,.16))save()
}
if(!s.seed25&&!viewing17&&levelNow()<3)s.seed25=1
if(!s.seed25&&!viewing17){
 s.seed25=1
 let edge=[];for(let i=b[0];i<=b[1];i++)for(let j=b[2];j<=b[3];j++)if(i<=b[0]+2||i>=b[1]-2||j<=b[2]+2||j>=b[3]-2)edge.push([i,j])
 edge.sort(()=>Math.random()-.5);sprinkle25(edge,1,4,[60,61,60,6]);save()
}
// Le terrain s'agrandit plus loin avec le niveau
const landLimit0_25=landLimit
landLimit=function(i){let l=levelNow();return landLimit0_25(i)+(i===1||i===3?(l>=18?3:0)+(l>=28?3:0)+(l>=36?3:0):0)}

// ---------- Récompenses de niveau ----------
function levelGift25(l){return l<6?null:l%5===0?[1,1,1]:[[1,0,0],[0,1,0],[0,0,1]][l%3]}
const change0_25=change
change=function(msg,xp=0){
 let l=viewing17?0:levelNow(),r=change0_25(msg,xp)
 if(!viewing17)for(let n=l+1;n<=levelNow();n++){let g=levelGift25(n);if(g){g.forEach((q,i)=>s.tools25[i]+=q);save()}}
 return r
}
const unlockCards0_25=unlockCards19
unlockCards19=function(l){
 let out=unlockCards0_25(l),g=levelGift25(l)
 if(g)g.forEach((q,i)=>{if(q)out.push({name:'+'+q+' '+tools25[i].name,pic:toolPic25(i,54)})})
 if([18,28,36].includes(l))out.push({name:'Terrain plus grand',pic:'<span style="font-size:44px">🗺️</span>'})
 return out
}

// ---------- Outils dans la grange ----------
const storage0_25=storage
storage=function(k){
 let h=storage0_25(k);if(k!==1)return h
 let row='<div class="row tools25"><div class="line"><b>Outils</b>'+tools25.map((t,i)=>'<span title="'+t.name+'">'+toolPic25(i)+'×'+s.tools25[i]+'</span>').join('')+'</div></div>'
 let at=h.indexOf('</div>')+6;return h.slice(0,at)+row+h.slice(at)
}

// ---------- Recettes du niveau 21 au niveau 40 ----------
const products25=[
 [59,'Glace au chocolat',90,60,21,[[6,1],[135,1],[111,1]],['cake','#7a4a2a','#3a1e0e','#f3e0c8']],
 [32,'Tarte aux pêches',95,70,22,[[104,3],[4,1],[3,1]],['pie','#ffab76']],
 [33,'Croque-monsieur',85,50,23,[[9,1],[10,1],[2,1]],'🥪'],
 [53,'Confiture d’oranges',70,60,24,[[103,3],[111,1]],['jar','#ff8c1a']],
 [54,'Écharpe indigo',140,120,25,[[117,1],[8,2]],'🧣'],
 [34,'Smoothie tropical',110,60,26,[[107,1],[105,1],[80,1]],['bottle','#ffc23a']],
 [57,'Sushis',130,80,27,[[74,2],[21,1],[82,1]],'🍣'],
 [58,'Pralines au sésame',120,70,28,[[135,1],[79,2],[28,1]],['party','#f3e0c8','#c98a3a','#6b3a1e']],
 [56,'Thé glacé à la pêche',100,50,29,[[125,1],[104,1],[111,1]],['bottle','#f2a65a']],
 [32,'Pièce montée',260,180,30,[[11,2],[111,2],[3,3]],['party','#fff6e8','#ff7aa6','#f2c27b']],
 [54,'Couette douillette',230,150,32,[[116,1],[115,2],[70,2]],['sack','#9ab8e8','🛏️']],
 [56,'Café gourmand',180,90,34,[[123,1],[137,1],[136,1]],['bowl','#6b3a1e']],
 [59,'Coupe glacée',200,90,35,[[140,1],[139,1],[141,1]],['cake','#ffe0ec','#ff8a9a','#fff4e0']],
 [14,'Plateau de fromages',190,80,36,[[10,2],[90,2],[102,1]],['pie','#ffd96b']],
 [58,'Bûche de Noël',300,200,38,[[137,1],[11,1],[111,2]],['cake','#5e341c','#3a1e0e','#f0e0c8']],
 [33,'Festin du Pré',420,240,40,[[133,1],[150,1],[147,1]],['party','#fff1d6','#ffd23f','#c98a3c']]]
const firstProduct25=names.length
products25.forEach(([k,name,p,time,lvl,needs,art],n)=>{
 let id=firstProduct25+n
 names.push(name);price.push(p)
 recipes[shopIndex(k)].push({id,n:1,time,lvl,xp:3+Math.round(p/12),needs})
 if(Array.isArray(art)){draw18[id]=art;let img=new Image();img.onerror=()=>img.bad=true;img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg18(id));pics18[id]=img}
 else look18[id]=art
})
while(s.stock.length<names.length)s.stock.push(0)
const goods0_25=availableGoods
availableGoods=function(){
 let ids=goods0_25(),lv=levelNow()
 products25.forEach(([k,,,,lvl],n)=>{if(built(k)&&lv>=lvl&&Math.random()<.5)ids.push(firstProduct25+n)})
 return ids
}
