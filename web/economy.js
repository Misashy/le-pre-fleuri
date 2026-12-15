names.push('Farine')
price.push(13)
s.stock[4]??=0
const siloIDs11=[0,1,2,12,13,14,25,26,27]
const used=k=>s.stock.reduce((sum,n,i)=>sum+(siloIDs11.includes(i)===!k?n:0),0)
s.caps??=[Math.max(40,used(0)),Math.max(20,used(1))]
s.stalls??=[null,null,null]
s.tasks??=[{id:0,n:0},{id:1,n:0},{id:2,n:0}]
s.done??=0
const goals=[
['harvest','Récolter des parcelles',4,0],['sell','Vendre des produits',2,4],['order','Livrer une commande',1,5],
['sow','Semer des parcelles',5,1],['egg','Ramasser des œufs',2,3],['mill','Produire de la farine',1,6],
['wheat','Récolter du blé',6,0],['order','Livrer des commandes',2,5],['stand','Encaisser un lot au marché',1,4]]
const target=q=>goals[q.id%9][2]+Math.min(4,Math.floor(q.id/9))
const reward=q=>15+5*(q.id%3)+5*Math.floor(q.id/9)
function progress(event,n=1){dailyAdd(event,n);for(let q of s.tasks)if(goals[q.id%9][0]===event)q.n=Math.min(target(q),q.n+n)}
function claim(i){
let q=s.tasks[i];if(q.n<target(q))return
s.done++;let pay=reward(q)+(s.done%3===0?40:0);s.money+=pay;s.tasks[i]={id:q.id+3,n:0}
closePanel();change('Quête terminée · +'+pay+' pièces · +10 XP',10)}
function taskHUD(){
$('menu14').classList.toggle('sold16',s.stalls.some(a=>a&&!left(a.end)))
let q=s.tasks.find(a=>a.n>=target(a))||s.tasks[0],ready=s.tasks.filter(a=>a.n>=target(a)).length+Number(!journal().paid&&challenges.every((a,i)=>s.daily.counts[i]>=a[2]))
$('quest').innerHTML=icon(7,36)+'<span>'+(ready?'Récompense disponible':goals[q.id%9][1])+'<small>Quêtes · '+q.n+' / '+target(q)+'</small></span>'+(ready?'<b class="badge">'+ready+'</b>':'')
$('market').innerHTML='<img src="2.webp" width="43">Marché'+(s.stalls.some(a=>a&&!left(a.end))?'<b class="badge">!</b>':'')
$('barn').innerHTML=icon(6)+'Stocks'
bookBadge18()
}
function tasks(){
return '<div class="bonus">Bonus de 40 pièces tous les 3 objectifs · '+s.done%3+' / 3</div>'+s.tasks.map((q,i)=>{
let [,text,,pic]=goals[q.id%9],n=target(q)
return '<div class="mission"><div class="line">'+icon(pic,40)+'<div>'+text+'<small>'+reward(q)+' pièces · 10 XP</small></div></div><div class="row"><progress value="'+q.n+'" max="'+n+'"></progress>'+q.n+' / '+n+' '+btn('Recevoir','claim('+i+')',q.n<n)+'</div></div>'}).join('')+btn('Commandes',"panel('orders')")}
function product(i){if(i>=30)return art18(i);if(i>=25)return icon11(i);if(i>=21)return icon10(i-21);if(i>=15)return '<span style="font-size:30px">'+artisan[i-15]+'</span>';if(i>=12)return '<img class="icon" src="'+(i===14?'4.webp':'d'+(i-6)+'.webp')+'" alt="">';return i>=5?'<span style="font-size:30px">'+symbols[i-4]+'</span>':i===4?'<span style="font-size:32px">🥣</span>':icon(i,39)}
function expand(k){
let pay=s.caps[k]*2;if(s.money<pay)return
s.money-=pay;s.caps[k]+=levelNow()>=4?15:10;change('',3)}
function storage(k){
let n=used(k),cap=s.caps[k]
return '<div class="tabs">'+['Silo','Grange','Marché'].map((a,i)=>'<button class="'+(k===i?'current':'')+'" onclick="panel(\''+['silo','stock','market'][i]+'\')">'+a+'</button>').join('')+'</div><div class="row"><progress value="'+n+'" max="'+cap+'"></progress>'+n+' / '+cap+'</div>'+store18(k)+
(k?names.map((_,i)=>i).filter(i=>!siloIDs11.includes(i)&&(i<30||s.stock[i])):siloIDs11).map(i=>'<div class="row"><div class="line">'+product(i)+'<div>'+names[i]+' × '+s.stock[i]+'<small>'+price[i]+' pièces / unité</small></div></div>'+btn('Vendre','offer('+i+')',!s.stock[i])+'</div>').join('')+
'<small>'+(k?'Les poules donnent des œufs. Le moulin produit la farine.':'Les semis utilisent tes réserves en priorité. À zéro, le blé est gratuit.')+'</small>'}
let selected=0,qty=1,unit=1
function grind(){
if(s.stock[0]<4||used(1)>=s.caps[1])return
s.stock[0]-=4;s.stock[4]++;progress('mill');closePanel();change('Farine rangée dans la grange · +5 XP',5)}
if(!s.tasks[0].n&&!s.done){
$('tip').hidden=false
window.addEventListener('pointerdown',()=>$('tip').hidden=true,{once:true})
}
