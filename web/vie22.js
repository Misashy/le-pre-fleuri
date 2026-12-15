// V22 · nouveaux arbres et buissons du verger (kinds 40 à 52, fruits 98 à 110) et nouveaux compagnons.
// Chargé après decor22.js. Les niveaux et durées sont propres au Pré Fleuri.
// [arbre, fruit, niveau, secondes, prix de l’arbre, prix du fruit, forme, couleur du feuillage, couleur du fruit, icône]
const trees22=[
 ['Mûrier','Mûre',5,80,26,9,'bush','#4f8f2e','#2b1530','berry'],
 ['Myrtillier','Myrtille',6,85,28,9,'bush','#5f9a3a','#3d4fa8','berry'],
 ['Cacaoyer','Cabosse de cacao',8,110,40,14,'tree','#3f7f2e','#c9782a','pod'],
 ['Caféier','Café',9,100,38,13,'bush','#2f6a2a','#b0221d','bean'],
 ['Olivier','Olive',10,95,42,12,'tree','#8fa37a','#4f6a2a','olive'],
 ['Oranger','Orange',11,100,44,12,'tree','#3f8f34','#ff8c1a','round'],
 ['Pêcher','Pêche',12,105,46,13,'tree','#5c9e3a','#ffab76','round'],
 ['Bananier','Banane',13,110,50,14,'palm','#5fae3a','#ffe14d','banana'],
 ['Prunier','Prune',14,100,50,14,'tree','#4f8f34','#6a2b6e','round'],
 ['Manguier','Mangue',15,120,55,16,'tree','#2f7a3a','#ffb02e','round'],
 ['Cocotier','Noix de coco',16,130,60,17,'palm','#4f9e3a','#7a4a24','coco'],
 ['Goyavier','Goyave',17,115,58,16,'tree','#5aa03a','#b8d65a','round'],
 ['Grenadier','Grenade',18,120,62,18,'tree','#4f8f34','#c8102e','round']]
const firstTree22=40,firstFruit22=names.length
trees22.forEach(([tree,fruit,l,d,fee,p,,,col],n)=>{
 let k=firstTree22+n,id=firstFruit22+n
 names.push(fruit);price.push(p);siloIDs11.push(id)
 orchard11.push(k);produce11.push(id);dur11.push(d);palette11.push(col)
 extras11[k-27]=tree;fees['prop'+k]=fee
})
while(s.stock.length<names.length)s.stock.push(0)
const tree22=k=>k>=firstTree22&&k<firstTree22+trees22.length?trees22[k-firstTree22]:null
const fruit22=id=>id>=firstFruit22&&id<firstFruit22+trees22.length?trees22[id-firstFruit22]:null

// ---------- Icônes des fruits ----------
function fruitSvg22(id){
 let [,,,,,,,,col,ic]=fruit22(id),S=' stroke="#6b3a14" stroke-width="1.6" stroke-linejoin="round"',g=''
 if(ic==='berry')g=[[14,16],[21,13],[27,18],[17,23],[24,24],[20,30],[12,24]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="4.6" fill="'+col+'"'+S+'/><circle cx="'+(x-1.4)+'" cy="'+(y-1.4)+'" r="1.1" fill="#fff7"/>').join('')+'<path d="M20 8q4-6 10-4q-4 6-10 4Z" fill="#5ca33a"'+S+'/>'
 if(ic==='pod')g='<path d="M20 4q12 6 11 18q-1 14-11 16q-10-2-11-16q-1-12 11-18Z" fill="'+col+'"'+S+'/><path d="M20 5v32M14 9q-3 12 1 26M26 9q3 12-1 26" stroke="#8a4a14" stroke-width="1.2" fill="none"/>'
 if(ic==='bean')g=[[14,18,-30],[25,15,20],[19,27,0]].map(([x,y,r])=>'<ellipse cx="'+x+'" cy="'+y+'" rx="7" ry="5" transform="rotate('+r+' '+x+' '+y+')" fill="#6b3a1e"'+S+'/><path d="M'+(x-4)+' '+y+'q4 2 8 0" transform="rotate('+r+' '+x+' '+y+')" stroke="#3a1e0e" stroke-width="1.4" fill="none"/>').join('')+'<circle cx="29" cy="28" r="4.4" fill="'+col+'"'+S+'/>'
 if(ic==='olive')g='<path d="M8 10q12-8 24 2" stroke="#6b4a1e" stroke-width="2" fill="none"/>'+leaf21(12,12,6,-20,'#8fa37a').replace(K21,S)+[[14,22],[24,20],[19,30]].map(([x,y])=>'<ellipse cx="'+x+'" cy="'+y+'" rx="4.6" ry="6" fill="'+col+'"'+S+'/><circle cx="'+(x-1.5)+'" cy="'+(y-2)+'" r="1.1" fill="#fff6"/>').join('')
 if(ic==='round')g='<circle cx="20" cy="23" r="13" fill="'+col+'"'+S+'/><circle cx="15" cy="18" r="3.4" fill="#fff6"/><path d="M20 10q1-5 4-6" stroke="#6b4a1e" stroke-width="2.4" fill="none"/>'+leaf21(26,8,6,-15,'#5ca33a').replace(K21,S)+(id===firstFruit22+12?'<path d="M16 10l4 4 4-4" fill="#c8102e"'+S+'/>':'')
 if(ic==='banana')g=[0,1,2].map(i=>'<path d="M'+(10+i*5)+' 8q-6 18 8 28q10 3 14-2q-14-6-15-26Z" fill="'+col+'"'+S+'/>').join('')+'<path d="M12 6h14" stroke="#6b4a1e" stroke-width="3"/>'
 if(ic==='coco')g='<circle cx="20" cy="22" r="14" fill="'+col+'"'+S+'/><path d="M10 14q10-8 20 0" stroke="#4a2a12" stroke-width="2" fill="none"/><circle cx="16" cy="18" r="1.8" fill="#3a1e0e"/><circle cx="22" cy="17" r="1.8" fill="#3a1e0e"/><circle cx="19" cy="23" r="1.8" fill="#3a1e0e"/>'
 return '<svg class="icon" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">'+g+'</svg>'
}
const fruitPics22={}
trees22.forEach((_,n)=>{let id=firstFruit22+n,img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(fruitSvg22(id).replace('class="icon" ','width="80" height="80" '));fruitPics22[id]=img})
const art0_22=art18
art18=function(id){return fruit22(id)?fruitSvg22(id).replace('class="icon"','class="icon" style="width:36px;height:36px"'):art0_22(id)}
const glyph0_22=glyph18
glyph18=function(id,x,y){let img=fruitPics22[id];if(img&&img.complete&&img.naturalWidth)return c.drawImage(img,x-13,y-21,26,26);return glyph0_22(id,x,y)}

// ---------- Dessin des nouveaux arbres ----------
const plant0_22=plant11
plant11=function(o,x,y){
 let tr=tree22(o[2]);if(!tr)return plant0_22(o,x,y)
 let [,,,,,,shape,leaf,col]=tr,stage=stage11(o),dry=stage===3
 c.save();c.translate(x,y)
 if(shape==='palm'){
  shade(0,0,36,13,.6)
  c.strokeStyle='#8a5a2e';c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(10,-40,4,-86);c.stroke()
  for(let k=0;k<6;k++){c.strokeStyle='#6b4420';c.lineWidth=1.4;c.beginPath();c.moveTo(-4+k*.6,-10-k*13);c.lineTo(8+k*.4,-12-k*13);c.stroke()}
  for(let k=0;k<7;k++){
   let a=-Math.PI+k*Math.PI/6+.1*Math.sin(t+k),ex=4+Math.cos(a)*48,ey=-86+Math.sin(a)*22+18
   c.strokeStyle=dry?'#b39541':k%2?'#5fae3a':leaf;c.lineWidth=8;c.beginPath();c.moveTo(4,-86);c.quadraticCurveTo(4+Math.cos(a)*26,-98,ex,ey);c.stroke()
  }
  if(stage===1||stage===2)for(let k=0;k<(tr[9]==='banana'?3:4);k++){
   let u=-6+k*6,v=-76+(k%2)*5
   if(tr[9]==='banana')for(let m=0;m<4;m++)puff(u+m*2-3,v+m*3,3,6,stage===1?'#a8d65a':col,'#a8862a',.5)
   else puff(u,v,7,7,stage===1?'#7ab342':col,'#3a2410')
  }
  if(stage===0)for(let k=0;k<5;k++)oval(-8+k*4,-78+(k%2)*4,2.6,2.6,'#fff8df')
 }else{
  let bush=shape==='bush'
  if(bush)c.scale(.92,.66)
  shade(0,0,48,17,.6)
  if(!bush){for(let j of [-1,1]){line(0,-4,j*18,-39,8,'#703b24');line(0,-6,j*17,-40,4,'#a85b32')};line(0,0,0,-52,11,o[2]===44?'#8a7a64':'#693b23')}
  else line(0,0,0,-22,8,'#693b23')
  for(let j=0;j<20;j++){
   let a=j*2.39,r=32*Math.sqrt(1-j/21),u=r*Math.cos(a)*(bush?1.15:1),v=(bush?-30:-48)+r*.8*Math.sin(a)-j*.8
   puff(u,v,14,14,dry?'#b39541':j%2?leaf:'#6aa739',dry?'#795325':'#2f5d1d')
  }
  for(let j=0;j<16;j++){
   let a=j*2.39,r=34*Math.sqrt(1-j/17),u=r*Math.cos(a)*(bush?1.15:1),v=(bush?-34:-53)+r*.82*Math.sin(a)
   if(stage===0){for(let m=0;m<5;m++)oval(u+3*Math.sin(m*1.257),v+3*Math.cos(m*1.257),2.4,2.4,o[2]===46||o[2]===52?'#ffc6d8':'#fff8df');oval(u,v,1.8,1.8,'#fcc129')}
   if(stage===1||stage===2){
    let big=tr[9]==='pod'?1.7:tr[9]==='round'?1.15:tr[9]==='olive'?.8:.75,sz=(stage===1?2.6:4.6)*big
    if(tr[9]==='pod')puff(u,v,sz*.7,sz*1.2,stage===1?'#a8d65a':col,'#6b3a14')
    else puff(u,v,sz,sz,stage===1?'#bedc41':col,stage===1?'#6c9421':'#3a1e10')
    oval(u-1,v-1.6,1.1,.8,'#fffac9')
   }
  }
 }
 c.restore()
 if(stage===3)label(x,y-80,'Tailler')
}

// ---------- Verger : catalogue par niveau ----------
function orchardPanel19(){
 let lv=levelNow(),old=[4,27,28,29,30,31].map((k,i)=>{
  let id=i?'prop'+k:'tree'
  return '<button class="part" onclick="edit(\''+id+'\')" '+(fees[id]>s.money?'disabled':'')+'><span>'+(i&&i<5?icon11(24+i):i?'🦆':'🍎')+'</span><b>'+(i?extras11[i-1]:'Pommier')+'</b><small>'+fees[id]+' pièces</small></button>'
 })
 let fresh=trees22.map(([tree,fruit,l,d,fee],n)=>{
  let k=firstTree22+n,lock=lv<l
  return '<button class="part'+(lock?' locked18':'')+'" onclick="edit(\'prop'+k+'\')" '+(lock||fee>s.money?'disabled':'')+'><span>'+product(firstFruit22+n)+'</span><b>'+tree+'</b><small>'+(lock?'🔒 Niveau '+l:fee+' pièces · '+fruit.toLowerCase())+'</small></button>'
 })
 return '<p>Choisis un emplacement libre. Les arbres donnent deux fruits par récolte. Après trois récoltes, touche la plante pour la tailler.</p><div class="catalog">'+old.concat(fresh).join('')+'</div><small>La ruche produit du miel, plus vite près des fleurs. Donne 1 aliment pour poules aux canards pour obtenir 2 œufs de cane en 30 s.</small>'
}
const unlockCards0_22=unlockCards19
unlockCards19=function(l){return [...unlockCards0_22(l),...trees22.map((tr,n)=>tr[2]===l?{name:tr[0],pic:product(firstFruit22+n)}:null).filter(Boolean)]}
const unlocks0_22=unlocks18
unlocks18=function(l){return [...unlocks0_22(l),...trees22.filter(tr=>tr[2]===l).map(tr=>tr[0])]}
const goods0_22=availableGoods
availableGoods=function(){let ids=goods0_22();trees22.forEach((_,n)=>{if(items.some(o=>o[2]===firstTree22+n))ids.push(firstFruit22+n)});return ids}

// ---------- Nouveaux compagnons ----------
// [nom, emoji, niveau, prix, type de dessin, couleur, couleur 2]
const pets22=[
 ['Âne','🫏',3,60,'donkey','#9a9188','#e9e2d6'],
 ['Lapin','🐰',2,30,'rabbit','#f4efe6','#ffb3c1'],
 ['Cochon d’Inde','🐹',2,25,'guinea','#d08a3a','#ffffff'],
 ['Alpaga','🦙',6,90,'alpaca','#f3e3c4','#c9a46a'],
 ['Paon','🦚',8,110,'peacock','#1f6fb8','#2fa86a'],
 ['Flamant rose','🦩',7,95,'flamingo','#ff8fb1','#2b2b2b'],
 ['Cygne','🦢',5,70,'swan','#ffffff','#ff8a1c'],
 ['Cacatoès','🦜',9,100,'cockatoo','#ffffff','#ffd21f'],
 ['Toucan','🐦',10,105,'toucan','#1d1d1d','#ff9a1a'],
 ['Héron','🐦',6,80,'heron','#a9b6c2','#f2d04a'],
 ['Pélican','🐦',11,115,'pelican','#f7f4ee','#f0b43a'],
 ['Ara','🦜',12,125,'macaw','#e5262e','#1f7bd8']]
s.pets22??=pets22.map(()=>0)
while(s.pets22.length<pets22.length)s.pets22.push(0)
function den22(){
 // Une case libre de la ferme, loin des bâtiments, avec une case libre devant
 let free=(i,j)=>inside(i,j)&&!(Math.abs(i+2)<=0&&j>=1)&&!items.some(o=>Math.max(Math.abs(o[0]+placeOffset(o)-i),Math.abs(o[1]+placeOffset(o)-j))<=size(o)+(o[2]===8?0:.5))
 let list=[]
 for(let i=b[0];i<=b[1];i++)for(let j=b[2];j<=b[3];j++)if(free(i,j)&&free(i+1,j)&&free(i,j+1))list.push([i,j])
 if(!list.length)for(let i=b[0];i<=b[1];i++)for(let j=b[2];j<=b[3];j++)if(free(i,j))list.push([i,j])
 return list[Math.floor(Math.random()*list.length)]||[0,3]
}
function adopt22(n){
 let [name,,l,cost]=pets22[n]
 if(s.pets22[n]||s.money<cost||levelNow()<l)return
 s.money-=cost;s.pets22[n]=den22();closePanel();change(name+' arrive à la ferme !',8)
}
function palsPanel19(){
 let lv=levelNow()
 return '<p>Les compagnons se promènent dans la ferme et lui donnent de la vie.</p>'+
  [['Chien','🐶'],['Chat','🐱']].map(([n,e],i)=>'<div class="row"><div class="line"><span style="font-size:38px">'+e+'</span><div>'+n+'<small>'+(s.pals[i]?'Vit à la ferme':'25 pièces')+'</small></div></div>'+btn(s.pals[i]?'Adopté':'Adopter · 25 pièces','adopt11('+i+')',s.pals[i]||s.money<25)+'</div>').join('')+
  pets22.map(([name,e,l,cost],n)=>{
   let has=!!s.pets22[n],lock=lv<l
   return '<div class="row'+(lock?' locked18':'')+'"><div class="line"><span style="font-size:38px">'+e+'</span><div>'+name+'<small>'+(has?'Vit à la ferme':lock?'🔒 Niveau '+l:cost+' pièces')+'</small></div></div>'+(lock?'':btn(has?'Adopté':'Adopter · '+cost+' pièces','adopt22('+n+')',has||s.money<cost))+'</div>'
  }).join('')
}
// Dessin
function pet22(n,x,y,walk,dir){
 let [,,,,type,a,b2]=pets22[n],step=Math.sin(walk*9),bob=Math.abs(step)*1.5
 c.save();c.translate(x,y);c.scale(dir*1.45,1.45)
 const legs=(xs,len,col,w=3)=>{for(let k=0;k<xs.length;k++)line(xs[k],-len,xs[k]+(k%2?step:-step)*2,0,w,col)}
 if(type==='donkey'||type==='alpaca'){
  let al=type==='alpaca'
  shade(0,0,20,6,.5);legs([-9,-5,6,10],13,al?'#d9c49a':'#6d655d',4)
  puff(0,-18-bob,15,9,a,al?'#b89a6a':'#6d655d')
  if(al)for(let k=0;k<6;k++)puff(-10+k*4,-24-bob,4,4,'#fff6e6','#d8c39a')
  line(10,-22-bob,15,al?-42:-34,al?7:6,a);puff(17,(al?-44:-35)-bob,7,5,a,al?'#b89a6a':'#5d564f')
  oval(23,(al?-43:-34)-bob,3,2.4,b2);oval(18,(al?-46:-37)-bob,1.2,1.2,'#1d1410')
  for(let e of [-2,2])line(15+e,(al?-48:-38)-bob,14+e*2,(al?-54:-50)-bob,3,al?a:'#8a8178')
  if(!al)line(-14,-20,-18,-12,2,'#4a423b')
 }
 if(type==='rabbit'||type==='guinea'){
  let hop=type==='rabbit'?Math.abs(Math.sin(walk*6))*6:bob
  shade(0,0,10,4,.5)
  puff(0,-6-hop,type==='rabbit'?9:10,type==='rabbit'?7:6,a,'#b9b0a4')
  if(type==='guinea'){puff(-3,-7-hop,4,3,b2,'#d9d0c4');oval(8,-7-hop,1.2,1.2,'#1d1410');oval(10,-5-hop,1.6,1,'#e98a8a')}
  else{puff(7,-11-hop,5,4.5,a,'#b9b0a4');for(let e of [-1.5,1.5])puff(6+e,-20-hop,1.8,5.5,a,'#b9b0a4');oval(9,-12-hop,1,1,'#1d1410');oval(11,-10-hop,1.2,.9,b2);puff(-8,-7-hop,2.6,2.6,'#ffffff','#ddd')}
 }
 const bird=(body,neck,legLen,beak,tail)=>{
  shade(0,0,10,4,.5)
  if(legLen)legs([-2,2],legLen,'#c4673a',1.6)
  let by=-legLen-6-bob
  if(tail)tail(by)
  puff(0,by,body[0],body[1],a,body[2]||'#999')
  line(3,by-2,6,by-2-neck,3.4,a);puff(7,by-4-neck,4,3.6,a,body[2]||'#999')
  oval(8.5,by-5-neck,.9,.9,'#1d1410')
  beak(10,by-4-neck)
 }
 if(type==='peacock')bird([9,6,'#16507f'],8,9,(u,v)=>poly7('#c9a43a',[u,v-1],[u+4,v],[u,v+1]),by=>{for(let k=0;k<9;k++){let t2=-2.6+k*.24;line(-4,by,-4+Math.cos(t2)*20,by+Math.sin(t2)*20,4,k%2?b2:'#1f8f8a');oval(-4+Math.cos(t2)*19,by+Math.sin(t2)*19,2.2,2.2,'#ffd23f')}})
 if(type==='flamingo'){shade(0,0,8,3,.5);line(0,-4,0,-24,1.6,'#e27a96');line(0,-14,3,-18,1.4,'#e27a96');puff(0,-28-bob,8,5,a,'#d9607f');c.strokeStyle=a;c.lineWidth=2.6;c.beginPath();c.moveTo(5,-29-bob);c.quadraticCurveTo(12,-38,7,-46-bob);c.stroke();puff(8,-47-bob,3,2.6,a,'#d9607f');poly7(b2,[10,-47-bob],[13,-44-bob],[10,-45-bob]);oval(8,-48-bob,.8,.8,'#1d1410')}
 if(type==='swan'){shade(0,0,12,4,.5);puff(0,-6-bob*.3,11,6,a,'#cfd6dc');c.strokeStyle=a;c.lineWidth=3.4;c.beginPath();c.moveTo(7,-8);c.quadraticCurveTo(13,-14,9,-22);c.stroke();puff(10,-23,3.2,2.8,a,'#cfd6dc');poly7(b2,[12,-23],[16,-21],[12,-21]);oval(10,-24,.8,.8,'#1d1410')}
 if(type==='cockatoo')bird([6,7,'#d9d9d9'],3,5,(u,v)=>poly7('#3a3a3a',[u,v-1.5],[u+3,v+1],[u,v+1]),by=>{for(let k=0;k<3;k++)line(6,by-12,4+k*2,by-20-k,2.4,b2)})
 if(type==='toucan')bird([6,7,'#000'],3,5,(u,v)=>{poly7(b2,[u-1,v-2],[u+10,v],[u-1,v+2]);line(u,v,u+8,v,1,'#d9480f')},null)
 if(type==='heron')bird([7,5,'#7d8a96'],12,16,(u,v)=>poly7(b2,[u,v-1],[u+8,v],[u,v+1]),null)
 if(type==='pelican')bird([9,7,'#cfcac0'],6,6,(u,v)=>{poly7(b2,[u-1,v-2],[u+11,v],[u-1,v+1]);puff(u+4,v+3,5,3,'#f7c35a','#c88a2a')},null)
 if(type==='macaw')bird([6,7,'#9a1a20'],3,5,(u,v)=>poly7('#e9e2d6',[u,v-2],[u+3,v+1],[u,v+1]),by=>{line(-4,by,-16,by+8,4,b2);line(-4,by+1,-15,by+10,3,'#ffd21f')})
 c.restore()
}
const life0_22=life11
life11=function(){
 life0_22()
 if(s.light&&Math.floor(t*4)%2)return
 s.pets22.forEach((p,n)=>{
  if(!p)return
  let ph=t*(.12+n*.013)+n*1.7,go=(Math.sin(ph)+1)/2,moving=Math.abs(Math.cos(ph))>.25
  let [x0,y0]=iso(p[0],p[1]),[x1,y1]=iso(p[0]+.9,p[1]+(n%2?.9:0)),x=x0+(x1-x0)*go,y=y0+(y1-y0)*go
  if(!inView9(x,y,60))return
  pet22(n,x,y,moving?t:0,Math.cos(ph)*((x1-x0)||1)>0?1:-1)
 })
}
