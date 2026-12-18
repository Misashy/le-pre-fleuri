// V62 · Retours téléphone : en-tête sans chevauchement, bulles d'enclos et d'ateliers compactes,
// récolte des œufs et des produits d'un simple toucher, pont détouré relié à la route, moulin à eau retiré.
// Chargé après paysage61.js.

// ---------- 1. Récolter d'un toucher ----------
// Quand les œufs ou les produits d'un enclos sont prêts, toucher le bâtiment (ou sa bulle) ramasse tout
// directement, sans ouvrir de fenêtre. Grange pleine : le jeu ouvre la grange comme avant.
{const open0_62=penOpen25
 penOpen25=function(k){
  if(!viewing17&&!tool){
   if(k===1&&s.egg&&!left(s.egg)){if(pen25)penClose25();return feed()}
   if(k!==1){const a=s.herd[penIndex(k)];if(a&&a.end&&!left(a.end)){if(pen25)penClose25();active=k;return tend()}}
  }
  return open0_62(k)
 }}

// ---------- 2. En-tête : la quête se place toujours sous le profil ----------
const compact62=()=>matchMedia('(orientation:landscape) and (max-height:520px), (orientation:landscape) and (pointer:coarse) and (max-height:760px)').matches
function quest62(){
 const p=document.getElementById('profile'),q=document.getElementById('quest');if(!p||!q)return
 const a=p.getBoundingClientRect(),b=q.getBoundingClientRect();if(!a.height||!b.height)return
 const over=b.left<a.right&&b.right>a.left&&b.top<a.bottom+4
 if(compact62()||over)q.style.setProperty('top',Math.round(a.bottom+6)+'px','important')
 else q.style.removeProperty('top')
}
addEventListener('resize',()=>requestAnimationFrame(quest62));setInterval(quest62,700);setTimeout(quest62,300)

// ---------- 3. Styles compacts sur téléphone en paysage ----------
document.head.insertAdjacentHTML('beforeend',`<style id="paysage62">
@media (orientation:landscape) and (max-height:520px), (orientation:landscape) and (pointer:coarse) and (max-height:760px){
 /* profil sur deux lignes : nom + VIP, puis la barre d'XP */
 html body #profile{display:grid!important;grid-template-columns:auto auto;column-gap:6px;align-items:center;justify-items:start;
  font-size:10.5px!important;line-height:1.1!important;padding:1px 8px 2px 26px!important;margin-left:12px!important;border-width:5px 9px!important;border-image-width:5px 9px!important}
 html body #profile .name53{grid-column:1;grid-row:1;max-width:90px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
 html body #profile .vipline53{grid-column:2;grid-row:1;font-size:9.5px!important;margin:0!important;display:flex;align-items:center;gap:2px;white-space:nowrap}
 html body #profile .vipline53 img{width:12px!important;height:12px!important}
 html body #bar{grid-column:1 / span 2;grid-row:2;width:100%!important;min-width:84px;font-size:9px!important;margin:1px 0 0!important;line-height:1.2!important}
 html body #level{width:36px!important;height:36px!important;left:-20px!important;top:-4px!important;font-size:15px!important;-webkit-text-stroke-width:3.5px!important}
 html body #level .icon,html body #level img{width:36px!important;height:36px!important}
 html body #quest{max-width:118px!important;font-size:10px!important;padding:0 5px 1px!important;border-width:5px 8px!important;border-image-width:5px 8px!important}
 html body #quest small{font-size:9px!important}
 html body #quest>.icon,html body #quest>img{width:18px!important;height:18px!important}
 html body #cash,html body #gems53{height:30px!important;font-size:12.5px!important}
 html body #cash .icon,html body #gems53 .icon,html body #cash img,html body #gems53 img{width:19px!important;height:19px!important}
 html body header .round{width:32px!important;height:32px!important;font-size:17px!important}

 /* bulles d'enclos, du poulailler et des ateliers : environ deux fois plus petites */
 html body .tray24{padding:2px 6px 3px!important;border-radius:14px!important}
 html body.p53 .tray24{border-width:2px!important}
 html body .pen25{max-width:210px!important}
 html body .head24{gap:4px!important;margin-bottom:2px!important}
 html body .head24 b{font-size:13px!important}
 html body .head24 button,html body .pager24 button,html body .x24{width:22px!important;height:22px!important;font-size:11px!important;border-width:1.5px!important}
 html body .feed25{gap:6px!important;margin:0 0 2px!important}
 html body .feed25 b{font-size:12px!important}
 html body .feed25 em{font-size:12.5px!important}
 html body .feed25 small{font-size:10px!important}
 html body .feed25>.icon,html body .feed25>img,html body .feed25>svg{width:28px!important;height:28px!important}
 html body .feed25>span{font-size:22px!important}
 html body .feed25 .gem53{font-size:10.5px!important;padding:1px 7px!important;margin-top:2px!important;border-width:1.5px!important}
 html body .make24{font-size:12px!important;padding:2px 12px!important;border-radius:9px!important}
 html body .pen25 .make24{margin:2px auto 1px!important}
 html body .go25{font-size:11px!important;padding:2px 9px!important;margin-top:3px!important;border-radius:9px!important}
 html body .hint24{font-size:10px!important;margin-top:1px!important}
 html body .dish24{width:40px!important;height:40px!important;border-width:2px!important}
 html body .dish24 .icon,html body .dish24 img,html body .dish24 svg{width:27px!important;height:27px!important}
 html body .dish24>span{font-size:20px!important}
 html body .dish24 i{font-size:9px!important;bottom:-5px!important;padding:0 4px!important}
 html body .grid24{grid-template-columns:repeat(4,40px)!important;gap:5px!important}
 html body .tip24{padding:4px 6px!important;margin-bottom:4px!important;max-width:200px!important}
 html body .tip24 b{font-size:12.5px!important}
 html body .needs24 .icon,html body .needs24 img,html body .needs24 svg{width:20px!important;height:20px!important}
 html body .needs24 em{font-size:12px!important}
 html body .pager24{margin-top:3px!important;gap:8px!important;font-size:11px}
 html body .slots24{padding:3px!important;gap:4px!important;border-width:2px!important;border-radius:11px!important}
 html body .slot24{width:38px!important;height:42px!important}
 html body .slot24 .icon,html body .slot24 img,html body .slot24 svg{width:22px!important;height:22px!important}
 html body .slot24>span{font-size:17px!important}
 html body .slot24 small{font-size:8.5px!important}
 html body .run24 .gem53{font-size:10px!important;padding:0 5px!important;bottom:-15px!important}
 html body .obst25{padding:4px 8px!important;max-width:180px!important;gap:3px!important}
 html body .obst25 b{font-size:12.5px!important}
 html body .obst25 small{font-size:10px!important}
 html body .ring24{border-width:3px!important}
}
</style>`)

// ---------- 4. Moulin à eau retiré ----------
watermill30=function(){}

// ---------- 5. Pont détouré et route continue ----------
// pont62.webp : le pont peint de la V58 sans ses talus de terre (ils flottaient au-dessus de l'herbe).
// La route du village arrive au pied gauche du pont, et une nouvelle route relie le pied droit à la ferme.
const pont62Img=img53('pont62.webp')
pont62Img.addEventListener('load',()=>{chunks.clear();previous='';sceneKeyReset()})
const road62={
 left:[[-1606,-9],[-1570,4],[-1540,16],[-1512,26]],            // fin du chemin du village → pied gauche du pont
 right:[[-1262,-50],[-1080,-58],[-940,-30],[-800,30],[-660,96],[-540,128],[-445,112],[-410,99]] // pied droit → sortie de la ferme
}
// tracé exprimé autour du repère de l'étang, pour que la texture de terre continue celle du chemin du village
function roadPath62(pts){
 const [ox,oy]=lake9,q=pts.map(([x,y])=>[x-ox,y-oy])
 c.beginPath();c.moveTo(...q[0])
 for(let i=1;i<q.length-1;i++){const m=[(q[i][0]+q[i+1][0])/2,(q[i][1]+q[i+1][1])/2];c.quadraticCurveTo(...q[i],...m)}
 c.lineTo(...q[q.length-1])
}
function paintRoad62(pts,halo=true){
 c.save();c.translate(...lake9);c.lineCap='round';c.lineJoin='round'
 if(halo){roadPath62(pts);c.globalAlpha=.35;c.lineWidth=66;c.strokeStyle='#5f8a2e';c.stroke();c.globalAlpha=1}
 roadPath62(pts);c.lineWidth=56;c.strokeStyle='#b98a4f';c.stroke()
 roadPath62(pts);c.lineWidth=50;c.strokeStyle=(typeof pattern55==='function'&&pattern55('terre',.32))||'#e4b66b';c.stroke()
 c.restore()
}
// points serrés le long de la route, pour écarter les arbres du décor
const roadDots62=(()=>{const out=[];for(const pts of [road62.left,road62.right])for(let i=0;i<pts.length-1;i++){const [a,b]=pts[i],[e,f]=pts[i+1],n=Math.ceil(Math.hypot(e-a,f-b)/20);for(let k=0;k<=n;k++)out.push([a+(e-a)*k/n,b+(f-b)*k/n])}return out})()
const nearRoad62=(x,y,r=62)=>x>-1660&&x<-360&&y>-120&&y<200&&roadDots62.some(([u,v])=>{const du=x-u,dv=(y-v)*1.6;return du*du+dv*dv<r*r})
{const g0_62=ground;ground=function(x0,y0,step){
 const r=g0_62(x0,y0,step)
 if(on53()&&x0<-360&&x0+step>-1660&&y0<220&&y0+step>-140){paintRoad62(road62.right);paintRoad62(road62.left)}
 return r
}}
{const t0_62=thing;thing=function(o,x,y,decor=false){if(decor&&on53()&&nearRoad62(x,y))return;return t0_62(o,x,y,decor)}}
const bridge62=()=>{if(X-W/2/z<-1170&&Math.abs(Y)<H/2/z+260){const im=pont62Img,w=430,h=w*im.naturalHeight/im.naturalWidth;c.drawImage(im,-1612,-150,w,h)}}
// le chemin du village est peint après le pont, par-dessus le décor : on repasse le raccord au-dessus
// de son bord d'herbe, puis le pont par-dessus le raccord
{const g0_62=glade9;glade9=function(){g0_62();if(on53()&&ready53(pont62Img)&&X-W/2/z-pad/z<-1500){paintRoad62(road62.left,false);bridge62()}}}
{const land0_62=landscape;landscape=function(){
 if(!on53()||!ready53(pont62Img))return land0_62()
 bridge62()
 if(Y-H/2/z<-750)for(let i=-7;i<=7;i++){let x=i*245,y=-910+Math.cos(i*3)*58;shade(x,y,210,48);sprite(26,x,y,340+rand(i,8)*125)}
}}
