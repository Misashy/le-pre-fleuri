// V64 · 32 nouveaux ateliers (lots A à D, niveaux 10 à 78) et leurs 96 produits, + matières de la mine.
// Kinds 84 à 115 = ateliers 20 à 51 (shopIndex/shopKind de farm.js). Les produits commencent à names.length (188).
// Dessins : ateliers63.webp (5 colonnes, cases de 360 px, losange au sol centré en (180,262), large de 340 px)
//           produits63.webp (16 colonnes, cases de 80 px, dans l'ordre des ids ci-dessous). Assemblés par charte/atlas63.py.
// Matières : lingots de cuivre, d'argent, d'or, pierre bleue et argile rapportés par la carrière à partir du niveau 24
// (en attendant la mine) ; cire d'abeille faite à la Miellerie. Chargé après jeu63.js.

const first64=names.length
// [nom, niveau, emoji (mode simple), couleur du toit, couleur des murs]
const shops64=[
 ['Grill du pré',10,'🔥','#a8432e','#d9b48a'],['Popcornerie',12,'🍿','#c8302e','#f3dcc0'],['Four à tourtes',14,'🥧','#b5562e','#e2cfae'],['Atelier de couture',16,'🧵','#8a4a3a','#8fb3cc'],
 ['Crêperie',18,'🥞','#3f4a6a','#e8dcc4'],['Bar à soupes',21,'🍲','#7a5230','#c89a62'],['Bijouterie',26,'💍','#5a6a5a','#efe6d2'],['Kiosque à café',28,'☕','#7a4a2a','#c8925a'],
 ['Stand de wraps',30,'🌯','#6a9a6a','#efe4c8'],['Atelier des sauces',32,'🥫','#7a5230','#d8c4a0'],['Comptoir du poisson',34,'🐟','#3f8ac8','#d8c8a8'],['Miellerie',36,'🍯','#8a5a2a','#d9a050'],
 ['Fabrique de bougies',38,'🕯️','#5a4a3a','#d8ccb4'],['Fleuriste',40,'💐','#c8502e','#f3c4cc'],['Comptoir à salades',42,'🥗','#5a8a3a','#a8784a'],['Distillerie florale',44,'🌼','#3f4a5a','#b8603e'],
 ['Sandwicherie',46,'🥪','#b8502e','#f3d27a'],['Bar à smoothies',48,'🥤','#c8a050','#e88a9a'],['Fabrique de pâtes',50,'🍝','#b8502e','#e8c87a'],['Wok',52,'🥢','#b8602e','#c8402e'],
 ['Chapellerie',54,'👒','#3f3a5a','#8a5ab0'],['Stand de beignets',56,'🍩','#e88aa8','#fbe2ea'],['Comptoir à tacos',58,'🌮','#e8763a','#3aa8a8'],['Cabane à omelettes',60,'🍳','#7a5230','#a8784a'],
 ['Caquelon à fondue',62,'🫕','#4a3a2a','#8a5a3a'],['Atelier du bain',64,'🛁','#3a9a8a','#f3efe4'],['Friteuse',66,'🍟','#7a7a7a','#c8302e'],['Atelier de poterie',68,'🏺','#c8602e','#d89a6a'],
 ['Caramelerie',70,'🍬','#a8603e','#f3e2c4'],['Yaourtière',72,'🥛','#3f6ac8','#f3f3ee'],['Mijoteuse',75,'🥘','#4a4a4a','#d8c8a8'],['Salon des douceurs',78,'🧁','#f3b8c8','#f8e4ec']]
const tone64=(h,f)=>'#'+[1,3,5].map(i=>Math.max(0,Math.min(255,Math.round(parseInt(h.substr(i,2),16)*f)))).map(v=>v.toString(16).padStart(2,'0')).join('')
const machines64=shops64.map(([name,lvl,sign,roof,wall],i)=>({k:84+i,name,lvl,sign,fee:Math.round((400+lvl*30)/50)*50,
 look:{l:tone64(wall,.82),r:wall,plank:tone64(wall,1.15),roof:[tone64(roof,.7),roof,tone64(roof,1.5)],ridge:'#fff4e0',chimney:'#7a6a5a'}}))
for(let m of machines64){machines18.push(m);shops.push(m.name);shopPrice.push(m.fee);fees['site'+m.k]=m.fee;siteLevel18[m.k]=m.lvl;shopLook18[m.k]=m.look;recipes.push([])}
for(let i=10;i<recipes.length;i++)if(!bookOrder18.includes(i))bookOrder18.push(i)

// ---------- Produits (dans l'ordre de produits63.webp) : 3 par atelier ----------
const prod64=[
 'Épi de maïs grillé','Brochettes de légumes','Pommes de terre grillées','Pop-corn caramel','Pop-corn au fromage','Pop-corn pimenté',
 'Quiche aux champignons','Tourte aux légumes','Tarte à l’oignon','Robe en coton','Tablier vichy','Salopette indigo',
 'Crêpe au sucre','Crêpe à la confiture','Galette au fromage','Velouté de champignons','Soupe à l’oignon','Gaspacho',
 'Bracelet en cuivre','Bague dorée','Collier fleuri','Expresso','Cappuccino','Café glacé',
 'Wrap aux légumes','Falafels','Wrap au houmous','Ketchup','Mayonnaise','Sauce piquante',
 'Makis de truite','Bol de carpe','Tempura de perche','Pain d’épices','Nougat au miel','Sirop de miel-citron',
 'Bougie au lys','Bougie indigo','Photophore citron','Bouquet champêtre','Couronne de fleurs','Composition de lys',
 'Salade grecque','Salade de riz à la menthe','Salade d’été','Huile de camomille','Eau de pivoine','Huile de menthe',
 'Sandwich fromage-tomate','Club à la truite','Panini aux champignons','Smoothie vert','Smoothie banane-miel','Smoothie fruits rouges',
 'Pâtes fraîches','Raviolis','Lasagnes','Nouilles sautées','Légumes au gingembre','Riz cantonais',
 'Chapeau de paille','Bonnet en laine','Capeline fleurie','Beignet au sucre','Beignet à la framboise','Churros au chocolat',
 'Tacos aux haricots','Nachos au fromage','Salsa','Omelette au fromage','Omelette aux champignons','Omelette du jardin',
 'Fondue au fromage','Fondue au chocolat','Raclette du pré','Bombe de bain','Sels de bain','Huile de massage',
 'Chips','Beignets d’aubergine','Rondelles d’oignon','Pot en terre','Vase peint','Bol en céramique',
 'Caramels au beurre','Fudge au chocolat','Caramel coco','Yaourt nature','Yaourt au miel','Yaourt à la mangue',
 'Pot-au-feu de légumes','Curry de pois chiches','Ragoût de champignons','Gaufre au sucre','Cupcake à la fraise','Porridge aux fruits']
// Matières : [nom, prix]
const mats64=[['Lingot de cuivre',30],['Lingot d’argent',45],['Lingot d’or',70],['Pierre bleue',60],['Argile',20],['Cire d’abeille',0]]
prod64.forEach(n=>{names.push(n);price.push(0)})
mats64.forEach(([n,p])=>{names.push(n);price.push(p)})
const P64=i=>first64+i,[CU64,AG64,OR64,PB64,AR64,CI64]=mats64.map((_,i)=>first64+prod64.length+i)
const needs64=[
 [[12,2],[32,1]],[[85,1],[77,1],[94,1]],[[67,3],[119,1]],[[12,2],[111,1]],[[12,2],[10,1]],[[12,2],[71,1]],
 [[4,1],[3,2],[6,1],[93,1]],[[4,2],[1,1],[78,1]],[[4,1],[77,2],[10,1]],[[115,2]],[[115,1],[117,1]],[[117,2]],
 [[4,1],[3,1],[6,1],[111,1]],[[4,1],[3,1],[6,1],[15,1]],[[4,1],[3,1],[10,1]],[[93,2],[6,1]],[[77,2],[9,1],[10,1]],[[2,2],[82,1],[85,1]],
 [[CU64,2]],[[OR64,1],[PB64,1]],[[AG64,1],[88,1]],[[101,2]],[[101,1],[6,2]],[[101,1],[6,1],[111,1]],
 [[4,1],[73,1],[2,1]],[[96,2],[77,1],[120,1]],[[134,1],[4,1],[82,1]],[[2,3],[111,1]],[[3,2],[119,1]],[[71,2],[76,1]],
 [[74,1],[21,1]],[[74,1],[22,1],[82,1]],[[23,1],[4,1],[119,1]],[[4,1],[28,2]],[[28,1],[79,1],[111,1]],[[28,1],[26,1]],
 [[CI64,1],[81,1]],[[CI64,1],[69,1]],[[CI64,1],[26,1]],[[75,1],[88,1],[81,1]],[[88,2],[72,1]],[[81,3]],
 [[82,1],[2,1],[102,1],[10,1]],[[74,1],[91,1],[2,1]],[[73,1],[95,1],[91,1]],[[72,3]],[[88,2]],[[91,3]],
 [[9,1],[10,1],[2,1]],[[9,2],[21,1],[73,1]],[[9,1],[10,1],[93,1]],[[175,1],[82,1],[91,1]],[[105,1],[6,1],[28,1]],[[13,1],[27,1],[99,1]],
 [[4,2],[3,1]],[[P64(54),1],[10,1]],[[P64(54),1],[44,1],[10,1]],[[P64(54),1],[78,1],[64,1]],[[89,1],[85,1],[86,1]],[[74,1],[3,1],[66,1]],
 [[0,3]],[[8,2]],[[P64(60),1],[88,1]],[[4,1],[3,1],[111,1],[119,1]],[[4,1],[3,1],[27,1],[119,1]],[[4,1],[111,1],[135,1]],
 [[12,1],[66,1],[2,1]],[[12,2],[10,1],[71,1]],[[2,2],[77,1],[71,1]],[[3,3],[10,1]],[[3,3],[93,1]],[[3,3],[85,1],[77,1]],
 [[10,3],[9,1]],[[135,1],[13,1],[105,1]],[[10,2],[67,1],[130,1]],[[55,1],[81,1]],[[111,1],[P64(46),1]],[[120,1],[P64(45),1]],
 [[67,2],[119,1]],[[94,1],[4,1],[119,1]],[[77,2],[4,1],[119,1]],[[AR64,2]],[[AR64,2],[69,1]],[[AR64,1],[113,1]],
 [[111,2],[32,1]],[[111,1],[32,1],[135,1]],[[111,1],[108,1]],[[6,2]],[[6,2],[28,1]],[[6,2],[107,1]],
 [[1,1],[67,1],[78,1]],[[96,2],[86,1],[74,1]],[[93,2],[77,1],[9,1]],[[4,1],[3,1],[6,1],[111,1]],[[4,1],[3,1],[32,1],[13,1]],[[97,1],[6,1],[99,1]]]
// Règles de l'équilibrage V35 (voir serre44.js) : au moins 1,25 × les ingrédients, gain par minute borné selon le niveau.
function add64(k,id,lvl,time,needs){
 let inputs=needs.reduce((u,[i,q])=>u+price[i]*q,0)
 price[id]=Math.min(Math.ceil(inputs+Math.max(.25*inputs+1,time/60*(16+.45*lvl))),Math.floor(inputs+time/60*(40+.5*lvl)))
 recipes[shopIndex(k)].push({id,n:1,time,lvl,xp:xp35({time,lvl}),needs})
}
const miel64=84+11
add64(miel64,CI64,36,60,[[28,2]])   // la cire passe en premier : les bougies en ont besoin
needs64.forEach((needs,n)=>{
 let m=machines64[Math.floor(n/3)],j=n%3,lvl=Math.min(m.lvl+j,99),time=[90+m.lvl,120+Math.round(m.lvl*1.5),150+m.lvl*2][j]
 add64(m.k,P64(n),lvl,time,needs);look18[P64(n)]=m.sign
})
// la cire en dernier dans la liste de la Miellerie
{let l=recipes[shopIndex(miel64)];l.push(l.shift())}
;[['🟠',CU64],['⚪',AG64],['🟡',OR64],['💎',PB64],['🟤',AR64],['🍯',CI64]].forEach(([e,id])=>look18[id]=e)
while(s.stock.length<names.length)s.stock.push(0)
while(s.works.length<recipes.length)s.works.push({slots:2,jobs:[]})

// ---------- Dessins peints ----------
const shopAtlas64=img53('ateliers63.webp'),prodAtlas64=img53('produits63.webp')
const siteArt0_64=siteArt
siteArt=function(k,x,y,flip){
 if(k<84||k>115||!on53()||!ready53(shopAtlas64))return siteArt0_64(k,x,y,flip)
 const i=k-84,r=204/340,sx=(i%5)*360,sy=Math.floor(i/5)*360
 c.save();c.translate(x,y);if(flip)c.scale(-1,1)
 c.drawImage(shopAtlas64,sx,sy,360,360,-180*r,-262*r,360*r,360*r);c.restore()
}
const shopUrl64=i=>cellUrl53(shopAtlas64,(i%5)*360,Math.floor(i/5)*360,360,360,'s64_'+i)
const siteRow0_64=siteRow19
siteRow19=function(k){
 const h=siteRow0_64(k);if(k<84||k>115||!on53())return h
 const u=shopUrl64(k-84);return u?h.replace(/(<img[^>]*class="pic53"[^>]*src=")[^"]*"|(<img[^>]*src=")[^"]*("[^>]*class="pic53")/,(m,a,b,cc)=>a?a+u+'"':b+u+cc):h
}
prodAtlas64.addEventListener('load',()=>{
 const cv=document.createElement('canvas');cv.width=cv.height=80;const g=cv.getContext('2d')
 for(let n=0;first64+n<names.length;n++){
  g.clearRect(0,0,80,80);g.drawImage(prodAtlas64,(n%16)*80,Math.floor(n/16)*80,80,80,0,0,80,80)
  const url=cv.toDataURL('image/png'),id=first64+n;iconUrl53[id]=url
  const im=new Image();im.src=url;pics18[id]=im
 }
 if(typeof revision!=='undefined')revision++
})

// ---------- Carrière : minerais à partir du niveau 24 ----------
const ores64=[[AR64,30],[CU64,30],[AG64,20],[OR64,12],[PB64,8]]
function ore64(){let r=Math.random()*100;for(let [id,w] of ores64){if((r-=w)<0)return id}return AR64}
const back0_64=back50
back50=function(j){
 let q=q50(),job=q.jobs[j];if(!job||left(job[1])||levelNow()<24)return back0_64(j)
 let n=Math.max(1,Math.round(trips50[job[0]].loot/2)),got={}
 back0_64(j)
 for(let i=0;i<n;i++){let id=ore64();s.stock[id]++;got[id]=(got[id]||0)+1}
 setTimeout(()=>change('⛏️ Minerais · '+Object.entries(got).map(([id,v])=>v+' '+names[id]).join(' · ')),900)
}
const panel0_64=panel
panel=function(m){
 const r=panel0_64(m)
 if(m==='carr50'&&q50().on){const lead=document.createElement('p');lead.className='lead50';lead.textContent=levelNow()>=24?'⛏️ Chaque retour rapporte aussi des minerais : argile, lingots de cuivre, d’argent et d’or, pierre bleue.':'🔒 Niveau 24 : la carrière rapportera aussi des minerais (lingots, pierre bleue, argile).';$('modal').querySelector('canvas')?.after(lead)}
 return r
}
