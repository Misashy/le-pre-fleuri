// V53 · Charte peinte (images générées avec Gemini, voir charte/) : icônes de produits, champs, arbres fruitiers.
// Réglage commun avec les animaux : s.paint53===false = ancien style. Chargé après vache53.js.
const on53=()=>s.paint53!==false
function img53(src){const im=new Image();im.src=src+'?v=54';return im}
const ready53=im=>im.complete&&im.naturalWidth>0

// ---------- 1. Icônes de produits (icones53.webp : 16 colonnes, cases de 80 px, id = ligne*16+colonne) ----------
const iconAtlas53=img53('icones53.webp'),iconUrl53=[]
iconAtlas53.onload=()=>{
 const cv=document.createElement('canvas');cv.width=cv.height=80;const g=cv.getContext('2d')
 for(let id=0;id<188;id++){g.clearRect(0,0,80,80);g.drawImage(iconAtlas53,(id%16)*80,Math.floor(id/16)*80,80,80,0,0,80,80);iconUrl53[id]=cv.toDataURL('image/png')}
 if(typeof revision!=='undefined')revision++
}
const product0_53=product
product=function(i){return on53()&&iconUrl53[i]?'<img class="icon" src="'+iconUrl53[i]+'" alt="">':product0_53(i)}
const glyph0_53=glyph18
glyph18=function(id,x,y){
 if(on53()&&id>=0&&id<188&&ready53(iconAtlas53))return c.drawImage(iconAtlas53,(id%16)*80,Math.floor(id/16)*80,80,80,x-14,y-22,28,28)
 return glyph0_53(id,x,y)
}

// ---------- 2. Champs : terre texturée, bordure en bois, plants peints ----------
const soil53={laboure:img53('sol53_laboure.webp'),seme:img53('sol53_seme.webp'),bois:img53('sol53_bois.webp')}
const plantAtlas53=img53('plantes53.webp'),crops53=[0,1,2,12,13,...Array.from({length:34},(_,k)=>64+k)]
// cases de 112 px, 13 colonnes ; plant n = 2*rang de la culture (+1 si mûr), pied posé à 3 px du bas de la case
function plant53(id,mature,u,v,w,lean){
 const k=crops53.indexOf(id);if(k<0)return false
 const n=2*k+(mature?1:0),sx=(n%13)*112,sy=Math.floor(n/13)*112
 if(!lean){c.drawImage(plantAtlas53,sx,sy,112,112,u-w/2,v-w*109/112,w,w);return true}
 c.save();c.translate(u,v);c.rotate(lean)
 c.drawImage(plantAtlas53,sx,sy,112,112,-w/2,-w*109/112,w,w);c.restore();return true
}
function face53(g,img,ax,ay,bx,by,h,shade){   // face verticale de la planche, de A à B, hauteur h
 g.save();g.beginPath();g.moveTo(ax,ay);g.lineTo(bx,by);g.lineTo(bx,by+h);g.lineTo(ax,ay+h);g.closePath();g.clip()
 g.transform((bx-ax)/256,(by-ay)/256,0,h/64,ax,ay);g.drawImage(img,0,0,256,64,0,0,256,64);g.restore()
 if(shade){g.save();g.globalAlpha=shade;g.beginPath();g.moveTo(ax,ay);g.lineTo(bx,by);g.lineTo(bx,by+h);g.lineTo(ax,ay+h);g.closePath();g.fillStyle='#2a1406';g.fill();g.restore()}
}
// La planche (terre + bordure) est dessinée une fois par état et par niveau de zoom, puis recopiée (beaucoup plus rapide).
const soilCache53={}
function soilCanvas53(wet,S){
 const key=(wet?1:0)+'_'+S;if(soilCache53[key])return soilCache53[key]
 const cv=document.createElement('canvas');cv.width=Math.ceil(112*S);cv.height=Math.ceil(68*S)
 const g=cv.getContext('2d');g.scale(S,S);g.translate(56,30)
 const h=7,q=.97
 face53(g,soil53.bois,-54*q,0,0,28*q,h,.08);face53(g,soil53.bois,0,28*q,54*q,0,h,.3)
 g.save();g.beginPath();g.moveTo(-54*q,0);g.lineTo(0,-28*q);g.lineTo(54*q,0);g.lineTo(0,28*q);g.closePath();g.clip()
 g.transform(-54*q/256,28*q/256,54*q/256,28*q/256,0,0);g.drawImage(wet?soil53.seme:soil53.laboure,-128,-128,256,256);g.restore()
 g.beginPath();g.moveTo(-54*q,0);g.lineTo(0,-28*q);g.lineTo(54*q,0);g.lineTo(0,28*q);g.closePath();g.lineWidth=1.4;g.strokeStyle='#5a301588';g.stroke()
 return soilCache53[key]=cv
}
const field0_53=field
field=function(o,x,y){
 if(!on53()||!ready53(soil53.laboure)||!ready53(soil53.seme)||!ready53(soil53.bois)||!ready53(plantAtlas53))return field0_53(o,x,y)
 let p=s.plots[o[3]],r=p?left(p.end):0,wet=!!p
 const a=Math.abs(c.getTransform().a)||1,S=Math.min(8,Math.pow(2,Math.ceil(Math.log2(Math.max(1,a))))),cv=soilCanvas53(wet,S)
 c.drawImage(cv,x-56,y-30,cv.width/S,cv.height/S)
 if(!p){line(x-6,y,x+6,y,3,'#ffdfa5');line(x,y-6,x,y+6,3,'#ffdfa5');return}
 let stage=clamp(1-r/secs[p.t],0,1),ready=!r,pts=[]
 for(let i of [-.36,-.12,.12,.36])for(let j of [-.27,0,.27])pts.push(iso(i,j))
 pts.sort((m,n)=>m[1]-n[1])
 const mature=stage>=.5,size=ready?1:mature?.72+.24*(stage-.5)/.5:.5+.4*stage/.5,calm=quiet172()
 for(let [a2,d] of pts){
  let u=x+a2,v=y+d,seedOf=rand(Math.round(u),Math.round(v))
  if(!plant53(p.t,mature,u,v+1,30*size*(.92+.16*seedOf),0))return field0_53(o,x,y)
 }
 if(r){if(typeof fieldKey53!=='function')label(x,y-34,r+' s')}   // minuteur dessiné à chaque image par jeu53 (fieldTimers53)
 else if(!s.light){let k=(t*1.6+o[3])%3;if(k<1){c.save();c.globalAlpha=Math.sin(k*Math.PI);c.fillStyle='#fff7c2';c.font='14px sans-serif';c.fillText('✨',x+18,y-26);c.restore()}}
}

// ---------- 3. Arbres fruitiers (arbres53.webp : 8 colonnes, cases de 200 px ; arbre n : sans fruits 2n, chargé 2n+1) ----------
const treeAtlas53=img53('arbres53.webp')
const trees53=['Pommier','Cerisier','Citronnier','Framboisier','Mûrier','Myrtillier','Cacaoyer','Caféier','Olivier','Oranger','Pêcher','Bananier','Prunier','Manguier','Cocotier','Goyavier']
const plant0_53=plant11
plant11=function(o,x,y){
 if(!on53()||!ready53(treeAtlas53))return plant0_53(o,x,y)
 const k=orchard11.indexOf(o[2]),tr=k<0&&typeof tree22==='function'?tree22(o[2]):null
 const name=k>=0?trees53[k]:tr?.[0],n=trees53.indexOf(name)
 if(n<0)return plant0_53(o,x,y)
 const stage=stage11(o),bush=k===3||tr?.[6]==='bush',w=bush?78:104,cell=2*n+(stage===2?1:0)
 shade(x,y,bush?38:46,bush?14:16,.6)
 c.save();c.translate(x,y+6)
 c.drawImage(treeAtlas53,(cell%8)*200,Math.floor(cell/8)*200,200,200,-w/2,-w*195/200,w,w)
 c.restore()
 if(stage===3)label(x,y-w*.9,'Tailler')
}

// ---------- 4. Ateliers (ateliers53.webp : 5 colonnes, cases de 360 px, ordre de shops ; losange au sol centré en (180,262), large de 340 px) ----------
const shopAtlas53=img53('ateliers53.webp')
const siteArt0_53=siteArt
siteArt=function(k,x,y,flip){
 if(!on53()||!isShop(k)||!ready53(shopAtlas53))return siteArt0_53(k,x,y,flip)
 const i=shopIndex(k);if(i<0||i>19)return siteArt0_53(k,x,y,flip)
 const r=204/340,sx=(i%5)*360,sy=Math.floor(i/5)*360
 c.save();c.translate(x,y);if(flip)c.scale(-1,1)
 c.drawImage(shopAtlas53,sx,sy,360,360,-180*r,-262*r,360*r,360*r);c.restore()
}

// ---------- 5. Décorations (deco53.webp : 7 colonnes, cases de 170 px, pied à 4 px du bas) ----------
const decoAtlas53=img53('deco53.webp'),decoKeys53=[21,22,23,24,25,26,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,30]
const decoSize53={21:86,22:92,23:80,24:88,25:84,26:72,30:80,62:88,63:66,64:108,65:72,66:84,67:92,68:66,69:84,70:66,71:66,72:88,73:84,74:82,75:88,76:72,77:74,78:78,79:84,80:100}
const thing0_53=thing
thing=function(o,x,y,decor=false){
 const k=o[2],n=decoKeys53.indexOf(k)
 if(decor||n<0||!on53()||!ready53(decoAtlas53))return thing0_53(o,x,y,decor)
 const w=decoSize53[k]||80
 shade(x,y+10,w*.36,w*.12,.5)
 c.save();c.translate(x,y+14);if(o[4])c.scale(-1,1)
 c.drawImage(decoAtlas53,(n%7)*170,Math.floor(n/7)*170,170,170,-w/2,-w*166/170,w,w);c.restore()
 targets.push({obj:o,x,y:y+4,w:Math.max(57,w*.8),h:Math.max(70,w*.9)})
}

// ---------- 6. Compagnons, chien et chat (compagnons53.webp : 7 colonnes, cases de 150 px ; compagnon n : debout 2n, marche 2n+1 ; chien 12, chat 13) ----------
const petAtlas53=img53('compagnons53.webp'),petSize53=[62,34,30,60,54,62,46,40,40,60,48,42,42,36]
function pet53(n,x,y,walking,left){
 const w=petSize53[n],cell=2*n+(walking?1:0)
 shade(x,y,w*.28,w*.09,.55)
 c.save();c.translate(x,y);if(!left)c.scale(-1,1)
 c.drawImage(petAtlas53,(cell%7)*150,Math.floor(cell/7)*150,150,150,-w/2,-w*146/150,w,w);c.restore()
}
const pet0_53=pet22
pet22=function(n,x,y,walk,dir){
 if(!on53()||!ready53(petAtlas53)||n>11)return pet0_53(n,x,y,walk,dir)
 pet53(n,x,y,!!walk&&Math.sin(walk*9)>0,dir<0)
}
const life0_53=life11
life11=function(){
 if(!on53()||!ready53(petAtlas53)||!s.pals)return life0_53()
 const pals=s.pals;s.pals=[0,0]
 try{life0_53()}finally{s.pals=pals}
 for(let i=0;i<2;i++)if(s.pals[i]){   // mêmes trajets que grove.js
  let both=s.pals[0]&&s.pals[1],a=both?t*.84-.31-i*.42:t*(i?.37:.5)+2*i,p=Math.sin(a),[x,y]=iso(-2+(i?.26:-.21),2.9+1.86*p)
  if(both&&!i){let [u,v]=iso(-2,2.9+1.86*Math.sin(t*.84));shade(u,v,8,3);puff(u,v-5-8*Math.abs(Math.sin(t*5)),5,5,'#ffec70','#df4720')}
  if(!inView9(x,y,65))continue
  pet53(12+i,x,y,Math.sin(23*p)>0,Math.cos(a)>0)
 }
}

// ---------- 7. Fermier et villageois (personnages53.webp : 5 colonnes, cases de 180 px ; 4 images par personne : debout, marche 1, marche 2, portrait) ----------
const pplAtlas53=img53('personnages53.webp')
function person53(p,frame,h){
 const cell=4*p+frame
 c.drawImage(pplAtlas53,(cell%5)*180,Math.floor(cell/5)*180,180,180,-h/2,-h*176/180,h,h)
}
const walk0_53=walk7
walk7=function(x,y,p,facing){
 if(!on53()||!ready53(pplAtlas53))return walk0_53(x,y,p,facing)
 let pace=Math.cos(t*.19),cycle=1.32*61*p*.52,moving=Math.abs(pace)>.12
 shade(x,y,16,5)
 c.save();c.translate(x,y);if(!(facing!=null?facing<0:pace>0))c.scale(-1,1)   // l'image regarde à gauche
 person53(4,moving?(Math.sin(cycle)>0?1:2):0,60);c.restore()
}
const person0_53=person15
person15=function(i,pace,waving=false,portrait=false){
 if(!on53()||!ready53(pplAtlas53)||i>3)return person0_53(i,pace,waving,portrait)
 if(portrait)return c.drawImage(pplAtlas53,((4*i+3)%5)*180,Math.floor((4*i+3)/5)*180,180,180,-21,-51,43,43)
 c.save();c.scale(-1,1)   // le repère est déjà retourné selon la marche ; l'image regarde à gauche
 person53(i,Math.abs(pace)<.15?0:pace>0?1:2,54);c.restore()
}

// ---------- 8. Mode test : budget illimité (s.dev53, réglage « Budget illimité ») ----------
// Pièces et diamants illimités, silo et grange au maximum, 100 de chaque récolte. En désactivant : pièces, diamants et places reviennent.
const harvest53=()=>[...new Set([0,1,2,12,13,...Array.from({length:34},(_,k)=>64+k),3,6,7,8,19,20,28,29,14,25,26,27,...Array.from({length:13},(_,k)=>98+k),171,172,173,174,175,176])]
setInterval(()=>{if(!s.dev53)return;let ch=false
 if(s.money<999999){s.money=999999;ch=true}if((s.gems53||0)<99999){s.gems53=99999;ch=true}
 if(ch&&typeof render==='function')try{render()}catch(e){}},700)
function dev53(on){
 if(on&&!s.dev53){
  s.dev53bak={money:s.money,gems:s.gems53||0,caps:[...s.caps]};s.dev53=true
  s.money=999999;s.gems53=99999;s.caps=s.caps.map(()=>99999)
  for(const id of harvest53())s.stock[id]=Math.max(s.stock[id]||0,100)
  note('Mode test · tout est débloqué')
 }else if(!on&&s.dev53){
  const b=s.dev53bak||{};s.dev53=false
  s.money=b.money??s.money53??s.money;s.gems53=b.gems??s.gems53;if(b.caps)s.caps=b.caps;delete s.dev53bak;delete s.money53
 }
 save();if(typeof render==='function')try{render()}catch(e){}
}
if(s.dev53&&!s.dev53bak){s.dev53=false;const m=s.money53;dev53(true);if(m!=null)s.dev53bak.money=m}   // ancien mode test : on applique les nouveautés
const qualityMenu1_53=qualityMenu13
qualityMenu13=function(){return qualityMenu1_53()+'<h3>Budget illimité (test)</h3><small>Pièces et diamants illimités, silo et grange au maximum, 100 de chaque récolte. En désactivant, tes pièces, diamants et places d\u2019avant reviennent (les récoltes restent).</small>'+switches13(['Non','Oui'],s.dev53?1:0,i=>"dev53("+!!i+");panel(mode)")}
