// V53 · Charte peinte, partie 2 : enclos, bâtiments principaux, moulin, camion, herbe et chemins, icônes de l'interface.
// Même réglage « Style peint » (s.paint53). Chargé après jeu53.js. Images : enclos53.webp, bat53_*.webp, ui53.webp, sol53_*.webp.

// ---------- 1. Enclos (enclos53.webp : 4 colonnes, cases de 420 px ; losange au sol centré en (210,306), large de 403 px) ----------
const penAtlas53=img53('enclos53.webp'),coop53=img53('bat53_poulailler.webp')
function pen53(n,x,y,flip,wide){
 const r=272*(wide?1.13:1)/403,sx=(n%4)*420,sy=Math.floor(n/4)*420
 c.save();c.translate(x,y);if(flip)c.scale(-1,1)
 c.drawImage(penAtlas53,sx,sy,420,420,-210*r,-306*r,420*r,420*r);c.restore()
}
const habitat0_53=habitat
habitat=function(k,x,y,flip){
 if(!on53()||!ready53(penAtlas53))return habitat0_53(k,x,y,flip)
 const kind=[10,11,12,1][k],herd=k<3?s.herd[penIndex(kind)]:null
 pen53(k===3?5:k,x,y,flip,!!herd?.large)
 if(k===3&&ready53(coop53)){c.save();c.translate(x+(flip?-28:28),y-6);if(flip)c.scale(-1,1);c.drawImage(coop53,-75,-148,150,148);c.restore()}
}
const ranch0_53=ranch9
ranch9=function(k,x,y,flip){
 if(!on53()||!ready53(penAtlas53))return ranch0_53(k,x,y,flip)
 pen53(k===19?4:3,x,y,flip,!!s.herd[penIndex(k)]?.large)
}
const yard0_53=yard
yard=function(x,y,add,k,o){if(on53()&&ready53(penAtlas53))return;return yard0_53(x,y,add,k,o)}   // les clôtures sont dans l'image

// ---------- 2. Grange, silo, moulin, camion (images séparées bat53_*.webp) ----------
// k = numéro d'image du jeu ; off = décalage du pied (base) par rapport au centre de l'emprise ; m = mesures [largeur, hauteur, cx, cy, largeur du losange]
const bat53={
 0:{img:img53('bat53_grange.webp'),off:58,m:[420,400,210,292,411],k:1.02},
 12:{img:img53('bat53_silo.webp'),off:19,m:[308,420,154,338,299],k:.95},
 3:{img:img53('bat53_moulin.webp'),off:26,m:[398,420,198,316,387],k:1.05},
 16:{img:img53('bat53_camion.webp'),truck:true,m:[420,334,210,226,411],k:1.05}
}
let millDraw53=null
const sprite0_53=sprite
sprite=function(k,x,y,w,flip=false,lean=0){
 const d=bat53[k];if(!d||!on53()||!ready53(d.img))return sprite0_53(k,x,y,w,flip,lean)
 const [iw,ih,cx,cy,dw]=d.m,r=w*d.k/(d.truck?iw:dw),h=ih*r
 c.save();c.translate(x,d.truck?y:y-d.off);if(lean)c.rotate(lean);if(flip)c.scale(-1,1)
 if(d.truck)c.drawImage(d.img,-iw*r/2,-h,iw*r,h);else c.drawImage(d.img,-cx*r,-cy*r,iw*r,h)
 c.restore()
 if(k===3)millDraw53={x,y:y-d.off,r,flip,cx,cy}
 return d.truck?h:h*.8
}
// ailes du moulin : image qui tourne sur l'axe peint (bout de l'arbre, en haut à gauche du moulin)
const blades53=img53('bat53_ailes.webp')
const wind0_53=wind
wind=function(x,y){
 const m=millDraw53;if(!on53()||!m||!ready53(blades53))return wind0_53(x,y)
 const ax=m.x+(m.flip?-1:1)*(110-m.cx)*m.r,ay=m.y+(115-m.cy)*m.r,R=118*m.r*2.3
 c.save();c.translate(ax,ay);c.transform(.72,-.17,0,.81,0,0);c.rotate(quiet172()?0:t*.65)
 c.drawImage(blades53,-R/2,-R/2,R,R);c.restore()
}
// moulin à eau sur la rivière
const watermillImg53=img53('bat53_moulin_eau.webp')
if(typeof watermill30==='function'){const wm0_53=watermill30;watermill30=function(tt){
 if(!on53()||!ready53(watermillImg53))return wm0_53(tt)
 const y=-160,x=-1410+Math.sin(y*.007)*77+78;if(!inView9(x,y,260))return
 c.drawImage(watermillImg53,x-95,y-150,190,170)
}}

// ---------- 3. Herbe et chemins texturés ----------
const grassTex53=img53('sol53_herbe.webp'),pathTex53=img53('sol53_chemin.webp')
let grassPat53=null,pathPat53=null
function pats53(){
 if(!grassPat53&&ready53(grassTex53)){grassPat53=c.createPattern(grassTex53,'repeat');grassPat53.setTransform?.(new DOMMatrix().scale(.75));if(typeof chunks!=='undefined')chunks.clear();previous='';revision++}
 if(!pathPat53&&ready53(pathTex53)){pathPat53=c.createPattern(pathTex53,'repeat');pathPat53.setTransform?.(new DOMMatrix().scale(.6));if(typeof chunks!=='undefined')chunks.clear();previous='';revision++}
}
grassTex53.onload=pathTex53.onload=pats53
const ground0_53=ground
ground=function(x0,y0,step){
 pats53()
 if(!on53()||!grassPat53)return ground0_53(x0,y0,step)
 c.fillStyle=grassPat53;c.fillRect(x0,y0,step,step)
 if(typeof lawn31==='function')lawn31(x0,y0,step)
 pathNetwork()
 for(let i=b[0];i<=b[1];i++)for(let j=b[2];j<=b[3];j++){const [x,y]=iso(i,j);if(rand(i,j)>.75&&j!==-1&&i!==-2)flowers(x,y,i+j)}
}
function texLine53(a,d,w){c.save();c.lineCap='round';c.strokeStyle=pathPat53;c.lineWidth=w;c.beginPath();c.moveTo(...a);c.lineTo(...d);c.stroke();c.restore()}
const pathNetwork0_53=pathNetwork
pathNetwork=function(){
 if(!on53()||!pathPat53)return pathNetwork0_53()
 const roads=[[iso(b[0]-.8,-1),iso(b[1]+.8,-1)],[iso(-2,b[2]-.8),iso(-2,b[3]+.8)]]
 for(const [a,d] of roads){line(...a,...d,62,'#4f9e2e44');line(...a,...d,56,'#b98a4a')}
 for(const [a,d] of roads)texLine53(a,d,52)
}
const road0_53=road9
road9=function(){
 if(!on53()||!pathPat53)return road0_53()
 const keep=c.strokeStyle,routes=[]
 for(const [key,id] of Object.entries(s.tiles)){if(id!==1)continue;const [i,j]=key.split(',').map(Number),[x,y]=iso(i,j)
  routes.push({x,y,near:[[1,0],[-1,0],[0,1],[0,-1]].filter(([a,d])=>s.tiles[[i+a,j+d]]===1).map(([a,d])=>iso(a/2,d/2))})}
 for(const [w,style] of [[36,'#b98a4a'],[30,pathPat53]])for(const {x,y,near} of routes){
  c.lineWidth=w;c.lineCap='round';c.strokeStyle=style
  if(near.length===2){const [a,d]=near;c.beginPath();c.moveTo(x+a[0],y+a[1]);c.quadraticCurveTo(x,y,x+d[0],y+d[1]);c.stroke()}
  else if(!near.length){c.beginPath();c.ellipse(x,y,w*.65,w*.46,0,0,7);c.fillStyle=style;c.fill()}
  else for(const [u,v] of near){c.beginPath();c.moveTo(x,y);c.lineTo(x+u,y+v);c.stroke()}
 }
 c.strokeStyle=keep
}

// ---------- 4. Icônes de l'interface (ui53.webp : 8 colonnes, cases de 96 px) ----------
const uiKeys53=['piece','xp','ferme','commandes','stocks','explorer','garage','reglages','cadeau','trophee','calendrier','album','quete','village','voisins','carte',
 'rivet','brique','echelle','poutre','corde','peinture','hache','pioche','pelle','peche','jeton','carriere']
const uiAtlas53=img53('ui53.webp'),uiUrl53={}
uiAtlas53.onload=()=>{
 const cv=document.createElement('canvas');cv.width=cv.height=96;const g=cv.getContext('2d')
 uiKeys53.forEach((k,n)=>{g.clearRect(0,0,96,96);g.drawImage(uiAtlas53,(n%8)*96,Math.floor(n/8)*96,96,96,0,0,96,96);uiUrl53[k]=cv.toDataURL('image/png')})
 render();ui53()
}
const uiImg53=(k,size,cls='ui53')=>uiUrl53[k]?'<img class="'+cls+'" src="'+uiUrl53[k]+'" alt=""'+(size?' style="width:'+size+'px;height:'+size+'px"':'')+'>':''
// icônes du jeu : 4 pièce, 5 commandes, 6 grange, 7 étoile
const icon0_53b=icon
icon=function(i,n=0){const k={4:'piece',5:'commandes',6:'stocks',7:'xp'}[i];return on53()&&k&&uiUrl53[k]?uiImg53(k,n,'icon'):icon0_53b(i,n)}
// matériaux et outils : émojis remplacés dans le HTML
const matEmoji53={'🔩':'rivet','🧱':'brique','🪜':'echelle','🪵':'poutre','🪢':'corde','🎨':'peinture','🪓':'hache','⛏️':'pioche','⛏':'pioche'}
function swapEmoji53(html){if(!on53()||!uiUrl53.rivet)return html;for(const [e,k] of Object.entries(matEmoji53))html=html.split(e).join(uiImg53(k,0,'mat53'));return html}
const store1_53=store18
store18=function(k){return swapEmoji53(store1_53(k))}
// boutons et menus : émojis des menus remplacés par les icônes peintes
const menuMap53=[['#explore172 [onclick*="valley"] span','carte'],['#gift span','cadeau'],['#trophy20 span','trophee'],['#feteMenu20 span','jeton'],['#neighbors17 span','voisins'],
 ['#village15 img','village'],['#garage14 span','garage'],['#machines14 span','garage'],['#menu14 img','ferme']]
function ui53(){
 document.body.classList.toggle('p53',on53())
 if(!on53()||!uiUrl53.ferme)return
 for(const [sel,k] of menuMap53)document.querySelectorAll(sel).forEach(el=>{if(el.dataset.ui53)return;const im=document.createElement('img');im.src=uiUrl53[k];im.className=el.tagName==='IMG'?el.className||'ui53':'ui53';im.dataset.ui53=1;im.alt='';el.replaceWith(im)})
 const ex=$('explorer172')?.querySelector('svg');if(ex){const im=document.createElement('img');im.src=uiUrl53.explorer;im.className='icon';im.dataset.ui53=1;ex.replaceWith(im)}
 const gear=document.querySelector('header .round.wood');if(gear&&!gear.dataset.ui53){gear.dataset.ui53=1;gear.innerHTML=uiImg53('reglages',0,'ui53 gear53')}
 document.querySelectorAll('#explore172 button').forEach(b=>{if(b.dataset.ui53)return;const t=b.textContent;const k=/Carrière/.test(t)?'carriere':/Journal/.test(t)?'quete':/Pêche/.test(t)?'peche':null;if(k&&!b.querySelector('img.ui53')){b.dataset.ui53=1;const old=b.querySelector('span,img');if(old)old.remove();for(const n of [...b.childNodes])if(n.nodeType===3)n.textContent=n.textContent.replace(/\p{Extended_Pictographic}\uFE0F?/gu,'');b.insertAdjacentHTML('afterbegin',uiImg53(k))}})
}
setInterval(ui53,1500)

document.body.classList.toggle('p53',on53())

// ---------- 5. Garage retiré, allées devant les bâtiments retirées ----------
css53.textContent+=`#garage14,#machines14{display:none!important}`
if(typeof trail52==='function'){const trail0_53=trail52;trail52=function(o){if(on53())return;return trail0_53(o)}}

// ---------- 6. Pas d'événement de Noël ----------
const noel53=()=>typeof season20==='function'&&season20().i===0
if(typeof token20==='function'){const token0_53=token20;token20=function(n,u,v){if(noel53())return;return token0_53(n,u,v)}}
setInterval(()=>{const off=noel53();const fb=$('fete20');if(fb&&off)fb.hidden=true;const m=$('feteMenu20');if(m)m.style.display=off?'none':''},500)

// ---------- 7. VIP de 1 à 15 (s.vip53 = points, entier) ----------
// Points : 1 par diamant acheté, 1 par diamant dépensé, 3 par vidéo regardée.
const vipSteps53=[0,10,30,60,100,160,240,340,460,600,780,1000,1300,1700,2200,2800]
s.vip53??=0
const vipLvl53=()=>{let l=0;for(let i=1;i<vipSteps53.length;i++)if((s.vip53||0)>=vipSteps53[i])l=i;return l}
function vipAdd53(n){if(n<=0)return;const before=vipLvl53();s.vip53=(s.vip53||0)+Math.round(n);const after=vipLvl53();if(after>before)note('👑 VIP '+after+' débloqué !');renderVip53()}
const vipPerks53=l=>({speed:2*l,gift:Math.ceil(l/2),coins:50*l,ads:5+Math.floor(l/3)})
// avantages : fabrication plus rapide, vidéos en plus, cadeau quotidien
if(typeof lotTime20==='function'){const lot0_53=lotTime20;lotTime20=function(a,r){const d=lot0_53(a,r),l=vipLvl53();return l?Math.max(1,Math.round(d*(1-vipPerks53(l).speed/100))):d}}
const spend0_53=spend53;spend53=function(n,what){const ok=spend0_53(n,what);if(ok)vipAdd53(n);return ok}
adsMax53=()=>vipPerks53(vipLvl53()).ads
const buy0_53=buy53;buy53=function(i){const g=s.gems53;buy0_53(i);if(s.gems53>g)vipAdd53(s.gems53-g)}
function vipGift53(){
 const l=vipLvl53(),d=new Date().toLocaleDateString('sv-SE');if(!l||s.vipDay53===d)return
 const p=vipPerks53(l);s.vipDay53=d;s.money+=p.coins;s.gems53=(s.gems53||0)+p.gift;change('Cadeau VIP · +'+p.coins+' pièces · +'+p.gift+' 💎');panel('vip53')
}
const vipBtn53=document.createElement('button');vipBtn53.id='vip53';vipBtn53.className='cream';vipBtn53.onclick=()=>panel('vip53')
gemBtn53.after(vipBtn53)
function renderVip53(){const l=vipLvl53(),d=new Date().toLocaleDateString('sv-SE');vipBtn53.innerHTML='<span>👑</span>'+(l?'VIP '+l:'VIP')+(l&&s.vipDay53!==d?'<i class="badge">!</i>':'')}
setInterval(renderVip53,2000);renderVip53()
css53.textContent+=`#vip53{display:flex;align-items:center;gap:5px;padding:4px 12px 6px 8px;font-size:17px;pointer-events:auto;position:relative}#vip53 span{font-size:20px}#vip53 .badge{top:-8px;right:-6px}
@media(max-width:700px),(max-height:600px){#vip53{font-size:13px;padding:2px 7px}#vip53 span{font-size:15px}}
.vip53 .lv{display:grid;grid-template-columns:64px 1fr;gap:8px;align-items:center;padding:7px 4px;border-top:2px dashed #d6b072}.vip53 .lv b{font-size:16px}.vip53 .lv.on{background:#c9f08a55;border-radius:10px}
.vip53 .lv.me{outline:3px solid #f0b429;border-radius:10px}.vipbar53{height:14px;border-radius:9px;background:#e8cf9a;border:2px solid #a8763e;overflow:hidden;margin:6px 0}.vipbar53 i{display:block;height:100%;background:linear-gradient(#ffe07a,#f0a81c)}`
const panel1_53=panel
panel=function(m){
 if(m!=='vip53')return panel1_53(m)
 if(viewing17)return
 panel1_53('gift');mode='vip53'
 const l=vipLvl53(),next=vipSteps53[l+1],p=vipPerks53(l),d=new Date().toLocaleDateString('sv-SE')
 const pct=next?Math.round(100*((s.vip53||0)-vipSteps53[l])/(next-vipSteps53[l])):100
 $('modal').innerHTML='<button aria-label="Fermer" onclick="closePanel()" class="close wood">×</button><h2>👑 VIP '+(l||'')+'</h2><div class="vip53">'+
  '<p><b>'+(s.vip53||0)+' points VIP</b>'+(next?' · encore '+(next-(s.vip53||0))+' pour le VIP '+(l+1):' · niveau maximum !')+'</p><div class="vipbar53"><i style="width:'+pct+'%"></i></div>'+
  '<small>Points : 1 par diamant acheté ou dépensé, 3 par vidéo regardée.</small>'+
  (l?'<p>'+btn(s.vipDay53===d?'Cadeau du jour reçu ✓':'🎁 Cadeau VIP du jour · '+p.coins+' pièces + '+p.gift+' 💎','vipGift53()',s.vipDay53===d)+'</p>':'')+
  vipSteps53.slice(1).map((n,i)=>{const k=i+1,q=vipPerks53(k);return '<div class="lv'+(k<=l?' on':'')+(k===l?' me':'')+'"><b>👑 VIP '+k+'</b><div><small>'+n+' points</small>Fabrication −'+q.speed+' % · '+q.ads+' vidéos/jour · cadeau quotidien '+q.coins+' pièces + '+q.gift+' 💎</div></div>'}).join('')+
  (s.dev53?'<p>'+btn('+100 points (mode test)','vipAdd53(100);panel(\'vip53\')')+'</p>':'')+'</div>'
}

// ---------- 8. Listes « Ma ferme » et menu avec les images peintes ----------
const cellCache53={}
function cellUrl53(img,sx,sy,sw,sh,key){
 if(cellCache53[key])return cellCache53[key];if(!ready53(img))return null
 const cv=document.createElement('canvas');cv.width=cv.height=128;const g=cv.getContext('2d')
 const s2=Math.min(128/sw,128/sh);g.drawImage(img,sx,sy,sw,sh,(128-sw*s2)/2,(128-sh*s2)/2,sw*s2,sh*s2)
 return cellCache53[key]=cv.toDataURL('image/png')
}
const animalFile53=['vache','cochon','mouton','chevre','cheval']
const shopUrl53=i=>cellUrl53(shopAtlas53,(i%5)*360,Math.floor(i/5)*360,360,360,'s'+i)
const treeUrl53=n=>cellUrl53(treeAtlas53,((2*n+1)%8)*200,Math.floor((2*n+1)/8)*200,200,200,'t'+n)
const petUrl53=n=>cellUrl53(petAtlas53,((2*n)%7)*150,Math.floor((2*n)/7)*150,150,150,'p'+n)
function swapPic53(html,url){
 if(!on53()||!url)return html
 const tp=document.createElement('template');tp.innerHTML=html
 const first=tp.content.querySelector('.line > :first-child');if(first){const im=document.createElement('img');im.src=url;im.className='pic53';im.alt='';first.replaceWith(im)}
 return tp.innerHTML
}
const siteRow0_53=siteRow19
siteRow19=function(k){const h=siteRow0_53(k);return swapPic53(h,isPen(k)?animalFile53[penIndex(k)]+'53_debout.webp?v=54':shopUrl53(shopIndex(k)))}
function rowsPic53(html,find){
 if(!on53())return html
 const tp=document.createElement('template');tp.innerHTML=html
 tp.content.querySelectorAll('.row, button.part, .card11, .grid11 > button, .tree22, .shop22 > button').forEach(r=>{
  const url=find(r.textContent);if(!url)return
  const f=r.querySelector('.line > :first-child')||r.querySelector('span, img, svg, canvas');if(!f)return
  const im=document.createElement('img');im.src=url;im.className='pic53';im.alt='';f.replaceWith(im)})
 return tp.innerHTML
}
const decoUrl53=k=>{const n=decoKeys53.indexOf(k);return n<0?null:cellUrl53(decoAtlas53,(n%7)*170,Math.floor(n/7)*170,170,170,'d'+k)}
const orch0_53=orchardPanel19
orchardPanel19=function(){return rowsPic53(orch0_53(),txt=>{if(/Ruche/.test(txt))return decoUrl53(30);if(/Mare/.test(txt))return cellUrl53(decoAtlas53,(26%7)*170,Math.floor(26/7)*170,170,170,'d31');const n=trees53.findIndex(nm=>txt.includes(nm));return n>=0?treeUrl53(n):null})}
const pals0_53=palsPanel19
palsPanel19=function(){const names2=pets22.map(p=>p[0]).concat(['Chien','Chat']);return rowsPic53(pals0_53(),txt=>{const n=names2.findIndex(nm=>txt.includes(nm));return n>=0?petUrl53(n):null})}
const listSites0_53=listSites
listSites=function(){
 let h=listSites0_53();if(!on53())return h
 h=h.replace(/(<button[^>]*>)\s*\p{Extended_Pictographic}\uFE0F?\s*/gu,'$1')   // émojis des onglets
 if(siteTab19===0)h=rowsPic53(h,txt=>/Poulailler/.test(txt)?'poule53_debout.webp?v=54':/Ruche/.test(txt)?decoUrl53(30):null)
 return h
}
// menu « Ma ferme » : icônes par CSS (résiste aux mises à jour des boutons)
function menuIcons53(){
 const set=(v,u)=>u&&document.body.style.setProperty(v,'url("'+u+'")')
 set('--i-animaux','vache53_debout.webp?v=54');set('--i-ateliers',shopUrl53(0));set('--i-verger',treeUrl53(0));set('--i-compagnons',petUrl53(12))
}
setInterval(menuIcons53,1500)
css53.textContent+=`
body.p53 #sites>span,body.p53 #shops22>span,body.p53 #grove22>span,body.p53 #pals22>span{font-size:0;display:block;width:42px;height:42px;margin:0 auto 2px;background:center/contain no-repeat;filter:drop-shadow(0 2px 1px #5e341544)}
body.p53 #sites>span{background-image:var(--i-animaux)}body.p53 #shops22>span{background-image:var(--i-ateliers)}
body.p53 #grove22>span{background-image:var(--i-verger)}body.p53 #pals22>span{background-image:var(--i-compagnons)}
body.p53 img.pic53{width:64px;height:64px;object-fit:contain;flex:none;filter:drop-shadow(0 3px 2px #5e341544)}`

// ---------- 9. Village : les 4 boutiques peintes (seulement pendant le dessin de la place) ----------
const villageShop53={14:img53('v53_bistrot.webp'),2:img53('v53_epicerie.webp'),15:img53('v53_fleurs.webp'),13:img53('v53_boulangerie.webp')}
let inSquare53=false
const sprite1_53=sprite
sprite=function(k,x,y,w,flip=false,lean=0){
 const im=inSquare53&&villageShop53[k]
 if(!im||!on53()||!ready53(im))return sprite1_53(k,x,y,w,flip,lean)
 const W2=w*1.38,H2=W2*im.naturalHeight/im.naturalWidth
 c.save();c.translate(x,y+W2*.1);if(flip)c.scale(-1,1);c.drawImage(im,-W2/2,-H2,W2,H2);c.restore();return H2
}
if(typeof square15==='function'){const sq0_53=square15;square15=function(){inSquare53=true;try{return sq0_53()}finally{inSquare53=false}}}

// ---------- 10. Carrière : entrée de mine, rails et wagonnets peints ----------
const car53={entree:img53('car53_entree.webp'),vide:img53('car53_vide.webp'),plein:img53('car53_plein.webp'),rails:img53('car53_rails.webp')}
if(typeof scene50==='function'){const scene0_53=scene50;scene50=function(){
 const el=$('scene50');if(!el||!on53()||!Object.values(car53).every(ready53))return scene0_53()
 const g=el.getContext('2d'),q=q50(),now=Date.now(),calm=quiet172()
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,el.width,el.height);g.scale(el.width/360,el.height/150)
 const sky=g.createLinearGradient(0,0,0,150);sky.addColorStop(0,'#bfe8ff');sky.addColorStop(.7,'#eaf8ff');sky.addColorStop(.71,'#8fcf52');sky.addColorStop(1,'#6fb23c');g.fillStyle=sky;g.fillRect(0,0,360,150)
 if(ready53(grassTex53)){g.save();g.globalAlpha=.9;g.fillStyle=g.createPattern(grassTex53,'repeat');g.fillRect(0,104,360,46);g.restore()}
 g.drawImage(car53.entree,236,8,140,128)
 for(let x=-40;x<300;x+=62)g.drawImage(car53.rails,x,104,90,48)
 if(!q.on){g.fillStyle='#7a4a22';g.fillRect(120,70,80,24);g.fillStyle='#fff3c4';g.font='900 12px Trebuchet MS';g.textAlign='center';g.fillText('FERMÉ',160,87);return}
 for(let j=0;j<q.carts;j++){
  const job=q.jobs[j];let x=30+j*62,full=false
  if(job){const tot=trips50[job[0]].min*60000,rest=job[1]-now;if(rest>0){const p=1-rest/tot;x=30+j*62+(250-j*62-30)*Math.min(1,p*1.2);if(p>.83)x=-100}else full=true}
  if(x<-50)continue
  const bob=calm?0:Math.sin(now/180+j)*.6,im=full?car53.plein:car53.vide
  g.drawImage(im,x-34,76+bob,68,68*im.naturalHeight/im.naturalWidth)
 }
}}

// ---------- 11. Émojis isolés des fenêtres et menus → icônes peintes ----------
// Un élément dont tout le texte est un de ces émojis (ex. <b>🔩</b>) prend l'image correspondante.
const emojiUi53={'🔩':'rivet','🧱':'brique','🪜':'echelle','🪵':'poutre','🪢':'corde','🎨':'peinture','🪓':'hache','⛏️':'pioche','⛏':'pioche',
 '🪙':'piece','⭐':'xp','🎁':'cadeau','🏆':'trophee','📅':'calendrier','📒':'album','🗺️':'carte','🗺':'carte','🎣':'peche','🤝':'voisins','📜':'quete','🧭':'explorer','⚙️':'reglages','⚙':'reglages'}
function emojiPass53(root){
 if(!on53()||!uiUrl53.rivet||!root)return
 root.querySelectorAll('b,span,i,em,small,strong,div').forEach(el=>{
  if(el.children.length||el.dataset.e53)return
  const t=el.textContent.trim(),k=emojiUi53[t];if(!k)return
  el.dataset.e53=1;el.textContent='';const im=document.createElement('img');im.src=uiUrl53[k];im.className='mat53';im.alt=t;el.appendChild(im)
 })
 // boutons dont le texte commence par un émoji connu ; bouton de la fête de Noël retiré
 root.querySelectorAll('button').forEach(b=>{
  if(noel53()&&/Marché de Noël/.test(b.textContent)){b.remove();return}
  const n=b.firstChild;if(!n||n.nodeType!==3||b.dataset.e53)return
  const m=/^\s*(\p{Extended_Pictographic}\uFE0F?)\s*/u.exec(n.textContent);if(!m||!emojiUi53[m[1]])return
  b.dataset.e53=1;n.textContent=n.textContent.slice(m[0].length);b.insertAdjacentHTML('afterbegin','<img class="mat53" src="'+uiUrl53[emojiUi53[m[1]]]+'" alt=""> ')
 })
}
const obs53=new MutationObserver(()=>{emojiPass53($('modal'));emojiPass53($('explore172'));emojiPass53($('farm172'));emojiPass53($('pen25'));emojiPass53($('hud24'))})
for(const id of ['modal','explore172','farm172','pen25','hud24']){const el=$(id);if(el)obs53.observe(el,{childList:true,subtree:true})}

// ---------- 12. Couleurs nettes : plus de voile orangé de saison, de vignette ni de rayons sur la carte ----------
if(typeof light30==='function'){const light0_53=light30;light30=function(tt){if(on53())return;return light0_53(tt)}}
if(typeof weather13==='function'){const weather0_53=weather13;weather13=function(){
 if(!on53())return weather0_53()
 const s0=season13;season13=()=>0;try{return weather0_53()}finally{season13=s0}}}

// ---------- 13. Icônes des menus (ui253.webp : 8 colonnes × 2, cases de 96 px) ----------
const ui2Keys53=['animaux','ateliers','verger','compagnons','marche','amenager','agrandir','recettes','ventes','paniers','camion','defis','vip','diamant','video','boutique']
const ui2Atlas53=img53('ui253.webp')
ui2Atlas53.onload=()=>{
 const cv=document.createElement('canvas');cv.width=cv.height=96;const g=cv.getContext('2d')
 ui2Keys53.forEach((k,n)=>{g.clearRect(0,0,96,96);g.drawImage(ui2Atlas53,(n%8)*96,Math.floor(n/8)*96,96,96,0,0,96,96);uiUrl53[k]=cv.toDataURL('image/png')})
 const set=(v,k)=>document.body.style.setProperty(v,'url("'+uiUrl53[k]+'")')
 set('--i-animaux','animaux');set('--i-ateliers','ateliers');set('--i-verger','verger');set('--i-compagnons','compagnons')
 Object.assign(emojiUi53,{'📒':'ventes','🧺':'paniers','🚚':'camion','🎯':'defis','👑':'vip','💎':'diamant','📺':'video','🍰':'recettes','🛒':'marche','🔨':'amenager'})
 menuIcons53=()=>{}
 const farm=$('farm172');if(farm){
  const add=(b,k)=>{if(!b||b.dataset.ui53b)return;b.dataset.ui53b=1;const old=b.querySelector('svg,span');if(old)old.remove();b.insertAdjacentHTML('afterbegin',uiImg53(k))}
  add($('market'),'marche');add($('book18'),'recettes')
  for(const b of farm.querySelectorAll('button')){if(/Aménager/.test(b.textContent))add(b,'amenager');if(/Agrandir/.test(b.textContent))add(b,'agrandir')}
 }
 gemBtn53.querySelector('span')&&(gemBtn53.innerHTML=gemBtn53.innerHTML)
 render()
}
const render1_53=render
render=function(){render1_53();if(on53()&&uiUrl53.diamant){gemBtn53.innerHTML=uiImg53('diamant',26,'ui53 inl53')+(s.gems53||0)}
 if(on53()&&uiUrl53.vip&&typeof vipBtn53!=='undefined'){const l=typeof vipLvl53==='function'?vipLvl53():0;const d=new Date().toLocaleDateString('sv-SE');vipBtn53.innerHTML=uiImg53('vip',24,'ui53 inl53')+(l?'VIP '+l:'VIP')+(l&&s.vipDay53!==d?'<i class="badge">!</i>':'')}}
if(typeof renderVip53==='function'){const rv0=renderVip53;renderVip53=function(){if(on53()&&uiUrl53.vip)return render();return rv0()}}
css53.textContent+=`img.inl53{display:inline-block!important;margin:0 4px 0 0!important;vertical-align:middle}`

// ---------- 14. Nourriture des enclos (nourriture53.webp : 6 cases de 200 px) ----------
const food53=img53('nourriture53.webp')
function trough53(k,u,v){
 if(!on53()||!ready53(food53))return false
 const n=k===3?3:k===1?2:0,w=k===3?34:50   // poules : grains ; cochons : pâtée ; autres : foin
 shade(u,v,w*.42,w*.12,.45)
 c.drawImage(food53,n*200,0,200,200,u-w/2,v-w*.82,w,w);return true
}

// ---------- 15. Arbres du décor, obstacles et grenadier (decor53.webp : 8 colonnes × 2, cases de 200 px) ----------
const decorTrees53=img53('decor53.webp'),woodCell53={'chêne':0,'hêtre':1,'bouleau':2,'érable':3,'peuplier':4,'saule':5,'cerisier':6,'buisson':7,'sapin':8,'sapin bleu':9}
function decorCell53(n,x,y,w,flip){
 c.save();c.translate(x,y);if(flip)c.scale(-1,1)
 c.drawImage(decorTrees53,(n%8)*200,Math.floor(n/8)*200,200,200,-w/2,-w*195/200,w,w);c.restore()
}
if(typeof wood22==='function'){const wood0_53=wood22;wood22=function(x,y,kind,n){
 const cell=woodCell53[kind];if(!on53()||!ready53(decorTrees53)||cell==null)return wood0_53(x,y,kind,n)
 const s0=.85+.35*rand(x*.7,y*1.3),w=(kind==='buisson'?62:kind==='peuplier'?96:112)*s0
 shade(x,y+2,w*.36,w*.12,.5);decorCell53(cell,x,y+4,w,rand(y,x)>.5)
}}
const sprite2_53=sprite
sprite=function(k,x,y,w,flip=false,lean=0){
 if((k===5||k===6)&&on53()&&ready53(decorTrees53)&&!inSquare53){const cell=k===5?(rand(x,y)>.7?9:8):(w>70?12:10);decorCell53(cell,x,y,w*(k===5?1.05:1.1),flip);return w}
 return sprite2_53(k,x,y,w,flip,lean)
}
const thing1_53=thing
thing=function(o,x,y,decor=false){
 const k=o[2];if((k===60||k===61)&&on53()&&ready53(decorTrees53)){
  shade(x,y+4,34,11,.5);decorCell53(k===60?11:12,x,y+8,k===60?62:84,!!o[4])
  targets.push({obj:o,x,y:y+4,w:60,h:60});return}
 return thing1_53(o,x,y,decor)
}
const plant1_53=plant11
plant11=function(o,x,y){
 const tr=typeof tree22==='function'?tree22(o[2]):null
 if(tr?.[0]==='Grenadier'&&on53()&&ready53(decorTrees53)){const st=stage11(o);shade(x,y,46,16,.6);decorCell53(st===2?15:14,x,y+6,104,false);if(st===3)label(x,y-94,'Tailler');return}
 return plant1_53(o,x,y)
}

// ---------- 16. Clôtures de la ferme peintes (cl53_droite / cl53_gauche : un segment entre deux poteaux) ----------
const fence53={d:img53('cl53_droite.webp'),g:img53('cl53_gauche.webp')}
// pieds des poteaux dans l'image : droite (53,223)→(200,162) ; gauche (54,163)→(200,235)
const rail0_53=rail
rail=function(x,y,dx,dy){
 if(!on53()||!ready53(fence53.d)||!ready53(fence53.g)||!dx)return rail0_53(x,y,dx,dy)
 const ax=dx>0?x:x+dx,ay=dx>0?y:y+dy,up=(dx>0)===(dy<0),im=up?fence53.d:fence53.g
 const [fx,fy,gx]=up?[53,223,200]:[54,163,200],sx=Math.abs(dx)/(gx-fx),sy=sx*.62
 c.drawImage(im,ax-fx*sx,ay-fy*sy,im.naturalWidth*sx,im.naturalHeight*sy)
}
const post0_53=post
post=function(x,y){if(on53()&&ready53(fence53.d))return;return post0_53(x,y)}

// ---------- 17. Étal peint (bat53_etal.webp) avec les produits en vente dans les 6 cageots ----------
const stall53=img53('bat53_etal.webp')
// centres des cageots dans l'image (420 × 392) : 0-2 devant (gauche → droite), 3-5 derrière ; emplacements de vente 1-5 = cageots 0-4, le 6e garde des fleurs
const crates53=[[122,240],[178,252],[232,266],[150,190],[206,202],[262,216]]
function drawStall53(x,y,w,flip){
 const r=w*1.04/410,W2=420*r,H2=392*r,ox=x-210*r,oy=y-286*r
 c.save();if(flip){c.translate(x,0);c.scale(-1,1);c.translate(-x,0)}
 c.drawImage(stall53,ox,oy,W2,H2)
 const n=(s.stalls||[]).length,now=Date.now()
 for(const k of [3,4,5,0,1,2]){
  const [cx,cy]=crates53[k],u=ox+cx*r,v=oy+cy*r,slot=slots48.indexOf(k),a=slot>=0&&slot<n?s.stalls[slot]:undefined
  const pile=(fn)=>{for(const [dx,dy] of [[-9,-2],[9,-2],[0,-8],[0,3]]){c.save();c.translate(u+dx*r*1.9,v+dy*r*1.9);if(flip)c.scale(-1,1);fn();c.restore()}}
  if(slot<0)pile(()=>{c.scale(.32,.32);flower48(c,k)})
  else if(a===undefined){c.save();c.translate(u,v);if(flip)c.scale(-1,1);c.font=Math.round(26*r)+'px sans-serif';c.textAlign='center';c.textBaseline='middle';c.globalAlpha=.85;c.fillText('🔒',0,0);c.restore()}
  else if(a&&a.end<=now){pile(()=>{c.scale(.3,.3);coin48(c)});tag48(u,v+16*r,'Vendu',!!flip,true)}
  else if(a){const sz=30*r;pile(()=>{if(on53()&&ready53(iconAtlas53)&&a.i<188)c.drawImage(iconAtlas53,(a.i%16)*80,Math.floor(a.i/16)*80,80,80,-sz/2,-sz/2,sz,sz);else drawPic48(c,a.i,sz)});tag48(u,v+16*r,'×'+a.qty,!!flip,false)}
 }
 c.restore();return H2*.85
}
const shopArt1_53=shopArt16
shopArt16=function(x,y,w,flip,style=shop16){
 if(!on53()||!ready53(stall53))return shopArt1_53(x,y,w,flip,style)
 return drawStall53(x,y-46*w/180,w,flip)
}

// ---------- 18. Port, pêche et place du village ----------
const port53={bateau:img53('pe53_bateau.webp'),quai:img53('pe53_quai.webp'),ponton:img53('pe53_ponton.webp'),barque:img53('pe53_barque.webp'),
 fontaine:img53('v53_fontaine.webp'),lampadaire:img53('v53_lampadaire.webp'),banc:img53('v53_banc.webp'),parasol:img53('v53_parasol.webp'),panneau:img53('v53_panneau.webp')}
// bateau de commerce (harbor.js : sea11), dessiné dans le repère déjà déplacé et retourné du bateau
function boat53(){
 if(!on53()||!ready53(port53.bateau))return false
 const im=port53.bateau,w=300,h=w*im.naturalHeight/im.naturalWidth
 c.save();c.scale(-1,1);c.drawImage(im,-w/2,-h*.78,w,h);c.restore()
 return true
}
const sprite3_53=sprite
let inPort53=false,inGlade53=false
sprite=function(k,x,y,w,flip=false,lean=0){
 if(on53()){
  const im=k===22&&(inSquare53||inGlade53)?port53.fontaine:k===2&&inPort53?port53.quai:null
  if(im&&ready53(im)){const W2=w*(k===22?1.15:1.6),H2=W2*im.naturalHeight/im.naturalWidth;c.drawImage(im,x-W2/2,y-H2*.96,W2,H2);return H2}
 }
 return sprite3_53(k,x,y,w,flip,lean)
}
if(typeof shore11==='function'){const sh0_53=shore11;shore11=function(){inPort53=true;try{return sh0_53()}finally{inPort53=false}}}
// place du village : bancs et lampadaires peints aux emplacements des anciens (dessinés dans square15)
if(typeof square15==='function'){const sq1_53=square15;square15=function(){
 const r=sq1_53();if(!on53())return r
 const put=(im,x,y,w,flip)=>{if(!ready53(im))return;const h=w*im.naturalHeight/im.naturalWidth;c.save();c.translate(x,y);if(flip)c.scale(-1,1);c.drawImage(im,-w/2,-h*.97,w,h);c.restore()}
 for(const j of [-1,1]){shade(j*92,125,30,8);put(port53.banc,j*92,128,64,j>0)}
 for(const [x,y] of [[-278,12],[284,10],[-78,128],[78,128]]){shade(x,y,12,4);put(port53.lampadaire,x,y+2,40,0)}
 put(port53.panneau,-300,140,46,0)
 return r
}}
// étang de pêche : ponton peint
if(typeof glade9==='function'){const glade0_53=glade9;glade9=function(){
 inGlade53=true;try{glade0_53()}finally{inGlade53=false}
 if(!on53()||!ready53(port53.ponton)||X-W/2/z-pad/z>-1530)return
 c.save();c.translate(...lake9);const im=port53.ponton,w=150,h=w*im.naturalHeight/im.naturalWidth
 c.drawImage(im,140-w/2,100-h*.7,w,h);c.restore()
}}

// ---------- 19. Plus d'étoiles qui scintillent en boucle, ni d'étincelles sur les ateliers ----------
for(const n of ['shineAll32','ripe34','busy33'])if(typeof window[n]==='function'){const f0=window[n];window[n]=function(...a){if(on53())return;return f0(...a)}}
// ---------- 20. Barre du haut et boutons flottants : émojis remplacés par les icônes peintes ----------
setInterval(()=>{if(!on53())return;for(const el of [$('quest'),document.getElementById('urgent19'),document.querySelector('header'),document.querySelector('footer')])emojiPass53(el)},1200)
css53.textContent+=`
body.p53 #level{position:absolute}
body.p53 #level img.icon{position:absolute;inset:0;width:100%!important;height:100%!important;z-index:-1}`
// icônes de Parcours et Journal dans le menu Explorer
setInterval(()=>{if(!on53()||!uiUrl53.defis)return
 const fix=(id,k)=>{const b=$(id);if(!b||b.dataset.ui53c)return;b.dataset.ui53c=1;const old=b.querySelector('span,img,svg');if(old)old.remove();for(const n of [...b.childNodes])if(n.nodeType===3)n.textContent=n.textContent.replace(/\p{Extended_Pictographic}\uFE0F?/gu,'');b.querySelectorAll('span,i,em').forEach(e=>{if(/\p{Extended_Pictographic}/u.test(e.textContent))e.remove()});b.insertAdjacentHTML('afterbegin',uiImg53(k))}
 fix('pass51','defis');fix('log12','quete')},1200)

// ---------- 21. Réglages refaits : 3 onglets (Réglages, Astuces, Compte), sans cultures ni infos de jeu ----------
let setTab53=0
const tips53=[
 ['🌾','Récolter','Glisse le doigt sur les champs mûrs pour tout récolter d’un geste.'],
 ['🌱','Semer','Touche un champ vide pour choisir une graine, puis glisse sur les autres champs pour semer la même culture.'],
 ['🐄','Animaux','Nourris-les avec l’aliment de leur espèce (fabrique d’aliments), puis glisse l’outil sur eux pour ramasser.'],
 ['🏭','Ateliers','Touche un atelier et glisse une recette sur la machine. Survole une recette pour voir ses ingrédients.'],
 ['🧺','Commandes','Livre les paniers des villageois et le camion pour gagner pièces et XP.'],
 ['🏗️','Agrandir','Ma ferme → Agrandir pour acheter du terrain, Aménager → Champ pour poser de nouveaux champs.'],
 ['🪓','Défricher','Haches, pioches et pelles retirent sapins, rochers et souches.'],
 ['💎','Diamants','Accélère une fabrication, un champ, un repas ou un chantier. Gagne-en avec les vidéos et en montant de niveau.'],
 ['👑','VIP','Chaque diamant acheté ou dépensé donne des points VIP : fabrication plus rapide et cadeau quotidien.'],
 ['🖐️','Déplacer','Appui long sur un bâtiment pour le déplacer.']]
css53.textContent+=`
.set53 .tabs{margin-bottom:12px}.set53 h3{margin:14px 0 6px;font-size:16px;color:#6b3a16;border-bottom:2px dashed #d6b072;padding-bottom:4px}
.set53 .opt{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:6px 0}.set53 .opt>span{font-weight:800}.set53 .opt .tabs{margin:0;flex:0 0 auto}
.set53 .tip{display:grid;grid-template-columns:34px 1fr;gap:8px;align-items:start;padding:8px 0;border-top:2px dashed #d6b072}.set53 .tip>i{font-style:normal;font-size:24px;text-align:center}
.set53 .tip b{display:block}.set53 .tip small{font-size:13px;line-height:1.35}.set53 .action{margin:4px 4px 4px 0}`
const panel2_53=panel
panel=function(m){
 if((m!=='settings'&&m!=='guide')||viewing17||!on53())return panel2_53(m)
 panel2_53('gift');mode='settings'
 const sw=(list,v,act)=>switches13(list,v,act)
 let h='<div class="set53">'+sw(['⚙️ Réglages','💡 Astuces','👤 Compte'],setTab53,i=>'setTab53='+i+';panel(\'settings\')')
 if(setTab53===0){
  h+='<h3>Affichage</h3>'+
   '<div class="opt"><span>Qualité</span>'+sw(['Faible','Moyenne','Élevée'],s.light?0:s.quality13||1,i=>"s.quality13="+i+";s.light="+!i+";resize();save();panel(mode)")+'</div>'+
   (typeof fpsRow60==='function'?fpsRow60(sw):'')+
   (typeof eco43==='function'?'<div class="opt"><span>Économie de batterie</span>'+sw(['Auto','Oui','Non'],s.eco43||0,i=>'s.eco43='+i+';save();panel(mode)')+'</div>':'')+
   '<div class="opt"><span>Compteur d’images/s</span>'+sw(['Non','Oui'],s.fps9?1:0,i=>'if(!!s.fps9!=='+!!i+')counter9();panel(mode)')+'</div>'+
   (typeof soundMenu40==='function'?soundMenu40():'')
 }else if(setTab53===1){
  h+=tips53.map(([e,t,d])=>'<div class="tip"><i>'+e+'</i><div><b>'+t+'</b><small>'+d+'</small></div></div>').join('')+
   (typeof replay41==='function'?'<p>'+btn('👩‍🌾 Revoir le tutoriel','closePanel();replay41()')+'</p>':'')
 }else{
  h+='<h3>Sauvegarde</h3>'+btn('💾 Mes sauvegardes',"panel('backups')")+
   (typeof installMenu38==='function'?installMenu38():'')+
   '<h3>Mode test</h3><div class="opt"><span>Budget illimité</span>'+sw(['Non','Oui'],s.dev53?1:0,i=>"dev53("+!!i+");panel(mode)")+'</div><small>Niveau 99, VIP 15, tout débloqué, pièces et diamants illimités, 100 de chaque produit. En désactivant, ton niveau, tes pièces et diamants reviennent.</small>'+
   '<h3>Recommencer</h3>'+btn('🔄 Recommencer au niveau 1','reset53()')
 }
 $('modal').innerHTML='<button aria-label="Fermer" onclick="closePanel()" class="close wood">×</button><h2>Réglages</h2>'+h+'</div>'
}

// ---------- 22. Profil : étoile + pseudo + XP, et le niveau VIP en dessous (le bouton VIP de l'en-tête est retiré) ----------
css53.textContent+=`#vip53{display:none!important}
#profile .name53{display:block;max-width:150px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#profile .vipline53{display:flex;align-items:center;gap:4px;font-size:12px;margin-top:3px;color:#7a4a12;font-weight:900}#profile .vipline53 img{width:16px;height:16px}
.me53 input{width:100%;font:inherit;font-size:18px;padding:8px 12px;border-radius:12px;border:3px solid #a8763e;background:#fff8e6;color:#5e3415;margin:6px 0 10px}`
function profile53(){
 const p=$('profile');if(!p)return
 if(!p.dataset.me53){
  p.dataset.me53=1;p.onclick=()=>panel('me53')
  for(const n of [...p.childNodes])if(n.nodeType===3&&/Pré Fleuri/.test(n.textContent))n.replaceWith(Object.assign(document.createElement('span'),{className:'name53'}))
  const bar=$('bar');if(bar)bar.insertAdjacentHTML('afterend','<div class="vipline53"></div>')
 }
 const nm=p.querySelector('.name53');if(nm)nm.textContent=s.name53||'Fermier·ère'
 const vl=p.querySelector('.vipline53'),l=typeof vipLvl53==='function'?vipLvl53():0,d=new Date().toLocaleDateString('sv-SE')
 if(vl)vl.innerHTML=(uiUrl53.vip?'<img src="'+uiUrl53.vip+'" alt="">':'👑')+'VIP '+l+(l&&s.vipDay53!==d?' · 🎁':'')
}
setInterval(profile53,1000);profile53()
function saveName53(){const v=($('name53')?.value||'').trim().slice(0,18);if(v){s.name53=v;save();profile53()}closePanel()}
const panel3_53=panel
panel=function(m){
 if(m!=='me53')return panel3_53(m)
 panel3_53('gift');mode='me53'
 $('modal').innerHTML='<button aria-label="Fermer" onclick="closePanel()" class="close wood">×</button><h2>Mon profil</h2><div class="me53">'+
  '<label><b>Pseudo</b><input id="name53" maxlength="18" value="'+(s.name53||'').replace(/"/g,'&quot;')+'" placeholder="Ton pseudo de fermier"></label>'+
  btn('Enregistrer','saveName53()')+' '+btn('👑 Mon niveau VIP',"panel('vip53')")+'</div>'
}

// ---------- 23. Clôtures bien droites, plus de banderole ni de linge ----------
// chaque segment est déformé pour suivre exactement le bord de la case (plus d'escalier)
rail=function(x,y,dx,dy){
 if(!ready53(fence53.d)||!ready53(fence53.g)||!dx)return rail0_53(x,y,dx,dy)
 const ax=dx>0?x:x+dx,ay=dx>0?y:y+dy,ddx=Math.abs(dx),ddy=dx>0?dy:-dy,up=ddy<0,im=up?fence53.d:fence53.g
 const [fx,fy,gx,gy]=up?[53,223,200,162]:[54,163,200,235],vx=gx-fx,vy=gy-fy,sy=ddx/vx*.62
 const a=ddx/vx,b2=(ddy-vy*sy)/vx
 c.save();c.transform(a,b2,0,sy,ax-a*fx,ay-b2*fx-sy*fy);c.drawImage(im,0,0);c.restore()
}
for(const n of ['bunting32','laundry30'])if(typeof window[n]==='function')window[n]=function(){}

// ---------- 24. Progression plus douce des cultures : blé et carotte au départ ----------
if(typeof level21!=='undefined'){
 Object.assign(level21,{0:1,1:1,2:2,12:3,13:4})
 for(let id=64;id<=97;id++)if(level21[id])level21[id]=Math.min(40,level21[id]+3)
}

// ---------- 25. Marché : réservé au futur multijoueur ----------
const panel4_53=panel
panel=function(m){
 if(m!=='market')return panel4_53(m)
 panel4_53('gift');mode='market53'
 $('modal').innerHTML='<button aria-label="Fermer" onclick="closePanel()" class="close wood">×</button><h2>Marché</h2>'+
  '<p style="text-align:center">'+(uiUrl53.marche?'<img src="'+uiUrl53.marche+'" style="width:96px;height:96px" alt="">':'')+'</p>'+
  '<p style="text-align:center"><b>Le marché entre joueurs arrive bientôt !</b><br>Tu pourras y vendre et acheter des produits avec les autres fermiers.</p>'+
  '<p style="text-align:center"><small>En attendant, gagne des pièces avec le <b>tableau des commandes</b> des villageois.</small></p>'+
  '<p style="text-align:center">'+btn('📋 Tableau des commandes',"panel('board53')")+'</p>'
}
css53.textContent+=`#modal .row .action[onclick^="offer("]{display:none!important}`   // plus de vente solo depuis le silo

// ---------- 26. Bulle de faim peinte au-dessus des enclos ----------
if(typeof hungry20==='function')hungry20=function(x,y,k){
 if(tool)return
 const id=k===3?63:58+(k>3?k-1:k),bob=quiet172()?0:Math.sin(t*2.4+x)*2
 bubble26(x,y-12+bob,[id],0)
 c.save();c.beginPath();c.arc(x+18,y-50+bob,8,0,7);c.fillStyle='#e0533d';c.fill();c.strokeStyle='#fff';c.lineWidth=2;c.stroke()
 c.fillStyle='#fff';c.font='900 11px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('!',x+18,y-49.5+bob);c.restore()
}

// ---------- 27. Bulle du tutoriel dans le style peint ----------
css53.textContent+=`
#tuto41{background:url(tex53_parchemin.webp?v=54) center/260px!important;border-style:solid!important;border-width:20px!important;border-image:url(kit53_fenetre.webp?v=54) 64 fill / 20px stretch!important;border-radius:0!important;box-shadow:none!important;filter:drop-shadow(0 6px 10px #2a140666);color:#5e3415}
#tuto41 small{color:#8a5a2e;font-weight:900}#tuto41 .skip41{color:#8a5a2e}`

// ---------- 28. Tableau des commandes des villageois (à côté de la grange) ----------
// s.board53 = [{i: villageois, g: [[id,q],…], pay, xp, wait: horodatage de la prochaine affiche}] (6 affiches)
const boardImg53=img53('tableau53.webp')   // image Gemini à venir (dessin provisoire sinon)
function boardGoods53(){let ids=typeof availableGoods==='function'?availableGoods():[0,1,2];ids=ids.filter(id=>id<188&&price[id]>0&&!(id>=58&&id<=63));return ids.length?ids:[0]}
function newPoster53(){
 const ids=boardGoods53(),lv=levelNow(),n=Math.min(3,1+Math.floor(Math.random()*(lv<3?1.6:3))),g=[]
 for(let k=0;k<n;k++){const id=ids[Math.floor(Math.random()*ids.length)];if(g.some(x=>x[0]===id))continue;g.push([id,1+Math.floor(Math.random()*Math.min(5,1+lv/3))])}
 const value=g.reduce((a,[id,q])=>a+q*price[id],0)
 return {i:Math.floor(Math.random()*4),g,pay:Math.round(value*1.35+10),xp:Math.max(3,Math.round(value/5)),wait:0}
}
if(!Array.isArray(s.board53)){s.board53=Array.from({length:6},newPoster53)}
function servePoster53(k){
 const p=s.board53[k];if(!p||p.wait>Date.now())return
 if(p.g.some(([id,q])=>(s.stock[id]||0)<q))return note('Il te manque des produits')
 for(const [id,q] of p.g)s.stock[id]-=q
 s.money+=p.pay;s.pond=s.pond||{};s.pond.orders=s.pond.orders||[0,0,0,0];s.pond.orders[p.i]=(s.pond.orders[p.i]||0)+1
 if(typeof progress==='function')progress('order')
 s.board53[k]={...newPoster53(),wait:Date.now()+45000}
 change('Commande de '+people15[p.i][0]+' livrée · +'+p.pay+' pièces · +1 ❤',p.xp);panel('board53')
}
function skipPoster53(k){if(s.money<5)return note('Il faut 5 pièces');s.money-=5;s.board53[k]=newPoster53();change('');panel('board53')}
css53.textContent+=`
.board53{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
.post53{position:relative;background:url(tex53_parchemin.webp?v=54) center/200px;border:2px solid #b5864a;border-radius:6px;padding:10px 8px 8px;box-shadow:0 3px 0 #8a5a2e55;transform:rotate(var(--r,0deg))}
.post53:before{content:'';position:absolute;top:-7px;left:50%;width:12px;height:12px;margin-left:-6px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#ff8a70,#c0392b);box-shadow:0 2px 2px #0005}
.post53 .who{display:flex;align-items:center;gap:6px;font-weight:900}.post53 .who canvas{width:40px;height:40px;border-radius:50%;border:2px solid #b5864a;background:#fff3d6}
.post53 .goods{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.post53 .goods span{display:flex;align-items:center;gap:2px;font-weight:900;font-size:13px}.post53 .goods .icon,.post53 .goods img{width:30px;height:30px}
.post53 .ok{color:#2f8a1e}.post53 .no{color:#b3401c}.post53 .gain{font-size:13px;font-weight:900;color:#6b3a16}.post53 .action{width:100%;margin-top:4px}
.post53.wait{opacity:.6;text-align:center;padding:26px 8px}.post53 .skip{position:absolute;top:4px;right:6px;font-size:11px;color:#8a5a2e;background:none;border:none}`
const panel5_53=panel
panel=function(m){
 if(m!=='board53')return panel5_53(m)
 panel5_53('gift');mode='board53'
 const now=Date.now()
 $('modal').innerHTML='<button aria-label="Fermer" onclick="closePanel()" class="close wood">×</button><h2>Commandes</h2>'+
  '<p><small>Livre les commandes des villageois : pièces, XP et amitié ❤ à la clé.</small></p><div class="board53">'+
  s.board53.map((p,k)=>{
   const r=((k*37)%7-3)*.6+'deg'
   if(p.wait>now)return '<div class="post53 wait" style="--r:'+r+'">⏳ Nouvelle affiche dans '+fmt18(Math.ceil((p.wait-now)/1000))+'</div>'
   const ok=p.g.every(([id,q])=>(s.stock[id]||0)>=q)
   return '<div class="post53" style="--r:'+r+'"><button class="skip" onclick="skipPoster53('+k+')" title="Changer (5 pièces)">↻</button><div class="who">'+portrait15(p.i)+people15[p.i][0]+'</div>'+
    '<div class="goods">'+p.g.map(([id,q])=>'<span class="'+((s.stock[id]||0)>=q?'ok':'no')+'">'+product(id)+(s.stock[id]||0)+'/'+q+'</span>').join('')+'</div>'+
    '<div class="gain">+'+p.pay+' 🪙 · +'+p.xp+' XP · +1 ❤</div>'+btn(ok?'Livrer':'Il manque…','servePoster53('+k+')',!ok)+'</div>'
  }).join('')+'</div>'
 if(typeof portraits15==='function')portraits15()
}
setInterval(()=>{if(mode==='board53'&&s.board53.some(p=>p.wait&&p.wait<=Date.now()+1000))panel('board53')},1000)
// le tableau sur la carte : près de la grange
function boardPos53(){const o=items.find(a=>a[2]===0);if(!o)return null;const [x,y]=world(o);return [x+118,y+64]}
function drawBoard53(){
 const p=boardPos53();if(!p||tool||!inView9(p[0],p[1],120))return
 const [x,y]=p,ready=s.board53.some(q=>q.wait<=Date.now()&&q.g.every(([id,n])=>(s.stock[id]||0)>=n))
 shade(x,y,26,8,.5)
 if(ready53(boardImg53)){const w=74,h=w*boardImg53.naturalHeight/boardImg53.naturalWidth;c.drawImage(boardImg53,x-w/2,y-h*.93,w,h)}
 else{
  for(const m of [-1,1])line(x+m*20,y,x+m*20,y-52,5,'#6b3e1c')
  c.save();c.beginPath();c.roundRect(x-28,y-60,56,38,4);c.fillStyle='#a8642c';c.fill();c.strokeStyle='#5a2f12';c.lineWidth=2;c.stroke()
  for(const [dx,dy,r] of [[-17,-55,-.1],[1,-56,.08],[-8,-42,.05],[10,-43,-.06]]){c.save();c.translate(x+dx,y+dy);c.rotate(r);c.fillStyle='#fff3d0';c.fillRect(0,0,14,12);c.fillStyle='#c0392b';c.beginPath();c.arc(7,1,1.6,0,7);c.fill();c.restore()}
  c.beginPath();c.moveTo(x-32,y-60);c.lineTo(x,y-74);c.lineTo(x+32,y-60);c.closePath();c.fillStyle='#c0532c';c.fill();c.stroke();c.restore()
 }
 // V64 · plus de bulle produit : une petite pastille verte ✓ (avec le nombre de commandes prêtes) au coin du tableau, qui pulse doucement
 if(ready){
  const n=s.board53.filter(q=>q.wait<=Date.now()&&q.g.every(([id,k])=>(s.stock[id]||0)>=k)).length
  const top=ready53(boardImg53)?y-74*boardImg53.naturalHeight/boardImg53.naturalWidth*.93:y-74,bx=x+30,by=top+6,pu=quiet172()?0:(Math.sin(t*3)+1)/2
  c.save();c.globalAlpha=.25+.25*pu;c.fillStyle='#bff27a';c.beginPath();c.arc(bx,by,11+3*pu,0,7);c.fill();c.globalAlpha=1
  c.beginPath();c.arc(bx,by,9,0,7);c.fillStyle='#4caf3c';c.fill();c.lineWidth=2;c.strokeStyle='#fff8e6';c.stroke()
  c.strokeStyle='#fff';c.lineWidth=2.4;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(bx-4,by);c.lineTo(bx-1,by+3);c.lineTo(bx+4.5,by-3.5);c.stroke()
  if(n>1){c.beginPath();c.arc(bx+8,by-7,5.5,0,7);c.fillStyle='#d9534f';c.fill();c.fillStyle='#fff';c.font='bold 8px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(n,bx+8,by-6.6)}
  c.restore()
 }
 targets.push({board53:true,x,y:y+4,w:70,h:100})
}
const machines1_53=machines
machines=function(){machines1_53();drawBoard53()}
const tap1_53=tap
tap=function(u,v){
 if(!tool){const [x,y]=xy(u,v),h=targets.find(a=>a.board53&&Math.abs(a.x-x)<a.w/2&&y<a.y&&y>a.y-a.h);if(h)return panel('board53')}
 return tap1_53(u,v)
}

// ---------- 29. Coin pêche peint (V55) : étang + cascade, ponton, poissons, eau texturée, chemin du village ----------
const pe55={etang:img53('peche53_etang.webp'),ponton:img53('peche53_ponton.webp'),
 fish:['truite','carpe','perche','koi'].map(n=>img53('poisson53_'+n+'.webp')),jump:['truite','carpe','perche','koi'].map(n=>img53('poisson53_saut_'+n+'.webp')),
 eauClaire:img53('eau53_eau_claire.webp'),eauProfonde:img53('eau53_eau_profonde.webp'),riviere:img53('eau53_riviere.webp'),terre:img53('chemin53_terre.webp')}
for(const k of ['etang','ponton','eauClaire','eauProfonde','riviere','terre'])pe55[k].addEventListener('load',()=>{chunks.clear();previous='';sceneKeyReset()})
const pat55={}
function pattern55(k,sc){
 if(!ready53(pe55[k]))return null
 if(!pat55[k]){pat55[k]=document.createElement('canvas').getContext('2d').createPattern(pe55[k],'repeat');pat55[k].setTransform(new DOMMatrix().scale(sc))}
 return pat55[k]
}
// remplace des couleurs unies par des textures peintes pendant un dessin
function texturize55(fn,map,op){
 const ctx=c,f0=ctx[op]
 ctx[op]=function(...a){const key=(op==='fill'?this.fillStyle:this.strokeStyle);const p=typeof key==='string'&&map[key]?map[key]():null;if(p){if(op==='fill')this.fillStyle=p;else this.strokeStyle=p}return f0.apply(this,a)}
 try{return fn()}finally{delete ctx[op]}
}
// rivière : bandes d'eau texturées
{const river0_55=river;river=function(){if(!on53())return river0_55();return texturize55(river0_55,{'#57d6dd':()=>pattern55('eauClaire',.45),'#29b9dc':()=>pattern55('riviere',.5),'#25acd6':()=>pattern55('riviere',.5)},'stroke')}}
// mer du port
{const shore0_55=shore11;shore11=function(){if(!on53())return shore0_55();return texturize55(shore0_55,{'#65ded1':()=>pattern55('eauClaire',.5),'#31c3ca':()=>pattern55('riviere',.55),'#209dc0':()=>pattern55('eauProfonde',.6)},'fill')}}
// étang : image peinte calée sur la zone de pêche (ellipse 245 × 137 autour de lake9)
const pond55={k:.7,cx:490,cy:570,ponton:[150,84,150]}
const glade1_55=glade9
glade9=function(){
 if(!on53()||!ready53(pe55.etang))return glade1_55()
 if(X-W/2/z-pad/z>-1530)return
 c.save();c.translate(...lake9)
 // chemin du village vers le pont : bord d'herbe doux puis terre battue peinte
 const road=()=>{c.beginPath();c.moveTo(452,238);c.bezierCurveTo(300,205,345,316,110,320);c.quadraticCurveTo(-40,328,-74,493)}
 c.lineCap='round';c.lineJoin='round'
 road();c.globalAlpha=.35;c.lineWidth=66;c.strokeStyle='#5f8a2e';c.stroke();c.globalAlpha=1
 road();c.lineWidth=56;c.strokeStyle='#b98a4f';c.stroke()
 road();c.lineWidth=50;c.strokeStyle=pattern55('terre',.32)||'#e4b66b';c.stroke()
 for(let j=0;j<46;j++){let a=j*2.4,u=(280+rand(j,11)*53)*Math.cos(a),v=(148+rand(j,5)*48)*Math.sin(a);if(v>60&&u>45)continue;flowers(u,v,j)}
 const {k,cx,cy}=pond55,im=pe55.etang
 c.drawImage(im,-cx*k,-cy*k,im.naturalWidth*k,im.naturalHeight*k)
 if(ready53(pe55.ponton)){const [px,py,pw]=pond55.ponton,p=pe55.ponton,ph=pw*p.naturalHeight/p.naturalWidth;shade(px,py+ph*.28,pw*.4,12,.35);c.drawImage(p,px-pw/2,py-ph*.55,pw,ph)}
 c.restore()
 // village (inchangé)
 inGlade53=true
 try{
  c.save();c.translate(...town9)
  if(place57()){drawPlace57();c.restore();return}
  for(let r of [308,295,280])oval(0,0,r,r*.5,r===308?'#8eb74d':r===295?'#ce9654':'#f5cb84')
  for(let i=0;i<200;i++){let a=rand(i,55)*6.28,r=rand(i,44)*270;oval(Math.cos(a)*r,Math.sin(a)*r*.5,5,2,i%2?'#ffd998':'#eab66e')}
  square15()
  shade(-55,-98,112,37,.55);sprite(0,-55,-70,195)
  for(let i of [-1,1])for(let j of [-1,1])flowers(i*265-20,j*85,9)   // V56 : anciens pommiers retirés
  shade(8,38,76,23);sprite(22,8,56,128)
  c.restore()
 }finally{inGlade53=false}
}
// poissons peints (nage vue de dessus, saut de profil pendant la prise)
const fin0_55=fin10
fin10=function(i,phase){
 const jumping=leap10&&Math.abs(phase-t*18)<1e-6
 const im=(jumping?pe55.jump:pe55.fish)[i]
 if(!on53()||!ready53(im))return fin0_55(i,phase)
 const w=jumping?34:44,h=w*im.naturalHeight/im.naturalWidth
 c.save();c.scale(-1,1);if(!jumping)c.rotate(.07*Math.sin(phase));c.drawImage(im,-w/2,-h/2,w,h);c.restore()
}
// animation de la cascade peinte + ligne depuis le ponton
const west0_55=west9
west9=function(){
 if(!on53()||!ready53(pe55.etang)||tool||!inView9(...lake9,350))return west0_55()
 c.save();c.translate(...lake9)
 c.globalAlpha=.55
 for(let i=0;i<14;i++){const p=(t*1.3+rand(i,9))%1,x=-62+i*4.6+3*Math.sin(i);line(x,-176+92*p,x,-168+92*p,2.2,'#ffffff')}
 c.globalAlpha=.5
 for(let i=0;i<7;i++)puff(-58+i*13,-108+3*Math.sin(t*5+i),8,6,'#ffffff','#d8f6ff')
 c.globalAlpha=1
 school10()
 let now=Date.now(),a=hook9
 if(a&&now>a.hit+3000){hook9=null;a=null;note('Le poisson a filé !')}
 let ready=a&&now>=a.hit
 if(a){
  let v=a.y+(ready?Math.sin(t*22)*5:Math.sin(t*3)*2)
  line(pond55.ponton[0]-40,pond55.ponton[1]-60,a.x,v,1,'#ffffffaa')
  for(let i=0;i<2;i++){let r=(t*(ready?30:14)+i*16)%32;knot9(a.x,v,r,r*.5,'#affaffbb')}
  oval(a.x,v-2,5,6,'white');oval(a.x,v-6,5,4,'#e64229')
 }
 if(a)label(0,182,ready?'Ça mord ! Touche l’eau':'Attends la touche…',ready?'#dafe74':'#fff3c9')
 c.restore()
 if(inView9(...town9,400)){c.save();c.translate(...town9);animateTown15();c.restore()}
}

// ---------- 30. Rivière animée (V56) : le courant défile, reflets qui glissent ; le pont et le moulin restent par-dessus ----------
let riverPat56=null
const riverX56=y=>-1410+Math.sin(y*.007)*77
{const amb0_56=ambient;ambient=function(){
 if(on53()&&!tool&&!viewing17&&ready53(pe55.riviere)&&X-W/2/z<-1260&&X+W/2/z>-1600){
  if(!riverPat56)riverPat56=c.createPattern(pe55.riviere,'repeat')
  const top=Y-H/2/z-40,bot=Y+H/2/z+40
  c.save()
  // zone d'eau : bande centrale de la rivière, sans le tablier du pont
  c.beginPath();for(let y=top;y<=bot;y+=14)c.lineTo(riverX56(y)-52,y);for(let y=bot;y>=top;y-=14)c.lineTo(riverX56(y)+52,y);c.closePath()
  c.clip()
  riverPat56.setTransform(new DOMMatrix().translate(0,(t*26)%192).scale(.5))
  c.globalAlpha=.55;c.fillStyle=riverPat56
  // on saute le tablier du pont (y de -98 à 50)
  if(top<-160)c.fillRect(-1600,top,400,Math.min(bot,-160)-top)
  if(bot>30)c.fillRect(-1600,Math.max(top,30),400,bot-Math.max(top,30))
  // petites vaguelettes claires qui descendent avec le courant
  c.globalAlpha=.6
  for(let i=0;i<46;i++){const y=top+((i*97+t*34*(1+rand(i,3)*.5))%(bot-top));if(y>-166&&y<38)continue
   const x=riverX56(y)+(rand(i,7)-.5)*84,l=8+rand(i,2)*10
   c.strokeStyle='#effcff';c.lineWidth=1.8;c.lineCap='round';c.beginPath();c.moveTo(x-l/2,y);c.quadraticCurveTo(x,y-3,x+l/2,y);c.stroke()}
  c.restore()
 }
 return amb0_56()
}}

// ---------- 31. Place du village et pont peints (V58) ----------
const place57Img=img53('village53_place.webp'),pont57Img=img53('pont53.webp')
for(const im of [place57Img,pont57Img])im.addEventListener('load',()=>{chunks.clear();previous='';sceneKeyReset();setShops57()})
function place57(){return on53()&&ready53(place57Img)}
// repères de l'image (en px de village53_place.webp) : centre de la place (500,381), échelle .645
const place57K=.645,place57C=[500,381],place57O=[0,10]
const placeXY57=(px,py)=>[(px-place57C[0])*place57K+place57O[0],(py-place57C[1])*place57K+place57O[1]]
function drawPlace57(){
 const im=place57Img,w=im.naturalWidth*place57K,h=im.naturalHeight*place57K,[x0,y0]=placeXY57(0,0)
 c.drawImage(im,x0,y0,w,h)
}
// boutiques : les zones de clic et les noms suivent l'image (base de la façade, largeur)
const shopPos57=[[742,426,150],[797,745,150],[290,640,140],[247,447,150]]   // Lou (bistrot), Malo (épicerie), Rose (fleuriste), Nina (boulangerie)
function setShops57(){
 if(!place57())return
 shopPos57.forEach(([px,py,w],i)=>{const [x,y]=placeXY57(px,py),p=people15[i][7];p[0]=Math.round(x);p[1]=Math.round(y);p[3]=w})
}
setShops57()
// pas de sprites des anciennes boutiques sur la place peinte
{const sp0_57=sprite;sprite=function(k,x,y,w,...r){if(inGlade53&&place57()&&(k===13||k===14||k===15||k===2||k===0))return w;return sp0_57(k,x,y,w,...r)}}
// pont : image peinte à la place des planches
{const land0_57=landscape;landscape=function(){
 if(!on53()||!ready53(pont57Img))return land0_57()
 if(X-W/2/z<-1170&&Math.abs(Y)<H/2/z+260){
  const im=pont57Img,w=430,h=w*im.naturalHeight/im.naturalWidth
  c.drawImage(im,-1612,-150,w,h)
 }
 if(Y-H/2/z<-750)for(let i=-7;i<=7;i++){let x=i*245,y=-910+Math.cos(i*3)*58;shade(x,y,210,48);sprite(26,x,y,340+rand(i,8)*125)}
}}

// ---------- 32. Panneau de l'étang : poissons disponibles et chances (V58) ----------
const sign58=[-262,150]   // repère local de l'étang (lake9)
{const g0_58=glade9;glade9=function(){
 g0_58()
 if(!on53()||!ready53(port53.panneau)||X-W/2/z-pad/z>-1530)return
 const im=port53.panneau,w=80,h=w*im.naturalHeight/im.naturalWidth,[x,y]=[lake9[0]+sign58[0],lake9[1]+sign58[1]]
 shade(x,y,20,6);c.drawImage(im,x-w/2,y-h*.97,w,h)
}}
{const wt0_58=westTap9;westTap9=function(x,y){
 const u=x-lake9[0]-sign58[0],v=y-lake9[1]-sign58[1]
 if(Math.abs(u)<36&&v<6&&v>-80){fishPanel58();return true}
 return wt0_58(x,y)
}}
function fishPanel58(){
 panel0_53('gift');mode='fish58'
 const p=s.pond,rows=[[0,'Au centre de l’étang','28 %'],[1,'Sur la gauche','36 %'],[2,'Sur la droite','36 %'],[3,'Dans le cercle doré','Rare']]
 const files=['truite','carpe','perche','koi']
 $('modal').innerHTML='<button aria-label="Fermer" onclick="closePanel()" class="close wood">×</button><h2>Étang du pré</h2>'
  +'<p>Touche l’eau pour lancer ta ligne. L’endroit où tu lances choisit le poisson.</p>'
  +rows.map(([i,where,pct])=>{const locked=i===3&&!haven10()
   return '<div class="row'+(locked?' locked18':'')+'"><div class="line"><img class="pic53" src="poisson53_'+files[i]+'.webp?v=60" alt=""><div>'+species10[i][0]+'<small>'+where+(locked?' · apparaît après avoir pêché les 3 autres':'')+' · '+(p.totals[i]||0)+' pêché'+((p.totals[i]||0)>1?'s':'')+(p.sizes[i]?' · record '+p.sizes[i]+' cm':'')+'</small></div></div><b class="pct58">'+pct+'</b></div>'}).join('')
  +'<p><small>Chances si tu lances au hasard sur tout l’étang.</small></p>'
}
css53.textContent+=`.pct58{font-size:18px;color:#6a3a14;min-width:56px;text-align:right}`
