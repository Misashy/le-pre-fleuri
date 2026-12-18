// Layered isometric yards. Front rails share the scene's depth mask.
function poly7(col,...p){
 c.fillStyle=col;c.beginPath();c.moveTo(...p[0]);for(let a of p.slice(1))c.lineTo(...a);c.closePath();c.fill()
}
function habitat(k,x,y,flip){
 c.save();c.translate(x,y);if(flip)c.scale(-1,1)
 shade(0,0,145,67,.34)
 diamond(0,0,2.52,['#92bd43','#d59d5c','#b9ce60','#e1b45f'][k])
 diamond(0,0,2.4,['#a7d14e','#e4b46c','#c3db6b','#edc57b'][k])
 for(let i=0;i<120;i++){
 let [u,v]=iso((rand(i,18)-.5)*2.34,(rand(i,17)-.5)*2.34)
 oval(u,v,1+rand(i,4)*3,1,i%2?'#fff5b559':'#75480d2a')
 if(k%2===0&&i%7===0)for(let j of [-1,0,1])line(u,v,u+3*j,v-4+Math.abs(j),1.6,'#76a12b')
 }
 if(k===1){
 for(let [a,d,r] of [[-36,18,40],[1,30,31],[-5,14,30]]){
 oval(a,d,r+3,r*.44+3,'#c38b4c');oval(a,d,r,r*.44,'#985536');oval(a,d+2,r-2,r*.39,'#b86e42')
 }
 for(let i=0;i<9;i++)oval(-59+i*8,15+Math.sin(i*9)*7,3,1,'#efa575')
 // Arched, ribbed metal roof and straw doorway.
 shade(29,-13,70,23,.68)
 for(let i=40;i>=0;i--){
 let a=10+i,d=-3-i*.5
 c.fillStyle=i%8<2?'#335f65':'#57a6a6';c.beginPath();c.arc(a,d-14,35,Math.PI,2*Math.PI);c.lineTo(a+35,d);c.lineTo(a-35,d);c.fill()
 if(i%8===0)oval(a,d-48,3,1.3,'#a8f3da')
 }
 for(let i=-31;i<=31;i+=7)line(10+i,-4,10+i,-13-Math.sqrt(32*32-i*i),6.6,i%3?'#d48842':'#e19a52')
 c.beginPath();c.arc(10,-16,33,Math.PI,2*Math.PI);c.strokeStyle='#a5e0c3';c.lineWidth=4;c.stroke()
 oval(10,-14,15,20,'#673319');c.fillStyle='#673319';c.fillRect(-5,-14,30,12)
 for(let i=0;i<24;i++)line(-8+i*1.5,-4,-12+i*1.5,rand(i,3)*5,2,'#ffd56a')
 }else if(k===2){
 // Open timber sheepfold, golden thatch, flowering hedge.
 shade(-20,-13,73,25,.68)
 for(let [a,d] of [[-68,-15],[-10,3],[30,-17]]){line(a,d,a,d-42,9,'#744326');line(a-1,d,a-1,d-42,5,'#da9b52')}
 for(let i=0;i<2;i++){let a=-51+i*25;oval(a,-10,15,14,'#dc8525');oval(a,-12,14,12,'#ffc946');oval(a,-12,9,8,'#e89b2e');oval(a,-12,5,4,'#ffd462')}
 poly7('#8e5024',[-78,-46],[-37,-89],[42,-61],[-4,-30])
 for(let j=0;j<4;j++)for(let i=0;i<54;i++){
 let u=-74+i*.99+j*9,v=-45+i*.31-j*11
 line(u,v,u+11,v-13,5,['#c57824','#e29329','#f6af30','#ffd45c'][j])
 line(u,v+rand(i,j)*5,u+6,v-8,1.6,i%3?'#ffcd55':'#f3a132')
 }
 line(-38,-89,15,-72,6,'#ffe085')
 for(let i=0;i<8;i++){let u=45+i*7,v=-27+i*3;oval(u,v,10,9,'#63982c');oval(u,v-4,9,7,'#8fc636');oval(u,v-7,3,3,i%2?'#fff':'#ffb8cb')}
 }else if(k===0){
 shade(-18,-16,75,25,.68);sprite(20,-19,1,112)
 for(let i=0;i<3;i++){let a=49+i*12,d=-24+i*6;line(a,d,a+13,d+7,17,'#614027');line(a,d-4,a+13,d+3,14,'#ab794c');line(a,d-6,a+13,d+1,8,'#75dbec')}
 }else{shade(0,-16,83,27,.56);sprite(1,0,8,142)}
 c.restore()
}
function yard(x,y,add,k,o){
 let herd=o&&isPen(o[2])?s.herd[penIndex(o[2])]:null,wide=herd?.large||!herd&&o&&(o[0]+1===b[1]||o[1]+1===b[3])
 let paint=(depth,render)=>add(depth,()=>{c.save();if(wide){c.translate(x,y);c.scale(1.13,1.13);c.translate(-x,-y)}render();c.restore()})
 const palette=[['#947351','#fff0c9','#fffbe8'],['#713a26','#ac5832','#f79851'],['#725231','#cb9958','#ffe09a'],['#753721','#cb6334','#ffcb76']][k]
 let [edge,wood,light]=[palette,['#384d39','#7ea66c','#d4e592'],['#344466','#609baf','#c5f8ee']][herd?.tint||0]
 let pts=[[-136,0],[-68,35],[0,70],[68,35],[136,0]]
 for(let i=0;i<4;i++){
 let [a,b]=pts[i],u=x+a,v=y+b,h=i<2?35:-35
 paint(y+74,()=>{
 if(k===3)for(let n=1;n<9;n++){let l=u+n*7.5,d=v+h*n/9;line(l,d,l,d-14,5,wood);line(l-1,d-1,l-1,d-14,2,light)}
 if(k===1&&i===2){line(u,v-2,u+68,v+h-17,5,edge);line(u,v-17,u+68,v+h-2,5,wood)}
 for(let j of k===3?[8]:[5,16]){
 let m=k===2?5:0
 for(let r=0;r<2;r++){let p=u+r*34,d=v-j+r*h/2+r*m,e=v-j+(r+1)*h/2+(1-r)*m
 line(p,d,p+34,e,k===2?4:7,edge);line(p,d-1,p+34,e-1,k===2?2:4,wood);line(p,d-2,p+34,e-2,1,light)}
 }
 })
 }
 for(let [a,b] of pts)paint(y+76,()=>{
 let u=x+a,v=y+b;line(u,v,u,v-21,10,edge);line(u-1,v-1,u-1,v-21,7,wood);oval(u,v-22,5.6,3,light);oval(u,v-16,1.4,1.4,edge)
 if(k===2||k===0)for(let j=-1;j<2;j++){line(u+j*5,v,u+j*8,v-6,3,'#659534');if(k===2)oval(u+j*8,v-7,2.6,2.4,j?'#fff':'#ffaf31')}
 })
}

// Jointed animals, local coordinates in a left-facing pose.
function puff(x,y,w,h,top,base,angle=0){
 let g=c.createRadialGradient(x-w*.28,y-h*.43,0,x,y,Math.max(w,h)*1.12)
 g.addColorStop(0,top);g.addColorStop(.52,top);g.addColorStop(1,base)
 c.fillStyle=g;c.beginPath();c.ellipse(x,y,w,h,angle,0,7);c.fill()
}
function critter(k,x,y,j,n,feeding,sleep,growth=1,info=null){
 if(typeof nap52==='function')sleep=sleep||nap52(k,j,feeding,info)
 let fill=info?info.fill:.75
 let cow=k===0,pig=k===1,wool=k===2,hen=k===3,goat=k===4,horse=k===5
 let time=t+j*3.13+k*1.77,period=[10,8,11,6,7,8][k]+j*.31
 let pose=poses7[k*16+j]??={t,clock:time,lie:0,eat:0}
 let delta=Math.min(.1,t-pose.t),smooth=1-Math.exp(-delta*5)
 pose.travel=clamp((pose.travel||0)+(feeding?1:-1)*delta*.67,0,1)
 let travel=pose.travel**2*(3-2*pose.travel),walking=4*travel*(1-travel)
 pose.t=t;pose.lie+=(Number(sleep)-pose.lie)*smooth;pose.eat+=(Number(feeding&&travel>.93)-pose.eat)*smooth
 let lie=pose.lie,eat=pose.eat
 if(feeding&&!pose.fed)pose.start=t+j*.19
 pose.fed=feeding
 pose.clock+=delta*(1-lie)*(1-eat)
 let phase=(pose.clock/period)%1,back=phase>.5,stroke=(phase% .5)*2
 let step=clamp(stroke/.52,0,1),blend=step*step*(3-2*step)
 let dist=n===1?52:hen?12:n===2?21:6
 let dx=(j-(n-1)/2)*(hen?47:n===4?49:62)+(back?-1:1)*dist*(2*blend-1)
 let u=x+dx,v=y+41-Math.abs(dx)*.45+5*Math.sin(phase*6.283)
 let slot=(j-(n-1)/2)*(hen?36:48)
 if(cow&&!j&&n===1&&!sleep&&!feeding){
  let drink=clamp((Math.cos(time*.31)-.64)*4,0,1),side=built(10)?.[4]?-1:1
  drink=drink*drink*(3-2*drink)
  u+=(x+side*48-u)*drink;v+=(y-1-v)*drink
  if(drink>.56)back=side<0
  eat=Math.max(eat,drink)
 }
 let target=slot+(back?1:-1)*(hen?11:17)
 u+=(x+target-u)*travel;v+=(y+40-Math.abs(slot)*.28-v)*travel
 let speed=(Math.sin(step*Math.PI)*(1-travel)+walking)*(1-lie)*(1-eat),stride=(back?-1:1)*(u-x)*(hen?.65:.36),bob=Math.abs(Math.sin(stride))*speed
 let rest=clamp((stroke-.51)*12,0,1)*clamp((1-stroke)*12,0,1)
 let nod=rest*(.5+.5*Math.cos(time*(hen?11:pig?6:3.3))),scale=[1,.89,.92,.59,.9,1.08][k]*(1-j*.032)*growth
 let turn=Math.min(1,Math.min(stroke,1-stroke)*period*2.7)
 turn=Math.max(eat,travel+(1-travel)*turn*turn*(3-2*turn))
 if(Math.abs(u-X)>W/2/z+70||Math.abs(v-Y)>H/2/z+70)return
 nod=(nod*(1-eat)+eat*(.86+.14*Math.sin(time*(hen?13:5))))*(1-lie)
 let upper=horse?'#c07744':goat?'#ffeac9':pig?'#ffb49a':wool?(fill<.25?'#f6dccb':'#fff5d5'):'#fffdf3',low=horse?'#773622':pig?'#c9544f':wool?'#c28b56':'#c6946d',ink=cow&&j%2?'#96502c':'#442922',dark=wool?'#533939':ink
 shade(u,v,scale*32,scale*9,.65)
 c.save();c.translate(u,v-(typeof lift52==='function'?lift52(k,j,sleep):0));c.scale((back?1:-1)*scale,scale)
 if(feeding&&eat>.1){for(let i=0;i<8;i++)oval(-23+rand(i,j)*13,-2+rand(i,7)*5,2,1.3,hen?'#ffd43b':'#68942d')}
 let breath=Math.sin(time*3)*.56,cy=(horse?-25:-19)+lie*(horse?13:7)-bob*(goat?5:horse?3:1.55)+breath
 let tail=Math.sin(time*4)*.24+Math.pow(Math.max(0,Math.sin(time*1.7)),6)*.8
 c.save();c.translate(13*turn,cy-4);c.rotate(-tail)
 if(horse)for(let j=0;j<4;j++)line(2,0,6+j,18+j*.8,4,'#532c22')
 if(goat)line(0,1,6,-5,4,'#af7344')
 if(cow){line(0,0,6,12,2.4,'#a67850');puff(6,13,2.6,4, '#633b30',ink,-.3)}
 if(pig){c.beginPath();c.moveTo(0,1);c.bezierCurveTo(13,-6,9,7,5,2);c.bezierCurveTo(3,-1,7,-6,10,-3);c.lineWidth=2;c.strokeStyle='#e87570';c.stroke()}
 if(wool)puff(2,2,5,5,upper,low)
 if(hen)for(let a=0;a<3;a++)puff(2,-a*3,11,4,upper,low,-.3-a*.3)
 c.restore()
 function legs(near){
 for(let f of hen?[0]:[-1,1]){
 let a=f*9+(near?-2:2)*turn,p=stride+(near?0:Math.PI)+(f===1?Math.PI:0),b=a+speed*4*Math.sin(p),d=(near?-2:-4)-speed*5*Math.max(0,Math.cos(p))
 if(hen){let scratch=rest*(1-eat)*(1-lie)*(near?1:0)
 b+=scratch*7*Math.sin(time*16);d-=scratch*4*Math.max(0,Math.cos(time*16))
 if(scratch>.5)oval(b+6,d-2,1.8,1,'#c68642')
 line(a,cy+6,b,d,2.6,'#eb8816');line(b,d,b-5,d,2.3,'#e58622')}
 else{line(a,cy+5,b,d-1,5.6,near?horse?'#a4572c':wool?'#735147':pig?'#fc9680':'#f7e6cc':wool?'#442722':low);oval(b-.5,d,3.2,2,pig?'#984439':dark)}
 }}
 if(s.cute26!==false&&typeof cute27!=='undefined')cute27(k,{cy,turn,nod,lie,eat,speed,stride,time,fill,sleep,j,legs});else{
 legs(false)
 if(cow||goat)puff(6,cy+9+2*fill,3+5*fill,2.5+3.5*fill,'#ffb29e','#c45c57')
 if(cow||goat)puff(0,cy+2*fill,15+5*fill,11+5*fill,upper,low);else if(wool)puff(0,cy+1,13+4*fill,9+3*fill,fill<.25?'#f8cfc0':upper,fill<.25?'#c98276':low);else puff(0,cy,17,12,upper,low)
 if(cow){oval(7,cy-4,6,7,ink);oval(2,cy-7,5,4,ink);oval(-6,cy+3,4,5,ink)}
 if(wool&&fill<.25){for(let m=0;m<7;m++)oval(-9+3*m,cy-3+(m%2)*5,1.6,1.2,'#fff3dc');line(-6,cy+6,6,cy+6,1.2,'#d99a8a')}
 if(wool&&fill>.05){for(let m=0;m<10;m++)puff((8+8*fill)*Math.cos(m*.628),cy+(5+6*fill)*Math.sin(m*.628),2+6*fill,2+6*fill,'#fff5d5',low);if(fill>.5)for(let m=0;m<5;m++)puff(-10+5*m,cy-6-4*fill-(m%2)*3,3+3*fill,3+3*fill,'#fffbe8','#e9d3a6')}
 legs(true)
 if(hen){
 let flap=(1-lie)*(1-eat)*Math.max(0,Math.sin(time*1.7))**8*(.5+.5*Math.sin(time*27))
 puff(4,cy+1-flap*8,11+flap*3,7,upper,low,-.35-flap*.85+Math.sin(time*13)*.23*speed)
 }
 if(cow&&turn>.55){line(-11,cy-6,-10,cy+6,3,'#d84720');puff(-11,cy+8,3,3,'#ffdb4b','#c57012')}
 let neckX=((horse?-18:-14)+lie*4+nod*2)*turn,neckY=cy-(horse?14:hen?10:4)+nod*(horse?29:hen?20:12)+lie*6+speed*Math.sin(stride)*1.4
 if(horse){line(-7*turn,cy,neckX,neckY,13,'#ad562f');line(-4*turn,cy-7,neckX+6,neckY-6,5,'#542a22')}
 c.translate(neckX,neckY)
 c.rotate(-nod*.76+lie*.34+.04*Math.sin(time*2.7))
 if(hen){for(let m=0;m<3;m++)puff(-4+4*m,-9-m%2*2,3.5,4,'#ff4933','#a01c0b');oval(-6,6,3,5,'#c12611')}
 else{
 if(goat)for(let j of [-1,1]){line(j*5,-6,j*6+3,-16,3,'#76503a');line(j*6+3,-16,j*6+6,-19,2,'#b67e53')}
 if(horse)for(let j of [-1,1])puff(j*5,-11,3,6,'#a55230',ink,j*.3)
 if(cow)for(let m of [-1,1])poly7('#ffdf9a',[m*4,-7],[m*10,-15],[m*10,-6])
 puff(-8,-7,5,3,pig?'#ff9b83':dark,ink,.5)
 }
 puff(0,0,hen?9:11,hen?9:11,wool?'#77544a':upper,wool?ink:low)
 if(!hen){
 let ear=.42+.55*Math.pow(Math.max(0,Math.sin(time*4)),10)
 puff(10,-6,6,3.8,pig?upper:dark,pig?low:ink,ear);c.beginPath();c.ellipse(10,-6,4,1.6,ear,0,7);c.fillStyle='#ff9586';c.fill()
 }
 if(wool&&fill>.2)for(let m=-1;m<=1;m++)puff(5*m,-9+Math.abs(m),2+3*fill,1.5+2.5*fill,'#fff5d5',low)
 if(goat){poly7('#945436',[-8,8],[0,9],[-6,18]);oval(3,-2,4,6,'#88502e')}
 if(horse){puff(-3,4,3,8,'#fffada','#ffc88a');puff(-2,-9,7,3,'#663924',ink)}
 if(cow)oval(2,-2,4,6,ink)
 if(hen)poly7('#ef961a',[-8,-2],[-16,2],[-8,4])
 else{puff(-6,6,wool?6:8,5,horse||goat?'#ad7958':wool?'#997164':'#ffb09c',horse||goat||wool?ink:'#d16059');for(let m of [-9,-4])oval(m,6,1.1,1.6,wool?ink:'#8d4035')}
 for(let a of hen?[-3]:[-8,1]){
 if(sleep||time%3.83<.13)line(a-1.6,0,a+1.6,.3,1.3,ink)
 else{oval(a,-1,2.2,3,'#241823');oval(a-.6,-2,.85,1,'white')}
 }
 }
 c.restore()
 let age=t-pose.start
 if(feeding&&age>=0&&age<1.6){
 let r=age/1.6
 c.save();c.translate(u+Math.sin(age*5)*4,v-34*scale-r*36);c.globalAlpha=Math.min(1,(1-r)*3);let f=Math.min(1,r*7)*(1+.12*Math.sin(13*age))
 c.scale(f,f);c.fillStyle='#ff495e';c.strokeStyle='#fff5cf';c.lineWidth=1.5;c.beginPath();c.moveTo(0,7);c.bezierCurveTo(-17,-3,-5,-13,0,-6);c.bezierCurveTo(5,-13,17,-3,0,7);c.fill();c.stroke();oval(-4,-4,1.6,1,'#ffc1b8');c.restore()
 }
 if(sleep){let r=(time*.55)%1;c.save();c.globalAlpha=Math.sin(r*Math.PI);c.fillStyle='white';c.font='bold 14px sans-serif';c.fillText('z',u+6*r,v-27-19*r);c.restore()}
 if(info?.ready){let b=v-50*scale-8-3*Math.sin(t*3+j);puff(u,b,13,13,'#fffbd7','#e7a54c');poly7('#e7a54c',[u-4,b+11],[u+4,b+11],[u,b+17]);c.save();c.font='15px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(['🥛','🍄','🧶','🍼','🧲'][info.i],u,b+1);c.restore()}
 targets.push({obj:hen?henHouse:built(k>=4?14+k:10+k),x:u,y:v,w:53*scale,h:43*scale,beast:info&&info.j!=null?info.j:null,herd:info?.i,pet:k*16+j})
}
const poses7=[]
function flock7(k,o,n,end){
 if(o===picked)return
 let [x,y]=world(o),feeding=left(end)>0,sleep=night()>.68&&!feeding
 if(!inView9(x,y,175))return
 let baby=k!==3&&s.herd[penIndex(o[2])].baby
 if(baby)n++
 for(let j=0;j<n;j++){
 let u=x+(j-(n-1)/2)*(k===3?36:48),v=y+40-Math.abs(u-x)*.28
 if(feeding&&!(typeof trough53==='function'&&trough53(k,u,v))){
 let w=k===3?9:15
 shade(u,v,w+5,6);line(u-w,v,u+w,v,9,'#753e20');line(u-w,v-3,u+w,v-3,7,'#dfa457');line(u-w+1,v-4,u+w-1,v-4,4,k===3?'#ffee72':'#99ce39')
 }
 critter(k,x,y,j,n,feeding,sleep,baby&&j===n-1?.53+.47*clamp(1-left(baby)/120,0,1):1,k===3?null:beastInfo19(penIndex(o[2]),j))
 }
}
function walk7(x,y,p,facing){
 let img=imgs[25];if(!img.naturalWidth)return
 let pace=Math.cos(t*.19),cycle=1.32*61*p*.52
 let lift=Math.abs(pace*Math.sin(cycle))*1.6
 shade(x,y,16,5)
 c.save();c.translate(x,y);if(facing!=null?facing<0:pace>0)c.scale(-1,1)
 for(let m of [1,-1]){
 let foot=4*m+Math.sin(cycle)*m*4.4,h=-2.5-4*Math.max(0,m*Math.cos(cycle))*Math.abs(pace)
 line(m*3,-16-lift,foot,h-2,6,m>0?'#344366':'#466494')
 line(foot-.5,h-3,foot+1,h-3,6.6,'#6886a2')
 puff(foot+1,h,4.1,2.7,'#ad5931','#542a1a')
 }
 c.drawImage(img,0,0,img.naturalWidth,img.naturalHeight*.71,-17,-54-lift,34,38.34)
 c.restore()
}
