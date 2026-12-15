// V23 · 7 nouvelles machines (kinds 53 à 59, ateliers 10 à 16) et recettes qui utilisent les cultures et fruits des V21 et V22.
// Chargé après vie22.js. Les produits commencent à names.length (111).
const machines23=[
 {k:53,name:'Sucrerie',fee:130,sign:'🍬',lvl:6,look:{l:'#e9a6c0',r:'#f8d3e2',plank:'#fff0f6',roof:['#8f3d6b','#c75b97','#ffd6ea'],ridge:'#ffe6f2',chimney:'#9a5a7a'}},
 {k:54,name:'Filature',fee:150,sign:'🧵',lvl:7,look:{l:'#5a7fb8',r:'#86a8d8',plank:'#c9dbf3',roof:['#2f3f6e','#4b62a3','#b8c9ff'],ridge:'#dfe8ff',chimney:'#5c6a8a'}},
 {k:55,name:'Moulin à huile',fee:160,sign:'🫒',lvl:9,look:{l:'#8a9a3a',r:'#b5c45a',plank:'#e0e8a0',roof:['#4f5a1c','#7a8a2a','#d8e27a'],ridge:'#eef3b8',chimney:'#6b7230'}},
 {k:56,name:'Salon de thé',fee:170,sign:'🍵',lvl:10,look:{l:'#3f8a6a',r:'#6fb894',plank:'#bfe8d2',roof:['#7a2a2a','#b5463a','#ffc0a8'],ridge:'#ffe0d2',chimney:'#6a4a3a'}},
 {k:57,name:'Conserverie',fee:180,sign:'🥫',lvl:11,look:{l:'#c0562a',r:'#e6824a',plank:'#ffc99a',roof:['#4a3a2a','#6e5a42','#c9b08a'],ridge:'#efe0c0',chimney:'#7a5a3a'}},
 {k:58,name:'Chocolaterie',fee:200,sign:'🍫',lvl:13,look:{l:'#6b3a1e',r:'#9a5a32',plank:'#d9a77a',roof:['#3a1e0e','#5e341c','#c98a5a'],ridge:'#f0c9a0',chimney:'#4a2a18'}},
 {k:59,name:'Glacier',fee:220,sign:'🍨',lvl:15,look:{l:'#6ec3d8',r:'#a6e2ef',plank:'#e2f8fd',roof:['#d84a7a','#ff7aa6','#ffe0ec'],ridge:'#fff0f6',chimney:'#9ab8c4'}}]
for(let m of machines23){machines18.push(m);shops.push(m.name);shopPrice.push(m.fee);fees['site'+m.k]=m.fee;siteLevel18[m.k]=m.lvl;shopLook18[m.k]=m.look;recipes.push([])}
// [atelier (kind), nom, prix, secondes, niveau, ingrédients, dessin]
const products23=[
 // Sucrerie
 [53,'Sucre',20,30,6,[[65,2]],['sack','#ffffff','🍬']],
 [53,'Confiture de mûres',48,40,7,[[98,2],[111,1]],['jar','#3a1240']],
 [53,'Sucre d’orge à la menthe',52,45,16,[[111,2],[91,1]],'🍭'],
 [53,'Sirop de grenadine',45,50,18,[[110,1],[111,1]],['bottle','#c8102e']],
 // Filature
 [54,'Tissu de coton',40,45,7,[[70,3]],'🧵'],
 [54,'Couverture en laine',75,60,9,[[8,2],[115,1]],'🛏️'],
 [54,'Tissu indigo',70,60,8,[[115,1],[69,2]],'🪡'],
 [54,'Chemise bleue',130,90,10,[[117,1],[115,1]],'👕'],
 // Moulin à huile
 [55,'Huile de tournesol',40,40,9,[[75,3]],['bottle','#ffd23f']],
 [55,'Huile d’olive',50,45,10,[[102,3]],['bottle','#8a9a2a']],
 [55,'Huile de sésame',40,40,11,[[79,3]],['bottle','#c98a3a']],
 // Salon de thé
 [56,'Tisane à la camomille',45,30,10,[[72,3],[28,1]],'🌼'],
 [56,'Café au lait',45,30,10,[[101,2],[6,1]],'☕'],
 [56,'Chocolat chaud',60,35,13,[[100,1],[6,1],[111,1]],['bowl','#6b3a1e']],
 [56,'Thé vert',40,30,14,[[87,2]],'🍵'],
 [56,'Thé à la menthe',75,40,16,[[87,1],[91,2],[111,1]],'🫖'],
 // Conserverie
 [57,'Frites',50,35,11,[[67,3],[119,1]],'🍟'],
 [57,'Soupe de citrouille',45,40,11,[[68,2],[6,1]],['bowl','#f08a1c']],
 [57,'Riz sauté',55,40,11,[[74,3],[3,1],[77,1]],'🍚'],
 [57,'Cornichons',45,45,12,[[82,3],[111,1]],['jar','#4d9a2e']],
 [57,'Salade composée',80,40,12,[[73,1],[2,1],[82,1],[120,1]],'🥗'],
 [57,'Soupe au brocoli',50,40,15,[[89,2],[6,1]],['bowl','#3f7f34']],
 [57,'Ratatouille',110,70,18,[[94,1],[85,1],[2,2],[120,1]],['bowl','#c8402a']],
 [57,'Houmous',90,55,20,[[96,3],[121,1],[76,1]],['jar','#e0c48a']],
 // Chocolaterie
 [58,'Tablette de chocolat',60,45,13,[[100,2],[111,1]],'🍫'],
 [58,'Bonbons fraise-chocolat',85,50,14,[[135,1],[13,2]],['party','#ffe0ec','#ff4d6d','#6b3a1e']],
 [58,'Gâteau au chocolat',110,80,15,[[135,1],[4,2],[3,2]],['cake','#6b3a1e','#3a1e0e','#c98a5a']],
 [58,'Mendiants aux fruits',95,60,16,[[135,1],[98,1],[108,1]],['pie','#6b3a1e']],
 // Glacier
 [59,'Sorbet à la mangue',55,35,15,[[107,2],[111,1]],'🍧'],
 [59,'Glace à la pêche',65,40,15,[[104,2],[6,1],[111,1]],['cake','#ffd6c0','#ffab76','#fff4e0']],
 [59,'Glace à la noix de coco',60,40,16,[[108,1],[6,1],[111,1]],'🍨'],
 [59,'Sorbet à la pastèque',55,35,19,[[95,1],[111,1]],['cake','#ff8a9a','#2f7d32','#ffe0e4']],
 // Anciennes machines : nouvelles recettes
 [13,'Tarte aux myrtilles',65,50,8,[[99,3],[4,1],[3,1]],['pie','#3d4fa8']],
 [13,'Gâteau à la banane',70,55,13,[[105,2],[4,1],[3,1]],['cake','#fff2b0','#ffe14d','#c9a04a']],
 [13,'Pain à l’avoine',30,30,20,[[97,3]],'🍞'],
 [14,'Yaourt à la myrtille',40,30,8,[[6,1],[99,2]],['jar','#8a8fd8']],
 [32,'Tarte à l’orange',80,55,12,[[103,2],[4,1],[3,1],[111,1]],['pie','#ff8c1a']],
 [33,'Purée de pommes de terre',35,30,6,[[67,3],[6,1]],['bowl','#f3dca0']],
 [33,'Chili aux haricots',55,40,8,[[66,2],[71,1],[2,2]],['bowl','#a83a1a']],
 [33,'Pizza aux champignons',95,60,17,[[4,2],[93,2],[10,1],[2,1]],'🍕'],
 [34,'Jus d’ananas',35,25,10,[[80,2]],['bottle','#f2c53a']],
 [34,'Jus d’orange',40,30,11,[[103,3]],['bottle','#ff8c1a']],
 [34,'Jus de raisin',48,35,16,[[90,3]],['bottle','#6b2f8a']],
 [34,'Jus de grenade',45,35,18,[[110,2]],['bottle','#b0102c']]]
const firstProduct23=names.length
products23.forEach(([k,name,p,time,lvl,needs,art],n)=>{
 let id=firstProduct23+n
 names.push(name);price.push(p)
 recipes[shopIndex(k)].push({id,n:1,time,lvl,xp:3+Math.round(p/12),needs})
 if(Array.isArray(art))draw18[id]=art;else look18[id]=art
 if(Array.isArray(art)){let img=new Image();img.onerror=()=>img.bad=true;img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg18(id));pics18[id]=img}
})
while(s.stock.length<names.length)s.stock.push(0)
while(s.works.length<recipes.length)s.works.push({slots:2,jobs:[]})
// Les commandes peuvent demander les nouveaux produits dès que l’atelier existe et que la recette est débloquée
const goods0_23=availableGoods
availableGoods=function(){
 let ids=goods0_23(),lv=levelNow()
 products23.forEach(([k,,,,lvl],n)=>{if(built(k)&&lv>=lvl&&Math.random()<.5)ids.push(firstProduct23+n)})
 return ids
}
