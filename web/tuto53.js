// V53 · Vrai départ guidé. Chargé après monde53.js, avant cloud18.js.
// Nouvelle partie : seulement la grange (0), le silo (9) et l'étal (2). Le poulailler (1) et le moulin (3) sont « garés » hors de la carte
// jusqu'à ce que le tutoriel les débloque ; le pré des vaches (10) arrive à la fin.
// Rose (portrait peint de personnages53.webp) guide : poser des champs, semer, récolter, stocks, étal, commandes, poulailler.
const park53={1:[0,-4],3:[4,-1]}   // emplacements d'origine
const parked53=o=>o&&o[0]<-50
if(s.start53==null)s.start53=(s.xp===0&&(s.records?.[0]||0)<1)?1:0
if(s.start53===1&&!s.layout53){
 for(let i=items.length-1;i>=0;i--){const k=items[i][2];if(![0,2,9,1,3].includes(k))items.splice(i,1)}
 for(const o of items){if(o[2]===1){o[0]=-99;o[1]=-99}if(o[2]===3){o[0]=-99;o[1]=-95}}
 s.plots=[];s.layout53=1;s.tuto41=0;save()
}
function noPen53(){if(s.start53===1&&!s.pen53){const i=items.findIndex(o=>o[2]===10);if(i>=0){items.splice(i,1);revision++}}}
noPen53()
function unpark53(k){
 const o=items.find(a=>a[2]===k);if(!o||!parked53(o))return
 let [i,j]=park53[k],best=null,bd=1e9
 for(let a=b[0];a<=b[1];a++)for(let d=b[2];d<=b[3];d++){if(!valid(a,d,[a,d,k]))continue;const dist=Math.hypot(a-i,d-j);if(dist<bd){bd=dist;best=[a,d]}}
 if(!best)return note('Libère un peu de place pour le '+(k===1?'poulailler':'moulin'))
 o[0]=best[0];o[1]=best[1];revision++;save()
 const [x,y]=world(o);X=x;Y=y;if(typeof burst==='function'&&!quiet172())burst(x,y)
}
const fields53=()=>items.filter(o=>o[2]===8).length
const fieldBtn53=n=>'<p><button class="action" onclick="edit(\'field\')">🌱 Poser un champ'+(n?' · '+n+' restant'+(n>1?'s':''):'')+'</button></p>'
// nouvelles étapes (on garde le moteur de tuto41 : txt, go, at, el, done, gift)
steps41.length=0
steps41.push(
 {txt:'Bienvenue au <b>Pré Fleuri</b> ! Je suis Rose. Voici ta ferme : la <b>grange</b>, le <b>silo</b> et ton <b>étal</b> de marché. On va la faire grandir ensemble !',go:'C’est parti !'},
 {txt:'Commençons par un <b>champ</b>. Touche le bouton, puis une case d’herbe libre pour le poser.'+fieldBtn53(0),done:()=>fields53()>=1},
 {txt:'Bravo ! Un seul champ, c’est peu… <b>Pose encore 2 champs</b> pour faire un vrai potager.'+fieldBtn53(0),done:()=>fields53()>=3},
 {txt:'Touche un <b>champ vide</b> et choisis le <b>blé</b> 🌾. Garde appuyé en glissant pour semer tous les champs d’un coup.',at:()=>field41(false),done:b=>sow41>b.sow},
 {txt:'Le blé pousse ! Patiente quelques secondes… ou touche un champ et termine-le avec un <b>💎 diamant</b>.',done:()=>s.plots.some(p=>p&&!left(p.end))},
 {txt:'C’est mûr ! <b>Glisse ton doigt</b> (ou la souris, clic enfoncé) sur les champs pour tout récolter.',at:()=>field41(true),done:b=>s.records[0]>b.harvest},
 {txt:'Tes récoltes vont au <b>silo</b>. Ouvre <b>Stocks</b> pour les voir.',el:'barn',done:()=>mode==='silo'||mode==='stock'},
 {txt:'Les villageois et le camion passent <b>commande</b>. Ouvre <b>Commandes</b> pour voir ce qu’ils demandent.',el:'orders',done:()=>mode==='orders'},
 {txt:'Place aux animaux ! Installe ton <b>poulailler</b> : touche le bouton, puis une place libre de <b>3 × 3 cases</b>. Plus tard, tu le retrouves dans <b>Ma ferme → Animaux</b>.<p><button class="action" onclick="edit(\'site1\')">🐔 Installer le poulailler</button></p>',done:()=>{const o=items.find(a=>a[2]===1);return o&&!parked53(o)}},
 {txt:'Tes premières poules sont arrivées ! Touche le <b>poulailler</b> et donne l’<b>aliment pour poules</b> (je t’en offre 3) pour avoir des œufs.',enter:()=>{if(!s.feed53){s.feed53=1;s.stock[63]=(s.stock[63]||0)+3}},at:()=>{const o=items.find(a=>a[2]===1);return o&&!parked53(o)?world(o):null},done:()=>!!s.egg},
 {txt:'Tu connais les bases ! Monte de niveau en récoltant et en livrant les commandes : <b>niveau 2</b> la fabrique d’aliments, <b>niveau 3</b> le moulin et les vaches… Voici un cadeau pour bien démarrer 🎁',go:'Merci Rose !',gift:true})
// entrée d'étape (débloquer un bâtiment) et cadeau final plus généreux
const show0_53=show41
show41=function(){const st=steps41[s.tuto41];if(st?.enter&&s.enter53!==s.tuto41){s.enter53=s.tuto41;st.enter()};show0_53();face53()}
const next0_53=next41
next41=function(){const st=steps41[s.tuto41];if(st?.gift&&!s.tutoGift53){s.tutoGift53=1;s.gems53=(s.gems53||0)+5;s.stock[63]=(s.stock[63]||0)+2}return next0_53()}
const skip0_53=skip41
skip41=function(){unpark53(1);return skip0_53()}
// Rose peinte à la place de l'émoji
function face53(){
 const f=document.querySelector('#tuto41 .face41');if(!f||f.dataset.p53||!ready53(pplAtlas53))return
 const cv=document.createElement('canvas');cv.width=cv.height=120;cv.getContext('2d').drawImage(pplAtlas53,((4*4+3)%5)*180,Math.floor((4*4+3)/5)*180,180,180,0,0,120,120)
 f.dataset.p53=1;f.textContent='';f.style.cssText='background:url('+cv.toDataURL()+') center/cover;border-radius:50%;border:3px solid #7a4a22;width:76px;height:76px;flex:none;box-shadow:0 3px 6px #3e1f0a55'
}
setInterval(face53,600)
css53.textContent+=`#tuto41 .action{display:inline-block;margin-top:6px}#arrow41{filter:drop-shadow(0 3px 2px #0006)}`

// ---------- V54 · Progression : un déblocage par niveau, le poulailler et le moulin se posent soi-même ----------
// Niveau 1 : poulailler · 2 : fabrique d'aliments · 3 : moulin + vaches · 4 : boulangerie + laiterie · 5 : cochons + confiturerie
// 6 : moutons + tissage · 7 : chèvres + pâtisserie · 8 : cuisine · 9 : chevaux + pressoir · 10 : sucrerie · 11 : pêcheur + filature
// 12 : savonnerie · 13 : moulin à huile · 14 : salon de thé · 15 : conserverie · 17 : chocolaterie · 19 : glacier (serre etc. inchangés)
const fixLevel54={1:1,3:3}   // bâtiments fixes : poulailler, moulin
Object.assign(siteLevel18,{15:2,10:3,13:4,14:4,11:5,16:5,12:6,17:6,18:7,32:7,33:8,19:9,34:9,53:10,35:11,54:11,36:12,55:13,56:14,57:15,58:17,59:19})
{const feedLvl={[names.indexOf('Aliment pour poules')]:2,[names.indexOf('Ration')]:2,[names.indexOf('Aliment pour vaches')]:3,[names.indexOf('Aliment pour cochons')]:5,[names.indexOf('Aliment pour moutons')]:6,[names.indexOf('Aliment pour chèvres')]:7,[names.indexOf('Aliment pour chevaux')]:9}
 recipes.forEach((list,i)=>{const need=siteLevel18[shopKind(i)]||1;list.forEach(r=>{r.lvl=Math.max(feedLvl[r.id]||0,r.lvl||1,need)})})}
// plus de pré offert automatiquement : les vaches s'installent au niveau 3 depuis Ma ferme (premier enclos gratuit)
const starter0_54=starter
starter=function(){if(s.start53===1)return;return starter0_54()}
// poser le poulailler (site1) ou le moulin (site3) : on déplace le bâtiment « garé »
if(typeof tools6!=='undefined'){tools6.site1='Place ton poulailler · 3 × 3 cases libres';tools6.site3='Place ton moulin · 3 × 3 cases libres'}
fees.site1=fees.site3=0
const tap0_54=tap
tap=function(u,v){
 const k=tool==='site1'?1:tool==='site3'?3:0
 if(!k){if(tool==='site10')s.pen53=1;return tap0_54(u,v)}
 const o=items.find(a=>a[2]===k);if(!o||!parked53(o)){edit('');return}
 const [x,y]=xy(u,v),[i,j]=tile(x,y),n=[i,j,k]
 if(Math.abs(i+placeOffset(n)+2)<=1&&j+placeOffset(n)+1>=1)return note('Laisse la voie libre pour le camion')
 if(!valid(i,j,n))return note('Il faut 3 × 3 cases libres dans la ferme')
 o[0]=i;o[1]=j;revision++;edit('');save()
 const [wx,wy]=world(o);burst(wx,wy);change((k===1?'Poulailler':'Moulin')+' installé !',3)
}
// Ma ferme : bouton « Installer » tant que le bâtiment n'est pas posé, cadenas avant son niveau
function fixRow54(k){
 const o=items.find(a=>a[2]===k),lock=levelNow()<fixLevel54[k],todo=!o||parked53(o)
 const name=k===1?'Poulailler':'Moulin',info=k===1?'1 aliment pour poules → des œufs':'4 blés → 1 farine'
 const pic=k===1?'poule53_debout.webp?v=54':'bat53_moulin.webp'
 const detail=todo?(lock?'🔒 Niveau '+fixLevel54[k]:'Gratuit · 3 × 3 cases'):info
 return '<div class="row'+(todo&&lock?' locked18':'')+'"><div class="line"><img class="pic53" src="'+pic+'" alt=""><div>'+name+'<small>'+detail+'</small></div></div>'+(todo?btn('Installer',"edit('site"+k+"')",lock):btn('Ouvrir',"panel('"+(k===1?'coop':'mill')+"')"))+'</div>'
}
const listSites0_54=listSites
listSites=function(){
 let h=listSites0_54()
 if(siteTab19===0){const tp=document.createElement('template');tp.innerHTML=h;const r=[...tp.content.querySelectorAll('.row')].find(e=>/Poulailler/.test(e.textContent));if(r){r.outerHTML=fixRow54(1);h=tp.innerHTML}}
 if(siteTab19===1){const tp=document.createElement('template');tp.innerHTML=h;const f=tp.content.querySelector('.row');if(f){f.insertAdjacentHTML('beforebegin',fixRow54(3));h=tp.innerHTML}}
 if(levelNow()<8){const tp=document.createElement('template');tp.innerHTML=h;let hit=false
  tp.content.querySelectorAll('.row').forEach(r=>{if(/Ruche/.test(r.textContent)&&/Installer/.test(r.textContent)){hit=true;r.classList.add('locked18');const sm=r.querySelector('small');if(sm)sm.textContent='🔒 Niveau 8';const bt=r.querySelector('button');if(bt){bt.disabled=true;bt.textContent='Installer'}}})
  if(hit)h=tp.innerHTML}
 return h
}
// cartes « Nouveautés » au passage de niveau
const cards0_54=unlockCards19
unlockCards19=function(l){const out=cards0_54(l);for(const k in fixLevel54)if(fixLevel54[k]===l&&l>1)out.unshift({name:k==1?'Poulailler':'Moulin',pic:'<img src="'+(k==1?'poule53_debout.webp?v=54':'bat53_moulin.webp')+'" width="54" height="54" style="object-fit:contain" alt="">'});return out}
const unl0_54=unlocks18
unlocks18=function(l){const out=unl0_54(l);for(const k in fixLevel54)if(fixLevel54[k]===l&&l>1)out.unshift(k==1?'Poulailler':'Moulin');if(l===8)out.push('Ruche');return out}
