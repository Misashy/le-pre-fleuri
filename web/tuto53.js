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
 {txt:'Bravo ! Un seul champ, c’est peu… <b>Pose encore 3 champs</b> pour faire un vrai potager.'+fieldBtn53(0),done:()=>fields53()>=4},
 {txt:'Touche un <b>champ vide</b> et choisis le <b>blé</b> 🌾. Garde appuyé en glissant pour semer tous les champs d’un coup.',at:()=>field41(false),done:b=>sow41>b.sow},
 {txt:'Le blé pousse ! Patiente quelques secondes… ou touche un champ et termine-le avec un <b>💎 diamant</b>.',done:()=>s.plots.some(p=>p&&!left(p.end))},
 {txt:'C’est mûr ! <b>Glisse ton doigt</b> (ou la souris, clic enfoncé) sur les champs pour tout récolter.',at:()=>field41(true),done:b=>s.records[0]>b.harvest},
 {txt:'Tes récoltes vont au <b>silo</b>. Ouvre <b>Stocks</b> pour les voir.',el:'barn',done:()=>mode==='silo'||mode==='stock'},
 {txt:'Les villageois et le camion passent <b>commande</b>. Ouvre <b>Commandes</b> pour voir ce qu’ils demandent.',el:'orders',done:()=>mode==='orders'},
 {txt:'Place aux animaux ! Installe ton <b>poulailler</b> : touche le bouton, puis une place libre de <b>3 × 3 cases</b>. Plus tard, tu le retrouves dans <b>Ma ferme → Animaux</b>.<p><button class="action" onclick="edit(\'site1\')">🐔 Installer le poulailler</button></p>',done:()=>{const o=items.find(a=>a[2]===1);return o&&!parked53(o)}},
 {txt:'Tes premières poules sont arrivées ! Touche le <b>poulailler</b> et donne l’<b>aliment pour poules</b> (je t’en offre 3) pour avoir des œufs.',enter:()=>{if(!s.feed53){s.feed53=1;s.stock[63]=(s.stock[63]||0)+3}},at:()=>{const o=items.find(a=>a[2]===1);return o&&!parked53(o)?world(o):null},done:()=>!!s.egg},
 {txt:'Tu connais les bases ! Monte de niveau en récoltant et en livrant les commandes. Voici un cadeau pour bien démarrer.',go:'Merci Rose !',gift:true})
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
const fixLevel54={1:1,3:3},hive58=11   // bâtiments fixes : poulailler, moulin
Object.assign(siteLevel18,{15:2,10:3,13:4,14:4,11:5,16:5,12:6,17:6,18:7,32:7,33:8,19:9,34:9,53:10,35:11,54:11,36:12,55:13,56:14,57:15,58:17,59:19})
{const feedLvl={[names.indexOf('Aliment pour poules')]:2,[names.indexOf('Ration')]:2,[names.indexOf('Aliment pour vaches')]:3,[names.indexOf('Aliment pour cochons')]:5,[names.indexOf('Aliment pour moutons')]:6,[names.indexOf('Aliment pour chèvres')]:7,[names.indexOf('Aliment pour chevaux')]:9}
 recipes.forEach((list,i)=>{const need=siteLevel18[shopKind(i)]||1;list.forEach(r=>{r.lvl=Math.max(feedLvl[r.id]||0,r.lvl||1,need)})})}
// plus de pré offert automatiquement : les vaches s'installent au niveau 3 depuis Ma ferme (premier enclos gratuit)
const starter0_54=starter
starter=function(){if(s.start53===1)return;return starter0_54()}
// poser le poulailler (site1) ou le moulin (site3) : on déplace le bâtiment « garé »
if(typeof tools6!=='undefined'){tools6.site1='Place ton poulailler · 3 × 3 cases libres';tools6.site3='Place ton moulin · 3 × 3 cases libres'}
fees.site1=0;fees.site3=30   // V67 · moulin : 30 pièces
const tap0_54=tap
tap=function(u,v){
 const k=tool==='site1'?1:tool==='site3'?3:0
 if(!k){if(tool==='site10')s.pen53=1;return tap0_54(u,v)}
 const o=items.find(a=>a[2]===k);if(!o||!parked53(o)){edit('');return}
 const [x,y]=xy(u,v),[i,j]=tile(x,y),n=[i,j,k]
 if(Math.abs(i+placeOffset(n)+2)<=1&&j+placeOffset(n)+1>=1)return note('Laisse la voie libre pour le camion')
 if(!valid(i,j,n))return note('Il faut 3 × 3 cases libres dans la ferme')
 if(k===3&&!s.mill67){if(s.money<30){note('Il faut 30 pièces');return}s.money-=30;s.mill67=1}
 o[0]=i;o[1]=j;revision++;edit('');save()
 const [wx,wy]=world(o);burst(wx,wy);change((k===1?'Poulailler':'Moulin')+' installé !',3)
}
// Ma ferme : bouton « Installer » tant que le bâtiment n'est pas posé, cadenas avant son niveau
function fixRow54(k){
 const o=items.find(a=>a[2]===k),lock=levelNow()<fixLevel54[k],todo=!o||parked53(o)
 const name=k===1?'Poulailler':'Moulin',info=k===1?'1 aliment pour poules → des œufs':'4 blés → 1 farine'
 const pic=k===1?'poule53_debout.webp?v=54':'bat53_moulin.webp'
 const fee=k===3&&!s.mill67?30:0,detail=todo?(lock?'🔒 Niveau '+fixLevel54[k]+' · '+(fee?fee+' pièces':'gratuit'):(fee?fee+' pièces':'Gratuit')+' · 3 × 3 cases'):info
 return '<div class="row'+(todo&&lock?' locked18':'')+'"><div class="line"><img class="pic53" src="'+pic+'" alt=""><div>'+name+'<small>'+detail+'</small></div></div>'+(todo?btn(lock&&fee?fee+' pièces':'Installer',"edit('site"+k+"')",lock||s.money<fee):btn('Ouvrir',"panel('"+(k===1?'coop':'mill')+"')"))+'</div>'
}
const listSites0_54=listSites
listSites=function(){
 let h=listSites0_54()
 if(siteTab19===0){const tp=document.createElement('template');tp.innerHTML=h;const r=[...tp.content.querySelectorAll('.row')].find(e=>/Poulailler/.test(e.textContent));if(r){r.outerHTML=fixRow54(1);h=tp.innerHTML}}
 if(siteTab19===1){const tp=document.createElement('template');tp.innerHTML=h;const rows=[...tp.content.querySelectorAll('.row')],f=rows.find(r=>/Fabrique d’aliments/.test(r.textContent))||rows[0];if(f){f.insertAdjacentHTML(/Fabrique d’aliments/.test(f.textContent)?'afterend':'beforebegin',fixRow54(3));h=tp.innerHTML}}
 if(levelNow()<hive58){const tp=document.createElement('template');tp.innerHTML=h;let hit=false
  tp.content.querySelectorAll('.row').forEach(r=>{if(/Ruche/.test(r.textContent)&&/Installer/.test(r.textContent)){hit=true;r.classList.add('locked18');const sm=r.querySelector('small');if(sm)sm.textContent='🔒 Niveau '+hive58;const bt=r.querySelector('button');if(bt){bt.disabled=true;bt.textContent='Installer'}}})
  if(hit)h=tp.innerHTML}
 return h
}
// cartes « Nouveautés » au passage de niveau
const cards0_54=unlockCards19
unlockCards19=function(l){const out=cards0_54(l);for(const k in fixLevel54)if(fixLevel54[k]===l&&l>1)out.unshift({name:k==1?'Poulailler':'Moulin',pic:'<img src="'+(k==1?'poule53_debout.webp?v=54':'bat53_moulin.webp')+'" width="54" height="54" style="object-fit:contain" alt="">'});return out}
const unl0_54=unlocks18
unlocks18=function(l){const out=unl0_54(l);for(const k in fixLevel54)if(fixLevel54[k]===l&&l>1)out.unshift(k==1?'Poulailler':'Moulin');if(l===hive58)out.push('Ruche');return out}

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
 if(!tool&&typeof building53==='function')for(const k in s.build53){if(!building53(+k))continue;const o=built(+k);if(!o||!inView9(...world(o)))continue;const [x,y]=world(o);drawBuild58(o,+k);chrono56(x,y-150,left(s.build53[k]),buildSecs53(+k))}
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

// ---------- V58 · Rations retirées : chaque animal a son propre aliment, la « ration » ne servait plus à rien ----------
{const i=shops.findIndex(n=>/Fabrique/.test(n));if(i>=0)for(let n=recipes[i].length-1;n>=0;n--)if(recipes[i][n].id===5)recipes[i].splice(n,1)}

// ---------- V58 · Niveaux un peu plus espacés (à partir du niveau 3, ×1,35, même ordre) ----------
const sp58=l=>l<=2?l:Math.round(l*1.35)
for(const k in siteLevel18)siteLevel18[k]=sp58(siteLevel18[k])
recipes.forEach(list=>list.forEach(r=>{r.lvl=sp58(r.lvl||1)}))
for(const id in level21)level21[id]=sp58(level21[id])
if(typeof trees22!=='undefined')trees22.forEach(tr=>{tr[2]=sp58(tr[2])})
for(const k in fixLevel54)fixLevel54[k]=sp58(fixLevel54[k])

// ---------- V58 · Semer : une fois la graine choisie, on peut démarrer le glisser depuis n'importe quel champ vide ----------
let armed58=null
{const sow0_58=sow11;sow11=function(id){const r=sow0_58(id);armed58={id,until:Date.now()+20000};return r}}
addEventListener('pointerdown',e=>{
 if(!armed58||e.target!==cv||e.button>0||tool||typeof start37!=='function')return
 if(Date.now()>armed58.until){armed58=null;return}
 const o=fieldAt(e.clientX,e.clientY)
 if(!o||s.plots[o[3]]){armed58=null;return}   // ailleurs que sur un champ vide : on range la graine
 e.stopPropagation();e.preventDefault()
 drag37={id:armed58.id,x:e.clientX,y:e.clientY,pid:e.pointerId,on:false}
 armed58.until=Date.now()+20000
 start37(e)
},true)

// ---------- V58 · Cadeau de fin de tuto : fenêtre peinte (comme le passage de niveau) ----------
{const next1_58=next41;next41=function(){
 const st=steps41[s.tuto41],gift=st?.gift&&!s.giftCard58
 const r=next1_58.apply(this,arguments)
 if(gift){s.giftCard58=1;save();$('toast').hidden=true;giftCard58()}
 return r
}}
function giftCard58(){
 closeLevel56()
 const pic=typeof uiUrl53!=='undefined'&&uiUrl53.cadeau?'<img src="'+uiUrl53.cadeau+'" alt="">':''
 const el=document.createElement('div');el.id='lvl56';el.setAttribute('role','dialog')
 el.innerHTML='<div class="card56 gift58"><button class="x56" aria-label="Fermer">✕</button><div class="box58">'+pic+'</div><h3>Le cadeau de Rose</h3>'
  +'<div class="news56"><div>'+icon(4,48)+'<small>50 pièces</small></div><div><span class="gem58">💎</span><small>5 diamants</small></div><div>'+product(63)+'<small>2 aliments pour poules</small></div></div>'
  +'<button class="action ok56">Merci !</button></div>'
 document.body.append(el);el.querySelector('.x56').onclick=el.querySelector('.ok56').onclick=closeLevel56
 if(typeof emojiPass53==='function')emojiPass53(el)
 lvl56=el
}
css53.textContent+=`#lvl56 .gift58{padding-top:66px}#lvl56 .box58{position:absolute;left:50%;top:-62px;transform:translateX(-50%);width:110px;height:110px;animation:wob58 1.6s ease-in-out infinite}
#lvl56 .box58 img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 6px 6px #2a140666)}
@keyframes wob58{0%,100%{transform:translateX(-50%) rotate(-4deg)}50%{transform:translateX(-50%) rotate(4deg) scale(1.04)}}
#lvl56 .gem58{font-size:38px;line-height:48px}#lvl56 .gem58 img,#lvl56 .news56 .gem58 img{width:48px!important;height:48px!important}`

// ---------- V58 · Mes quêtes : onglets Quêtes / Défis de la semaine / Histoire du village / Saison / Succès ----------
let questTab58=0
const succ58=[
 ['Fermier','Parcelles récoltées',()=>s.records[0],[10,50,200,750,2000],()=>product(0)],
 ['Cueilleur','Fruits cueillis',()=>s.records[1],[10,50,200,600,1500],()=>product(14)],
 ['Éleveur','Produits des animaux',()=>s.milestones?.[0]||0,[10,50,200,600,1500],()=>product(6)],
 ['Artisan','Lots fabriqués en atelier',()=>s.milestones?.[1]||0,[5,30,120,400,1000],()=>product(9)],
 ['Livreur','Commandes livrées',()=>s.records[2],[5,25,100,300,800],()=>typeof uiImg53==='function'?uiImg53('commandes',48):''],
 ['Pompier','Commandes urgentes',()=>s.stat20?.[1]||0,[2,10,30,80,200],()=>typeof uiImg53==='function'?uiImg53('calendrier',48):''],
 ['Ami du village','Paniers livrés au village',()=>typeof total15==='function'?total15():0,[3,15,50,120,300],()=>typeof uiImg53==='function'?uiImg53('village',48):''],
 ['Pêcheur','Poissons pêchés',()=>s.pond.totals.reduce((a,b)=>a+b,0),[5,25,100,300,800],()=>'<img src="poisson53_truite.webp?v=60" alt="">'],
 ['Marin','Voyages du bateau',()=>s.harbor?.voyages||0,[1,5,20,50,120],()=>'<img src="pe53_bateau.webp?v=60" alt="">'],
 ['Aventurier','Niveau atteint',()=>levelNow(),[5,10,20,35,50],()=>typeof uiImg53==='function'?uiImg53('xp',48):'']]
const gemsTier58=[1,2,3,5,10]
s.succ58??=[];while(s.succ58.length<succ58.length)s.succ58.push(0)
const succReady58=()=>succ58.reduce((n,[, ,get,goals],i)=>n+(s.succ58[i]<5&&get()>=goals[s.succ58[i]]?1:0),0)
function claim58(i){
 const [, ,get,goals]=succ58[i],t=s.succ58[i]
 if(t>=5||get()<goals[t])return
 s.succ58[i]=t+1;const g=gemsTier58[t];s.gems53=(s.gems53||0)+g;if(typeof gemPop53==='function')gemPop53(g)
 save();note('Succès '+succ58[i][0]+' · '+(t+1)+' étoile'+(t?'s':'')+' · +'+g+' 💎');panel('quests')
}
function succHtml58(){
 return '<div class="succ58">'+succ58.map(([name,what,get,goals,pic],i)=>{
  const t=s.succ58[i],v=get(),goal=goals[Math.min(t,4)],done=t>=5,ok=!done&&v>=goal
  const stars=[0,1,2,3,4].map(k=>'<i class="'+(k<t?'on':'')+'"></i>').join('')
  const pct=done?100:Math.min(100,Math.round(v/goal*100))
  return '<div class="row s58'+(ok?' ok58':'')+'"><div class="line"><span class="sp58">'+pic()+'</span><div><b>'+name+'</b><span class="st58">'+stars+'</span><small>'+what+' · '+(done?'terminé !':Math.min(v,goal)+' / '+goal)+'</small><span class="bar58"><i style="width:'+pct+'%"></i></span></div></div>'
   +(done?'':btn('+'+gemsTier58[t]+' 💎','claim58('+i+')',!ok))+'</div>'}).join('')+'</div>'
}
function questTabs58(){
 const m=$('modal'),h2=m.querySelector('h2');if(!h2)return
 const kids=[...m.children]
 // à retirer : bonus tous les 3 objectifs, bouton Commandes, défis de la ferme
 kids.forEach((e,n)=>{
  if(e.classList.contains('bonus'))e.remove()
  else if(e.tagName==='BUTTON'&&e.classList.contains('action')&&/Commandes/.test(e.textContent))e.remove()
  else if(e.tagName==='H3'&&/Défis de la ferme/.test(e.textContent)){let x=e.nextElementSibling;e.remove();while(x&&x.classList.contains('row')){const y=x.nextElementSibling;x.remove();x=y}}
 })
 const groups=[[],[],[],[],[]]
 for(const e of [...m.children]){
  if(e===h2||e.classList.contains('close'))continue
  if(e.classList.contains('defi42'))groups[1].push(e)
  else if(e.classList.contains('story49'))groups[2].push(e)
  else if(e.classList.contains('pass51m'))groups[3].push(e)
  else groups[0].push(e)
 }
 const tabs=['Quêtes','Défis de la semaine','Histoire du village','Saison','Succès'+(succReady58()?' ('+succReady58()+')':'')]
 h2.insertAdjacentHTML('afterend','<div class="tabs cat q58">'+tabs.map((n,i)=>'<button class="'+(questTab58===i?'current':'')+'" onclick="questTab58='+i+';panel(\'quests\')">'+n+'</button>').join('')+'</div>')
 groups.forEach((g,i)=>g.forEach(e=>{if(i!==questTab58)e.remove()}))
 if(questTab58===4)m.querySelector('.q58').insertAdjacentHTML('afterend',succHtml58())
 if(typeof emojiPass53==='function')emojiPass53(m)
}
{const panel1_58=panel;panel=function(m,...a){const r=panel1_58(m,...a);if(m==='quests')try{questTabs58()}catch(e){console.error(e)}return r}}
css53.textContent+=`
.q58{flex-wrap:wrap;gap:4px}.q58 button{font-size:13px}
.succ58 .s58 .line{align-items:center}.succ58 .sp58{width:52px;height:52px;display:grid;place-items:center;flex:none}
.succ58 .sp58 img,.succ58 .sp58 svg{width:48px!important;height:48px!important;object-fit:contain}
.succ58 .st58{display:inline-flex;gap:2px;margin-left:8px;vertical-align:middle}
.succ58 .st58 i{width:16px;height:16px;background:var(--star56) center/contain no-repeat;filter:grayscale(1) opacity(.35)}
.succ58 .st58 i.on{filter:none}
.succ58 .bar58{display:block;height:7px;margin-top:4px;border-radius:4px;background:#7a3f1230;overflow:hidden;width:170px;max-width:100%}
.succ58 .bar58 i{display:block;height:100%;background:linear-gradient(#ffd45a,#e9a21a);border-radius:4px}
.succ58 .ok58{background:#fff3c4}`

// ---------- V58 · Étal : plus de prix sous le client (on touche la bulle de commande au-dessus de sa tête) ----------
{const pill0_58=pill29;pill29=function(...a){if(on53())return;return pill0_58(...a)}}

// ---------- V58 · Chantier animé : le bâtiment monte de bas en haut derrière l'échafaudage, le marteau tape ----------
const buildAnim58=true
const pen58=k=>isPen(k)
function drawBuild58(o,k){
 const [x,y]=world(o),tot=buildSecs53(k),p=Math.max(.04,Math.min(1,1-left(s.build53[k])/tot)),flip=!!o[4]
 const H=pen58(k)?130:200,base=y+36,top=base-(H+36)*p
 // silhouette du bâtiment à venir
 c.save();c.globalAlpha=.18;siteArt1_53(k,x,y,flip);c.restore()
 // partie déjà construite
 c.save();c.beginPath();c.rect(x-170,top,340,base-top+40);c.clip();siteArt1_53(k,x,y,flip);c.restore()
 // échafaudage
 const sx=pen58(k)?70:54,col='#8a5a2e',lt='#c98a4a'
 for(const m of [-1,1]){line(x+m*sx,base-6,x+m*sx,Math.min(top,base-40)-14,4,col);line(x+m*sx-1,base-6,x+m*sx-1,Math.min(top,base-40)-14,1.5,lt)}
 line(x-sx-6,top+2,x+sx+6,top+2,6,col);line(x-sx-6,top,x+sx+6,top,3,lt)
 // marteau qui tape sur le haut du chantier, avec un peu de poussière
 const hit=Math.abs(Math.sin(t*7)),hx=x+sx*.45,hy=top-6
 c.save();c.translate(hx,hy);c.rotate(-1.1+hit*1.1);hammer56(10,-4,1.15);c.restore()
 if(hit<.18)for(let n=0;n<3;n++){const a=n*2.1+t*3;oval(hx+Math.cos(a)*10,hy+2-Math.abs(Math.sin(a))*5,4,3,'#e8d6b0cc')}
}

// ---------- V58 · « Explorer » devient « Monde » ; Villageois : affinité en cœurs (bonus de pièces et d'XP) ----------
{const b=$('explorer172');if(b){for(const n of b.childNodes)if(n.nodeType===3&&/Explorer/.test(n.textContent))n.textContent='Monde'}const nav=$('explore172');if(nav)nav.setAttribute('aria-label','Monde')}
// 5 cœurs : un palier de plus que l'ancienne amitié
levels15.push(16);titles15.push('Meilleurs amis')
const heartPct58=i=>rank15(i)*8          // +8 % de pièces par cœur gagné (jusqu'à +40 %)
const heartXp58=i=>rank15(i)*2           // +2 XP par cœur gagné
{const terms0_58=terms10;terms10=function(i){const r=terms0_58(i);r.amount=Math.round(r.amount*(1+heartPct58(i)/100));return r}}
{const sup0_58=supply10;supply10=function(i,expected){
 const extra=heartXp58(i),c0=change
 change=function(m,x){return c0(m,(x||0)+(x?extra:0))}
 try{return sup0_58(i,expected)}finally{change=c0}
}}
function hearts58(i){const r=rank15(i);return '<span class="hearts58">'+[0,1,2,3,4].map(k=>'<i class="'+(k<r?'on':'')+'"></i>').join('')+'</span>'}
bond15=function(i){
 const r=rank15(i),n=s.pond.orders[i]
 return '<div class="bond15"><b>'+titles15[r]+'</b> · '+n+' livraison'+(n>1?'s':'')+'<div>'+hearts58(i)+'</div><small>'
  +(r>=5?'Affinité maximale : +40 % de pièces et +10 XP par panier':'Bonus actuel : +'+heartPct58(i)+' % de pièces, +'+heartXp58(i)+' XP · prochain cœur à '+levels15[r+1]+' livraisons')+'</small></div>'
}
function villagers58(){
 panel0_53('gift');mode='villagers58'
 $('modal').innerHTML='<button aria-label="Fermer" onclick="closePanel()" class="close wood">×</button><h2>Villageois</h2>'
  +'<p>Chaque panier livré à un villageois fait grandir ton affinité avec lui. Plus il y a de cœurs, plus il te paie et plus tu gagnes d’XP.</p>'
  +people15.map((p,i)=>{const r=rank15(i)
   return '<div class="row v58"><div class="line">'+portrait15(i)+'<div><b>'+p[0]+'</b> · '+p[1]+'<br>'+hearts58(i)+'<small>'+titles15[r]+' · '+s.pond.orders[i]+' livraison'+(s.pond.orders[i]>1?'s':'')+' · +'+heartPct58(i)+' % pièces · +'+heartXp58(i)+' XP</small></div></div>'+btn('Voir','meet15('+i+')')+'</div>'}).join('')
 if(typeof portraits15==='function')portraits15()
}
{const nav=$('explore172');if(nav&&!document.getElementById('villagers58')){const b=document.createElement('button');b.id='villagers58';b.onclick=()=>{nav.hidePopover?.();villagers58()};b.innerHTML='<span>🏘️</span>Villageois';const ref=document.getElementById('neighbors17');nav.insertBefore(b,ref)}}
css53.textContent+=`
.hearts58{display:inline-flex;gap:3px;vertical-align:middle;margin:2px 0}
.hearts58 i{width:18px;height:16px;background:#d9c2a8;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 22'%3E%3Cpath d='M12 21C5 15 1 11.5 1 6.8 1 3.5 3.6 1 6.8 1c2.1 0 4 1.1 5.2 2.9C13.2 2.1 15.1 1 17.2 1 20.4 1 23 3.5 23 6.8 23 11.5 19 15 12 21z'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 22'%3E%3Cpath d='M12 21C5 15 1 11.5 1 6.8 1 3.5 3.6 1 6.8 1c2.1 0 4 1.1 5.2 2.9C13.2 2.1 15.1 1 17.2 1 20.4 1 23 3.5 23 6.8 23 11.5 19 15 12 21z'/%3E%3C/svg%3E") center/contain no-repeat}
.hearts58 i.on{background:linear-gradient(#ff7a8a,#d93a52)}
.v58 .face15{width:58px;height:58px;flex:none;border-radius:50%;background:#f6e3bf}`

// ---------- V59 · Ancien menu « Trophées » retiré (remplacé par l'onglet Succès de Mes quêtes) ----------
{const b=document.getElementById('trophy20');if(b)b.remove()}
css53.textContent+=`#trophy20{display:none!important}`
// icône peinte du bouton Villageois (menu Monde)
setTimeout(function vIcon59(){const sp=document.querySelector('#villagers58 span');if(!sp)return;if(typeof portrait15==='function'){sp.innerHTML=portrait15(2);sp.style.cssText='display:block;width:42px;height:42px;margin:0 auto 2px';const cv2=sp.querySelector('canvas');cv2.style.cssText='width:42px;height:42px;border-radius:50%;background:#f6e3bf;box-shadow:0 0 0 2px #7a4a22';portraits15()}else setTimeout(vIcon59,700)},700)
css53.textContent+=`#explore172 #log12{grid-column:span 1;display:grid;justify-items:center;align-content:center;min-height:84px;font-size:14px}`
