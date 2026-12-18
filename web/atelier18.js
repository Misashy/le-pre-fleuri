// V18 · machines et recettes par niveau, amélioration du silo et de la grange, fiche des graines.
// Chargé juste après farm.js : les autres scripts ne sont utilisés qu'à l'exécution des fonctions.
names.push('Pain de maïs','Biscuits au miel','Beurre','Glace à la fraise','Confiture de cerises','Gelée de framboise','Mitaines','Gilet en laine','Tarte aux pommes','Gâteau aux carottes','Fraisier','Tarte au citron','Gâteau des fêtes','Soupe de légumes','Sauce tomate','Pop-corn','Omelette aux truffes','Pizza du pré','Jus de carotte','Citronnade','Jus de cerise','Smoothie rose','Brochettes de truite','Soupe de poisson','Tourte du pêcheur','Savon au lait de chèvre','Bougie de miel','Panier cadeau')
price.push(43,62,33,52,35,54,24,70,50,46,85,74,165,34,32,27,55,120,20,52,32,55,34,60,84,50,52,185)

// Niveau requis pour chaque élevage et atelier (kinds 10 à 19, puis les nouvelles machines 32 à 36)
const siteLevel18={10:1,11:2,12:2,13:2,14:3,15:1,16:2,17:3,18:2,19:3,32:4,33:5,34:6,35:7,36:9}
const machines18=[
 {k:32,name:'Pâtisserie',fee:120,sign:'🎂'},
 {k:33,name:'Cuisine du pré',fee:140,sign:'🍲'},
 {k:34,name:'Pressoir',fee:150,sign:'🧃'},
 {k:35,name:'Cabane du pêcheur',fee:170,sign:'🐟'},
 {k:36,name:'Savonnerie',fee:200,sign:'🧼'}]
for(let m of machines18){shops.push(m.name);shopPrice.push(m.fee);fees['site'+m.k]=m.fee}

// Nouvelles recettes des ateliers existants
recipes[0].push({id:30,n:1,time:30,lvl:5,needs:[[4,1],[12,2]]},{id:31,n:1,time:45,lvl:8,needs:[[4,1],[28,1],[29,1]]})
recipes[1].push({id:32,n:1,time:20,lvl:4,needs:[[6,2]]},{id:33,n:1,time:35,lvl:6,needs:[[6,2],[13,1]]})
recipes[3].push({id:34,n:1,time:30,lvl:4,needs:[[25,3]]},{id:35,n:1,time:55,lvl:9,needs:[[27,3],[28,1]]})
recipes[4].push({id:36,n:1,time:25,lvl:5,needs:[[8,1]]},{id:37,n:1,time:80,lvl:10,needs:[[8,3]]})
// Nouvelles machines (ateliers 5 à 9)
recipes.push(
 [{id:38,time:40,lvl:4,needs:[[4,1],[14,2],[3,1]]},{id:39,time:45,lvl:5,needs:[[4,1],[1,2],[3,1]]},{id:40,time:70,lvl:8,needs:[[4,1],[13,2],[6,1],[3,1]]},{id:41,time:60,lvl:10,needs:[[4,1],[26,2],[3,2]]},{id:42,time:120,lvl:12,needs:[[11,1],[15,1],[32,1]]}],
 [{id:43,time:30,lvl:5,needs:[[1,2],[2,2]]},{id:44,time:25,lvl:5,needs:[[2,3]]},{id:45,time:15,lvl:6,needs:[[12,2]]},{id:46,time:40,lvl:7,needs:[[3,2],[7,1]]},{id:47,time:90,lvl:11,needs:[[9,1],[44,1],[10,1]]}],
 [{id:48,time:20,lvl:6,needs:[[1,3]]},{id:49,time:35,lvl:7,needs:[[26,2],[28,1]]},{id:50,time:30,lvl:8,needs:[[25,2],[14,1]]},{id:51,time:45,lvl:9,needs:[[13,1],[27,2],[6,1]]}],
 [{id:52,time:30,lvl:7,needs:[[21,1],[2,1]]},{id:53,time:50,lvl:8,needs:[[22,1],[23,1],[2,1]]},{id:54,time:75,lvl:11,needs:[[4,1],[21,1],[32,1]]}],
 [{id:55,time:45,lvl:9,needs:[[19,1],[28,1]]},{id:56,time:50,lvl:10,needs:[[28,2]]},{id:57,time:150,lvl:13,needs:[[55,1],[56,1],[34,1]]}])
// V19 · aliments pour chaque espèce, fabriqués à la fabrique d’aliments (ancienne fabrique de rations)
names.push('Aliment pour vaches','Aliment pour cochons','Aliment pour moutons','Aliment pour chèvres','Aliment pour chevaux')
price.push(5,6,6,6,8)
const feed19=[58,59,60,61,62]
shops[2]='Fabrique d’aliments'
recipes[2].push({id:58,n:3,time:15,lvl:1,xp:3,needs:[[0,2],[12,1]]},{id:59,n:3,time:18,lvl:2,xp:3,needs:[[1,2],[2,1]]},{id:60,n:3,time:18,lvl:2,xp:3,needs:[[0,1],[12,2]]},{id:61,n:3,time:20,lvl:2,xp:3,needs:[[1,1],[12,2]]},{id:62,n:3,time:25,lvl:3,xp:4,needs:[[1,2],[14,1]]})
// V20 · aliment pour poules (3 œufs au lieu de 2 avec le blé)
names.push('Aliment pour poules');price.push(5)
recipes[2].push({id:63,n:2,time:12,lvl:1,xp:3,needs:[[0,3]]})
recipes.forEach((list,i)=>list.forEach(r=>{r.n??=1;r.lvl??=siteLevel18[shopKind(i)];r.xp??=r.id>=30?3+Math.round(price[r.id]/12):6}))
while(s.stock.length<names.length)s.stock.push(0)
while(s.works.length<recipes.length)s.works.push({slots:2,jobs:[]})

// Matériaux d'amélioration · 0 à 2 pour le silo, 3 à 5 pour la grange (hors capacité de stockage)
const mats18=[['Rivet','🔩'],['Brique','🧱'],['Échelle','🪜'],['Poutre','🪵'],['Corde','🪢'],['Peinture','🎨']]
s.mats18??=[0,0,0,0,0,0]
s.store18??=[0,0]
s.seen18??=lv25(s.xp)

function fmt18(t){return t<60?t+' s':t>=3600?Math.floor(t/3600)+' h'+(t%3600>=60?' '+String(Math.floor(t%3600/60)).padStart(2,'0'):''):Math.floor(t/60)+' min'+(t%60?' '+t%60+' s':'')}

// Icônes des nouveaux produits : emoji ou petit dessin vectoriel
const look18={30:'🫓',31:'🍪',32:'🧈',33:'🍨',36:'🧤',37:'🧥',38:'🥧',45:'🍿',46:'🍳',47:'🍕',52:'🍢',53:'🍲',55:'🧼',56:'🕯️',57:'🧺'}
const draw18={34:['jar','#b0102c'],35:['jar','#ee4c86'],39:['cake','#fff1d6','#ff8a1c','#c9803f'],40:['cake','#fff6f8','#ff2f4c','#f6d48a'],41:['pie','#ffd53a'],42:['party','#ffd1e6','#7bd3ff','#f2c27b'],43:['bowl','#f0902e'],44:['bottle','#d8321e'],48:['bottle','#ff8a1c'],49:['bottle','#ffe04a'],50:['bottle','#9c1233'],51:['bottle','#ff77a8'],54:['pie','#c98340'],58:['sack','#3d7fd9','🐄'],63:['sack','#e0a21a','🐔'],59:['sack','#ff7f9b','🐖'],60:['sack','#9a7b52','🐑'],61:['sack','#7bb34a','🐐'],62:['sack','#c4562b','🐴']}
const backup18={sack:'🌾',jar:'🍯',cake:'🍰',pie:'🥧',party:'🎂',bowl:'🥣',bottle:'🧃'}
function svg18(id){
 let [shape,a,b,d]=draw18[id],S=' stroke="#6b3a14" stroke-width="2" stroke-linejoin="round"',T=' stroke="#6b3a14" stroke-width="1.2"',body=''
 if(shape==='jar')body='<path d="M9 14h22v17a6 6 0 0 1-6 6H15a6 6 0 0 1-6-6Z" fill="'+a+'"'+S+'/><path d="M13 18v13" stroke="#fff9" stroke-width="3" stroke-linecap="round"/><rect x="16" y="22" width="12" height="9" rx="2" fill="#fff4cf"'+T+'/><circle cx="22" cy="26.5" r="2.4" fill="'+a+'"/><path d="M8 9q12-6 24 0v5H8Z" fill="#f4e3b5"'+S+'/><path d="M10 12h20" stroke="#e05a4b" stroke-width="2" stroke-dasharray="3 2"/>'
 if(shape==='bottle')body='<path d="M16 6h8v6c0 2 6 4 6 9v13a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4V21c0-5 6-7 6-9Z" fill="'+a+'"'+S+'/><rect x="15" y="2" width="10" height="5" rx="1.5" fill="#9b6431"'+S+'/><rect x="13" y="22" width="14" height="10" rx="2" fill="#fff4cf"'+T+'/><circle cx="20" cy="27" r="2.8" fill="'+a+'"/><path d="M13 17q-1 3 0 4" stroke="#fffa" stroke-width="2.5" fill="none" stroke-linecap="round"/>'
 if(shape==='cake'||shape==='party'){
  body='<ellipse cx="20" cy="34" rx="18" ry="4.5" fill="#e7eef3"'+T+'/><path d="M5 19v11c0 3 7 5 15 5s15-2 15-5V19Z" fill="'+d+'"'+S+'/><path d="M5 25c0 3 7 5 15 5s15-2 15-5" stroke="'+a+'" stroke-width="3" fill="none"/><ellipse cx="20" cy="19" rx="15" ry="5.5" fill="'+a+'"'+S+'/>'
  body+=shape==='party'?'<path d="M13 17V8M20 15V5M27 17V8" stroke="'+b+'" stroke-width="2.6" stroke-linecap="round"/><path d="M13 3.5q2 2 0 3.5q-2-1.5 0-3.5M20 0.5q2 2 0 3.5q-2-1.5 0-3.5M27 3.5q2 2 0 3.5q-2-1.5 0-3.5" fill="#ffb01f"/><circle cx="9" cy="27" r="1.6" fill="#ff5d8f"/><circle cx="20" cy="30" r="1.6" fill="#ffd23f"/><circle cx="31" cy="27" r="1.6" fill="#5ec96b"/>':'<circle cx="13" cy="17" r="3" fill="'+b+'"'+T+'/><circle cx="20" cy="15" r="3" fill="'+b+'"'+T+'/><circle cx="27" cy="17" r="3" fill="'+b+'"'+T+'/>'
 }
 if(shape==='pie')body='<ellipse cx="20" cy="26" rx="18" ry="9" fill="#d98c3e"'+S+'/><ellipse cx="20" cy="24" rx="14" ry="6.5" fill="'+a+'"'+T+'/><path d="M8 24h24M12 19.5l16 9M12 28.5l16-9" stroke="#f6c77a" stroke-width="2.6" stroke-linecap="round"/>'
 if(shape==='sack')body='<path d="M9 13q11-6 22 0l3 21q-14 6-28 0Z" fill="#ecd6a6"'+S+'/><path d="M11 8q9 5 18 0l-1 6q-8 3-16 0Z" fill="#c9a66b"'+S+'/><path d="M14 11q6 2 12 0" stroke="#8b5a2b" stroke-width="2" fill="none"/><rect x="11" y="20" width="18" height="11" rx="3" fill="'+a+'"'+T+'/><path d="M15 25.5h10M20 22v7" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>'
 if(shape==='bowl')body='<path d="M14 12q3-4 0-8M21 12q3-4 0-8M28 12q3-4 0-8" stroke="#9aa8b3" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M4 19h32c0 9-7 16-16 16S4 28 4 19Z" fill="#f6f2e7"'+S+'/><ellipse cx="20" cy="19" rx="16" ry="4.5" fill="'+a+'"'+T+'/><circle cx="14" cy="19" r="1.7" fill="#ffd166"/><circle cx="22" cy="18" r="1.7" fill="#7cc35b"/><circle cx="27" cy="20" r="1.5" fill="#d8321e"/><path d="M9 25q2 5 7 7" stroke="#d5cdb8" stroke-width="2" fill="none"/>'
 return '<svg class="icon" xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">'+body+'</svg>'
}
function art18(id){return draw18[id]?svg18(id).replace('class="icon"','class="icon" style="width:36px;height:36px"'):'<span style="font-size:30px">'+(look18[id]||'📦')+'</span>'}
const pics18={}
for(let id in draw18){let img=new Image();img.onerror=()=>img.bad=true;img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg18(+id));pics18[id]=img}
function glyph18(id,x,y){
 let img=pics18[id]
 if(img&&img.complete&&!img.bad&&img.naturalWidth)return c.drawImage(img,x-13,y-21,26,26)
 c.fillText(look18[id]||backup18[draw18[id]?.[0]]||'📦',x,y)
}

// Dessin des nouvelles machines, sur le même gabarit que la confiturerie
const shopLook18={
 32:{l:'#e27f98',r:'#f6b9c6',plank:'#fbd3dc',roof:['#a3304f','#d94a72','#fff1e8'],ridge:'#ffd6e1',chimney:'#b4566b'},
 33:{l:'#6f9a3f',r:'#9cc062',plank:'#c5e08b',roof:['#6e351c','#a95a2b','#e29b52'],ridge:'#f2b867',chimney:'#7d4a2c'},
 34:{l:'#9a5a29',r:'#c9843f',plank:'#e6ae69',roof:['#b2441b','#e8782b','#ffc35a'],ridge:'#ffd27a',chimney:'#8f4826'},
 35:{l:'#356f96',r:'#5d9fc4',plank:'#9bd0e8',roof:['#33414f','#566d82','#a9c2d6'],ridge:'#d7e6f0',chimney:'#6a7480'},
 36:{l:'#8d6dbf',r:'#b9a0e3',plank:'#e3d5f8',roof:['#4f3480','#7d58b8','#d3bfff'],ridge:'#efe4ff',chimney:'#7a5c8f'}}
function shop18(k,x,y,flip){
 let p=shopLook18[k]||shopLook18[32],[dark,mid,light]=p.roof
 c.save();c.translate(x,y);if(flip)c.scale(-1,1)
 shade(0,0,85,32,.7)
 poly7(p.l,[-62,-48],[7,-30],[7,32],[-62,0])
 poly7(p.r,[7,32],[62,4],[62,-58],[7,-30])
 for(let i=0;i<8;i++){let a=-58+8.5*i;line(a,-46+i*2.4,a,-1+i*4,k===33?3:6,i%2?p.plank:p.l)}
 for(let a of [-43,-10]){let b=a===-43?-27:-12;line(a,b,a,b+18,18,'#6d3a1e');line(a,b,a,b+16,13,k===36?'#4b3a68':'#433242');line(a,b-4,a,b+23,2,'#ffe7a3');line(a-7,b+5,a+7,b+10,2,'#ffe7a3')}
 for(let i=0;i<5;i++){let u=20+i*7;line(u,17-i*3.4,u,-19-i*3.4,6,i%2?'#724232':'#8c5130')}
 line(19,-13,49,-29,3,p.plank);line(19,12,49,-4,3,p.plank);line(18,12,48,-28,3,'#f8d28f')
 line(-34,-58,-34,-102,14,p.chimney);line(-42,-103,-26,-103,7,'#d98a60')
 poly7(dark,[-70,-47],[-38,-96],[34,-72],[70,-53],[6,-19])
 for(let i=0;i<6;i++){
  let u=-68+i*4.9,v=-46-i*7.6,striped=k===32
  line(u,v,u+74,v+26,11,dark);line(u,v-3,u+74,v+23,8,striped&&i%2?light:mid)
  if(!striped)for(let j=0;j<6;j++)line(u+j*13,v+j*4.55-6,u+j*13-2,v+j*4.55-2,2,light)
 }
 line(-39,-94,32,-69,8,p.ridge);line(32,-69,67,-54,5,'#ffca79')
 if(k===32){
  // Auvent rayé au-dessus de la porte et table à gâteaux
  for(let i=0;i<4;i++)poly7(i%2?'#fff4ec':'#e2456b',[14+i*9,-24-i*4.6],[23+i*9,-28.6-i*4.6],[25+i*9,-19-i*4.6],[16+i*9,-14.4-i*4.6])
  shade(-44,14,22,8,.55);line(-58,4,-30,18,5,'#8c5130');line(-54,7,-54,18,3,'#6d3a1e');line(-34,17,-34,27,3,'#6d3a1e')
  puff(-44,3,11,6,'#fff6f8','#e7a8b8');puff(-44,-3,8,5,'#ffd1e6','#e27f98');oval(-44,-8,2,2,'#ff2f4c')
 }
 if(k===33){
  // Marmite sur le feu, la vapeur monte doucement
  shade(-42,14,22,8,.6)
  for(let j=0;j<3;j++)line(-50+j*8,20,-46+j*8,8,4,'#6d3a1e')
  puff(-42,12,8,5,'#ffcf4a','#e8541e')
  puff(-42,2,15,11,'#5b5d66','#23252b');oval(-42,-7,13,4,'#e9a04a');oval(-45,-8,3,1.5,'#7cc35b');oval(-38,-6,2.5,1.5,'#d8321e')
  if(!s.light)for(let i=0;i<3;i++){let f=(t*.5+i/3)%1;oval(-42+6*Math.sin(t+i*2),-14-30*f,4+6*f,3+5*f,'rgba(255,255,255,'+(.6*(1-f))+')')}
 }
 if(k===34){
  // Tonneaux de jus et cagette d'agrumes
  for(let i=0;i<2;i++){
   let u=-56+i*21,v=5+i*10
   shade(u,v+8,13,5,.6);puff(u,v-4,11,13,'#c07a3a','#7a4120')
   line(u-10,v-9,u+10,v-9,2.5,'#4c3a35');line(u-10,v+1,u+10,v+1,2.5,'#4c3a35');oval(u,v-16,9,3.5,'#a5642f')
  }
  line(-24,24,-8,30,9,'#b97a3e');for(let i=0;i<4;i++)oval(-23+i*4.6,20+i*1.8,3,3,i%2?'#ffb01f':'#ffe04a')
 }
 if(k===35){
  // Filet, bouée et cagette de poissons
  for(let i=0;i<5;i++){line(-60+i*7,-4+i*2.8,-60+i*7,10+i*2.8,1.4,'#e9e2c9');line(-60,-4+i*3.5,-32,7+i*3.5,1.4,'#e9e2c9')}
  oval(-24,22,8,8,'#f4f4f4');oval(-24,22,3.8,3.8,p.l);line(-31,18,-28,20,3,'#e8402c');line(-20,25,-17,27,3,'#e8402c')
  line(-56,20,-40,27,9,'#8c5130');for(let i=0;i<3;i++)oval(-53+i*6,18+i*2.4,4,2,'#9fd0e0')
 }
 if(k===36){
  // Pains de savon et bulles irisées
  shade(-45,15,20,7,.5)
  for(let i=0;i<3;i++){let u=-55+i*10,v=9+i*4;poly7(['#ffd1e6','#c8f2da','#d9ccff'][i],[u-6,v-4],[u+4,v-1],[u+4,v+4],[u-6,v+1])}
  if(!s.light)for(let i=0;i<4;i++){let f=(t*.22+i/4)%1,u=-40+14*Math.sin(t*.8+i*1.7),v=-6-60*f
   c.strokeStyle='rgba(255,255,255,'+(.85*(1-f))+')';c.lineWidth=1.6;c.beginPath();c.arc(u,v,3+3*f+(i%2),0,7);c.stroke()}
 }
 c.restore()
 // Enseigne ronde, toujours lisible même si le bâtiment est retourné
 let sx=x+(flip?-32:32),sy=y-47
 puff(sx,sy,16,16,'#fff4bf','#bb6234')
 c.save();c.font='19px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(machines18[shopIndex(k)-5]?.sign||'🏠',sx,sy+1);c.restore()
}

// Matériaux : trouvailles aléatoires, affichées au-dessus de la ferme
function drop18(rate,u,v){
 if(viewing17||Math.random()>=rate)return -1
 let i=Math.floor(Math.random()*mats18.length);s.mats18[i]++
 let tag=document.createElement('span'),x=W/2,y=H*.36
 if(u!=null){x=clamp(W/2+(u-X)*z,70,W-70);y=clamp(H/2+(v-Y)*z-46,96,H-70)}
 tag.className='drop18';tag.innerHTML='<b>'+mats18[i][1]+'</b>+1 '+mats18[i][0]
 tag.style.left=x+'px';tag.style.top=y+'px';document.body.append(tag)
 let calm=s.light||matchMedia('(prefers-reduced-motion: reduce)').matches
 tag.animate?.(calm?[{opacity:1},{opacity:1,offset:.8},{opacity:0}]:[{transform:'translate(-50%,0) scale(.4)',opacity:0},{offset:.15,transform:'translate(-50%,-18px) scale(1.15)',opacity:1},{offset:.75,transform:'translate(-50%,-46px) scale(1)',opacity:1},{transform:'translate(-50%,-66px) scale(.9)',opacity:0}],{duration:2100,easing:'ease-out',fill:'forwards'})
 setTimeout(()=>tag.remove(),2200)
 return i
}

// Amélioration du silo (0) et de la grange (1)
const gain18=k=>k?15:20
const need18=k=>[0,1,2].map(j=>[k*3+j,s.store18[k]+1])
const missing18=k=>need18(k).reduce((n,[i,q])=>n+Math.max(0,q-s.mats18[i]),0)
const unit18=k=>20+8*s.store18[k]
function store18(k){
 let lack=missing18(k),pay=lack*unit18(k),place=k?'Grange':'Silo'
 return '<div class="store18"><div class="line"><span class="level18">'+(s.store18[k]+1)+'</span><div>'+place+' · niveau '+(s.store18[k]+1)+'<small>Prochaine amélioration · +'+gain18(k)+' places · +5 XP</small></div></div><div class="mats18">'+
 need18(k).map(([i,q])=>'<span class="'+(s.mats18[i]>=q?'ok18':'')+'"><b>'+mats18[i][1]+'</b>'+mats18[i][0]+'<small>'+s.mats18[i]+' / '+q+'</small></span>').join('')+'</div><div class="bonus">'+
 btn('Améliorer','upgrade18('+k+')',lack>0)+(lack?btn('Compléter · '+pay+' pièces','complete18('+k+')',s.money<pay):'')+'</div><small>Les matériaux se trouvent en récoltant, en ramassant les animaux et les vergers, avec le camion, le port, les paniers du village et le cadeau du jour.</small></div>'
}
function upgrade18(k){
 let need=need18(k);if(need.some(([i,q])=>s.mats18[i]<q))return
 for(let [i,q] of need)s.mats18[i]-=q
 s.store18[k]++;s.caps[k]+=gain18(k)
 change((k?'Grange améliorée':'Silo amélioré')+' · +'+gain18(k)+' places',5)
 $('modal').querySelector('.store18')?.animate?.([{scale:1},{scale:1.04},{scale:1}],{duration:380})
}
function complete18(k){
 let lack=missing18(k),pay=lack*unit18(k)
 if(!lack||s.money<pay)return
 s.money-=pay;for(let [i,q] of need18(k))s.mats18[i]=Math.max(s.mats18[i],q)
 upgrade18(k)
}

// Fiche d'une graine · survol à la souris, focus au clavier, appui long au doigt
const card18=document.createElement('div')
card18.id='seed18';card18.className='cream';card18.hidden=true;card18.setAttribute('role','tooltip')
document.body.append(card18)
let press18=null,held18=null
function uses18(id){
 let out=[]
 recipes.forEach(list=>list.forEach(r=>{if(r.needs.some(([n])=>n===id))out.push(levelNow()>=r.lvl?names[r.id]:names[r.id]+' (niv. '+r.lvl+')')}))
 if(id===0)out.unshift('Poulailler','Moulin','Repas des animaux')
 return out
}
function seedCard18(id){
 let have=s.stock[id],uses=uses18(id)
 return '<h4>'+product(id)+names[id]+'</h4><dl>'+
 '<dt>⏱️ Pousse</dt><dd>'+fmt18(secs[id])+'</dd>'+
 '<dt>🌱 Semis</dt><dd>'+(have?'1 '+names[id].toLowerCase()+' du silo · '+have+' en stock':cost[id]?cost[id]+' pièces':'Gratuit')+'</dd>'+
 '<dt>🧺 Récolte</dt><dd>2 unités · +2 XP</dd>'+
 '<dt>💰 Vente</dt><dd>'+price[id]+' pièce'+(price[id]>1?'s':'')+' l’unité</dd></dl>'+
 (uses.length?'<p><b>Sert à</b> · '+uses.slice(0,6).join(', ')+(uses.length>6?'…':'')+'</p>':'')
}
function showCard18(button){
 let id=+button.dataset.seed,box=$('fan11')
 if(box.hidden||Number.isNaN(id))return
 card18.innerHTML=seedCard18(id);card18.hidden=false
 let w=card18.offsetWidth,h=card18.offsetHeight,all=[...box.querySelectorAll('button')].map(b=>b.getBoundingClientRect())
 let top=Math.min(...all.map(r=>r.top)),bottom=Math.max(...all.map(r=>r.bottom)),leftEdge=Math.min(...all.map(r=>r.left)),rightEdge=Math.max(...all.map(r=>r.right))
 let mid=(leftEdge+rightEdge)/2,cx=clamp(mid-w/2,8,innerWidth-w-8),cy=clamp((top+bottom-h)/2,8,innerHeight-h-8)
 let spots=[[cx,bottom+8],[cx,top-h-8],[rightEdge+8,cy],[leftEdge-w-8,cy]]
 let fit=spots.find(([a,b])=>a>=8&&b>=8&&a+w<=innerWidth-8&&b+h<=innerHeight-8)||[cx,clamp(bottom+8,8,innerHeight-h-8)]
 card18.style.left=fit[0]+'px';card18.style.top=fit[1]+'px'
}
function hideCard18(){card18.hidden=true;clearTimeout(press18)}
const seedButton18=e=>e.target.closest?.('#fan11 button[data-seed]')
document.addEventListener('pointerover',e=>{let b=seedButton18(e);if(b&&e.pointerType!=='touch')showCard18(b)})
document.addEventListener('pointerout',e=>{let b=seedButton18(e);if(b&&e.pointerType!=='touch'&&!b.contains(e.relatedTarget))hideCard18()})
document.addEventListener('focusin',e=>{let b=seedButton18(e);if(b)showCard18(b)})
document.addEventListener('focusout',e=>{if(seedButton18(e))hideCard18()})
document.addEventListener('pointerdown',e=>{
 let b=seedButton18(e);held18=null;clearTimeout(press18)
 if(b&&e.pointerType!=='mouse'){let x=e.clientX,y=e.clientY;press18=setTimeout(()=>{held18=b;showCard18(b)},380);b.dataset.x=x;b.dataset.y=y}
},true)
document.addEventListener('pointermove',e=>{let b=seedButton18(e);if(b&&Math.hypot(e.clientX-b.dataset.x,e.clientY-b.dataset.y)>12)clearTimeout(press18)})
for(let type of ['pointerup','pointercancel'])document.addEventListener(type,()=>clearTimeout(press18),true)
// Après un appui long, le relâchement affiche la fiche sans semer
document.addEventListener('click',e=>{if(held18&&seedButton18(e)){e.preventDefault();e.stopPropagation();held18=null}},true)
document.addEventListener('contextmenu',e=>{if(seedButton18(e))e.preventDefault()},true)

// Livre de recettes
const bookOrder18=[2,0,3,1,4,5,6,7,8,9]
function sign18(i,n=40){return i<3?photo(i,n):'<span style="font-size:'+Math.round(n*.7)+'px">'+(i===3?'🍯':i===4?'🧶':machines18[i-5].sign)+'</span>'}
function book18(){
 let lv=levelNow(),next=Infinity
 for(let k in siteLevel18)if(siteLevel18[k]>lv)next=Math.min(next,siteLevel18[k])
 let html='<p class="lead18">Niveau '+lv+' · chaque niveau débloque de nouvelles machines et recettes.</p>'
 html+=bookOrder18.map(i=>{
  let k=shopKind(i),owned=built(k),need=siteLevel18[k],open=lv>=need,list=recipes[i]
  let status=owned?'Installé':open?fees['site'+k]+' pièces':'🔒 Niveau '+need
  let rows=list.map(r=>{
   let ok=lv>=r.lvl;if(!ok)next=Math.min(next,r.lvl)
   return '<div class="recipe18'+(ok?'':' locked18')+'">'+product(r.id)+'<div><b>'+(r.n>1?r.n+' × ':'')+names[r.id]+'</b><small>'+r.needs.map(([id,q])=>q+' '+names[id]).join(' + ')+'</small><small>⏱️ '+fmt18(r.time)+' · '+price[r.id]+' pièces · +'+r.xp+' XP</small></div>'+(ok?'':'<em>🔒 Niv. '+r.lvl+'</em>')+'</div>'
  }).join('')
  return '<details class="book18"'+(owned?' open':'')+'><summary>'+sign18(i)+'<span>'+shops[i]+'<small>'+status+' · '+list.filter(r=>lv>=r.lvl).length+' / '+list.length+' recettes</small></span></summary>'+rows+
  (owned?btn('Ouvrir','openSite('+k+')'):open?btn('Installer · '+fees['site'+k]+' pièces',"edit('site"+k+"')",s.money<fees['site'+k]):'')+'</details>'
 }).join('')
 if(s.seen18!==lv){s.seen18=lv;save()}
 bookBadge18()
 return html+(next<Infinity?'<div class="bonus">Prochaine nouveauté au niveau '+next+' · '+unlocks18(next).slice(0,3).join(', ')+'</div>':'<div class="bonus">Toutes les recettes sont débloquées !</div>')+btn('Ma ferme',"siteTab19=1;panel('sites')")
}
function unlocks18(l){
 let out=[]
 for(let k in siteLevel18)if(siteLevel18[k]===l)out.push(isPen(+k)?herds[penIndex(+k)]:shops[shopIndex(+k)])
 recipes.forEach(list=>list.forEach(r=>{if(r.lvl===l&&r.id>=30)out.push(names[r.id])}))
 return out
}
function bookBadge18(){
 let b=$('book18');if(!b)return
 let fresh=levelNow()>s.seen18&&unlocks18(levelNow()).length
 b.innerHTML='<span>🍰</span>Livre de recettes'+(fresh?'<b class="badge">!</b>':'')
 $('menu14').classList.toggle('fresh18',!!fresh)
}
