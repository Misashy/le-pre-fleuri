// V44 · nouvelle zone : la serre tropicale (niveau 25), 6 plantes exotiques, la Parfumerie et la Confiserie fine.
// Kinds 81 à 83 = ateliers 17 à 19 (voir isShop/shopIndex/shopKind dans farm.js). Les produits commencent à names.length (171).
// Chargé après mobile43.js et avant cloud18.js.

const serre44=[
 {k:81,name:'Serre tropicale',fee:900,sign:'🌴',lvl:25,look:{l:'#7fbf9a',r:'#a8dcc0',plank:'#e6fff2',roof:['#3f7a5a','#5aa37c','#d8ffe9'],ridge:'#ffffff',chimney:'#6a8a7a'}},
 {k:82,name:'Parfumerie',fee:1100,sign:'🌸',lvl:27,look:{l:'#b07ac8',r:'#d6a8e8',plank:'#f3e0fb',roof:['#5a2f7a','#8a4fb0','#e9c8ff'],ridge:'#f7eaff',chimney:'#7a5a8a'}},
 {k:83,name:'Confiserie fine',fee:1300,sign:'🧁',lvl:29,look:{l:'#e88aa0',r:'#f7b8c6',plank:'#fff0f3',roof:['#3a7a6a','#5aae98','#c8f3e6'],ridge:'#eafff8',chimney:'#8a6a6a'}}]
for(let m of serre44){machines18.push(m);shops.push(m.name);shopPrice.push(m.fee);fees['site'+m.k]=m.fee;siteLevel18[m.k]=m.lvl;shopLook18[m.k]=m.look;recipes.push([])}
// Le livre de recettes montre aussi les machines des V23 et V44
for(let i=10;i<recipes.length;i++)if(!bookOrder18.includes(i))bookOrder18.push(i)

// ---------- Plantes de la serre : [nom, prix, secondes, niveau, quantité] ----------
const plants44=[
 ['Vanille',40,150,25,2],
 ['Orchidée',46,180,25,2],
 ['Fruit du dragon',50,210,26,2],
 ['Litchi',42,170,27,2],
 ['Kiwi',40,160,28,2],
 ['Safran',70,300,30,2]]
const first44=names.length
plants44.forEach(([n,p,time,lvl,q],i)=>{
 let id=first44+i
 names.push(n);price.push(p)
 recipes[shopIndex(81)].push({id,n:q,time,lvl,xp:Math.round(time/60*(12+.5*lvl)),needs:[]})
})
const [V44,O44,D44,L44,K44,S44]=plants44.map((_,i)=>first44+i)

// ---------- Recettes : [atelier, nom, niveau, secondes, ingrédients, dessin] ----------
const products44=[
 [82,'Parfum à la vanille',27,120,[[V44,2],[81,1]],['bottle','#f3e2b0']],
 [82,'Parfum d’orchidée',28,140,[[O44,2],[88,1]],['bottle','#d9a6f0']],
 [82,'Bougie à la vanille',29,100,[[56,1],[V44,1]],'🕯️'],
 [82,'Savon au safran',31,120,[[55,1],[S44,1]],['jar','#ffb347']],
 [82,'Bouquet exotique',33,150,[[O44,2],[81,2],[88,1]],'💐'],
 [83,'Macarons à la vanille',29,120,[[4,1],[111,1],[V44,1],[3,1]],['cake','#f7c6d9','#fff3c4','#e88aa0']],
 [83,'Salade de fruits exotiques',30,90,[[D44,1],[K44,1],[L44,1],[107,1]],['bowl','#ff7aa6']],
 [83,'Tarte au kiwi',31,140,[[K44,2],[4,1],[32,1]],['pie','#7cc242']],
 [83,'Crème brûlée à la vanille',32,150,[[6,1],[3,2],[V44,1],[111,1]],['bowl','#f2c46a']],
 [83,'Litchis confits',33,120,[[L44,3],[111,1]],['jar','#f6d6de']],
 [83,'Coffret du confiseur',36,240,null,'🎁']]
const firstProduct44=names.length
products44[products44.length-1][4]=[[firstProduct44+5,1],[firstProduct44+9,1],[135,1]]
products44.forEach(([k,name,lvl,time,needs,art],n)=>{
 let id=firstProduct44+n,inputs=needs.reduce((u,[i,q])=>u+price[i]*q,0)
 // Règles de l'équilibrage V35 : au moins 1,25 × les ingrédients, gain par minute entre 12 + 0,4·niveau et 40 + 0,5·niveau.
 let p=Math.min(Math.ceil(inputs+Math.max(.25*inputs+1,time/60*(16+.45*lvl))),Math.floor(inputs+time/60*(40+.5*lvl)))
 names.push(name);price.push(p)
 let xp=typeof xp35==='function'?xp35({time,lvl}):Math.round(time/60*(12+.5*lvl))
 recipes[shopIndex(k)].push({id,n:1,time,lvl,xp,needs})
 if(Array.isArray(art)){draw18[id]=art;let img=new Image();img.onerror=()=>img.bad=true;img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg18(id));pics18[id]=img}
 else look18[id]=art
})
while(s.stock.length<names.length)s.stock.push(0)
while(s.works.length<recipes.length)s.works.push({slots:2,jobs:[]})

// ---------- Icônes des plantes ----------
const S44s=' stroke="#6b3a14" stroke-width="1.6" stroke-linejoin="round"'
const icons44={
 [V44]:'<path d="M9 34Q14 18 30 8" stroke="#4a2a14" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M13 36Q20 20 33 13" stroke="#6b3a1e" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M6 20q8-10 16-4q-8 8-16 4Z" fill="#5aa33a"'+S44s+'/><circle cx="29" cy="27" r="5" fill="#fff3b0"'+S44s+'/><circle cx="29" cy="27" r="1.8" fill="#f2c94c"/>',
 [O44]:'<path d="M20 38V24" stroke="#4f9a2e" stroke-width="2"/><ellipse cx="11" cy="17" rx="8" ry="5" transform="rotate(-25 11 17)" fill="#e7a3f0"'+S44s+'/><ellipse cx="29" cy="17" rx="8" ry="5" transform="rotate(25 29 17)" fill="#e7a3f0"'+S44s+'/><ellipse cx="20" cy="9" rx="5" ry="7" fill="#f2c4f7"'+S44s+'/><path d="M14 22q6 10 12 0q-6 4-12 0Z" fill="#b04ac8"'+S44s+'/><circle cx="20" cy="19" r="2" fill="#ffd23f"/>',
 [D44]:'<ellipse cx="20" cy="22" rx="12" ry="15" fill="#ff4f9a"'+S44s+'/>'+[[12,14],[28,14],[9,24],[31,24],[14,33],[26,33],[20,8]].map(([x,y])=>'<path d="M'+x+' '+y+'q'+(x<20?-6:6)+' -2 '+(x<20?-5:5)+' -6" fill="#8fd14f" stroke="#4f7a22" stroke-width="1"/>').join('')+'<path d="M14 18q2 8 0 12" stroke="#fff8" stroke-width="2" fill="none"/>',
 [L44]:[[13,22],[25,20],[19,31]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="8" fill="#e0384f"'+S44s+'/><circle cx="'+(x-2)+'" cy="'+(y-2)+'" r="1" fill="#ffb3c0"/><circle cx="'+(x+3)+'" cy="'+(y+1)+'" r="1" fill="#ffb3c0"/><circle cx="'+x+'" cy="'+(y+3)+'" r="1" fill="#ffb3c0"/>').join('')+'<path d="M19 13q2-7 8-9" stroke="#5a7a22" stroke-width="2" fill="none"/>',
 [K44]:'<ellipse cx="14" cy="20" rx="10" ry="12" fill="#8a5a2b"'+S44s+'/><circle cx="25" cy="24" r="11" fill="#7cc242"'+S44s+'/><circle cx="25" cy="24" r="7.5" fill="#b6e36a"/><circle cx="25" cy="24" r="3" fill="#f7f3d0"/>'+[0,1,2,3,4,5,6,7].map(i=>{let a=i*.785;return '<ellipse cx="'+(25+Math.cos(a)*5).toFixed(1)+'" cy="'+(24+Math.sin(a)*5).toFixed(1)+'" rx=".8" ry="1.3" fill="#2b1b16"/>'}).join(''),
 [S44]:'<path d="M20 38V26" stroke="#4f9a2e" stroke-width="2.4"/><path d="M14 38q2-10 6-12M26 38q-2-10-6-12" stroke="#6fbf4a" stroke-width="1.6" fill="none"/>'+[[-1,0],[1,0],[0,-1]].map(([a,b])=>'<ellipse cx="'+(20+a*7)+'" cy="'+(17+b*6)+'" rx="5" ry="9" transform="rotate('+(a*25)+' '+(20+a*7)+' '+(17+b*6)+')" fill="#9b6ad8"'+S44s+'/>').join('')+'<path d="M20 22l-4-12M20 22l0-13M20 22l4-12" stroke="#e0261b" stroke-width="2" stroke-linecap="round"/>'
}
function icon44(id){return icons44[id]?'<svg class="icon" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">'+icons44[id]+'</svg>':''}
for(let id in icons44){let img=new Image();img.onerror=()=>img.bad=true;img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(icon44(+id).replace('class="icon" ','width="80" height="80" '));pics18[id]=img}
const art0_44=art18
art18=function(id){return icons44[id]?icon44(id).replace('class="icon"','class="icon" style="width:36px;height:36px"'):art0_44(id)}

// ---------- Dessin de la serre (verre, armature blanche, plantes à l'intérieur) ----------
function serreArt44(x,y,flip){
 let tt=typeof quiet172==='function'&&quiet172()||typeof t!=='number'?0:t
 c.save();c.translate(x,y);if(flip)c.scale(-1,1)
 shade(0,0,88,33,.7)
 // Socle en pierre
 poly7('#c9b59a',[-64,-4],[7,30],[7,36],[-64,2]);poly7('#a8927a',[7,36],[64,8],[64,2],[7,30])
 // Plantes derrière le verre
 c.save();c.beginPath();c.moveTo(-62,-48);c.lineTo(7,-30);c.lineTo(62,-58);c.lineTo(62,4);c.lineTo(7,32);c.lineTo(-62,0);c.closePath();c.clip()
 c.fillStyle='#d9f3e6';c.fillRect(-70,-110,140,150);c.fillStyle='#8a6a48';c.fillRect(-70,-4,140,40)
 line(-18,10,-14,-58,5,'#8a5a2b')
 for(let a=0;a<5;a++){let r=a*1.25-2.5+Math.sin(tt*.8+a)*.05;c.save();c.translate(-14,-58);c.rotate(r);puff(20,0,22,6,'#3f9a2a','#1f5a14');c.restore()}
 puff(-40,-8,22,18,'#4fae32','#1f5a14');puff(30,-12,24,20,'#5cbf3a','#1f5a14');puff(50,-30,15,14,'#3f9a2a','#1f5a14');puff(-8,4,16,10,'#6fcf4a','#2f6a1f')
 for(let [u,v,col] of [[-44,-14,'#ff6b8a'],[-32,-4,'#ffd23f'],[24,-18,'#e7a3f0'],[38,-6,'#ff4f9a'],[50,-32,'#ffffff']])bloom28(u,v,col,5)
 c.restore()
 // Verre : faces avant légèrement teintées
 c.globalAlpha=.22;poly7('#e8fbff',[-62,-48],[7,-30],[7,32],[-62,0]);poly7('#d4f2ff',[7,32],[62,4],[62,-58],[7,-30]);c.globalAlpha=1
 // Armature
 let wf='#ffffff',sh='#7aa2a8'
 for(let i=0;i<=4;i++){let u=-62+i*17.25,v0=-48+i*4.5,v1=0+i*8;line(u,v0,u,v1,i%4?3:4.4,sh);line(u,v0,u,v1,i%4?1.8:3,wf)}
 for(let i=0;i<=4;i++){let u=7+i*13.75,v0=-30-i*7,v1=32-i*7;line(u,v0,u,v1,i%4?3:4.4,sh);line(u,v0,u,v1,i%4?1.8:3,wf)}
 for(let f of [0,.5,1]){line(-62,-48+f*48,7,-30+f*62,2.6,sh);line(-62,-48+f*48,7,-30+f*62,1.4,wf);line(7,-30+f*62,62,-58+f*62,2.6,sh);line(7,-30+f*62,62,-58+f*62,1.4,wf)}
 // Porte vitrée
 poly7('#bfe9f5',[22,24],[36,17],[36,-12],[22,-5]);line(22,24,22,-5,2,wf);line(36,17,36,-12,2,wf);line(29,20.5,29,-8.5,1.2,wf);oval(33,4,1.4,1.4,'#f2c94c')
 // Toit vitré à deux pans
 c.globalAlpha=.4;poly7('#e8fbff',[-62,-48],[-36,-92],[34,-70],[7,-30]);poly7('#c9ecff',[7,-30],[34,-70],[62,-58]);c.globalAlpha=1
 for(let i=0;i<=5;i++){let f=i/5,ax=-62+f*69,ay=-48+f*18,bx=-36+f*70,by=-92+f*22;line(ax,ay,bx,by,2.4,sh);line(ax,ay,bx,by,1.4,wf)}
 line(-36,-92,34,-70,5,sh);line(-36,-92,34,-70,3,wf);line(34,-70,62,-58,3,wf);line(-62,-48,-36,-92,3,wf)
 // Girouette et reflets
 line(-1,-81,-1,-100,2,'#7a5a3a');pg28('#f2c94c',[[-1,-100],[10,-97],[-1,-94]],INK28)
 let g=.5+.5*Math.sin(tt*1.6)
 c.save();c.globalAlpha=.35+.35*g;line(-50,-30,-38,-36,3,'#ffffff');line(14,-50,30,-58,3,'#ffffff');line(-20,-78,0,-72,3,'#ffffff');c.restore()
 c.restore()
}
const shop0_44=shop18
shop18=function(k,x,y,flip){if(k===81)return serreArt44(x,y,flip);return shop0_44(k,x,y,flip)}

// ---------- Commandes : les nouveaux produits peuvent être demandés ----------
const goods0_44=availableGoods
availableGoods=function(){
 let ids=goods0_44(),lv=levelNow()
 plants44.forEach(([,,,lvl],i)=>{if(built(81)&&lv>=lvl&&Math.random()<.4)ids.push(first44+i)})
 products44.forEach(([k,,lvl],n)=>{if(built(k)&&lv>=lvl&&Math.random()<.4)ids.push(firstProduct44+n)})
 return ids
}

// Dans la serre, on plante plutôt que de fabriquer.
const panel0_44=panel
panel=function(m){let r=panel0_44(m);if(m==='workshop'&&active===81){let d=$('modal');d.innerHTML=d.innerHTML.replaceAll('>Fabriquer<','>Planter<').replace('Les lots se fabriquent à la suite.','Les plantes poussent l’une après l’autre.')}return r}
