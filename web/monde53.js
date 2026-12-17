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
