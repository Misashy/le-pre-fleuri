const people15=[
 ['Lou','Bistrot du pont','#286c99','#55362b','#ffc88f','J’ai promis du poisson frais aux habitués du pont. Tu peux m’aider pour le service ?','À l’étang, touche l’eau puis attends que le bouchon plonge.',[116,-64,14,148]],
 ['Malo','Épicerie du moulin','#387052','#442a21','#bf744c','Le moulin ouvre tôt demain. Il me manque de quoi remplir les paniers des meuniers.','Glisse sur les champs mûrs pour récolter. Le moulin transforme quatre blés en farine.',[217,43,2,154]],
 ['Rose','Fleurs et verger','#b34465','#833b27','#ffc095','Je prépare des corbeilles de fruits et de fleurs pour la place. Tu me gardes ta plus belle récolte ?','Plante un pommier dans Aménager. Tu peux semer les fraises directement au champ.',[-161,103,15,128]],
 ['Nina','Boulangerie','#b45827','#61311f','#eb9d6d','Le four est chaud ! Si tu m’apportes ces ingrédients, je peux encore lancer une fournée.','Sème le blé gratuitement. Pour les œufs, donne de l’aliment pour poules, fabriqué à la fabrique d’aliments.',[-211,-16,13,142]]
]
requests10.push(['Nina · Le fournil',[[[0,2]],[[0,3],[3,1]],[[4,1],[6,1]],[[0,4],[13,1]]]])
if(s.pond.orders.length===3)s.pond.orders.push(0)
s.visit15??=[0,0]
let who15=0,local15=false,hits15=[]
const levels15=[0,1,3,6,10],titles15=['Nouvelle rencontre','Voisinage','Amitié','Complicité','Amitié fidèle']
const rank15=i=>levels15.filter(v=>s.pond.orders[i]>=v).length-1
const total15=()=>s.pond.orders.reduce((a,b)=>a+b,0)
const guest15=()=>s.visit15[1]>Date.now()?s.visit15[0]:Math.floor(Date.now()/120000)%4
function terms10(i){
 let n=s.pond.orders[i],list=requests10[i][1],goods=list[n%list.length],bonus=(n+1)%3===0?25:0
 let loyalty=rank15(i)*3,visit=local15&&i===who15?5:0
 let amount=goods.reduce((sum,[id,q])=>sum+q*price[id],12+bonus+loyalty+visit)
 return {n,goods,amount,bonus,loyalty,visit,ready:goods.every(([id,q])=>s.stock[id]>=q)}
}
function supply10(i,expected){
 let {n,goods,amount,ready}=terms10(i)
 if(!ready||expected!==n)return
 let old=rank15(i)
 for(let [id,q] of goods){s.stock[id]-=q;progress('sell',q)}
 s.pond.orders[i]++;s.money+=amount;progress('order')
 who15=i;local15=false
 let festival=total15()%8===0
 if(festival){s.money+=40;s.party15=Date.now()+180000}
 receipt15={i,amount,festival,up:rank15(i)>old};drop18(.5)
 mode='thanks15';change('',8)
}
let receipt15
function portrait15(i){return '<canvas class="face15" width="136" height="136" data-face="'+i+'" aria-hidden="true"></canvas>'}
function portraits15(){
 let old=c
 try{document.querySelectorAll('.face15').forEach(el=>{
  c=el.getContext('2d');c.translate(66,162);c.scale(3.2,3.2);person15(+el.dataset.face,0,false,true)
 })}finally{c=old}
}
function bond15(i){
 let r=rank15(i),n=s.pond.orders[i]
 return '<div class="bond15"><b>'+titles15[r]+'</b> · '+n+' livraison'+(n<=1?'':'s')+'<div>'+levels15.slice(1).map((v,j)=>'<span class="'+(r>j?'full15':'')+'">♥</span>').join('')+'</div><small>'+(r===4?'Bonus maximal de 12 pièces par panier':'À '+levels15[r+1]+' livraison'+(r?'s':'')+', bonus de '+(r+1)*3+' pièces par panier')+'</small></div>'
}
function meet15(i,local=false){
 who15=i;local15=local;panel('talk15')
}
function dialog15(){
 let i=who15,[name,shop,,,,intro,hint]=people15[i],{n,goods,amount,ready,bonus,loyalty,visit,charm}=terms10(i)
 let greeting=n?['Quel plaisir de te revoir ! ','Justement, je pensais à toi. ','Merci pour le dernier panier ! '][n%3]:''
 return '<div class="speech15">'+portrait15(i)+'<div><b>'+shop+'</b><p>« '+greeting+intro+' »</p></div></div>'+
 '<div class="mission"><b>Panier de '+name+'</b>'+goods.map(([id,q])=>'<div class="line goods15">'+product(id)+names[id]+'<b class="'+(s.stock[id]>=q?'yes15':'no15')+'">'+s.stock[id]+' / '+q+'</b></div>').join('')+
 '<small>+8 XP'+(bonus?' · série +25':'')+(loyalty?' · amitié +'+loyalty:'')+(visit?' · visite +5':'')+(charm?' · charme +'+charm:'')+(visit||loyalty||bonus||charm?' · bonus inclus':'')+'</small>'+
 btn('Livrer · '+amount+' pièces','supply10('+i+','+n+')',!ready)+(!ready?'<small>'+hint+'</small>':'')+'</div>'+bond15(i)+
 '<div class="actions15">'+(visit?'':btn('Inviter à la ferme','invite15('+i+')'))+btn('Village','go15()')+btn('Tous les paniers',"panel('orders10')")+'</div>'
}
function invite15(i){
 s.visit15=[i,Date.now()+90000];save()
 travel(-182,12,1.22);note(people15[i][0]+' vient te voir près du camion · 90 s')
}
function thanks15(){
 let {i,amount,festival,up}=receipt15
 return '<div class="speech15">'+portrait15(i)+'<p>« '+['Le service peut commencer, merci !','Mes étagères sont pleines !','Ces couleurs vont illuminer la place !','Une bonne odeur de pain va bientôt réveiller tout le village !'][i]+' »</p></div><div class="mission">+'+amount+' pièces · +8 XP'+(festival?'<p>Fête de la place · +40 pièces<br>Les festivités durent 3 minutes !</p>':'')+(up?'<p>Nouvelle récompense d’amitié !</p>':'')+'</div>'+bond15(i)+'<div class="actions15">'+btn('Prochain panier','meet15('+i+')')+btn('Voir la place','go15()')+btn('Terminer','closePanel()')+'</div>'
}
function board10(){
 local15=false
 let n=total15()%8
 return '<div class="fair15"><b>Fête de la place · '+n+' / 8</b><progress value="'+n+'" max="8"></progress><small>+40 pièces tous les 8 paniers livrés au village. Chaque habitant ajoute 25 pièces tous les trois paniers.</small></div>'+
 people15.map(([name,shop],i)=>{
 let {amount,goods,ready}=terms10(i)
 return '<button class="resident15" onclick="meet15('+i+')">'+portrait15(i)+'<span><b>'+name+'</b> · '+shop+'<small>'+goods.map(([id,q])=>q+' × '+names[id]).join(' · ')+'</small><small>'+titles15[rank15(i)]+'</small></span><strong class="'+(ready?'yes15':'')+'">'+(ready?'Prêt<br>':'')+amount+' 🪙</strong></button>'
 }).join('')+'<div class="actions15">'+btn('Voir le village','go15()')+btn('Ma ferme','travel(0,-59,1)')+'</div>'
}
function go15(){travel(...town9,1)}
function person15(i,pace,waving=false,portrait=false){
 let [,,coat,hair,skin]=people15[i],ink='#512e24'
 c.save()
 if(!portrait){
  for(let m of [-1,1]){
   let x=m*(3+pace*4),v=-2-Math.max(0,pace*m)*4
   line(m*3,-15,x,v,5,'#3d4a60');puff(x+1,v,4,2.4,'#81452c','#47291c')
  }
  c.translate(0,-Math.abs(pace)*2)
 }
 puff(0,-20,10,12,coat,ink)
 if(i===3||i===2)poly7(i===2?'#ffcdab':'#fff4cd',[-4,-25],[6,-25],[9,-11],[-7,-11])
 line(-5,-27,6,-25,3,i===0?'#ffc333':'#fff0c1')
 for(let m of [-1,1]){
  let x=m*9-pace*m*4,y=-14
  if(waving&&m===1){x=15+2*Math.sin(t*7);y=-31+2*Math.cos(t*7)}
  line(m*7,-23,x,y,5,coat);oval(x,y,2.8,2.8,skin)
 }
 puff(-1,-35,12.5,12,hair,ink)
 puff(2,-33,11,10,skin,'#a45437')
 oval(-8,-33,3,3,skin)
 for(let m of [-1,1]){
  let a=3+m*4
  if(!portrait&&(t+i*1.7)%4<.13)line(a-1,-34,a+1,-34,1.1,ink)
  else{oval(a,-34,1.5,2,'#382423');oval(a+.45,-34.6,.5,.7,'white')}
  oval(a+m*2,-30.8,1.9,1,'#e3816666')
 }
 line(1,-29,3,-28,1.2,ink);line(3,-28,5,-29,1.2,ink)
 puff(-2,-42,11,4,hair,ink,-.18)
 if(i===3){
  for(let n=-1;n<=1;n++)puff(n*7,-47+Math.abs(n)*2,7,7,'white','#dec9ae')
  line(-9,-42,10,-42,5,'#fff9e9')
 }else if(i===2){
  puff(-10,-40,6,7,hair,ink)
  for(let n=0;n<5;n++)oval(-8+3*Math.sin(n*1.257),-41+3*Math.cos(n*1.257),2,2,'#fff0e8')
  oval(-8,-41,2,2,'#ffb20e')
 }else if(i===0){
  puff(0,-44,12,6,'#4289b0','#143f69');line(-4,-41,14,-41,3,coat)
 }else{
  puff(-1,-45,10,6,'#ffcc58','#a85013');puff(1,-41,15,3,'#ffda78','#ae5722')
  for(let j of [-1,7]){c.beginPath();c.arc(j,-34,3.4,0,6.29);c.strokeStyle=ink;c.lineWidth=.9;c.stroke()}
 }
 c.restore()
}
function square15(){
 for(let n=0;n<3;n++)for(let j=0;j<48;j++){
  let a=(j+n%2*.5)*Math.PI/24,r=88+16*n
  line(8+r*Math.cos(a),30+r*.47*Math.sin(a),8+r*Math.cos(a+.105),30+r*.47*Math.sin(a+.105),6,n===1?'#e1a765':'#ffe0a4')
 }
 for(let [,,color,,,,,[x,y,k,w]] of people15){
  shade(x,y-w*.15,w*.58,w*.18,.58);sprite(k,x,y,w)
  if(k===15){
   for(let j=0;j<5;j++){
    let u=x-46+j*20,v=y-8+5*Math.sin(j)
    puff(u,v,10,7,'#bd6637','#8d391e')
    for(let n=0;n<8;n++){let a=u+Math.cos(n*2.39)*7,b=v-10+4*Math.sin(n*2.39);line(u,v-3,a,b,1.3,'#48813c');oval(a,b,3.8,3.5,['#ff5971','#ffe239','#faf5ff'][j%3])}
   }
  }
  if(k===14){
   for(let j of [-1,1]){
    let u=x+j*28,v=y+13
    shade(u,v,22,6);line(u,v,u,v-14,4,'#74401d')
    oval(u,v-15,17,7,'#fffada');line(u,v-14,u,v-43,2,'#9b682f')
    for(let n=-2;n<=2;n++)poly7(n%2?'#fff5d5':color,[u,v-48],[u+n*9-4.5,v-32+Math.abs(n)*-2],[u+n*9+4.5,v-32+Math.abs(n)*-2])
   }
  }
 }
 if(!(typeof on53==='function'&&on53()))for(let j of [-1,1]){
  let x=j*92,y=125
  shade(x,y,33,8)
  for(let m of [-1,1])line(x+19*m,y,x+19*m,y-17,4,'#653521')
  for(let n of [0,1,3])line(x-24,y-6-n*4,x+24,y-6-n*4,4,n===1?'#f4b65d':'#ac5c2a')
  flowers(x+j*35,y,7)
 }
 if(!(typeof on53==='function'&&on53()))for(let [x,y] of [[-278,12],[284,10],[-78,128],[78,128]]){
  shade(x,y,14,4);line(x,y,x,y-54,5,'#4e4731')
  puff(x,y-53,7,10,'#fff9a6','#f6a538');line(x-7,y-63,x+7,y-63,4,'#494c3a')
  oval(x,y-66,4,3,'#644736')
 }
}
function bunting15(){
 if(typeof place57==='function'&&place57())return
 for(let m of [-1,1]){
  let last=[m*267,-109]
  for(let n=1;n<=13;n++){
   let x=m*(267-n*15),y=-109-n*5+19*Math.sin(Math.PI*n/13)
   line(...last,x,y,1.6,'#755136')
   poly7(['#fb6151','#ffdc6b','#49afa8','#fff5d8'][n%4],last,[x,y],[(x+last[0])/2+Math.sin(t*2+n)*2,y+13])
   last=[x,y]
  }
 }
}
function walk15(i,x,y,speed,dir,local=false){
 shade(x,y,16,5,.64)
 c.save();c.translate(x,y);c.scale(dir,1);person15(i,speed,!speed);c.restore()
 let ready=terms10(i).ready,visitor=local&&z>.68
 let v=y-70,w=label(x,v,visitor?people15[i][0]+' · +5':ready?'✓':'…',ready?'#ccff9f':'#fff7db')
 hits15.push({x:x+(local?0:town9[0]),y:y+(local?0:town9[1]),w:Math.max(w,44/z),i,local})
}
function animateTown15(){
 bunting15()
 if(!(typeof place57==='function'&&place57()))for(let n=0;n<5;n++){
  let a=t*1.9+n*.2,p=a%1
  oval(8+(n-2)*12*p,-23-53*p*(1-p)+22*p,2,2.4,'#efffff')
 }
 if(night()>.3)for(let [x,y] of [[-278,12],[284,10],[-78,128],[78,128]]){
  let g=c.createRadialGradient(x,y-53,1,x,y-53,42);g.addColorStop(0,'#ffec8ee8');g.addColorStop(1,'#ffb63100');oval(x,y-53,43,43,g)
 }
 let routes=[[119,-22,78,38],[202,77,104,89],[-89,95,-32,122],[-130,-4,-74,19]]
 let list=[]
 routes.forEach(([a,b,d,e],i)=>{
  if(i===guest15())return
  let v=(t/(14+i)+i*.24)%1,f=clamp((v% .5-.08)/.31,0,1),p=f*f*(3-2*f),back=v>=.5
  if(back)p=1-p
  list.push([i,a+(d-a)*p,b+(e-b)*p,f>0&&f<1?Math.sin(p*32):0,(back?-1:1)*Math.sign(d-a)])
 })
 list.sort((a,b)=>a[2]-b[2]).forEach(args=>walk15(...args))
 if(z>.94){
  for(let [i,[name,,,,,,,[x,y,k,w]]] of people15.entries()){
   let v=i===2?y-49:y-w*.85-10
   if(i===2)x-=38
   let width=label(x,v,name,'#fff1c1')
   hits15.push({x:x+town9[0],y:v+town9[1]+70,w:width,i,local:false,sign:true})
  }
 }
 let party=s.party15>Date.now()
 if(party&&!s.light){
  for(let n=0;n<65;n++){
   let f=(rand(n,8)+t*.19)%1,x=rand(n,9)*500-250+Math.sin(t*3+n)*18,y=f*270-145
   line(x,y,x+Math.sin(t*7+n)*4,y+3,2.7,['#ff5270','#ffe74d','#56b7ed','#fff6ae'][n%4])
  }
 }
 label(0,164,party?'Fête de la place !':'Paniers livrés · '+total15(),party?'#fcdb78':'#ffefbe')
}
function farmGuest15(){
 if(viewing17||tool||!inView9(-190,4,250))return
 let i=guest15(),f=(t%22)/22,u=clamp((f<.5?f:1-f)*3.2,0,1),p=u*u*(3-2*u)
 let [x,y]=iso(-2.01,3.2-1.6*p)
 walk15(i,x,y,u>0&&u<1?Math.sin(p*36):0,f<.5?1:-1,true)
}
function hit15(x,y){
 let h=hits15.slice().reverse().find(a=>Math.abs(x-a.x)<a.w/2&&Math.abs(y-a.y+70)<22/z)
 if(!h)h=hits15.find(a=>!a.sign&&Math.abs(x-a.x)<Math.max(17,19/z)&&y<a.y+3&&y>a.y-52)
 if(h)return h
 if(Math.abs(x-town9[0])<92/z&&Math.abs(y-town9[1]-164)<21/z)return {board:true}
 let i=people15.findIndex(([,,,,,,,[u,v,k,w]])=>Math.abs(x-town9[0]-u)<w*.45&&y-town9[1]<=v&&y-town9[1]>v-w*.87)
 if(i>=0)return {i,local:false}
}
