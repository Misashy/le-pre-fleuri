// V48 · Bâtiments et ateliers ancrés dans le pré (fini l'effet « posé » ou autocollant).
//  1. Le contour cartoon (V32/V33) reste sur les murs et les toits, mais disparaît sur le sol :
//     l'îlot d'herbe des grands bâtiments et le bas des ateliers se fondent dans l'herbe.
//  2. Des touffes d'herbe (et parfois une fleur ou un caillou) poussent sur le bord avant de chaque bâtiment,
//     par-dessus la limite entre le dessin et le pré.
//  3. Sous chaque atelier, une zone de terre battue et une ombre douce sont peintes au sol, avant les objets.
// Rien n'est animé : les touffes font partie de la scène mise en cache (mode léger et réduction des animations préservés).
const island48=[0,1,2,12] // images peintes avec un îlot d'herbe (grange, poulailler, étal, silo)
const edge48={} // contour bas par image ou par atelier : points [u,v] relatifs au point de dessin
// ---------- 1. Contour sans le sol ----------
function fadeBottom48(cv,from,to){
 let g=cv.getContext('2d');g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='destination-out'
 let gr=g.createLinearGradient(0,from,0,to);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,1)')
 g.fillStyle=gr;g.fillRect(0,from,cv.width,cv.height-from);g.restore()
}
const halo0_48=halo32
halo32=function(k){
 let h=halo0_48(k);if(!h||h.cut48)return h
 if(island48.includes(k)){let top=h.pad+h.nh*(k===12?.74:k===2?.8:.7);fadeBottom48(h.cv,top,top+h.nh*.12)}
 h.cut48=true;return h
}
ring32.clear()
if(typeof halo33==='function'){
 const halo0_33_48=halo33
 halo33=function(k,flip,draw){
  let h=halo0_33_48(k,flip,draw);if(!h||h.cut48)return h
  let g=h.cv.getContext('2d'),d=g.getImageData(0,0,h.cv.width,h.cv.height).data,W=h.cv.width,low=0
  for(let i=3;i<d.length;i+=4)if(d[i]>40){let y=Math.floor((i-3)/4/W);if(y>low)low=y}
  if(low)fadeBottom48(h.cv,low-30*S33,low-10*S33)
  h.cut48=true;return h
 }
 ring33.clear()
}
// ---------- 2. Touffes d'herbe ----------
function contourOf48(data,W,H,step,minY){
 let pts=[]
 for(let x=Math.floor(step/2);x<W;x+=step){
  for(let y=H-1;y>=minY;y--)if(data[(y*W+x)*4+3]>150){pts.push([x,y]);break}
 }
 return pts
}
function imageEdge48(k){
 if(edge48['i'+k])return edge48['i'+k]
 let img=imgs[k];if(!img||!img.complete||!img.naturalWidth)return null
 let W=img.naturalWidth,H=img.naturalHeight,cv=document.createElement('canvas');cv.width=W;cv.height=H
 let g=cv.getContext('2d');g.drawImage(img,0,0);let d=g.getImageData(0,0,W,H).data
 let pts=contourOf48(d,W,H,Math.max(6,Math.round(W/34)),Math.round(H*.55)).map(([x,y])=>[x/W-.5,y/H-1])
 return edge48['i'+k]=pts
}
const tuftCols48=['#5f9e2c','#78b839','#93cc47','#a8da58']
function tuft48(u,v,size,seed){
 let n=2+Math.floor(rand(seed,1)*3)
 c.lineCap='round'
 for(let j=0;j<n;j++){
  let dx=(j-(n-1)/2)*size*.22+(rand(seed,j+2)-.5)*size*.15,lean=(rand(j,seed)-.5)*size*.5+dx*.4,hh=size*(.55+rand(seed+j,7)*.5)
  c.beginPath();c.moveTo(u+dx,v+1);c.quadraticCurveTo(u+dx+lean*.3,v-hh*.6,u+dx+lean,v-hh)
  c.strokeStyle=tuftCols48[(j+seed)%4];c.lineWidth=Math.max(1,size*.13);c.stroke()
 }
 let r=rand(seed,9)
 if(r>.86){oval(u+size*.25,v-size*.55,size*.16,size*.15,['#fff3c4','#ff8fb1','#ffd34a'][seed%3]);oval(u+size*.25,v-size*.55,size*.06,size*.06,'#f2a514')}
 else if(r<.08){oval(u-size*.3,v+.5,size*.28,size*.17,'#8f8a7e');oval(u-size*.34,v-.3,size*.18,size*.09,'#c9c3b4')}
}
function tufts48(pts,x,y,w,h,flip,seed,size){
 if(!pts)return
 c.save()
 pts.forEach(([a,b],i)=>{
  if(rand(seed,i)<.42)return
  let u=x+(flip?-a:a)*w,v=y+b*h
  tuft48(u+(rand(i,seed+5)-.5)*size*.8,v-1.5-rand(seed,i+11)*size*.35,size*(.6+rand(i,seed)*.7),seed*31+i)
 })
 c.restore()
}
const sprite0_48=sprite
sprite=function(k,x,y,w,flip=false,lean=0){
 let h=sprite0_48(k,x,y,w,flip,lean)
 if(h&&!lean&&island48.includes(k))tufts48(imageEdge48(k),x,y,w,h,flip,k+3,Math.max(7,w*.045))
 return h
}
// Ateliers dessinés au pinceau (V18/V33) : contour bas calculé une fois par atelier et par sens.
const box48={x:150,top:230,bottom:90}
function shopEdge48(k,flip){
 let key='s'+k+(flip?'f':'');if(edge48[key]!==undefined)return edge48[key]
 edge48[key]=null
 let W=box48.x*2,H=box48.top+box48.bottom,cv=document.createElement('canvas');cv.width=W;cv.height=H
 let front=c,hits=targets,origin=hub,saved=typeof hits15!=='undefined'?hits15:null
 c=cv.getContext('2d');c.setTransform(1,0,0,1,box48.x,box48.top);targets=[]
 try{siteArt0_48(k,0,0,flip)}catch(e){}
 c=front;targets=hits;hub=origin;if(saved)hits15=saved
 let d=cv.getContext('2d').getImageData(0,0,W,H).data
 let pts=contourOf48(d,W,H,9,box48.top-40).map(([px,py])=>[px-box48.x,py-box48.top])
 if(pts.length<3)return edge48[key]=null
 // on garde le bord du bas (pas les côtés hauts)
 let low=Math.max(...pts.map(p=>p[1]));pts=pts.filter(p=>p[1]>low-38)
 let xs=pts.map(p=>p[0]);edge48[key]={pts,low,left:Math.min(...xs),right:Math.max(...xs)}
 revision++
 return edge48[key]
}
const siteArt0_48=siteArt
siteArt=function(k,x,y,flip){
 let r=siteArt0_48(k,x,y,flip)
 if(isShop(k)){let e=shopEdge48(k,!!flip);if(e)tufts48(e.pts,x,y,1,1,false,k,7)}
 return r
}
// ---------- 3. Terre battue sous les ateliers ----------
const floor0_48=floorPaint
floorPaint=function(add){
 floor0_48(add)
 for(let o of items){
  if(!isShop(o[2])||o===picked)continue
  let e=edge48['s'+o[2]+(o[4]?'f':'')];if(!e)continue
  let [x,y]=world(o),cx=x+(e.left+e.right)/2,cy=y+e.low-14,rx=(e.right-e.left)/2+16,ry=rx*.42
  c.save()
  let g=c.createRadialGradient(cx,cy,ry*.2,cx,cy,rx);g.addColorStop(0,'rgba(60,92,24,.30)');g.addColorStop(1,'rgba(60,92,24,0)')
  c.fillStyle=g;c.beginPath();c.ellipse(cx,cy,rx*1.1,ry*1.15,0,0,Math.PI*2);c.fill()
  let d=c.createRadialGradient(cx,cy+4,ry*.1,cx,cy+4,rx*.86);d.addColorStop(0,'rgba(214,176,112,.85)');d.addColorStop(.7,'rgba(204,166,100,.55)');d.addColorStop(1,'rgba(204,166,100,0)')
  c.fillStyle=d;c.beginPath();c.ellipse(cx,cy+4,rx*.86,ry*.86,0,0,Math.PI*2);c.fill()
  for(let i=0;i<7;i++){let a=rand(o[0]*3+i,o[1])*Math.PI*2,r=.35+rand(i,o[0]+o[1])*.5;oval(cx+Math.cos(a)*rx*r*.8,cy+4+Math.sin(a)*ry*r*.8,2.2,1.3,'#b8925899')}
  c.restore()
 }
}
