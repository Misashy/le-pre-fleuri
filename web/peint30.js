// V30 · une ferme plus « peinte » : petits détails vivants et lumière douce.
// Corde à linge derrière la grange, fumée douce des ateliers au repos, moulin à eau sur la rivière,
// moineaux sur le chemin, coups de vent, rayons de soleil et vignette chaude.
// Réglages → Effets : Simples / Peints (par défaut Peints). Rien en mode léger ; figé si les animations sont réduites.
// Chargé après commandes29.js et avant cloud18.js.
const on30=()=>!s.light&&s.paint30!==false
const time30=()=>quiet172()?0:t

// ---------- Corde à linge (dessinée avec la grange, derrière elle) ----------
function laundry30(tt){
 let a=[64,-132],d=[140,-106],sag=9
 for(let [x,y] of [a,d]){shade(x,y+2,8,3,.4);line(x,y,x,y-42,3.4,'#8a5530');line(x-5,y-40,x+5,y-40,2.4,'#8a5530')}
 let ax=a[0],ay=a[1]-40,dx=d[0],dy=d[1]-40,pt=f=>[ax+(dx-ax)*f,ay+(dy-ay)*f+sag*4*f*(1-f)]
 c.strokeStyle='#efe6d2';c.lineWidth=1.1;c.beginPath();for(let f=0;f<=1;f+=.1)c.lineTo(...pt(f));c.stroke()
 let cloth=[[.18,'#ff8fa8','shirt'],[.42,'#ffffff','sheet'],[.66,'#7cc4f2','shirt'],[.86,'#ffd65a','sock']]
 for(let [f,col,kind] of cloth){
  let [x,y]=pt(f),w=Math.sin(tt*2.3+f*7)*3,w2=Math.sin(tt*2.3+f*7+1.2)*4
  c.save();c.translate(x,y)
  if(kind==='sheet'){c.beginPath();c.moveTo(-9,0);c.lineTo(9,0);c.quadraticCurveTo(10+w2,12,9+w2,22);c.quadraticCurveTo(0+w,25,-9+w2*.6,22);c.quadraticCurveTo(-10+w,12,-9,0);c.fillStyle=col;c.fill();c.strokeStyle='#c9bfae';c.lineWidth=1;c.stroke()}
  else if(kind==='shirt'){c.beginPath();c.moveTo(-6,0);c.lineTo(-10+w*.4,5);c.lineTo(-7+w*.5,8);c.lineTo(-5+w*.6,6);c.lineTo(-5+w,16);c.lineTo(5+w,16);c.lineTo(5+w*.6,6);c.lineTo(7+w*.5,8);c.lineTo(10+w*.4,5);c.lineTo(6,0);c.closePath();c.fillStyle=col;c.fill();c.strokeStyle='#5b3a2455';c.lineWidth=1;c.stroke()}
  else{c.beginPath();c.moveTo(-2,0);c.lineTo(2,0);c.lineTo(2+w*.5,8);c.lineTo(6+w*.6,10);c.lineTo(5+w*.6,13);c.lineTo(-2+w*.5,11);c.closePath();c.fillStyle=col;c.fill()}
  for(let p of kind==='sock'?[0]:[-6,6])line(p,-1.5,p,1.5,1.6,'#c9803f')
  c.restore()
 }
}
const thing0_30=thing
thing=function(o,x,y,decor=false){
 if(!decor&&o[2]===0&&on30()&&!viewing17){c.save();c.translate(x,y);if(o[4])c.scale(-1,1);laundry30(time30());c.restore()}
 return thing0_30(o,x,y,decor)
}

// ---------- Fumée douce des ateliers au repos ----------
const shops30=[13,14,15,16,17,32,33,34,35,36,53,54,55,56,57,58,59]
function smoke30(tt){
 for(let k of shops30){
  let o=built(k);if(!o||s.works[shopIndex(k)]?.jobs.some(j=>left(j.end)))continue
  let [u,v]=world(o),x=u+(k>=16?(o[4]?34:-34):0),y=v-(k>=16?104:83)
  if(!inView9(x,y,200))continue
  for(let i=0;i<3;i++){let f=(tt*.16+i/3+k*.07)%1;oval(x+9*f+3*Math.sin(tt+i),y-38*f,3+7*f,3+6*f,'rgba(255,252,240,'+(.32*(1-f))+')')}
 }
}

// ---------- Moulin à eau sur la rivière ----------
function watermill30(tt){
 let y=-160,x=-1410+Math.sin(y*.007)*77+78
 if(!inView9(x,y,260))return
 c.save();c.translate(x,y)
 // cabane
 shade(62,6,52,16,.5)
 c.fillStyle='#e9d3a8';c.beginPath();c.moveTo(30,4);c.lineTo(96,4);c.lineTo(96,-44);c.lineTo(30,-44);c.closePath();c.fill();c.strokeStyle='#5b3a24';c.lineWidth=1.6;c.stroke()
 for(let yy=-36;yy<0;yy+=8)line(31,yy,95,yy,1,'#c9a873')
 rr28(54,-26,16,30,3,'#8a5530');el28(82,-26,6,6,'#86c0e0')
 pg28('#c0503c',[[24,-42],[102,-42],[86,-70],[40,-70]])
 line(42,-62,84,-62,1.2,'#9a3a2a');line(34,-52,92,-52,1.2,'#9a3a2a')
 rr28(78,-84,9,16,1,'#8f8a7e')
 for(let i=0;i<3;i++){let f=(tt*.2+i/3)%1;oval(82+8*f,-86-36*f,3+6*f,3+5*f,'rgba(255,252,240,'+(.45*(1-f))+')')}
 // axe et roue
 line(0,-18,32,-24,4,'#6b4423')
 c.save();c.translate(0,-18);c.rotate(-tt*1.2)
 c.strokeStyle='#6b4423';c.lineWidth=3.5;c.beginPath();c.arc(0,0,26,0,7);c.stroke()
 c.lineWidth=2;c.beginPath();c.arc(0,0,18,0,7);c.stroke()
 for(let i=0;i<10;i++){c.rotate(Math.PI/5);line(0,0,0,-26,2,'#7a4a26');rr28(-5,-31,10,7,1,'#b8773e','#5b3a24',1)}
 c.restore();el28(0,-18,4,4,'#4a3a2a',0)
 // éclaboussures
 for(let i=0;i<6;i++){let f=(tt*1.4+i/6)%1;oval(-14-14*f+i*2,8-12*f+18*f*f,1.8,2.2,'rgba(230,252,255,'+(1-f)+')')}
 c.globalAlpha=.6;c.strokeStyle='#ffffff';c.lineWidth=1.4;c.beginPath();c.ellipse(0,9,22+2*Math.sin(tt*3),4,0,0,7);c.stroke();c.globalAlpha=1
 c.restore()
}

// ---------- Moineaux sur le chemin ----------
const birds30=[[-1.8,1.15,0],[-2.25,1.55,1.7],[-1.9,1.95,3.1]]
let scare30=-99
function sparrows30(tt){
 let moving=(s.truck||0)>Date.now()
 if(moving)scare30=tt
 let away=clamp((tt-scare30)/1.6,0,1),back=clamp((tt-scare30-9)/2,0,1),fly=moving?away:away*(1-back)
 if(quiet172())fly=moving?1:0
 for(let [i,j,ph] of birds30){
  let [x,y]=iso(i,j);if(!inView9(x,y,80))continue
  let hop=Math.max(0,Math.sin(tt*2.1+ph*3))**8*4,peck=Math.sin(tt*1.3+ph)>.55
  let fx=x+fly*(140+ph*30),fy=y-fly*(170+ph*25)
  if(fly<1){c.save();c.globalAlpha=1-fly;shade(x,y+1,6,2,.35);c.restore()}
  if(fly>=1)continue
  c.save();c.translate(fx,fy-hop);c.scale(ph%2>1?-1:1,1)
  let flap=fly>0?Math.sin(tt*30)*5:0
  el28(0,-4,5.5,4,'#9b6b43','#5b3a24',.9)
  pg28('#7a4a26',[[-4,-5],[-10,-7+flap],[-6,-2]],0)
  pg28('#6b4423',[[-5,-4],[-9,-1],[-4,-2]],0)
  let hx=peck&&!fly?5:4,hy=peck&&!fly?-2:-8
  el28(hx,hy,3.4,3.2,'#9b6b43','#5b3a24',.9);oval(hx+1,hy+1,2,1.5,'#f3e3c8')
  oval(hx+1.2,hy-.8,.8,.8,'#21151b');pg28('#e8a22a',[[hx+3,hy-.5],[hx+5.5,hy+.3],[hx+3,hy+1]],0)
  if(!fly){line(-1,-1,-1,1,1,'#c9803f');line(1.5,-1,1.5,1,1,'#c9803f')}
  c.restore()
 }
}

// ---------- Lumière peinte : rayons de soleil, coups de vent, vignette ----------
let vignette30=null,vkey30=''
function light30(tt){
 let r=cv.width/W;c.save();c.setTransform(r,0,0,r,0,0)
 // rayons
 c.globalCompositeOperation='screen'
 for(let i=0;i<3;i++){
  let a=.05+.03*Math.sin(tt*.35+i*2.1),x0=W*(.08+i*.17),w=W*(.07+i*.03)
  let g=c.createLinearGradient(x0,0,x0+H*.55,H*.9);g.addColorStop(0,'rgba(255,240,190,'+a+')');g.addColorStop(1,'rgba(255,240,190,0)')
  c.fillStyle=g;c.beginPath();c.moveTo(x0,0);c.lineTo(x0+w,0);c.lineTo(x0+w+H*.55,H*.9);c.lineTo(x0+H*.55,H*.9);c.closePath();c.fill()
 }
 c.globalCompositeOperation='source-over'
 // coups de vent : traits blancs qui tourbillonnent
 if(tt)for(let i=0;i<3;i++){
  let p=(tt*.11+i*.37)%1;if(p>.45)continue
  let q=p/.45,x=-80+(W+160)*q,y=H*(.25+.22*i)+Math.sin(q*6+i)*14
  c.globalAlpha=Math.sin(q*Math.PI)*.55;c.strokeStyle='#ffffff';c.lineWidth=2;c.lineCap='round'
  c.beginPath();c.moveTo(x-70,y);c.bezierCurveTo(x-40,y-10,x-12,y+8,x,y);c.arc(x,y-7,7,Math.PI/2,Math.PI*2.1,true);c.stroke()
 }
 c.globalAlpha=1
 // vignette chaude
 let soft=typeof vif31==='function'&&vif31(),key=W+'x'+H+soft
 if(key!==vkey30){vkey30=key;vignette30=c.createRadialGradient(W/2,H*.45,Math.min(W,H)*.35,W/2,H*.5,Math.hypot(W,H)*.62);vignette30.addColorStop(0,'rgba(120,70,20,0)');vignette30.addColorStop(1,soft?'rgba(255,190,90,.1)':'rgba(120,70,20,.2)')}
 c.fillStyle=vignette30;c.fillRect(0,0,W,H)
 c.restore()
}

const ambient0_30=ambient
ambient=function(){
 ambient0_30()
 if(tool||viewing17||!on30())return
 let tt=time30()
 smoke30(tt);watermill30(tt);sparrows30(tt)
}
const weather0_30=weather13
weather13=function(){
 weather0_30()
 if(tool||viewing17||!on30())return
 light30(time30())
}

// ---------- Réglage ----------
const qualityMenu0_30=qualityMenu13
qualityMenu13=function(){return qualityMenu0_30()+'<h3>Effets</h3>'+switches13(['Simples','Peints'],s.paint30===false?0:1,i=>"s.paint30="+!!i+";save();panel(mode)")}
