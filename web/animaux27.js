// V27 · tous les animaux de la ferme en style détaillé (par défaut). Réglages → Animaux → Classiques pour revenir.
// Les animations de pasture.js (marche, repas, sommeil, respiration, oreilles, queue) sont conservées.
// Chargé après animaux26.js.
function eyes27(xs,y,sleep,time,r=1,ink='#3b2418'){
 for(let a of xs){
  if(sleep||time%3.83<.13)line(a-2.4*r,y,a+2.4*r,y+.4,1.6*r,ink)
  else{oval(a,y,2.6*r,3.3*r,'#21151b');oval(a-.8*r,y-1.3*r,1.1*r,1.3*r,'#ffffff');oval(a+.8*r,y+1.2*r,.5*r,.6*r,'#ffffff')}
 }
}
function blush27(x,y,r=1){c.save();c.globalAlpha=.5;oval(x,y,3.4*r,2.2*r,'#ff8f8f');c.restore()}
function smile27(x,y,r=1,col='#9a5248'){c.beginPath();c.arc(x,y,2.2*r,.35,2.8);c.lineWidth=1;c.strokeStyle=col;c.stroke()}
function shape27(draw,c0,c1,ink,deco,gx=-5,gy=-6,gr=20){
 c.save();c.beginPath();draw()
 let g=c.createRadialGradient(gx,gy,1,0,0,gr);g.addColorStop(0,c0);g.addColorStop(1,c1)
 c.fillStyle=g;c.fill()
 if(deco){c.save();c.clip();deco();c.restore()}
 c.beginPath();draw();c.lineWidth=1.5;c.strokeStyle=ink;c.stroke();c.restore()
}
function body27(bw,bh,cy,c0,c1,ink,deco){
 shape27(()=>c.ellipse(0,cy,bw,bh,0,0,7),c0,c1,ink,()=>{deco?.();oval(-3,cy-bh*.55,bw*.55,bh*.22,'#ffffff77');oval(0,cy+bh*.85,bw,bh*.4,'#5a3a2a22')},-6,cy-7,bw*1.15)
}
function ears27(list,ink){for(let [x,y,rx,ry,rot,col,inner] of list){c.save();c.translate(x,y);c.rotate(rot);c.beginPath();c.ellipse(0,0,rx,ry,0,0,7);c.fillStyle=col;c.fill();c.lineWidth=1.3;c.strokeStyle=ink;c.stroke();if(inner)oval(rx*.1,0,rx*.6,ry*.5,inner);c.restore()}}

function cute27(k,o){
 if(k===0)return cuteCow26(o)
 let {cy,turn,nod,lie,eat,speed,stride,time,fill,sleep,j,legs}=o,ink='#3b2418'
 let pig=k===1,wool=k===2,hen=k===3,goat=k===4,horse=k===5
 legs(false);legs(true)
 if(goat)puff(6,cy+8+2*fill,2.5+4*fill,2+3*fill,'#ffc6b8','#d96c6c')
 if(pig)body27(17,12,cy,'#ffe0d6','#f09888',ink,()=>{oval(9,cy-4,3,2,'#f7b4a6');oval(-8,cy+3,2.4,1.6,'#f7b4a6')})
 if(goat)body27(15,10.5,cy,'#fffcf4','#e2d0b2',ink,()=>{oval(9,cy-3,6,7,j%2?'#3d2a24':'#b07a4a')})
 if(horse)body27(18,12,cy,'#e2ac72','#a5653a',ink,()=>{oval(-6,cy+5,6,4,'#f6e3c8')})
 if(wool){
  if(fill<.25)body27(13,9,cy+1,'#ffe8de','#e3a898',ink,()=>{for(let m=0;m<6;m++)oval(-8+3.4*m,cy-2+(m%2)*4,1.4,1,'#fff6ec')})
  else{
   let R=8+8*fill,pts=[];for(let m=0;m<10;m++)pts.push([R*Math.cos(m*.628),cy+(4+6*fill)*Math.sin(m*.628),2.5+5.5*fill])
   for(let [x,y,r] of pts)oval(x,y,r+1.4,r+1.4,ink)
   oval(0,cy,R,4+6*fill,'#fdf8ee')
   for(let [x,y,r] of pts){oval(x,y,r,r,'#efe4d0');oval(x-r*.25,y-r*.3,r*.75,r*.7,'#fffdf7')}
   for(let m=0;m<4;m++)oval(-6+m*4,cy-2+(m%2)*3,1.6+fill*2,1.4+fill*2,'#ffffff')
  }
 }
 if(hen){
  for(let m=0;m<3;m++){c.save();c.translate(10,cy-6);c.rotate(-.9+m*.35);c.beginPath();c.ellipse(5,0,7,3,0,0,7);c.fillStyle=m===1?'#f2ebe0':'#ffffff';c.fill();c.lineWidth=1.2;c.strokeStyle=ink;c.stroke();c.restore()}
  body27(15,12,cy,'#ffffff','#e6dccb',ink)
  let flap=(1-lie)*(1-eat)*Math.max(0,Math.sin(time*1.7))**8*(.5+.5*Math.sin(time*27))
  c.save();c.translate(4,cy+1-flap*8);c.rotate(-.35-flap*.85);c.beginPath();c.ellipse(0,0,10+flap*3,6,0,0,7);c.fillStyle='#f6f0e6';c.fill();c.lineWidth=1.2;c.strokeStyle='#b8a68c';c.stroke()
  for(let m=0;m<3;m++)line(-3+m*4,2,-1+m*4,5,1,'#cbbba2');c.restore()
 }
 let nx=((horse?-18:-14)+lie*4+nod*2)*turn,ny=cy-(horse?14:hen?10:4)+nod*(horse?29:hen?20:12)+lie*6+speed*Math.sin(stride)*1.4
 if(horse){line(-7*turn,cy-2,nx,ny,15,ink);line(-7*turn,cy-2,nx,ny,12,'#d29a60');line(-3*turn,cy-9,nx+6,ny-7,6,'#4a2416');line(-3*turn,cy-9,nx+6,ny-7,4,'#6b3420')}
 c.save();c.translate(nx,ny);c.rotate(-nod*.7+lie*.3+.04*Math.sin(time*2.7))
 let flick=.35+.5*Math.pow(Math.max(0,Math.sin(time*4+j)),10)
 if(pig){
  shape27(()=>c.ellipse(0,0,12.5,11.5,0,0,7),'#ffe3da','#f2a494',ink)
  for(let m of [-1,1]){c.save();c.translate(m*7,-8);c.rotate(m*(.5+flick*.4));c.beginPath();c.moveTo(-4,2);c.lineTo(0,-7);c.lineTo(4,2);c.closePath();c.fillStyle='#ffb5a6';c.fill();c.lineWidth=1.2;c.strokeStyle=ink;c.stroke();c.restore()}
  shape27(()=>c.ellipse(-6,4,6.4,4.8,0,0,7),'#ffb0a4','#f08b80','#c45f57',null,-7,2,7)
  oval(-8.4,4,1.1,1.7,'#9c3f38');oval(-3.8,4,1.1,1.7,'#9c3f38')
  eyes27([-7,2],-3.5,sleep,time);blush27(6,3);smile27(-6,9.5,1,'#b4554c')
 }
 if(wool){
  ears27([[-11,-1,5.5,2.6,-.3-flick*.5,'#fff1e6','#ffb3a6'],[10,-1,5.5,2.6,.3+flick*.5,'#fff1e6','#ffb3a6']],ink)
  shape27(()=>c.ellipse(0,0,10,10.5,0,0,7),'#fff5ec','#e9d1bd',ink)
  for(let m=-1;m<=1;m++){let r=2.5+2.5*Math.max(fill,.35);oval(5*m,-9+Math.abs(m),r+1.2,r*.85+1.2,ink);oval(5*m,-9+Math.abs(m),r,r*.85,'#fffdf7')}
  oval(-5,4.5,2.4,1.6,'#c98a7a');smile27(-5,6.5,.8)
  eyes27([-6,1.5],-1.5,sleep,time,.9);blush27(5,3,.8)
 }
 if(goat){
  for(let m of [-1,1]){c.beginPath();c.moveTo(m*3,-9);c.quadraticCurveTo(m*6,-20,m*13,-17);c.quadraticCurveTo(m*7,-16,m*-1+m*2,-8);c.closePath();c.fillStyle='#b48a5e';c.fill();c.lineWidth=1.1;c.strokeStyle='#5e3e22';c.stroke()}
  ears27([[-10,1,6.5,2.6,.6+flick*.4,'#fffaf0','#ffbfb2'],[9,1,6.5,2.6,-.6-flick*.4,'#fffaf0','#ffbfb2']],ink)
  shape27(()=>c.ellipse(0,0,10.5,11,0,0,7),'#fffdf6','#e6d6be',ink,()=>{if(j%2)oval(6,-5,6,5,'#b07a4a')})
  shape27(()=>{c.moveTo(-7,8);c.lineTo(-2,9);c.lineTo(-5,17);c.closePath()},'#f4ead8','#dccbb0',ink)
  oval(-5,5,5.6,3.8,'#f6dccb');oval(-7,4.6,.9,1.3,'#9a5248');oval(-3,4.6,.9,1.3,'#9a5248')
  eyes27([-6,2],-3,sleep,time,.95);blush27(5,3,.85);smile27(-5,7,.8)
 }
 if(horse){
  for(let m of [-1,1]){c.beginPath();c.moveTo(m*2,-9);c.lineTo(m*6,-20);c.lineTo(m*9,-8);c.closePath();c.fillStyle='#d29a60';c.fill();c.lineWidth=1.2;c.strokeStyle=ink;c.stroke();oval(m*5.8,-12,1.3,3.2,'#f0b4a0')}
  shape27(()=>c.ellipse(-2,1,11,12.5,-.2,0,7),'#ebb67c','#b0703f',ink,()=>oval(-5,-3,1.8,7,'#fff4e0'))
  shape27(()=>c.ellipse(-7,8,7.5,5.6,0,0,7),'#f6d6b0','#e0b080','#8a5530',null,-8,6,8)
  oval(-10,8,1,1.4,'#6b3420');oval(-5,8,1,1.4,'#6b3420')
  for(let m=0;m<3;m++)puff(-4+m*3,-11-m%2,3.4,3,'#6b3420','#3a1c10')
  eyes27([-7,2],-2.5,sleep,time);blush27(6,3);smile27(-7,11,.8,'#8a5530')
 }
 if(hen){
  for(let m=0;m<3;m++){oval(-3+3.6*m,-8.5-(m%2)*1.6,3.2,3.6,ink);oval(-3+3.6*m,-8.5-(m%2)*1.6,2.4,2.8,'#ff4533')}
  shape27(()=>c.ellipse(0,0,8,8,0,0,7),'#ffffff','#ebe2d4',ink,null,-3,-3,9)
  c.beginPath();c.moveTo(-7,-1);c.lineTo(-13,1.5);c.lineTo(-7,3.5);c.closePath();c.fillStyle='#ffb21f';c.fill();c.lineWidth=1;c.strokeStyle='#a8650a';c.stroke()
  oval(-6,6,2,3,'#e8322a')
  eyes27([-2.5],-2,sleep,time,.85);blush27(3,2.2,.7)
 }
 c.restore()
}
// Compagnons et chien/chat : yeux brillants plus grands
function eye27(x,y,r){oval(x,y,r*1.5,r*1.7,'#1d1410');oval(x-r*.45,y-r*.6,r*.6,r*.6,'#ffffff')}
const qualityMenu0_27=qualityMenu0_26
qualityMenu13=function(){return qualityMenu0_27()+'<h3>Animaux</h3>'+switches13(['Classiques','Détaillés'],s.cute26===false?0:1,i=>"s.cute26="+!!i+";save();panel(mode)")}
