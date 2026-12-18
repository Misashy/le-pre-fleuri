let draft13=null,hold13,undo13,building13=false,zoom13,worker13
function record13(build=true){
 const before=items.slice(),bag=s.bag.slice(),positions=before.concat(bag).map(o=>[o,...o.slice(0,2),o[4]]),tiles={...s.tiles},plots=s.plots.length,counts=s.herd.map(h=>h.count),money=s.money,xp=s.xp
 building13=build
 undo13=()=>{
  edit('')
  for(let [o,x,y,f] of positions){o[0]=x;o[1]=y;if(f!==undefined||o.length>4)o[4]=f}
  items.splice(0,items.length,...before);s.bag=bag;s.plots.length=plots;s.tiles=tiles
  counts.forEach((n,i)=>s.herd[i].count=n)
  if(build){s.money=money;s.xp=xp}
  revision++;undo13=null;change('Dernier aménagement annulé')
 }
}
function select13(o,flip=false){
 picked=o;draft13={pos:o.slice(0,2),flip:flip?!o[4]:!!o[4]}
 $('editing').innerHTML=(o[2]===8?'':btn('↔ Retourner','draft13.flip=!draft13.flip'))+btn('Valider','accept13()')+btn('Annuler',"edit('')")
}
function accept13(){
 if(!picked||!draft13)return
 let [i,j]=draft13.pos
 if(!valid(i,j,picked))return note('Emplacement bloqué · choisis une zone verte')
 record13();picked[0]=i;picked[1]=j;picked[4]=draft13.flip
 revision++;edit('');burst(...iso(i,j));change('Aménagement validé')
}
function holdStart13(){
 clearTimeout(hold13)
 if(tool||pts.size!==1)return
 let [x,y]=xy(...start)
 let obj=targets.slice().reverse().find(a=>a.obj&&items.includes(a.obj)&&Math.abs(a.x-x)<a.w/2&&y<a.y&&y>a.y-a.h)?.obj
 if(!obj)return
 hold13=setTimeout(()=>{
  if(drag||mode||tool||pts.size!==1)return
  edit('move');select13(obj);dragItem=true
  let [i,j]=tile(x,y);grab=[i-obj[0],j-obj[1]]
 },440)
}
function smooth13(){
 if(!zoom13)return
 let {goal,x,y}=zoom13,delta=goal-z
 if(Math.abs(delta)<.012||s.light)zoom13=null
 farmZoom((zoom13?z+delta*.42:goal)/z,x,y)
}
function work13(){
 let [x,y]=worker13.pos,age=t-worker13.at,dip=(1-Math.cos(age*7))*.5
 if(!inView9(x,y,80))return
 c.save();c.globalAlpha=clamp(Math.min(age,3.6-age)*5,0,1)
 c.translate(x-25,y+8);c.scale(1,1-dip*.095);walk7(0,0,0,1)
 line(5,-26,14,-28+dip*9,6,'#467e98')
 line(11,-35+dip*11,29,-16+dip*16,3,'#9b5729')
 line(25,-13+dip*16,33,-18+dip*16,4,'#586378')
 oval(15,-29+dip*10,3,3,'#f9c591')
 c.restore()
}
function season13(){return s.season13||1+Math.floor(Date.now()/720000)%4}
function switches13(list,value,action){
 return '<div class="tabs cat">'+list.map((n,i)=>'<button class="'+(value===i?'current':'')+'" onclick="'+action(i)+'">'+n+'</button>').join('')+'</div>'
}
function seasons13(){
 let names=['Cycle','Printemps','Été','Automne','Hiver']
 return '<h3>Saison · '+names[season13()]+'</h3>'+switches13(names,s.season13||0,i=>"s.season13="+i+";save();panel('valley')")+'<small>En cycle, la saison change toutes les 12 minutes.</small>'
}
function qualityMenu13(){
 return '<h3>Graphismes</h3>'+switches13(['Faible','Moyen','Élevé'],s.light?0:s.quality13||1,i=>"s.quality13="+i+";s.light="+!i+";resize();save();panel(mode)")+btn(s.music13?'Couper la musique':'Activer la musique',"s.music13=!s.music13;if(s.music13)s.sound=true;save();panel(mode)")+'<p>Appui long sur un bâtiment pour le déplacer. Retrouve la météo et les saisons dans Carte.</p>'
}
function weather13(){
 if(tool)return
 let n=season13(),dark=night(),storm=s.climate==='orage',rain=storm||s.climate==='pluie'||s.climate==='auto'&&Date.now()%240000<30000
 c.save()
 let left=X-W/(2*z),top=Y-H/(2*z),w=W/z,h=H/z
 const tint=['','#ffc8eb08','#ffc12d0c','#f57b1030',null][n]
 if(tint){c.fillStyle=tint;c.fillRect(left,top,w,h)}
 if(s.light){c.restore();return}
 if(!rain&&dark<.4)for(let i=0;i<7;i++){
  let x=(t*18+i*833)%4900-2900,y=360*Math.sin(i*17)-90
  if(inView9(x,y,400))shade(x,y,370,125,.13)
 }
 if(inView9(...lake9,340))for(let i=0;i<42;i++){
  let a=i*2.4,r=Math.sqrt(rand(i,5)),x=lake9[0]+Math.cos(a)*r*190,y=lake9[1]+Math.sin(a)*r*95
  c.globalAlpha=.3+.27*Math.sin(t*2+i);line(x,y,x+12+7*Math.cos(t+i),y,1.8,'#fffada')
 }
 c.globalAlpha=1
 if(dark>.2){
  let o=built(0),[x,y]=world(o)
  c.save();c.translate(x,y);if(o[4])c.scale(-1,1)
  for(let [u,v] of [[-42,-65],[36,-23],[70,-39]]){
   c.save();c.translate(u,v);c.transform(1,u<0?.36:-.48,0,1,0,0)
   let g=c.createRadialGradient(0,0,0,0,0,22);g.addColorStop(0,'#ffb42caa');g.addColorStop(1,'#ffb42c00')
   c.globalAlpha=dark*.84;oval(0,0,22,22,g);c.fillStyle='#ffed94'
   for(let dx of [-5,1])for(let dy of [-6,1])c.fillRect(dx,dy,4,5)
   c.restore()
  }c.restore()
  for(let i=0;i<34;i++){
   let x=rand(i,4)*970-485+19*Math.sin(i+t),y=rand(i,2)*470-235+9*Math.cos(t*1.6+i)
   c.globalAlpha=dark*(.5+.5*Math.sin(i+t*2));oval(x,y,5,5,'#fff68449');oval(x,y,1.6,1.6,'#fffda5')
  }
 }
 c.globalAlpha=1
 if(storm){let p=t%14;c.fillStyle='rgba(190,223,255,'+(.22*Math.exp(-p*6))+')';c.fillRect(left,top,w,h)}
 let r=cv.width/W;c.setTransform(r,0,0,r,0,0)
 for(let i=0;i<(s.quality13===2?78:39);i++){
  if(rain){
   let a=(t*1.8+rand(i,3))%1,x=rand(i,9)*W,y=rand(i,8)*H
   c.globalAlpha=1-a;for(let d of [-1,1])line(x+d*a*3,y-14*a*(1-a),x+d*a*6,y-23*a*(1-a),1.3,'#e1faff')
  }else if(false&&n!==2){   // V68t : particules saisonnières (flocons blancs) retirées, elles encombraient l'écran
   let a=t*(.65+rand(i,7)) +i,x=(rand(i,11)*W+t*15+14*Math.sin(a)+W)%W,y=(rand(i,4)*H+t*(12+rand(i,7)*23))%H
   c.globalAlpha=.74;oval(x,y,n===4?2:3,.8+Math.abs(Math.cos(a))*1.6,n===1?'#ffe5ee':n===3?i%2?'#c45317':'#ffd248':'#fff')
  }
 }
 c.restore()
}
function tone13(freq,to,dt,len,gain,type='sine'){
 if(!s.sound||!ctx||ctx.state!=='running')return
 let a=ctx.createOscillator(),v=ctx.createGain(),now=ctx.currentTime+dt
 a.type=type;a.frequency.value=freq;a.frequency.exponentialRampToValueAtTime(to,now+len)
 v.gain.setValueAtTime(.0001,now);v.gain.exponentialRampToValueAtTime(gain,now+.017);v.gain.exponentialRampToValueAtTime(.0001,now+len)
 a.connect(v);v.connect(ctx.destination);a.start(now);a.stop(now+len+.01)
}
function hammer13(){for(let i=0;i<2;i++)tone13(230,68,i*.14,.16,.07,'triangle')}
let beat13=0
addEventListener('pointerdown',()=>{if(s.sound)try{ctx??=new AudioContext();if(ctx.state==='suspended')ctx.resume()}catch{}})
setInterval(()=>{
 if(!ctx||!s.sound||document.hidden||mode)return
 let b=beat13++
 if(s.music13&&typeof schedule40!=='function'){
  let f=[392,494,587,0,659,587,494,440,330,392,494,0,440,392,330,0][b%16]
  if(f)tone13(f,f,0,.69,.026,'triangle')
  if(!(b%4)){let bass=[196,165,131,147][b/4%4];tone13(bass,bass,0,1.4,.035)}
 }
 if(b%9!==1)return
 if(X<-1250){for(let i=0;i<7;i++)tone13(410+i*43,640+i*33,.108*i,.25,.012);return}
 let near=[1,10,11,12,18,19].map(built).filter(Boolean).map(o=>[o[2],Math.hypot(world(o)[0]-X,world(o)[1]-Y)*z]).sort((a,b)=>a[1]-b[1])[0]
 if(near&&near[1]<255&&b%18===1){
  let f=({1:610,10:124,11:205,12:309,18:377,19:243})[near[0]]
  for(let i=0;i<(f>500?3:1);i++)tone13(f,f*.68,i*.167,f>500?.115:.86,.037*(1-near[1]/300),'triangle')
 }else if(night()<.6)for(let i=0;i<3;i++)tone13(1500+i*300,2650,i*.16,.135,.009)
},390)
