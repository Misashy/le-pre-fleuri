// V65 · Roue de la fortune (niv 8), pass de saison (niv 11), coursière (niv 14), péniche du fleuve (niv 17), mine et fonderies (niv 24).
// Dessins : v65_*.webp (charte/atlas65.py). Tout s'ouvre depuis le menu « Monde » ; la coursière attend près du tableau
// des commandes quand elle apporte un colis, la péniche est amarrée sur le fleuve, au sud du pont.
// Sauvegarde : s.wheel65, s.pass65, s.cour65, s.barge65, s.mine65 (objets d'entiers). Chargé après ateliers64.js.

const art65=k=>img53('v65_'+k+'.webp')
const A65={};['mine','fonderie','wagon','lingots','roue','coffre','ticket','banniere','medbois','medor','cadenas','couronne','cour_debout','cour_marche','cour_salue','pen_charge','pen_vide','pen_voile','quai'].forEach(k=>A65[k]=art65(k))
const src65=k=>'v65_'+k+'.webp'
const rnd65=n=>Math.floor(Math.random()*n)
const lock65={roue:8,pass:11,cour:14,barge:17,mine:24}
function open65(m){if(levelNow()<lock65[m])return note('🔒 Niveau '+lock65[m]);panel(m+'65')}
function head65(title){return '<button aria-label="Fermer" onclick="closePanel()" class="close wood">×</button><h2>'+title+'</h2>'}
// Produits que le joueur sait déjà faire (pour la coursière et la péniche)
function pool65(){
 const L=levelNow(),ids=new Set([0,1,2,12,13,3,6])
 recipes.forEach((l,i)=>{if(i===2||!built(shopKind(i)))return;for(const r of l)if(r.lvl<=L&&price[r.id]>0)ids.add(r.id)})
 return [...ids]
}
function pick65(n){const p=pool65(),out=[];while(out.length<n&&out.length<p.length){const id=p[rnd65(p.length)];if(!out.includes(id))out.push(id)}return out}
const gift65=(r,why)=>{
 if(r.c)s.money+=r.c;if(r.g)earn53(r.g,why);if(r.xp)s.xp+=r.xp;if(r.id!=null)s.stock[r.id]=(s.stock[r.id]||0)+r.n
 return r.c?r.c+' pièces':r.g?r.g+' 💎':r.xp?r.xp+' XP':r.n+' '+names[r.id]
}

// ---------- 1. Roue de la fortune : un tour gratuit par jour, puis 4 💎 le tour ----------
s.wheel65??={day:'',spins:0}
const wheelGifts65=[{c:100,w:22,t:'100'},{g:1,w:14,t:'💎'},{c:250,w:14,t:'250'},{chest:1,w:8,t:'🎁'},{c:150,w:18,t:'150'},{xp:80,w:12,t:'XP'},{g:3,w:6,t:'3💎'},{c:500,w:6,t:'500'}]
let spin65=null   // {from,to,start,i}
const free65=()=>s.wheel65.day!==today()
function wheelDraw65(){
 const el=$('wheel65');if(!el)return;const g=el.getContext('2d'),im=A65.roue;g.clearRect(0,0,el.width,el.height)
 if(!ready53(im))return
 const sc=el.height/420,cx=198*sc,cy=197*sc,R=132*sc
 let a=0;if(spin65){const p=Math.min(1,(performance.now()-spin65.start)/3600),e=1-Math.pow(1-p,3);a=spin65.from+(spin65.to-spin65.from)*e}else a=s.wheel65.rot||0
 g.drawImage(im,0,0,397*sc,420*sc)
 g.save();g.beginPath();g.arc(cx,cy,R,0,7);g.clip();g.translate(cx,cy);g.rotate(a*Math.PI/180);g.translate(-cx,-cy);g.drawImage(im,0,0,397*sc,420*sc)
 g.translate(cx,cy);g.font='900 '+Math.round(20*sc)+'px Trebuchet MS';g.textAlign='center';g.textBaseline='middle'
 wheelGifts65.forEach((w,i)=>{const th=(-67.5+i*45)*Math.PI/180;g.save();g.rotate(th+Math.PI/2);g.fillStyle='#5a2f12';g.strokeStyle='#fff8e6';g.lineWidth=4*sc;g.strokeText(w.t,0,-R*.66);g.fillText(w.t,0,-R*.66);g.restore()})
 g.restore()
 // pointeur rouge au sommet
 g.fillStyle='#d9433a';g.strokeStyle='#5a2f12';g.lineWidth=2;g.beginPath();g.moveTo(cx-11*sc,cy-R-14*sc);g.lineTo(cx+11*sc,cy-R-14*sc);g.lineTo(cx,cy-R+12*sc);g.closePath();g.fill();g.stroke()
 if(spin65&&performance.now()-spin65.start<3700)requestAnimationFrame(wheelDraw65)
 else if(spin65){const i=spin65.i;s.wheel65.rot=spin65.to%360;spin65=null;wheelWin65(i)}
}
function wheelSpin65(){
 if(spin65)return
 if(free65())s.wheel65.day=today();else if(!spend53(4,'roue'))return
 let r=Math.random()*wheelGifts65.reduce((u,w)=>u+w.w,0),i=0;for(;i<7;i++){if((r-=wheelGifts65[i].w)<0)break}
 const from=s.wheel65.rot||0,base=-22.5-i*45,to=from+360*5+((base-from)%360+360)%360
 s.wheel65.spins++;spin65={from,to,start:performance.now(),i};save();wheelPanel65();requestAnimationFrame(wheelDraw65)
}
function wheelWin65(i){
 const w=wheelGifts65[i];let txt
 if(w.chest){const ids=pick65(3);ids.forEach(id=>s.stock[id]+=2);s.money+=100;txt='Coffre : 100 pièces · '+ids.map(id=>'2 '+names[id]).join(' · ')}
 else txt=gift65(w,'roue de la fortune')
 if(typeof jingle40==='function')jingle40([67,71,74,79],.09)
 change('🎡 Roue de la fortune · '+txt);wheelPanel65()
}
function wheelPanel65(){
 if(mode!=='roue65')return
 const free=free65()
 $('side65').innerHTML=(free?'<img class="tk65" src="'+src65('ticket')+'" alt=""><p><b>Tour gratuit du jour</b></p>':'<p>Tour gratuit utilisé.<br>Prochain demain.</p>')+
  btn(spin65?'…':free?'Tourner':'Tourner · 4 💎','wheelSpin65()',!!spin65)+'<small>Gains possibles : pièces, 💎, XP, coffre 🎁</small>'
}

// ---------- 2. Pass de saison : un mois, 30 paliers, voie gratuite et voie premium (120 💎) ----------
const month65=()=>new Date().toISOString().slice(0,7)
function pass65(){
 let p=s.pass65
 if(!p||p.id!==month65())p=s.pass65={id:month65(),xp0:s.xp,cost:Math.max(120,Math.round(need25(levelNow())/3)),prem:0,got:[],gotP:[]}
 return p
}
const items65=[4,111,32,10,119,9,135,28]
const freeGift65=t=>t%5===0?{g:2}:t%3===0?{id:items65[t%8],n:3}:{c:80+15*t}
const premGift65=t=>t===30?{g:25}:t%5===0?{g:6}:t%2===0?{c:200+40*t}:{id:items65[(t+3)%8],n:5}
const tier65=p=>Math.min(30,Math.floor(Math.max(0,s.xp-p.xp0)/p.cost))
function passTake65(t,prem){
 const p=pass65();if(t>tier65(p))return
 const list=prem?p.gotP:p.got;if(list.includes(t)||prem&&!p.prem)return
 list.push(t);change('🏅 Pass · palier '+t+' · '+gift65(prem?premGift65(t):freeGift65(t),'pass de saison'));panel('pass65')
}
function passBuy65(){const p=pass65();if(p.prem||!spend53(120,'pass'))return;p.prem=1;change('👑 Pass premium débloqué pour '+new Date().toLocaleDateString('fr-FR',{month:'long'}));panel('pass65')}
const giftIcon65=r=>r.id!=null?product(r.id)+'<i>×'+r.n+'</i>':'<b>'+(r.g?r.g+'💎':r.c?r.c:'')+'</b>'+(r.c?'<i>pièces</i>':'')

// ---------- 3. Coursière : abonnement en 💎, un colis toutes les 2 h à acheter en pièces ----------
s.cour65??={until:0,next:0,parcel:[]}
const courPlans65=[['1 jour',8,1],['3 jours',20,3],['1 semaine',40,7],['1 mois',120,30]]
function courTick65(){
 const c=s.cour65,now=Date.now();if(levelNow()<14)return
 if(c.until>now&&now>=c.next){c.parcel=pick65(3).map(id=>{const n=price[id]<40?4+rnd65(4):2+rnd65(3);return [id,n,Math.max(5,Math.round(price[id]*n*.6))]});c.next=now+7200000;badge65();save()}
}
function courSub65(i){const [n,g,d]=courPlans65[i],c=s.cour65;if(!spend53(g,'coursière'))return;const now=Date.now();c.until=Math.max(c.until,now)+d*86400000;if(c.next<now)c.next=now;courTick65();change('📦 La coursière passe à la ferme pour '+n);panel('cour65')}
function courBuy65(j){const c=s.cour65,l=c.parcel[j];if(!l||s.money<l[2])return;s.money-=l[2];s.stock[l[0]]+=l[1];c.parcel.splice(j,1);change('📦 '+l[1]+' '+names[l[0]]+' rangés dans la grange');badge65();panel('cour65')}
function courPos65(){const p=typeof boardPos53==='function'&&boardPos53();return p?[p[0]-62,p[1]+18]:null}
function drawCour65(){
 if(!s.cour65.parcel.length||tool||levelNow()<14)return
 const p=courPos65();if(!p||!inView9(p[0],p[1],100))return
 const wave=!quiet172()&&Math.floor(t/1.4)%2,im=wave?A65.cour_salue:A65.cour_debout;if(!ready53(im))return
 const h=62,w=h*im.naturalWidth/im.naturalHeight;shade(p[0],p[1],16,5,.4);c2d65(im,p[0]-w/2,p[1]-h,w,h)
 targets.push({cour65:true,x:p[0],y:p[1]+4,w:40,h:70})
}
const c2d65=(im,x,y,w,h)=>c.drawImage(im,x,y,w,h)

// ---------- 4. Péniche du fleuve : 3 caisses à charger, puis voyage de 45 min ----------
s.barge65??={need:[],loaded:[],back:0,left:0,trips:0}
if(s.barge65.trips&&!s.barge65.open)s.barge65.open=1   // déjà utilisée avant la V67 : reste ouverte
function bargeOpen67(){const b=s.barge65;if(b.open||s.money<9000)return;s.money-=9000;b.open=1;b.need=[];change('⛵ L’embarcadère est ouvert, la péniche arrive !',30);panel('barge65')}
const bargeY65=430,bargeX65=()=>-1410+Math.sin(bargeY65*.007)*77
function bargeNeed65(){
 const b=s.barge65;if(!b.open||b.back>Date.now())return
 if(!b.need.length){b.need=pick65(3).map(id=>[id,price[id]<40?3+rnd65(4):price[id]<120?1+rnd65(2):1]);b.loaded=[]}
}
function bargeLoad65(i){
 const b=s.barge65;bargeNeed65();const l=b.need[i];if(!l||b.loaded.includes(i)||s.stock[l[0]]<l[1])return
 s.stock[l[0]]-=l[1];b.loaded.push(i);const pay=Math.round(price[l[0]]*l[1]*1.25)+5;s.money+=pay;progress?.('sell',l[1])
 if(b.loaded.length===3){
  const xp=20+levelNow(),gem=Math.random()<.25;b.need=[];b.loaded=[];b.trips++;b.back=Date.now()+45*60000;b.left=Date.now()
  if(gem)earn53(1,'péniche');closePanel();change('⛵ La péniche lève l’ancre ! +'+pay+' pièces · +'+xp+' XP'+(gem?' · +1 💎':''),xp)
 }else{change('📦 Caisse chargée · +'+pay+' pièces');panel('barge65')}
}
function drawBarge65(){
 if(levelNow()<17||tool)return
 const x=bargeX65(),y=bargeY65;if(!inView9(x,y,260))return
 const b=s.barge65,now=Date.now()
 if(ready53(A65.quai)){const w=120,h=w*A65.quai.naturalHeight/A65.quai.naturalWidth;c.drawImage(A65.quai,x+46,y-h*.62,w,h)}
 let im=null,dy=0
 if(!b.open){targets.push({barge65:true,x:x+90,y:y+20,w:140,h:110});return}
 if(b.back>now){const since=(now-b.left)/1000;if(since<8){im=A65.pen_voile;dy=-since*since*9}}
 else im=b.loaded.length?A65.pen_charge:A65.pen_vide
 if(im&&ready53(im)){const w=150,h=w*im.naturalHeight/im.naturalWidth,bob=quiet172()?0:Math.sin(t*1.6)*1.5;c.drawImage(im,x-w/2,y-h*.72+bob+dy,w,h)}
 targets.push({barge65:true,x:x+20,y:y+30,w:220,h:130})
}

// ---------- 5. Mine et fonderies : wagonnets → minerais ; jusqu'à 5 fours qui en font des lingots ----------
s.mine65??={on:0,jobs:[],ore:[0,0,0],fours:1,smelt:[]}
const mineTrips65=[{n:'Galerie courte',lvl:24,min:15,coins:150,loot:4},{n:'Galerie profonde',lvl:30,min:60,coins:400,loot:9},{n:'Grand filon',lvl:40,min:240,coins:900,loot:20}]
const fours65=[[24,0],[30,2500],[40,6000],[55,12000],[70,25000]]
const metal65=[['cuivre',10,'🟠'],['argent',20,'⚪'],['or',40,'🟡']],ingot65=()=>[CU64,AG64,OR64]
function mineOpen65(){const m=s.mine65;if(m.on||s.money<19000)return;s.money-=19000;m.on=1;change('⛏️ La mine est ouverte !',30);panel('mine65')}
function mineSend65(t){const m=s.mine65,r=mineTrips65[t];if(!m.on||levelNow()<r.lvl||m.jobs.length>=2||s.money<r.coins)return;s.money-=r.coins;m.jobs.push([t,Date.now()+r.min*60000]);change('🚃 Wagonnet parti · '+r.n);panel('mine65')}
function mineBack65(j){
 const m=s.mine65,job=m.jobs[j];if(!job||left(job[1]))return
 const got={};for(let i=0;i<mineTrips65[job[0]].loot;i++){const r=rnd65(100);const k=r<28?'ar':r<35?'pb':r<70?0:r<90?1:2;got[k]=(got[k]||0)+1}
 for(const k in got){if(k==='ar')s.stock[AR64]+=got[k];else if(k==='pb')s.stock[PB64]+=got[k];else m.ore[k]+=got[k]}
 m.jobs.splice(j,1);if(typeof jingle40==='function')jingle40([67,71,74,79],.09)
 change('⛏️ Retour de la mine · '+Object.entries(got).map(([k,v])=>v+' '+(k==='ar'?'argile':k==='pb'?'pierre bleue':'minerai de '+metal65[k][0])).join(' · '),10)
}
function smelt65(f,k){const m=s.mine65;if(f>=m.fours||m.smelt[f]||m.ore[k]<3)return;m.ore[k]-=3;m.smelt[f]=[k,Date.now()+metal65[k][1]*60000];change('🔥 Le four chauffe · '+names[ingot65()[k]]);panel('mine65')}
function smeltTake65(f){const m=s.mine65,j=m.smelt[f];if(!j||left(j[1]))return;s.stock[ingot65()[j[0]]]++;m.smelt[f]=null;change('🔥 '+names[ingot65()[j[0]]]+' rangé dans la grange',5);panel('mine65')}
function fourBuy65(){const m=s.mine65,[l,c2]=fours65[m.fours]||[];if(!l||levelNow()<l||s.money<c2)return;s.money-=c2;m.fours++;change('🔥 Nouveau four à la fonderie ('+m.fours+'/5)');panel('mine65')}
const mineReady65=()=>s.mine65.jobs.filter(j=>!left(j[1])).length+s.mine65.smelt.filter(j=>j&&!left(j[1])).length

// ---------- Fenêtres ----------
const panel0_65=panel
panel=function(m){
 if(!['roue65','pass65','cour65','barge65','mine65'].includes(m))return panel0_65(m)
 panel0_65('gift');mode=m;let h=''
 if(m==='roue65'){
  h=head65('🎡 Roue de la fortune')+'<div class="row65"><canvas id="wheel65" width="300" height="318"></canvas><div id="side65" class="side65"></div></div>'
  $('modal').innerHTML=h;wheelPanel65();wheelDraw65();return
 }
 if(m==='pass65'){
  const p=pass65(),tier=tier65(p),into=Math.max(0,s.xp-p.xp0)-tier*p.cost,days=Math.ceil((new Date(new Date().getFullYear(),new Date().getMonth()+1,1)-Date.now())/86400000)
  const mon=new Date().toLocaleDateString('fr-FR',{month:'long'})
  h=head65('')+'<div class="ban65" style="background-image:url('+src65('banniere')+')"><b>Saison de '+mon+'</b></div>'+
   '<p class="pinfo65">Palier <b>'+tier+'</b> / 30 · encore '+days+' j'+(tier<30?' · <span class="bar65"><i style="width:'+Math.round(100*into/p.cost)+'%"></i></span> '+into+' / '+p.cost+' XP':'')+'</p>'+
   (p.prem?'<p class="pinfo65"><img src="'+src65('couronne')+'" class="crown65" alt=""> Premium actif</p>':'<p class="pinfo65">'+btn('<img src="'+src65('couronne')+'" class="crown65" alt=""> Premium · 120 💎','passBuy65()')+'</p>')+
   '<div class="track65">'+Array.from({length:30},(_,i)=>{const t=i+1,ok=t<=tier
    const cell=(prem,r,got)=>'<button class="med65'+(got?' got65':'')+(ok&&!got&&(!prem||p.prem)?' ready65':'')+'" style="background-image:url('+src65(prem?'medor':'medbois')+')" onclick="passTake65('+t+','+prem+')" '+(!ok||got||prem&&!p.prem?'disabled':'')+'>'+giftIcon65(r)+(prem&&!p.prem?'<img class="lock65" src="'+src65('cadenas')+'" alt="">':'')+(got?'<em>✓</em>':'')+'</button>'
    return '<div class="col65'+(ok?' on65':'')+'"><span>'+t+'</span>'+cell(1,premGift65(t),p.gotP.includes(t))+cell(0,freeGift65(t),p.got.includes(t))+'</div>'}).join('')+'</div>'+
   '<small class="hint65">Chaque XP gagnée ce mois-ci fait avancer le pass. Haut : premium · bas : gratuit.</small>'
  $('modal').innerHTML=h;const tr=$('modal').querySelector('.track65'),cur=tr?.children[Math.max(0,tier-2)];if(cur)tr.scrollLeft=cur.offsetLeft-20;return
 }
 if(m==='cour65'){
  courTick65();const c=s.cour65,on=c.until>Date.now()
  h=head65('📦 Tatiana, la coursière')+'<div class="row65 cour68c"><img class="who65" src="'+src65(c.parcel.length?'cour_salue':'cour_debout')+'" alt=""><div class="side65 wide65">'
  if(!on)h+='<p>Abonne-toi : Tatiana t’apporte un colis toutes les 2 heures. Tu achètes ce qui t’intéresse en pièces (environ 40 % moins cher que le prix de vente).</p><div class="plans65">'+courPlans65.map(([n,g],i)=>btn(n+' · '+g+' 💎','courSub65('+i+')')).join('')+'</div>'
  else h+='<p>Abonnement : encore <b>'+fmt50(left(c.until))+'</b>'+(c.next>Date.now()?' · prochain colis dans <b>'+fmt50(left(c.next))+'</b>':'')+'</p>'
  if(c.parcel.length)h+=c.parcel.map(([id,n,cost],j)=>'<div class="row"><div class="line">'+product(id)+'<div>'+n+' '+names[id]+'<small>'+cost+' pièces</small></div></div>'+btn('Acheter','courBuy65('+j+')',s.money<cost)+'</div>').join('')
  else if(on)h+='<p><i>Pas de colis pour l’instant.</i></p>'
  if(on)h+='<div class="plans65">'+courPlans65.map(([n,g],i)=>btn('+ '+n+' · '+g+' 💎','courSub65('+i+')')).join('')+'</div>'
  $('modal').innerHTML=h+'</div></div>';return
 }
 if(m==='barge65'){
  bargeNeed65();const b=s.barge65,away=b.back>Date.now()
  h=head65('⛵ La péniche du fleuve')+'<div class="row65"><img class="boat65" src="'+src65(away?'pen_voile':b.loaded.length?'pen_charge':'pen_vide')+'" alt=""><div class="side65 wide65">'
  if(!b.open)h+='<p>L’embarcadère est à l’abandon. Remets-le en état : la péniche viendra y charger tes caisses et les livrer en aval du fleuve.</p>'+btn('Ouvrir l’embarcadère · 9 000 pièces','bargeOpen67()',s.money<9000)
  else if(away)h+='<p>La péniche descend le fleuve. Retour dans <b>'+fmt50(left(b.back))+'</b>.</p>'
  else h+='<p>Charge les 3 caisses : chaque caisse est payée 25 % de plus que le prix de vente, et le départ rapporte de l’XP (parfois 1 💎).</p>'+b.need.map(([id,n],i)=>'<div class="row"><div class="line">'+product(id)+'<div>'+n+' '+names[id]+'<small>'+s.stock[id]+' en stock · '+(Math.round(price[id]*n*1.25)+5)+' pièces</small></div></div>'+(b.loaded.includes(i)?'<b class="ok65">✓</b>':btn('Charger','bargeLoad65('+i+')',s.stock[id]<n))+'</div>').join('')
  $('modal').innerHTML=h+'<small>'+b.trips+' voyages</small></div></div>';return
 }
 if(m==='mine65'){
  const q=s.mine65,L=levelNow()
  h=head65('⛏️ La mine et la fonderie')+'<canvas id="scene65" width="720" height="260"></canvas>'
  if(!q.on)h+='<p>Une ancienne mine dort dans la colline. Ouvre-la pour en tirer de l’argile, de la pierre bleue et des minerais, puis fonds-les en lingots.</p>'+btn('Ouvrir la mine · 19 000 pièces','mineOpen65()',s.money<19000)
  else{
   h+='<p class="ore65">Minerais : '+metal65.map(([n,,e],k)=>e+' '+q.ore[k]+' '+n).join(' · ')+'</p><h3>Wagonnets ('+q.jobs.length+'/2)</h3><div class="jobs50">'+
    q.jobs.map((j,i)=>'<div class="job50"><span>🚃</span><div><b>'+mineTrips65[j[0]].n+'</b><small>'+(left(j[1])?'retour dans '+fmt50(left(j[1])):'rentré !')+'</small></div>'+(left(j[1])?'':btn('Décharger','mineBack65('+i+');panel(\'mine65\')'))+'</div>').join('')+'</div>'+
    '<div class="trips65">'+mineTrips65.map((r,i)=>btn((L<r.lvl?'🔒 Niv '+r.lvl+' · ':'')+r.n+'<small>'+(r.min<60?r.min+' min':r.min/60+' h')+' · '+r.coins+' pièces</small>','mineSend65('+i+')',L<r.lvl||q.jobs.length>=2||s.money<r.coins)).join('')+'</div>'+
    '<h3>Fonderie ('+q.fours+'/5 fours) · 3 minerais → 1 lingot</h3><div class="jobs50">'+
    Array.from({length:q.fours},(_,f)=>{const j=q.smelt[f];return '<div class="job50"><span>🔥</span><div><b>Four '+(f+1)+'</b><small>'+(j?(left(j[1])?names[ingot65()[j[0]]]+' · '+fmt50(left(j[1])):'lingot prêt !'):'libre')+'</small></div>'+
     (j?(left(j[1])?'':btn('Récupérer','smeltTake65('+f+')')):metal65.map(([n,min,e],k)=>btn(e+' '+min+' min','smelt65('+f+','+k+')',q.ore[k]<3)).join(''))+'</div>'}).join('')+'</div>'+
    (q.fours<5?btn('Nouveau four · '+(L<fours65[q.fours][0]?'🔒 Niv '+fours65[q.fours][0]:fours65[q.fours][1]+' pièces'),'fourBuy65()',L<fours65[q.fours][0]||s.money<fours65[q.fours][1]):'')
  }
  $('modal').innerHTML=h;scene65();return
 }
}
function scene65(){
 const el=$('scene65');if(!el)return;const g=el.getContext('2d'),q=s.mine65,W2=el.width,H2=el.height
 const sky=g.createLinearGradient(0,0,0,H2);sky.addColorStop(0,'#bfe8ff');sky.addColorStop(.62,'#eaf8ff');sky.addColorStop(.63,'#8fcf52');sky.addColorStop(1,'#6fb23c');g.fillStyle=sky;g.fillRect(0,0,W2,H2)
 const d=(im,x,y,w)=>{if(ready53(im)){const h=w*im.naturalHeight/im.naturalWidth;g.drawImage(im,x,y-h,w,h)}}
 d(A65.mine,10,250,300);d(A65.fonderie,440,255,270)
 if(q.on){const n=q.jobs.length;for(let i=0;i<2-n;i++)d(A65.wagon,250+i*70,250,110);if(q.ore.some(v=>v>=3)||q.smelt.some(j=>j&&!left(j[1])))d(A65.lingots,350,255,120)}
}
setInterval(()=>{courTick65();if(['cour65','barge65','mine65'].includes(mode)&&!$('modal').querySelector(':focus'))panel(mode);badge65()},5000)

// ---------- Monde : boutons, pastille ----------
document.getElementById('explore172')?.insertAdjacentHTML('beforeend',[['roue','roue','Roue'],['pass','couronne','Pass'],['cour','cour_debout','Coursière'],['barge','pen_vide','Péniche'],['mine','mine','Mine']].map(([k,a,n])=>'<button id="b65_'+k+'" onclick="open65(\''+k+'\')"><span><img class="ic65" src="'+src65(a)+'" alt=""></span>'+n+'</button>').join(''))
function want65(){const L=levelNow();return (L>=8&&free65())||(L>=14&&s.cour65.parcel.length>0)||(L>=24&&mineReady65()>0)}
function badge65(){
 const L=levelNow()
 for(const k in lock65){const b=$('b65_'+k);if(b)b.classList.toggle('locked65',L<lock65[k])}
 const marks={roue:L>=8&&free65(),cour:L>=14&&s.cour65.parcel.length>0,mine:L>=24&&mineReady65()>0}
 for(const k in marks){const b=$('b65_'+k);if(!b)continue;const e=b.querySelector('.badge65');if(marks[k]&&!e)b.insertAdjacentHTML('beforeend','<b class="badge badge65">!</b>');else if(!marks[k]&&e)e.remove()}
 const ex=$('explorer172');if(ex){const e=ex.querySelector('.badge65');if(want65()&&!e)ex.insertAdjacentHTML('beforeend','<b class="badge badge65">!</b>');else if(!want65()&&e)e.remove()}
}
setTimeout(badge65,1500);$('explorer172')?.addEventListener('click',()=>setTimeout(badge65,0))

// ---------- Sur la carte : coursière et péniche ----------
const machines0_65=machines
machines=function(){machines0_65();c.save();c.globalAlpha=1;drawCour65();c.restore()}
// la péniche passe après la rivière animée (ambient), sinon le courant la recouvre
const amb0_65=ambient
ambient=function(){const r=amb0_65.apply(this,arguments);c.save();c.globalAlpha=1;drawBarge65();c.restore();return r}
const tap0_65=tap
tap=function(u,v){
 if(!tool){const [x,y]=xy(u,v),h=targets.find(a=>(a.cour65||a.barge65)&&Math.abs(a.x-x)<a.w/2&&y<a.y&&y>a.y-a.h);if(h)return panel(h.cour65?'cour65':'barge65')}
 return tap0_65(u,v)
}

document.head.insertAdjacentHTML('beforeend',`<style>
#modal #wheel65,#modal #scene65{position:static;inset:auto;touch-action:auto;cursor:default;display:block}
#modal #wheel65{height:min(318px,62vh);width:auto;aspect-ratio:300/318;flex:none}
#modal #scene65{width:100%;height:auto;aspect-ratio:720/260;border-radius:14px;border:2px solid #c9a46a;margin:4px 0 8px}
.row65{display:flex;gap:14px;align-items:center;justify-content:center}
.side65{display:grid;gap:8px;justify-items:center;text-align:center;max-width:240px}.side65.wide65{max-width:none;flex:1;justify-items:stretch;text-align:left}
.tk65{width:86px;filter:drop-shadow(0 3px 2px #0003)}.side65 p{margin:0}
.who65{height:min(190px,40vh);flex:none}.boat65{width:min(220px,34vw);flex:none}
.plans65{display:flex;flex-wrap:wrap;gap:6px}.plans65 .action{flex:1 1 40%}
.ok65{font-size:22px;color:#3f9a2e;padding:0 14px}
.ban65{height:92px;background:center/contain no-repeat;display:grid;place-items:center;margin-top:-10px}.ban65 b{font:900 13px Trebuchet MS,sans-serif;color:#6b3a14;margin-top:10px}
.pinfo65{text-align:center;margin:.2em 0;display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap}
.bar65{display:inline-block;width:110px;height:12px;border-radius:7px;background:#7a4a22;border:2px solid #5a2f12;overflow:hidden;vertical-align:middle}.bar65 i{display:block;height:100%;background:linear-gradient(#9be05a,#4f9a2e)}
.crown65{height:22px;vertical-align:middle}
.track65{display:flex;gap:6px;overflow-x:auto;padding:4px 2px 8px;scroll-behavior:smooth}
.col65{display:grid;gap:4px;justify-items:center;flex:none}.col65>span{font-weight:900;font-size:12px;color:#8a5a1e}.col65.on65>span{color:#3f9a2e}
.med65{position:relative;width:64px;height:64px;border:0;background:center/contain no-repeat transparent;display:grid;place-items:center;align-content:center;padding:8px;font:800 12px Trebuchet MS,sans-serif;color:#5a2f12;cursor:pointer}
.med65 .icon{width:30px;height:30px}.med65 i{font-style:normal;font-size:11px;line-height:1}.med65 b{font-size:13px}
.med65:disabled{cursor:default}.med65.got65{opacity:.55}.med65.ready65{animation:pulse65 1.2s ease-in-out infinite}
.med65 .lock65{position:absolute;right:2px;bottom:2px;width:20px}.med65 em{position:absolute;right:4px;top:2px;font-style:normal;color:#3f9a2e;font-size:16px;font-weight:900}
@keyframes pulse65{50%{transform:scale(1.08);filter:drop-shadow(0 0 6px #ffe07a)}}
.hint65{display:block;text-align:center;opacity:.75}
.ore65{font-weight:700;margin:.2em 0}.trips65{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.trips65 .action small{display:block;font-weight:600;font-size:11px}
.job50 .action{padding:4px 8px;font-size:12px}
.ic65{width:30px;height:30px;object-fit:contain}
#explore172 button.locked65{filter:grayscale(.8);opacity:.7}
.badge65{position:absolute;top:-4px;right:-4px}
html.compact62 #modal #wheel65,body #modal #wheel65{max-height:62vh}
@media (orientation:landscape) and (max-height:520px){.who65{height:150px}.boat65{width:170px}.med65{width:54px;height:54px}.ban65{height:70px}.ban65 b{font-size:11px;margin-top:8px}#modal #scene65{max-height:120px;width:auto;margin:0 auto 6px}}
</style>`)
