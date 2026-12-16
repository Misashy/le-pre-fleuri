// V39 : ramasser les produits des ateliers en glissant.
// Appuyer sur un atelier dont un lot est prêt, puis glisser : chaque atelier survolé livre ses lots prêts
// à la grange. Un simple appui ouvre toujours l'atelier. La carte ne défile pas pendant le geste.
let sweep39=null
function ready39(k){let j=s.works[shopIndex(k)]?.jobs[0];return !!j&&!left(j.end)}
function shopAt39(u,v){
 let [x,y]=xy(u,v)
 return targets.slice().reverse().find(a=>a.obj&&items.includes(a.obj)&&isShop(a.obj[2])&&Math.abs(a.x-x)<a.w/2&&y<a.y&&y>a.y-a.h)?.obj
}
function grab39(u,v){
 let o=shopAt39(u,v);if(!o||sweep39.seen.has(o))return
 let k=o[2];if(!ready39(k))return
 sweep39.seen.add(o)
 let keep=active;active=k
 let n=collect24(k);active=keep
 if(n){sweep39.n+=n;sweep39.shops++;let [x,y]=world(o);burst(x,y-60);tone13(600+sweep39.n*50,900,0,.12,.035,'triangle')}
 else sweep39.full=true
}
const down0_39=cv.onpointerdown
cv.onpointerdown=e=>{
 down0_39(e)
 sweep39=null
 if(tool||viewing17||pts.size!==1||brush||swipe11||herd19||painting||dragItem||draft13)return
 let o=shopAt39(e.clientX,e.clientY)
 if(o&&ready39(o[2]))sweep39={seen:new Set(),n:0,shops:0,on:false,last:[e.clientX,e.clientY],start:[e.clientX,e.clientY]}
}
const move0_39=cv.onpointermove
cv.onpointermove=e=>{
 let w=sweep39
 if(!w||!pts.has(e.pointerId)||pts.size!==1)return move0_39(e)
 let x=e.clientX,y=e.clientY
 if(!w.on){
  if(Math.hypot(x-w.start[0],y-w.start[1])<(e.pointerType==='touch'?9:6))return move0_39(e)
  w.on=true;drag=true;clearTimeout(hold13);cv.style.cursor='grabbing'
  grab39(...w.start)
 }
 pts.set(e.pointerId,[x,y])
 let n=Math.max(1,Math.ceil(Math.hypot(x-w.last[0],y-w.last[1])/10))
 for(let i=1;i<=n;i++)grab39(w.last[0]+(x-w.last[0])*i/n,w.last[1]+(y-w.last[1])*i/n)
 w.last=[x,y]
}
const up0_39=cv.onpointerup
cv.onpointerup=e=>{
 let w=sweep39;sweep39=null
 up0_39(e)
 if(w?.on){
  cv.motion=null;cv.style.cursor=''
  if(w.n)change('🧺 '+w.n+' lot'+(w.n>1?'s':'')+' ramassé'+(w.n>1?'s':'')+' · '+w.shops+' atelier'+(w.shops>1?'s':''))
  else if(w.full)note('Grange pleine · vends ou agrandis la grange')
 }
}
const cancel0_39=cv.onpointercancel
cv.onpointercancel=e=>{sweep39=null;cancel0_39(e)}
