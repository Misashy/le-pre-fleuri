// V20 · poules nourries à l’aliment, enclos affamés, fêtes de saison, cadeaux des villageois, trophées, machines plus rapides.
// Chargé après animals.js et avant cloud18.js. Les fonctions des autres scripts sont enveloppées, jamais copiées.

// ---------- Étape 1 · poules, faim, outils ----------
s.hen20??=(s.stock[63]+=4,1)
s.stat20??=[0,0,0,0]          // 0 animaux récoltés au glissement · 1 commandes urgentes · 2 cadeaux reçus · 3 jetons de fête gagnés
function coop20(){
 let r=left(s.egg),n=s.eggs20||2,full=used(1)+n>s.caps[1]
 if(s.egg)return '<div class="line">'+icon(3,48)+'<b>'+n+' œufs</b></div><p>'+(r?'Les poules mangent encore pendant '+r+' s.':'Les œufs sont prêts !')+'</p>'+btn(full?'Grange pleine':'Ramasser les œufs','feed()',r>0)
 return '<p>Les poules pondent en 20 secondes une fois nourries.</p>'+
  '<div class="mission"><div class="line">'+product(63)+'1 '+names[63]+' → 3 œufs'+icon(3)+'</div><small>Tu en as '+s.stock[63]+'. Fabrique-le à la fabrique d’aliments.</small>'+btn('Donner l’aliment','feed(1)',s.stock[63]<1)+'</div>'+
  '<div class="mission"><div class="line">'+icon(0)+'2 blés → 2 œufs'+icon(3)+'</div><small>Tu as '+s.stock[0]+' blés.</small>'+btn('Donner du blé','feed(0)',s.stock[0]<2)+'</div>'
}
function feed(kind){
 if(s.egg){
  if(left(s.egg))return
  let n=s.eggs20||2
  if(used(1)+n>s.caps[1])return panel('stock')
  progress('egg',n);s.stock[3]+=n;s.egg=0;s.eggs20=0;closePanel();xp172(...world(henHouse),2*n);drop18(.08,...world(henHouse));change('+'+n+' œufs · +'+2*n+' XP',2*n);return
 }
 if(kind===undefined)return panel('coop')
 if(kind===1&&s.stock[63]>=1){s.stock[63]--;s.eggs20=3}
 else if(kind===0&&s.stock[0]>=2){s.stock[0]-=2;s.eggs20=2}
 else return
 s.egg=Date.now()+20000;closePanel();change('Poules nourries !')
}
// Bulle « j’ai faim » au-dessus des enclos vides de nourriture
function hungry20(x,y,k){
 if(tool||s.light&&Math.floor(t*2)%2)return
 let b=y-28-3*Math.sin(t*2.4+x)
 c.save();c.globalAlpha=.95
 puff(x,b,15,13,'#fff7e0','#d9534f');poly7('#d9534f',[x-4,b+11],[x+4,b+11],[x,b+18])
 c.font='15px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(k===3?'🌽':'🍽️',x,b+1)
 c.restore()
}
const flock0_20=flock7
flock7=function(k,o,n,end){
 flock0_20(k,o,n,end)
 if(o===picked||left(end)>0||!n)return
 if(k===3?s.egg:s.herd[penIndex(o[2])].end)return
 let [x,y]=world(o);if(inView9(x,y,175))hungry20(x,y-20,k)
}
const shear0_20=shear19
shear19=function(u,v){let n=herd19?.n||0;shear0_20(u,v);if(herd19&&herd19.n>n)s.stat20[0]++}
const deliver0_20=deliver19
deliver19=function(){let had=!!s.urgent19.goods;deliver0_20();if(had&&!s.urgent19.goods){s.stat20[1]++;save()}}

// ---------- Machines plus rapides ----------
const speedCost20=l=>({coins:90*(l+1),mats:[[0,l+1],[3,l+1]]})
const speed20=a=>1-.15*(a.speed20||0)
function lotTime20(a,r){return Math.max(5,Math.round(r.time*speed20(a)))}
function enqueue(m){
 let i=shopIndex(active),a=s.works[i],r=recipes[i][m]
 if(!r||levelNow()<r.lvl||a.jobs.length>=a.slots||r.needs.some(([id,n])=>s.stock[id]<n))return
 for(let [id,n] of r.needs)s.stock[id]-=n
 let d=lotTime20(a,r)
 a.jobs.push({id:r.id,n:r.n,d,end:Math.max(Date.now(),a.jobs.at(-1)?.end||0)+1000*d});change('')
}
function cancelLot(m){
 let i=shopIndex(active),a=s.works[i],j=a.jobs[m],r=recipes[i].find(v=>v.id===j?.id)
 if(!r||!m||!left(a.jobs[m-1].end))return
 let count=[0,0]
 for(let [id,n] of r.needs)count[siloIDs11.includes(id)?0:1]+=n
 for(let k=0;k<2;k++)if(used(k)+count[k]>s.caps[k])return panel(k?'stock':'silo')
 for(let [id,n] of r.needs)s.stock[id]+=n
 a.jobs.splice(m,1);for(let q of a.jobs.slice(m))q.end-=(j.d||r.time)*1000
 change('')
}
function queueRow(j,m,a,i){
 let r=recipes[i].find(q=>q.id===j.id),d=j.d||r.time,wait=left(j.end),pending=m>0&&left(a.jobs[m-1].end)
 let status=pending?'En attente':wait?'En cours · '+wait+' s':'Prêt à retirer'
 return '<div class="row">'+product(j.id)+'<div>'+j.n+' × '+names[j.id]+'<small>'+status+'</small><progress max="'+d+'" value="'+Math.max(0,d-Math.min(wait,d))+'"></progress></div>'+(pending?btn('Annuler','cancelLot('+m+')'):btn(used(1)+j.n>s.caps[1]?'Grange':'Retirer','takeLot('+m+')',!!wait))+'</div>'
}
function engine20(){
 let a=s.works[shopIndex(active)],l=a.speed20||0
 let head='<div class="mission speed20"><div class="line"><span class="gear20">⚙️</span><div><b>Moteur · niveau '+l+' / 3</b><small>'+(l?'Fabrication '+15*l+' % plus rapide':'Vitesse normale')+'</small></div></div>'
 if(l>=3)return head+'<small>Moteur au maximum.</small></div>'
 let {coins,mats}=speedCost20(l),ok=s.money>=coins&&mats.every(([m,n])=>s.mats18[m]>=n)
 return head+'<small>Niveau '+(l+1)+' · −'+15*(l+1)+' % de temps pour les prochains lots</small><div class="cost20">'+coins+' 🪙'+mats.map(([m,n])=>'<span class="'+(s.mats18[m]>=n?'yes15':'no15')+'">'+mats18[m][1]+' '+s.mats18[m]+'/'+n+'</span>').join('')+'</div>'+btn('Améliorer le moteur','tune20()',!ok)+'</div>'
}
function tune20(){
 let a=s.works[shopIndex(active)],l=a.speed20||0;if(l>=3)return
 let {coins,mats}=speedCost20(l)
 if(s.money<coins||mats.some(([m,n])=>s.mats18[m]<n))return
 s.money-=coins;for(let [m,n] of mats)s.mats18[m]-=n
 a.speed20=l+1;let o=built(active);if(o)burst(...world(o));change('Moteur amélioré · −'+15*(l+1)+' % de temps',10)
}
const workView0_20=workView
workView=function(){return workView0_20()+engine20()}

// ---------- Étape 2 · fêtes de saison ----------
const fetes20=[
 {name:'Marché de Noël',sign:'🎄',token:'Étoile de Noël',tok:'⭐',color:'#c8102e',hint:'Les étoiles tombent quand tu gagnes de l’XP : récoltes, animaux, ateliers, commandes.'},
 {name:'Chasse aux œufs',sign:'🐣',token:'Œuf peint',tok:'🥚',color:'#b05bc8',hint:'Les œufs peints apparaissent quand tu gagnes de l’XP.'},
 {name:'Fête des moissons',sign:'🌻',token:'Tournesol',tok:'🌻',color:'#d88a00',hint:'Les tournesols apparaissent quand tu gagnes de l’XP.'},
 {name:'Récolte d’automne',sign:'🎃',token:'Feuille dorée',tok:'🍂',color:'#c4561b',hint:'Les feuilles dorées tombent quand tu gagnes de l’XP.'}]
const steps20=[10,25,45,70,100]
function season20(d=new Date()){
 let m=d.getMonth(),i=m===11||m===0?0:m<=3?1:m<=7?2:3,y=d.getFullYear()-(m===0?1:0)
 let end=i===0?new Date(y+1,1,1):i===1?new Date(y,4,1):i===2?new Date(y,8,1):new Date(y,11,1)
 return {i,key:y*10+i,end,...fetes20[i]}
}
function fete20(){
 let e=season20(),f=s.fete20
 if(!f||f.key!==e.key){f=s.fete20={key:e.key,n:0,got:0,asks:[]}}
 while(f.asks.length<3)f.asks.push(ask20())
 return f
}
function ask20(){
 let pool=[...new Set(availableGoods())].filter(id=>id!==5&&!feed19.includes(id)&&id!==63),list=[]
 for(let k=0;k<2&&pool.length;k++){
  let id=pool.splice(Math.floor(Math.random()*pool.length),1)[0]
  list.push([id,siloIDs11.includes(id)?2+Math.floor(Math.random()*3):1+Math.floor(Math.random()*2)])
 }
 let worth=list.reduce((a,[id,q])=>a+q*price[id],0)
 return [Math.max(4,Math.min(14,Math.round(worth/7))),...list.flat()]
}
const pairs20=a=>{let r=[];for(let k=1;k<a.length;k+=2)r.push([a[k],a[k+1]]);return r}
function reward20(k){
 return [
  {txt:'60 pièces',give:()=>{s.money+=60}},
  {txt:'3 matériaux',give:()=>{for(let n=0;n<3;n++)s.mats18[Math.floor(Math.random()*6)]++}},
  {txt:'2 aliments de chaque espèce',give:()=>{for(let id of [...feed19,63])s.stock[id]+=2}},
  {txt:'150 pièces · 40 XP',give:()=>{s.money+=150},xp:40},
  {txt:'Trophée de saison · 300 pièces · 6 matériaux',give:()=>{s.money+=300;for(let m=0;m<6;m++)s.mats18[m]++;s.seasons20=(s.seasons20||0)+1},xp:60}][k]
}
function fetePanel20(){
 let e=season20(),f=fete20(),end=e.end.toLocaleDateString('fr-FR',{day:'numeric',month:'long'})
 let h='<div class="fete20" style="--fete:'+e.color+'"><span class="big20">'+e.sign+'</span><div><b>'+e.name+'</b><small>Jusqu’au '+end+'</small></div><strong>'+e.tok+' '+f.n+'</strong></div><p class="hint20">'+e.hint+'</p>'
 h+='<h3>Récompenses</h3><div class="ladder20">'+steps20.map((n,k)=>{
  let got=f.got>>k&1,ok=f.n>=n
  return '<div class="row'+(got?' done20':'')+'"><div><b>'+e.tok+' '+n+'</b><small>'+reward20(k).txt+'</small><progress max="'+n+'" value="'+Math.min(n,f.n)+'"></progress></div>'+(got?'<span class="yes15">Reçu ✓</span>':btn('Recevoir','claimFete20('+k+')',!ok))+'</div>'
 }).join('')+'</div>'
 h+='<h3>Commandes de la fête</h3>'+f.asks.map((a,k)=>{
  let goods=pairs20(a),ready=goods.every(([id,q])=>s.stock[id]>=q)
  return '<div class="mission"><div class="row"><div>'+goods.map(([id,q])=>'<div class="line goods15">'+product(id)+names[id]+'<b class="'+(s.stock[id]>=q?'yes15':'no15')+'">'+s.stock[id]+' / '+q+'</b></div>').join('')+'</div><strong class="tok20">+'+a[0]+' '+e.tok+'</strong></div>'+btn('Livrer','giveFete20('+k+')',!ready)+' '+btn('Changer','swapFete20('+k+')')+'</div>'
 }).join('')
 return h+btn('🏆 Trophées',"panel('trophy20')")
}
function claimFete20(k){
 let f=fete20(),r=reward20(k)
 if(f.got>>k&1||f.n<steps20[k])return
 f.got|=1<<k;r.give();change('🎉 '+r.txt,r.xp||10)
}
function giveFete20(k){
 let f=fete20(),a=f.asks[k],goods=pairs20(a||[])
 if(!a||goods.some(([id,q])=>s.stock[id]<q))return
 for(let [id,q] of goods){s.stock[id]-=q;progress('sell',q)}
 f.n+=a[0];s.stat20[3]+=a[0];f.asks[k]=ask20();s.money+=10;change('+'+a[0]+' '+season20().tok+' · +10 pièces',8)
}
function swapFete20(k){let f=fete20();if(s.money<5)return note('Il faut 5 pièces pour changer');s.money-=5;f.asks[k]=ask20();change('')}
function token20(n,u,v){
 if(viewing17||!n)return
 let e=season20(),f=fete20();f.n+=n;s.stat20[3]+=n
 let tag=document.createElement('span'),x=W/2,y=H*.3
 if(u!=null){x=clamp(W/2+(u-X)*z,70,W-70);y=clamp(H/2+(v-Y)*z-70,96,H-70)}
 tag.className='drop18 tok20';tag.innerHTML='<b>'+e.tok+'</b>+'+n+' '+e.token+(n>1?'s':'')
 tag.style.left=x+'px';tag.style.top=y+'px';document.body.append(tag)
 tag.animate?.([{transform:'translate(-50%,0) scale(.5)',opacity:0},{offset:.2,transform:'translate(-50%,-20px) scale(1.1)',opacity:1},{offset:.8,transform:'translate(-50%,-50px)',opacity:1},{transform:'translate(-50%,-70px)',opacity:0}],{duration:2000})
 setTimeout(()=>tag.remove(),2100)
}
// Toute action qui rapporte de l’XP peut faire tomber un jeton de fête
const change0_20=change
change=function(msg,xp=0){
 if(xp>0&&!viewing17&&Math.random()<Math.min(.85,.2+xp/30))token20(xp>=20?2:1)
 change0_20(msg,xp)
 trophyWatch20()
}
const feteButton20=document.createElement('button')
feteButton20.id='fete20';feteButton20.className='cream';feteButton20.onclick=()=>panel('fete20')
document.body.append(feteButton20)
function feteTick20(){
 if(viewing17){feteButton20.hidden=true;return}
 let e=season20(),f=fete20(),ready=steps20.some((n,k)=>f.n>=n&&!(f.got>>k&1))
 feteButton20.hidden=!!tool
 feteButton20.innerHTML='<span>'+e.sign+'</span><b>'+e.tok+' '+f.n+'</b>'+(ready?'<i class="badge">!</i>':'')
 let q=$('quest').getBoundingClientRect(),u=urgentButton19.hidden?null:urgentButton19.getBoundingClientRect()
 feteButton20.style.top=((u&&u.height?u.bottom:q.bottom)+8)+'px';feteButton20.style.left=q.left+'px'
}
setInterval(feteTick20,1000)

// ---------- Étape 2 · cadeaux des villageois ----------
s.thank20??=[0,0,0,0]
const supply0_20=supply10
supply10=function(i,expected){
 let before=s.pond.orders[i],old=rank15(i)
 supply0_20(i,expected)
 if(s.pond.orders[i]===before||!receipt15)return
 let gifts=[],mat=()=>{let m=Math.floor(Math.random()*6);s.mats18[m]++;return mats18[m][1]+' '+mats18[m][0]}
 if(rank15(i)>old){let coins=25*rank15(i);s.money+=coins;gifts.push(coins+' pièces',mat(),mat())}
 if(s.thank20[i]!==today()){
  s.thank20[i]=today()
  let k=Math.floor(Math.random()*3)
  gifts.push(k===0?mat():k===1?(s.stock[feed19[0]]+=2,s.stock[63]+=2,'2 aliments pour vaches · 2 aliments pour poules'):(s.money+=20,'20 pièces'))
  let e=season20();fete20().n+=3;s.stat20[3]+=3;gifts.push('3 '+e.tok)
 }
 if(gifts.length){s.stat20[2]++;receipt15.gift20=gifts;save();if(mode==='thanks15')panel('thanks15')}
}
const thanks0_20=thanks15
thanks15=function(){
 let h=thanks0_20(),g=receipt15?.gift20
 if(!g)return h
 let card='<div class="mission gift20"><b>🎁 '+people15[receipt15.i][0]+' te fait un cadeau !</b><div>'+g.map(x=>'<span>'+x+'</span>').join('')+'</div></div>',k=h.lastIndexOf('<div class="actions15">')
 return k>=0?h.slice(0,k)+card+h.slice(k):h+card
}

// ---------- Étape 3 · trophées ----------
const trophies20=[
 ['Fermier','🌾','Parcelles récoltées',()=>s.records[0],[50,250,1000]],
 ['Cueilleur','🍎','Fruits cueillis',()=>s.records[1],[30,150,500]],
 ['Éleveur','🐄','Produits animaux',()=>s.milestones[0],[25,150,500]],
 ['Main douce','✂️','Animaux récoltés au glissement',()=>s.stat20[0],[20,100,400]],
 ['Artisan','🧁','Lots fabriqués',()=>s.milestones[1],[20,100,400]],
 ['Livreur','🚚','Commandes livrées',()=>s.records[2],[10,50,200]],
 ['Pompier','⚡','Commandes urgentes',()=>s.stat20[1],[5,25,100]],
 ['Ami du village','💐','Paniers du village',()=>total15(),[10,40,120]],
 ['Pêcheur','🎣','Poissons pêchés',()=>s.pond.totals.reduce((a,b)=>a+b,0),[10,50,200]],
 ['Marin','⛵','Voyages du bateau',()=>s.harbor.voyages,[3,15,50]],
 ['Bâtisseur','🏗️','Améliorations silo et grange',()=>s.store18[0]+s.store18[1],[2,6,12]],
 ['Mécanicien','⚙️','Niveaux de moteur',()=>s.works.reduce((a,w)=>a+(w.speed20||0),0),[3,10,25]],
 ['Festif','🎉','Jetons de fête gagnés',()=>s.stat20[3],[50,200,600]],
 ['Aventurier','⭐','Niveau atteint',()=>levelNow(),[5,10,20]]]
const tiers20=[['Bronze','#c47a3a',40,10,0],['Argent','#8d9aa8',100,25,1],['Or','#e2a90b',250,60,3]]
s.troph20??=[]
while(s.troph20.length<trophies20.length)s.troph20.push(0)
const ready20=()=>trophies20.reduce((sum,[,,,get,goals],i)=>sum+(s.troph20[i]<3&&get()>=goals[s.troph20[i]]?1:0),0)
function trophy20(){
 let n=ready20()
 return '<p>'+(n?'<b>'+n+' trophée'+(n>1?'s':'')+' à recevoir !</b>':'Chaque trophée a trois paliers : bronze, argent et or.')+'</p><div class="troph20">'+trophies20.map(([name,sign,what,get,goals],i)=>{
  let t=s.troph20[i],v=get(),goal=goals[Math.min(t,2)],[tier,color,coins,xp,mats]=tiers20[Math.min(t,2)]
  let medals=tiers20.map(([,col],k)=>'<i style="background:'+(k<t?col:'#e5d9c3')+'"></i>').join('')
  return '<div class="card20'+(t>=3?' gold20':'')+'"><span class="sign20">'+sign+'</span><div><b>'+name+'</b><small>'+what+'</small><div class="medals20">'+medals+'</div>'+
   (t>=3?'<small>Tous les paliers sont atteints</small>':'<progress max="'+goal+'" value="'+Math.min(v,goal)+'"></progress><small>'+v+' / '+goal+' · '+tier+' : '+coins+' 🪙 · '+xp+' XP'+(mats?' · '+mats+' matériau'+(mats>1?'x':''):'')+'</small>')+'</div>'+
   (t<3&&v>=goal?btn('Recevoir','claim20('+i+')'):'')+'</div>'
 }).join('')+'</div><small>Les fêtes terminées : '+(s.seasons20||0)+' trophée'+((s.seasons20||0)>1?'s':'')+' de saison.</small>'
}
function claim20(i){
 let t=s.troph20[i],[,,,get,goals]=trophies20[i]
 if(t>=3||get()<goals[t])return
 let [tier,,coins,xp,mats]=tiers20[t]
 s.troph20[i]++;s.money+=coins;for(let n=0;n<mats;n++)s.mats18[Math.floor(Math.random()*6)]++
 tone13(660,1320,0,.25,.05,'triangle')
 change('🏆 '+trophies20[i][0]+' · '+tier+' · +'+coins+' pièces',xp)
}
let trophySeen20=-1
function trophyWatch20(){
 if(viewing17)return
 let n=ready20()
 if(trophySeen20>=0&&n>trophySeen20&&!mode)note('🏆 Nouveau trophée à recevoir · Explorer → Trophées')
 trophySeen20=n
 let b=document.getElementById('trophy20');if(b)b.classList.toggle('ready20',n>0)
}
const bonus0_20=bonus
bonus=function(){let n=ready20();return btn('🏆 Trophées'+(n?' · '+n+' à recevoir':''),"panel('trophy20')")+' '+btn(season20().sign+' '+season20().name,"panel('fete20')")+bonus0_20()}
setTimeout(trophyWatch20,500)
