names.push('Ration','Lait','Truffe','Laine','Pain','Fromage','Brioche')
price.push(5,12,18,16,24,32,49,9,13,6)
names.push('Maïs','Fraise','Pomme')
cost[12]=5;cost[13]=8;secs[12]=40;secs[13]=55
names.push('Confiture','Jus de pomme','Écharpe','Muffin')
price.push(36,21,46,51)
names.push('Lait de chèvre','Fer à cheval','Truite','Carpe','Perche','Koï dorée')
price.push(17,24,15,19,17,50);names.push('Cerise','Citron','Framboise','Miel','Œuf de cane')
price.push(8,10,7,18,14)
while(s.stock.length<names.length)s.stock.push(0)
s.herd??=[{count:1,end:0},{count:0,end:0},{count:0,end:0}]
while(s.herd.length<5)s.herd.push({count:0,end:0})
s.works??=Array.from({length:3},()=>({slots:2,jobs:[]}))
while(s.works.length<5)s.works.push({slots:2,jobs:[]})
s.runs??=0
s.milestones??=[0,0,0]
const herds=['Vaches','Cochons','Moutons','Chèvres','Chevaux'],shops=['Boulangerie','Laiterie','Fabrique de rations','Confiturerie','Atelier de tissage'],shopPrice=[60,75,35,80,95],animalPrice=[35,45,40,48,70]
const recipes=[
[{id:9,n:1,time:18,needs:[[4,1]]},{id:11,n:1,time:32,needs:[[4,1],[6,1],[3,1]]}],
[{id:10,n:1,time:25,needs:[[6,2]]}],
[{id:5,n:3,time:12,needs:[[0,2],[1,1]]}]]
recipes.push([{id:15,n:1,time:26,needs:[[13,2]]},{id:16,n:1,time:15,needs:[[14,2]]}],[{id:17,n:1,time:32,needs:[[8,2]]}])
recipes[0].push({id:18,n:1,time:24,needs:[[4,1],[13,1],[3,1]]})
const symbols=['🥣','🌿','🥛','🍄','🧶','🥖','🧀','🥐']
const built=k=>items.find(o=>o[2]===k)
let active=0
function photo(i,w=62){return '<img src="v'+i+'.webp" width="'+w+'" height="'+w+'" style="object-fit:contain;filter:drop-shadow(0 3px 1px #74330c33)" alt="">'}
function openSite(k){active=k;panel(isPen(k)?'herd':'workshop')}
let siteTab19=0
function siteRow19(k){
let i=isPen(k)?penIndex(k):shopIndex(k),owned=built(k),a=isPen(k)?s.herd[i]:s.works[i],pay=fees['site'+k]
let required=siteLevel18[k],locked=!owned&&levelNow()<required
let detail=locked?'🔒 Niveau '+required:owned?(isPen(k)?a.count+' / '+penCap63(a)+' · '+names[yield9[i]]+(a.end&&!left(a.end)?' · prêts !':a.end?' · mangent':' · à nourrir'):a.jobs.length+' / '+a.slots+' en production'):(pay+' pièces · '+(isPen(k)?'enclos et animal':'2 × 2 cases'))
return '<div class="row'+(locked?' locked18':'')+'"><div class="line">'+(isPen(k)?animalPic(i):craftSign(i))+'<div>'+(isPen(k)?herds[i]:shops[i])+'<small>'+detail+'</small></div></div>'+btn(owned?'Ouvrir':'Installer',owned?'openSite('+k+')':"edit('site"+k+"')",locked||!owned&&s.money<pay)+'</div>'
}
function listSites(){
let tabs=['🐄 Animaux','🏭 Ateliers','🍎 Vergers','🐶 Compagnons']
let html='<div class="tabs cat">'+tabs.map((n,i)=>'<button class="'+(siteTab19===i?'current':'')+'" onclick="siteTab19='+i+';panel(\'sites\')">'+n+'</button>').join('')+'</div><small>Solde · '+s.money+' pièces</small>'
if(siteTab19===0)html+='<div class="row"><div class="line">'+icon(3,48)+'<div>Poulailler<small>1 aliment pour poules → 3 œufs</small></div></div>'+btn('Ouvrir',"panel('coop')")+'</div>'+[10,11,12,18,19].map(siteRow19).join('')+'<small>Nourris les animaux avec les aliments de la fabrique d’aliments, puis glisse l’outil sur eux quand ils sont prêts.</small>'
if(siteTab19===1)html+=btn('🍰 Livre de recettes',"panel('book18')")+[15,13,14,16,17,32,33,34,35,36,53,54,55,56,57,58,59,81,82,83,...Array.from({length:32},(_,i)=>84+i)].filter(k=>siteLevel18[k]).sort((a,b)=>siteLevel18[a]-siteLevel18[b]||(fees['site'+a]||0)-(fees['site'+b]||0)).map(siteRow19).join('')
if(siteTab19===2)html+=orchardPanel19()
if(siteTab19===3)html+=palsPanel19()
return html+'<p></p>'+btn('Aménager',"panel('build')")}
function penView(){
let i=penIndex(active),a=s.herd[i],r=left(a.end),ready=a.end&&!r,rest=a.count-cut19(a),full=used(1)+rest>s.caps[1]
let f=feed19[i],enough=s.stock[f]>=a.count,tool=tools19[i]
let help=!enough&&!a.end?(built(15)?btn('Fabriquer des aliments','openSite(15)'):btn('Installer la fabrique d’aliments',"edit('site15')",s.money<fees.site15)):''
return (i===4?'<small>Après la promenade, le maréchal-ferrant te remet un fer à cheval.</small>':'')+'<div class="line">'+animalPic(i)+'<div>'+a.count+' / '+penCap63(a)+' adultes<small>Production · '+a.count+' × '+names[yield9[i]]+'</small></div></div><div class="mission">'+
(a.end?(r?'Les animaux mangent · prêts dans '+r+' s':full?'Libère de la place dans la grange.':'Prêts ! Glisse '+tool[1]+' '+tool[0]+' sur les animaux pour récolter.<small>Encore '+rest+' à récolter. Ensuite, il faudra les nourrir à nouveau.</small>'):'Repas · '+a.count+' × '+names[f].toLowerCase()+'<small>Stock · '+s.stock[f]+' × '+names[f].toLowerCase()+(enough?'':' · il en faut '+a.count+', fabrique-le à la fabrique d’aliments')+'</small>')+
'<div class="bonus">'+btn(ready?full?'Grange':'Tout ramasser':r?'En cours':'Nourrir · '+[20,30,25,24,35][i]+' s','tend()',!!r||(!a.end&&!enough))+help+'</div></div>'+
(a.count<penCap63(a)&&!a.baby?btn('Acheter un animal · '+animalPrice[i]+' pièces','adopt()',!!a.end||s.money<animalPrice[i]):'')+'<p></p>'+nurseryPen14(i)+'<p></p>'+btn('Ma ferme',"panel('sites')")}
function adopt(){let i=penIndex(active),a=s.herd[i];if(a.baby||a.count>=penCap63(a)||a.end||s.money<animalPrice[i])return
a.count++;s.money-=animalPrice[i];change('',3)}
function tend(){
let i=penIndex(active),a=s.herd[i],n=a.count
if(!a.end){
if(s.stock[feed19[i]]>=n)s.stock[feed19[i]]-=n
else return
a.end=Date.now()+[20,30,25,24,35][i]*1000;a.cut19=0;closePanel();change('Repas distribué')
}else if(!left(a.end)){
n-=cut19(a)
if(used(1)+n>s.caps[1])return panel('stock')
s.stock[yield9[i]]+=n;s.milestones[0]+=n;a.end=0;a.cut19=0;closePanel();xp172(...world(built(active)),5*n);drop18(.1,...world(built(active)));change('+'+n+' × '+names[yield9[i]]+' · +'+5*n+' XP',5*n)}}
function workView(){
let i=shopIndex(active),a=s.works[i],lv=levelNow()
let html='<div class="line">'+craftSign(i)+'<div>File · '+a.jobs.length+' / '+a.slots+'<small>Les lots se fabriquent à la suite.</small></div></div>'
html+=a.jobs.map((j,m)=>queueRow(j,m,a,i)).join('')
html+=recipes[i].map((r,m)=>[r,m]).sort((x,y)=>(lv<x[0].lvl)-(lv<y[0].lvl)).map(([r,m])=>{
let lock=lv<r.lvl,needs=r.needs.map(([id,n])=>names[id]+' '+s.stock[id]+'/'+n).join(' · ')
return '<div class="mission'+(lock?' locked18':'')+'"><div class="line">'+product(r.id)+r.n+' × '+names[r.id]+' · '+fmt18(r.time)+' · +'+r.xp+' XP</div><small>'+(lock?'🔒 Débloquée au niveau '+r.lvl+' · '+r.needs.map(([id,n])=>n+' '+names[id]).join(' + '):needs)+'</small>'+(lock?'':btn('Fabriquer','enqueue('+m+')',a.jobs.length>=a.slots||r.needs.some(([id,n])=>s.stock[id]<n)))+'</div>'}).join('')
return html+(a.slots<9?btn('+1 place · '+slotCost24(a.slots)+' pièces','moreSlots()',s.money<slotCost24(a.slots)):'File maximale')+'<p></p>'+btn('🍰 Livre de recettes',"panel('book18')")+' '+btn('Tous les ateliers',"siteTab19=1;panel('sites')")}
function moreSlots(){let a=s.works[shopIndex(active)];if(a.slots<5&&s.money>=a.slots*20){s.money-=a.slots*20;a.slots++;change('')}}
function enqueue(m){
let i=shopIndex(active),a=s.works[i],r=recipes[i][m]
if(!r||levelNow()<r.lvl||a.jobs.length>=a.slots||r.needs.some(([id,n])=>s.stock[id]<n))return
for(let [id,n] of r.needs)s.stock[id]-=n
a.jobs.push({id:r.id,n:r.n,end:Math.max(Date.now(),a.jobs.at(-1)?.end||0)+1000*r.time});change('')}
function takeLot(m){
let i=shopIndex(active),a=s.works[i],j=a.jobs[m]
if(!j||left(j.end))return
if(used(1)+j.n>s.caps[1])return panel('stock')
let xp=recipes[i].find(r=>r.id===j.id)?.xp??6
s.stock[j.id]+=j.n;a.jobs.splice(m,1);s.milestones[1]++;change('',xp)}
let lastTick=''
function updateSites(){
let busy=left(s.truck||0),key=[busy,left(s.swap||0),...s.herd.map(a=>left(a.end)),...s.herd.map(a=>left(a.baby||0)),...s.works.flatMap(a=>a.jobs.map(j=>left(j.end)))].join()
if(key===lastTick)return
lastTick=key
let n=s.herd.filter(a=>a.end&&!left(a.end)).length,w=s.works.flatMap(a=>a.jobs).filter(j=>!left(j.end)).length
$('sites').innerHTML='<span>🐄</span>Animaux'+(n?'<b class="badge">'+n+'</b>':'')
$('shops22').innerHTML='<span>🏭</span>Ateliers'+(w?'<b class="badge">'+w+'</b>':'')
if(['herd','workshop','orders'].includes(mode))panel(mode)}
function availableGoods(){
let ids=[0,1,2,3,4,12,13];if(s.stock[14])ids.push(14)
for(let i=0;i<3;i++){if(built(10+i))ids.push(6+i)}
if(built(18))ids.push(19);if(built(19))ids.push(20);if(s.stock[21])ids.push(21)
if(built(13))ids.push(9,18)
if(built(16)){ids.push(15);if(built(4)||s.stock[14]>=2)ids.push(16)}
if(built(17)&&built(12))ids.push(17)
if(built(14)&&built(10))ids.push(10)
if(built(13)&&built(10))ids.push(11)
if(built(15))ids.push(5)
// Produits V18 : machine installée, recette débloquée et ingrédients à portée
let base=ids.slice()
recipes.forEach((list,i)=>{if(built(shopKind(i)))for(let r of list)if(r.id>=30&&levelNow()>=r.lvl&&(s.stock[r.id]||r.needs.every(([id])=>base.includes(id)||s.stock[id])))ids.push(r.id)})
return ids}
function truckBoard(){
let r=left(s.truck||0)
return '<div class="line">'+photo(3,78)+'<div>'+(r?'Retour dans '+r+' s':'Camion disponible')+'<small>'+s.runs+' livraison(s) · bonus toutes les 3</small></div></div>'+s.orders.map(([id,q,k],i)=>'<div class="row"><div class="line">'+product(id)+'<div>'+clients[k]+'<small>'+names[id]+' · '+s.stock[id]+' / '+q+'</small><small>+'+(q*price[id]+10+(s.runs%3===2?30:0))+' pièces · +10 XP</small></div></div>'+btn('Livrer','deliver('+i+')',!!r||s.stock[id]<q)+btn(left(s.swap||0)?left(s.swap)+' s':'Changer','swapOrder('+i+')',!!left(s.swap||0))+'</div>').join('')+btn('Ma ferme',"siteTab19=1;panel('sites')")}
function dispatch(i,id,q,k){
s.records[2]++;s.runs++;s.milestones[2]++
let bonus=s.runs%3===0?30:0;s.money+=bonus
let pool=availableGoods().filter(j=>!s.orders.some(o=>o[0]===j))
let next=pool[(s.runs-1)%pool.length]
s.orders[i]=[next,next>=4?1:next===3?2:2+2*Math.floor(Math.random()*3),(k+1)%4]
s.truck=Date.now()+10000;drop18(1)
closePanel();change('Camion parti · +'+(q*price[id]+10+bonus)+' pièces · +10 XP',10)}
function newGoals(){
s.awards??=[0,0,0]
return '<h3>Défis de la ferme</h3>'+['Ramasser les produits du bétail','Terminer des lots en atelier','Envoyer le camion'].map((a,i)=>{
let need=2+s.awards[i]
return '<div class="row"><div>'+a+'<small>'+s.milestones[i]+' / '+need+' · 30 pièces</small></div>'+btn('Recevoir','award('+i+')',s.milestones[i]<need)+'</div>'}).join('')}
function award(i){let n=2+s.awards[i];if(s.milestones[i]<n)return;s.milestones[i]-=n;s.awards[i]++;s.money+=30;closePanel();change('Défi réussi · +30 pièces',10)}
