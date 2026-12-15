// V26 · bulle « produits prêts » au-dessus des ateliers, et essai d'animaux plus détaillés (vache) dans les réglages.
// Chargé après enclos25.js.

// ---------- Bulle des produits prêts ----------
function icon26(id,x,y,size){
 c.save();c.translate(x,y);let k=size/26;c.scale(k,k)
 if(id>=30)glyph18(id,0,8)
 else{c.font='22px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(id>=15?artisan[id-15]:id>=4?symbols[id-4]:['🌾','🥕','🍅','🥚'][id]??'📦',0,-2)}
 c.restore()
}
function bubble26(x,y,ids,count){
 let n=ids.length,w=12+n*30+(count>1?22:0),h=40,l=x-w/2,top=y-h
 c.save()
 c.shadowColor='#3b1d0840';c.shadowBlur=8;c.shadowOffsetY=3
 c.fillStyle='#fff8e4';c.beginPath();c.roundRect(l,top,w,h,12);c.fill()
 c.shadowColor='transparent'
 c.beginPath();c.moveTo(x-8,y-1);c.lineTo(x,y+10);c.lineTo(x+8,y-1);c.fill()
 c.strokeStyle='#e0bd7a';c.lineWidth=2;c.beginPath();c.roundRect(l,top,w,h,12);c.stroke()
 c.restore()
 ids.forEach((id,i)=>icon26(id,l+21+i*30,top+19,25))
 if(count>1){c.save();c.font='900 15px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#5a2f10';c.fillText(count,l+w-15,top+22);c.restore()}
 return [l,top,w,h]
}
function machines(){
 for(let i=0;i<s.works.length;i++){
  let o=built(shopKind(i)),a=s.works[i]
  if(!o||o===picked||!a.jobs.length)continue
  let [x,y]=world(o);if(!inView9(x,y,160))continue
  let job=a.jobs.find(q=>left(q.end)),done=a.jobs.filter(q=>!left(q.end))
  if(job){
   c.save();c.translate(x+38,y+3);c.rotate(t*2.7)
   for(let j=0;j<8;j++){c.rotate(Math.PI/4);line(0,8,0,13,5,'#844121');line(0,9,0,12,3,'#ffbb39')}
   puff(0,0,11,11,'#ffcd52','#8e3915');oval(0,0,5,5,'#703720');oval(0,0,2,2,'#ffeb95')
   c.restore()
  }
  if(done.length){
   let ids=[...new Set(done.map(q=>q.id))].slice(0,3),count=done.reduce((n,q)=>n+q.n,0)
   let bob=quiet172()?0:Math.sin(t*2.4+i)*2.5
   let [l,top,w,h]=bubble26(x,y-128+bob,ids,count)
   targets.push({obj:o,x:l+w/2,y:top+h,w,h})
  }
 }
}

// ---------- Vache détaillée (essai) ----------
function cuteCow26(o){
 let {cy,turn,nod,lie,eat,speed,stride,time,fill,sleep,j,legs}=o,ink='#3b2418'
 legs(false);legs(true)
 puff(5,cy+9+2*fill,3+5*fill,2.5+3.5*fill,'#ffc6b8','#d96c6c')
 let bw=17+4*fill,bh=12+4*fill
 c.save();c.beginPath();c.ellipse(0,cy,bw,bh,0,0,7)
 let g=c.createRadialGradient(-6,cy-7,2,0,cy,bw*1.1);g.addColorStop(0,'#ffffff');g.addColorStop(.65,'#fbf3e6');g.addColorStop(1,'#dcc6ad')
 c.fillStyle=g;c.fill();c.save();c.clip()
 let spot=j%2?'#8a4b2a':'#3d2a24'
 oval(8,cy-6,8,8,spot);oval(-2,cy-9,4,3.5,spot);oval(-8,cy+4,5,6,spot);oval(12,cy+6,3,2.5,spot)
 oval(-3,cy-bh*.55,bw*.55,bh*.22,'#ffffff88')
 oval(0,cy+bh*.85,bw,bh*.4,'#8a5a3a22')
 c.restore();c.lineWidth=1.5;c.strokeStyle=ink;c.stroke();c.restore()
 let nx=(-15+lie*4+nod*2)*turn,ny=cy-5+nod*12+lie*6+speed*Math.sin(stride)*1.4
 c.save();c.translate(nx,ny);c.rotate(-nod*.7+lie*.3+.04*Math.sin(time*2.7))
 // cloche
 line(5,6,-5,8,3.2,'#d8432a')
 c.save();c.translate(-1,9);c.rotate(Math.sin(time*3.1)*.35*(1-lie))
 c.beginPath();c.moveTo(-3,0);c.quadraticCurveTo(-4,6,-4.5,7);c.lineTo(4.5,7);c.quadraticCurveTo(4,6,3,0);c.closePath()
 c.fillStyle='#ffd447';c.fill();c.lineWidth=1.2;c.strokeStyle='#a8700f';c.stroke();oval(0,7.6,1.4,1.2,'#7a4a08');oval(-1.5,2.5,.8,1.6,'#fff6c0')
 c.restore()
 // cornes
 for(let m of [-1,1]){c.beginPath();c.moveTo(m*4,-9);c.quadraticCurveTo(m*11,-12,m*9,-19);c.quadraticCurveTo(m*7,-13,m*1.5,-11);c.closePath();c.fillStyle='#fff1c9';c.fill();c.lineWidth=1.2;c.strokeStyle='#b0874f';c.stroke()}
 // oreilles
 let flick=.35+.5*Math.pow(Math.max(0,Math.sin(time*4+j)),10)
 for(let m of [-1,1]){c.save();c.translate(m*11,-5);c.rotate(m*flick);c.beginPath();c.ellipse(m*5,0,7,3.6,0,0,7);c.fillStyle='#fbf3e6';c.fill();c.lineWidth=1.4;c.strokeStyle=ink;c.stroke();oval(m*5.5,.3,4.5,1.8,'#ffa9a0');c.restore()}
 // tête
 c.beginPath();c.ellipse(0,0,13,12,0,0,7)
 let hg=c.createRadialGradient(-4,-5,1,0,0,14);hg.addColorStop(0,'#ffffff');hg.addColorStop(1,'#efe1cd');c.fillStyle=hg;c.fill();c.lineWidth=1.8;c.strokeStyle=ink;c.stroke()
 if(j%2){c.save();c.beginPath();c.ellipse(0,0,13,12,0,0,7);c.clip();oval(7,-6,7,6,spot);c.restore()}
 // houppette
 puff(-1,-11,3.4,2.6,j%2?'#a8643a':'#5a3a2c',ink);puff(3,-11.5,3,2.4,j%2?'#a8643a':'#5a3a2c',ink)
 // museau
 c.beginPath();c.ellipse(-4,6.5,10,5.6,0,0,7);c.fillStyle='#fbd3c4';c.fill();c.lineWidth=1.4;c.strokeStyle='#cf8f80';c.stroke()
 oval(-8,6.6,1,1.4,'#9a5248');oval(-1.5,6.6,1,1.4,'#9a5248');oval(-5,4.4,3.4,1,'#fff1ea');c.beginPath();c.arc(-4.5,8.4,2.4,.3,2.8);c.lineWidth=1;c.strokeStyle='#9a5248';c.stroke()
 if(eat>.3){line(-8,11,-2,11.5,1.6,'#5f9b3a')}
 // joues
 c.save();c.globalAlpha=.55;oval(7,3,3.6,2.4,'#ff9a9a');c.restore()
 // yeux
 for(let a of [-7,2]){
  if(sleep||time%3.83<.13)c.save(),line(a-2.4,-2,a+2.4,-1.6,1.6,ink),c.restore()
  else{oval(a,-2,2.6,3.3,'#21151b');oval(a-.8,-3.3,1.1,1.3,'#ffffff');oval(a+.8,-.8,.5,.6,'#ffffff')}
 }
 c.restore()
}

// Réglage : animaux classiques ou détaillés
const qualityMenu0_26=qualityMenu13
qualityMenu13=function(){return qualityMenu0_26()+'<h3>Animaux</h3>'+switches13(['Classiques','Détaillés (essai)'],s.cute26?1:0,i=>"s.cute26="+!!i+";save();panel(mode)")+'<small>L’essai redessine la vache : yeux brillants, museau, cornes, cloche.</small>'}
