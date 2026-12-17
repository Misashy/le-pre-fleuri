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

// ---------- V56 · Fenêtre de passage de niveau : claire, 10 s, bouton pour fermer ----------
let lvl56=null,lvlTimer56=0
function closeLevel56(){clearTimeout(lvlTimer56);if(lvl56){const el=lvl56;lvl56=null;el.classList.add('out56');setTimeout(()=>el.remove(),260)}}
celebrate172=function(level,bonus){
 if(typeof viewing17!=='undefined'&&viewing17)return
 closeLevel56()
 const gems=level%5?1:3;s.gems53=(s.gems53||0)+gems;if(typeof gemPop53==='function')gemPop53(gems);save()
 const news=unlockCards19(level)
 const el=document.createElement('div');el.id='lvl56';el.setAttribute('role','dialog')
 el.innerHTML='<div class="card56"><button class="x56" aria-label="Fermer">✕</button>'
  +'<div class="star56"><b>'+level+'</b></div><h3>Niveau '+level+' !</h3>'
  +'<div class="gain56"><span>🪙 +'+bonus+'</span><span>💎 +'+gems+'</span></div>'
  +(news.length?'<p class="t56">Tu as débloqué</p><div class="news56">'+news.slice(0,8).map(n=>'<div>'+n.pic+'<small>'+n.name+'</small></div>').join('')+'</div>'+(news.length>8?'<p class="more56">… et '+(news.length-8)+' de plus</p>':''):'')
  +'<button class="action ok56">Super !</button><i class="bar56"></i></div>'
 document.body.append(el)
 el.querySelector('.x56').onclick=el.querySelector('.ok56').onclick=closeLevel56
 el.onclick=e=>{if(e.target===el)closeLevel56()}
 if(typeof emojiPass53==='function')emojiPass53(el)
 lvl56=el;lvlTimer56=setTimeout(closeLevel56,10000)
 ;[523,659,784,1047].forEach((f,i)=>tone13(f,f,i*.105+.12,.52,.038,'triangle'))
}
css53.textContent+=`
#lvl56{position:fixed;inset:0;z-index:400;display:grid;place-items:center;background:#2a14062e;animation:in56 .25s ease-out}
#lvl56.out56{opacity:0;transition:opacity .25s}
@keyframes in56{from{opacity:0}to{opacity:1}}
@keyframes pop56{from{transform:scale(.7)}60%{transform:scale(1.04)}to{transform:scale(1)}}
#lvl56 .card56{position:relative;width:min(400px,calc(100vw - 32px));box-sizing:border-box;padding:56px 22px 22px;text-align:center;color:#5a3214;
 border-style:solid;border-width:26px;border-image:url(kit53_fenetre.webp?v=54) 64 fill / 26px stretch;filter:drop-shadow(0 10px 18px #2a140677);animation:pop56 .4s ease-out}
#lvl56 .star56{position:absolute;left:50%;top:-70px;transform:translateX(-50%);width:120px;height:120px;display:grid;place-items:center;background:var(--star56) center/contain no-repeat}
#lvl56 .star56 b{font-weight:900;font-size:36px;line-height:1;color:#fff;text-shadow:0 2px 0 #a35a00,0 0 6px #7a3d00;margin-top:8px}
#lvl56 h3{margin:0 0 10px;font-size:26px;color:#7a3f12;text-shadow:0 2px 0 #fff3d0}
#lvl56 .gain56{display:flex;justify-content:center;gap:12px;margin-bottom:12px}
#lvl56 .gain56 span{display:inline-flex;align-items:center;gap:6px;padding:6px 14px;font-weight:800;font-size:18px;border-style:solid;border-width:10px;border-image:url(kit53_pastille.webp?v=54) 40 fill / 10px stretch}
#lvl56 .gain56 img{width:26px;height:26px}
#lvl56 .t56{margin:4px 0 8px;font-weight:800;color:#6a3a14}
#lvl56 .news56{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-bottom:12px}
#lvl56 .news56>div{width:78px;display:grid;justify-items:center;gap:3px;padding:6px 2px;border-style:solid;border-width:10px;border-image:url(kit53_miel.webp?v=54) 40 fill / 10px stretch}
#lvl56 .news56 svg,#lvl56 .news56 img,#lvl56 .news56 canvas{width:48px!important;height:48px!important;object-fit:contain}
#lvl56 .news56 small{font-size:11px;font-weight:700;line-height:1.15}
#lvl56 .more56{margin:0 0 10px;font-size:13px}
#lvl56 .ok56{min-width:150px;font-size:17px}
#lvl56 .x56{position:absolute;right:-8px;top:-8px;width:40px;height:40px;border:none;cursor:pointer;font-size:0;background:url(kit53_fermer.webp?v=54) center/contain no-repeat}
#lvl56 .bar56{position:absolute;left:24px;right:24px;bottom:6px;height:4px;border-radius:2px;background:#7a3f1255;transform-origin:left;animation:bar56 10s linear forwards}
@keyframes bar56{from{transform:scaleX(1)}to{transform:scaleX(0)}}`
// étoile peinte de l'en-tête réutilisée
setTimeout(function star56(){const im=document.querySelector('#level img.icon');if(im&&im.src)document.body.style.setProperty('--star56','url("'+im.src+'")');else setTimeout(star56,800)},800)

// ---------- V56 · Stocks : icône du silo peint (Ma ferme garde la grange) ----------
{const icon0_56=icon;icon=function(i,n=0){return i===6?'<img class="icon" src="bat53_silo.webp" alt="" style="object-fit:contain'+(n?';width:'+n+'px;height:'+n+'px':'')+'">':icon0_56(i,n)};if(typeof render==='function')render()}

// ---------- V56 · Chrono de chantier peint (marteau + temps qui défile chaque seconde) ----------
function hammer56(x,y,s){
 c.save();c.translate(x,y);c.rotate(-.6);c.scale(s,s)
 c.lineCap='round';c.lineJoin='round'
 c.fillStyle='#c98a4a';c.strokeStyle='#5a3214';c.lineWidth=2.2;c.beginPath();c.roundRect(-2.6,-4,5.2,20,2.5);c.fill();c.stroke()
 const g=c.createLinearGradient(0,-12,0,-3);g.addColorStop(0,'#e9eef2');g.addColorStop(1,'#8a96a0')
 c.fillStyle=g;c.beginPath();c.roundRect(-10,-12,20,9,3);c.fill();c.stroke()
 c.fillStyle='#ffffffaa';c.beginPath();c.roundRect(-7,-10.5,9,2.2,1);c.fill()
 c.restore()
}
function chrono56(x,y,r,tot){
 const txt=fmt18(r),p=Math.max(0,Math.min(1,1-r/tot))
 c.save();c.font='800 15px system-ui,sans-serif';const tw=c.measureText(txt).width,w=tw+50,h=32,L=x-w/2+8
 c.shadowColor='#2a140655';c.shadowBlur=6;c.shadowOffsetY=3
 const g=c.createLinearGradient(0,y-h/2,0,y+h/2);g.addColorStop(0,'#fff6dc');g.addColorStop(1,'#f0d49a')
 c.fillStyle=g;c.strokeStyle='#7a4a22';c.lineWidth=3;c.beginPath();c.roundRect(L,y-h/2,w-8,h,h/2);c.fill();c.shadowColor='transparent';c.stroke()
 // médaillon avec l'avancement du chantier
 const cx=L+2,R=19
 c.fillStyle='#8a5a2e';c.beginPath();c.arc(cx,y,R,0,7);c.fill()
 c.fillStyle='#fbe3a6';c.beginPath();c.arc(cx,y,R-3.5,0,7);c.fill()
 c.fillStyle='#f6b93b';c.beginPath();c.moveTo(cx,y);c.arc(cx,y,R-3.5,-Math.PI/2,-Math.PI/2+p*Math.PI*2);c.closePath();c.fill()
 c.strokeStyle='#5a3214';c.lineWidth=2.4;c.beginPath();c.arc(cx,y,R,0,7);c.stroke()
 hammer56(cx+1,y+2,.95+.06*Math.sin(t*6))
 c.fillStyle='#5a3214';c.textAlign='left';c.textBaseline='middle';c.fillText(txt,cx+R+6,y+1)
 c.restore()
}
{const live0_56=livestock;livestock=function(){
 const r=live0_56.apply(this,arguments)
 if(!tool&&typeof building53==='function')for(const k in s.build53){if(!building53(+k))continue;const o=built(+k);if(!o||!inView9(...world(o)))continue;const [x,y]=world(o);chrono56(x,y-118,left(s.build53[k]),buildSecs53(+k))}
 return r}}

// ---------- V56 · Villageois : bulle peinte avec ce qu'ils demandent, coche verte quand c'est prêt ----------
function check56(x,y){
 c.save();c.fillStyle='#5fae3a';c.strokeStyle='#2f5d1d';c.lineWidth=2.2;c.beginPath();c.arc(x,y,9,0,7);c.fill();c.stroke()
 c.strokeStyle='#fff';c.lineWidth=2.8;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(x-4.2,y+.3);c.lineTo(x-1,y+3.6);c.lineTo(x+4.6,y-3.4);c.stroke();c.restore()
}
{const walk0_56=walk15;walk15=function(i,x,y,speed,dir,local=false){
 if(!on53()||typeof bubble26!=='function')return walk0_56(i,x,y,speed,dir,local)
 shade(x,y,16,5,.64)
 c.save();c.translate(x,y);c.scale(dir,1);person15(i,speed,!speed);c.restore()
 const tm=terms10(i),visitor=local&&z>.68,v=y-70,bob=quiet172()?0:Math.sin(t*2.4+x*.01)*2
 let w
 if(visitor)w=label(x,v,people15[i][0]+' · +5','#fff7db')
 else{const ids=tm.goods.slice(0,2).map(g=>g[0]);bubble26(x,v+16+bob,ids,0);if(tm.ready)check56(x+ids.length*15+4,v-22+bob);w=44/z}
 hits15.push({x:x+(local?0:town9[0]),y:y+(local?0:town9[1]),w:Math.max(w,44/z),i,local})
}}

// ---------- V57 · Mode test = une partie à part ----------
// Activer : ta partie classique est mise de côté (preFleuriClassic57) et la partie de test s'ouvre
//   (reprise si elle existe déjà dans preFleuriDev57, sinon créée : niveau 99, VIP 15, tout débloqué, tout le stock).
// Désactiver : la partie de test est rangée et ta partie classique revient telle quelle (rechargement).
// La partie de test n'est jamais envoyée vers la sauvegarde du compte.
function unlockAll57(){
 dev0_57(true)
 s.xp=Math.max(s.xp,total25[99]);s.vip53=Math.max(s.vip53||0,2800)
 s.tuto41=99
 for(const k of [1,3])unpark53(k)
 for(let id=0;id<names.length;id++)if(names[id])s.stock[id]=Math.max(s.stock[id]||0,100)
 s.mats18=(s.mats18||[0,0,0,0,0,0]).map(v=>Math.max(v,100))
}
const dev0_57=dev53
dev53=function(on){
 if(on&&!s.dev53){
  save()
  localStorage.preFleuriClassic57=localStorage.preFleuri
  if(localStorage.preFleuriDev57){localStorage.preFleuri=localStorage.preFleuriDev57;location.reload();return}
  unlockAll57();save();location.reload()
 }else if(!on&&s.dev53){
  if(localStorage.preFleuriClassic57){
   save();localStorage.preFleuriDev57=localStorage.preFleuri
   localStorage.preFleuri=localStorage.preFleuriClassic57;localStorage.removeItem('preFleuriClassic57');location.reload()
  }else{   // ancien mode test sans partie mise de côté : on rend pièces, diamants et places
   const b=s.dev53bak||{};dev0_57(false);if(b.xp!=null)s.xp=b.xp;if(b.vip!=null)s.vip53=b.vip;save();if(typeof render==='function')try{render()}catch(e){}
  }
 }
}
// partie déjà en mode test avant cette version : on la complète (niveau 99…)
if(s.dev53&&levelNow()<99){unlockAll57();save()}
// la partie de test ne part pas vers le compte
addEventListener('load',()=>{if(typeof queue18==='function'){const q0=queue18;queue18=function(){if(s.dev53)return;return q0()}}})
// repère « TEST » à côté du pseudo
setInterval(()=>{const h=document.querySelector('header');if(!h)return;let m=document.getElementById('test57');if(s.dev53&&!m){m=document.createElement('span');m.id='test57';m.textContent='PARTIE TEST';h.append(m)}else if(!s.dev53&&m)m.remove()},1000)
css53.textContent+=`#test57{position:fixed;left:118px;top:96px;z-index:60;padding:2px 9px;border-radius:9px;background:#c0392b;color:#fff;font:800 11px system-ui;letter-spacing:.5px;box-shadow:0 2px 0 #7a1f14}`
