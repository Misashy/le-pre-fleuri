s.shop16??={color:0,trim:0,sign:0,units:0,earned:0,lots:0,history:[]}
const shop16=s.shop16,colors16=['Miel','Fraise','Menthe','Lavande'],signs16=['Le Pré Fleuri','Les Paniers de Rose','Le Petit Verger','Aux Quatre Saisons'],trims16=['Nature','Fleurs','Lanternes']
const buyers16=['Marin','Alba','Lison','Hugo'],round16=()=>Math.floor(Date.now()/300000)
let draft16=null,filter16=0,quote16=0,marketFrame16=0
function hot16(r=round16()){
 return [[0,2,1,13,12],[3,4,6,14,5,9],[10,11,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,7,8]].map((g,j)=>g[(r+j*3)%g.length])
}
function rate16(i,r=round16()){return hot16(r).includes(i)?Math.ceil(price[i]*1.3):price[i]}
function offer(i){
 if(!s.stock[i])return
 selected=i;qty=1;quote16=round16();unit=rate16(i,quote16);panel('sale')
}
function delay(){
 let normal=rate16(selected,quote16),ratio=unit/normal
 return Math.max(6,Math.round((hot16(quote16).includes(selected)?10:16)*ratio**2+qty-1))
}
function sale(){
 let i=selected,p=rate16(i,quote16),max=Math.min(s.stock[i],10),open=s.stalls.includes(null)
 return '<div class="line item16">'+product(i)+'<div>'+names[i]+'<small>'+s.stock[i]+' en stock · prix conseillé '+p+' pièces</small></div></div>'+
 [['Quantité',qty,1,max,'qty'],['Prix unitaire',unit,1,price[i]*2,'unit']].map(([label,n,min,top,key])=>'<div class="row">'+label+'<div class="line">'+btn('−',key+"--;panel('sale')",n<=min)+'<b style="min-width:28px;text-align:center">'+n+'</b>'+btn('+',key+"++;panel('sale')",n>=top)+'</div></div>').join('')+
 '<div class="choices16">'+[Math.max(1,Math.floor(p*.75)),p,price[i]*2].map((v,j)=>'<button class="'+(v===unit?'on16':'')+'" onclick="unit='+v+';panel(\'sale\')">'+['Rapide','Conseillé','Maximum'][j]+'<small>'+v+' / unité</small></button>').join('')+'</div>'+
 '<div class="mission"><b>En boutique · '+delay()+' s</b><small>'+(unit>price[i]?'Gain supplémentaire de '+(unit-price[i])*qty+' pièces':unit===price[i]?'Même prix que la vente immédiate':'Prix inférieur au tarif du village')+' · +'+(qty+2)+' XP</small>'+btn(open?'Exposer · '+unit*qty+' pièces':'Boutique complète','trade(true)',!open)+'</div>'+
 '<div class="row">Vente immédiate'+btn('Vendre · '+qty*price[i]+' pièces','trade(false)')+'</div>'+btn('Retour aux lots',"panel('lots')")
}
function trade(list){
 let i=selected,j=s.stalls.indexOf(null)
 if(mode!=='sale'||qty<1||qty>s.stock[i]||qty>10||list&&j<0||unit<1||unit>price[i]*2)return
 if(list&&quote16!==round16()){quote16=round16();unit=rate16(i);panel('sale');$('modal').querySelector('.item16').insertAdjacentHTML('afterend','<small>La demande a changé. Vérifie le nouveau tarif avant de confirmer.</small>');return}
 s.stock[i]-=qty
 if(list){
  let start=Date.now(),buyer=(shop16.lots+j+i)%4
  s.stalls[j]={i,qty,start,buyer,total:unit*qty,end:start+delay()*1000}
  mode='market';$('modal').scrollTop=0;change('')
 }else{let pay=price[i]*qty;s.money+=pay;progress('sell',qty);closePanel();change('Vente · +'+pay+' pièces',qty)}
}
function collect(j=-1){
 let cash=0,xp=0
 s.stalls.forEach((a,k)=>{
  if((j!==-1&&j!==k)||!a||left(a.end))return
  shop16.lots++;shop16.units+=a.qty;shop16.earned+=a.total
  shop16.history.unshift([a.i,a.qty,a.total,a.buyer??k%4])
  shop16.history.length=Math.min(8,shop16.history.length)
  cash+=a.total;xp+=a.qty+2;s.stalls[k]=null;progress('sell',a.qty);progress('stand')
 })
 if(!cash)return
 s.money+=cash;closePanel();change('Boutique · +'+cash+' pièces · +'+xp+' XP',xp)
}
function retract16(j){
 let a=s.stalls[j];if(!a||!left(a.end))return
 let k=siloIDs11.includes(a.i)?0:1
 if(used(k)+a.qty>s.caps[k])return panel(k?'stock':'silo')
 s.stock[a.i]+=a.qty;s.stalls[j]=null;change('')
}
function expand16(){
 let n=s.stalls.length,p=n===3?55:95
 if(n>=5||s.money<p)return
 s.stalls.push(null);s.money-=p;change('')
}
function nav16(){
 return '<div class="choices16">'+['market','decor16','history16'].map((m,i)=>'<button class="'+(mode===m?'on16':'')+'" onclick="tab16(\''+m+'\')">'+['Boutique','Décor','Bilan'][i]+'</button>').join('')+'</div>'
}
function tab16(m){if(m==='decor16')draft16={color:shop16.color,sign:shop16.sign,trim:shop16.trim};panel(m)}
function banner16(style){
 return '<div class="banner16"><canvas id="booth16" width="796" height="250" aria-label="Aperçu de la boutique"></canvas><div><b>'+signs16[style.sign]+'</b><small>'+s.money+' pièces</small></div></div>'
}
function market(){
 let cash=s.stalls.reduce((n,a)=>n+(a&&!left(a.end)?a.total:0),0),n=s.stalls.length
 let goods=hot16()
 return banner16(shop16)+nav16()+'<div class="line demand16">Très demandés <small id="clock16">'+clock16()+'</small></div><div class="hot16">'+goods.map(i=>'<button onclick="offer('+i+')" '+(s.stock[i]?'':'disabled')+'>'+product(i)+'<span>'+names[i]+'<small>'+rate16(i)+' 🪙 · ×'+s.stock[i]+'</small></span></button>').join('')+'</div>'+
 (cash?'<div class="take16">'+btn('Tout encaisser · '+cash+' pièces','collect()')+'</div>':'')+
 s.stalls.map((a,j)=>{
 if(!a)return '<button class="empty16" onclick="filter16=0;panel(\'lots\')">＋ Choisir un lot · emplacement '+(j+1)+'</button>'
 let waiting=left(a.end),k=siloIDs11.includes(a.i)?0:1,full=used(k)+a.qty>s.caps[k]
 return '<div class="row slot16"><div class="line">'+product(a.i)+'<div>'+names[a.i]+' × '+a.qty+'<small>'+buyers16[a.buyer??j%4]+' · '+a.total+' pièces</small>'+(waiting?'<small id="wait16'+j+'">Vente dans '+waiting+' s</small>':'<small class="yes15">Vendu</small>')+'</div></div>'+(waiting?btn(full?'Stock plein':'Retirer','retract16('+j+')',full):btn('Encaisser','collect('+j+')'))+'</div>'
 }).join('')+(n<5?'<div class="row">Emplacement '+(n+1)+btn('Ajouter · '+(n===3?55:95)+' pièces','expand16()',s.money<(n===3?55:95))+'</div>':'')+
 '<div class="actions15">'+btn('Silo',"panel('silo')")+btn('Grange',"panel('stock')")+btn('Commandes',"panel('orders')")+'</div><small>Les clients sont simulés. Le prix et le délai restent fixes une fois le lot exposé.</small>'
}
function lots16(){
 let ids=names.map((_,i)=>i).filter(i=>s.stock[i]&&(!filter16||siloIDs11.includes(i)===(filter16===1)))
 ids.sort((a,b)=>Number(hot16().includes(b))-Number(hot16().includes(a)))
 return switches13(['Tout','Silo','Grange'],filter16,i=>"filter16="+i+";panel('lots')")+
 '<small>Les tarifs conseillés suivent la demande du village.</small>'+
 (ids.map(i=>'<div class="row"><div class="line">'+product(i)+'<div>'+names[i]+' × '+s.stock[i]+'<small>'+(hot16().includes(i)?'★ Très demandé · ':'')+rate16(i)+' pièces / unité</small></div></div>'+btn('Choisir','offer('+i+')')+'</div>').join('')||'<p>Aucun produit en réserve.</p>')+btn('Ma boutique',"panel('market')")
}
function history16(){
 return nav16()+'<div class="mission">Recettes de la boutique<h2>'+shop16.earned+' pièces</h2>'+shop16.lots+' lot'+(shop16.lots===1?'':'s')+' · '+shop16.units+' produit'+(shop16.units===1?'':'s')+'<small>Depuis la V16, après encaissement. Les ventes immédiates sont exclues.</small></div><h3>Derniers encaissements</h3>'+
 (shop16.history.map(([i,q,total,b])=>'<div class="row"><div class="line">'+product(i)+'<div>'+names[i]+' × '+q+'<small>'+buyers16[b]+'</small></div></div>+'+total+' pièces</div>').join('')||'<p>Expose un premier lot pour faire venir un client.</p>')
}
function decor16(){
 return banner16(draft16)+nav16()+[['Enseigne','sign',signs16],['Store','color',colors16],['Ornements','trim',trims16]].map(([label,key,opts])=>'<h3>'+label+'</h3><div class="choices16 '+key+'">'+opts.map((name,i)=>'<button class="'+(draft16[key]===i?'on16':'')+'" onclick="draft16.'+key+'='+i+';panel(\'decor16\')">'+name+'</button>').join('')+'</div>').join('')+
 '<div class="actions15">'+btn('Appliquer gratuitement','apply16()')+btn('Annuler',"panel('market')")+'</div>'
}
function apply16(){if(!draft16)return;Object.assign(shop16,draft16);revision++;closePanel();let [x,y]=world(built(2));travel(x,y-30,1.15);change('Nouvelle boutique installée')}
function clock16(){let n=300-Math.floor(Date.now()/1000)%300;return Math.floor(n/60)+' min '+String(n%60).padStart(2,'0')+' s'}
let lastSales='',period16=round16()
function salesTick(){
 let key=s.stalls.map(a=>a?left(a.end)?1:2:0).join()
 let changed=period16!==round16()
 period16=round16()
 if(key!==lastSales||changed){
  lastSales=key;taskHUD()
  if(mode==='market'||mode==='lots'&&changed)panel(mode)
 }
 if(mode==='market'){
  if($('clock16'))$('clock16').textContent=clock16()
  s.stalls.forEach((a,i)=>{if(a&&$('wait16'+i))$('wait16'+i).textContent='Vente dans '+left(a.end)+' s'})
 }
}
const tint16=['#f7ac29','#d74146','#229d76','#8d59c6']
function shopArt16(x,y,w,flip,style=shop16){
 let h=sprite(2,x,y,w,flip)
 if(!h)return 0
 c.save();c.translate(x,y-h);c.scale((flip?-1:1)*w/260,h/250);c.translate(-130,0)
 if(style.color){
  for(let n=0;n<7;n+=2){
   let u=30+20.1*n,v=54+6.9*n
   let g=c.createLinearGradient(0,-45,0,26)
   g.addColorStop(0,tint16[style.color]);g.addColorStop(.24,tint16[style.color]);g.addColorStop(.7,tint16[style.color]);g.addColorStop(.79,'#ffffffaa');g.addColorStop(.85,tint16[style.color]);g.addColorStop(1,tint16[style.color])
   c.save();c.translate(u,v);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(35,-16,57,-46);c.lineTo(77,-39);c.quadraticCurveTo(53,-10,20,7);c.lineTo(20,21);c.quadraticCurveTo(13,32,1,18);c.closePath();c.fillStyle=g;c.fill();c.restore()
  }
 }
 if(style.trim===1){
  for(let j=0;j<2;j++)for(let n=0;n<14;n++){
   let u=24+211*j+Math.cos(n*2.4)*14,v=185-j*8+Math.sin(n*2.4)*10
   oval(u,v,7,6,'#49852a');oval(u-2,v-5,5,5,['#ff709a','#fff2c5','#f8b634'][n%3]);oval(u-2,v-5,2,2,'#ffb920')
  }
 }else if(style.trim===2){
  for(let j of [0,1]){
   let u=27+143*j,v=90+48*j
   line(u,v-22,u,v,3,'#562d22');oval(u,v,17,17,'#ffbc404a');puff(u,v,10,13,'#fffec3','#ff791b')
   for(let d of [-11,11])line(u-6,v+d,u+6,v+d,4,'#673126')
  }
 }
 c.restore()
 if(style.sign||style.trim||style.color){
  c.save();c.translate(x+(flip?23:-23),y-23);c.rotate(flip?-.33:.33)
  c.font='bold 9px Trebuchet MS, sans-serif';c.textAlign='center'
  let text=signs16[style.sign],ww=c.measureText(text).width+14
  c.beginPath();c.roundRect(-ww/2,-8,ww,16,5);c.fillStyle='#653822';c.fill();c.lineWidth=1.6;c.strokeStyle='#edb65f';c.stroke();c.fillStyle='#fff7ce';c.fillText(text,0,3);c.restore()
 }
 return h
}
function shopper16(a,j,x,y,flip,now){
 let age=(now-(a.start??a.end-14000))/1000,remain=(a.end-now)/1000
 if(remain< -3)return
 let arrive=clamp(age/3,0,1),leave=clamp(-remain/3,0,1),walk=1-arrive+leave
 let pos=j<3?j:j-2.5,side=j%2?1:-1
 let u=x+flip*((pos-1)*33-22+side*walk*58),v=y+40+(pos-1)*10+(j>=3?23:0)+walk*24
 let wave=Math.sin(walk*21),lift=walk?Math.abs(wave)*1.8:Math.sin(now*.003+j)*.5
 let i=a.buyer??j%4
 c.save();c.globalAlpha=clamp((1-walk)*4,0,1);shade(u,v,15,5)
 c.translate(u,v);c.scale(flip*(leave?side:arrive<1?-side:1)*.84,.84)
 person15(i,walk?wave:0,remain>0&&remain<1.6)
 c.translate(0,-lift)
 if(remain<0){
  c.beginPath();c.arc(10,-15,6,Math.PI,Math.PI*2);c.strokeStyle='#9a502a';c.lineWidth=2;c.stroke()
  puff(10,-12,9,6,'#ffc056','#914821');line(2,-15,18,-15,2,'#ffdb85')
  let f=clamp(-remain/1.35,0,1);c.globalAlpha*=1-f;oval(0,-60-f*28,8,8,'#ce7723');oval(0,-61-f*28,7,7,'#ffdb44')
 }else if(remain<3){
  oval(0,-62,12,10,'#fff9d6');line(-4,-62,-1,-59,2,'#589228');line(-1,-59,5,-65,2,'#589228')
 }
 c.restore()
}
function shoppers16(x,y,flip,now){
 let sorted=[]
 s.stalls.forEach((a,j)=>{if(a&&a.end>now-3000)sorted.push(j)})
 for(let j of sorted.sort((a,b)=>a-b))shopper16(s.stalls[j],j,x,y,flip,now)
}
function roadside(){
 let o=built(2),[x,y]=world(o)
 if(o===picked||!inView9(x,y,175))return
 shoppers16(x,y,o[4]?-1:1,Date.now())
 let cash=s.stalls.reduce((n,a)=>n+(a&&!left(a.end)?a.total:0),0)
 if(cash){let w=label(x,y-142,'+'+cash+' pièces','#ffe271');targets.push({obj:o,x,y:y-142+17/z,w,h:36/z})}
}
function display16(){
 let canvas=$('booth16')
 if(!canvas||!canvas.getContext||!['market','decor16'].includes(mode))return
 let old=c
 try{
  c=canvas.getContext('2d');c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,398,125)
  oval(107,89,113,26,'#d7c474');oval(103,85,110,24,'#f7d68a')
  c.translate(106,72);c.scale(.63,.63)
  shade(0,4,126,37,.55);shopArt16(0,36,149,false,mode==='market'?shop16:draft16)
  shoppers16(0,0,1,Date.now())
 }finally{c=old}
}
