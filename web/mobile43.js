// V43 · mobile plus fluide : cadence adaptée au repos, économie de batterie, résolution adaptative, cibles tactiles.
// Chargé après defis42.js (enveloppe draw, resize, qualityMenu13) et avant cloud18.js.
// Sauvegarde : s.eco43 (0 = automatique, 1 = toujours, 2 = jamais). Entier.

s.eco43??=0
let input43=performance.now(),last43=0,frames43=0,lowBat43=false,scale43=1,gaps43=[],prev43=0,cool43=0

// Toute action du joueur rend la pleine cadence.
for(let e of ['pointerdown','pointermove','wheel','keydown','touchstart'])addEventListener(e,()=>{input43=performance.now()},{passive:true,capture:true})

function eco43(){return s.eco43===1||s.eco43===0&&lowBat43}
// Écart minimal entre deux images (ms) : 0 = cadence normale du jeu.
function gap43(now=performance.now()){
 let idle=now-input43,busy=typeof pts!=='undefined'&&pts.size||typeof drag!=='undefined'&&drag
 if(busy)return eco43()?33:0
 if(eco43())return idle>4000?66:33
 return idle>60000?50:idle>5000?33:0
}

// ---------- Cadence ----------
const draw0_43=draw
draw=function(ms){
 if(!mode){
  let g=gap43()
  if(g&&ms-last43<g-2){requestAnimationFrame(draw);return}
  if(!g)watch43(ms)
 }
 last43=ms;frames43++
 return draw0_43(ms)
}

// ---------- Résolution adaptative ----------
// Pendant que le joueur agit à pleine cadence, si l'appareil n'arrive pas à suivre (moins de ~32 images/s),
// on baisse un peu la résolution du canevas (jusqu'à 70 %). Réglage pour la session, rien n'est sauvegardé.
function watch43(ms){
 if(s.light||document.hidden||performance.now()-input43>1000){prev43=0;return}
 if(prev43&&ms-prev43<250)gaps43.push(ms-prev43)
 prev43=ms
 if(gaps43.length<45)return
 let m=gaps43.slice().sort((a,b)=>a-b)[gaps43.length>>1];gaps43=[]
 if(m>31&&scale43>.71&&ms>cool43){scale43=Math.max(.7,scale43-.15);cool43=ms+8000;resize();note('Affichage allégé pour rester fluide')}
}
const resize0_43=resize
removeEventListener('resize',resize0_43)
resize=function(){
 resize0_43()
 if(scale43<1&&!s.light){cv.width=Math.round(cv.width*scale43);cv.height=Math.round(cv.height*scale43);sceneKeyReset()}   // V68t : tuiles gardées, refaites à la bonne résolution pendant les pauses
}
addEventListener('resize',resize)

// ---------- Batterie faible (si le navigateur le dit) ----------
if(navigator.getBattery)navigator.getBattery().then(bat=>{
 let check=()=>{let was=lowBat43;lowBat43=!bat.charging&&bat.level<=.2
  if(lowBat43&&!was&&s.eco43===0)note('🔋 Batterie faible · économie d\'énergie activée')}
 check();bat.addEventListener('levelchange',check);bat.addEventListener('chargingchange',check)
}).catch(()=>{})

// ---------- Arrière-plan : couper le son pour ne pas vider la batterie ----------
document.addEventListener('visibilitychange',()=>{
 if(typeof ctx==='undefined'||!ctx)return
 try{if(document.hidden){if(ctx.state==='running')ctx.suspend()}else if(s.sound&&ctx.state==='suspended')ctx.resume()}catch(e){}
})

// ---------- Réglages ----------
const qualityMenu0_43=qualityMenu13
qualityMenu13=function(){
 let h=qualityMenu0_43()
 let row='<h3>Économie de batterie</h3>'+switches13(['Auto','Toujours','Jamais'],s.eco43,i=>'s.eco43='+i+';save();panel(mode)')+
  '<p class="eco43">'+(eco43()?'🔋 Activée : animations plus lentes au repos, 30 images/s au plus.':'Auto : la ferme ralentit quand tu ne la touches pas, et l\'économie s\'active si la batterie est faible.')+'</p>'
 let i=h.indexOf('<h3>',4)
 return i>0?h.slice(0,i)+row+h.slice(i):h+row
}

// ---------- Cibles tactiles (au moins 44 px au doigt) ----------
document.head.insertAdjacentHTML('beforeend',`<style>
.eco43{margin:4px 0 8px;font-size:13px;opacity:.8}
#tuto41 .action{min-height:44px}
#tuto41 .skip41{min-height:44px;padding:0 10px}
.swap29::after{content:'';position:absolute;inset:-11px -9px}
@media (pointer:coarse){
 input[type=range]{height:44px;touch-action:pan-y}
}
</style>`)
