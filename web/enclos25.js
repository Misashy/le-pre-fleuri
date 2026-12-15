// V25 · enclos et poulailler en bulles, comme les ateliers de la V24.
// Toucher un enclos : bulle d'aliment à glisser sur les animaux, minuteur pendant le repas, puis « Tout ramasser ».
// Le glissement sur les animaux pour récolter reste inchangé. ⋯ ouvre l'ancien panneau.
// Chargé après progres25.js.
let pen25=null,penDrag25=null
const penBox25=document.createElement('div');penBox25.id='pen25';penBox25.hidden=true;document.body.appendChild(penBox25)
function penSpot25(k){let o=k===1?henHouse:built(k);if(!o)return null;let [x,y]=world(o);return [(x-X)*z+W/2,(y-28-Y)*z+H/2]}
function penOpen25(k){
 close25();if(hud24)close24();if(mode)closePanel()
 if(k!==1)active=k
 pen25={k};penBox25.hidden=false;drawPen25()
}
function penClose25(){pen25=null;penDrag25?.ghost?.remove();penDrag25=null;penBox25.hidden=true;penBox25.innerHTML=''}
const feedHint25='<small class="hint24">Glisse l’aliment sur les animaux</small>'
function factory25(){return built(15)?'<button class="go25" data-a="factory">Fabrique d’aliments</button>':'<button class="go25" data-a="build15"'+(s.money<fees.site15?' disabled':'')+'>Installer la fabrique · '+fees.site15+' 🪙</button>'}
function drawPen25(){
 if(!pen25)return
 let k=pen25.k,html
 if(k===1){
  let r=left(s.egg),n=s.eggs20||2
  html='<div class="head24"><b>Poulailler</b><button class="more24">⋯</button><button class="x24">✕</button></div>'
  if(!s.egg)html+='<div class="feed25"><button class="dish24'+(s.stock[63]<1?' miss24':'')+'" data-f="63">'+product(63)+'</button><div><b>'+names[63]+'</b><em class="'+(s.stock[63]>=1?'ok24':'no24')+'">'+s.stock[63]+'/1</em><small>1 aliment → 3 œufs</small></div></div>'+(s.stock[63]>=1?feedHint25+'<button class="make24" data-a="feed">Nourrir</button>':factory25())
  else if(r)html+='<div class="feed25">'+icon(3,44)+'<div><b>Les poules mangent</b><small class="clock25">'+fmt18(r)+'</small></div></div>'
  else html+='<div class="feed25">'+icon(3,44)+'<div><b>'+n+' œufs prêts !</b></div></div><button class="make24" data-a="eggs">Ramasser</button>'
 }else{
  let i=penIndex(k),a=s.herd[i],r=left(a.end),f=feed19[i],max=a.large?4:3,rest=a.count-cut19(a)
  html='<div class="head24"><b>'+herds[i]+' · '+a.count+'/'+max+'</b><button class="more24">⋯</button><button class="x24">✕</button></div>'
  if(!a.end){
   let ok=s.stock[f]>=a.count
   html+='<div class="feed25"><button class="dish24'+(ok?'':' miss24')+'" data-f="'+f+'">'+product(f)+'</button><div><b>'+names[f]+'</b><em class="'+(ok?'ok24':'no24')+'">'+s.stock[f]+'/'+a.count+'</em><small>'+a.count+' × '+names[yield9[i]].toLowerCase()+' en '+fmt18([20,30,25,24,35][i])+'</small></div></div>'+(ok?feedHint25+'<button class="make24" data-a="feed">Nourrir</button>':factory25())
  }else if(r)html+='<div class="feed25">'+product(yield9[i])+'<div><b>Les animaux mangent</b><small class="clock25">'+fmt18(r)+'</small></div></div>'
  else html+='<div class="feed25">'+product(yield9[i])+'<div><b>'+rest+' × '+names[yield9[i]].toLowerCase()+' prêts !</b><small>Glisse '+tools19[i][1]+' '+tools19[i][0]+' sur les animaux, ou ramasse tout.</small></div></div><button class="make24" data-a="take">Tout ramasser</button>'
  if(a.count<max&&!a.baby&&!a.end)html+='<button class="go25" data-a="adopt"'+(s.money<animalPrice[i]?' disabled':'')+'>＋ Un animal · '+animalPrice[i]+' 🪙</button>'
 }
 penBox25.innerHTML='<div class="tray24 pen25">'+html+'</div><div class="ring24" hidden></div>'
 placePen25()
}
function placePen25(){
 let p=pen25&&penSpot25(pen25.k);if(!p)return penClose25()
 let [x,y]=p,tray=penBox25.querySelector('.tray24'),ring=penBox25.querySelector('.ring24');if(!tray)return
 let tw=tray.offsetWidth,th=tray.offsetHeight
 tray.style.left=Math.max(6,Math.min(W-tw-6,x-tw/2))+'px';tray.style.top=Math.max(64,Math.min(H-th-90,y-95*z-th))+'px'
 let r=105*z;ring.style.left=x-r+'px';ring.style.top=y-r*.7+'px';ring.style.width=2*r+'px';ring.style.height=1.4*r+'px'
}
function penAct25(a){
 let k=pen25?.k;if(k==null)return
 if(a==='feed'){
  let f=k===1?63:feed19[penIndex(k)],n=k===1?1:s.herd[penIndex(k)].count
  if(s.stock[f]<n)return note('Il faut '+n+' × '+names[f].toLowerCase()+' · tu en as '+s.stock[f])
  if(k===1)feed(1);else{active=k;tend()}}
 else if(a==='eggs')feed()
 else if(a==='take'){active=k;tend()}
 else if(a==='adopt'){active=k;adopt()}
 else if(a==='factory'){penClose25();return openSite(15)}
 else if(a==='build15'){penClose25();return edit('site15')}
 if(pen25){penBox25.hidden=false;drawPen25()}
}
// Glisser l'aliment sur l'enclos
penBox25.addEventListener('pointerdown',e=>{let d=e.target.closest('.dish24');if(!d)return;e.preventDefault();penDrag25={x0:e.clientX,y0:e.clientY,id:e.pointerId,ghost:null,html:d.innerHTML}})
addEventListener('pointermove',e=>{
 let d=penDrag25;if(!d||e.pointerId!==d.id)return
 if(!d.ghost){if(Math.hypot(e.clientX-d.x0,e.clientY-d.y0)<8)return;d.ghost=document.createElement('div');d.ghost.className='ghost24';d.ghost.innerHTML=d.html;document.body.appendChild(d.ghost);let r=penBox25.querySelector('.ring24');if(r)r.hidden=false}
 d.ghost.style.left=e.clientX+'px';d.ghost.style.top=e.clientY+'px'
 penBox25.querySelector('.ring24')?.classList.toggle('hot24',penOver25(e.clientX,e.clientY))
})
function penOver25(u,v){let p=pen25&&penSpot25(pen25.k);return !!p&&Math.hypot(u-p[0],(v-p[1])*1.4)<115*z}
function penEnd25(e){
 let d=penDrag25;if(!d||e.pointerId!==d.id)return
 penDrag25=null;e.stopPropagation()
 let r=penBox25.querySelector('.ring24');if(r){r.hidden=true;r.classList.remove('hot24')}
 if(d.ghost){d.ghost.remove();if(e.type==='pointerup'&&penOver25(e.clientX,e.clientY))penAct25('feed')}
}
addEventListener('pointerup',penEnd25,true);addEventListener('pointercancel',penEnd25,true)
penBox25.addEventListener('click',e=>{
 let t=e.target.closest('button');if(!t||!pen25)return
 if(t.classList.contains('x24'))return penClose25()
 if(t.classList.contains('more24')){let k=pen25.k;penClose25();if(k===1)return panel0_25('coop');active=k;return panel('herd')}
 if(t.dataset.a)penAct25(t.dataset.a)
})
addEventListener('keydown',e=>{if(e.key==='Escape'&&pen25)penClose25()})
// Ouvrir depuis la carte ; tout autre toucher ou panneau ferme la bulle
const openSite0_25=openSite
openSite=function(k){if(isPen(k)&&built(k)&&!viewing17&&!tool&&!mode)return penOpen25(k);return openSite0_25(k)}
const panel1_25=panel
panel=function(m){if(m==='coop'&&!mode&&!viewing17&&!tool)return penOpen25(1);if(pen25)penClose25();return panel1_25(m)}
const tap1_25=tap
tap=function(u,v){if(pen25){let k=pen25.k;penClose25();let p=penSpot25(k);if(p&&Math.hypot(u-p[0],v-p[1])<70*z)return}return tap1_25(u,v)}
const change1_25=change
change=function(msg,xp=0){let r=change1_25(msg,xp);if(pen25)drawPen25();return r}
;(function loopPen25(){
 requestAnimationFrame(loopPen25)
 if(!pen25)return
 if(tool||viewing17)return penClose25()
 placePen25()
 let c=penBox25.querySelector('.clock25')
 if(c){let r=pen25.k===1?left(s.egg):left(s.herd[penIndex(pen25.k)].end);if(!r)drawPen25();else c.textContent=fmt18(r)}
})()
