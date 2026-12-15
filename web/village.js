const levelNow=()=>lv25(s.xp)
s.bag??=[]
s.tiles??={}
s.cleared??=[]
s.climate??='auto'
if(s.climate==='nuit')s.climate='soleil' // V29 : toujours jour
s.records??=[0,0,0]
s.medals??=[0,0,0]
const cropSprite=i=>i===12?27:i===13?28:i+8
const tools6={path:'Trace le chemin en glissant',fence:'Trace la clôture en glissant',rubber:'Efface les chemins et les barrières',store:'Touche un décor, un arbre ou un champ vide',turn:'Touche un bâtiment pour changer de façade',clear:'Touche un rocher ou un arbre pour le retirer',move:'Fais glisser un élément pour le déplacer'}
const decorNames=['Puits','Fontaine','Banc','Charrette fleurie','Arche fleurie','Lanternes']
const buildNames={4:'Pommier',5:'Sapin',8:'Champ'}
Object.assign(fees,{prop21:18,prop22:28,prop23:10,prop24:16,prop25:22,prop26:15})
let category=0,holding=null,painting=false,stroke='',direction=0,dragItem=false,grab=[0,0]
function catalog(){
let cards=[
[['move','Déplacer','Glisser-déposer','✥'],['turn','Retourner','Deux façades','⟳'],['store','Ranger','Garder en réserve','📦'],['clear','Défricher','Arbres et rochers','🪓'],['field','Champ','25 pièces','8.webp'],['sites','Bâtiments','Élevage et ateliers','v0.webp']],
[['path','Chemin','Pose gratuite','🟫'],['fence','Clôture','Pose gratuite','🪵'],['rubber','Effacer','Chemins et clôtures','🧽']],
[['tree','Pommier','15 pièces · fruits','4.webp'],['pine','Sapin','10 pièces','5.webp'],...decorNames.map((name,i)=>['prop'+(21+i),name,fees['prop'+(21+i)]+' pièces'+(typeof charmOld28!=='undefined'?' · ✨'+charmOld28[21+i]:''),i===4?'🌸':i===5?'🏮':'d'+i+'.webp']),...(typeof cards28!=='undefined'?cards28():[])],
s.bag.map((o,i)=>typeof deco28!=='undefined'&&deco28[o[2]]?['bag'+i,deco28[o[2]].n,'Replacer',icon28(o[2])]:['bag'+i,buildNames[o[2]]||extras11[o[2]-27]||decorNames[o[2]-21],'Replacer',o[2]>=27?pics11[o[2]-27]:o[2]===25?'🌸':o[2]===26?'🏮':o[2]>=21?'d'+(o[2]-21)+'.webp':o[2]+'.webp'])
][category]
return (undo13?btn('↶ Annuler le dernier aménagement','undo13()')+' ':'')+btn('Vergers et compagnons',"siteTab19=2;panel('sites')")+' '+btn('Maison et clôtures',"panel('style9')")+'<div class="tabs cat">'+['Outils','Sol','Décors','Réserve · '+s.bag.length].map((a,i)=>'<button class="'+(category===i?'current':'')+'" onclick="category='+i+';panel(\'build\')">'+a+'</button>').join('')+'</div><small>Solde · '+s.money+' pièces</small>'+(category===2&&typeof charmLine28!=='undefined'?charmLine28():'')+'<div class="catalog">'+cards.map(([id,n,d,img])=>'<button class="part" '+(fees[id]>s.money||typeof lock28!=='undefined'&&lock28(id)?'disabled':'')+' onclick="startBuild(\''+id+'\')">'+(/\.webp$|^data:/.test(img)?'<img src="'+img+'">':'<span>'+img+'</span>')+'<b>'+n+'</b><small>'+d+'</small></button>').join('')+'</div>'+(cards.length?'':'<p>Utilise Ranger pour mettre un objet de côté.</p>')}
function startBuild(k){
if(k==='sites')return panel('sites')
holding=k.startsWith('bag')?s.bag[+k.slice(3)]:null
edit(k)
}
function buildHint(k){
if(k.startsWith('prop'))return 'Place le décor · '+fees[k]+' pièces'
if(k.startsWith('bag'))return 'Replace cet élément'
return tools6[k]}
function canStore(o){return o&&([4,5,8].includes(o[2])||o[2]>=21&&!isShop(o[2])&&o[2]!==60&&o[2]!==61)}
function manage(o,i,j){
if(tool==='turn'){
if(!o||o[2]===8)return note('Choisis un bâtiment ou un décor')
edit('move');select13(o,true);return}
if(tool==='store'){
if(!canStore(o))return note('Choisis un décor, un arbre ou un champ')
if(o[2]===8&&s.plots[o[3]])return note('Récolte ce champ au préalable')
if(o[2]===8&&items.filter(v=>v[2]===8).length===1)return note('Garde un champ dans la ferme')
record13();items.splice(items.indexOf(o),1);s.bag.push(o);revision++;change('Rangé dans la réserve');return}
if(tool==='clear'){
if(!o||![4,5,6].includes(o[2]))return note('Choisis un arbre ou un rocher dans la ferme')
record13();items.splice(items.indexOf(o),1);s.money+=5;revision++;burst(...world(o));change('Terrain dégagé · +5 pièces',2);return}
if(holding){
if(!valid(i,j,holding))return note('Choisis une case libre')
record13();holding[0]=i;holding[1]=j;s.bag.splice(s.bag.indexOf(holding),1);items.push(holding);revision++;edit('');change('Élément replacé')}}
let roadSaved13=false
function roadBrush(x,y){
let [i,j]=tile(...xy(x,y)),key=i+','+j
if(!inside(i,j)||key===stroke)return
stroke=key
if(tool==='rubber'){if(!s.tiles[key])return;if(!roadSaved13){record13(false);roadSaved13=true}delete s.tiles[key]}
else{
if(i===-2&&j>=1||!valid(i,j,[i,j,8],true))return
if(!roadSaved13){record13(false);roadSaved13=true}
s.tiles[key]=tool==='path'?1:2+direction
}
revision++}
function floorPaint(add){
road9()
for(let [pos,id] of Object.entries(s.tiles)){
if(id===1)continue
let [i,j]=pos.split(',').map(Number),[x,y]=iso(i,j)
add(y+15,()=>customRail9(x,y,id===2?54:-54),x)
}}
function rockStrip(k){
let start=k<2?b[2]:b[0],end=k<2?b[3]:b[1]
for(let n=start+1;n<end;n+=4){
let d=b[k]+(k%2?-1:1),i=k<2?d:n,j=k<2?n:d
if(valid(i,j,[i,j,6])&&i!==-2&&j!==-1)items.push([i,j,((n-start-1)/4)%2?6:5])
}}
function apples(o){
if(left(o[5]||0))return note('Pommes dans '+left(o[5])+' s')
if(used(0)+2>s.caps[0])return panel('silo')
s.stock[14]+=2;o[5]=Date.now()+90000;s.records[1]+=2;burst(...world(o));change('+2 pommes · +3 XP',3)}
function today(){return new Date().toLocaleDateString('sv-SE')}
function bonus(){
return '<div class="bonus">'+btn(s.gift===today()?'Cadeau déjà reçu':'Recevoir 35 pièces','gift()',s.gift===today())+'</div><h3>Succès</h3>'+['Récoltes de parcelles','Fruits cueillis','Commandes livrées'].map((a,i)=>{
let n=(s.medals[i]+1)*[20,10,5][i]
return '<div class="row"><div>'+a+'<small>'+s.records[i]+' / '+n+' · 50 pièces</small></div>'+btn('Recevoir','medal('+i+')',s.records[i]<n)+'</div>'}).join('')+btn('Mes quêtes',"panel('quests')")}
function gift(){if(s.gift===today())return;s.gift=today();s.money+=35;closePanel();drop18(1);change('Cadeau du jour · +35 pièces')}
function medal(i){if(s.records[i]<(s.medals[i]+1)*[20,10,5][i])return;s.medals[i]++;s.money+=50;closePanel();change('Succès · +50 pièces',10)}
function travel(x,y,v){glide11=null;closePanel();edit('');X=x;Y=y;z=x===town9[0]&&y===town9[1]?clamp(Math.min((W-14)/525,(H-112)/398),.59,1.32):Math.min(1.15,Math.max(.5,v))}
function valley(){return btn('Carnet de pêche',"panel('journal10')")+' <div class="catalog">'+[['Ferme',0,-59,1,'place0.webp'],['Port des Aigrettes',-1970,1290,1,'place2.webp'],['Étang · Pêche',-2050,-245,1,'d1.webp'],['Village',-2020,390,1,'2.webp'],['Pont du ruisseau',-1400,0,.92,'4.webp'],['Sommets',0,-1020,.75,'d5.webp'],['Forêt',1120,0,.82,'5.webp']].map(([n,x,y,v,img])=>'<button class="part" onclick="travel('+[x,y,v].join()+')"><img src="'+img+'">'+n+'</button>').join('')+'</div><h3>Ambiance</h3><div class="tabs cat">'+['auto','soleil','pluie','orage'].map((k,i)=>'<button class="'+(s.climate===k?'current':'')+'" onclick="s.climate=\''+k+'\';save();panel(\'valley\')">'+['Auto','Soleil','Pluie','Orage'][i]+'</button>').join('')+'</div><small>En mode auto, la météo change de temps en temps. Il fait toujours jour.</small>'+seasons13()}
function landscape(){
if(X-W/2/z<-1170&&Math.abs(Y)<H/2/z+210){
for(let i=-12;i<=12;i++){
let x=-1410+i*13,h=15*Math.cos(i*.13)
line(x,-31-h,x,31-h,15,'#703e24');line(x,-34-h,x,27-h,12,i%2?'#e7aa58':'#d18b46')
}
for(let y of [-35,31])for(let i=-3;i<=3;i++){
let x=-1410+i*52,v=y-15*Math.cos(i*.52)
if(i<3)rail(x,v,52,15*(Math.cos(i*.52)-Math.cos((i+1)*.52)))
post(x,v)
}}
if(Y-H/2/z<-750)for(let i=-7;i<=7;i++){let x=i*245,y=-910+Math.cos(i*3)*58;shade(x,y,210,48);sprite(26,x,y,340+rand(i,8)*125)}
}
const night=()=>0 // V29 : plus de nuit, il fait toujours jour
function ambient(){
if(tool)return
let dark=night(),rain=s.climate==="orage"||s.climate==='pluie'||s.climate==='auto'&&Date.now()%240000<30000
if(!s.light){
for(let k of [3,13,14,15,16,17,32,33,34,35,36,53,54,55,56,57,58,59]){
let o=built(k);if(!o||k===3||!s.works[shopIndex(k)].jobs.some(j=>left(j.end)))continue
let [u,v]=world(o)
for(let i=0;i<4;i++){let f=(t*.36+i/4)%1;oval(u+(k>=16?(o[4]?34:-34):0)+15*f,v-(k>=16?104:83)-55*f,4+10*f,5+8*f,'rgba(255,251,236,'+(.55*(1-f))+')')}}
for(let i=0;i<4;i++){
let a=(t*54+i*39)%1750-875,d=-220+i*16+35*Math.sin(t*.6),h=Math.sin(t*6+i)*5
line(a-7,d+h,a,d,2,'#443933');line(a,d,a+7,d+h,2,'#443933')}
}
c.save();let r=cv.width/W;c.setTransform(r,0,0,r,0,0)
if(dark||rain){c.fillStyle='rgba(25,34,93,'+(.44*dark+(rain?.12:0))+')';c.fillRect(0,0,W,H)}
if(dark>.2)for(let o of items.filter(o=>[0,1,2,13,14,15,16,17,26,32,33,34,35,36,53,54,55,56,57,58,59].includes(o[2]))){
let [a,b]=world(o);let x=W/2+(a-X)*z,y=H/2+(b-Y)*z
let gr=c.createRadialGradient(x,y,0,x,y,57*z);gr.addColorStop(0,'rgba(255,201,87,'+dark*.63+')');gr.addColorStop(1,'#ffb63700');oval(x,y,57*z,57*z,gr)}
if(rain&&!s.light)for(let i=0;i<115;i++){let x=(rand(i,3)*W+t*67)%W,y=(rand(i,5)*H+t*470)%H;line(x,y,x+2,y+12,1.3,'#e1faff91')}
c.restore()}
function plantMenu(){return [0,1,2,12,13].map(i=>'<div class="row">'+product(i)+'<div>'+names[i]+' × '+s.stock[i]+'<small>Pousse en '+fmt18(secs[i])+' · '+cost[i]+' pièces à vide · vente '+price[i]+' pièces</small></div>'+btn('Choisir','closePanel();choose('+i+')')+'</div>').join('')}
