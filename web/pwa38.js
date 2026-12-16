// V38 : application installable. Enregistre le service worker et propose « Installer » dans les réglages.
let install38=null
const standalone38=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true
const ios38=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1
if('serviceWorker' in navigator&&location.protocol!=='file:'){
 addEventListener('load',()=>{navigator.serviceWorker.register('sw.js',{scope:'./'}).catch(()=>{})})
}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();install38=e;if(mode==='settings')panel('settings')})
addEventListener('appinstalled',()=>{install38=null;note('📲 Le Pré Fleuri est installé !')})
async function doInstall38(){
 if(!install38)return
 install38.prompt();let r=await install38.userChoice.catch(()=>null);install38=null
 if(r?.outcome==='accepted')note('📲 Installation en cours…');if(mode==='settings')panel('settings')
}
function installMenu38(){
 let h='<h3>Application</h3>'
 if(standalone38())return h+'<p class="pwa38">✅ Le Pré Fleuri est ouvert comme une application. Il fonctionne aussi sans connexion.</p>'
 if(install38)return h+'<p class="pwa38">Ajoute le jeu à ton écran d’accueil : il s’ouvre en plein écran et marche sans connexion.</p>'+btn('📲 Installer l’application','doInstall38()')
 if(ios38())return h+'<p class="pwa38">Sur iPhone ou iPad, dans Safari : touche <b>Partager</b> <span aria-hidden="true">⬆️</span>, puis <b>Sur l’écran d’accueil</b>.</p>'
 return h+'<p class="pwa38">Dans Chrome ou Edge, utilise le bouton d’installation de la barre d’adresse, ou le menu ⋮ puis <b>Installer Le Pré Fleuri</b>. Après une première visite, le jeu marche aussi sans connexion.</p>'
}
const qualityMenu0_38=qualityMenu13
qualityMenu13=function(){return qualityMenu0_38()+installMenu38()}
document.head.insertAdjacentHTML('beforeend','<style>.pwa38{margin:4px 0 8px;line-height:1.35}</style>')
