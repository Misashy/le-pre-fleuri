// V37 : semer en glissant directement depuis l'éventail de graines.
// Appuyer sur une graine, garder le bouton enfoncé (ou le doigt posé) et passer sur les champs vides :
// chaque champ survolé est semé. Un simple clic sur la graine sème toujours le champ choisi.
let drag37=null
function seedBtn37(e){return e.target.closest?.('#fan11 button[data-seed]')}
document.addEventListener('pointerdown',e=>{
 let b=seedBtn37(e);if(!b||e.button>0)return
 drag37={id:+b.dataset.seed,x:e.clientX,y:e.clientY,pid:e.pointerId,on:false,b}
},true)
function start37(e){
 let d=drag37;d.on=true
 clearTimeout(press18);hideCard18()
 // Un calque transparent capte le geste : la carte ne bouge pas et rien d'autre n'est touché.
 let layer=document.createElement('div');layer.className='layer37';document.body.appendChild(layer)
 let ghost=document.createElement('div');ghost.className='ghost37';ghost.innerHTML=product(d.id)+'<b></b>';document.body.appendChild(ghost)
 d.layer=layer;d.ghost=ghost
 try{layer.setPointerCapture(d.pid)}catch(err){}
 layer.addEventListener('pointermove',move37);layer.addEventListener('pointerup',end37);layer.addEventListener('pointercancel',end37)
 $('fan11').hidden=true;fanTarget11=null
 seed=d.id;brush={harvest:false,count:0,seen:new Set()}
 d.lx=d.x;d.ly=d.y
 step37(e.clientX,e.clientY)
}
// Sème le long du trajet, par petits pas, pour ne sauter aucun champ quand on va vite.
function step37(x,y){
 let d=drag37,n=Math.max(1,Math.ceil(Math.hypot(x-d.lx,y-d.ly)/8))
 for(let i=1;i<=n;i++)paint(d.lx+(x-d.lx)*i/n,d.ly+(y-d.ly)*i/n)
 d.lx=x;d.ly=y
 d.ghost.style.transform='translate('+(x-30)+'px,'+(y-64)+'px)'
 let left=s.stock[seed]>0?s.stock[seed]:null
 d.ghost.querySelector('b').textContent=brush?.count?'× '+brush.count:left!=null?left+' en stock':cost[seed]?cost[seed]+' 🪙':'Gratuit'
}
function move37(e){if(drag37?.on&&e.pointerId===drag37.pid)step37(e.clientX,e.clientY)}
function end37(e){
 let d=drag37;if(!d)return
 drag37=null
 if(d.on){d.layer.remove();d.ghost.remove();finish()}
}
document.addEventListener('pointermove',e=>{
 let d=drag37;if(!d||d.on||e.pointerId!==d.pid)return
 if(Math.hypot(e.clientX-d.x,e.clientY-d.y)>10)start37(e)
},true)
for(let type of ['pointerup','pointercancel'])document.addEventListener(type,e=>{if(drag37&&!drag37.on&&e.pointerId===drag37.pid)drag37=null},true)
// Petit rappel sous l'éventail
const fan0_37=fan11
fan11=function(o){
 fan0_37(o)
 let box=$('fan11');if(!box.querySelector('.hint37'))box.insertAdjacentHTML('beforeend','<small class="hint37">Glisse une graine sur les champs</small>')
}
document.head.insertAdjacentHTML('beforeend',`<style>
#fan11 button[data-seed]{touch-action:none;cursor:grab}
.layer37{position:fixed;inset:0;z-index:85;cursor:grabbing;touch-action:none}
.ghost37{position:fixed;left:0;top:0;z-index:86;pointer-events:none;width:60px;text-align:center;filter:drop-shadow(0 4px 3px #0005)}
.ghost37 svg,.ghost37 img{width:52px;height:52px}
.ghost37 b{display:block;margin-top:-4px;background:#fff8e6;border:2px solid #7a3d14;border-radius:10px;font:900 12px Trebuchet MS,sans-serif;color:#5a2a0a;white-space:nowrap;padding:1px 6px;width:max-content;margin-left:50%;transform:translateX(-50%)}
.hint37{position:absolute;left:50%;transform:translate(-50%,0);top:44px;white-space:nowrap;background:#fff8e6e6;border:2px solid #7a3d14;border-radius:10px;padding:2px 8px;font:800 12px Trebuchet MS,sans-serif;color:#6b3410;pointer-events:none}
</style>`)
