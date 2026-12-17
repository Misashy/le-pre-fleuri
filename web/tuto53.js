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
 {txt:'Touche ton <b>étal</b> et mets du blé en vente : les clients passeront l’acheter.',at:()=>{const o=items.find(a=>a[2]===2);return o?world(o):null},done:()=>(s.stalls||[]).some(a=>a)},
 {txt:'Les villageois et le camion passent <b>commande</b>. Ouvre <b>Commandes</b> pour voir ce qu’ils demandent.',el:'orders',done:()=>mode==='orders'},
 {txt:'Voici ton <b>poulailler</b> ! Touche-le et donne l’<b>aliment pour poules</b> (je t’en offre) pour avoir des œufs.',enter:()=>unpark53(1),at:()=>{const o=items.find(a=>a[2]===1);return o&&!parked53(o)?world(o):null},done:()=>!!s.egg},
 {txt:'Et voici ton <b>moulin</b> : il transforme 4 blés en farine. Ta première <b>vache</b> t’attend aussi dans son pré !',enter:()=>{unpark53(3);s.pen53=1;if(typeof starter==='function')starter();revision++},go:'Super !'},
 {txt:'Tu connais les bases ! Monte de niveau pour débloquer cultures, animaux et ateliers. Voici un cadeau pour bien démarrer 🎁',go:'Merci Rose !',gift:true})
// entrée d'étape (débloquer un bâtiment) et cadeau final plus généreux
const show0_53=show41
show41=function(){const st=steps41[s.tuto41];if(st?.enter&&s.enter53!==s.tuto41){s.enter53=s.tuto41;st.enter()};show0_53();face53()}
const next0_53=next41
next41=function(){const st=steps41[s.tuto41];if(st?.gift&&!s.tutoGift53){s.tutoGift53=1;s.gems53=(s.gems53||0)+5;s.stock[63]=(s.stock[63]||0)+2}return next0_53()}
const skip0_53=skip41
skip41=function(){for(const k of [1,3])unpark53(k);s.pen53=1;if(typeof starter==='function')starter();return skip0_53()}
// Rose peinte à la place de l'émoji
function face53(){
 const f=document.querySelector('#tuto41 .face41');if(!f||f.dataset.p53||!ready53(pplAtlas53))return
 const cv=document.createElement('canvas');cv.width=cv.height=120;cv.getContext('2d').drawImage(pplAtlas53,((4*4+3)%5)*180,Math.floor((4*4+3)/5)*180,180,180,0,0,120,120)
 f.dataset.p53=1;f.textContent='';f.style.cssText='background:url('+cv.toDataURL()+') center/cover;border-radius:50%;border:3px solid #7a4a22;width:76px;height:76px;flex:none;box-shadow:0 3px 6px #3e1f0a55'
}
setInterval(face53,600)
// sécurité : tant que le tutoriel n'a pas débloqué le pré, pas de vache (starter() la recréerait au chargement)
setInterval(noPen53,1000)
css53.textContent+=`#tuto41 .action{display:inline-block;margin-top:6px}#arrow41{filter:drop-shadow(0 3px 2px #0006)}`
