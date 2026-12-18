// V60 · fluidité sur téléphone : réglage Images par seconde (Auto / 30 / 60).
// Chargé après tuto53.js (jeu53 a déjà remplacé gap43) et avant cloud18.js.
// Sauvegarde : s.fps60 (0 = Auto, 1 = 30 images/s, 2 = 60 images/s). Entier.
// Le défilement par bandes (farm.js, s.scroll60) est actif par défaut ; s.scroll60=false le coupe.

s.fps60??=0
let work60=[],auto30_60=false,lastSwitch60=0

// Auto : si l'appareil met trop longtemps à dessiner une image (médiane > 13 ms de travail),
// on passe à 30 images/s régulières, plus agréables qu'un 40-50 saccadé ; retour à 60 dès que ça redevient léger.
const draw0_60=draw
draw=function(ms){
 const t0=performance.now(),r=draw0_60(ms),dt=performance.now()-t0
 if(s.fps60===0&&!mode&&!document.hidden&&dt>.3){
  work60.push(dt)
  if(work60.length>=90){
   const m=work60.sort((a,b)=>a-b)[work60.length>>1];work60=[]
   const now=performance.now()
   if(now-lastSwitch60>6000){
    if(!auto30_60&&m>13){auto30_60=true;lastSwitch60=now}
    else if(auto30_60&&m<6){auto30_60=false;lastSwitch60=now}
   }
  }
 }
 return r
}
function fps60(){return s.fps60===1?30:s.fps60===2?60:auto30_60?30:60}

if(typeof gap43==='function'){
 const gap0_60=gap43
 gap43=function(now){
  const g=gap0_60(now)
  return fps60()===30?Math.max(g,33):g
 }
}

// Ligne du panneau Réglages (monde53 § 21)
function fpsRow60(sw){
 const note=s.fps60===0?'Auto : '+fps60()+' images/s en ce moment, selon la puissance du téléphone.':s.fps60===1?'30 images/s : plus doux pour la batterie et les téléphones modestes.':'60 images/s : le plus fluide, consomme plus.'
 return '<div class="opt"><span>Images par seconde</span>'+sw(['Auto','30','60'],s.fps60||0,i=>'s.fps60='+i+';work60=[];auto30_60=false;save();panel(mode)')+'</div><p class="fps60">'+note+'</p>'
}
document.head.insertAdjacentHTML('beforeend','<style>.fps60{margin:-2px 0 8px;font-size:13px;opacity:.8}</style>')
