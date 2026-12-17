// Port des Aigrettes
const quay11=[-1970,1290], manifests11=[
 [[0,6],[1,4],[3,2]],[[2,2],[4,1],[21,1]],[[12,2],[13,2],[14,2]],[[0,8],[22,1],[23,1]]
]
s.harbor??={voyages:0,round:0,until:0,back:0,loaded:[],tokens:0}
const boat11=s.harbor
function manifest11(){
 let h=boat11
 if(h.until&&Date.now()>=h.until){h.until=0;h.loaded=[];h.round++;save()}
 return manifests11[h.round%manifests11.length]
}
function harborPanel(){
 let h=boat11,goods=manifest11(),wait=left(h.back),remaining=left(h.until)
 let timer=remaining?Math.floor(remaining/60)+' min '+String(remaining%60).padStart(2,'0')+' s':'8 minutes dès la première caisse'
 let html='<div class="voyage"><b>La Mésange</b><small>'+h.voyages+' traversées · '+h.tokens+' jetons du port</small><strong>'+(wait?'Retour dans '+wait+' s':timer)+'</strong></div>'
 if(!wait)html+=goods.map(([id,n],i)=>'<div class="row"><div class="line">'+product(id)+'<div>'+names[id]+'<small>'+s.stock[id]+' / '+n+' en stock</small></div></div>'+btn(h.loaded.includes(i)?'Chargée':'Charger · +'+(n*price[id]+5),'load11('+i+')',h.loaded.includes(i)||s.stock[id]<n)+'</div>').join('')+'<small>Chaque caisse est payée immédiatement. Complète les trois avant la fin pour gagner 30 pièces, 15 XP et un jeton.</small>'
 return html+'<div class="bonus">'+btn('1 jeton · +5 places au silo','token11(0)',!h.tokens)+btn('1 jeton · +5 places en grange','token11(1)',!h.tokens)+'</div>'+btn('Revenir à la ferme','travel(0,-59,1)')
}
function token11(k){if(boat11.tokens>0){boat11.tokens--;s.caps[k]+=5;change('')}}
function load11(i){
 let h=boat11,round=h.round,[id,n]=manifest11()[i]
 if(h.round!==round||left(h.back)||h.loaded.includes(i)||s.stock[id]<n)return panel('port')
 if(!h.until)h.until=Date.now()+480000
 h.loaded.push(i);s.stock[id]-=n;s.money+=n*price[id]+5;progress('sell',n)
 if(h.loaded.length===3){
 h.loaded=[];h.voyages++;h.round++;h.tokens++;h.until=0;h.back=Date.now()+60000;s.money+=30
 closePanel();drop18(1);change('Bon vent ! +30 pièces · +15 XP · +1 jeton',15)
 }else change('')
}
function shore11(){
 if(Y+H/2/z+pad/z<950)return
 c.save();c.translate(...quay11)
 let beach=x=>-160+32*Math.sin(x*.008)+20*Math.sin(x*.024)
 for(let [offset,col] of [[-42,'#87b343'],[-29,'#e1ae62'],[-21,'#ffe19a'],[0,'#ddfff1'],[6,'#65ded1'],[39,'#31c3ca'],[72,'#209dc0']]){
 c.beginPath();for(let x=-6000;x<9500;x+=16)c.lineTo(x,beach(x)+offset)
 c.lineTo(9500,4000);c.lineTo(-6000,4000);c.fillStyle=col;c.fill()
 }
 for(let i=0;i<320;i++){
 let x=rand(i,75)*2600-1300,y=beach(x)+rand(i,8)*730
 line(x,y,x+7+rand(i,5)*14,y,1.8,'#daffff57')
 }
 for(let i=-5;i<6;i++)if(i< -2||i>0)sprite(5,i*72,beach(i*72)-30,100+rand(i,4)*38)
 for(let i=0;i<6;i++)sprite(6,230+i*20,-69+Math.sin(i*4)*10,98)
 // Stone breakwater and striped tower
 c.save();c.translate(272,-57);shade(0,0,96,23,.68)
 oval(0,2,70,19,'#174663');oval(0,-3,67,18,'#80705a');oval(0,-6,67,16,'#c7af86')
 for(let i=0;i<6;i++){
 let v=-i*25,w=39-3*i,d=w-3
 poly7(i%2?'#ca4030':'#fff3cd',[-w,v],[w,v],[d,v-26],[-d,v-26])
 poly7('#521c1745',[w*.43,v],[w,v],[d,v-26],[d*.43,v-26])
 if(i%2===0)line(-4,v-8,-4,v-16,7,'#3b5860')
 }
 for(let i=-2;i<=2;i++)puff(i*22,6+6*Math.cos(i),13,7,"#c0aa8c","#655247")
 line(-29,-151,29,-151,10,'#48343a')
 for(let j of [-1,1])line(j*21,-151,j*21,-179,5,'#473449')
 puff(0,-168,18,14,'#ffffb3','#ffc12a')
 poly7('#c83726',[-33,-179],[0,-202],[33,-179]);oval(0,-202,5,5,'#ffb531');c.restore()
 // Angled planks with mooring posts
 for(let j=0;j<=27;j++){
 let a=-310+j*8,v=-196+j*9
 line(a-43,v+20,a+43,v-20,14,'#653923');line(a-43,v+12,a+43,v-28,12,j%3?'#d38a46':'#e19d56')
 line(a-41,v+8,a+41,v-30,2,'#ffc980')
 if(j%5===0)for(let f of [-1,1])post(a+f*42,v-f*20)
 }
 sprite(2,-203,-157,157);c.restore()
}
function sea11(){
 if(!inView9(...quay11,710))return
 if(boat11.until&&Date.now()>=boat11.until)manifest11()
 c.save();c.translate(...quay11)
 if(!s.light){
 let p=Math.sin(t*.64)*.42
 c.save();c.translate(272,-225);c.rotate(p);let g=c.createLinearGradient(0,0,-445,0);g.addColorStop(0,'#fffebe93');g.addColorStop(1,'#ffdc8100');poly7(g,[0,-6],[-445,-79],[-445,79],[0,6]);c.restore()
 for(let j=0;j<46;j++){let x=rand(j,7)*1100-550+Math.cos(t+j)*8,v=rand(j,9)*455-15;line(x,v,x+13+8*Math.sin(t*2+j),v,2,'#eeffff94')}
 }
 let rem=(boat11.back-Date.now())/1000,d=clamp(Math.min(rem,60-rem)/6,0,1)
 if(d<1){
 c.save();c.translate(72+680*d,51+220*d+Math.sin(t*2)*2);c.globalAlpha=clamp((1-d)*3,0,1)
 if(rem>0&&rem<6)c.scale(-1,1)
 for(let j=0;j<5;j++)knot9(-62-j*14,22+j,38+Math.sin(t*3+j)*6,8,'#d7ffff70')
 c.rotate(.012*Math.sin(t*2));shade(0,25,142,36,.48)
 if(typeof boat53==='function'&&boat53()){c.restore()}else{
 poly7('#183e55',[-136,-24],[145,1],[105,51],[52,58],[-109,23])
 poly7('#d4432e',[-123,4],[58,39],[121,26],[105,51],[52,58],[-109,23])
 poly7('#e5a450',[-136,-24],[-56,-59],[110,-19],[145,1],[64,17])
 line(-133,-23,63,18,7,'#ffebb0');line(64,18,143,1,7,'#ffebb0')
 for(let i=0;i<3;i++){let x=-92+50*i,v=-1+i*10;oval(x,v,10,11,'#081f2c');oval(x,v,6,7,'#92cedd')}
 line(43,-37,43,-123,15,'#974035');line(43,-124,43,-103,17,'#263747')
 poly7('#fff2c8',[20,-8],[20,-85],[84,-72],[84,3]);poly7('#c69e6c',[84,3],[84,-72],[110,-83],[110,-12])
 for(let i=0;i<3;i++)line(31+i*20,-70+i*4,31+i*20,-53+i*4,13,'#22637e')
 line(17,-86,88,-72,9,'#b73729');line(88,-72,112,-84,9,'#842d23')
 for(let i of boat11.loaded){
 let x=-99+i*39,y=-24+i*8;c.fillStyle='#b76727';c.fillRect(x,y-33,35,33)
 for(let j=0;j<4;j++)line(x+2,y-5-j*8,x+32,y-5-j*8,5,'#efaf50')
 line(x+3,y-3,x+32,y-30,4,'#814622')
 }
 line(-20,-26,-20,-147,5,'#6a402b')
 poly7('#f1512d',[-20,-146],[-65,-136+4*Math.sin(t*4)],[-20,-125])
 c.restore()
 }}
 label(0,179,rem>0?'Retour · '+Math.ceil(rem)+' s':'Charger la Mésange · '+boat11.loaded.length+' / 3')
 c.restore()
}
