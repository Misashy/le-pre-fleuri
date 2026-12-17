// V52 · Décor vraiment implanté dans le pré (fini l'effet « objet posé au premier plan »).
//  1. Le sol réagit aux objets : sous et autour de chaque bâtiment, enclos, atelier ou décoration,
//     les fleurs sauvages disparaissent (le pré est redessiné quand on pose, déplace ou range un objet).
//  2. Chaque objet a une ombre de contact douce et une terre battue irrégulière à son pied ;
//     les arbres et rochers ont des feuilles, aiguilles ou cailloux tombés et des touffes à la base.
//  3. Un sentier usé relie les bâtiments et ateliers au chemin le plus proche quand la voie est libre.
//  4. Les enclos ont des bords fondus dans l'herbe, des touffes sur leur limite et de l'herbe piétinée.
//  5. Le contour cartoon (V32/V33/V34) est adouci : plus fin, brun-vert et translucide.
// Tout est peint dans la scène mise en cache : rien n'est animé (mode léger préservé).
let ground52=false,sig52=''
const pebbles52=['#b39a74','#d8c6a0','#9c8462']
// Case (i,j) couverte par un objet (marge m en cases). Les parcelles ne comptent pas.
function covers52(i,j,m,skip){
 for(let o of items){
  if(o===skip||o[2]===8||o===picked)continue
  let d=placeOffset(o),r=size(o)+m
  if(Math.abs(i-o[0]-d)<=r+.01&&Math.abs(j-o[1]-d)<=r+.01)return o
 }
 return null
}
// ---------- 1. Fleurs sauvages dégagées ----------
const ground0_52=ground
ground=function(x0,y0,step){ground52=true;try{return ground0_52(x0,y0,step)}finally{ground52=false}}
const flowers0_52=flowers
flowers=function(x,y,q){
 if(ground52){let [i,j]=tile(x,y);if(inside(i,j)&&covers52(i,j,.5))return}
 return flowers0_52(x,y,q)
}
function layout52(){return items.filter(o=>o[2]!==8).map(o=>o[0]+','+o[1]+','+o[2]).join(';')+'|'+b.join(',')}
sig52=layout52()
setInterval(()=>{
 let n=layout52();if(n===sig52)return
 sig52=n;chunks.clear();previous='';revision++
},400)
// ---------- 2. Ombres de contact et terre battue ----------
function blob52(cx,cy,rx,ry,col,fade){
 let g=c.createRadialGradient(cx,cy,0,cx,cy,1)
 c.save();c.translate(cx,cy);c.scale(rx,ry)
 g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,col);g.addColorStop(fade??.55,col);g.addColorStop(1,col.replace(/[\d.]+\)$/,'0)'))
 c.fillStyle=g;c.beginPath();c.arc(0,0,1,0,Math.PI*2);c.fill();c.restore()
}
function earth52(cx,cy,rx,ry,seed){
 // terre battue irrégulière : plusieurs taches qui se fondent
 blob52(cx,cy,rx,ry,'rgba(48,84,22,.26)',.25)
 for(let n=0;n<5;n++){
  let a=rand(seed,n)*Math.PI*2,r=.25+rand(n,seed)*.35
  blob52(cx+Math.cos(a)*rx*r*.7,cy+ry*.15+Math.sin(a)*ry*r*.6,rx*(.45+rand(seed+n,3)*.2),ry*(.4+rand(seed,n+4)*.2),'rgba(205,168,106,.5)',.35)
 }
 for(let n=0;n<10;n++){
  let a=rand(seed+n,7)*Math.PI*2,r=.2+rand(n,seed+2)*.6
  oval(cx+Math.cos(a)*rx*r*.8,cy+ry*.15+Math.sin(a)*ry*r*.7,1.6+rand(n,9)*1.6,1+rand(n,8),pebbles52[n%3]+'cc')
 }
}
function litter52(x,y,k,seed){
 // pied des arbres et rochers : ombre, feuilles ou aiguilles tombées, touffes
 blob52(x,y,k===5||k===6?42:46,k===5||k===6?17:19,'rgba(46,82,20,.24)',.3)
 let leaf=k===4?['#d98c2a','#e6b43c','#9bc23f']:['#8a6a3c','#a88752']
 for(let n=0;n<9;n++){
  let a=rand(seed,n+20)*Math.PI*2,r=14+rand(n,seed)*22
  let u=x+Math.cos(a)*r,v=y+3+Math.sin(a)*r*.42
  if(k===5||k===6)oval(u,v,1.8+rand(n,4)*1.8,1.2+rand(n,5),pebbles52[n%3])
  else{c.save();c.translate(u,v);c.rotate(a);oval(0,0,2.6,1.2,leaf[n%leaf.length]+'cc');c.restore()}
 }
 for(let n=0;n<6;n++){let a=-.4+n*.75+rand(seed,n)*.4;tuft48(x+Math.cos(a)*(20+rand(n,seed)*8),y+6+Math.sin(a)*8,6+rand(seed,n+30)*3,seed*7+n)}
}
// ---------- 3. Sentiers usés jusqu'au chemin ----------
function trail52(o){
 let d=placeOffset(o),ci=o[0]+d,cj=o[1]+d,r=size(o)+.5
 // chemins principaux : ligne j=-1 et colonne i=-2
 let options=[]
 if(Math.abs(ci+2)>r+.4)options.push({axis:'i',from:ci+(ci>-2?-r:r),to:-2+(ci>-2?.45:-.45),fixed:cj})
 if(Math.abs(cj+1)>r+.4)options.push({axis:'j',from:cj+(cj>-1?-r:r),to:-1+(cj>-1?.45:-.45),fixed:ci})
 options.sort((a,b)=>Math.abs(a.from-a.to)-Math.abs(b.from-b.to))
 for(let p of options){
  let gap=Math.abs(p.from-p.to);if(gap>4.2)continue
  let ok=true,dir=Math.sign(p.to-p.from)
  for(let f=p.from+dir*.5;dir>0?f<p.to:f>p.to;f+=dir*.5){
   let i=p.axis==='i'?Math.round(f):Math.round(p.fixed),j=p.axis==='j'?Math.round(f):Math.round(p.fixed)
   if(covers52(i,j,0,o)||items.some(q=>q[2]===8&&q[0]===i&&q[1]===j)||s.tiles[i+','+j]){ok=false;break}
  }
  if(!ok)continue
  let pt=f=>iso(p.axis==='i'?f:p.fixed,p.axis==='j'?f:p.fixed)
  let pts=[];for(let n=0;n<=12;n++){let f=p.from+(p.to-p.from)*n/12,[u,v]=pt(f),w=Math.sin(n*1.3+o[0])*4;pts.push([u+w,v+w*.4])}
  let stroke=(w,col)=>{c.beginPath();c.moveTo(...pts[0]);for(let q of pts.slice(1))c.lineTo(...q);c.lineWidth=w;c.strokeStyle=col;c.lineCap='round';c.lineJoin='round';c.stroke()}
  stroke(28,'rgba(62,110,30,.16)');stroke(20,'rgba(196,140,70,.42)');stroke(14,'rgba(236,196,122,.62)')
  for(let n=0;n<pts.length;n++){let [u,v]=pts[n];oval(u+(rand(n,o[1])-.5)*10,v+(rand(o[0],n)-.5)*4,1.6,1,'#fff2d2aa');if(n%3===1)tuft48(u+(rand(n,3)-.5)*16,v+2,5,n+o[0]*9)}
  return
 }
}
const floor0_52=floorPaint
floorPaint=function(add){
 floor0_52(add)
 if(!vif52())return
 for(let o of items){
  let k=o[2];if(k===8||o===picked)continue
  let [x,y]=world(o),seed=(o[0]+40)*97+(o[1]+40)
  if(k===0||k===2||k===3||k===9||k>=13&&k<=17||isShop(k)){
   trail52(o)
   // grange, étal et silo : leur sol est peint avec l'image (pad52)
   let big=size(o)>=1,rx=k===0||k===2||k===9||isShop(k)?0:big?150:62,ry=rx*.5
   if(rx){blob52(x,y+(big?18:8),rx*1.1,ry*1.1,'rgba(40,74,18,.26)',.3);earth52(x,y+(big?22:10),rx*.82,ry*.62,seed)}
  }else if(isPen(k)||k===1){
   // ombre fondue tout autour de l'enclos
   for(let n=0;n<4;n++)diamond(x,y,2.95-n*.12,'rgba(40,72,18,.055)')
  }else if(k===4||k===5||k===6)litter52(x,y+(k===4?6:4),k,seed)
  else{blob52(x,y+6,36,15,'rgba(44,78,20,.24)',.3);for(let n=0;n<4;n++)tuft48(x-24+n*16+(rand(seed,n)-.5)*6,y+10+rand(n,seed)*5,6,seed+n)}
 }
}
// ---------- 4. Enclos fondus dans l'herbe ----------
function vif52(){return !s.light}
function edge52(r,pen,trample){
 let hx=54*r,hy=28*r,corners=[[-hx,0],[0,-hy],[hx,0],[0,hy],[-hx,0]]
 if(trample){
  // herbe piétinée là où les animaux vont et viennent
  for(let dx=-118;dx<=118;dx+=9){let v=41-Math.abs(dx)*.45;blob52(dx+(rand(dx,pen)-.5)*6,v+(rand(pen,dx)-.5)*4,15,6,'rgba(150,108,58,.16)',.3)}
  for(let n=0;n<14;n++){let dx=(rand(n,pen+3)-.5)*220,v=41-Math.abs(dx)*.45+(rand(pen,n)-.5)*10;oval(dx,v,1.4,.9,'rgba(110,76,40,.35)');oval(dx+3,v+1,1.4,.9,'rgba(110,76,40,.35)')}
 }
 for(let e=0;e<4;e++){
  let [a,b]=corners[e],[p,q]=corners[e+1],len=Math.hypot(p-a,q-b),n=Math.floor(len/12)
  for(let m=1;m<n;m++){
   if(rand(m+e*40,pen)<.35)continue
   let f=m/n,u=a+(p-a)*f+(rand(m,e)-.5)*5,v=b+(q-b)*f+(rand(e,m)-.5)*3
   tuft48(u,v+2,6+rand(m,pen+e)*4,pen*53+e*17+m)
  }
 }
}
function softPen52(fn){
 return function(k,x,y,flip){
  if(!vif52())return fn(k,x,y,flip)
  let d0=diamond,n=0,pen=k
  diamond=function(dx,dy,r,col,border){
   n++
   if(n<=2){c.save();if(n===1)c.filter='blur(4px)';else c.filter='blur(1.5px)';d0(dx,dy,n===1?r*1.02:r,col,border);c.restore()}
   else d0(dx,dy,r,col,border)
   if(n===2){diamond=d0;edge52(r,pen,pen!==3)}
  }
  try{return fn(k,x,y,flip)}finally{diamond=d0}
 }
}
habitat=softPen52(habitat)
ranch9=softPen52(ranch9)
// ---------- 5. Contour adouci ----------
function recolor52(cv){
 let g=cv.getContext('2d');g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-in'
 g.fillStyle='rgba(58,46,22,.3)';g.fillRect(0,0,cv.width,cv.height);g.restore()
}
const halo1_52=halo32
halo32=function(k){let h=halo1_52(k);if(h&&!h.soft52){recolor52(h.cv);h.soft52=true}return h}
ring32.clear()
if(typeof halo33==='function'){
 const halo1_33_52=halo33
 halo33=function(k,flip,draw){let h=halo1_33_52(k,flip,draw);if(h&&!h.soft52){recolor52(h.cv);h.soft52=true}return h}
 ring33.clear()
}
if(typeof tree34!=='undefined')tree34.clear()

// ---------- 6. Vrai sol sous les bâtiments peints (V52.1) ----------
// Les images de la grange, du poulailler, de l'étal et du silo n'ont plus leur îlot d'herbe :
// le jeu peint dessous une terre battue qui suit le bas du bâtiment, un parvis devant la porte,
// du gravier et des pas japonais. Le sol suit le bâtiment partout où il est dessiné (ferme, village, port).
const door52={0:[-.17,.08],1:[-.33,.07],2:[-.12,.06],12:[-.08,.05]} // parvis : position relative à la largeur (x, avancée)
function pad52(k,x,y,w,h,flip){
 let pts=imageEdge48(k);if(!pts||!pts.length)return
 let sx=flip?-1:1,P=pts.map(([a,b])=>[x+sx*a*w,y+b*h])
 let low=Math.max(...P.map(p=>p[1])),seed=k*13+Math.round(x)
 c.save()
 // ombre de contact le long du pied
 for(let [u,v] of P)blob52(u,v+2,w*.075,w*.034,'rgba(42,74,20,.16)',.2)
 // terre battue qui suit la base
 for(let i=0;i<P.length;i++){let [u,v]=P[i];if(v<low-h*.25)continue;blob52(u+(rand(i,seed)-.5)*6,v+4+rand(seed,i)*4,w*.085,w*.038,'rgba(204,164,102,.82)',.45)}
 // parvis devant la porte
 let d=door52[k]||[0,.05],cx=x+sx*d[0]*w,cy=low-h*.02+d[1]*w*.4
 blob52(cx,cy,w*.23,w*.09,'rgba(214,176,114,.9)',.55)
 blob52(cx+sx*w*.09,cy+w*.025,w*.14,w*.055,'rgba(192,150,92,.6)',.45)
 // gravier
 for(let n=0;n<16;n++){let a=rand(seed,n)*6.283,r=rand(n,seed+1);oval(cx+Math.cos(a)*w*.17*r,cy+Math.sin(a)*w*.065*r,.9+rand(n,3)*1.1,.6+rand(n,4)*.6,pebbles52[n%3])}
 // pas japonais vers l'avant
 for(let n=0;n<3;n++){let u=cx+sx*(n*w*.035-w*.02),v=cy+w*.035+n*w*.028;oval(u,v+1,w*.022,w*.01,'rgba(90,80,60,.35)');oval(u,v,w*.021,w*.0095,'#cfc6b2');oval(u-w*.005,v-w*.003,w*.012,w*.005,'#e8e1d0')}
 c.restore()
}
const sprite1_52=sprite
sprite=function(k,x,y,w,flip=false,lean=0){
 if(!lean&&island48.includes(k)&&vif52()&&imgs[k]?.naturalWidth){let h=w*imgs[k].naturalHeight/imgs[k].naturalWidth;pad52(k,x,y,w,h,flip)}
 return sprite1_52(k,x,y,w,flip,lean)
}
