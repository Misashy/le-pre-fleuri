// V68 · délais d’élevage (s) : vaches 45 min, cochons 3 h, moutons 4 h, chèvres 5 h, chevaux 6 h · poules 15 min
var dur68=[2700,10800,14400,18000,21600],egg68=900
const $=id=>document.getElementById(id), names=['Blé','Carotte','Tomate','Œuf'],cost=[0,2,4],price=[2,4,7,10],secs=[8,18,30],clients=['Chez Lucie','Café du pont','Auberge du pré','Marché du soir']
const leaves='<path fill="#539d1b" d="M30 30Q3 30 3 10Q18 7 28 22Q17 5 31 2Q43 8 34 22Q44 5 59 11Q57 30 30 30Z"/><path fill="#b9ed42" stroke="none" d="M29 24Q22 6 31 5L32 22M22 22L7 13Q18 12 22 22"/>'
const art=[
'<path fill="#8bc929" d="M30 61Q7 57 5 30Q24 35 30 54Q40 30 58 31Q50 56 30 61Z"/><path d="M31 60V16" stroke="#ad6508" stroke-width="5"/>'+[0,1,2].map(i=>'<path transform="translate(0 '+(i*10)+')" fill="#ffbf13" d="M31 26Q15 25 16 10Q27 10 31 20Q35 10 46 10Q48 24 31 26Z"/>').join('')+'<path fill="#ffe644" d="M31 20Q20 11 31 1Q42 11 31 20Z"/>',
'<g transform="rotate(32 32 32)">'+leaves+'<path fill="#ff8811" d="M16 28C16 16 48 16 47 28Q45 44 31 62Q20 51 16 28Z"/><path stroke="#de5009" d="M17 33h11m15 6h-9m-10 8h7"/><path stroke="#ffd14d" stroke-width="5" d="M22 29Q23 24 32 24"/></g>',
'<path fill="#e83218" d="M31 18C-6 7 -3 56 26 59C63 68 73 10 31 18Z"/><path fill="#ff6241" stroke="none" d="M9 34Q8 17 33 23Q53 19 51 34Q28 61 9 34"/><path fill="#78be17" d="M30 17L25 4L33 2L34 16L53 11L43 21L50 28L33 24L24 33L24 24L10 22L20 17L14 10Z"/><ellipse cx="16" cy="32" rx="5" ry="3" fill="#ffbc91" stroke="none"/>',
'<path fill="#ffda91" d="M32 4C10 4 -8 60 32 60S54 4 32 4Z"/><ellipse fill="#fff3cd" stroke="none" cx="27" cy="31" rx="15" ry="21"/>',
'<circle cx="32" cy="32" r="29" fill="#ffaf08"/><circle cx="32" cy="31" r="23" fill="#ffda2d" stroke="#fff680" stroke-width="4"/><path fill="#efa00a" stroke="#dc810c" d="M32 13L38 25L51 27L41 36L43 49L32 43L20 49L22 36L13 27L26 25Z"/>',
'<rect x="9" y="7" width="46" height="54" rx="6" fill="#a95422"/><rect x="14" y="12" width="36" height="43" rx="2" fill="#fff6da"/><rect x="21" y="3" width="22" height="14" rx="5" fill="#ffbb27"/><path stroke="#63a227" stroke-width="5" d="M20 31l4 4 7-9m-11 17 4 4 7-9"/><path d="M37 32h7m-7 12h7"/>',
'<path fill="#dc4027" d="M6 57V28L14 15L32 6L51 15L58 29V57Z"/><path fill="none" stroke="#fff1cd" stroke-width="4" d="M18 57V32H46V57M18 32L46 57M18 57L46 32M9 55H55"/><path fill="#42688a" d="M2 28L11 12L32 2L53 12L62 28L56 30L48 17L32 10L16 17L8 30Z"/><rect x="27" y="17" width="10" height="9" fill="#ffdb67"/>',
'<path fill="#ffbd13" stroke-width="3" d="M28 6Q32 -1 36 6L43 18L58 21Q65 22 60 29L50 40L52 55Q53 63 45 59L32 52L18 59Q11 62 12 54L14 40L4 29Q-1 22 6 21L21 18Z"/><path fill="#fff060" stroke="none" d="M7 25L24 21L32 6L40 21L56 25L32 34Z"/>'
]
function icon(i,n=0){return '<svg class="icon" '+(n?'style="width:'+n+'px;height:'+n+'px"':'')+' viewBox="0 0 64 64" stroke="#77370d" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">'+art[i]+'</svg>'}
let s={money:120,xp:0,stock:[0,0,0,0],plots:[0,0,1,null,2,null,1,0,null,0,2,null].map(t=>t===null?null:{t,end:1}),egg:0,orders:[[0,4,0],[1,4,1],[3,2,2]],sound:true}
if(viewing17)hydrate17(s);else try{s=JSON.parse(localStorage.preFleuri)||s}catch{}
// V25 · courbe de niveaux : 50 XP par niveau jusqu'au niveau 8, puis de plus en plus
const need25=l=>l<8?50:Math.round(50+(l-7)*18+Math.max(0,l-20)**2*2)
const total25=[0,0];for(let l=1;l<500;l++)total25.push(total25[l]+need25(l))
function lv25(xp){let l=1;while(l<499&&total25[l+1]<=xp)l++;return l}
// Ancienne partie (1 niveau tous les 50 XP) : on garde le même niveau et la même avancée dans le niveau
function curve25(a){if(!a||a.curve25||!(a.xp>0))return a&&(a.curve25=1,a);let l=1+Math.floor(a.xp/50);a.xp=total25[Math.min(l,499)]+Math.round(a.xp%50/50*need25(l));a.curve25=1;return a}
if(!viewing17)curve25(s)
let seed=0,mode='',timeout,ctx
function save(){if(viewing17)return;try{localStorage.preFleuri=JSON.stringify(s)}catch{$('profile').title='Sauvegarde indisponible'}}
function note(msg){$('toast').hidden=false;$('toast').textContent=msg;clearTimeout(timeout);timeout=setTimeout(()=>$('toast').hidden=true,2400)}
function change(msg,xp=0){
if(!building13)undo13=null;else hammer13();building13=false
let l=lv25(s.xp),bonus=0;s.xp+=xp
let steps=lv25(s.xp)-l;for(let n=l+1;n<=l+steps;n++)bonus+=40+10*n;if(steps>0)s.money+=bonus
save();render();gains11();if(mode)panel(mode);else if(msg&&!steps)note(msg)
if(steps>0)celebrate172(levelNow(),bonus)
if(s.sound)try{ctx??=new AudioContext();let a=ctx.createOscillator(),v=ctx.createGain();a.connect(v);v.connect(ctx.destination);a.frequency.value=xp?690:410;a.frequency.exponentialRampToValueAtTime(xp?1100:580,ctx.currentTime+.12);v.gain.value=.065;v.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.18);a.start();a.stop(ctx.currentTime+.19)}catch{}
}
const left=end=>Math.max(0,Math.ceil((end-Date.now())/1000))
function render(){
$('level').innerHTML=icon(7,84)+ lv25(s.xp)
$('level').firstChild.style.cssText='width:100%;height:100%'
let l25=lv25(s.xp),in25=s.xp-total25[l25],of25=need25(l25);$('bar').textContent=in25+' / '+of25+' XP';$('bar').style.background='linear-gradient(to right,#26adf6 '+Math.floor(100*in25/of25)+'%,#804327 0)'
$('cash').innerHTML=icon(4,34)+s.money
$('barn').innerHTML=icon(6)+'Grange'
let n=s.orders.filter(([t,q])=>s.stock[t]>=q).length
$('orders').innerHTML=icon(5)+'Commandes'+(n?'<span class="badge">'+n+'</span>':'')
$('gift').classList.toggle('ready',s.gift!==today())
taskHUD();salesTick()
}
function choose(t){seed=t;render();note(names[t]+' · '+(s.stock[t]?'1 unité du silo':cost[t]?cost[t]+' pièces':'Gratuit')+' · '+secs[t]+' s')}
function tick(){mature14();pulse12();if(mode==='port'&&(boat11.until||boat11.back>Date.now()-1200)){let top=$('modal').scrollTop;panel('port');$('modal').scrollTop=top}salesTick();updateSites()
if(mode==="coop" && $("modal").dataset.remaining!==String(left(s.egg)))panel(mode)
}
const btn=(label,fn,off=false)=>'<button class="action" onclick="'+fn+'" '+(off?'disabled':'')+'>'+label+'</button>'
function panel(m){if(viewing17)return
let scroll14=m===mode?$('modal').scrollTop:0

hide11();glide11=null;
mode=m;$("modal").dataset.remaining=String(left(s.egg));let h='',title=''
if(m==='neighbors17'){title='Mes voisins';h=neighbors17()}
if(m==='profile17'){title='Mon profil';h=form17()}
if(m==='garage14'){title='Garage';h=garage14()}
if(m==='journal12'){title='Journal de ferme';h=journal12()}
if(m==='style9'){title='Personnaliser';h=style9()}
if(m==='journal10'){title='Carnet de pêche';h=log10()}
if(m==='talk15'){title=people15[who15][0];h=dialog15()}
if(m==='thanks15'){title='Panier livré !';h=thanks15()}
if(m==='orders10'){title='Paniers du village';h=board10()}
if(m==='village'){title='Place du village';h=village9()}

if(m==='port'){title='Port des Aigrettes';h=harborPanel()}
if(m==='nursery'){title='Vergers et compagnons';h=nursery11()}
if(m==='backups'){title='Mes sauvegardes';h=backups11()}
if(m==='invalid11'){title='Fichier incompatible';h='<p>Choisis un fichier JSON exporté par les versions V11 à V18. Ta ferme reste intacte.</p>'}
if(m==='restore11'){title='Restaurer cette ferme ?';h='<p>Niveau '+(preview11.curve25?lv25(preview11.xp):1+Math.floor(preview11.xp/50))+' · '+preview11.money+' pièces</p><p>Cette partie remplacera ta ferme actuelle. Une copie de la précédente restera disponible dans les réglages.</p>'+btn('Restaurer','restore11()')+' '+btn('Annuler','closePanel()')}
if(m==='sites'){title=['Animaux','Ateliers','Verger','Compagnons'][siteTab19]||'Ma ferme';h=listSites()}
if(m==='herd'){title=herds[active-10];h=penView()}
if(m==='workshop'){title=shops[shopIndex(active)];h=workView()}
if(m==='urgent19'){title='Commande urgente';h=urgent19()}
if(m==='cloud18'){title='Quelle partie garder ?';h=choice18()}
if(m==='book18'){title='Livre de recettes';h=book18()}
if(m==='trophy20'){title='Trophées';h=trophy20()}
if(m==='fete20'){title=season20().name;h=fetePanel20()}
if(m==='build'){title='Aménager';h=catalog()}
if(m==='gift'){title='Cadeaux et succès';h=bonus()}
if(m==='valley'){title='La vallée';h=valley()}
if(m==='seeds'){title='Semences';h=plantMenu()}
if(m==='mill'){title='Le moulin';h='<p>4 unités de blé donnent 1 sac de farine et 5 XP.</p><p>Blé en réserve · '+s.stock[0]+' / 4</p>'+btn(used(1)>=s.caps[1]?'Grange pleine':'Moudre','grind()',s.stock[0]<4||used(1)>=s.caps[1])+' '+btn('Grange',"panel('stock')")}
if(m==='quests'){title='Mes quêtes';h=dailyBoard()+tasks()+newGoals()}
if(m==='market'){title='Mon marché';h=market()}
if(m==='sale'){title='Vendre un lot';h=sale()}
if(m==='lots'){title='Choisir un lot';h=lots16()}
if(m==='decor16'){title='Personnaliser';h=decor16()}
if(m==='history16'){title='Bilan des ventes';h=history16()}
if(m==='buy'){title='Agrandir la ferme';h='<p>Ajoute trois rangées à ta ferme, soit '+area()+' cases supplémentaires.</p><p>Prix · '+fee()+' pièces</p>'+btn('Acheter le terrain','buyLand()',s.money<fee())}
if(m==='stock'||m==='silo'){title=m==='stock'?'Ma grange':'Mon silo';h=storage(m==='silo'?0:1)}
if(m==='orders'){title='Livraisons';h=urgentCard19()+btn('Paniers du village',"panel('orders10')")+truckBoard()}
if(m==='coop'){title='Poulailler';h=coop20()}
if(m==='settings'||m==='guide'){
title='Le Pré Fleuri'
h='<p>Fais glisser la carte et zoome avec la molette ou deux doigts. Utilise Aménager pour déplacer les bâtiments et Agrandir pour acheter du terrain.</p><p>Glisse sur les cultures mûres pour les récolter à la faucille. Touche une case vide pour choisir une graine et la semer. Survole une graine, ou garde le doigt appuyé dessus, pour voir sa fiche. Glisse ensuite sur les autres cases vides pour semer la même culture. Chaque semis utilise une unité du silo ou le prix indiqué si le stock est vide.</p>'+cost.map((c,t)=>'<div class="row">'+(t>2?product(t):icon(t,32))+names[t]+' · '+c+' pièce'+(c===1?'':'s')+' · '+secs[t]+' s</div>').join('')+'<p>Vends au marché ou livre des commandes. Chaque niveau rapporte 50 pièces. Ta partie reste sur ce navigateur.</p>'+btn('Son '+(s.sound?'activé':'coupé'),"s.sound=!s.sound;change('')")+' '+btn('Poulailler',"panel('coop')")}
if(m==='settings')h=btn('Mes sauvegardes',"panel('backups')")+h+btn(s.fps9?'Masquer les FPS':'Afficher les FPS','counter9()')
if(m==='guide')h+='<div class="mission">Niveau 2 · Chèvres, confiturerie, boulangerie, cochons et moutons<br>Niveau 3 · Chevaux, laiterie et atelier de tissage<br>Niveau 4 · Extension est et pâtisserie<br>Niveaux 5 à 9 · Cuisine du pré, pressoir, cabane du pêcheur et savonnerie<br>Chaque niveau débloque de nouvelles recettes · voir le livre de recettes.</div>'+btn('🍰 Livre de recettes',"panel('book18')")+''
if(m==='settings'||m==='guide')h+=btn('Semences',"panel('seeds')")+' '+'<div class="bonus">'+qualityMenu13()+'</div>'
$('modal').innerHTML='<button aria-label="Fermer" onclick="closePanel()" class="close wood">×</button><h2>'+title+'</h2>'+h
if(!$('modal').open)$('modal').showModal()
$('modal').scrollTop=scroll14;if(m==='garage14')preview14();if(['talk15','orders10','thanks15','neighbors17','profile17','urgent19'].includes(m))portraits15();if(m==='market'||m==='decor16')display16()
}
function closePanel(){mode='';$('modal').close()}
$('modal').oncancel=()=>mode=''
$('modal').onclick=e=>{if(e.target===$('modal')&&!e.target.matches(':hover'))closePanel()}

function deliver(i){let [t,q,c]=s.orders[i];if(s.stock[t]<q||left(s.truck||0))return
s.stock[t]-=q;let pay=q*price[t]+10;s.money+=pay
progress('order');progress('sell',q);dispatch(i,t,q,c)}
function feed(){if(s.egg){if(left(s.egg))return;if(used(1)+2>s.caps[1])return panel("stock");progress("egg",2);s.stock[3]+=2;s.egg=0;closePanel();xp172(...world(henHouse),4);drop18(.08,...world(henHouse));change('+2 œufs · +4 XP',4)}
else if(s.stock[0]>=2){s.stock[0]-=2;s.egg=Date.now()+egg68*1000;closePanel();change('Poules nourries !')}}
