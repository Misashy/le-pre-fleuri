// V32 : bâtiments principaux redessinés en style « autocollant » :
// contour cartoon épais, ailes du moulin vives, fanion sur le silo, reflets qui brillent.
// Actif seulement avec Graphismes « Éclatants » (vif31). Les dessins peints restent la base.
const out32={0:239,1:142,2:180,3:118,12:97,16:91},ring32=new Map()
function on32(){return typeof vif31==='function'&&vif31()}
// Silhouette élargie (contour) mise en cache par image, à la résolution native.
function halo32(k){
 let img=imgs[k];if(!img||!img.naturalWidth||!img.complete)return null
 let h=ring32.get(k);if(h&&h.src===img.src)return h
 let nw=img.naturalWidth,nh=img.naturalHeight,r=Math.max(2,Math.round(2.6*nw/out32[k])),pad=r+2
 let sil=document.createElement('canvas');sil.width=nw;sil.height=nh
 let g=sil.getContext('2d');g.drawImage(img,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#4a2410';g.fillRect(0,0,nw,nh)
 let cv2=document.createElement('canvas');cv2.width=nw+pad*2;cv2.height=nh+pad*2
 let q=cv2.getContext('2d')
 for(let a=0;a<24;a++){let t=a/24*Math.PI*2;q.drawImage(sil,pad+Math.cos(t)*r,pad+Math.sin(t)*r)}
 for(let a=0;a<12;a++){let t=a/12*Math.PI*2;q.drawImage(sil,pad+Math.cos(t)*r*.5,pad+Math.sin(t)*r*.5)}
 h={src:img.src,cv:cv2,pad,nw,nh};ring32.set(k,h);return h
}
function behind32(k,x,y,w,flip,lean=0){
 let h=halo32(k);if(!h)return
 let sc=w/h.nw,hh=h.nh*sc
 c.save();c.translate(x,y);c.rotate(lean);if(flip)c.scale(-1,1)
 c.globalAlpha*=.9;c.drawImage(h.cv,-w/2-h.pad*sc,-hh-h.pad*sc,h.cv.width*sc,h.cv.height*sc);c.restore()
}
const sprite0_32=sprite
sprite=function(k,x,y,w,flip=false,lean=0){
 if(out32[k]&&on32())behind32(k,x,y,w,flip,lean)
 return sprite0_32(k,x,y,w,flip,lean)
}
const house0_32=house9
house9=function(x,y,w,flip){
 if(on32())behind32(0,x,y,w,flip)
 return house0_32(x,y,w,flip)
}
// Ailes du moulin : toile rayée rouge et blanc, cerclée de brun foncé.
const wind0_32=wind
wind=function(x,y){
 if(!on32())return wind0_32(x,y)
 c.save();c.translate(x,y);c.transform(.72,-.17,0,.81,0,0);c.rotate(quiet172()?.4:t*.65)
 for(let i=0;i<4;i++){c.rotate(Math.PI/2)
  line(0,0,0,-96,10,'#4a2410');line(0,0,0,-96,6,'#a8532a')
  c.fillStyle='#4a2410';c.fillRect(-.5,-96,22,70)
  for(let n=0;n<5;n++){c.fillStyle=n%2?'#ff4d3d':'#fffaf0';c.fillRect(2,-93+n*12.8,17,12.8)}
  c.strokeStyle='#4a2410';c.lineWidth=1.5;for(let n=1;n<5;n++){c.beginPath();c.moveTo(2,-93+n*12.8);c.lineTo(19,-93+n*12.8);c.stroke()}
 }
 oval(0,0,13,13,'#4a2410');oval(0,0,10,10,'#ff7a2a');oval(-2,-3,5,5,'#ffe066');c.restore()
}
// Petite étoile qui scintille.
function glint32(x,y,a,r){
 if(a<=0)return
 c.save();c.translate(x,y);c.globalAlpha=Math.min(1,a);c.fillStyle='#fffbe6'
 c.beginPath();for(let i=0;i<8;i++){let rr=i%2?r*.22:r,t2=i*Math.PI/4;c.lineTo(Math.cos(t2)*rr,Math.sin(t2)*rr)}c.closePath();c.fill()
 oval(0,0,r*.28,r*.28,'#ffffff');c.restore()
}
// Points brillants relatifs au pied du bâtiment : [fraction largeur, fraction hauteur, décalage de phase].
const shine32={0:[[-.06,.86,0],[.2,.62,1.7],[-.3,.55,3.2]],2:[[-.2,.82,.8],[.18,.7,2.6]],9:[[-.02,.93,1.2],[.08,.6,2.9]]}
function shineAll32(tt){
 for(let k of [0,2,9]){
  let o=built(k);if(!o||o===picked)continue
  let [x,y]=world(o),w=[239,149,180,118,97,88,78,0,0,95][k],base=y+[58,16,46,26,8,7,9,0,0,19][k]
  let img=imgs[k===9?12:k];if(!img.naturalWidth)continue
  let h=w*img.naturalHeight/img.naturalWidth,side=o[4]?-1:1
  if(!inView9(x,base-h/2,h))continue
  for(let [fx,fy,ph] of shine32[k]){let f=(tt*.33+ph)%5;if(f>1)continue
   glint32(x+side*fx*w,base-fy*h,Math.sin(f*Math.PI)*1.1,5+7*Math.sin(f*Math.PI))}
 }
}
// Fanion qui flotte au sommet du silo.
function flag32(tt){
 let o=built(9);if(!o||o===picked)return
 let [x,y]=world(o),base=y+19,img=imgs[12];if(!img.naturalWidth)return
 let h=95*img.naturalHeight/img.naturalWidth,px=x+(o[4]?3:-3),top=base-h-2
 if(!inView9(px,top,80))return
 line(px,top+6,px,top-26,3.4,'#4a2410');line(px,top+6,px,top-26,1.8,'#c9a35a');oval(px,top-27,2.6,2.6,'#ffd23f')
 c.beginPath();c.moveTo(px+1,top-25)
 for(let i=1;i<=6;i++){let u=i/6;c.lineTo(px+1+u*24,top-25+u*6+Math.sin(tt*5-u*4)*3*u)}
 for(let i=6;i>=0;i--){let u=i/6;c.lineTo(px+1+u*24,top-13-u*6+Math.sin(tt*5-u*4)*3*u)}
 c.closePath();c.fillStyle='#ff4d3d';c.fill();c.lineWidth=1.6;c.strokeStyle='#4a2410';c.stroke()
 oval(px+9,top-19+Math.sin(tt*5-1.5)*1.3,2.6,2.6,'#ffe066')
}
// Guirlande de fanions entre la grange et le silo.
function bunting32(tt){
 let barn=built(0),silo=built(9);if(!barn||!silo||barn===picked||silo===picked)return
 let [bx,by]=world(barn),[sx,sy]=world(silo),i0=imgs[0],i1=imgs[12];if(!i0.naturalWidth||!i1.naturalWidth)return
 let bh=239*i0.naturalHeight/i0.naturalWidth,sh=95*i1.naturalHeight/i1.naturalWidth
 let a=[bx+(barn[4]?-1:1)*.3*239,by+58-.74*bh],d=[sx+(silo[4]?3:-3),sy+19-sh-18]
 if(Math.hypot(d[0]-a[0],d[1]-a[1])>420||!inView9((a[0]+d[0])/2,(a[1]+d[1])/2,260))return
 let sag=18+3*Math.sin(tt*1.3),pt=u=>[a[0]+(d[0]-a[0])*u,a[1]+(d[1]-a[1])*u+sag*4*u*(1-u)]
 c.beginPath();for(let i=0;i<=20;i++)c.lineTo(...pt(i/20));c.lineWidth=1.6;c.strokeStyle='#4a2410';c.stroke()
 const cols=['#ff4d3d','#ffd23f','#3fb7ff','#7ddc3a','#ff8ad8','#ff9a2a']
 for(let i=0;i<7;i++){let u=.06+i*.135,[x,y]=pt(u),[x2,y2]=pt(u+.11),sw=Math.sin(tt*3+i)*2.2
  c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.lineTo((x+x2)/2+sw,(y+y2)/2+15);c.closePath()
  c.fillStyle=cols[i%cols.length];c.fill();c.lineWidth=.9;c.strokeStyle='#4a2410';c.stroke()}
}
const ambient0_32=ambient
ambient=function(){
 ambient0_32()
 if(tool||viewing17||!on32())return
 let tt=typeof time30==='function'?time30():t
 bunting32(quiet172()?0:tt);flag32(quiet172()?0:tt)
 if(!quiet172()&&!s.light)shineAll32(tt)
}
// Les contours dépendent de l'image courante : les vider quand on change de style.
if(typeof apply31==='function'){const apply0_32=apply31;apply31=function(){ring32.clear();return apply0_32.apply(this,arguments)}}
