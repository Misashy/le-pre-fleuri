// V53 · Confort de jeu et diamants. Chargé après peint53.js, avant cloud18.js.
// 1. Bulles des villageois et des ateliers : icônes peintes (icon26).
// 2. Au-dessus des bâtiments : images au lieu des textes (« Prêt ! », « Miel », « Œufs », « Aliment », « Tailler »).
// 3. Survol d'une recette d'atelier : nom, ingrédients et quantités, durée.
// 4. Silo et grange : seulement ce qui est en stock.
// 5. Diamants (s.gems53, entier) : gains rares, pub (à brancher), boutique (à brancher), accélérations.
// 6. Chantiers : construction d'un nouvel atelier ou enclos avec une durée (s.build53 = {kind: fin}, s.built53 = kinds déjà construits).

const css53=document.createElement('style');css53.textContent=`
#gems53{display:flex;align-items:center;gap:6px;padding:4px 14px 6px 8px;font-size:22px;pointer-events:auto}#gems53 span{font-size:24px}
@media(max-width:700px),(max-height:600px){#gems53{font-size:16px;padding:2px 8px;gap:3px}#gems53 span{font-size:18px}}
#hover53{position:fixed;z-index:80;pointer-events:none;background:#fff8e4;border:3px solid #924820;border-radius:14px;padding:8px 10px;box-shadow:0 4px 10px #3b1d0855;font-size:14px;min-width:170px;max-width:260px}
#hover53 b{display:block;font-size:16px;margin-bottom:4px}#hover53 div{display:flex;align-items:center;gap:6px;margin:3px 0}
#hover53 .icon{width:28px;height:28px}#hover53 span{flex:1}#hover53 em{font-style:normal;font-weight:900}#hover53 small{font-size:11px;opacity:.75}
#hover53 .no53 em{color:#b3401c}#hover53 .ok53 em{color:#2f8a1e}#hover53 p{margin:6px 0 0}
.run24{position:relative;overflow:visible!important}.gem53{position:absolute;left:50%;bottom:-20px;transform:translateX(-50%);z-index:2;white-space:nowrap;pointer-events:auto;background:linear-gradient(#8fe0ff,#3aa7e6);border:2px solid #1f6a99;border-radius:10px;color:#fff;font-size:12px;padding:1px 7px;text-shadow:0 1px 1px #1f6a99}
.packs53{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}.packs53 button{padding:12px;border-radius:16px;font-size:18px;display:grid;gap:2px}
.ad53{margin:10px 0}.gemcount53{font-size:20px}.empty53{text-align:center;padding:14px;opacity:.8}
`;document.head.appendChild(css53)

// ---------- 1. Icônes peintes dans les bulles ----------
const icon0_53=icon26
icon26=function(id,x,y,size){
 if(!on53()||!ready53(iconAtlas53)||id<0||id>=188)return icon0_53(id,x,y,size)
 const k=size*1.12;c.drawImage(iconAtlas53,(id%16)*80,Math.floor(id/16)*80,80,80,x-k/2,y-k/2,k,k)
}

// ---------- 2. Images au lieu des textes au-dessus des bâtiments ----------
function emojiBubble53(x,y,txt){
 c.save();c.shadowColor='#3b1d0840';c.shadowBlur=8;c.shadowOffsetY=3
 c.fillStyle='#fff8e4';c.beginPath();c.roundRect(x-20,y-40,40,40,12);c.fill();c.shadowColor='transparent'
 c.beginPath();c.moveTo(x-8,y-1);c.lineTo(x,y+10);c.lineTo(x+8,y-1);c.fill()
 c.strokeStyle='#e0bd7a';c.lineWidth=2;c.beginPath();c.roundRect(x-20,y-40,40,40,12);c.stroke()
 c.font='22px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,x,y-19);c.restore()
}
const label0_53=label
label=function(x,y,msg,color,min){
 if(viewing17||!on53())return label0_53(x,y,msg,color,min)
 let id=null,emoji=null
 if(msg==='Miel')id=28;else if(msg==='Œufs')id=29;else if(msg==='Aliment')id=63;else if(msg==='Tailler')emoji='✂️'
 else if(msg==='Prêt !')for(const k of [10,11,12,18,19]){const o=built(k);if(!o)continue;const [px,py]=world(o);if(Math.abs(px+46-x)<3&&Math.abs(py-118-y)<3){id=yield9[penIndex(k)];break}}
 let count=0,m=/^(\d+) œufs !$/.exec(msg);if(m){id=3;count=+m[1]}
 if(id==null&&!emoji)return label0_53(x,y,msg,color,min)
 const bob=quiet172()?0:Math.sin(t*2.4+x*.01)*2
 if(emoji)emojiBubble53(x,y+16+bob,emoji);else bubble26(x,y+16+bob,[id],count)
 return 44/z
}

// ---------- 3. Survol d'une recette ----------
const hover53=document.createElement('div');hover53.id='hover53';hover53.hidden=true;document.body.appendChild(hover53)
addEventListener('pointerover',e=>{
 const d=e.pointerType==='mouse'&&e.target.closest?.('.dish24')
 if(!d||!hud24){hover53.hidden=true;return}
 const i=shopIndex(hud24.k),r=recipes[i]?.[+d.dataset.m];if(!r){hover53.hidden=true;return}
 const lock=levelNow()<r.lvl
 hover53.innerHTML='<b>'+(r.n>1?r.n+' × ':'')+names[r.id]+'</b>'+
  r.needs.map(([id,n])=>'<div class="'+(s.stock[id]>=n?'ok53':'no53')+'">'+product(id)+'<span>'+names[id]+'</span><em>'+n+'</em><small>'+s.stock[id]+' en stock</small></div>').join('')+
  '<p>⏱ '+fmt18(lotTime20(s.works[i],r))+(lock?' · 🔒 niveau '+r.lvl:'')+'</p>'
 hover53.hidden=false
 const b=d.getBoundingClientRect(),w=hover53.offsetWidth,h=hover53.offsetHeight
 hover53.style.left=Math.max(6,Math.min(innerWidth-w-6,b.left+b.width/2-w/2))+'px'
 hover53.style.top=(b.top-h-10<6?b.bottom+10:b.top-h-10)+'px'
})
addEventListener('pointerdown',()=>hover53.hidden=true,true)

// ---------- 4. Silo et grange : seulement le stock ----------
const storage0_53=storage
storage=function(k){
 const h=storage0_53(k);if(k>1)return h
 const tp=document.createElement('template');tp.innerHTML=h;let n=0
 tp.content.querySelectorAll('button').forEach(b=>{if(/offer\(\d+\)/.test(b.getAttribute('onclick')||'')){if(b.disabled)b.closest('.row')?.remove();else n++}})
 if(!n){const p=document.createElement('p');p.className='empty53';p.textContent=k?'Ta grange est vide pour le moment.':'Ton silo est vide pour le moment.';const last=tp.content.lastElementChild;tp.content.insertBefore(p,last)}
 return tp.innerHTML
}

// ---------- 5. Diamants ----------
s.gems53??=5   // petit cadeau de départ
const gemCost53=sec=>Math.max(1,Math.ceil(sec/600))   // 1 diamant par tranche de 10 minutes (V68)
function spend53(n,what){
 if((s.gems53||0)<n){note('Il te manque '+(n-(s.gems53||0))+' 💎');panel('gems53');return false}
 s.gems53-=n;gemPop53(-n);return true
}
function gemPop53(n){if(typeof tone13==='function')try{tone13(n>0?880:520,.08)}catch(e){};render()}
function earn53(n,why){s.gems53=(s.gems53||0)+n;note('+'+n+' 💎 · '+why);gemPop53(n);save()}
// compteur dans l'en-tête
const gemBtn53=document.createElement('button');gemBtn53.id='gems53';gemBtn53.className='cream';gemBtn53.onclick=()=>panel('gems53')
$('cash').after(gemBtn53)
const render0_53=render
render=function(){render0_53();gemBtn53.innerHTML='<span>💎</span>'+(s.gems53||0)}
render()
// gains rares en jeu : récoltes et ramassages (drop18), passage de niveau
const drop0_53=drop18
drop18=function(rate,u,v){const r=drop0_53(rate,u,v);if(Math.random()<.012*(rate||1))earn53(1,'trouvé en récoltant');return r}
const celebrate0_53=celebrate172
celebrate172=function(level,bonus){const r=celebrate0_53(level,bonus);earn53(level%5?1:3,'niveau '+level);return r}
// pubs (5 par jour) et boutique : à relier à un vrai fournisseur (AdMob / H5 Games Ads, Google Play / Stripe)
var adsMax53=()=>5
const ads53=()=>{const d=new Date().toLocaleDateString('sv-SE');if(s.ads53?.d!==d)s.ads53={d,n:0};return s.ads53}
function watchAd53(){
 const a=ads53();if(a.n>=adsMax53())return note('Plus de vidéo aujourd’hui · reviens demain')
 const box=$('modal').querySelector('.ad53');if(box)box.innerHTML='<p>📺 Vidéo publicitaire… <b id="adleft53">5</b> s</p>'
 let k=5;const tm=setInterval(()=>{k--;const el=$('adleft53');if(el)el.textContent=k;if(k<=0){clearInterval(tm);a.n++;earn53(2,'merci d’avoir regardé la vidéo');if(typeof vipAdd53==='function')vipAdd53(3);if(mode==='gems53')panel('gems53')}},1000)
}
const packs53=[[20,'0,99 €'],[110,'4,99 €'],[240,'9,99 €'],[650,'24,99 €']]
function buy53(i){
 if(s.dev53){earn53(packs53[i][0],'mode test');return panel('gems53')}
 note('Le paiement n’est pas encore branché')
}
const panel0_53=panel
panel=function(m){
 if(m!=='gems53')return panel0_53(m)
 if(viewing17)return
 panel0_53('gift');mode='gems53'
 const a=ads53()
 $('modal').innerHTML='<button aria-label="Fermer" onclick="closePanel()" class="close wood">×</button><h2>💎 Diamants</h2>'+
  '<p class="gemcount53">Tu as <b>'+(s.gems53||0)+' 💎</b></p>'+
  '<p>Les diamants accélèrent une fabrication, terminent un chantier ou complètent l’amélioration du silo et de la grange.</p>'+
  '<div class="ad53">'+btn('📺 Regarder une vidéo · +2 💎 ('+(adsMax53()-a.n)+' / '+adsMax53()+' aujourd’hui)','watchAd53()',a.n>=adsMax53())+'</div>'+
  '<div class="packs53">'+packs53.map(([n,p],i)=>'<button class="cream" onclick="buy53('+i+')"><b>'+n+' 💎</b><small>'+p+'</small></button>').join('')+'</div>'+
  '<small>'+(s.dev53?'Mode test : les packs sont offerts.':'Achats et vidéos : à relier à la boutique de l’application avant la mise en ligne.')+' On trouve aussi parfois un diamant en récoltant et à chaque niveau.</small>'
}
// accélérer la fabrication en cours dans un atelier
function rush53(){
 if(!hud24)return
 const a=s.works[shopIndex(hud24.k)],now=Date.now(),j=a.jobs.find(j=>left(j.end)>0);if(!j)return
 const cost=gemCost53(left(j.end));if(!spend53(cost))return
 const shift=j.end-now;for(const q of a.jobs)if(q.end>=j.end)q.end=Math.max(now,q.end-shift)
 change('Fabrication accélérée · −'+cost+' 💎');slots24()
}
const slots0_53=slots24
slots24=function(){
 slots0_53()
 const run=box24?.querySelector('.run24');if(!run||!hud24)return
 const a=s.works[shopIndex(hud24.k)],j=a.jobs.find(j=>left(j.end)>0);if(!j)return
 const b=document.createElement('button');b.className='gem53';b.innerHTML='💎 '+gemCost53(left(j.end));b.title='Terminer tout de suite'
 b.setAttribute('onclick','event.stopPropagation();rush53()');run.appendChild(b)
}
// silo et grange : compléter les matériaux avec des diamants
const store0_53=store18
store18=function(k){
 const h=store0_53(k),lack=missing18(k);if(!lack)return h
 const cost=lack*2
 return h.replace('</div><small>',btn('Compléter · '+cost+' 💎','gemStore53('+k+')')+'</div><small>')
}
function gemStore53(k){
 const lack=missing18(k);if(!lack||!spend53(lack*2))return
 for(const [i,q] of need18(k))s.mats18[i]=Math.max(s.mats18[i],q)
 upgrade18(k);panel(mode)
}

// ---------- 6. Chantiers ----------
s.build53??={}
if(!s.built53){s.built53=[...new Set(items.filter(o=>isShop(o[2])||isPen(o[2])).map(o=>o[2]))];save()}
const buildSecs53=k=>Math.round(Math.max(30,Math.min(7200,(fees['site'+k]||100)*6)))   // 6 s par pièce, de 30 s à 2 h
const building53=k=>s.build53[k]&&left(s.build53[k])>0
const change0_53=change
change=function(msg,xp){
 for(const o of items){const k=o[2];if((isShop(k)||isPen(k))&&!s.built53.includes(k)&&!s.build53[k]){s.build53[k]=Date.now()+1000*buildSecs53(k);msg='Chantier lancé · '+fmt18(buildSecs53(k))}}
 return change0_53(msg,xp)
}
setInterval(()=>{   // fin des chantiers
 for(const k in s.build53)if(!left(s.build53[k])){delete s.build53[k];if(!s.built53.includes(+k))s.built53.push(+k);revision++;change((isPen(+k)?'Enclos':shops[shopIndex(+k)]||'Bâtiment')+' terminé !',5)}
},1000)
function finish53(k){
 const r=left(s.build53[k]||0);if(!r)return
 if(!spend53(gemCost53(r)))return
 delete s.build53[k];if(!s.built53.includes(k))s.built53.push(k);revision++;closePanel();save()   // V58 : fini tout de suite
 change((isPen(k)?'Enclos':shops[shopIndex(k)]||'Bâtiment')+' terminé !',5)
}
const siteArt1_53=siteArt
siteArt=function(k,x,y,flip){
 if(!building53(k))return siteArt1_53(k,x,y,flip)
 if(typeof buildAnim58!=='undefined'){c.save();c.globalAlpha=.9;oval(x,y+4,pen58(k)?80:56,pen58(k)?40:28,'#c9a26a');oval(x,y+2,pen58(k)?74:50,pen58(k)?36:24,'#dcb880');c.restore();return}
 const r=left(s.build53[k]),pen=isPen(k)
 c.save();c.globalAlpha=.38;siteArt1_53(k,x,y,flip);c.restore()
 // palissade de chantier et échafaudage
 c.save();c.translate(x,y)
 for(let m=-1;m<=1;m+=2){line(m*50,-8,m*50,-70,4,'#8a5a2e');line(m*28,-30,m*28,-92,4,'#8a5a2e')}
 for(let h of [-30,-58])line(-50,h+8,50,h+8,3,'#a86b38')
 c.restore()
 // V56 : le chrono est dessiné à chaque image (chrono56), plus de ruban rouge et blanc
}
const flock0_53=flock7
flock7=function(k,o,n,end){if(o&&building53(o[2]))return;return flock0_53(k,o,n,end)}
const openSite0_53=openSite
openSite=function(k){
 if(!building53(k))return openSite0_53(k)
 panel0_53('gift');mode='build53'
 const r=left(s.build53[k]),cost=gemCost53(r)
 $('modal').innerHTML='<button aria-label="Fermer" onclick="closePanel()" class="close wood">×</button><h2>🔨 Chantier</h2>'+
  '<p><b>'+(isPen(k)?'Enclos':shops[shopIndex(k)])+'</b> en construction · encore <b>'+fmt18(r)+'</b></p>'+
  btn('Terminer maintenant · '+cost+' 💎','finish53('+k+')',false)+'<p><small>Tu as '+(s.gems53||0)+' 💎</small></p>'
}

// ---------- 7. Accélérer les enclos, le poulailler et les champs ----------
css53.textContent+=`
.feed25 .gem53{position:static;transform:none;margin-top:4px;display:inline-block}
#fan11 .rush53{position:absolute;left:0;top:0;transform:translate(-50%,-115%);width:230px;padding:12px;border-radius:18px;text-align:center;pointer-events:auto}
#fan11 .rush53 b{display:block;font-size:16px}#fan11 .rush53 small{display:block;margin:2px 0 8px}#fan11 .rush53 .action{display:block;width:100%;margin:6px 0}
#fan11 .rush53 .icon{width:42px;height:42px}#fan11 .rush53 small{font-size:13px}
#fan11 .rush53 button{position:static;width:100%;height:auto;border-radius:12px;transform:none;animation:none;font-size:14px;display:block;padding:8px 10px}`
function rushPen53(k){
 if(k===1){const r=left(s.egg);if(!r||!spend53(gemCost53(r)))return;s.egg=Date.now()}
 else{const a=s.herd[penIndex(k)],r=left(a.end);if(!r||!spend53(gemCost53(r)))return;a.end=Date.now()}
 change('');drawPen25()
}
const drawPen0_53=drawPen25
drawPen25=function(){
 drawPen0_53();if(!pen25)return
 const k=pen25.k,r=k===1?left(s.egg):left(s.herd[penIndex(k)]?.end||0),clock=penBox25.querySelector('.clock25');if(!r||!clock)return
 const b=document.createElement('button');b.className='gem53';b.innerHTML='💎 '+gemCost53(r)+' · terminer';b.setAttribute('onclick','event.stopPropagation();rushPen53('+k+')');clock.after(b)
}
const growing53=()=>items.filter(o=>o[2]===8&&s.plots[o[3]]&&left(s.plots[o[3]].end)>0)
const allCost53=()=>growing53().reduce((n,o)=>n+gemCost53(left(s.plots[o[3]].end)),0)
function rushField53(n){   // n = numéro de parcelle, ou -1 pour tous les champs
 const list=n<0?growing53().map(o=>o[3]):[n],cost=n<0?allCost53():gemCost53(left(s.plots[n]?.end||0))
 if(!list.length||!spend53(cost))return
 for(const q of list)if(s.plots[q])s.plots[q].end=Date.now()
 hide11();change(list.length>1?list.length+' champs prêts à récolter · 💎':'Champ prêt à récolter · 💎')
}
const fan0_53=fan11
fan11=function(o){
 const p=s.plots[o[3]],r=p?left(p.end):0
 if(!r||viewing17)return fan0_53(o)
 const [x,y]=world(o),u=(x-X)*z+W/2,v=(y-Y)*z+H/2,box=$('fan11'),many=growing53().length
 fanTarget11=o;box.style.left=Math.max(125,Math.min(W-125,u))+'px';box.style.top=Math.max(200,v)+'px'
 box.innerHTML='<div class="rush53 cream">'+product(p.t)+'<b>'+names[p.t]+'</b><small>Prêt dans '+fmt18(r)+'</small>'+
  btn('Terminer ce champ · '+gemCost53(r)+' 💎','rushField53('+o[3]+')')+(many>1?btn('Tous les champs ('+many+') · '+allCost53()+' 💎','rushField53(-1)'):'')+
  '<button class="action" style="background:#c9a57a;border-color:#8a6a45" onclick="hide11()">Fermer</button></div>'
 box.hidden=false
}

// ---------- 8. 60 images par seconde en continu (sauf économie de batterie) ----------
// mobile43 baissait à 30 puis 20 images/s au repos ; le joueur veut 60 stables.
if(typeof gap43==='function'){const gap0_53=gap43;gap43=function(now){return typeof eco43==='function'&&eco43()?gap0_53(now):0}}

// ---------- 9. Décor préparé à l'avance (supprime les à-coups en faisant défiler la carte) ----------
// farm.js dessine une tuile de décor de 512 px au moment où elle entre à l'écran (jusqu'à 300 ms sur un téléphone lent).
// Ici, pendant les pauses (aucun geste depuis 250 ms), on prépare une par une les tuiles qui entourent la vue.
function bake53(i,j,step){
 const res=chunkRes60(step,(cv.width/innerWidth||1)*z),x=i*step,y=j*step,id=[step,i,j,res].join();if(chunks.has(id))return false
 const cache=document.createElement('canvas');cache.width=cache.height=res
 const main=c;c=cache.getContext('2d',{alpha:false})
 try{
  c.scale(res/step,res/step);c.translate(-x,-y)
  ground(x,y,step);if(x<-1200&&x+step>-1650)river()
  for(let row=Math.floor((y-60)/28);row<=(y+step+220)/28;row++){
   for(let a=Math.floor((x-100)/108+row/2);a<=(x+step+100)/108+row/2;a++){
    const d=row-a
    if(a>=b[0]-1&&a<=b[1]+1&&d>=b[2]-1&&d<=b[3]+1)continue
    const u=(a-d)*54,v=row*28
    if(v>1060)continue
    if(u< -1535&&u> -2410&&v> -540&&v<650)continue
    if(Math.abs(u+1410-Math.sin(v*.007)*77)<110)continue
    const n=rand(a,d)
    if(n>.62)thing([a,d,n>.92?6:n>.74?5:4],u,v,true)
    else if(n<.27)flowers(u,v,a+d)
   }}
 }finally{c=main}
 // ajoutée en tête de la liste (la plus ancienne), pour ne pas chasser les tuiles affichées
 const rest=[...chunks];chunks.clear();chunks.set(id,cache);for(const [k,v] of rest)chunks.set(k,v)
 return true
}
function prebake53(){
 if(viewing17||typeof chunks==='undefined'||performance.now()-(typeof input43!=='undefined'?input43:0)<250||chunks.size>=chunkCap60(chunkRes60(z<.64?1024:512,(cv.width/innerWidth||1)*z))-4)return
 const step=z<.64?1024:512,dpr=cv.width/innerWidth||1,r=dpr*z,halfW=cv.width/2/r+step,halfH=cv.height/2/r+step
 const i0=Math.floor((X-halfW)/step),i1=Math.floor((X+halfW)/step),j0=Math.floor((Y-halfH)/step),j1=Math.floor((Y+halfH)/step)
 let best=null,bd=1e9
 for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){if(chunks.has([step,i,j,chunkRes60(step,r)].join()))continue;const d=Math.hypot((i+.5)*step-X,(j+.5)*step-Y);if(d<bd){bd=d;best=[i,j]}}
 if(best)bake53(best[0],best[1],step)
}
setInterval(prebake53,120)

// ---------- 10. Champs : le fond fixe n'est plus reconstruit chaque seconde ----------
// farm.js reconstruisait tout le fond (bâtiments, décor) une fois par seconde tant qu'un champ poussait, pour ses minuteurs.
// Avec le style peint : reconstruction seulement quand un champ change de stade (paliers de 10 %), minuteurs dessinés à part.
function fieldKey53(){
 if(!on53())return s.plots.some(p=>p&&p.end>Date.now())?Math.floor(Date.now()/1000):0
 return s.plots.map(p=>p?(left(p.end)?Math.min(9,Math.floor(10*(1-left(p.end)/secs[p.t]))):'r'):'-').join('')
}
function fieldTimers53(){
 if(!on53()||viewing17)return
 for(const o of items){if(o[2]!==8)continue;const p=s.plots[o[3]];if(!p)continue;const r=left(p.end);if(!r)continue
  const [x,y]=world(o);if(!inView9(x,y,80))continue;label0_53(x,y-34,r<60?r+' s':fmt18(r))}
}
const machines0_53=machines
machines=function(){machines0_53();fieldTimers53()}

// ---------- 11. Nouvelle culture débloquée : 5 graines offertes (s.seeds53 = cultures déjà offertes) ----------
if(!Array.isArray(s.seeds53)){s.seeds53=typeof openSeeds21==='function'?openSeeds21():[]}
function seedGift53(){
 if(viewing17||typeof openSeeds21!=='function')return
 const fresh=openSeeds21().filter(id=>!s.seeds53.includes(id));if(!fresh.length)return
 for(const id of fresh){s.seeds53.push(id);s.stock[id]=(s.stock[id]||0)+5}
 note(fresh.length>3?'🌱 '+fresh.length+' nouvelles cultures · 5 graines de chaque offertes':'🌱 Nouvelle culture : '+fresh.map(id=>names[id]).join(', ')+' · 5 graines offertes');save()
}
setInterval(seedGift53,1500)

// ---------- 12. Recommencer la partie (réglages) ----------
// Efface la partie du navigateur ; au rechargement, la nouvelle partie est datée de maintenant pour remplacer aussi la sauvegarde du compte Claude.
if(localStorage.preFleuriReset53){s.saved18=Date.now();localStorage.removeItem('preFleuriReset53')}
function reset53(step){
 if(!step)return panelReset53()
 for(const k of Object.keys(localStorage))if(k.startsWith('preFleuri'))localStorage.removeItem(k)
 localStorage.preFleuriReset53='1';location.reload()
}
function panelReset53(){
 panel('gift');mode='reset53'
 $('modal').innerHTML='<button aria-label="Fermer" onclick="closePanel()" class="close wood">×</button><h2>Recommencer</h2>'+
  '<p>Ta ferme repart du <b>niveau 1</b>, comme au tout début : pièces, stocks, bâtiments, diamants et VIP sont remis à zéro. La sauvegarde de ton compte est remplacée aussi.</p>'+
  '<p><small>Pense à exporter ta partie (⚙️ → Mes sauvegardes) si tu veux pouvoir la récupérer.</small></p>'+
  btn('Oui, recommencer à zéro','reset53(1)')+' '+btn('Annuler','closePanel()')
}
const qualityMenu2_53=qualityMenu13
qualityMenu13=function(){return qualityMenu2_53()+'<h3>Recommencer</h3>'+btn('🔄 Recommencer la partie au niveau 1','reset53()')}

// ---------- 13. Poser champs, arbres et décors en glissant (souris ou doigt) ----------
let place53=null
const dragTool53=()=>tool==='field'||tool==='tree'||tool==='pine'||/^prop\d+/.test(tool||'')
addEventListener('pointerdown',e=>{if(e.target===cv&&dragTool53())place53={id:e.pointerId,last:null,x0:e.clientX,y0:e.clientY,moved:false}},true)
addEventListener('pointermove',e=>{
 if(!place53||e.pointerId!==place53.id)return
 if(!place53.moved&&Math.hypot(e.clientX-place53.x0,e.clientY-place53.y0)<8)return
 place53.moved=true;e.stopImmediatePropagation()
 const r=cv.getBoundingClientRect(),u=e.clientX-r.left,v=e.clientY-r.top,t2=tile(...xy(u,v)).join()
 if(t2===place53.last)return
 place53.last=t2;if(dragTool53())tap0_53(u,v)
},true)
let skipTap53=false
addEventListener('pointerup',e=>{if(place53&&e.pointerId===place53.id){if(place53.moved){skipTap53=true;setTimeout(()=>skipTap53=false,350)}place53=null}},true)
const tap0_53=tap
tap=function(u,v){if(skipTap53){skipTap53=false;return}return tap0_53(u,v)}
