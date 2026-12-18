// V61 · Téléphone en paysage : interface compacte, fenêtres centrées, menus sans défilement,
// paysage imposé sur mobile, et correction du « clic fantôme » sur la roue des graines.
// Chargé en dernier (après cloud18.js) pour passer après tous les styles injectés par les autres fichiers.

// ---------- 1. Clic fantôme ----------
// Au toucher d'un champ vide, la roue des graines s'ouvre sous le doigt ; le clic que le navigateur
// envoie juste après le toucher tombait sur le bouton × du centre et la refermait aussitôt.
let fanAt61=0
{const fan0_61=fan11;fan11=function(){fanAt61=performance.now();return fan0_61.apply(this,arguments)}}
addEventListener('click',e=>{
 if(performance.now()-fanAt61<500&&e.target.closest?.('#fan11')){e.stopPropagation();e.preventDefault()}
},true)

// ---------- 2. Paysage imposé sur téléphone ----------
// Appli Android : imposé par le manifeste. Navigateur : verrouillage si le navigateur l'accepte
// (plein écran / appli installée), sinon un écran « Tourne ton téléphone ».
const phone61=()=>matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<600
function lock61(){try{if(phone61()&&screen.orientation?.lock)screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}
lock61();addEventListener('pointerdown',lock61,{once:true,capture:true})
document.body.insertAdjacentHTML('beforeend','<div id="turn61" aria-live="polite"><div><img src="icone192.png" alt=""><b>Tourne ton téléphone</b><small>Le Pré Fleuri se joue en paysage</small></div></div>')

// ---------- 3. Styles du téléphone en paysage ----------
document.head.insertAdjacentHTML('beforeend',`<style id="paysage61">
#turn61{display:none}
#gift.ready.cal47dot::before{display:none}  /* un seul point rouge sur Cadeaux */
@media (orientation:portrait) and (pointer:coarse) and (max-width:600px){
 #turn61{display:grid;place-items:center;position:fixed;inset:0;z-index:999;background:radial-gradient(ellipse,#c3e978,#74ac3d);color:#fff8e0;text-align:center;font:900 22px 'Trebuchet MS',system-ui,sans-serif;text-shadow:0 2px #5a2f12}
 #turn61 img{display:block;width:96px;margin:0 auto 14px;animation:turn61 2.4s ease-in-out infinite}
 #turn61 small{display:block;font-size:15px;margin-top:6px;font-weight:700}
}
@keyframes turn61{0%,25%{rotate:0deg}55%,100%{rotate:-90deg}}

@media (orientation:landscape) and (max-height:520px){
 /* --- En-tête : profil, quête, pièces, diamants --- */
 html body #profile{font-size:11.5px!important;line-height:1.15!important;padding:2px 9px 3px 30px!important;margin-left:14px!important;border-width:6px 10px!important;border-image-width:6px 10px!important}
 html body #level{width:42px!important;height:42px!important;left:-24px!important;top:-5px!important;font-size:17px!important;-webkit-text-stroke-width:4px!important}
 html body #level .icon,html body #level img{width:42px!important;height:42px!important}
 html body #bar{width:84px!important;font-size:9.5px!important;margin-top:1px!important;line-height:1.25}
 html body #quest{top:calc(var(--t,8px) + 64px)!important;left:var(--l,8px)!important;margin:0!important;max-width:128px!important;font-size:10.5px!important;line-height:1.15!important;padding:1px 6px 2px!important;border-width:6px 9px!important;border-image-width:6px 9px!important}
 html body #quest small{font-size:9.5px!important}
 html body #quest>.icon,html body #quest>img{width:22px!important;height:22px!important}
 html body #cash,html body #gems53{font-size:13.5px!important;padding:0 7px 0 3px!important;gap:4px!important;min-height:0!important;height:34px!important;border-width:6px 9px!important;border-image-width:6px 9px!important}
 html body #cash .icon,html body #gems53 .icon,html body #cash img,html body #gems53 img{width:22px!important;height:22px!important}
 html body header .round{width:36px!important;height:36px!important;font-size:19px!important}
 html body header{gap:6px!important}

 /* --- Fenêtres : centrées, compactes, sans dépasser l'écran --- */
 html body dialog#modal{margin:auto!important;inset:0!important;width:min(620px,88vw)!important;max-width:88vw!important;max-height:calc(100dvh - 12px)!important;
  padding:4px 12px 8px!important;font-size:13px!important;line-height:1.3!important;border-radius:0!important;overflow:auto!important}
 html body.p53 dialog#modal{border-width:16px!important;border-image-width:16px!important}
 html body #modal h2{display:block!important;float:none!important;width:max-content!important;max-width:calc(100% - 80px)!important;margin:-2px auto 6px!important;
  padding:4px 30px 8px!important;font:900 17px/1.15 'Trebuchet MS',system-ui,sans-serif!important;text-align:center!important;letter-spacing:.2px;
  color:#fff8e6!important;text-shadow:0 2px 0 #5a2f12,1px 0 0 #5a2f12,-1px 0 0 #5a2f12,0 -1px 0 #5a2f12!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 html body #modal .close{position:absolute!important;right:4px!important;top:2px!important;width:30px!important;height:30px!important;margin:0!important;float:none!important;z-index:3}
 html body #modal h3{font-size:14px!important;margin:8px 0 4px!important}
 html body #modal p{margin:4px 0!important;line-height:1.3!important}
 html body #modal small{font-size:11.5px!important}
 html body #modal .tabs{padding:2px!important;gap:3px!important;margin-bottom:6px!important}
 html body #modal .tabs button{padding:2px 3px!important;font-size:12px!important;min-height:0!important;white-space:normal;line-height:1.05!important;text-align:center}
 html body #modal .opt .tabs button{white-space:nowrap!important;padding:2px 7px!important}
 html body #modal .opt{margin:3px 0!important}
 html body #modal .row{padding:4px 0!important;gap:6px!important}
 html body #modal .action,html body #modal .wood:not(.round):not(.close){font-size:12.5px!important;padding:1px 6px!important;min-height:0!important}
 html body.p53 #modal .action{border-width:8px 10px!important;border-image-width:8px 10px!important}
 html body #modal input{font-size:14px!important;padding:5px 10px!important}
 html body #modal img.ui53{width:26px!important;height:26px!important}
 html body #modal .icon{width:30px!important;height:30px!important}
 html body #modal button{text-align:center}

 /* --- Contenus trop grands : outils d'Aménager, matériaux, livre de recettes --- */
 html body #modal .catalog{grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:6px!important;margin-top:6px!important}
 html body #modal .part{padding:3px 2px!important;gap:0!important;border-radius:12px!important;min-height:0!important;text-align:center}
 html body #modal .part img,html body #modal .part>span{height:30px!important;width:36px!important;font-size:22px!important;line-height:30px!important}
 html body #modal .part b{font-size:12px!important;line-height:1.1}
 html body #modal .part small{font-size:10px!important;line-height:1.1}
 html body #modal .mats18{gap:5px!important;margin:6px 0 2px!important}
 html body #modal .mats18 span{padding:2px!important;font-size:11.5px!important}
 html body #modal .mats18 b{font-size:18px!important}
 html body #modal .book18 summary{min-height:34px!important;font-size:14px!important;gap:8px!important}
 html body #modal .book18 summary img{width:28px!important;height:28px!important}
 html body #modal .book18{margin:4px 0!important;padding:2px 8px!important}

 /* --- Menus Ma ferme et Monde : 4 colonnes centrées, tout visible sans défiler --- */
 html body .tray172{inset:auto 0 calc(var(--b,10px) + 60px) 0!important;margin:0 auto!important;width:min(560px,86vw)!important;max-height:calc(100dvh - var(--b,10px) - 66px)!important;overflow:auto!important;padding:2px!important}
 html body.p53 .tray172{border-width:14px!important;border-image-width:14px!important}
 html body .tray172:popover-open{grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:5px!important}
 html body .tray172 button{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:1px!important;
  min-height:56px!important;height:auto!important;padding:0 2px!important;font-size:11.5px!important;line-height:1.1!important;text-align:center!important;white-space:normal}
 html body.p53 .tray172 button{border-width:8px 9px!important;border-image-width:8px 9px!important}
 html body .tray172 button>img,html body .tray172 button>svg,html body .tray172 button>span,html body .tray172 img.ui53{width:28px!important;height:26px!important;margin:0 auto!important;font-size:20px!important;line-height:26px!important;object-fit:contain;flex:none}
 html body .tray172 button>span:has(canvas),html body .tray172 canvas{width:28px!important;height:28px!important;margin:0 auto!important}
 html body .tray172 #log12{grid-column:auto!important;min-height:56px!important}
 html body .tray172 .badge{top:-4px!important;right:-4px!important;font-size:10px!important;min-width:18px!important;padding:0 3px!important}

 /* --- Roue des graines un peu plus petite --- */
 html body #fan11 button.cream{transform:translate(-50%,-50%) scale(.86)}
}
</style>`)
