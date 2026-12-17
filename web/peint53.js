// V53 · Charte peinte (images générées avec Gemini, voir charte/) : icônes de produits, champs, arbres fruitiers.
// Réglage commun avec les animaux : s.paint53===false = ancien style. Chargé après vache53.js.
const on53=()=>s.paint53!==false
function img53(src){const im=new Image();im.src=src+'?v=53';return im}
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
 c.save();c.translate(u,v);if(lean)c.rotate(lean)
 c.drawImage(plantAtlas53,sx,sy,112,112,-w/2,-w*109/112,w,w);c.restore();return true
}
function face53(img,ax,ay,bx,by,h,shade){   // face verticale de la planche, de A à B, hauteur h
 c.save();c.beginPath();c.moveTo(ax,ay);c.lineTo(bx,by);c.lineTo(bx,by+h);c.lineTo(ax,ay+h);c.closePath();c.clip()
 c.transform((bx-ax)/256,(by-ay)/256,0,h/64,ax,ay);c.drawImage(img,0,0,256,64,0,0,256,64);c.restore()
 if(shade){c.save();c.globalAlpha=shade;c.beginPath();c.moveTo(ax,ay);c.lineTo(bx,by);c.lineTo(bx,by+h);c.lineTo(ax,ay+h);c.closePath();c.fillStyle='#2a1406';c.fill();c.restore()}
}
const field0_53=field
field=function(o,x,y){
 if(!on53()||!ready53(soil53.laboure)||!ready53(soil53.seme)||!ready53(soil53.bois)||!ready53(plantAtlas53))return field0_53(o,x,y)
 let p=s.plots[o[3]],r=p?left(p.end):0,wet=!!p,h=7,q=.97
 // côtés avant de la planche surélevée (bois), le droit plus sombre
 face53(soil53.bois,x-54*q,y,x,y+28*q,h,.08);face53(soil53.bois,x,y+28*q,x+54*q,y,h,.3)
 // dessus : texture vue de haut, sillons dans l'axe des rangs de plants
 c.save();c.beginPath();c.moveTo(x-54*q,y);c.lineTo(x,y-28*q);c.lineTo(x+54*q,y);c.lineTo(x,y+28*q);c.closePath();c.clip()
 c.translate(x,y);c.transform(-54*q/256,28*q/256,54*q/256,28*q/256,0,0);c.drawImage(wet?soil53.seme:soil53.laboure,-128,-128,256,256);c.restore()
 c.beginPath();c.moveTo(x-54*q,y);c.lineTo(x,y-28*q);c.lineTo(x+54*q,y);c.lineTo(x,y+28*q);c.closePath();c.lineWidth=1.4;c.strokeStyle='#5a301588';c.stroke()
 if(!p){line(x-6,y,x+6,y,3,'#ffdfa5');line(x,y-6,x,y+6,3,'#ffdfa5');return}
 let stage=clamp(1-r/secs[p.t],0,1),ready=!r,pts=[]
 for(let i of [-.36,-.12,.12,.36])for(let j of [-.27,0,.27])pts.push(iso(i,j))
 pts.sort((m,n)=>m[1]-n[1])
 const mature=stage>=.5,size=ready?1:mature?.72+.24*(stage-.5)/.5:.5+.4*stage/.5
 for(let [a,d] of pts){
  let u=x+a,v=y+d,seedOf=rand(Math.round(u),Math.round(v))
  if(!plant53(p.t,mature,u,v+1,30*size*(.92+.16*seedOf),quiet172()?0:.04*Math.sin(t*1.3+u*.05)))return field0_53(o,x,y)
 }
 if(r)label(x,y-34,r+' s')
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
 if(stage===3)c.filter='sepia(.7) saturate(.6) brightness(.92)'   // arbre à tailler
 c.drawImage(treeAtlas53,(cell%8)*200,Math.floor(cell/8)*200,200,200,-w/2,-w*195/200,w,w)
 c.restore()
 if(stage===3)label(x,y-w*.9,'Tailler')
}
