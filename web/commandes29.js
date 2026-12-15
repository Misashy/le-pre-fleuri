// V29 · commandes plus vivantes.
// 1. Les habitants viennent au stand de la ferme avec une bulle de commande ; on les touche pour livrer.
// 2. Tableau du camion en cartes.  3. Journal des ventes (s.sales29).
// Chargé après decor28.js et avant cloud18.js.
s.sales29??=[]

// ---------- Pièces qui volent jusqu’au compteur ----------
function coins29(u,v,amount){
 if(viewing17||!amount)return
 let x=clamp(W/2+(u-X)*z,36,W-36),y=clamp(H/2+(v-Y)*z-14,84,H-28)
 let el=document.createElement('span');el.className='flight172 coin29'
 el.innerHTML=icon(4)+'<b>+'+amount+'</b>';el.style.left=x+'px';el.style.top=y+'px'
 document.body.append(el)
 let r=$('cash').getBoundingClientRect(),dx=r.left+24-x,dy=r.top+r.height/2-y,quiet=quiet172()
 el.animate(quiet?[{opacity:1},{opacity:0,transform:'translateY(-28px)'}]:[
  {transform:'scale(.4)',opacity:0},{offset:.16,transform:'translateY(-30px) scale(1.15)',opacity:1},
  {offset:.4,transform:'translateY(-44px) scale(1)',opacity:1},
  {offset:.95,transform:'translate('+dx+'px,'+dy+'px) scale(.75)',opacity:1},
  {transform:'translate('+dx+'px,'+dy+'px) scale(.3)',opacity:0}],{duration:quiet?650:1100,easing:'ease-in-out'}).onfinish=()=>{
  el.remove();if(!quiet)$('cash').animate([{scale:1},{scale:1.15},{scale:1}],{duration:260})}
}

// ---------- Habitants au stand ----------
const vis29=[];let next29=0
const max29=()=>levelNow()>=10?3:2
function stall29(){return built(2)}
function spot29(n){let o=stall29();if(!o)return iso(-2.6,3.2+n*.9);let d=placeOffset(o);return iso(o[0]+d-1.1+n*1.3,o[1]+d+1.8-n*.35)}
function door29(){return iso(-2,b[3]+1.2)}
function pos29(v){
 let to=spot29(v.slot),from=door29()
 if(v.phase===1)return [to[0],to[1],0,v.dir]
 let p=clamp((t-v.t0)/v.dur,0,1),e=p*p*(3-2*p)
 if(v.phase===2)[from,to]=[to,from]
 return [from[0]+(to[0]-from[0])*e,from[1]+(to[1]-from[1])*e,p<1?Math.sin(e*v.dur*7):0,Math.sign(to[0]-from[0])||1]
}
function add29(i){
 let used=vis29.map(v=>v.slot),slot=[0,1,2].find(n=>!used.includes(n))
 let to=spot29(slot),from=door29(),d=Math.hypot(to[0]-from[0],to[1]-from[1])
 vis29.push({i,slot,phase:0,t0:t,dur:clamp(d/55,2,14),dir:1,wait:0})
}
function update29(){
 for(let v of vis29){
  if(v.phase!==1&&t-v.t0>=v.dur){if(v.phase===0){v.phase=1;v.t1=t;v.dir=-1}else v.gone=true}
  if(v.phase===1&&t-v.t1>240){v.phase=2;v.t0=t}
 }
 for(let n=vis29.length-1;n>=0;n--)if(vis29[n].gone){vis29.splice(n,1);next29=Math.max(next29,t+14)}
 let guest=s.visit15[1]>Date.now()?s.visit15[0]:-1
 if(guest>=0&&!vis29.some(v=>v.i===guest)){
  if(vis29.length>=max29()){let w=vis29.find(v=>v.phase===1);if(w){w.phase=2;w.t0=t}}
  else return add29(guest)
 }
 if(vis29.length<max29()&&t>=next29&&levelNow()>=2){
  let free=people15.map((_,i)=>i).filter(i=>!vis29.some(v=>v.i===i))
  if(free.length){add29(free[Math.floor(rand(Math.floor(t),vis29.length)*free.length)]);next29=t+(vis29.length?9:3)}
 }
}
function visitors29(){
 if(viewing17||tool)return
 update29()
 let list=vis29.map(v=>[v,...pos29(v)]).sort((a,b)=>a[2]-b[2])
 for(let [v,x,y,pace,dir] of list){
  shade(x,y,16,5,.64)
  c.save();c.translate(x,y);c.scale(dir,1);person15(v.i,quiet172()?0:pace,v.phase===2&&v.happy);c.restore()
  if(v.happy&&v.phase===2&&!quiet172())for(let k=0;k<3;k++){let f=((t-v.t0)*.7+k/3)%1;c.save();c.globalAlpha=1-f;c.font='14px sans-serif';c.textAlign='center';c.fillText('💛',x+(k-1)*9,y-62-f*30);c.restore()}
  if(v.phase!==1)continue
  let {goods,ready,amount}=terms10(v.i),bob=quiet172()?0:Math.sin(t*2.2+v.slot)*2
  let [l,top,w,h]=bubble26(x,y-64+bob,goods.slice(0,3).map(g=>g[0]),0)
  // quantités et état
  goods.slice(0,3).forEach(([id,q],k)=>{let ok=s.stock[id]>=q;c.save();c.font='900 11px sans-serif';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#fff8e4';let tx=l+21+k*30,ty=top+h-4;c.strokeText(q,tx+9,ty);c.fillStyle=ok?'#2f8a1e':'#a8401c';c.fillText(q,tx+9,ty);c.restore()})
  if(ready){c.save();oval(l+w-2,top+2,9,9,'#5cc63a');c.strokeStyle='#ffffff';c.lineWidth=2.4;c.beginPath();c.moveTo(l+w-6,top+2);c.lineTo(l+w-3,top+5);c.lineTo(l+w+2,top-2);c.stroke();c.restore()}
  pill29(x,y+11,amount,ready)
  hits15.push({x,y:top+70+h/2,w:Math.max(w,40),i:v.i,local:true,v29:v})
  hits15.push({x,y:y+3,w:34,i:v.i,local:true,v29:v,body:true})
 }
}
farmGuest15=visitors29

function pill29(x,y,amount,ready){
 c.save();c.font='800 11px sans-serif';let txt=amount+'',w=c.measureText(txt).width+26
 c.fillStyle=ready?'#e4ffd0':'#fff8e4';c.strokeStyle=ready?'#5cc63a':'#e0bd7a';c.lineWidth=1.5;c.beginPath();c.roundRect(x-w/2,y-8,w,16,8);c.fill();c.stroke()
 oval(x-w/2+9,y,5.5,5.5,'#ffc83a');oval(x-w/2+9,y,3.2,3.2,'#ffdf73')
 c.fillStyle='#6b3a14';c.textAlign='left';c.textBaseline='middle';c.fillText(txt,x-w/2+18,y+.5);c.restore()
}
function serve29(v){
 let i=v.i;who15=i;local15=true
 let {n,ready}=terms10(i);if(!ready)return false
 let m0=s.money,[x,y]=pos29(v)
 supply10(i,n)
 if(mode==='thanks15')closePanel()
 let got=s.money-m0;coins29(x,y-40,got);xp172(x,y-60,8);burst(x,y-30)
 note(['Merci, c’est parfait !','Super, merci beaucoup !','Ça tombe à pic !','Tu es un amour !'][n%4]+' · +'+got+' pièces'+(receipt15?.festival?' · Fête de la place !':''))
 return true
}
const meet0_29=meet15
meet15=function(i,local=false){
 let v=vis29.find(v=>v.i===i&&v.phase===1)
 if(local&&v&&!tool&&serve29(v))return
 return meet0_29(i,local)
}
const invite0_29=invite15
invite15=function(i){
 s.visit15=[i,Date.now()+90000];save()
 let [x,y]=spot29(0);travel(x,y-30,1.22);note(people15[i][0]+' arrive à ton stand')
}

// ---------- Journal des ventes ----------
// [date, type, pièces, référence] · types : 0 panier d’habitant, 1 camion, 2 commande urgente, 3 vente au village, 4 boutique
const kinds29=['Panier','Camion','Urgent','Village','Boutique'],pics29=['🧺','🚚','⚡','🏘️','🏪']
function log29(type,coins,ref=0){
 if(coins<=0)return
 s.sales29.unshift([Date.now(),type,coins,ref]);if(s.sales29.length>40)s.sales29.length=40
}
function track29(fn,type,ref){
 return function(...a){let m=s.money;let r=fn.apply(this,a);log29(type,s.money-m,ref(...a));return r}
}
supply10=(old=>function(i,expected){
 let m=s.money,r=old(i,expected),got=s.money-m
 if(got>0){log29(0,got,i);let v=vis29.find(v=>v.i===i&&v.phase===1);if(v){v.phase=2;v.t0=t;v.happy=true;next29=Math.max(next29,t+10)}}
 return r})(supply10)
const dispatch0_29=dispatch
dispatch=function(i,id,q,k){let m=s.money;dispatch0_29(i,id,q,k);let [x,y]=iso(-2,1);coins29(x,y-40,q*price[id]+10+s.money-m)}
deliver=(old=>function(i){let id=s.orders[i]?.[0]??0,m=s.money,r=old(i);log29(1,s.money-m,id);return r})(deliver)
deliver19=track29(deliver19,2,()=>0)
deal9=track29(deal9,3,i=>deals9[i]?.[0]??0)
function sales29(){
 let day=today(),list=s.sales29,todayList=list.filter(e=>new Date(e[0]).toLocaleDateString('sv-SE')===day)
 let sum=todayList.reduce((a,e)=>a+e[2],0),best=[0,0,0,0,0];for(let e of list)best[e[1]]+=e[2]
 let fmt=d=>{let a=new Date(d);return a.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}
 let who=e=>e[1]===0?people15[e[3]]?.[0]+' · '+people15[e[3]]?.[1]:e[1]===1?(names[e[3]]||'Livraison')+' · camion':e[1]===3?names[e[3]]+' · village':kinds29[e[1]]
 return '<div class="sum29"><div><b>'+sum+' 🪙</b><small>aujourd’hui · '+todayList.length+' vente'+(todayList.length>1?'s':'')+'</small></div>'+
  best.map((v,k)=>v?'<span>'+pics29[k]+' '+v+'</span>':'').join('')+'</div>'+
  (list.length?'<div class="log29">'+list.map(e=>'<div class="row29"><span class="pic29">'+pics29[e[1]]+'</span><div><b>'+who(e)+'</b><small>'+kinds29[e[1]]+' · '+fmt(e[0])+'</small></div><strong>+'+e[2]+' 🪙</strong></div>').join('')+'</div>':'<p>Aucune vente pour le moment. Livre un panier, une commande ou le camion !</p>')+
  '<div class="actions15">'+btn('Retour aux livraisons',"panel('orders')")+'</div>'
}

// ---------- Tableau du camion en cartes ----------
truckBoard=function(){
 let r=left(s.truck||0),bonusNext=s.runs%3===2
 return '<div class="truck29">'+photo(3,78)+'<div><b>'+(r?'Le camion revient dans '+r+' s':'Le camion attend ta commande')+'</b><small>'+s.runs+' livraison'+(s.runs>1?'s':'')+' · bonus de 30 pièces toutes les 3'+(bonusNext?' · <em>prochaine !</em>':'')+'</small>'+(r?'<progress value="'+(10-r)+'" max="10"></progress>':'')+'</div></div>'+
 '<div class="board29">'+s.orders.map(([id,q,k],i)=>{
  let have=s.stock[id],ok=have>=q,pay=q*price[id]+10+(bonusNext?30:0),sw=left(s.swap||0)
  return '<div class="card29'+(ok?' ok29':'')+'"><small class="client29">'+clients[k]+'</small><div class="pic29">'+product(id)+'<span class="qty29">'+Math.min(have,q)+'/'+q+'</span></div><b>'+names[id]+'</b><span class="pay29">'+icon(4,18)+pay+' · '+icon(7,18)+'10</span>'+
   btn(ok?'Livrer':'Manque '+(q-have),'deliver('+i+')',!!r||!ok)+'<button class="swap29" onclick="swapOrder('+i+')" '+(sw?'disabled':'')+' title="Changer de commande">'+(sw?sw+' s':'↻')+'</button></div>'
 }).join('')+'</div>'
}

// ---------- Panneau « Livraisons » : journal + habitants au stand ----------
const panel0_29=panel
panel=function(m){
 if(m!=='sales29')return panel0_29(m)
 if(viewing17)return
 panel0_29('orders')
 mode='sales29'
 $('modal').innerHTML='<button aria-label="Fermer" onclick="closePanel()" class="close wood">×</button><h2>Journal des ventes</h2>'+sales29()
}
const ordersHead29=()=>{
 let here=vis29.filter(v=>v.phase===1).map(v=>people15[v.i][0])
 return '<div class="head29">'+btn('📒 Journal des ventes',"panel('sales29')")+'<small>'+(here.length?'Au stand : '+here.join(', ')+' · touche-les pour livrer':'Les habitants passent à ton stand avec leur panier')+'</small></div>'
}
const urgentCard0_29=urgentCard19
urgentCard19=function(){return (mode==='orders'?ordersHead29():'')+urgentCard0_29()}

document.head.insertAdjacentHTML('beforeend','<style>'+
'.coin29 b{color:#ffe36b}'+
'.head29{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px}.head29 small{flex:1;min-width:160px;color:#7a4a22}'+
'.truck29{display:flex;gap:12px;align-items:center;background:#fff3d2;border:2px solid #e9c27a;border-radius:16px;padding:8px 12px;margin:8px 0}.truck29 small{display:block;color:#7a4a22}.truck29 em{color:#c0391b;font-style:normal;font-weight:800}.truck29 progress{width:100%;height:8px;accent-color:#5cc63a}'+
'.board29{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin:6px 0 10px}'+
'.card29{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 8px 8px;border-radius:16px;background:linear-gradient(#fffaf0,#ffefcf);border:2px solid #e2b877;box-shadow:0 3px 0 #c98f4e;text-align:center}'+
'.card29.ok29{border-color:#7cc95a;box-shadow:0 3px 0 #4f9a35;background:linear-gradient(#f6ffe9,#e4f7cf)}'+
'.client29{font-weight:700;color:#8a5a2b}.pic29{position:relative}.pic29 .icon,.pic29 svg,.pic29 img{width:54px;height:54px}'+
'.qty29{position:absolute;right:-14px;bottom:-4px;background:#fff;border:2px solid #e2b877;border-radius:10px;padding:0 5px;font-weight:900;font-size:13px;color:#7a3a14}.ok29 .qty29{border-color:#7cc95a;color:#2f7a1e}'+
'.pay29{display:flex;align-items:center;gap:3px;font-weight:800;color:#6b3a14}.pay29 svg{width:18px;height:18px}.card29 .action{width:100%}'+
'.swap29{position:absolute;top:6px;right:6px;border:0;background:#ffe6b0;border-radius:10px;padding:2px 7px;font-weight:900;color:#8a5a2b;cursor:pointer}.swap29:disabled{opacity:.6}'+
'.sum29{display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:linear-gradient(#fff8dc,#ffeab0);border:2px solid #e9b949;border-radius:16px;padding:10px 12px;margin-bottom:10px}.sum29 div{flex:1;min-width:140px}.sum29 b{font-size:24px;color:#6b3a14}.sum29 small{display:block;color:#7a4a22}.sum29 span{background:#fff;border-radius:10px;padding:2px 8px;font-weight:800;color:#6b3a14}'+
'.log29{display:flex;flex-direction:column;gap:6px}.row29{display:flex;align-items:center;gap:10px;background:#fffaf0;border:1px solid #ecd29c;border-radius:12px;padding:6px 10px}.row29 div{flex:1}.row29 small{display:block;color:#8a5a2b}.row29 strong{color:#2f7a1e}.row29 .pic29{font-size:22px}'+
'</style>')
