// V24 · Ateliers sur la ferme : on touche une machine, ses recettes s'affichent à côté en bulles.
// On glisse une bulle sur la machine pour lancer un lot. Les emplacements de la file sont sous la machine.
// Toucher la machine ramasse ce qui est prêt. Le panneau détaillé (moteur, livre) reste accessible par ⋯.
// Chargé après machines23.js.
let hud24=null,drag24=null,glide24=null,tick24=0
const box24=document.createElement('div');box24.id='hud24';box24.hidden=true;document.body.appendChild(box24)
const per24=8,maxSlots24=9
const slotCost24=n=>n<5?n*20:[150,250,400,600][n-5]
function moreSlots(){let a=s.works[shopIndex(active)];if(a.slots>=maxSlots24)return;let p=slotCost24(a.slots);if(s.money<p)return note('Il faut '+p+' pièces');s.money-=p;a.slots++;change('Nouvel emplacement · '+a.slots+' / '+maxSlots24)}

// Position de la machine à l'écran (centre visuel du bâtiment)
function spot24(k){let o=built(k);if(!o)return null;let [x,y]=world(o);return [(x-X)*z+W/2,(y-58-Y)*z+H/2]}
const narrow24=()=>W<640

// Ouvrir : ramasser ce qui est prêt, cadrer la machine, afficher les bulles
const openSite0_24=openSite
openSite=function(k){
 if(!isShop(k)||!built(k)||viewing17||tool)return openSite0_24(k)
 if(mode)closePanel()
 active=k;collect24(k)
 let [x,y]=world(built(k)),n=narrow24()
 z=Math.max(z,n?.8:.85)
 let tx=x-((n?.5:.62)-.5)*W/z,ty=y-58-((n?.56:.5)-.5)*H/z
 if(quiet172()){X=tx;Y=ty}else glide24={x0:X,y0:Y,tx,ty,ms:performance.now()}
 hud24={k,page:hud24?.k===k?hud24.page:0,tip:null}
 box24.hidden=false;draw24()
}
function close24(){hud24=null;drag24?.ghost?.remove();drag24=null;glide24=null;box24.hidden=true;box24.innerHTML=''}

function collect24(k){
 let a=s.works[shopIndex(k)],got=[]
 while(a.jobs[0]&&!left(a.jobs[0].end)){
  let j=a.jobs[0]
  if(used(1)+j.n>s.caps[1]){note('Grange pleine · vends ou agrandis la grange');break}
  takeLot(0);got.push(j)
 }
 if(got.length&&!quiet172()){let p=spot24(k);if(p)got.forEach((j,n)=>fly24(j.id,'+'+j.n,p[0]-30+n*26,p[1]-20,n*120))}
 return got.length
}
function fly24(id,text,x,y,wait=0){
 let e=document.createElement('div');e.className='fly24';e.innerHTML=product(id)+'<b>'+text+'</b>'
 e.style.left=x+'px';e.style.top=y+'px';e.style.animationDelay=wait+'ms';document.body.appendChild(e)
 setTimeout(()=>e.remove(),1400+wait)
}

// Rendu des bulles, de l'info-bulle et des emplacements
function list24(i){let lv=levelNow();return recipes[i].map((r,m)=>[r,m]).sort((x,y)=>(lv<x[0].lvl)-(lv<y[0].lvl)||x[0].lvl-y[0].lvl)}
function draw24(){
 if(!hud24)return
 let k=hud24.k,i=shopIndex(k),lv=levelNow(),list=list24(i),pages=Math.ceil(list.length/per24)
 hud24.page=Math.min(hud24.page,pages-1)
 let dishes=list.slice(hud24.page*per24,(hud24.page+1)*per24).map(([r,m])=>{
  let lock=lv<r.lvl,miss=!lock&&r.needs.some(([id,n])=>s.stock[id]<n)
  return '<button class="dish24'+(lock?' lock24':miss?' miss24':'')+(hud24.tip===m?' on24':'')+'" data-m="'+m+'" aria-label="'+names[r.id]+'">'+product(r.id)+(lock?'<i>🔒 '+r.lvl+'</i>':'')+'</button>'}).join('')
 let pager=pages>1?'<div class="pager24"><button class="pg24" data-d="-1"'+(hud24.page?'':' disabled')+'>‹</button><span>'+(hud24.page+1)+' / '+pages+'</span><button class="pg24" data-d="1"'+(hud24.page<pages-1?'':' disabled')+'>›</button></div>':''
 box24.innerHTML='<div class="tray24"><div class="head24"><b>'+shops[i]+'</b><button class="more24" title="Détails et moteur">⋯</button><button class="x24" title="Fermer">✕</button></div>'+tip24(i)+'<div class="grid24">'+dishes+'</div>'+pager+'<small class="hint24">Glisse une recette sur la machine</small></div><div class="slots24"></div><div class="ring24" hidden></div>'
 slots24();place24()
}
function tip24(i){
 let m=hud24.tip,r=recipes[i][m];if(m==null||!r)return ''
 let lock=levelNow()<r.lvl,a=s.works[i]
 let rows=r.needs.map(([id,n])=>'<span class="'+(s.stock[id]>=n?'ok24':'no24')+'">'+product(id)+'<em>'+s.stock[id]+'/'+n+'</em></span>').join('')
 let d=lotTime20(a,r)
 return '<div class="tip24"><b>'+(r.n>1?r.n+' × ':'')+names[r.id]+'</b><div class="needs24">'+rows+'</div><small>⏱ '+fmt18(d)+' · +'+r.xp+' XP · '+price[r.id]+' 🪙</small>'+
  (lock?'<small class="lockline24">🔒 Débloquée au niveau '+r.lvl+'</small>':'<button class="make24" data-m="'+m+'">Fabriquer</button>')+'</div>'
}
function slots24(){
 let el=box24.querySelector('.slots24');if(!el||!hud24)return
 let a=s.works[shopIndex(hud24.k)],html=''
 for(let n=0;n<a.slots;n++){
  let j=a.jobs[n]
  if(!j){html+='<div class="slot24 empty24">Vide</div>';continue}
  let w=left(j.end),run=n===0||!left(a.jobs[n-1].end),d=j.d||10
  if(!w)html+='<button class="slot24 ready24" data-q="'+n+'">'+product(j.id)+'<small>Prêt !</small></button>'
  else if(run)html+='<div class="slot24 run24">'+product(j.id)+'<small>'+fmt18(w)+'</small><progress max="'+d+'" value="'+Math.max(0,d-Math.min(w,d))+'"></progress></div>'
  else html+='<button class="slot24 wait24" data-q="'+n+'" title="Annuler ce lot">'+product(j.id)+'<i>✕</i></button>'
 }
 if(a.slots<maxSlots24)html+='<button class="slot24 add24"'+(s.money<slotCost24(a.slots)?' disabled':'')+'>＋<small>'+slotCost24(a.slots)+' 🪙</small></button>'
 el.innerHTML=html
}
function place24(){
 if(!hud24)return
 let p=spot24(hud24.k);if(!p)return close24()
 let [x,y]=p,tray=box24.querySelector('.tray24'),row=box24.querySelector('.slots24'),ring=box24.querySelector('.ring24')
 if(!tray)return
 let tw=tray.offsetWidth,th=tray.offsetHeight,rw=row.offsetWidth,clampX=(v,w)=>Math.max(6,Math.min(W-w-6,v))
 let tl,tt
 if(narrow24()){tl=clampX(x-tw/2,tw);tt=y-78*z-th}
 else{tl=x-115*z-tw;tt=y-th/2;if(tl<6){tl=clampX(x-tw/2,tw);tt=y-90*z-th}}
 tt=Math.max(64,Math.min(H-th-8,tt))
 tray.style.left=tl+'px';tray.style.top=tt+'px'
 row.style.left=clampX(x-rw/2,rw)+'px';row.style.top=Math.min(H-row.offsetHeight-90,y+80*z)+'px'
 let r=88*z;ring.style.left=x-r+'px';ring.style.top=y-r+'px';ring.style.width=ring.style.height=2*r+'px'
}

// Lancer un lot
function start24(m){
 if(!hud24)return
 let i=shopIndex(hud24.k),a=s.works[i],r=recipes[i][m];if(!r)return
 if(levelNow()<r.lvl)return note('Débloquée au niveau '+r.lvl)
 if(a.jobs.length>=a.slots)return note(a.slots<maxSlots24?'File pleine · ajoute un emplacement ＋':'File pleine')
 let miss=r.needs.filter(([id,n])=>s.stock[id]<n)
 if(miss.length)return note('Il manque : '+miss.map(([id,n])=>(n-s.stock[id])+' '+names[id]).join(', '))
 active=hud24.k;let had=a.jobs.length;enqueue(m)
 if(a.jobs.length>had){hud24.tip=null;let o=built(active);if(o&&!quiet172())burst(...world(o));draw24()}
}

// Événements : bulles (toucher = info, glisser = fabriquer), pages, emplacements
box24.addEventListener('pointerdown',e=>{
 let d=e.target.closest('.dish24');if(!d)return
 e.preventDefault();drag24={m:+d.dataset.m,x0:e.clientX,y0:e.clientY,id:e.pointerId,ghost:null,html:d.innerHTML}
})
addEventListener('pointermove',e=>{
 if(!drag24||e.pointerId!==drag24.id)return
 if(!drag24.ghost){
  if(Math.hypot(e.clientX-drag24.x0,e.clientY-drag24.y0)<8)return
  let g=document.createElement('div');g.className='ghost24';g.innerHTML=drag24.html;document.body.appendChild(g);drag24.ghost=g
  let ring=box24.querySelector('.ring24');if(ring)ring.hidden=false
 }
 drag24.ghost.style.left=e.clientX+'px';drag24.ghost.style.top=e.clientY+'px'
 box24.querySelector('.ring24')?.classList.toggle('hot24',over24(e.clientX,e.clientY))
})
function over24(u,v){let p=hud24&&spot24(hud24.k);return !!p&&Math.hypot(u-p[0],(v-p[1])*1.25)<100*z}
function end24(e){
 if(!drag24||e.pointerId!==drag24.id)return
 let {m,ghost}=drag24;drag24=null;e.stopPropagation()
 let ring=box24.querySelector('.ring24');if(ring){ring.hidden=true;ring.classList.remove('hot24')}
 if(ghost){ghost.remove();if(e.type==='pointerup'&&hud24&&over24(e.clientX,e.clientY))start24(m);return}
 if(e.type==='pointerup'&&hud24){hud24.tip=hud24.tip===m?null:m;draw24()}
}
addEventListener('pointerup',end24,true);addEventListener('pointercancel',end24,true)
box24.addEventListener('click',e=>{
 if(!hud24)return
 let t=e.target.closest('button');if(!t)return
 if(t.classList.contains('x24'))return close24()
 if(t.classList.contains('more24')){active=hud24.k;close24();return panel('workshop')}
 if(t.classList.contains('pg24')){hud24.page+=+t.dataset.d;hud24.tip=null;return draw24()}
 if(t.classList.contains('make24'))return start24(+t.dataset.m)
 if(t.classList.contains('add24')){active=hud24.k;return moreSlots()}
 if(t.dataset.q!=null){
  active=hud24.k;let q=+t.dataset.q
  if(t.classList.contains('ready24'))collect24(hud24.k);else cancelLot(q)
  draw24()
 }
})
addEventListener('keydown',e=>{if(e.key==='Escape'&&hud24)close24()})

// Toucher ailleurs ferme les bulles ; ouvrir un panneau ou un outil aussi
const tap0_24=tap
tap=function(u,v){if(hud24){let k=hud24.k;close24();let p=spot24(k);if(p&&Math.hypot(u-p[0],v-p[1])<70*z)return}return tap0_24(u,v)}
const panel0_24=panel
panel=function(m){if(hud24)close24();return panel0_24(m)}
const change0_24=change
change=function(msg,xp=0){let r=change0_24(msg,xp);if(hud24)draw24();return r}

// Boucle : suivre la caméra, glisser doucement, rafraîchir les minuteurs
;(function loop24(){
 requestAnimationFrame(loop24)
 if(!hud24)return
 if(tool||viewing17||!built(hud24.k))return close24()
 if(glide24){
  let k=Math.min(1,(performance.now()-glide24.ms)/260),e=1-(1-k)**3
  X=glide24.x0+(glide24.tx-glide24.x0)*e;Y=glide24.y0+(glide24.ty-glide24.y0)*e
  if(k>=1)glide24=null
 }
 place24()
 let now=performance.now();if(now-tick24>500){tick24=now;slots24()}
})()
