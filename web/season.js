// V8 — local daily contracts, craft queues and roadside customers
const artisan=['🍯','🧃','🧣','🧁','🥛','🧲','🐟']
const challenges=[['harvest','Récolter 6 parcelles',6],['sow','Semer 5 parcelles',5],['sell','Vendre 4 produits',4]]
function journal(){
 if(s.daily?.day!==today())s.daily={day:today(),counts:[0,0,0],paid:false}
 return s.daily
}
function dailyAdd(key,n){
 let d=journal(),i=challenges.findIndex(a=>a[0]===key)
 if(i>=0)d.counts[i]=Math.min(challenges[i][2],d.counts[i]+n)
}
function dailyBoard(){
 let d=journal()
 return '<div class="mission"><b>Le défi du jour</b>'+challenges.map((a,i)=>'<div class="row">'+a[1]+'<strong>'+d.counts[i]+' / '+a[2]+'</strong></div>').join('')+btn(d.paid?'Défi terminé':'Recevoir 45 pièces et 15 XP','payDay()',d.paid||challenges.some((a,i)=>d.counts[i]<a[2]))+'</div>'
}
function payDay(){
 let d=journal()
 if(d.paid||challenges.some((a,i)=>d.counts[i]<a[2]))return
 d.paid=true;s.money+=45;closePanel();change('Défi du jour · +45 pièces · +15 XP',15)
}
function swapOrder(i){
 if(left(s.swap||0))return
 let pool=availableGoods().filter(id=>!s.orders.some(o=>o[0]===id))
 let id=pool.find(k=>s.stock[k]>0)??pool[0]
 if(id==null)return
 s.orders[i]=[id,id<3?2:1,(s.orders[i][2]+1)%4]
 s.swap=Date.now()+30000;change('')
}
function cancelLot(m){
 let i=shopIndex(active),a=s.works[i],j=a.jobs[m],r=recipes[i].find(v=>v.id===j?.id)
 if(!r||!m||!left(a.jobs[m-1].end))return
 let count=[0,0]
 for(let [id,n] of r.needs)count[siloIDs11.includes(id)?0:1]+=n
 for(let k=0;k<2;k++)if(used(k)+count[k]>s.caps[k])return panel(k?'stock':'silo')
 for(let [id,n] of r.needs)s.stock[id]+=n
 a.jobs.splice(m,1);for(let q of a.jobs.slice(m))q.end-=r.time*1000
 change('')
}
function queueRow(j,m,a,i){
 let r=recipes[i].find(q=>q.id===j.id),wait=left(j.end),pending=m>0&&left(a.jobs[m-1].end)
 let status=pending?'En attente':wait?'En cours · '+wait+' s':'Prêt à retirer'
 return '<div class="row">'+product(j.id)+'<div>'+j.n+' × '+names[j.id]+'<small>'+status+'</small><progress max="'+r.time+'" value="'+Math.max(0,r.time-wait)+'"></progress></div>'+(pending?btn('Annuler','cancelLot('+m+')'):btn(used(1)+j.n>s.caps[1]?'Grange':'Retirer','takeLot('+m+')',!!wait))+'</div>'
}
function craftSign(i){
 return i<3?photo(i,60):'<span style="font-size:42px">'+(i===3?'🍯':i===4?'🧶':machines18[i-5].sign)+'</span>'
}
function atelier(k,x,y,flip){
 let berry=k===16
 c.save();c.translate(x,y);if(flip)c.scale(-1,1)
 shade(0,0,85,32,.7)
 poly7('#aa5429',[-62,-48],[7,-30],[7,32],[-62,0])
 poly7('#d78f49',[7,32],[62,4],[62,-58],[7,-30])
 for(let i=0;i<8;i++){let a=-58+8.5*i;line(a,-47+i*3.4,a,-2+i*4,7,berry?'#ffe09c':'#f5c485')}
 for(let a of [-43,-10]){let b=a===-43?-27:-12;line(a,b,a,b+18,18,'#8a4121');line(a,b,a,b+16,13,'#433242');line(a,b-4,a,b+23,2,'#ffca73');line(a-7,b+5,a+7,b+10,2,'#ffca73')}
 for(let i=0;i<5;i++){let u=20+i*7;line(u,17-i*3.4,u,-19-i*3.4,6,i%2?'#724232':'#8c5130')}
 line(19,-13,49,-29,3,'#e4974b');line(19,12,49,-4,3,'#e4974b')
 line(18,12,48,-28,3,'#f8b969')
 line(-34,-58,-34,-102,14,'#984228');line(-42,-103,-26,-103,7,'#cf6c40')
 poly7(berry?'#952b44':'#175366',[-70,-47],[-38,-96],[34,-72],[70,-53],[6,-19])
 for(let i=0;i<6;i++){
 let u=-68+i*4.9,v=-46-i*7.6
 line(u,v,u+74,v+26,11,berry?'#9e3046':'#175064');line(u,v-3,u+74,v+23,8,berry?'#e3535d':'#309699')
 for(let j=0;j<6;j++)line(u+j*13,v+j*4.55-6,u+j*13-2,v+j*4.55-2,2,berry?'#ff9290':'#72d3c3')
 }
 line(-39,-94,32,-69,8,berry?'#ff7978':'#70c6cb');line(32,-69,67,-54,5,'#ffca79')
 puff(32,-47,16,16,'#fff4bf','#bb6234');if(berry){
 puff(32,-46,8,9,'#ff6164','#a21734');oval(29,-55,5,2,'#69ac3b');oval(35,-55,5,2,'#69ac3b')
 for(let i=0;i<5;i++)oval(28+3*(i%3),-48+4*Math.floor(i/3),.8,1,'#ffef9f')
 for(let i=0;i<2;i++){
 let u=-58+i*20,v=6+i*10
 shade(u,v,19,7,.6);line(u-10,v-9,u+10,v,13,'#995124')
 for(let j=0;j<7;j++)puff(u-10+3*j,v-14+1.4*j-5*(j%2),4,4,j%3?'#fc4040':'#bcd43c','#913519')
 line(u-12,v-7,u+10,v+3,4,'#e28d3d');line(u-12,v-2,u+10,v+8,4,'#ffbb51')
 }
}else{
 puff(32,-47,10,10,'#78bccd','#2d5987')
 for(let j=-1;j<2;j++)line(24+j*2,-43+j*3,40+j*2,-51+j*3,1.3,'#d7f6eb')
 for(let j=0;j<3;j++){let u=-59+j*16,v=3+j*8;shade(u,v,14,6,.6);puff(u,v-8,10,10,['#ffd866','#fa737c','#9dcdd9'][j],'#a9653a');for(let r=-1;r<2;r++)line(u-5+r*3,v-13,u+2+r*3,v-3,1.4,'#fff8c5')}
}
 c.restore()
}
function machines(){
 for(let i=0;i<s.works.length;i++){
 let o=built(shopKind(i)),a=s.works[i]
 if(!o||o===picked||!a.jobs.length)continue
 let [x,y]=world(o);if(!inView9(x,y,135))continue;let job=a.jobs.find(q=>left(q.end)),done=a.jobs.filter(q=>!left(q.end))
 if(job){
 c.save();c.translate(x+38,y+3);c.rotate(t*2.7)
 for(let j=0;j<8;j++){c.rotate(Math.PI/4);line(0,8,0,13,5,'#844121');line(0,9,0,12,3,'#ffbb39')}
 puff(0,0,11,11,'#ffcd52','#8e3915');oval(0,0,5,5,'#703720');oval(0,0,2,2,'#ffeb95')
 c.restore()
 }
 if(done.length){puff(x-38,y-10,20,20,'#fffbd7','#e7a54c');c.save();c.font='23px sans-serif';c.textAlign='center';let id=done[0].id;if(id>=30)glyph18(id,x-38,y-2);else c.fillText(id>=15?artisan[id-15]:symbols[id-4],x-38,y-2);c.restore()}
 }
}
const soilFX=[]
function soilMotion(){
 for(let i=soilFX.length-1;i>=0;i--){
 let a=soilFX[i],f=(t-a.t)/.55
 if(f>=1){soilFX.splice(i,1);continue}
 c.save();c.globalAlpha=1-f
 if(a.k!=null){
 for(let [dx,dy] of [[-18,0],[0,-9],[18,0],[0,11]]){
 let p=clamp(f*2-.25-dx*a.dir/80,0,1)
 sprite(cropSprite(a.k),a.x+dx,a.y+dy,34-13*p,false,a.dir*p*1.48)
 }
 }
 for(let j=0;j<(s.light?3:12);j++){
 let dx=(rand(j,14)-.5)*(30+f*62),dy=(rand(j,9)-.5)*26-35*f*(1-f)*3
 oval(a.x+dx,a.y+dy,1+f*4,1+f*3,j%2?'#ffcd72':'#a35c2e')
 }
 c.restore()
 }
}
function breeze(){
 if(s.light)return
 if(X-W/2/z<-1250)for(let i=0;i<90;i++){
 let y=(i*41+t*19)%3200-1800
 if(Math.abs(y)<59||Math.abs(y-Y)>H/2/z+10)continue
 let x=-1410+77*Math.sin(y*.007)+rand(i,2)*83-42
 line(x,y,x+8+6*Math.cos(t*2+i),y,1.8,'#ceffffa6')
 }
 for(let o of items){
 if((o[2]!==4&&o[2]!==5)||o===picked)continue
 let [x,y]=world(o)
 if(Math.abs(x-X)>W/2/z+70||Math.abs(y-Y)>H/2/z+135)continue
 let f=(t*.24+rand(x,y))%1
 for(let j=0;j<3;j++){
 let a=t*2+x+j,dx=x+(j-1)*21,dy=y-52-15*(j%2)
 c.save();c.translate(dx,dy);c.rotate(.3*Math.sin(a));line(0,0,6,-3,1,'#578137');oval(7,-4,4,2,'#92c735');oval(4,-1,3,1.8,'#63982a');c.restore()
 }
 c.save();c.globalAlpha=Math.sin(f*Math.PI)*.82
 c.translate(x+16+28*f+6*Math.sin(f*13),y-70+67*f);c.rotate(f*9);oval(0,0,4,2,'#b4d333');c.restore()
 }
}
