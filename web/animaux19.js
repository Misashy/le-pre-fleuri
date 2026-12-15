// V19 · récolte des animaux au glissement, commandes urgentes des villageois, nouveautés illustrées.
// Chargé après season.js. Les fonctions d'autres scripts (penIndex, people15, availableGoods…) ne servent qu'à l'exécution.

// ---------- Animaux ----------
// Outil par espèce (herd 0 vaches, 1 cochons, 2 moutons, 3 chèvres, 4 chevaux) : [nom, article]
const tools19=[['seau','le'],['panier à truffes','le'],['tondeuse','la'],['seau','le'],['brosse','la']]
const meals19=[20,30,25,24,35]
const cut19=a=>{let n=0;for(let j=0;j<a.count;j++)if((a.cut19||0)>>j&1)n++;return n}
function beastInfo19(i,j){
 let a=s.herd[i];if(!a||j>=a.count)return {fill:.55,ready:false,j:null,i}
 let cut=(a.cut19||0)>>j&1,r=a.end?a.end-Date.now():0,fill=!a.end?0:r>0?clamp(1-r/(meals19[i]*1000),0,1):cut?0:1
 return {fill,ready:!!a.end&&r<=0&&!cut,j,i}
}
function beastAt19(u,v,any=false){
 let [x,y]=xy(u,v)
 return targets.slice().reverse().find(a=>a.beast!=null&&Math.abs(a.x-x)<a.w/2+10&&y<a.y+8&&y>a.y-a.h-14&&(any||beastInfo19(a.herd,a.beast).ready))
}
let herd19=null
function startHerd19(u,v){
 let b=beastAt19(u,v);if(!b)return false
 herd19={seen:new Set(),n:0,xp:0,pos:[u,v],i:b.herd,warning:''};return true
}
function shear19(u,v){
 let b=beastAt19(u,v);if(!b)return
 let key=b.herd+':'+b.beast;if(herd19.seen.has(key))return
 herd19.seen.add(key)
 let i=b.herd,a=s.herd[i],id=yield9[i]
 if(used(1)+1>s.caps[1]){herd19.warning='Grange pleine · vends un lot dans Stocks';return}
 a.cut19=(a.cut19||0)|1<<b.beast
 s.stock[id]++;s.milestones[0]++;herd19.n++;herd19.xp+=5;herd19.id=id
 burst(b.x,b.y-20);xp172(b.x,b.y-30,5);drop18(.06,b.x,b.y-30)
 tone13(520+herd19.n*60,880,0,.12,.035,'triangle')
 if(cut19(a)>=a.count){a.end=0;a.cut19=0}
}
function endHerd19(){
 let h=herd19;herd19=null
 if(!h)return
 if(h.n)change((h.warning?h.warning+' · ':'')+'+'+h.n+' × '+names[h.id]+' · +'+h.xp+' XP',h.xp)
 else if(h.warning)note(h.warning)
}
// L'outil suit le doigt pendant la récolte
function herdFX19(){
 if(!herd19)return
 let i=herd19.i,swing=Math.sin(t*14)*.35
 c.save();c.translate(...xy(...herd19.pos));c.scale(1/z,1/z);c.rotate(swing)
 if(i===2){ // tondeuse
  line(-4,10,-22,34,7,'#7a3b19');line(4,10,22,34,7,'#7a3b19');oval(-23,36,7,5,'#c0462b');oval(23,36,7,5,'#c0462b')
  poly7('#dfe9f2',[-3,12],[-12,-30],[-4,-34],[3,8]);poly7('#c4d3df',[3,12],[12,-30],[4,-34],[-3,8]);oval(0,10,4,4,'#4b6376')
 }else if(i===0||i===3){ // seau
  poly7('#9fb4c4',[-18,-14],[18,-14],[13,18],[-13,18]);oval(0,-14,18,6,'#dfeaf2');oval(0,-14,14,4,'#fffef6')
  c.beginPath();c.arc(0,-14,20,Math.PI,0);c.strokeStyle='#5b6b78';c.lineWidth=3;c.stroke();line(-14,0,14,0,3,'#7f95a6')
 }else if(i===1){ // panier
  poly7('#b97a3e',[-20,-6],[20,-6],[14,18],[-14,18]);c.beginPath();c.arc(0,-6,18,Math.PI,0);c.strokeStyle='#8a4a18';c.lineWidth=4;c.stroke()
  for(let k=-2;k<=2;k++)line(k*7,-5,k*5.5,17,2,'#e0a868')
 }else{ // brosse
  line(-2,-30,2,6,8,'#8a4a18');poly7('#c9803f',[-20,6],[20,6],[18,16],[-18,16]);for(let k=-3;k<=3;k++)line(k*5,16,k*5,26,2.5,'#3e2c22')
 }
 c.restore()
}
// Une fois : de quoi nourrir les animaux déjà installés (et la vache de départ)
if(!s.feed19){s.feed19=1;s.stock[58]+=4;[[11,59],[12,60],[18,61],[19,62]].forEach(([k,f])=>{if(items.some(o=>o[2]===k))s.stock[f]+=4})}

// ---------- Commandes urgentes ----------
s.urgent19??={next:Date.now()+120000}
function clock19(ms){ms=Math.max(0,ms);let m=Math.floor(ms/60000),sec=Math.floor(ms%60000/1000);return m+':'+String(sec).padStart(2,'0')}
function pick19(){
 let pool=[...new Set(availableGoods())].filter(id=>id!==5&&!feed19.includes(id)),goods=[]
 let n=levelNow()<4?2:3
 while(goods.length<n&&pool.length){
  let id=pool.splice(Math.floor(Math.random()*pool.length),1)[0]
  let q=siloIDs11.includes(id)?3+Math.floor(Math.random()*4):price[id]>=30?1:2+Math.floor(Math.random()*2)
  goods.push([id,q])
 }
 let base=goods.reduce((sum,[id,q])=>sum+q*price[id],0)
 return {who:Math.floor(Math.random()*people15.length),goods,coins:Math.round(base*1.8+25),xp:Math.round(15+base/4),end:Date.now()+600000}
}
const urgentButton19=document.createElement('button')
urgentButton19.id='urgent19';urgentButton19.className='cream';urgentButton19.hidden=true
urgentButton19.onclick=()=>panel('urgent19')
document.body.append(urgentButton19)
function urgentTick19(){
 if(viewing17)return
 let u=s.urgent19,now=Date.now()
 if(u.goods&&now>u.end){s.urgent19={next:now+180000};save();note('La commande urgente de '+people15[u.who][0]+' a expiré')}
 else if(!u.goods&&now>u.next&&levelNow()>=2&&!tool){
  let o=pick19();if(o.goods.length){s.urgent19=o;save();note('⚡ Commande urgente de '+people15[o.who][0]+' !');tone13(880,1320,0,.16,.04,'triangle')}
 }
 u=s.urgent19
 let show=!!u.goods&&!tool,ready=show&&u.goods.every(([id,q])=>s.stock[id]>=q)
 urgentButton19.hidden=!show
 if(show){
  urgentButton19.innerHTML='<span>⚡</span><b>Urgent · '+people15[u.who][0]+'<small>⏱ '+clock19(u.end-now)+'</small></b>'+(ready?'<i class="badge">!</i>':'')
  let q=$('quest').getBoundingClientRect();urgentButton19.style.top=(q.bottom+8)+'px';urgentButton19.style.left=q.left+'px'
 }
 if(mode==='urgent19'){let el=$('modal').querySelector('.timer19');if(el)el.textContent='⏱ '+clock19(u.end-now)}
}
setInterval(urgentTick19,1000)
function urgent19(){
 let u=s.urgent19
 if(!u.goods)return '<p>Pas de commande urgente pour le moment.</p><div class="mission">Prochaine demande dans '+clock19(u.next-Date.now())+(levelNow()<2?' · à partir du niveau 2':'')+'</div>'
 let [name,shop]=people15[u.who],ready=u.goods.every(([id,q])=>s.stock[id]>=q)
 return '<div class="speech15">'+portrait15(u.who)+'<div><b>'+name+' · '+shop+'</b><p>« Vite, c’est urgent ! Si tu m’apportes ça à temps, je te paie le double. »</p></div></div>'+
 '<div class="mission urgent19"><div class="row"><b>⚡ Commande urgente</b><b class="timer19">⏱ '+clock19(u.end-Date.now())+'</b></div>'+
 u.goods.map(([id,q])=>'<div class="line goods15">'+product(id)+names[id]+'<b class="'+(s.stock[id]>=q?'yes15':'no15')+'">'+s.stock[id]+' / '+q+'</b></div>').join('')+
 '<div class="reward19">'+icon(4,30)+'<b>+'+u.coins+' pièces</b>'+icon(7,30)+'<b>+'+u.xp+' XP</b><span>+1 matériau</span></div></div>'+
 '<div class="bonus">'+btn('Livrer','deliver19()',!ready)+btn('Refuser','refuse19()')+'</div><small>Une nouvelle demande arrive quelques minutes après chaque commande livrée, refusée ou expirée.</small>'
}
function deliver19(){
 let u=s.urgent19;if(!u.goods||Date.now()>u.end||u.goods.some(([id,q])=>s.stock[id]<q))return
 for(let [id,q] of u.goods){s.stock[id]-=q;progress('sell',q)}
 progress('order');s.money+=u.coins;s.records[2]++
 s.urgent19={next:Date.now()+240000+Math.floor(Math.random()*180000)}
 closePanel();drop18(1);change('Commande urgente livrée · +'+u.coins+' pièces · +'+u.xp+' XP',u.xp)
 urgentTick19()
}
function refuse19(){s.urgent19={next:Date.now()+180000};closePanel();change('Commande refusée · une autre arrivera bientôt');urgentTick19()}
function urgentCard19(){
 let u=s.urgent19;if(!u.goods)return ''
 return '<div class="mission urgent19"><div class="row"><div class="line"><span style="font-size:30px">⚡</span><div>Commande urgente de '+people15[u.who][0]+'<small>+'+u.coins+' pièces · +'+u.xp+' XP</small></div></div>'+btn('Voir',"panel('urgent19')")+'</div></div>'
}

// ---------- Nouveautés illustrées au passage de niveau ----------
function unlockCards19(l){
 let out=[]
 for(let k in siteLevel18)if(siteLevel18[k]===l){k=+k;out.push(isPen(k)?{name:herds[penIndex(k)],pic:animalPic(penIndex(k))}:{name:shops[shopIndex(k)],pic:sign18(shopIndex(k),54)})}
 recipes.forEach(list=>list.forEach(r=>{if(r.lvl===l&&r.id>=30)out.push({name:names[r.id],pic:product(r.id)})}))
 return out
}
