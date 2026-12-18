// V68 · Retours téléphone : boutons 💎 qui ne répondaient pas, nouveaux délais d'élevage, village verrouillé
// avec demandes d'une heure, parcours de saison retiré, coursière animée (un ingrédient ×3/6/9), caméra sur la
// péniche à l'ouverture, pastille du concours masquée, encadrés du HUD stables, barre du bas centrée,
// graphismes par défaut (60 images/s, qualité élevée, économie de batterie non, compteur non).
// Sauvegarde : s.gfx68 (0/1), s.vreq68 ({i:{end,back}}), s.cour65.ph/t0/t1/back/offer/pick. Chargé en dernier.

// ---------- 1. Délais (secondes) ----------
// Vaches 45 min, cochons 3 h, moutons 4 h, chèvres 5 h, chevaux 6 h · poules 15 min · miel 25 min
// dur68 et egg68 sont déclarés en tête de game.js (utilisés dès le premier dessin)

// Prix des abris (construction de l'enclos et chaque agrandissement) : vaches 20, cochons 150, moutons 300, chèvres 1 000
Object.assign(fees,{site10:20,site11:150,site12:300,site18:1000})

// ---------- 2. Boutons 💎 : déclenchés au toucher ----------
// Les bulles (poulailler, enclos, ateliers…) se redessinent chaque seconde : sur téléphone le bouton
// était remplacé entre l'appui et le relâchement, et le « click » se perdait. On déclenche au relâchement
// sur le bouton présent à cet endroit, puis on ignore le click natif qui suit.
{let down68=null,mute68=0
 const hot68=b=>b&&!b.disabled&&(b.classList.contains('gem53')||/💎/.test(b.textContent)||!!b.closest('#pen25')&&!b.classList.contains('dish24'))
 addEventListener('pointerdown',e=>{const b=e.target.closest?.('button');down68=hot68(b)?{x:e.clientX,y:e.clientY,id:e.pointerId,b,txt:b.textContent}:null},true)
 addEventListener('pointerup',e=>{
  const d=down68;down68=null;if(!d||d.id!==e.pointerId||Math.hypot(e.clientX-d.x,e.clientY-d.y)>14)return
  let b=document.elementFromPoint(e.clientX,e.clientY)?.closest('button')
  if(!hot68(b))b=d.b.isConnected&&hot68(d.b)?d.b:null
  if(!b)return
  mute68=performance.now()+650;e.preventDefault()
  b.click()
 },true)
 addEventListener('click',e=>{if(e.isTrusted&&performance.now()<mute68){mute68=0;e.preventDefault();e.stopPropagation()}},true)
}

// ---------- 3. Graphismes par défaut ----------
if(!s.gfx68){
 s.gfx68=1;s.fps60=2;s.quality13=2;s.light=false;s.eco43=2
 if(s.fps9){s.fps9=false;const f=$('fps9');if(f)f.hidden=true}
 try{if(typeof work60!=='undefined')work60=[];if(typeof auto30_60!=='undefined')auto30_60=false}catch(e){}
 try{resize()}catch(e){};save()
}

// ---------- 4. Village : verrouillé jusqu'au niveau 10 + achat, puis demandes d'une heure ----------
const villOpen68=()=>levelNow()>=10&&!!s.vill67
s.vreq68??={}
function vreq68(i){
 const now=Date.now();let r=s.vreq68[i]
 if(!r)r=s.vreq68[i]={end:now+3600000,back:0}
 return r
}
function villTick68(){
 if(!villOpen68()||viewing17)return
 const now=Date.now()
 people15.forEach((p,i)=>{
  const r=vreq68(i)
  if(r.back){if(now>=r.back){r.back=0;r.end=now+3600000;save()}}
  else if(now>r.end){r.back=now+600000+Math.floor(Math.random()*600000);save();note('⏳ '+p[0]+' n’a pas eu son panier à temps et repart')}
 })
}
setInterval(villTick68,4000)
const away68=i=>villOpen68()&&!!vreq68(i).back
const min68=ms=>Math.max(1,Math.ceil(ms/60000))+' min'
{const walk0_68=walk15;walk15=function(i,x,y,speed,dir,local=false){
 if(villOpen68()){if(!local&&vreq68(i).back)return;return walk0_68.apply(this,arguments)}
 shade(x,y,16,5,.64);c.save();c.translate(x,y);c.scale(dir,1);person15(i,speed,!speed);c.restore()   // sans demande
}}
{const meet0_68=meet15;meet15=function(i,local=false){
 if(!villOpen68())return panel('village')
 if(vreq68(i).back)return note(people15[i][0]+' est reparti·e · revient dans '+min68(vreq68(i).back-Date.now()))
 return meet0_68.apply(this,arguments)
}}
{const sup0_68=supply10;supply10=function(i,expected){
 if(!villOpen68()||vreq68(i).back)return
 const before=s.pond.orders[i],r=sup0_68.apply(this,arguments)
 if(s.pond.orders[i]>before){s.vreq68[i]={end:Date.now()+3600000,back:0};save()}
 return r
}}
{const dlg0_68=dialog15;dialog15=function(){
 const r=vreq68(who15),h=dlg0_68.apply(this,arguments)
 return '<p class="t68">⏳ Il te reste <b>'+min68(r.end-Date.now())+'</b> pour livrer ce panier, sinon '+people15[who15][0]+' repart.</p>'+h
}}
{const board0_68=board10;board10=function(){
 const h=board0_68.apply(this,arguments)
 return '<p class="t68">Chaque villageois attend son panier 1 heure, puis il repart et revient plus tard.</p>'+h
}}
{const panel0_68=panel;panel=function(m){
 if((m==='orders10'||m==='talk15')&&!villOpen68()&&!viewing17)return panel0_68('village')
 return panel0_68.apply(this,arguments)
}}

// ---------- 5. Parcours de saison retiré (le pass de saison du menu Monde reste) ----------
earn51=function(){}
badge51=function(){document.querySelectorAll('.badge51').forEach(b=>b.remove())}
dailyBoard=dailyBoard0_51
document.getElementById('pass51')?.remove()
{const panel1_68=panel;panel=function(m){if(m==='pass51')return;return panel1_68.apply(this,arguments)}}

// ---------- 6. Pastille du concours agricole masquée (le concours reste dans Monde → Événement) ----------
pill66=function(){const el=$('pill66');if(el)el.hidden=true}
pill66()

// ---------- 7. Péniche : la caméra va à l'embarcadère quand on l'ouvre ----------
{const open0_68=bargeOpen67;bargeOpen67=function(){
 const was=s.barge65.open;open0_68.apply(this,arguments)
 if(!was&&s.barge65.open){closePanel();travel(bargeX65()+40,bargeY65-30,1);setTimeout(()=>{if(!mode)panel('barge65')},2200)}
}}

// ---------- 8. Coursière : elle arrive, on choisit un ingrédient ×3/6/9, elle part et revient avec le panier ----------
// ph : 0 absente · 1 arrive · 2 attend ton choix · 3 repart chercher · 4 revient · 5 te tend le panier
{const c=s.cour65;c.ph??=0;if(c.parcel.length&&Array.isArray(c.parcel[0]))c.parcel=[]}
const WALK68=7000,AWAY68=120000
const courMark68=()=>{const c=s.cour65;c.parcel=c.ph===2||c.ph===5?[1]:[]}
courTick65=function(){
 const c=s.cour65,now=Date.now();if(levelNow()<14)return
 const on=c.until>now
 if(c.until&&!c.trial68)c.trial68=1   // déjà abonné avant la V68c : pas d'essai
 if(c.ph===0&&!c.trial68&&!viewing17){c.ph=1;c.t0=now;c.intro=1;c.offer=pick65(4);save()}   // V68c · première visite : présentation
 if(c.ph===0&&on&&now>=c.next){c.ph=1;c.t0=now;c.offer=pick65(4);c.next=now+7200000;save()}
 if(c.ph===1&&now-c.t0>=WALK68){c.ph=2;if(c.intro&&!mode&&!tool&&!viewing17)setTimeout(()=>{if(!mode)panel('cour65')},400)}
 if(c.ph===2&&!on&&!c.intro)c.ph=0
 if(c.ph===3&&now>=c.back)c.ph=4
 if(c.ph===4&&now-c.back>=WALK68)c.ph=5
 courMark68();badge65()
}
function courTrial68(){
 const c=s.cour65,now=Date.now();if(c.trial68||!c.intro)return
 c.trial68=1;c.intro=0;c.until=Math.max(c.until,now)+86400000;c.next=now+7200000;save()
 change('🎁 Essai gratuit : Tatiana passe toutes les 2 heures pendant 1 jour');panel('cour65')
}
let courSel68=null
function courGrid68(){   // V68d · tous les ingrédients débloqués ; on en touche un, puis on choisit ×3, ×6 ou ×9
 const ids=pool65().sort((a,b)=>price[a]-price[b]);if(!ids.includes(courSel68))courSel68=ids[0]
 return '<div class="grid68">'+ids.map(id=>'<button class="ing68'+(id===courSel68?' on68':'')+'" onclick="courSel68='+id+';panel(\'cour65\')" title="'+names[id]+'">'+product(id)+'</button>').join('')+'</div>'+
  '<div class="row cour68"><div class="line">'+product(courSel68)+'<div>'+names[courSel68]+'<small>'+(s.stock[courSel68]||0)+' en stock</small></div></div><div class="q68">'+[3,6,9].map(n=>{const k=courCost68(courSel68,n);return btn('×'+n+' · '+k+' 🪙','courPick68('+courSel68+','+n+')',s.money<k)}).join('')+'</div></div>'
}
function courCost68(id,n){return Math.max(5,Math.round(price[id]*n*.6))}
function courPick68(id,n){
 const c=s.cour65,cost=courCost68(id,n);if(c.ph!==2)return
 if(s.money<cost)return note('Il faut '+cost+' pièces')
 s.money-=cost;c.pick=[id,n];c.ph=3;c.t1=Date.now();c.back=c.t1+WALK68+AWAY68;courMark68()
 closePanel();change('📦 Tatiana part chercher '+n+' × '+names[id].toLowerCase())
}
function courTake68(){
 const c=s.cour65;if(c.ph!==5||!c.pick)return
 const [id,n]=c.pick;s.stock[id]=(s.stock[id]||0)+n;c.pick=null;c.ph=0;courMark68()
 const p=courPos65();if(p){burst(p[0],p[1]-30);drop18(.06,p[0],p[1]-30)}
 closePanel();change('🧺 '+n+' × '+names[id].toLowerCase()+' rangés dans la grange',3)
}
function basket68(x,y){   // panier d'osier peint
 c.save();c.translate(x,y)
 c.strokeStyle='#6b3f17';c.lineWidth=2.2;c.beginPath();c.ellipse(0,-9,8,9,0,Math.PI,0);c.stroke()
 const g=c.createLinearGradient(0,-4,0,8);g.addColorStop(0,'#d39a52');g.addColorStop(1,'#8a5422')
 c.fillStyle=g;c.strokeStyle='#5c3313';c.lineWidth=1.3;c.beginPath();c.moveTo(-10,-4);c.lineTo(10,-4);c.lineTo(7,7);c.lineTo(-7,7);c.closePath();c.fill();c.stroke()
 c.strokeStyle='rgba(92,51,19,.55)';c.lineWidth=.8;for(let k=-6;k<=6;k+=3){c.beginPath();c.moveTo(k,-3);c.lineTo(k*.75,6);c.stroke()}
 c.beginPath();c.moveTo(-9,1.5);c.lineTo(9,1.5);c.stroke()
 c.fillStyle='#e9c27f';c.beginPath();c.ellipse(0,-4,10,2.4,0,0,7);c.fill();c.strokeStyle='#5c3313';c.stroke()
 c.restore()
}
const A68={};['panier_marche','panier_dos','panier_tend','panier'].forEach(k=>{const im=new Image();im.src='v68_'+k+'.webp?v=73';A68[k]=im})
drawCour65=function(){
 if(tool||levelNow()<14)return
 const cs=s.cour65,ph=cs.ph,now=Date.now();if(!ph)return
 const p=courPos65();if(!p)return
 const E=[p[0]-250,p[1]+125],E2=[p[0]+250,p[1]-125]   // arrivée par le bas-gauche, départ vers le haut-droite
 let x=p[0],y=p[1],walk=false,flip=false,im=null,alt=null
 if(ph===1){const f=clamp((now-cs.t0)/WALK68,0,1);x=E[0]+(p[0]-E[0])*f;y=E[1]+(p[1]-E[1])*f;walk=f<1;flip=true}          // elle monte vers la droite : dessin retourné
 if(ph===3){const f=(now-cs.t1)/WALK68;if(f>=1)return;x=p[0]+(E2[0]-p[0])*f;y=p[1]+(E2[1]-p[1])*f;walk=true;im=A68.panier_dos}   // de dos, panier vide au bras
 if(ph===4){const f=clamp((now-cs.back)/WALK68,0,1);x=E2[0]+(p[0]-E2[0])*f;y=E2[1]+(p[1]-E2[1])*f;walk=f<1;im=A68.panier_marche}  // revient avec le panier plein
 if(ph===5)im=A68.panier_tend
 if(!inView9(x,y,100))return
 const bob=walk&&!quiet172()?Math.abs(Math.sin(t*6.4))*1.2:0   // V68l : petit rebond au rythme des pas, sans balancement
 if(!im||!ready53(im)){alt=ph>=4;im=walk?A65.cour_marche:ph===2&&!quiet172()&&Math.floor(t/1.4)%2?A65.cour_salue:A65.cour_debout}
  if(!ready53(im))return
 const h=62,w=h*im.naturalWidth/im.naturalHeight,tilt=0
 shade(x,y,16,5,.4)
 c.save();c.translate(x,y-(walk?0:bob));c.rotate(tilt);c.scale(flip?-1:1,1);if(walk&&!quiet172())legs68(im,0,0,im.naturalWidth,im.naturalHeight,-w/2,-h,w,h,t*6.2,.16);else c2d65(im,-w/2,-h,w,h);c.restore()
 if(alt)basket68(x+15,y-20-bob)   // panier dessiné si la planche n'est pas chargée
 if(ph===5&&cs.pick&&typeof bubble26==='function')bubble26(x,y-62+(quiet172()?0:Math.sin(t*2.4)*2),[cs.pick[0]],0)
 if(ph===2||ph===5)targets.push({cour65:true,x,y:y+4,w:40,h:70})
}
{const panel2_68=panel;panel=function(m){
 if(m!=='cour65'||viewing17)return panel2_68.apply(this,arguments)
 courTick65();const cs=s.cour65,on=cs.until>Date.now()
 if(!on&&!cs.ph)return panel2_68.apply(this,arguments)
 panel2_68('gift');mode='cour65'
 let h='<button aria-label="Fermer" onclick="closePanel()" class="close wood">×</button><h2>📦 Tatiana, la coursière</h2><div class="row65 cour68c"><img class="who65" src="'+(cs.ph===5||cs.ph===4?'v68_panier_tend.webp?v=73':cs.ph===3?'v68_panier_dos.webp?v=73':src65(cs.ph===2?'cour_salue':'cour_debout'))+'" alt=""><div class="side65 wide65">'
 if(cs.intro&&cs.ph<=2){
  h+='<p>« Bonjour ! Moi, c’est <b>Tatiana</b>, la coursière du village. Je parcours la vallée avec mon panier : dis-moi l’ingrédient qu’il te manque, et je te le rapporte, un peu moins cher qu’au marché. »</p>'+
   '<p>« Pour faire connaissance, je t’offre <b>1 jour d’essai gratuit</b> : je passe toutes les 2 heures. Ensuite, tu pourras t’abonner en 💎 si mes services te plaisent. »</p>'+
   (cs.ph===2?btn('🎁 Essayer 1 jour gratuit','courTrial68()'):'<p><i>Tatiana arrive…</i></p>')
  $('modal').innerHTML=h+'</div></div>';return
 }
 if(cs.ph===2){
  h+='<p>Choisis <b>un ingrédient</b> parmi tout ce que tu as débloqué : Tatiana part le chercher et te le rapporte dans son panier.</p>'+
   courGrid68()
 }else if(cs.ph===1)h+='<p>Tatiana arrive à la ferme…</p>'
 else if(cs.ph===3||cs.ph===4)h+='<p>Tatiana est partie chercher <b>'+cs.pick[1]+' × '+names[cs.pick[0]].toLowerCase()+'</b>. Retour dans <b>'+fmt50(Math.max(1,Math.ceil((cs.back+WALK68-Date.now())/1000)))+'</b>.</p>'
 else if(cs.ph===5)h+='<p>Tatiana est revenue avec ton panier : <b>'+cs.pick[1]+' × '+names[cs.pick[0]].toLowerCase()+'</b>.</p>'+'<div class="bask68"><img src="v68_panier.webp?v=73" alt="">'+product(cs.pick[0])+'<b>×'+cs.pick[1]+'</b></div>'+btn('🧺 Récupérer le panier','courTake68()')
 else h+='<p>Tatiana repassera dans <b>'+fmt50(left(cs.next))+'</b>.</p>'
 if(on)h+='<p>Abonnement : encore <b>'+fmt50(left(cs.until))+'</b></p>'
 h+='<div class="plans65">'+courPlans65.map(([n,g],i)=>btn((on?'+ ':'')+n+' · '+g+' 💎','courSub65('+i+')')).join('')+'</div>'
 $('modal').innerHTML=h+'</div></div>'
}}
setInterval(()=>{courTick65()},1000)

// ---------- 9. Encadrés du HUD : pile stable sous le profil ----------
// Quête, Urgent et fête de saison s'empilent sous le profil. Si la quête est cachée (vue du village),
// l'Urgent prend sa place au lieu de sauter en haut de l'écran sur le profil.
function hud68(){
 const p=$('profile'),q=$('quest');if(!p)return
 const a=p.getBoundingClientRect();if(!a.height)return
 const vis68=e=>e&&!e.hidden&&getComputedStyle(e).display!=="none"&&e.getBoundingClientRect().height>0
 const qr=vis68(q)?q.getBoundingClientRect():null
 let y=Math.round(qr&&qr.height?qr.bottom+6:a.bottom+6),x=Math.round(qr&&qr.height?qr.left:a.left)
 const root=document.documentElement.style
 const zz=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hz68'))||1
 root.setProperty('--hud68x',Math.round(x/zz)+'px');root.setProperty('--u68y',Math.round(y/zz)+'px')
 const u=typeof urgentButton19!=='undefined'&&!urgentButton19.hidden?urgentButton19.getBoundingClientRect():null
 if(u&&u.height)y+=Math.round(u.height)+6
 root.setProperty('--f68y',Math.round(y/zz)+'px')
}
setInterval(hud68,250);addEventListener('resize',()=>requestAnimationFrame(hud68));hud68()

document.head.insertAdjacentHTML('beforeend',`<style id="fixes68">
html body #urgent19{top:var(--u68y,110px)!important;left:var(--hud68x,8px)!important;transition:none!important}
html body #fete20{top:var(--f68y,150px)!important;left:var(--hud68x,8px)!important}
html body #pill66{display:none!important}
html body footer button.big,html body footer button.phone14{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;text-align:center!important;white-space:nowrap!important;gap:0!important}
html body footer button.big>img,html body footer button.phone14>img{margin:0 auto!important;display:block!important}
html body footer button.big{letter-spacing:-.2px}
@media (max-width:1000px){html body footer button.big{font-size:12px!important}}
.bask68{display:flex;align-items:center;justify-content:center;gap:10px;margin:4px 0 8px}.bask68>img{height:58px;width:auto}.bask68 .icon,.bask68>img+*{width:40px!important;height:40px!important;margin:0!important;flex:none}.bask68 b{font-size:20px;color:#7a3f10}
.t68{margin:2px 0 8px;font-size:13px;color:#8a4b14;text-align:center}
.grid68{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;max-height:120px;overflow-y:auto;margin:4px 0 6px;padding:2px}.ing68{width:44px;height:44px;padding:3px!important;border-radius:10px;background:#fff6dc;border:2px solid #e2c58a;display:grid;place-items:center}.ing68 .icon,.ing68 img{width:34px!important;height:34px!important;margin:0!important}.ing68.on68{border-color:#4f9a2c;background:#e6f7c9;box-shadow:0 0 0 2px #8fd05a}\n.cour68{align-items:center}.cour68 .q68{display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end}.cour68 .q68 .action,.cour68 .q68 button{margin:0!important;padding:5px 8px!important;font-size:12.5px!important;width:auto!important}
</style>`)

// ---------- 10. Minuteurs de la carte en min / h (les délais sont maintenant longs) ----------
const short68=sec=>sec>=3600?Math.floor(sec/3600)+' h '+String(Math.floor(sec%3600/60)).padStart(2,'0'):sec>=60?Math.ceil(sec/60)+' min':sec+' s'
{const label0_68=label;label=function(x,y,msg,...r){
 if(typeof msg==='string'){const m=/^(.*?)(\d+) s$/.exec(msg);if(m&&+m[2]>=60)msg=m[1]+short68(+m[2])}
 return label0_68.call(this,x,y,msg,...r)
}}
{const note0_68=note;note=function(msg,...r){
 if(typeof msg==='string'){const m=/^(.*?)(\d+) s$/.exec(msg);if(m&&+m[2]>=60)msg=m[1]+short68(+m[2])}
 return note0_68.call(this,msg,...r)
}}


// ---------- 11. Concours sur la carte : stand avec tente, fanions et pancarte ----------
// Au bord du chemin, au nord de la ferme. Visible dès le niveau 9 ; toucher le stand ouvre l'événement.
// La pancarte montre l'emblème du concours en cours et une barre de points ; un « ! » sautille quand un ruban est à recevoir.
const STAND68=[-300,-250],A66={};['tente','pancarte','fanions'].forEach(k=>{const im=new Image();im.src='v66_'+k+'.webp';A66[k]=im})
const emb68={};function emblem68(a){if(!emb68[a]){const im=new Image();im.src=a+'.webp';emb68[a]=im}return emb68[a]}
function stand68(){
 if(levelNow()<9||viewing17)return
 const [x,y]=STAND68;if(!inView9(x,y,160))return
 const T=A66.tente,P=A66.pancarte,F=A66.fanions;if(!ready53(T)||!ready53(P))return
 const v=cur66(),e=ev66(),g=goals66(),ready=g.some((n,i)=>e.p>=n&&!e.got.includes(i)),nxt=g.find(n=>e.p<n)||g[2]
 const q=quiet172(),sway=q?0:Math.sin(t*1.8)*.025
 shade(x,y+4,70,16,.35)
 if(ready53(F)){c.save();c.translate(x-8,y-112);c.rotate(sway);c.drawImage(F,-90,-16,180,64);c.restore()}
 c.drawImage(T,x-70,y-118,140,124)
 const px=x+62,py=y-10;shade(px,py+2,30,7,.3)
 c.drawImage(P,px-42,py-62,84,63)
 const im=emblem68(v.a);if(ready53(im)){const s2=34,bob=q?0:Math.sin(t*2.2)*1.5;c.drawImage(im,px-s2/2,py-58+bob,s2,s2*im.naturalHeight/im.naturalWidth)}
 const f=Math.min(1,e.p/nxt);c.save();c.fillStyle='rgba(60,30,10,.55)';c.fillRect(px-26,py-22,52,7);c.fillStyle=v.col;c.fillRect(px-25,py-21,50*f,5);c.restore()
 if(ready){const by=y-128-(q?0:Math.abs(Math.sin(t*4))*6);c.save();c.fillStyle='#e8452c';c.strokeStyle='#fff';c.lineWidth=2.5;c.beginPath();c.arc(x+30,by,11,0,7);c.fill();c.stroke();c.fillStyle='#fff';c.font='bold 15px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('!',x+30,by+1);c.restore()}
 targets.push({stand68:true,x:x+15,y:y+8,w:200,h:140})
}
{const m0_68=machines;machines=function(){m0_68.apply(this,arguments);c.save();c.globalAlpha=1;stand68();c.restore()}}
{const tap0_68=tap;tap=function(u,v){
 if(!tool&&!mode&&levelNow()>=9&&!viewing17){const [x,y]=xy(u,v),h=targets.find(a=>a.stand68&&Math.abs(a.x-x)<a.w/2&&y<a.y&&y>a.y-a.h);if(h)return panel('ev66')}
 return tap0_68.apply(this,arguments)
}}

// ---------- 12. Mine dans la montagne (au pied de la chaîne du nord) ----------
// Dessins provisoires v65_mine / v65_fonderie / v65_wagon ; planches montagne-1 et mine-2 à venir (PROMPTS2.md §13).
// Avant le niveau 24 ou l'ouverture : cadenas. Toucher ouvre le panneau de la mine ; à l'ouverture, la caméra y va.
const MINE68=[120,-985]
const M68={};['sommet_neige','sommet_moyen','colline','falaise','eboulis','plateau','entree_ouverte','entree_fermee','fonderie_roche','wagon_plein','rails','panneau'].forEach(k=>{const im=new Image();im.src='v68_'+k+'.webp?v=75';M68[k]=im})
const art68=k=>ready53(M68[k])?M68[k]:null
// dessine une image posée sur son pied (x, y = milieu du bas), largeur w ; flip = miroir
function put68(im,x,y,w,flip=false,lift=0){const h=w*im.naturalHeight/im.naturalWidth;c.save();c.translate(x,y);if(flip)c.scale(-1,1);c.drawImage(im,-w/2,-h+lift,w,h);c.restore();return h}
// Chaîne du nord (V68f) : un massif continu en deux rangées (grands sommets enneigés derrière, sommets moyens et
// collines devant), dessinées de l'arrière vers l'avant ; les socles d'herbe sont fondus (atlas68m.py). Plus d'arbres,
// de rochers ni de fleurs du décor dans la bande de la montagne, et rien devant la mine ni sur la rivière.
const riverX68=y=>-1410+Math.sin(y*.007)*77
const range68=(()=>{const out=[]
 for(let i=-8;i<=8;i++){const x=i*205+(rand(i,2)-.5)*50,y=-1015+(rand(i,5)-.5)*40;out.push([x,y,'sommet_neige',380+rand(i,8)*90,rand(i,3)>.5])}
 for(let i=-8;i<=7;i++){const x=i*205+102+(rand(i,6)-.5)*50,y=-915+(rand(i,7)-.5)*36,col=rand(i,9)>.7;out.push([x,y,col?'colline':'sommet_moyen',col?230+rand(i,4)*50:290+rand(i,4)*70,rand(i,1)>.5])}
 return out.filter(([x,y])=>Math.abs(x-riverX68(y))>230&&!(y>-960&&Math.abs(x-MINE68[0]-60)<300)).sort((a,b)=>a[1]-b[1])})()
const band68=(x,y)=>y>-1130&&y<-885&&Math.abs(x-riverX68(y))>140
{const sp0_68=sprite;sprite=function(k,x,y,w,...r){if(k===26&&y<-780&&y>-1060&&art68('sommet_neige'))return 0;return sp0_68.call(this,k,x,y,w,...r)}}
{const th0_68=thing;thing=function(o,x,y,decor=false){if(decor&&band68(x,y))return;return th0_68.apply(this,arguments)}}
{const fl0_68=flowers;flowers=function(x,y,q){if(band68(x,y))return;return fl0_68.apply(this,arguments)}}
try{chunks.clear()}catch(e){}
{const land0_68=landscape;landscape=function(){
 land0_68.apply(this,arguments)
 if(Y-H/2/z>-700||!art68('sommet_neige')||!art68('sommet_moyen'))return
 // piémont : sol commun, herbe plus sombre et rocaille, sous tout le massif
 for(let x=-1800;x<=1800;x+=150){if(Math.abs(x-riverX68(-940))<230||!inView9(x,-930,300))continue
  const g=c.createRadialGradient(x,-930,10,x,-930,230);g.addColorStop(0,'rgba(104,128,74,.42)');g.addColorStop(.6,'rgba(110,138,78,.22)');g.addColorStop(1,'rgba(110,138,78,0)')
  c.save();c.translate(0,-930);c.scale(1,.42);c.translate(0,930);c.fillStyle=g;c.beginPath();c.arc(x,-930,230,0,7);c.fill();c.restore()}
 for(const [x,y,k,w,f] of range68){const im=art68(k);if(im&&inView9(x,y-150,w))put68(im,x,y,w,f)}
}}
function mineMap68(){
 if(viewing17)return
 const [x,y]=MINE68;if(!inView9(x,y,260))return
 const m=s.mine65,q=quiet172(),open=!!m.on&&levelNow()>=24
 const ent=art68(open?'entree_ouverte':'entree_fermee'),fon=art68('fonderie_roche')
 if(!ent||!fon){   // planches pas encore chargées : anciens dessins
  const M=A65.mine,F=A65.fonderie;if(!ready53(M))return
  c.drawImage(M,x-90,y-150,180,160);if(ready53(F))c.drawImage(F,x+80,y-95,110,100)
 }else{
  // décor de montagne autour de la mine
  const fal=art68('falaise'),ebo=art68('eboulis'),col=art68('colline'),pan=art68('panneau'),rai=art68('rails')
  if(fal)put68(fal,x-150,y-28,170)
  if(col)put68(col,x+300,y-40,160,true)
  shade(x,y+4,95,20,.35)
  put68(ent,x,y+14,200)
  if(rai)put68(rai,x+100,y+63,120,true)   // les rails sortent du tunnel vers le bas-droite
  shade(x+190,y+22,70,15,.3);put68(fon,x+190,y+30,170)
  if(ebo)put68(ebo,x-112,y+44,120)
  if(pan)put68(pan,x-62,y+70,56)
  // fumée de la fonderie quand un four chauffe
  if(m.smelt.some(j=>j&&left(j[1]))&&!q){for(let k=0;k<3;k++){const f=(t*.5+k/3)%1;c.save();c.globalAlpha=.45*(1-f);c.fillStyle='#ece6de';c.beginPath();c.arc(x+225+f*8,y-125-f*44,6+f*9,0,7);c.fill();c.restore()}}
  // wagonnet : va et vient pendant une expédition, garé plein au bout des rails quand c'est prêt
  const wag=art68('wagon_plein')
  if(open&&wag){
   const busy=m.jobs.some(j=>left(j[1])),ready=mineReady65()>0
   if(busy&&!q){const f=(t*.1)%1,u=f<.5?f*2:2-f*2;put68(wag,x+30+u*95,y+18+u*52,62,true)}
   else if(ready||busy)put68(wag,x+118,y+80,62,true)
  }
 }
 if(!open&&(!ent||!fon)){const L=A65.cadenas;if(ready53(L))c.drawImage(L,x-15,y-112,30,30)}   // l’entrée peinte fermée a déjà son cadenas
 if(m.on&&mineReady65()>0){const by=y-178-(q?0:Math.abs(Math.sin(t*4))*6);c.save();c.fillStyle='#e8452c';c.strokeStyle='#fff';c.lineWidth=2.5;c.beginPath();c.arc(x,by,11,0,7);c.fill();c.stroke();c.fillStyle='#fff';c.font='bold 15px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('!',x,by+1);c.restore()}
 targets.push({mine68:true,x:x+60,y:y+30,w:330,h:200})
}
{const m1_68=machines;machines=function(){m1_68.apply(this,arguments);c.save();c.globalAlpha=1;mineMap68();c.restore()}}
{const tap1_68=tap;tap=function(u,v){
 if(!tool&&!mode&&!viewing17){const [x,y]=xy(u,v),h=targets.find(a=>a.mine68&&Math.abs(a.x-x)<a.w/2&&y<a.y&&y>a.y-a.h);if(h)return open65('mine')}
 return tap1_68.apply(this,arguments)
}}
{const mo0_68=mineOpen65;mineOpen65=function(){
 const was=s.mine65.on;mo0_68.apply(this,arguments)
 if(!was&&s.mine65.on){closePanel();travel(MINE68[0]+30,MINE68[1]-50,.9);setTimeout(()=>{if(!mode)panel('mine65')},2200)}
}}

// ---------- 13. Village : plus d'arbres ni de rochers plantés sur la place (V68g) ----------
// Les arbres, rochers et fleurs du décor ne poussent plus dans une ellipse autour de la place (maisons comprises) ;
// la forêt s'arrête au bord du pavé.
const vill68=(x,y)=>{const dx=(x-town9[0])/420,dy=(y-(town9[1]+20))/340;return dx*dx+dy*dy<1}   // image de la place : x -2342…-1697, y 144…634, plus la couronne des arbres devant
{const th1_68=thing;thing=function(o,x,y,decor=false){if(decor&&vill68(x,y))return;return th1_68.apply(this,arguments)}}
{const fl1_68=flowers;flowers=function(x,y,q){if(vill68(x,y)&&!inSquare53)return;return fl1_68.apply(this,arguments)}}
try{chunks.clear();previous=''}catch(e){}

// ---------- 14. Port peint (planche port-2, V68h) ----------
// Le rivage (plage, mer texturée, sapins) reste celui du jeu ; le ponton en planches, le quai et le phare dessinés par
// le code sont remplacés par les images. Le faisceau du phare (sea11) et le balancement du bateau restent animés.
const PO68={};['ponton_long','quai_grue','phare_ilot','voilier_vide','voilier_charge','bouee_poteaux'].forEach(k=>{const im=new Image();im.src='v68_'+k+'.webp?v=77';PO68[k]=im})
const portReady68=()=>Object.values(PO68).every(ready53)
function shoreBase68(){
 if(Y+H/2/z+pad/z<950)return
 c.save();c.translate(...quay11)
 const beach=x=>-160+32*Math.sin(x*.008)+20*Math.sin(x*.024)
 for(const [offset,col] of [[-42,'#87b343'],[-29,'#e1ae62'],[-21,'#ffe19a'],[0,'#ddfff1'],[6,'#65ded1'],[39,'#31c3ca'],[72,'#209dc0']]){
  c.beginPath();for(let x=-6000;x<9500;x+=16)c.lineTo(x,beach(x)+offset)
  c.lineTo(9500,4000);c.lineTo(-6000,4000);c.fillStyle=col;c.fill()}
 for(let i=0;i<320;i++){const x=rand(i,75)*2600-1300,y=beach(x)+rand(i,8)*730;line(x,y,x+7+rand(i,5)*14,y,1.8,'#daffff57')}
 for(let i=-5;i<6;i++)if(i< -2||i>0)sprite(5,i*72,beach(i*72)-30,100+rand(i,4)*38)
 c.restore()
}
const portPut68=(im,x,y,w,flip=false)=>{const h=w*im.naturalHeight/im.naturalWidth;c.save();c.translate(x,y);if(flip)c.scale(-1,1);c.drawImage(im,-w/2,-h,w,h);c.restore();return h}
{const shore0_68=shore11;shore11=function(){
 if(!on53()||!portReady68())return shore0_68.apply(this,arguments)
 texturize55(shoreBase68,{'#65ded1':()=>pattern55('eauClaire',.5),'#31c3ca':()=>pattern55('riviere',.55),'#209dc0':()=>pattern55('eauProfonde',.6)},'fill')
 if(Y+H/2/z+pad/z<950)return
 c.save();c.translate(...quay11)
 const q=quiet172(),bob=k=>q?0:Math.sin(t*1.6+k)*1.2
 // ronds dans l'eau au pied des pilotis, du quai et de l'îlot
 const ring=(x,y,r)=>{c.save();c.globalAlpha=.35;c.strokeStyle='#e8ffff';c.lineWidth=2;c.beginPath();c.ellipse(x,y,r+(q?0:Math.sin(t*2+x)*2),r*.32,0,0,7);c.stroke();c.restore()}
 ring(-150,-8,40);ring(-40,40,40);ring(-218,-60,46);ring(272,-36,70);ring(190,108,30)
 portPut68(PO68.quai_grue,-215,-118,230)                 // quai avec grue, au bord de la plage
 portPut68(PO68.ponton_long,-196,-34,200)               // ponton en deux tronçons vers le large
 portPut68(PO68.ponton_long,-58,18,200)
 shade(272,-36,78,18,.3);portPut68(PO68.phare_ilot,272,-28,158)   // lanterne vers (272,-225) : origine du faisceau
 portPut68(PO68.bouee_poteaux,190,110+bob(1),80)
 c.restore()
}}
{const b0_68=boat53;boat53=function(){
 if(!on53()||!portReady68())return b0_68()
 const im=boat11.loaded.length?PO68.voilier_charge:PO68.voilier_vide,w=250,h=w*im.naturalHeight/im.naturalWidth
 c.save();c.drawImage(im,-w/2,-h*.86,w,h);c.restore();return true
}}

// ---------- 15. Décor vivant (V68i) ----------
// Plus de fanion sur le silo.
flag32=function(){}
// Arbres et fleurs du décor : au lieu d'être peints une fois pour toutes dans les tuiles de fond, ceux qui sont loin
// de la ferme (et devant la montagne) sont notés pendant la préparation de la tuile puis redessinés à chaque image avec
// un léger balancement et des coups de vent qui traversent la carte. Seulement en vue rapprochée (tuiles de 512) ;
// en vue éloignée et en mode économie (quiet172) le décor reste figé. Tout ce qui suit ne tourne que sur ce qui est à l'écran.
const lift68=(x,y)=>{if(y<-880||y>950||!on53())return false
 const a=(y/28+x/54)/2,d=(y/28-x/54)/2
 return !(a>=b[0]-3&&a<=b[1]+3&&d>=b[2]-3&&d<=b[3]+3)}
{const g0_68=ground;ground=function(x0,y0,step){
 const k=c.canvas;if(k&&k!==cv&&k!==background&&step===512&&on53()){k.t68=[];k.f68=[];k.o68=[x0,y0,step]}
 return g0_68.apply(this,arguments)}}
// V68q : arbres et fleurs de nouveau cuits dans les tuiles (le balancement coûtait trop cher : 49 → 12 images/s en forêt
// sur téléphone simulé). Leurs positions restent notées pour les feuilles qui tombent et les papillons.
const liveOn68={trees:false,tufts:false}
const own68=(o,x,y)=>x>=o[0]&&x<o[0]+o[2]&&y>=o[1]&&y<o[1]+o[2]
const dc0_68=decorCell53
decorCell53=function(n,x,y,w,flip){
 const k=c.canvas;if(k&&k.t68&&lift68(x,y)){if(own68(k.o68,x,y))k.t68.push([y,x,n,w,flip]);if(liveOn68.trees)return}
 return dc0_68.apply(this,arguments)}
const fl2_68=flowers
flowers=function(x,y,q){
 const k=c.canvas;if(k&&k.f68&&lift68(x,y)&&!band68(x,y)&&!vill68(x,y)){if(own68(k.o68,x,y))k.f68.push([y,x,q]);if(liveOn68.tufts)return}
 return fl2_68.apply(this,arguments)}
try{chunks.clear();previous='';sceneKeyReset()}catch(e){}
// touffes de fleurs : une petite image par motif (q), dessinée une fois
const tuft68=new Map(),TU68=3
function tuftImg68(q){
 const key=q+(vif31()?'v':'c');let im=tuft68.get(key);if(im)return im
 im=document.createElement('canvas');im.width=64*TU68;im.height=40*TU68
 const main=c;c=im.getContext('2d');c.scale(TU68,TU68);c.translate(32,28)
 try{fl2_68(0,0,q)}finally{c=main}
 tuft68.set(key,im);return im}
const gust68=(x,y)=>Math.pow(Math.max(0,Math.sin(t*.33-x*.0016-y*.0007)),12)
let near68={key:'',trees:[],tufts:[]}
function near68f(){
 const r=(cv.width/W)*z,res=chunkRes60(512,r),key=[Math.round(X),Math.round(Y),z,res,chunks.size,revision].join()
 if(near68.key===key)return near68
 const x0=X-W/2/z-80,x1=X+W/2/z+80,y0=Y-H/2/z-20,y1=Y+H/2/z+140,trees=[],tufts=[]
 for(const k of chunks.values()){const o=k.o68;if(!o||k.width!==res||o[0]>x1||o[0]+o[2]<x0||o[1]>y1||o[1]+o[2]<y0)continue
  for(const e of k.t68)if(e[1]>x0&&e[1]<x1&&e[0]>y0&&e[0]<y1)trees.push(e)
  for(const e of k.f68)if(e[1]>x0&&e[1]<x1&&e[0]>y0-20&&e[0]<y1-100)tufts.push(e)}
 trees.sort((a,b)=>a[0]-b[0]);near68={key,trees,tufts};return near68}
let crea68=()=>[]   // V68j : animaux, villageois et moulin, rangés avec les arbres par profondeur (§ 16)
function decorLive68(){
 if(!on53()||mode)return
 const cr=crea68().sort((a,b)=>a[0]-b[0])
 if(z<.64){for(const e of cr)e[1]();return}
 const {trees,tufts}=near68f(),still=quiet172()
 if(liveOn68.tufts)for(const [y,x,q] of tufts){const im=tuftImg68(q),k=still?0:Math.sin(t*2.1+x*.05+y*.03)*.1+gust68(x,y)*.22
  c.save();c.translate(x,y);if(k)c.transform(1,0,-k,1,0,0);c.drawImage(im,-32,-28,64,40);c.restore()}
 let j=0
 if(liveOn68.trees)for(const [y,x,n,w,flip] of trees){while(j<cr.length&&cr[j][0]<=y)cr[j++][1]()
  const k=still?0:Math.sin(t*1.15+x*.013+y*.009)*.016+gust68(x,y)*.06
  if(!k){dc0_68(n,x,y,w,flip);continue}
  c.save();c.translate(x,y);c.transform(1,0,-k,1,0,0);c.translate(-x,-y);dc0_68(n,x,y,w,flip);c.restore()}
 while(j<cr.length)cr[j++][1]()
}
{const dr0_68=drawRun14;drawRun14=function(){try{decorLive68()}catch(e){}return dr0_68.apply(this,arguments)}}

// Petites animations du décor, dessinées par-dessus (rien hors écran, rien en mode économie).
const town68=(px,py)=>{const [x,y]=placeXY57(px,py);return [town9[0]+x,town9[1]+y]}
const quayP68=(x,y)=>[quay11[0]+x,quay11[1]+y]
const beach68=x=>-160+32*Math.sin(x*.008)+20*Math.sin(x*.024)
const spark68=(()=>{const out=[]
 for(let i=0;i<70;i++){const x=rand(i,41)*2200-1100,y=beach68(x)+25+rand(i,42)*520;out.push([quay11[0]+x,quay11[1]+y,rand(i,43)*9])}
 for(let i=0;i<22;i++){const a=rand(i,44)*7,r=Math.sqrt(rand(i,45));out.push([lake9[0]+Math.cos(a)*165*r,lake9[1]+Math.sin(a)*72*r,rand(i,46)*9])}
 for(let i=0;i<60;i++){const y=-880+rand(i,47)*1930;if(Math.abs(y)<60)continue;out.push([riverX68(y)+(rand(i,48)-.5)*70,y,rand(i,49)*9])}
 return out})()
function puff68(x,y,i,n){for(let j=0;j<n;j++){const f=(t*.3+j/n+i*.37)%1
 oval(x+14*f+5*Math.sin(t*1.3+j),y-48*f,3+8*f,3+7*f,'rgba(236,236,232,'+(.5*(1-f)).toFixed(3)+')')}}
function gull68(x,y,s,flap,dir){
 const w=21*s,h=Math.sin(flap)*7*s,m=Math.sin(flap)*2.5*s
 c.save();c.lineCap='round'
 line(x-w,y-h-3*s,x-w*.48,y-5*s-m,2.6*s,'#4c5561');line(x-w*.48,y-5*s-m,x,y,3.4*s,'#fbfbf6')
 line(x,y,x+w*.48,y-5*s-m,3.4*s,'#fbfbf6');line(x+w*.48,y-5*s-m,x+w,y-h-3*s,2.6*s,'#4c5561')
 oval(x+dir*2*s,y+1*s,4.6*s,2.6*s,'#ffffff');oval(x+dir*6*s,y,1.6*s,1.1*s,'#f0b23a');c.restore()}
let cl68=null
function cloud68(){if(cl68)return cl68;cl68=document.createElement('canvas');cl68.width=330;cl68.height=140;const g=cl68.getContext('2d')
 for(const [x,y,r] of [[95,78,70],[165,62,82],[235,80,66],[160,92,60]]){const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(18,38,52,.55)');gr.addColorStop(.6,'rgba(18,38,52,.32)');gr.addColorStop(1,'rgba(18,38,52,0)');g.fillStyle=gr;g.fillRect(0,0,330,140)}
 return cl68}
function ambient68(){
 if(!on53()||quiet172()||mode)return
 // 1. reflets du soleil sur la mer, l'étang et la rivière
 for(const [x,y,p] of spark68){if(!inView9(x,y,10))continue
  const a=Math.pow(Math.max(0,Math.sin(t*1.6+p*7)),9);if(a<.05)continue
  const r=2+3*a;c.save();c.globalAlpha=a*.9;line(x-r,y,x+r,y,1.4,'#ffffff');line(x,y-r*.6,x,y+r*.6,1.2,'#ffffff');c.restore()}
 // 2. feuilles d'érable et pétales de cerisier qui tombent
 if(z>=.64){let n=0
  for(const [y,x,k,w] of near68f().trees){if(k!==3&&k!==6)continue;if(++n>14)break
   for(let j=0;j<2;j++){const f=(t*.11+rand(x+j,y)+j*.5)%1;if(f>.55)continue
    const g=f/.55,px=x+(rand(y,x+j)-.5)*w*.5+18*g+7*Math.sin(t*2+j+x),py=y-w*.62+w*.6*g
    c.save();c.globalAlpha=Math.min(1,(1-g)*3,g*6)*.9;c.translate(px,py);c.rotate(t*2.4+j*2+x)
    oval(0,0,k===3?3.4:2.6,k===3?1.8:1.6,k===3?(j?'#e07a26':'#c9531f'):(j?'#ffc3d6':'#ff9fbf'));c.restore()}}}
 // 3. fumée de la cheminée de la boulangerie (place du village)
 {const [x,y]=town68(162,62);if(inView9(x,y,80))puff68(x,y,0,5)}
 // 4. neige soufflée au sommet des montagnes
 const sn=art68('sommet_neige');if(sn&&Y-H/2/z<-800)range68.forEach(([x,y,k,w],i)=>{
  if(k!=='sommet_neige')return;const h=w*sn.naturalHeight/sn.naturalWidth,tx=x+(rand(i,12)-.5)*w*.1,ty=y-h*.86
  if(!inView9(tx,ty,120))return
  for(let j=0;j<7;j++){const f=(t*.22+j/7+rand(i,j))%1,px=tx+f*110+4*Math.sin(t*3+j),py=ty+f*26-10*Math.sin(f*3)
   oval(px,py,1.3+1.4*(1-f),1.3+1.4*(1-f),'rgba(255,255,255,'+(.75*(1-f)).toFixed(3)+')')}
  const g=.18+.12*Math.sin(t*.7+i);c.save();c.globalAlpha=g;oval(tx+40,ty+6,46,9,'#ffffff');c.restore()})
 // 5. mouettes qui tournent autour du phare
 {const [hx,hy]=quayP68(272,-250);if(inView9(hx,hy+40,260))for(let i=0;i<3;i++){
  const a=t*(.32+i*.07)*(i%2?-1:1)+i*2.1,R=95+i*38,x=hx+Math.cos(a)*R*1.25,y=hy-20+Math.sin(a)*R*.42-i*14
  gull68(x,y,.9+i*.1,t*(7+i)+i,Math.sin(a)*(i%2?1:-1)>0?1:-1)}}
 // 6. ombres de nuages qui glissent sur la carte (une tache douce préparée une fois)
 for(let i=0;i<3;i++){const x=((t*9+i*1500+rand(i,61)*400)%4600)-2700,y=-900+i*820+rand(i,62)*300
  if(!inView9(x,y,420))continue
  c.save();c.globalAlpha=.42;c.drawImage(cloud68(),x-330,y-140,660,280);c.restore()}
}
{const m0_68=machines;machines=function(){const r=m0_68.apply(this,arguments);try{ambient68()}catch(e){}return r}}

// ---------- 16. Faune, poissons, villageois et moulin (planches faune-1 et vie-1, V68j) ----------
// Tout est calculé à partir de l'heure (aucun état à sauver) et rien n'est dessiné hors écran ni en mode économie,
// sauf le moulin (ses ailes s'arrêtent alors).
const FA68={};['lapin_assis','lapin_saut','lapin_atterrit','lapin_broute','ecureuil_assis','ecureuil_court1','ecureuil_court2','ecureuil_dresse',
 'renard_marche1','renard_marche2','renard_assis','renard_renifle','herisson_marche1','herisson_marche2','herisson_boule','herisson_renifle',
 'poisson_sort','poisson_haut','poisson_plonge','eclabousse','villageoise_face1','villageoise_face2','villageoise_dos1','villageoise_dos2',
 'villageois_face1','villageois_face2','villageois_dos1','villageois_dos2','moulin_corps','moulin_ailes','sacs_farine','rond_eau'].forEach(k=>{const im=new Image();im.src='v68_'+k+'.webp?v=78';FA68[k]=im})
const fa68=k=>ready53(FA68[k])?FA68[k]:null
function spr68(k,x,y,h,flip=false,a=1){const im=fa68(k);if(!im)return;const w=h*im.naturalWidth/im.naturalHeight
 c.save();if(a<1)c.globalAlpha=a;c.translate(x,y);if(flip)c.scale(-1,1);c.drawImage(im,-w/2,-h,w,h);c.restore()}
const free68=(x,y,m=2)=>{const a=(y/28+x/54)/2,d=(y/28-x/54)/2;return !(a>=b[0]-m&&a<=b[1]+m&&d>=b[2]-m&&d<=b[3]+m)}
// --- moulin à vent sur sa colline, au nord-est de la ferme ---
const MILL68=[1180,-560],MK68=170/313
const millSpot68=(x,y)=>{const dx=(x-MILL68[0])/150,dy=(y-MILL68[1]+25)/80;return dx*dx+dy*dy<1}
{const th2_68=thing;thing=function(o,x,y,decor=false){if(decor&&millSpot68(x,y))return;return th2_68.apply(this,arguments)}}
{const fl3_68=flowers;flowers=function(x,y,q){if(millSpot68(x,y))return;return fl3_68.apply(this,arguments)}}
try{chunks.clear();previous='';sceneKeyReset()}catch(e){}
function mill68(){
 const [x,y]=MILL68,im=fa68('moulin_corps'),bl=fa68('moulin_ailes');if(!im||!bl)return
 shade(x,y-4,90,22,.35)
 c.drawImage(im,x-150*MK68,y-282*MK68,313*MK68,320*MK68)
 spr68('sacs_farine',x+62,y+6,22)
 const hx=x+(228-150)*MK68,hy=y+(106-282)*MK68,kb=200/303
 c.save();c.translate(hx,hy);c.transform(.62,.2,0,1,0,0);c.rotate(quiet172()?.4:t*.7);c.drawImage(bl,-151*kb,-152*kb,303*kb,300*kb);c.restore()
}
// --- animaux sauvages : un coin chacun, petits allers-retours ---
// [espèce, x, y, décalage, sens du trajet]
const WILD68=[['lapin',760,120,0],['lapin',-640,-330,5],['lapin',420,-470,9],['lapin',-300,470,3],
 ['ecureuil',880,-160,2],['ecureuil',-860,280,6],['herisson',650,330,4],['herisson',-520,-520,11],['renard',-900,-620,0]]
function wild68(kind,hx,hy,off){
 const T=t+off
 if(kind==='lapin'){const P=14,cy=Math.floor(T/P),ph=T%P,d=cy%2?-1:1,x0=hx+(cy%2?84:0),y0=hy+(cy%2?24:0)
  let x=x0,y=y0,f='lapin_assis',lift=0
  if(ph>=3&&ph<6){const n=(ph-3)/.5,g=n%1;x=x0+d*n*14;y=y0+d*n*4;lift=Math.sin(g*Math.PI)*10;f=g<.6?'lapin_saut':'lapin_atterrit'}
  else if(ph>=6){x=x0+d*84;y=y0+d*24;f=ph<11?'lapin_broute':'lapin_assis'}
  return [y,()=>{shade(x,y,11,3.5,.35);spr68(f,x,y-lift,27,d<0)}]}
 if(kind==='ecureuil'){const P=10,cy=Math.floor(T/P),ph=T%P,d=cy%2?-1:1,x0=hx+(cy%2?60:0),y0=hy+(cy%2?-16:0)
  let x=x0,y=y0,f='ecureuil_assis'
  if(ph>=3&&ph<5){const g=(ph-3)/2;x=x0+d*60*g;y=y0-d*16*g;f=Math.floor(ph*8)%2?'ecureuil_court1':'ecureuil_court2'}
  else if(ph>=5){x=x0+d*60;y=y0-d*16;f=ph<7?'ecureuil_dresse':'ecureuil_assis'}
  return [y,()=>{shade(x,y,9,3,.3);spr68(f,x,y,23,d<0)}]}
 if(kind==='herisson'){const P=20,cy=Math.floor(T/P),ph=T%P,d=cy%2?-1:1,x0=hx+(cy%2?40:0),y0=hy+(cy%2?12:0)
  let x=x0,y=y0,f='herisson_renifle'
  if(ph<8){const g=ph/8;x=x0+d*40*g;y=y0+d*12*g;f=Math.floor(ph*3)%2?'herisson_marche1':'herisson_marche2'}
  else{x=x0+d*40;y=y0+d*12;f=ph<11?'herisson_renifle':ph<15?'herisson_boule':'herisson_renifle'}
  return [y,()=>{shade(x,y,9,3,.3);spr68(f,x,y,18,d<0)}]}
 if(kind==='renard'){const P=64,cy=Math.floor(T/P),ph=T%P,d=cy%2?-1:1;if(ph>34)return null
  const D=600,start=cy%2?D:0,at=k=>[hx+(start+d*k)*1,hy+(start+d*k)*.28]
  let k=0,f='renard_assis'
  if(ph<12){k=ph/12*300;f=Math.floor(ph*4)%2?'renard_marche1':'renard_marche2'}
  else if(ph<15){k=300;f='renard_renifle'}else if(ph<20){k=300;f='renard_assis'}
  else if(ph<32){k=300+(ph-20)/12*300;f=Math.floor(ph*4)%2?'renard_marche1':'renard_marche2'}else{k=600;f='renard_assis'}
  const [x,y]=at(k),a=ph<1?ph:ph>33?34-ph:1
  return [y,()=>{shade(x,y,16,4,.3*a);spr68(f,x,y,36,d<0,a)}]}
 return null}
// --- villageois qui vont du village à la ferme et reviennent (chemin du village, pont, route de la ferme) ---
const route68=(()=>{const L=lake9,P=[],add=(x,y)=>P.push([x,y])
 const q=(a,k,e,n)=>{for(let i=1;i<=n;i++){const u=i/n,v=1-u;add(v*v*a[0]+2*v*u*k[0]+u*u*e[0],v*v*a[1]+2*v*u*k[1]+u*u*e[1])}}
 const cu=(a,k1,k2,e,n)=>{for(let i=1;i<=n;i++){const u=i/n,v=1-u;add(v*v*v*a[0]+3*v*v*u*k1[0]+3*v*u*u*k2[0]+u*u*u*e[0],v*v*v*a[1]+3*v*v*u*k1[1]+3*v*u*u*k2[1]+u*u*u*e[1])}}
 const w=(x,y)=>[x+L[0],y+L[1]]
 add(...w(-74,493));q(w(-74,493),w(-40,328),w(110,320),10);cu(w(110,320),w(345,316),w(300,205),w(452,238),16)
 for(const p of road62.left)add(...p)
 const r=road62.right;add(...r[0])
 for(let i=1;i<r.length-1;i++){const m=[(r[i][0]+r[i+1][0])/2,(r[i][1]+r[i+1][1])/2];q(P[P.length-1],r[i],m,6)}
 add(...r[r.length-1])
 const len=[0];for(let i=1;i<P.length;i++)len.push(len[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]))
 return {P,len,L:len[len.length-1]}})()
function along68(d){const {P,len}=route68;let i=1;while(i<len.length-1&&len[i]<d)i++
 const g=(d-len[i-1])/Math.max(1,len[i]-len[i-1]);return [P[i-1][0]+(P[i][0]-P[i-1][0])*g,P[i-1][1]+(P[i][1]-P[i-1][1])*g]}
// pose le long du trajet village → ferme : [de dos ?, vers la droite ?], tendance sur ±70 u, portions de moins de 90 u fondues
const pose68=(()=>{const L=route68.L,out=[]
 for(let d=0;d<=L;d+=10){const [a,b2]=along68(Math.max(0,d-70)),[e,f]=along68(Math.min(L,d+70));out.push([f-b2<-4,e-a>0])}
 for(let pass=0;pass<2;pass++){let i=0;while(i<out.length){let j=i;while(j<out.length&&out[j][0]===out[i][0]&&out[j][1]===out[i][1])j++
  if(j-i<9&&i>0)for(let k=i;k<j;k++)out[k]=out[i-1].slice();i=j}}
 return out})()
function walker68(who,off){
 const v=34,Tw=route68.L/v,P=2*Tw+16,ph=(t+off)%P
 let d,dir=1,moving=true
 if(ph<Tw)d=ph*v;else if(ph<Tw+8){d=route68.L;moving=false}else if(ph<2*Tw+8){d=route68.L-(ph-Tw-8)*v;dir=-1}else{d=0;moving=false;dir=-1}
 const [x,y]=along68(d)
 if(!moving&&d===0||!inView9(x,y-30,90))return null   // au village : entré dans une maison ; ou hors écran
 // orientation lissée sur le trajet (pose68) : plus de demi-tours à chaque petit virage du chemin
 let [back,right]=pose68[Math.max(0,Math.min(pose68.length-1,Math.round(d/10)))];if(dir<0){back=!back;right=!right}
 if(!moving){back=false}
 const step=moving?Math.floor((t+off)*3.2)%2+1:1
 const k=who+'_'+(back?'dos':'face')+step,flip=back?!right:right
 const k1=who+'_'+(back?'dos':'face')+'1',im=fa68(k1)
 return [y,()=>{shade(x,y+1,12,4,.35);if(!moving||!im)return spr68(k1,x,y,46,flip)
  const h=46,w=h*im.naturalWidth/im.naturalHeight;c.save();c.translate(x,y);if(flip)c.scale(-1,1)
  legs68(im,0,0,im.naturalWidth,im.naturalHeight,-w/2,-h,w,h,(t+off)*6.2,who==='villageois'?.11:.13);c.restore()}]}
crea68=function(){
 const out=[];if(inView9(MILL68[0],MILL68[1]-90,200))out.push([MILL68[1],mill68])
 if(quiet172())return out
 for(const [k,x,y,o] of WILD68){if(!free68(x,y,2))continue;if(!inView9(x+(k==='renard'?300:30),y+(k==='renard'?84:0),k==='renard'?400:120))continue
  const e=wild68(k,x,y,o);if(e)out.push(e)}
 for(const [who,off] of [['villageoise',0],['villageois',route68.L/34+8]]){const e=walker68(who,off);if(e)out.push(e)}
 return out.filter(e=>e)}
// --- poissons qui sautent (étang, rivière, mer) ---
function fish68(){
 const slots=[['etang',6.5,0],['riv',5,1.3],['riv',5.5,3.1],['mer',7,2.2],['mer',8,5.4]]
 for(const [z0,P,off] of slots){const T=t+off,cy=Math.floor(T/P),s=T%P;if(s>3.2)continue
  let x0,y0;const r1=rand(cy,off*7+1),r2=rand(off*3+2,cy)
  if(z0==='etang'){const a=r1*7,rr=Math.sqrt(r2);x0=lake9[0]+Math.cos(a)*140*rr;y0=lake9[1]+Math.sin(a)*58*rr}
  else if(z0==='riv'){y0=-820+r1*1800;if(Math.abs(y0)<90)continue;x0=riverX68(y0)+(r2-.5)*50}
  else{const x=r1*1600-800;x0=quay11[0]+x;y0=quay11[1]+beach68(x)+90+r2*300}
  if(!inView9(x0,y0,60))continue
  const d=rand(cy,off)>.5?1:-1
  if(s<1.6){const a=Math.max(0,1-s/1.6);c.save();c.globalAlpha=.8*a;const im=fa68('rond_eau');if(im){const w=28+40*s/1.6;c.drawImage(im,x0-d*28-w/2,y0-w*.25,w,w*.5)}c.restore()}
  if(s<1.1){const g=s/1.1,px=x0+d*(-28+56*g),py=y0-Math.sin(g*Math.PI)*46
   spr68(g<.33?'poisson_sort':g<.66?'poisson_haut':'poisson_plonge',px,py+14,34,d<0)}
  if(s>1.0&&s<1.6)spr68('eclabousse',x0+d*28,y0+4,22,false,1-(s-1)/.6)
  if(s>1.0){const g=(s-1)/2.2,im=fa68('rond_eau');if(im){const w=30+50*g;c.save();c.globalAlpha=.75*(1-g);c.drawImage(im,x0+d*28-w/2,y0-w*.25,w,w*.5);c.restore()}}
 }}
{const am0_68=ambient68;ambient68=function(){am0_68.apply(this,arguments);if(on53()&&!quiet172()&&!mode)fish68()}}

// ---------- 17. Papillons peints (planche papillons-1, V68k) ----------
// Remplacent les papillons dessinés en code (farm.js). Peu nombreux : au plus un par zone de 700 × 450 (et seulement
// dans une zone sur deux), il vole d'une touffe de fleurs à une autre puis s'y pose. Vue rapprochée seulement.
const BF68=new Image();BF68.src='v68_papillons.webp?v=80'
function bfly68(){
 if(!on53()||quiet172()||z<.64||!ready53(BF68))return
 const tufts=near68f().tufts;if(!tufts.length)return
 const CW=700,CH=450,i0=Math.floor((X-W/2/z)/CW),i1=Math.floor((X+W/2/z)/CW),j0=Math.floor((Y-H/2/z)/CH),j1=Math.floor((Y+H/2/z)/CH)
 for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){
  if(rand(i*3+1,j*5+2)<.5)continue
  const sp=Math.floor(rand(i,j*7)*4),off=rand(j,i)*30,P=13,T=t+off,n=Math.floor(T/P),ph=T%P
  const spot=m=>{const px=(i+.5)*CW+(rand(m,i+j*3)-.5)*CW*.8,py=(j+.5)*CH+(rand(i-j,m)-.5)*CH*.8
   let best=null,bd=1e9;for(const e of tufts){const d=(e[1]-px)**2+(e[0]-py)**2;if(d<bd){bd=d;best=e}}
   return bd<260*260?[best[1]+(rand(m,3)-.5)*20,best[0]-6]:null}
  const B=spot(n);if(!B)continue
  let x,y,f,flip=false
  if(ph<7){const A=spot(n-1)||[B[0]-120,B[1]+40],g=ph/7,e=g*g*(3-2*g)
   x=A[0]+(B[0]-A[0])*e+Math.sin(T*2.3)*14*Math.sin(g*Math.PI);y=A[1]+(B[1]-A[1])*e-Math.sin(g*Math.PI)*34-Math.abs(Math.sin(T*5))*5
   f=Math.floor(T*14)%4;flip=B[0]<A[0]}
  else{x=B[0];y=B[1];f=Math.sin(T*1.7)>.55?(Math.floor(T*6)%2?0:2):2;flip=rand(n,i)>.5}
  if(!inView9(x,y,30))continue
  const s=f===2?12:14
  shade(x,(ph<7?y+18:y+5),4,1.5,.18)
  c.save();c.translate(x,y);if(flip)c.scale(-1,1);c.drawImage(BF68,f*64,sp*64,64,64,-s/2,-s/2,s,s);c.restore()
 }}
{const am1_68=ambient68;ambient68=function(){am1_68.apply(this,arguments);if(!mode)bfly68()}}

// ---------- 18. Marche des personnages sans tortillement (V68l) ----------
// Gens de la place et fermière : en marche, les deux images de pas alternent au rythme du temps (3,2 pas par seconde),
// sans repasser par l'image « debout » entre deux pas ; l'image debout ne sert plus qu'à l'arrêt.
{const per0_68=person15;person15=function(i,pace,waving=false,portrait=false){
 if(portrait||!on53()||!ready53(pplAtlas53)||i>3||!pace||quiet172())return per0_68.apply(this,arguments)
 c.save();c.scale(-1,1);person53(i,Math.floor(t*3.2+i*.37)%2?1:2,54);c.restore()}}
{const w7_68=walk7;walk7=function(x,y,p,facing){
 if(!on53()||!ready53(pplAtlas53)||facing!=null)return w7_68.apply(this,arguments)
 const pace=Math.cos(t*.19),moving=Math.abs(pace)>.12&&!quiet172()
 shade(x,y,16,5)
 c.save();c.translate(x,y);if(!(pace>0))c.scale(-1,1)
 person53(4,moving?(Math.floor(t*3.2)%2?1:2):0,60);c.restore()}}

// ---------- 19. Vrais pas de face et de dos (planche marche-1, V68m) ----------
// v68_marche.webp : 4 colonnes (face1, face2, dos1, dos2) × 5 lignes (Lou, Malo, Rose, Nina, fermière), cases 120 × 212, pieds à 208.
// « face » marche vers le bas-gauche, « dos » vers le haut-droite. Le sens vertical vient du déplacement mesuré d'une image
// à l'autre (gardé tant que le personnage ne monte ou ne descend pas franchement).
const MW68=new Image();MW68.src='v68_marche.webp?v=83'
// V68n · pas dessinés par le code : les deux images de marche de la planche sont presque identiques (le personnage glissait).
// On garde une seule image et on anime le bas : chaque pied (moitié gauche / droite de la bande des pieds) se lève et
// avance à son tour, le corps rebondit à chaque pas. frac = part du bas de l'image occupée par les pieds / jambes.
const split68m=new Map()
function split68(im,sx,sy,sw,sh,frac){   // colonne la plus vide entre les deux pieds (35 %…65 % de la largeur), cherchée une fois
 const key=im.src+'|'+sx+'|'+sy;let v=split68m.get(key);if(v!=null)return v
 v=.5;try{const g=document.createElement('canvas');g.width=sw;g.height=sh;const x=g.getContext('2d',{willReadFrequently:true});x.drawImage(im,sx,sy,sw,sh,0,0,sw,sh)
  const y0=Math.floor(sh*(1-frac)),d=x.getImageData(0,y0,sw,sh-y0).data,rows=sh-y0;let best=1e9
  for(let i=Math.floor(sw*.35);i<=Math.ceil(sw*.65);i++){let a=0;for(let r=0;r<rows;r++)a+=d[(r*sw+i)*4+3];if(a<best){best=a;v=i/sw}}
  if(best>rows*255*.08)v=-1}catch(e){}   // V68o : pieds qui se touchent (pas de colonne vide) → on ne coupe pas
 split68m.set(key,v);return v}
function legs68(im,sx,sy,sw,sh,x0,y0,w,h,ph,frac){
 const cut=h*(1-frac),sc=sh/h,sn=Math.sin(ph),l1=Math.max(0,sn),l2=Math.max(0,-sn),m=split68(im,sx,sy,sw,sh,frac)
 const up=h*.04,fw=w*.045,scut=cut*sc,bob=-Math.abs(Math.cos(ph))*h*.018
 if(m<0)return c.drawImage(im,sx,sy,sw,sh,x0,y0+bob,w,h)
 c.drawImage(im,sx,sy,sw,scut+1,x0,y0+bob,w,cut+1/sc)   // V68o : le corps d'abord, les pieds par-dessus (le pied levé n'est plus caché)
 c.drawImage(im,sx,sy+scut,sw*m,sh-scut,x0-sn*fw,y0+cut-l1*up,w*m,h-cut)
 c.drawImage(im,sx+sw*m,sy+scut,sw*(1-m),sh-scut,x0+w*m+sn*fw,y0+cut-l2*up,w*(1-m),h-cut)}
const legFrac68=[.13,.11,.13,.13,.12]
function stepImg68(row,back,moving,h){   // dessiné dans un repère où +x = « vers la gauche » pour face, « vers la droite » pour dos
 const col=back?2:0,k=h/200
 if(!moving)return c.drawImage(MW68,col*120,row*212,120,212,-60*k,-208*k,120*k,212*k)
 legs68(MW68,col*120,row*212,120,212,-60*k,-208*k,120*k,212*k,t*6.2+row,legFrac68[row])}
const back68={},last68={}
let backNow68=null
{const w15_68=walk15;walk15=function(i,x,y,speed,dir,local=false){
 const key=i+(local?'l':'')+(speed?'m':'s'),L=last68[key],dy=L?y-L[1]:0;last68[key]=[x,y]
 if(dy<-.05)back68[key]=true;else if(dy>.05)back68[key]=false
 backNow68=speed?!!back68[key]:false
 try{return w15_68.apply(this,arguments)}finally{backNow68=null}}}
{const per1_68=person15;person15=function(i,pace,waving=false,portrait=false){
 if(portrait||!on53()||!ready53(MW68)||i>3||!pace||quiet172())return per1_68.apply(this,arguments)
 // le repère est déjà retourné selon dir (+1 = vers la droite) : « face » regarde à gauche → on retourne ; « dos » regarde à droite → non
 c.save();if(!backNow68)c.scale(-1,1);stepImg68(i,!!backNow68,true,49);c.restore()}}
{const w7b_68=walk7;walk7=function(x,y,p,facing){
 if(!on53()||!ready53(MW68)||facing!=null)return w7b_68.apply(this,arguments)
 const pace=Math.cos(t*.19),moving=Math.abs(pace)>.12&&!quiet172()
 if(!moving)return w7b_68.apply(this,arguments)   // à l'arrêt : l'image debout d'avant
 shade(x,y,16,5)
 c.save();c.translate(x,y);stepImg68(4,pace<0,true,55);c.restore()}}   // p croît → elle descend vers le bas-gauche (face) ; sinon de dos vers le haut-droite

// ---------- 20. Vraie marche en 4 poses (planches marche-2-*, V68p) ----------
// v68_marche2.webp : 8 colonnes (face1..4, dos1..4) × 5 lignes (Lou, Malo, Rose, Nina, fermière), cases 150 × 212, pieds à 208,
// poses calées sur la tête. Cycle contact → passage → contact inverse → passage inverse, 5 poses par seconde.
// Remplace l'animation des pieds par le code (legs68) pour ces 5 personnages ; à l'arrêt, l'image debout reste.
const MW2_68=new Image();MW2_68.src='v68_marche2.webp?v=85'
{const st0_68=stepImg68;stepImg68=function(row,back,moving,h){
 if(!ready53(MW2_68))return st0_68.apply(this,arguments)
 const col=(back?4:0)+(moving?Math.floor(t*5+row*.37)%4:0),k=h/200
 c.drawImage(MW2_68,col*150,row*212,150,212,-75*k,-208*k,150*k,212*k)}}

// ---------- 21. Fenêtres symétriques (V68q) ----------
// Bannière du titre toujours centrée en haut (aussi en affichage étroit / portrait), et fenêtre de Tatiana symétrique :
// texte centré, une marge vide à droite de la même largeur que son portrait ; en étroit, portrait au-dessus du texte.
document.head.insertAdjacentHTML('beforeend',`<style id="sym68">
html body #modal h2{display:block!important;float:none!important;width:max-content!important;max-width:calc(100% - 84px)!important;margin-left:auto!important;margin-right:auto!important;text-align:center!important;white-space:nowrap!important;overflow:hidden;text-overflow:ellipsis}
@media (orientation:portrait),(max-width:560px){html body #modal h2{font-size:clamp(15px,4.4vw,20px)!important;padding:8px 30px 12px!important;margin-top:-4px!important}}
#modal .cour68c{display:flex;align-items:center;justify-content:center;gap:12px}
#modal .cour68c .who65{width:104px;max-width:none!important;height:auto;max-height:min(170px,38vh);object-fit:contain;flex:none}
#modal .cour68c::after{content:'';width:104px;flex:none}
#modal .cour68c .side65.wide65{text-align:center!important;justify-items:center!important;flex:1;min-width:0}
#modal .cour68c .side65 .action,#modal .cour68c .side65>button{justify-self:stretch}
@media (orientation:portrait),(max-width:560px){#modal .cour68c{flex-direction:column;gap:6px}#modal .cour68c::after{display:none}#modal .cour68c .who65{width:auto!important;max-width:none!important;height:130px!important;max-height:26vh!important}}
</style>`)

// ---------- 22. HUD compact selon l'écran (V68r) ----------
// Profil, quête, Urgent, fête : plus petits, en particulier sur tablette et grand écran où ils prenaient trop de place.
document.head.insertAdjacentHTML('beforeend',`<style id="hud68z">
html body header,html body #quest,html body #urgent19,html body #fete20{zoom:var(--hz68,1)}
@media (max-height:500px){:root{--hz68:.88}}
@media (min-height:501px) and (max-width:700px){:root{--hz68:.8}}
@media (min-height:501px) and (min-width:701px){:root{--hz68:.66}}
</style>`)
requestAnimationFrame(hud68)

// ---------- 23. Menus d'une seule couleur, sans pioche rouge, sans moineaux dessinés (V68r) ----------
// Tuiles Ma ferme / Monde : toutes en bois miel (plus d'alternance vert/orange).
// La pastille rouge à pioche de la carrière est retirée (bouton Monde, tuile Carrière).
// Les moineaux tracés au code sur le chemin ne suivaient pas la direction artistique : retirés en attendant leur planche Gemini.
document.head.insertAdjacentHTML('beforeend',`<style id="menu68">
html body.p53 .tray172 button:nth-child(even){border-image-source:url(kit53_miel.webp?v=54)!important;text-shadow:0 2px #5a2f12!important}
html body .badge50{display:none!important}
html body.p53 footer .badge,html body.p53 .tray172 .badge{background:#ed4b31!important;border:2px solid #fff4bf!important;border-radius:20px!important;color:#fff!important}
</style>`)
badge50=function(){document.querySelectorAll('.badge50').forEach(b=>b.remove())}
// V68s : les moineaux reviennent, peints (planche oiseaux-1 → v68_oiseaux.webp, cases de 96 px, 4 espèces × sol/picore/vol1/vol2).
// Ils picorent sur le chemin et s'envolent vers le haut-droite quand le camion part, puis reviennent.
const OIS68=new Image();OIS68.src='v68_oiseaux.webp?v=88'
const birds68=[[-1.8,1.15,0,0],[-2.25,1.55,1.7,1],[-1.9,1.95,3.1,0],[-2.6,1.3,4.4,2],[-1.45,1.7,5.6,3]]
let flew68=false
sparrows30=function(tt){
 if(!ready53(OIS68))return
 const moving=(s.truck||0)>Date.now()
 if(moving&&!flew68)scare30=tt;flew68=moving   // envol au départ du camion, retour une dizaine de secondes plus tard
 const away=clamp((tt-scare30)/1.6,0,1),back=clamp((tt-scare30-9)/2,0,1)
 let fly=away*(1-back);if(quiet172())fly=fly>.5?1:0
 for(const [i,j,ph,sp] of birds68){
  const [x,y]=iso(i,j);if(!inView9(x,y,90))continue
  const f=Math.min(1,fly*(1+ph*.08));if(f>=1)continue
  const hop=quiet172()?0:Math.max(0,Math.sin(tt*2.1+ph*3))**8*3,peck=!f&&Math.sin(tt*1.3+ph)>.45
  const fx=x+f*(140+ph*30),fy=y-f*(170+ph*25)
  if(f<1){c.save();c.globalAlpha=.8*(1-f);shade(x,y+1,6,2,.35);c.restore()}
  const col=f>0?(Math.floor(tt*14+ph)%2?3:2):peck?1:0,h=sp===3?19:15
  c.save();c.globalAlpha=1-f*f;c.translate(fx,fy-hop);if(f>0||Math.floor(tt/7+ph)%2)c.scale(-1,1)
  c.drawImage(OIS68,col*96,sp*96,96,96,-h*.55,-h*1.07,h*1.1,h*1.1);c.restore()
 }
}

// ---------- 24. Écran de connexion après le chargement (V68r) ----------
// Google ou invité, réglages en haut à droite. La connexion Google demande la configuration Play Store / Google (pas encore
// en place) : le bouton le dit honnêtement et la partie reste enregistrée sur l'appareil en attendant.
function login68(){
 if(viewing17||document.getElementById('login68')||window.noLogin68)return
 const d=document.createElement('div');d.id='login68';d.className='art68'
 const lv=typeof levelNow==='function'?levelNow():1
 d.innerHTML='<button class="gear68" aria-label="Réglages" onclick="panel(\'settings\')">⚙️</button>'+
  '<div class="logo68"><small>Le Pré</small>Fleuri</div>'+
  '<div class="card68"><b class="hi68">Bienvenue à la ferme !</b>'+
  '<button class="google68" onclick="google68()"><svg viewBox="0 0 48 48" width="22" height="22" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.9 6.1C12.5 13.6 17.8 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 2.9-2.2 5.4-4.7 7.1l7.6 5.9c4.4-4.1 6.9-10.1 6.9-17.5z"/><path fill="#FBBC05" d="M10.6 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.1C1 16.6 0 20.2 0 24s1 7.4 2.7 10.7l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.2 0-11.5-4.1-13.4-9.8l-7.9 6.1C6.6 42.6 14.6 48 24 48z"/></svg>Se connecter avec Google</button>'+
  '<button class="guest68" onclick="guest68()">🌻 Jouer en invité</button>'+
  '<small class="note68">Partie enregistrée sur cet appareil · niveau '+lv+'</small></div>'+
  '<small class="ver68">V68t</small>'
 document.body.append(d)
}
function google68(){const n=document.querySelector('#login68 .note68');if(n){n.textContent='La connexion Google arrive avec la version Play Store. En attendant, joue en invité : ta partie reste enregistrée sur cet appareil.';n.classList.add('warn68')}}
function guest68(){const d=document.getElementById('login68');if(!d)return;d.classList.add('out68');setTimeout(()=>d.remove(),420)}
document.head.insertAdjacentHTML('beforeend',`<style id="login68css">
#login68{z-index:89}
#login68.out68{opacity:0;pointer-events:none}
#login68 .card68{display:grid;gap:10px;justify-items:center;width:min(86vw,400px);padding:16px 18px 12px;box-sizing:border-box;border-style:solid;border-width:16px;
 border-image:url(kit53_fenetre.webp?v=54) 64 fill / 16px stretch;background:url(tex53_parchemin.webp?v=54) center/260px;filter:drop-shadow(0 8px 14px #2a140677)}
#login68 .hi68{font-size:18px;color:#6b3a14}
#login68 .card68 button{width:100%;min-height:46px;display:flex;align-items:center;justify-content:center;gap:10px;font:800 16px 'Trebuchet MS',system-ui,sans-serif;border-radius:12px;cursor:pointer}
#login68 .google68{background:#fff;color:#3c4043;border:2px solid #dadce0;box-shadow:0 3px 0 #b9b2a3}
#login68 .guest68{background:linear-gradient(#8fd05a,#4f9a2c);color:#fff;border:2px solid #2f6a16;box-shadow:0 3px 0 #2f6a16;text-shadow:0 2px #2f5512}
#login68 .note68{color:#7a5230;font-size:12px;text-align:center;line-height:1.3}
#login68 .note68.warn68{color:#a4471c;font-weight:700}
#login68 .gear68{position:absolute;top:max(10px,env(safe-area-inset-top));right:max(12px,env(safe-area-inset-right));width:48px;height:48px;border-radius:50%;font-size:24px;
 background:radial-gradient(circle at 40% 35%,#f6c46a,#b8742a);border:3px solid #fff1c9;box-shadow:0 3px 0 #6b3a14;cursor:pointer}
#login68 .ver68{color:#fff8e6;font-weight:700;text-shadow:0 1px 0 #5a2f12;opacity:.8}
@media (max-height:500px){#login68{padding:3vh 6vw}#login68 .logo68{font-size:13vmin}#login68 .card68{gap:7px;padding:8px 14px 6px}#login68 .card68 button{min-height:40px}}
</style>`)
if(window.loaded68)login68();else addEventListener('loaded68',login68)
{const sk0_68=skip41;skip41=function(){const d=document.getElementById('login68');if(d)d.remove();window.noLogin68=1;return sk0_68.apply(this,arguments)}}

// ---------- 25. Fluidité : tuiles de décor préparées à l'avance (V68t) ----------
// Une tuile de décor coûte de 15 à 180 ms à dessiner selon le téléphone. Avant, toutes celles qui entraient à l'écran
// étaient dessinées dans la même image (saccade à 20 img/s en se baladant, blocage d'une seconde à la fin d'un zoom).
// 1) farm.js réutilise une tuile d'une autre résolution le temps de refaire la bonne (stale68), puis ici le fond
//    est redessiné une seule fois quand toutes les tuiles visibles sont prêtes.
// 2) Pendant un déplacement, une tuile est préparée toutes les 160 ms dans la direction du mouvement.
{const bk0_68=bake53;bake53=function(i,j,step){const r=bk0_68.apply(this,arguments)
 if(r){const id=[step,i,j,chunkRes60(step,(cv.width/innerWidth||1)*z)].join();if(stale68.delete(id)&&!stale68.size)sceneKeyReset()}
 return r}}
setInterval(()=>{ // tuiles de remplacement qui ne sont plus utiles (vue déplacée) : on les oublie, et on redessine si plus rien n'attend
 if(stale68.size>40){stale68.clear();sceneKeyReset()}
},2000)
let mv68=[0,0,X,Y]
setInterval(()=>{
 const dx=X-mv68[2],dy=Y-mv68[3];mv68=[dx,dy,X,Y]
 if(viewing17||typeof chunks==='undefined'||mode||performance.now()-(typeof input43!=='undefined'?input43:0)>=250)return
 if(Math.hypot(dx,dy)<4)return
 const step=z<.64?1024:512,dpr=cv.width/innerWidth||1,r=dpr*z,res=chunkRes60(step,r)
 if(chunks.size>=chunkCap60(res)-4)return
 const n=Math.hypot(dx,dy),ux=dx/n,uy=dy/n,halfW=cv.width/2/r,halfH=cv.height/2/r
 let best=null,bd=1e9
 for(const f of [.9,1.3,1.7])for(const sx of [-.5,0,.5])for(const sy of [-.5,0,.5]){
  const px=X+ux*(halfW+step*f*.6)+sx*halfW*(1-Math.abs(ux)),py=Y+uy*(halfH+step*f*.6)+sy*halfH*(1-Math.abs(uy))
  const i=Math.floor(px/step),j=Math.floor(py/step);if(chunks.has([step,i,j,res].join()))continue
  const d=Math.hypot((i+.5)*step-X,(j+.5)*step-Y);if(d<bd){bd=d;best=[i,j]}}
 if(best)bake53(best[0],best[1],step)
},160)

// ---------- 26. Tutoriel compact, et réduit pendant une pose (V68t) ----------
// La bulle de Rose couvrait le milieu de la ferme : à l'étape « Pose un champ », on ne pouvait plus toucher l'herbe.
// Elle est maintenant petite, en haut au centre. Dès qu'un outil de pose est actif, elle se réduit à une ligne
// (sans boutons, ne capte pas le toucher) et la flèche montre une case libre où poser.
document.head.insertAdjacentHTML('beforeend',`<style id="tuto68">
html body #tuto41{top:6px!important;bottom:auto!important;left:50%!important;right:auto!important;transform:translateX(-50%)!important;width:min(440px,60vw)!important;
 padding:0!important;border-width:12px!important;border-image-width:12px!important;align-items:center!important;gap:8px!important;z-index:74!important;box-sizing:border-box}
html body #tuto41 .face41{width:46px!important;height:46px!important;border-width:2px!important}
html body #tuto41 .say41{padding:0 2px!important;background:none!important;border:none!important;box-shadow:none!important;min-width:0}
html body #tuto41 small{font-size:10.5px!important}
html body #tuto41 p{font-size:12.5px!important;line-height:1.25!important;margin:1px 0 3px!important}
html body #tuto41 p p{margin:4px 0 0!important}
html body #tuto41 .action{min-height:30px!important;padding:3px 12px!important;font-size:13px!important;margin:0!important;width:auto!important}
html body #tuto41 .skip41{min-height:22px!important;font-size:11px!important;padding:0 4px!important}
html body #tuto41 .say41 div{gap:6px!important}
html body #tuto41.mini68{pointer-events:none!important;width:auto!important;max-width:min(440px,60vw)!important}
html body #tuto41.mini68 .say41{pointer-events:none!important}
html body #tuto41.mini68 .say41>:not(small):not(p:first-of-type),html body #tuto41.mini68 .face41{display:none!important}
@media (orientation:portrait){html body #tuto41{width:min(440px,92vw)!important;top:auto!important;bottom:96px!important}}
</style>`)
function spot68(k){ // case libre la plus proche du centre de la ferme pour l'objet k
 const ci=(b[0]+b[1])/2,cj=(b[2]+b[3])/2;let best=null,bd=1e9
 for(let i=b[0];i<=b[1];i++)for(let j=b[2];j<=b[3];j++){if(!valid(i,j,[i,j,k]))continue;const d=Math.hypot(i-ci,j-cj+1.5);if(d<bd){bd=d;best=[i,j]}}
 return best}
function tuto68(){   // même cadence que tick41
 const bx=document.getElementById('tuto41');if(!bx)return
 bx.classList.toggle('mini68',!!tool&&!mode&&!!steps41[s.tuto41])
}
// étapes « poser un champ » (2 et 3) et « poulailler » (9) : la flèche montre une case libre pendant la pose
{const at68=k=>()=>{if(tool!==(k===8?'field':'site1'))return null;const sp=spot68(k);if(!sp)return null;const off=k===1?placeOffset([sp[0],sp[1],1]):0;const w=iso(sp[0]+off,sp[1]+off);return [w[0],w[1]+6]}
 steps41.forEach(st=>{if(/Poser un champ/.test(st.txt)&&!st.at)st.at=at68(8);else if(/poulailler/.test(st.txt)&&/site1/.test(st.txt)&&!st.at)st.at=at68(1)})}
setInterval(tuto68,200)

// ---------- 27. Encadré « Nouvel autocollant » dans la DA (V68t) ----------
// Cadre bois + parchemin comme les fenêtres, icône peinte de l'album (ui53 « album ») au lieu du classeur jaune 📒.
document.head.insertAdjacentHTML('beforeend',`<style id="toast68">
html body #toast36{background:url(tex53_parchemin.webp?v=54) center/220px!important;border-style:solid!important;border-width:10px 12px!important;
 border-image:url(kit53_fenetre.webp?v=54) 64 fill / 10px 12px stretch!important;border-radius:0!important;box-shadow:none!important;filter:drop-shadow(0 4px 6px #2a140666);
 padding:2px 10px 2px 4px!important;gap:6px!important;color:#5e3415!important;font-family:'Trebuchet MS',system-ui,sans-serif;max-width:min(340px,70vw);top:8px!important}
html body #toast36 b{font-size:13px;color:#6b3a14}
html body #toast36 small{font-size:11px;color:#8a5a2e;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:240px}
html body #toast36 .alb68{width:34px;height:34px;flex:none}
</style>`)
{const t0_68=toast36;toast36=function(list){t0_68.apply(this,arguments);const t=document.getElementById('toast36'),sp=t&&t.querySelector('span')
 if(sp&&typeof uiImg53==='function'&&uiImg53('album')){sp.outerHTML=uiImg53('album',0,'alb68')}}}
