// V28 · décorations à poser (kinds 62 à 76) et charme de la ferme.
// Chaque décor apporte du charme ; plus la ferme est charmante, plus les villageois paient leurs paniers.
// Chargé après animaux27.js (utilise shape27, blush27) et avant cloud18.js.
const deco28={
 62:{n:'Banc fleuri',fee:24,lvl:3,ch:3,h:50},
 63:{n:'Réverbère',fee:20,lvl:4,ch:3,h:96,glow:[0,-72,62]},
 64:{n:'Grande fontaine',fee:90,lvl:8,ch:8,h:70},
 65:{n:'Épouvantail',fee:30,lvl:5,ch:3,h:86},
 66:{n:'Jardinière',fee:18,lvl:3,ch:2,h:38},
 67:{n:'Pas japonais',fee:8,lvl:2,ch:1,h:24},
 68:{n:'Nichoir',fee:26,lvl:6,ch:3,h:88},
 69:{n:'Petit moulin',fee:60,lvl:10,ch:6,h:90},
 70:{n:'Statue de lapin',fee:70,lvl:12,ch:6,h:78},
 71:{n:'Tonneau fleuri',fee:22,lvl:4,ch:2,h:46},
 72:{n:'Balançoire',fee:55,lvl:9,ch:5,h:74},
 73:{n:'Sapin décoré',fee:80,lvl:7,ch:7,h:100,fete:1,glow:[0,-48,70]},
 74:{n:'Œufs géants',fee:50,lvl:6,ch:5,h:48,fete:1},
 75:{n:'Citrouilles',fee:40,lvl:5,ch:4,h:40,fete:1,glow:[0,-16,48]},
 76:{n:'Bonhomme de neige',fee:45,lvl:8,ch:4,h:76,fete:1}
}
for(let k in deco28)fees['prop'+k]=deco28[k].fee
// Décors des versions précédentes : Puits, Fontaine, Banc, Charrette fleurie, Arche fleurie, Lanternes.
const charmOld28={21:3,22:4,23:2,24:3,25:3,26:2}
const tiers28=[[0,0],[10,5],[25,10],[45,15],[70,20],[100,25]]
function charmOf28(k){return deco28[k]?.ch||charmOld28[k]||0}
function charm28(){let n=0;for(let o of items)n+=charmOf28(o[2]);return n}
function charmPct28(n=charm28()){let p=0;for(let [a,q] of tiers28)if(n>=a)p=q;return p}
function charmNext28(n=charm28()){return tiers28.find(([a])=>a>n)}
function name28(k){return deco28[k]?.n||decorNames[k-21]}

// ---------- Aides de dessin ----------
const INK28='#5b3a24'
function rr28(x,y,w,h,r,col,ink=INK28,lw=1.4){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=col;c.fill();if(ink){c.lineWidth=lw;c.strokeStyle=ink;c.stroke()}}
function el28(x,y,rx,ry,col,ink=INK28,lw=1.4){c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fillStyle=col;c.fill();if(ink){c.lineWidth=lw;c.strokeStyle=ink;c.stroke()}}
function pg28(col,pts,ink=INK28){c.beginPath();c.moveTo(...pts[0]);for(let p of pts.slice(1))c.lineTo(...p);c.closePath();c.fillStyle=col;c.fill();if(ink){c.lineWidth=1.4;c.lineJoin='round';c.strokeStyle=ink;c.stroke()}}
function bloom28(x,y,col,r=3.2){for(let i=0;i<5;i++){let a=i*1.2566;oval(x+Math.cos(a)*r*.8,y+Math.sin(a)*r*.8,r*.62,r*.62,col)}oval(x,y,r*.42,r*.42,'#ffd23f')}
function leafy28(x,y,w,h){puff(x,y,w,h,'#9ad552','#3f7a26')}
function bird28(x,y,col='#ffb347',flip=1){c.save();c.translate(x,y);c.scale(flip,1);el28(0,0,5,4,col,INK28,1);el28(3.5,-3.5,3,3,col,INK28,1);pg28('#ff8a1c',[[6,-4],[9,-3],[6,-2]],0);oval(4.2,-4.2,.9,.9,'#21151b');pg28(col,[[-4,-1],[-9,-3],[-5,2]],INK28);c.restore()}
function time28(){return typeof quiet172==='function'&&quiet172()||typeof t!=='number'?0:t}

const art28={
 62(tt){ // Banc fleuri
  shade(0,3,40,11)
  for(let x of [-22,18])rr28(x,-40,4,40,1,'#9a6034')
  rr28(-26,-38,52,5,2,'#eeb56c');rr28(-26,-30,52,5,2,'#eeb56c')
  rr28(-28,-20,56,6,2,'#e2a05a')
  for(let x of [-24,20])rr28(x,-15,4,15,1,'#8a5530')
  for(let s of [-1,1]){leafy28(s*33,-8,9,8);bloom28(s*33-3,-12,'#ff7aa8');bloom28(s*33+4,-7,'#fff2f6',2.6)}
 },
 63(tt){ // Réverbère qui s’allume la nuit
  let lit=night()>.3
  shade(0,3,16,6)
  rr28(-8,-8,16,8,3,'#56616d')
  rr28(-2.5,-66,5,59,2,'#3f4a56')
  pg28(lit?'#fff3b0':'#e4f1f6',[[-8,-81],[8,-81],[6,-64],[-6,-64]])
  if(lit){oval(0,-72,4.5,6,'#ffd75e');oval(-1,-74,2,3,'#ffffff')}else line(-4,-78,-3,-67,1.4,'#ffffffcc')
  pg28('#3f4a56',[[-12,-81],[12,-81],[0,-91]])
  el28(0,-93,2.4,2.4,'#e9b949')
  rr28(-7,-66,14,3,1,'#3f4a56')
  leafy28(-9,-2,6,4);bloom28(-10,-5,'#ff8db0',2.4);leafy28(9,-1,5,4);bloom28(10,-4,'#b48cff',2.2)
 },
 64(tt){ // Grande fontaine animée
  shade(0,5,50,17)
  el28(0,-3,44,17,'#bdb5a8')
  el28(0,-8,44,17,'#ebe5d9')
  el28(0,-8,36,12.5,'#5ccbea','#3d8fae',1)
  c.save();c.beginPath();c.ellipse(0,-8,36,12.5,0,0,7);c.clip()
  for(let i=0;i<3;i++){let f=(tt*.45+i/3)%1;c.globalAlpha=.7*(1-f);c.beginPath();c.ellipse(0,-9,7+28*f,2.5+9*f,0,0,7);c.lineWidth=1.3;c.strokeStyle='#ffffff';c.stroke()}
  c.globalAlpha=1;oval(-14,-12,8,2,'#ffffff55');c.restore()
  rr28(-5,-40,10,33,3,'#ddd6c8')
  el28(0,-40,17,6,'#ebe5d9');el28(0,-41,13,4,'#7fd6f0',0)
  rr28(-2.5,-56,5,15,2,'#ddd6c8');el28(0,-57,5,3,'#ebe5d9')
  c.strokeStyle='#bff0ffcc';c.lineWidth=2.2;c.lineCap='round'
  for(let s of [-1,1]){
   c.beginPath();c.moveTo(0,-58);c.quadraticCurveTo(s*7,-70,s*14,-42);c.stroke()
   c.beginPath();c.moveTo(s*15,-40);c.quadraticCurveTo(s*22,-44,s*27,-12);c.stroke()
   for(let i=0;i<3;i++){let f=(tt*1.2+i/3)%1
    oval(s*14*f,-58-14*f+30*f*f,1.7,2.1,'#ffffff')
    oval(s*(15+12*f),-40-6*f+34*f*f,1.6,2,'#ffffff')}
  }
 },
 65(tt){ // Épouvantail
  shade(0,3,20,7)
  c.save();c.rotate(Math.sin(tt*1.3)*.05)
  line(0,0,0,-58,4.5,'#7a4a26');line(-25,-44,25,-44,4,'#7a4a26')
  for(let s of [-1,1])for(let i=0;i<3;i++)line(s*24,-44,s*(30+i*1.2),-49+i*4,1.6,'#e8c25a')
  for(let s of [-1,1])pg28('#d9534f',[[s*12,-51],[s*25,-47],[s*25,-41],[s*11,-41]])
  pg28('#d9534f',[[-14,-51],[14,-51],[11,-24],[-11,-24]])
  for(let [a,d,e,f] of [[-12,-44,12,-44],[-11,-36,11,-36],[-4,-51,-4,-24],[5,-51,4,-24]])line(a,d,e,f,1.1,'#9b2c2a88')
  for(let i=-3;i<=3;i++)line(i*3,-25,i*3.6,-18,1.5,'#e8c25a')
  rr28(2,-35,6,6,1,'#f2c14e',INK28,1)
  el28(0,-61,10,10,'#ecd3a2')
  oval(-3.5,-63,1.7,1.7,'#3b2418');oval(3.5,-63,1.7,1.7,'#3b2418');blush27(-6,-58,.6);blush27(6,-58,.6)
  c.beginPath();c.arc(0,-59,3.4,.3,2.8);c.lineWidth=1.1;c.strokeStyle='#7a4a26';c.stroke()
  el28(0,-68,16,4,'#b5813f');pg28('#c99350',[[-8,-68],[8,-68],[6,-80],[-6,-80]]);rr28(-7.5,-72,15,3,0,'#6b8f3a',0)
  c.restore()
  bird28(21,-50-Math.abs(Math.sin(tt*2.4))*2.5,'#6fb7e8',-1)
 },
 66(tt){ // Jardinière
  shade(0,3,30,9)
  pg28('#c07d42',[[-26,-16],[26,-16],[22,0],[-22,0]])
  line(-24,-8,24,-8,1.2,'#8a5530')
  el28(0,-16,26,5,'#6b4423')
  leafy28(-14,-22,10,8);leafy28(14,-22,10,8);leafy28(0,-26,11,9)
  ;[[-17,-26,'#ff6f91'],[-8,-30,'#fff6fa'],[2,-33,'#ffb347'],[11,-28,'#b48cff'],[18,-24,'#ff6f91'],[-3,-23,'#ffd2e4'],[8,-21,'#fff6fa']].forEach(([x,y,col])=>bloom28(x,y,col,3))
 },
 67(tt){ // Pas japonais
  for(let i=0;i<4;i++){let x=-33+i*22,y=10-i*11+(i%2?2:0)
   el28(x,y,11,5.5,'#cfc8bb','#8d867a',1);oval(x-2,y-1.5,5,2,'#ece6db')
   for(let g=0;g<3;g++)line(x+9+g*2,y+3,x+10+g*2.5,y-2,1.2,'#5f9a34')}
 },
 68(tt){ // Nichoir
  shade(0,3,14,5)
  rr28(-2.5,-50,5,50,2,'#8a5530')
  rr28(-11,-70,22,21,2,'#86c0e0')
  pg28('#d9534f',[[-15,-68],[15,-68],[0,-83]])
  el28(0,-61,3.6,3.6,'#3b2418',0);line(0,-54,0,-51,2,'#7a4a26')
  leafy28(-5,-3,6,4);bloom28(-6,-6,'#ff8db0',2.3);leafy28(5,-20,5,3);bloom28(6,-22,'#fff2f6',2)
  bird28(8,-86-Math.abs(Math.sin(tt*3.1))*3,'#ffb347',Math.sin(tt*.4)>0?1:-1)
 },
 69(tt){ // Petit moulin
  shade(0,3,24,8)
  pg28('#f6ead3',[[-14,0],[14,0],[10,-48],[-10,-48]])
  rr28(-4,-14,8,14,4,'#8a5530');el28(0,-32,3,3,'#86c0e0')
  pg28('#d9534f',[[-15,-46],[15,-46],[0,-64]])
  c.save();c.translate(0,-52);c.rotate(tt*1.1)
  for(let i=0;i<4;i++){c.rotate(Math.PI/2);line(0,0,0,-32,2.6,'#7a4a26');rr28(1.5,-32,8,22,1,'#fff8e6',INK28,1)}
  c.restore();el28(0,-52,3.2,3.2,'#e9b949')
  leafy28(-15,-2,6,4);bloom28(-16,-5,'#ff6f91',2.3);leafy28(15,-1,6,4);bloom28(16,-4,'#ffd23f',2.3)
 },
 70(tt){ // Statue de lapin
  shade(0,3,22,8)
  rr28(-16,-14,32,14,3,'#bdb6aa','#7d766b');rr28(-19,-18,38,5,2,'#d6cfc2','#7d766b')
  oval(-10,-6,5,2,'#7fae4a99')
  let st='#e8e4dc',ink='#8d867a'
  el28(-12,-27,4,4,st,ink)
  el28(0,-33,12,14,st,ink)
  c.save();c.translate(0,-64);for(let [x,r] of [[-3,-.18],[5,.2]]){c.save();c.translate(x,0);c.rotate(r);el28(0,0,3.2,10,st,ink);oval(0,1,1.4,6,'#f3c9c9');c.restore()}c.restore()
  el28(2,-51,9,8,st,ink)
  for(let x of [-1.5,5.5]){c.beginPath();c.arc(x,-52,1.6,.2,2.9);c.lineWidth=1;c.strokeStyle='#6d665b';c.stroke()}
  blush27(-3,-48,.5);blush27(8,-48,.5);oval(2,-48,1.2,.9,'#c99a9a')
  oval(8,-19,3,2,'#e8e4dc');leafy28(-17,-19,5,3);bloom28(-17,-21,'#ffd2e4',2)
 },
 71(tt){ // Tonneau fleuri
  shade(0,3,18,6)
  rr28(-14,-30,28,30,7,'#b8773e')
  for(let x of [-7,0,7])line(x,-28,x*1.1,-2,1,'#8a5530')
  line(-14,-23,14,-23,2.4,'#5d5f66');line(-14,-7,14,-7,2.4,'#5d5f66')
  el28(0,-30,14,4,'#6b4423')
  leafy28(-6,-35,9,7);leafy28(6,-37,9,7)
  c.strokeStyle='#5f9a34';c.lineWidth=1.6;c.beginPath();c.moveTo(11,-31);c.quadraticCurveTo(19,-20,15,-6);c.stroke()
  ;[[-9,-39,'#ff6f91'],[0,-43,'#fff6fa'],[8,-40,'#b48cff'],[-2,-35,'#ffb347'],[16,-18,'#ff8db0'],[15,-9,'#fff6fa']].forEach(([x,y,col])=>bloom28(x,y,col,2.8))
 },
 72(tt){ // Balançoire
  shade(0,3,40,12)
  for(let s of [-1,1]){line(s*30,0,s*24,-66,4,'#8a5530');line(s*18,0,s*24,-66,4,'#8a5530')}
  line(-27,-66,27,-66,5,'#9a6034')
  c.save();c.translate(0,-66);c.rotate(Math.sin(tt*1.6)*.28)
  line(-9,0,-9,52,1.4,'#c8a26b');line(9,0,9,52,1.4,'#c8a26b');rr28(-12,50,24,5,2,'#e2a05a')
  c.restore()
  for(let x of [-22,-8,6,20])bloom28(x,-68,x%4?'#ff8db0':'#fff6fa',2.2)
  for(let s of [-1,1]){leafy28(s*24,-1,7,4);bloom28(s*24,-4,'#ffd23f',2.2)}
 },
 73(tt){ // Sapin décoré
  shade(0,3,30,10)
  rr28(-4,-12,8,12,1,'#7a4a26')
  for(let k=0;k<4;k++){let w=30-k*6,yy=-10-k*17;pg28(k%2?'#3f8f5a':'#347e4f',[[-w,yy],[w,yy],[0,yy-30]],'#24563a')}
  c.strokeStyle='#f2c14e';c.lineWidth=1.6
  for(let [y,w] of [[-18,22],[-36,17],[-53,12]]){c.beginPath();c.moveTo(-w,y);c.quadraticCurveTo(0,y+7,w,y-4);c.stroke()}
  let cols=['#ff4d6d','#ffd23f','#6fb7e8','#ffffff','#b48cff']
  ;[[-18,-14],[12,-16],[-4,-22],[-12,-32],[10,-34],[2,-44],[-7,-52],[6,-58],[0,-68]].forEach(([x,y],i)=>{let on=.55+.45*Math.sin(tt*3+i*1.7);c.save();c.globalAlpha=on;el28(x,y,2.8,2.8,cols[i%5],'#24563a',.8);c.restore();oval(x-.8,y-.9,.9,.9,'#ffffffcc')})
  c.save();c.translate(0,-84);c.beginPath();for(let i=0;i<10;i++){let r=i%2?3:7,a=i*Math.PI/5-Math.PI/2;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.fillStyle='#ffd23f';c.fill();c.lineWidth=1.2;c.strokeStyle='#b5813f';c.stroke();c.restore()
  rr28(-26,-9,11,9,1,'#d9534f');line(-20.5,-9,-20.5,0,1.6,'#fff6d6')
  rr28(15,-10,12,10,1,'#4a90d9');line(21,-10,21,0,1.6,'#ffd23f')
 },
 74(tt){ // Œufs géants
  shade(0,3,30,9)
  el28(0,-4,28,8,'#c99350')
  for(let i=0;i<9;i++)line(-24+i*6,-6,-20+i*6,-1,1.2,'#a8742f')
  let egg=(x,y,w,h,c0,c1,deco)=>{c.save();c.translate(x,y);shape27(()=>c.ellipse(0,0,w,h,0,0,7),c0,c1,INK28,deco,-w*.3,-h*.45,h*1.3);c.restore()}
  egg(-13,-19,10,14,'#ffe0ea','#ff9ab8',()=>{for(let y of [-4,4]){c.beginPath();for(let x=-11;x<=11;x+=4)c.lineTo(x,y+(x/4%2?2:-2));c.lineWidth=2;c.strokeStyle='#ffffff';c.stroke()}})
  egg(12,-24,12,17,'#e2f4ff','#86c9f2',()=>{for(let [x,y] of [[-5,-8],[4,-3],[-3,4],[6,8],[-7,-1],[2,-12]])oval(x,y,2.2,2.2,'#ffd23f')})
  egg(0,-13,8,11,'#fffbd6','#ffe46b',()=>{line(-9,-2,9,-2,2.2,'#b48cff');line(-9,3,9,3,2.2,'#ff8db0')})
  leafy28(-26,-6,5,3);bloom28(-27,-8,'#fff6fa',2.2)
 },
 75(tt){ // Citrouilles (la grande s’illumine la nuit)
  let lit=night()>.3
  shade(0,3,30,9)
  let pump=(x,y,r,face)=>{
   for(let i of [-1,1,0])el28(x+i*r*.45,y,r*.62,r*.8,i?'#f27f1f':'#ff9a2e',INK28,1.1)
   rr28(x-1.6,y-r*.95,3.2,r*.35,1,'#5f8f34',INK28,1)
   if(face){let col=lit?'#ffe16b':'#7a3a10'
    pg28(col,[[x-r*.42,y-r*.25],[x-r*.18,y-r*.25],[x-r*.3,y-r*.45]],0)
    pg28(col,[[x+r*.18,y-r*.25],[x+r*.42,y-r*.25],[x+r*.3,y-r*.45]],0)
    pg28(col,[[x-r*.45,y+r*.1],[x-r*.25,y+r*.28],[x-r*.1,y+r*.14],[x+r*.1,y+r*.28],[x+r*.25,y+r*.14],[x+r*.45,y+r*.1],[x+r*.25,y+r*.42],[x-r*.25,y+r*.42]],0)}
  }
  pump(-16,-8,9,false);pump(17,-7,8,false);pump(0,-16,14,true)
  leafy28(-26,-2,6,3);c.strokeStyle='#5f9a34';c.lineWidth=1.4;c.beginPath();c.moveTo(1,-29);c.quadraticCurveTo(9,-34,7,-27);c.stroke()
 },
 76(tt){ // Bonhomme de neige
  shade(0,3,20,7)
  let w='#ffffff',ink='#8fa9c2'
  line(-9,-36,-24,-46+Math.sin(tt*1.5)*2,2,'#7a4a26');line(9,-36,23,-44,2,'#7a4a26')
  el28(0,-13,15,13,w,ink);el28(0,-35,11,10,w,ink);el28(0,-53,8.5,8,w,ink)
  oval(-3,-55,1.5,1.5,'#2b2b33');oval(3,-55,1.5,1.5,'#2b2b33')
  pg28('#ff8a1c',[[0,-53],[9,-51],[0,-50]],0)
  for(let i=-2;i<=2;i++)oval(i*1.8,-48+Math.abs(i)*-.4,.7,.7,'#2b2b33')
  blush27(-5,-50,.5);blush27(5,-50,.5)
  for(let y of [-38,-32,-18])oval(0,y,1.4,1.4,'#2b2b33')
  rr28(-10,-46,20,4,2,'#d9534f',INK28,1);rr28(4,-45,4,11,2,'#d9534f',INK28,1)
  rr28(-6,-71,12,10,1,'#333a44','#1d2229');rr28(-9,-62,18,3,1,'#333a44','#1d2229');line(-6,-64,6,-64,1.6,'#d9534f')
 }
}

let pop28=null
function draw28(o,x,y){
 let k=o[2],tt=time28()
 c.save();c.translate(x,y);if(o[4])c.scale(-1,1)
 if(pop28?.o===o){let f=(t-pop28.at)/.55;if(f<1){let s=1+.14*Math.sin(f*Math.PI)*(1-f*.4);c.scale(2-s,s)}else pop28=null}
 art28[k](tt)
 c.restore()
}

// ---------- Dessin dans la ferme ----------
const thing0_28=thing
thing=function(o,x,y,decor=false){
 if(!decor&&deco28[o[2]]){draw28(o,x,y);targets.push({obj:o,x,y:y+8,w:74,h:deco28[o[2]].h});return}
 return thing0_28(o,x,y,decor)
}

// ---------- Toucher un décor ----------
function tapDeco28(o){
 let k=o[2],n=charm28(),p=charmPct28(n)
 pop28={o,at:t};burst(...world(o))
 note('✨ '+name28(k)+' · +'+charmOf28(k)+' charme · Charme '+n+' · villageois +'+p+' %')
}

// ---------- Lumière la nuit ----------
const ambient0_28=ambient
ambient=function(){
 ambient0_28()
 if(tool)return
 let dark=night();if(dark<=.2)return
 c.save();let r=cv.width/W;c.setTransform(r,0,0,r,0,0);c.globalCompositeOperation='lighter'
 for(let o of items){let g=deco28[o[2]]?.glow;if(!g)continue
  let [a,v]=world(o),x=W/2+(a+(o[4]?-g[0]:g[0])-X)*z,y=H/2+(v+g[1]-Y)*z,rad=g[2]*z
  let flick=o[2]===75&&!quiet172()?.9+.1*Math.sin(t*9+o[0]):1
  let gr=c.createRadialGradient(x,y,0,x,y,rad);gr.addColorStop(0,'rgba(255,196,90,'+(dark*.75*flick)+')');gr.addColorStop(1,'rgba(255,170,60,0)')
  c.fillStyle=gr;c.fillRect(x-rad,y-rad,rad*2,rad*2)}
 c.globalCompositeOperation='source-over'
 for(let o of items){if(!light28[o[2]])continue
  let [a,v]=world(o);c.setTransform(r*z*(o[4]?-1:1),0,0,r*z,r*(W/2+(a-X)*z),r*(H/2+(v-Y)*z));c.globalAlpha=Math.min(1,dark*1.4);light28[o[2]](quiet172()?0:t,o)}
 c.restore()
}

// Parties lumineuses redessinées par-dessus la nuit
const light28={
 63(){pg28('#fff6c4',[[-8,-81],[8,-81],[6,-64],[-6,-64]],'#3f4a56');oval(0,-72,4.5,6,'#ffd75e');oval(-1,-74,2,3,'#ffffff')},
 73(tt){let cols=['#ff4d6d','#ffd23f','#6fb7e8','#ffffff','#b48cff']
  ;[[-18,-14],[12,-16],[-4,-22],[-12,-32],[10,-34],[2,-44],[-7,-52],[6,-58],[0,-68]].forEach(([x,y],i)=>{let on=.5+.5*Math.sin(tt*3+i*1.7);c.save();c.globalAlpha*=on;oval(x,y,3.4,3.4,cols[i%5]);oval(x,y,1.4,1.4,'#ffffff');c.restore()})
  oval(0,-84,5,5,'#fff3a0')},
 75(tt){let r=14,x=0,y=-16,col=tt?(Math.sin(tt*9)>-.6?'#ffe16b':'#ffc94a'):'#ffe16b'
  pg28(col,[[x-r*.42,y-r*.25],[x-r*.18,y-r*.25],[x-r*.3,y-r*.45]],0)
  pg28(col,[[x+r*.18,y-r*.25],[x+r*.42,y-r*.25],[x+r*.3,y-r*.45]],0)
  pg28(col,[[x-r*.45,y+r*.1],[x-r*.25,y+r*.28],[x-r*.1,y+r*.14],[x+r*.1,y+r*.28],[x+r*.25,y+r*.14],[x+r*.45,y+r*.1],[x+r*.25,y+r*.42],[x-r*.25,y+r*.42]],0)}
}

// ---------- Catalogue ----------
const icons28={}
function icon28(k){
 if(icons28[k])return icons28[k]
 let cnv=document.createElement('canvas');cnv.width=cnv.height=112
 let keep=c;c=cnv.getContext('2d')
 try{let d=deco28[k],w={62:80,64:100,66:60,67:90,72:76,74:64,75:64}[k]||56,sc=Math.min(1.9,88/d.h,100/w);c.translate(56,k===67?60:104);c.scale(sc,sc);art28[k](0)}catch(e){}
 c=keep
 return icons28[k]=cnv.toDataURL()
}
function lock28(id){let d=String(id).startsWith('prop')&&deco28[+id.slice(4)];return !!d&&levelNow()<d.lvl}
function cards28(){
 return Object.keys(deco28).map(Number).sort((a,b)=>(deco28[a].fete||0)-(deco28[b].fete||0)||deco28[a].lvl-deco28[b].lvl).map(k=>{let d=deco28[k]
  return ['prop'+k,d.n,lock28('prop'+k)?'🔒 Niveau '+d.lvl:(d.fete?'Fête · ':'')+d.fee+' pièces · ✨'+d.ch,icon28(k)]})
}
function charmLine28(){
 let n=charm28(),p=charmPct28(n),nx=charmNext28(n)
 return '<div class="charm28"><b>✨ Charme '+n+'</b> · les villageois paient +'+p+' %<small>'+(nx?'Prochain palier : '+nx[0]+' de charme → +'+nx[1]+' %':'Palier maximal atteint')+'</small></div>'
}
document.head.insertAdjacentHTML('beforeend','<style>.charm28{margin:6px 0 8px;padding:8px 12px;border-radius:14px;background:linear-gradient(#fff8dc,#ffeab0);border:2px solid #e9b949;color:#6b3a14;font-size:15px}.charm28 small{display:block;opacity:.8;font-size:12px}</style>')

// ---------- Paniers du village : bonus de charme ----------
const terms0_28=terms10
terms10=function(i){let r=terms0_28(i),p=charmPct28();r.charm=Math.round(r.amount*p/100);r.amount+=r.charm;return r}
