const isPen=k=>k>=10&&k<=12||k===18||k===19
// V63 · capacité des enclos selon leur niveau (1 à 3) : vaches, cochons, moutons 5/10/15 ; chèvres 4/8/12 ; chevaux 3/6/9
const capBase63=[5,5,5,4,3]
function penCap63(a){const i=s.herd.indexOf(a);return i<0?15:capBase63[i]*Math.max(1,Math.min(3,a.lv63||1))}
// Ateliers 2 × 2 : kinds 13 à 17 (ateliers 0 à 4), puis 32 à 36 (machines V18, ateliers 5 à 9)
const isShop=k=>k>=13&&k<=17||k>=32&&k<=36||k>=53&&k<=59||k>=81&&k<=115,shopIndex=k=>k<=17?k-13:k<=36?k-27:k<=59?k-43:k-64,shopKind=i=>i<5?13+i:i<10?27+i:i<17?43+i:64+i
const cv=$('scene');let c=cv.getContext('2d');const imgs=Array.from({length:29},(_,i)=>{let a=new Image;a.src=i>=21?'d'+(i-21)+'.webp':i>=13?'v'+(i-13)+'.webp':([0,1,2,12].includes(i)?'place':'')+i+'.webp'+([0,1,2,12].includes(i)?'?v=52':'');return a})
const fees={field:25,tree:15,pine:10},actions=['stock','coop','market','mill']
s.farm??={bounds:[-5,5,-5,5],items:[[-3,-2,0],[0,-4,1],[-4,2,2],[4,-1,3],[-5,0,4],[-5,4,4],[4,-4,4],[5,4,5],[-5,-4,5],...s.plots.map((_,i)=>[i%4-1,Math.floor(i/4),8,i])]}
let {bounds:b,items}=s.farm,W,H,z,X,Y,t,tool='',picked,side,hover,targets=[],fx=[],drag=false
const clamp=(v,l,h)=>Math.max(l,Math.min(v,h)),rand=(x,y)=>{let k=Math.sin(x*42.15+y*83.887)*45944;return k-Math.floor(k)}
const iso=(x,y)=>[(x-y)*54,(x+y)*28],inside=(x,y)=>x>=b[0]&&x<=b[1]&&y>=b[2]&&y<=b[3]
function centerFarm(){X=0;Y=-59;z=(W<600&&H>W)?clamp(W/466,.68,1.14):clamp(Math.min(W/1160,H/855),.45,1.55)}
function resize(){W=innerWidth;H=innerHeight;let d=s.light ? .75 : Math.min(devicePixelRatio,s.quality13===2?3:(W<=760||H<=540)?2:1.5);cv.width=W*d;cv.height=H*d;if(!z)centerFarm();sceneKeyReset()}
function sceneKeyReset(){cv.dataset.generation=Number(cv.dataset.generation||0)+1}
resize();addEventListener('resize',resize)
function farmZoom(f,x=W/2,y=H/2){hide11();glide11=null;let old=z;z=clamp(z*f,.34,2.4);note('Zoom · '+Math.round(z*100)+' %');X+=(x-W/2)*(1/old-1/z);Y+=(y-H/2)*(1/old-1/z)}
function xy(x,y){return [(x-W/2)/z+X,(y-H/2)/z+Y]}
function tile(x,y){return [Math.round(x/108+y/56),Math.round(y/56-x/108)]}
function landLimit(i){return i===1&&levelNow()>=4?14:11}
function area(){return 3*(side<2?b[3]-b[2]+1:b[1]-b[0]+1)}
function fee(){return 60+20*((b[1]-b[0]+b[3]-b[2]-20)/3)}
function buyLand(){if(s.money<fee()||Math.abs(b[side])>=landLimit(side))return;let n=area();revision++;s.money-=fee();b[side]+=side%2?3:-3;rockStrip(side);closePanel();edit('');change('+'+n+' cases disponibles !',8)}
function edit(k){if(k!=="machine14")run14=null;draft13=null;document.body.classList.toggle('working12',!!k);
closePanel();if(!k.startsWith('bag'))holding=null;dragItem=false;painting=false;tool=k;picked=null;hover=null;$('toast').hidden=true
document.querySelector('footer').hidden=!!k;document.querySelector('footer').style.display=k?'none':'flex'
$('editing').hidden=!k
if(k==='machine14')return
if(!k){z=Math.max(z,.4);return}
if(k==='land'){X=(b[0]+b[1]-b[2]-b[3])*27;Y=(b[0]+b[1]+b[2]+b[3])*14;z=Math.min(W/((b[1]-b[0]+b[3]-b[2]+8)*31),H/((b[1]-b[0]+b[3]-b[2]+8)*21),1.2)}
if(buildHint(k)){instructions(buildHint(k));return}
if(k.startsWith('site')){let pen=isPen(kind());instructions('Place '+(pen?'un enclos de 3 × 3':'un atelier de 2 × 2')+' · '+fees[k]+' pièces');return}
instructions({move:'Choisis un élément à déplacer',field:'Place ton champ · 25 pièces',tree:'Place ton pommier · 15 pièces',pine:'Place ton sapin · 10 pièces',remove:'Choisis un arbre ou un champ vide',land:b.every((n,i)=>Math.abs(n)>=landLimit(i))?'Taille maximale atteinte':'Choisis un terrain à acheter'}[k])
}
function instructions(msg){$('editing').innerHTML=msg+(tool==='fence'?'<button class="action" onclick="direction=1-direction;instructions(buildHint(tool))">'+(direction?'↙':'↘')+'</button>':'')+' <button class="action" onclick="edit(\'\')">Terminer</button>'}
function size(o){return isShop(o[2])?.5:isPen(o[2])||o[2]<4?1:0}
function valid(x,y,o,skip=false){
let a=size(o),off=placeOffset(o);x+=off;y+=off
if(Math.abs(x+2)<=a&&y+a>=1)return false
if(!skip&&s.tiles)for(let i=x-a;i<=x+a;i++)for(let j=y-a;j<=y+a;j++)if(s.tiles[i+','+j]>=2)return false
return inside(x-a,y-a)&&inside(x+a,y+a)&&!items.some(j=>j!==o&&Math.max(Math.abs(j[0]+placeOffset(j)-x),Math.abs(j[1]+placeOffset(j)-y))<=size(j)+a)
}
function tap(u,v){if(run14)return route14(fieldAt(u,v))
let [x,y]=xy(u,v),[i,j]=tile(x,y),hit=targets.slice().reverse().find(a=>Math.abs(a.x-x)<a.w/2&&y<a.y&&y>a.y-a.h)
if(!tool&&Math.abs(x+1970)<380&&Math.abs(y-1290)<245)return panel('port')
if(!tool){let h=hit15(x,y);if(h)return h.board?panel('orders10'):meet15(h.i,h.local)}
if(!tool&&westTap9(x,y))return
if(hit?.truck&&!tool)return panel("orders")
let obj=items.find(a=>a[2]===8&&a[0]===i&&a[1]===j)||hit?.obj||items.find(o=>Math.max(Math.abs(i-o[0]-placeOffset(o)),Math.abs(j-o[1]-placeOffset(o)))<=size(o))
if(tool==='land'){const sh=targets.slice().reverse().find(a=>a.side!=null&&Math.abs(a.x-x)<Math.max(a.w,120)/2+14/z&&y<a.y+16/z&&y>a.y-a.h-10/z);if(sh){side=sh.side;panel('buy')}else note('Touche un panneau de prix');return}   // V68t : seuls les panneaux comptent (un promeneur ou un animal dessiné par-dessus volait le toucher), zone plus large
if(draft13){draft13.pos=[i,j];return}
if(['turn','store','clear'].includes(tool)||holding)return manage(obj,i,j)
if(tool==='remove'){
if(!obj||obj[2]<4||obj[2]>=9)return note('Choisis un arbre ou un champ vide')
if(obj[2]===5||obj[2]===6)return note('Utilise Défricher et un outil pour retirer cet obstacle')
if(obj[2]===8&&s.plots[obj[3]])return note('Récolte ce champ avant de le retirer')
if(obj[2]===8&&items.filter(o=>o[2]===8).length===1)return note('Garde au moins un champ')
record13();revision++;items.splice(items.indexOf(obj),1);s.money+=5;change('Élément retiré · +5 pièces');return}
if(tool==='move'&&!picked){if(!obj)return note('Touche un bâtiment, un champ ou un arbre');select13(obj);return}
if(tool){
let o=picked||[i,j,kind()]
if(Math.abs(i+placeOffset(o)+2)<=size(o)&&j+placeOffset(o)+size(o)>=1)return note("Laisse la voie libre pour le camion")
if(!valid(i,j,o))return note(size(o)===.5?'Il faut 2 × 2 cases libres':size(o)?'Il faut 3 × 3 cases libres':'Choisis une case libre dans la ferme')
{if(s.money<fees[tool])return note('Pas assez de pièces')
record13();s.money-=fees[tool];if(tool==='field'){o.push(s.plots.length);s.plots.push(null)}
if(o[2]===30)o[5]=Date.now()+45000;items.push(o);if(o[2]>=10&&o[2]<=19||isShop(o[2])){if(isPen(o[2]))s.herd[penIndex(o[2])].count=1;edit('')}
change(typeof charmOf28!=='undefined'&&charmOf28(o[2])?'Décor posé · ✨ Charme '+charm28()+' · villageois +'+charmPct28()+' %':'Installation terminée');if(tool.startsWith('prop'))instructions('Encore '+Math.floor(s.money/fees[tool])+' possible(s) · '+fees[tool]+' pièces');if(s.money<fees[tool])edit('')}
revision++;hover=null;burst(...iso(i,j));return}
if(obj){
if(typeof obst25!=='undefined'&&obst25[obj[2]])return tapObstacle25(obj)
if(orchard11.includes(obj[2]))return fruit11(obj)
if(obj[2]===30||obj[2]===31)return gather11(obj)
if(obj[2]===6)return note('Aménager · Défricher pour casser ce rocher')
if(isShop(obj[2]))return openSite(obj[2])
if(obj[2]>=21)return typeof tapDeco28!=='undefined'&&charmOf28(obj[2])?tapDeco28(obj):panel('build')
if(obj[2]>=10)openSite(obj[2])
else if(obj[2]===9)panel('silo')
else if(obj[2]===8)return
else if(obj[2]<4)panel(actions[obj[2]])
else note('Utilise Aménager pour déplacer cet arbre')
}else if(!inside(i,j))edit('land')
}
const pts=new Map()
let start,dist
function middle14(){let [a,b]=[...pts.values()];return [(a[0]+b[0])/2,(a[1]+b[1])/2]}
function span(){let [a,b]=[...pts.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])}
let brush=null,fly=[],scythe=null
function fieldAt(x,y){let [i,j]=tile(...xy(x,y));return items.find(o=>o[2]===8&&o[0]===i&&o[1]===j)}
function paint(x,y){
let o=fieldAt(x,y),a=brush
if(!a||!o||a.seen.has(o))return
let id=o[3],p=s.plots[id]
if(!!p!==a.harvest)return
a.seen.add(o)
if(p){
if(left(p.end)){a.warning='Encore '+left(p.end)+' s';return}
if(used(0)+2>s.caps[0]){a.warning='Silo plein · vends un lot dans Stocks';return}
s.plots[id]=null;s.stock[p.t]+=2;s.records[0]++;progress('harvest');if(p.t===0)progress('wheat',2)
let [u,v]=iso(...o);xp172(u,v,2);drop18(.05,u,v);soilFX.push({x:u,y:v,t,k:p.t,dir:scythe&&scythe[0]<start[0]?-1:1});fly.push({u,v,t,k:p.t})
}else{
if(s.stock[seed])s.stock[seed]--
else if(s.money>=cost[seed])s.money-=cost[seed]
else {a.warning='Pas assez de pièces · le blé est gratuit';return}
let [u,v]=iso(...o);soilFX.push({x:u,y:v,t});s.plots[id]={t:seed,end:Date.now()+secs[seed]*1000};progress('sow')
}
if(p&&a.count%2===0)tone13(330+a.count*15,890,0,.14,.035,"triangle");worker13={at:t,pos:iso(...o)};a.count++;cropRevision++
}
function finish(){
let a=brush;brush=null;scythe=null
if(!a)return
if(a.count)change(a.warning?.startsWith('Silo')?a.warning:a.harvest?'+'+a.count*2+' produits · Silo '+used(0)+' / '+s.caps[0]:a.count+' semis · '+names[seed],a.harvest?2*a.count:0)
else if(a.warning)note(a.warning)
}
cv.onpointerdown=e=>{

zoom13=null;clearTimeout(hold13);glide11=null;cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);start=[e.clientX,e.clientY];drag=pts.size>1
if(drag){if(run14)run14.free=true;pinching14=true;mid14=middle14();cv.motion=null;swipe11=null;finish();painting=dragItem=false;dist=span();return}
if(viewing17)return
if(draft13){
 let [i,j]=tile(...xy(...start)),[x,y]=draft13.pos
 if(Math.max(Math.abs(i-x),Math.abs(j-y))<=size(picked)+placeOffset(picked)){dragItem=true;grab=[i-x,j-y];return}
}
if(['path','fence','rubber'].includes(tool)){painting=true;stroke='';roadSaved13=false;roadBrush(...start);return}
if(tool==='move'&&!picked){tap(...start);if(picked){dragItem=true;let [i,j]=tile(...xy(...start));grab=[i-picked[0],j-picked[1]];hover=[picked[0],picked[1]];return}}
if(!tool&&hit15(...xy(...start)))return
let o=!tool&&fieldAt(...start)
if(!tool&&!o&&startHerd19(...start))return
if(!o)holdStart13()
if(!tool&&!o&&groveAt11(...start)){swipe11=new Set();return}
if(o){let p=s.plots[o[3]];if(p&&left(p.end)>0&&!s.plots.some(q=>q&&!left(q.end))){if(typeof fan11==='function')fan11(o);return}brush={harvest:!!p,count:0,seen:new Set()};scythe=start}
}
cv.onpointerleave=()=>{hover=null}
cv.onpointermove=e=>{
let x=e.clientX,y=e.clientY;hover=tile(...xy(x,y));let a=pts.get(e.pointerId)
if(!a){cv.style.cursor=!tool&&fieldAt(x,y)?'pointer':'grab';return}
pts.set(e.pointerId,[x,y]);if(pts.size>=2){
 let d=span(),m=middle14()
 X+=(mid14[0]-m[0])/z;Y+=(mid14[1]-m[1])/z
 if(dist>0&&d>0)farmZoom(d/dist,...m)
 mid14=m;dist=d;return
}
if(pinching14)return
if(Math.hypot(x-start[0],y-start[1])>(e.pointerType==='touch'?9:5))drag=true
if(!drag)return
clearTimeout(hold13)
if(herd19){herd19.pos=[x,y];let n=Math.max(1,Math.ceil(Math.hypot(x-a[0],y-a[1])/(12*z)));for(let i=0;i<=n;i++)shear19(a[0]+(x-a[0])*i/n,a[1]+(y-a[1])*i/n);return}
if(swipe11){let n=Math.max(1,Math.ceil(Math.hypot(x-a[0],y-a[1])/(12*z)));for(let i=0;i<=n;i++)sweep11(a[0]+(x-a[0])*i/n,a[1]+(y-a[1])*i/n);return}
if(dragItem){hover=[hover[0]-grab[0],hover[1]-grab[1]];if(draft13)draft13.pos=hover;return}
if(painting){let n=Math.ceil(Math.hypot(x-a[0],y-a[1])/(10*z));for(let i=1;i<=n;i++)roadBrush(a[0]+(x-a[0])*i/n,a[1]+(y-a[1])*i/n);return}
if(tool)hover=null
if(brush){
scythe=[x,y];let n=Math.ceil(Math.hypot(x-a[0],y-a[1])/(10*z))
for(let i=0;i<=n;i++)paint(a[0]+(x-a[0])*i/(n||1),a[1]+(y-a[1])*i/(n||1))
 }else {if(run14?.path)run14.free=true;X-=(x-a[0])/z;Y-=(y-a[1])/z;cv.motion={ms:performance.now(),dx:(a[0]-x)/z,dy:(a[1]-y)/z}}
}
cv.onpointerup=e=>{
clearTimeout(hold13);pts.delete(e.pointerId)
if(pinching14){pinching14=pts.size>0;return}
if(herd19){if(!drag)shear19(...start);endHerd19();return}
if(swipe11){if(!drag)sweep11(...start);swipe11=null;return}
if(!pts.size&&drag&&!brush&&!painting&&!dragItem&&!tool&&!s.light&&cv.motion&&performance.now()-cv.motion.ms<64)glide11={x:X,y:Y,ms:performance.now(),dx:clamp(cv.motion.dx*4,-105,105),dy:clamp(cv.motion.dy*4,-105,105)}
cv.motion=null
if(painting){painting=false;save();return}
if(dragItem){dragItem=false;if(drag&&hover){let [x,y]=iso(...hover);tap((x-X)*z+W/2,(y-Y)*z+H/2)}return}
if(brush){if(!drag&&!brush.harvest){let o=fieldAt(...start);finish();if(o)fan11(o);return}if(!drag)paint(...start);finish()}
else if(!drag&&!viewing17)tap(e.clientX,e.clientY)
if(e.pointerType==='touch')hover=null
}
cv.onpointercancel=e=>{swipe11=null;endHerd19();clearTimeout(hold13);pts.delete(e.pointerId);pinching14=pts.size>0;drag=true;painting=dragItem=false;save();finish()}
addEventListener('pagehide',finish)
function harvestFX(){
herdFX19()
soilMotion();fly=fly.filter(a=>{let f=(t-a.t-.17)/.73;if(f<0)return true;if(f>=1)return false
let silo=items.find(v=>v[2]===9),[x,y]=silo?iso(...silo):[-100,-200]
let p=f*f*(3-2*f)
for(let i=0;i<2;i++){let u=a.u+(x-a.u)*p+(i?15:-15)*(1-p),v=a.v+(y-55-a.v)*p-(100+i*26)*Math.sin(f*Math.PI);sprite(cropSprite(a.k),u,v,34-19*p,false,(i?1:-1)*.4*(1-f))}
return true})
if(!scythe||!brush)return
c.save();c.translate(...xy(...scythe));c.scale(1/z,1/z)
if(brush.harvest){
c.rotate(Math.sin(t*16)*.68);c.beginPath();c.arc(0,0,56,-2.36,-.96);c.strokeStyle="#fffbd97a";c.lineWidth=5;c.stroke();line(4,4,29,-29,10,'#683215');line(4,3,28,-30,6,'#edac4a')
c.beginPath();c.moveTo(23,-28);c.bezierCurveTo(57,-65,-18,-87,-31,-30);c.bezierCurveTo(-5,-66,32,-53,18,-34);c.closePath();c.fillStyle='#e2f4ff';c.fill();c.strokeStyle='#4b6376';c.lineWidth=3;c.stroke()
}else sprite(cropSprite(seed),0,-12,38)
c.restore()}
cv.onwheel=e=>{e.preventDefault();zoom13={goal:clamp((zoom13?.goal||z)*Math.exp(-e.deltaY*.0015),.34,2.4),x:e.clientX,y:e.clientY}}
window.onkeydown=e=>{if(mode)return;if(e.key==='Escape')edit('');if(e.key==='Home')centerFarm()
if(e.key==='ArrowLeft')X-=65/z;if(e.key==='ArrowRight')X+=65/z;if(e.key==='ArrowUp')Y-=65/z;if(e.key==='ArrowDown')Y+=65/z}
function burst(x,y){for(let i=0;i<16;i++)fx.push([x,y,t,Math.random()*110-55,Math.random()*70+45])}
function oval(x,y,w,h,color){c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fill()}
function line(x,y,a,d,w,color){c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(a,d);c.stroke()}
function diamond(x,y,r,color,border){c.beginPath();c.moveTo(x-54*r,y);c.lineTo(x,y-28*r);c.lineTo(x+54*r,y);c.lineTo(x,y+28*r);c.closePath();c.fillStyle=color;c.fill();if(border){c.strokeStyle=border;c.lineWidth=1.6;c.stroke()}}
function sprite(k,x,y,w,flip=false,lean=0){
let a=imgs[k];if(!a.naturalWidth)return 0
let h=w*a.naturalHeight/a.naturalWidth
c.save();c.translate(x,y);c.rotate(lean);if(flip)c.scale(-1,1);c.drawImage(a,-w/2,-h,w,h);c.restore();return h}
function label(x,y,msg,color='#fff5cb',min=0){if(viewing17)return 0
c.save();c.font='900 16px Trebuchet MS, sans-serif';let sc=clamp(1/z,.75,2.9)
c.translate(x,y);c.scale(sc,sc);let w=Math.max(min,c.measureText(msg).width+26)
c.beginPath();c.roundRect(-w/2,-16,w,32,14);c.fillStyle=color;c.fill();c.lineWidth=2.5;c.strokeStyle='#733b18';c.stroke();c.fillStyle='#65330f';c.textAlign='center';c.fillText(msg,0,5);c.restore()
return w*sc}
let grass=document.createElement('canvas');grass.width=grass.height=640
let g=grass.getContext('2d');g.fillStyle='#99cd50';g.fillRect(0,0,640,640)
for(let i=0;i<8700;i++){
let x=rand(i,3)*640,y=rand(i,7)*640,r=rand(i,1)*(i<600?45:3)
g.fillStyle=i%2?'#eaff6222':'#42862e18';g.beginPath();g.ellipse(x,y,r,r*.44,0,0,7);g.fill()
if(i%18===0)for(let k=-1;k<=1;k++){g.fillStyle='#588f3088';g.beginPath();g.moveTo(x,y);g.lineTo(x+k*5,y-7+Math.abs(k)*2);g.lineTo(x+3,y);g.fill()}
}
let pattern=c.createPattern(grass,'repeat')
function ground(x0,y0,step){
c.fillStyle=pattern;c.fillRect(x0,y0,step,step)
pathNetwork()
for(let i=0;i<step/3;i++){
 let u=x0+step*rand(x0+i,y0+5),v=y0+step*rand(y0+i,x0+7)
 if(Math.abs(u+v*1.93+216)<60||Math.abs(v+56)<24)continue
 for(let j=-1;j<2;j++)line(u+j*2,v,u+j*4,v-3-rand(i,j)*5,1.35,j?'#467c204f':'#fafc8a9c')
}
for(let i=b[0];i<=b[1];i++)for(let j=b[2];j<=b[3];j++){
let [x,y]=iso(i,j)
if(rand(i,j)>.7&&j!==-1&&i!==-2)flowers(x,y,i+j)
}
}
function grid(){
if(!tool||tool==='land'||run14)return
for(let i=b[0];i<=b[1];i++)for(let j=b[2];j<=b[3];j++){
let [x,y]=iso(i,j)
if(tool&&tool!=='land'){
let obj=picked||[0,0,kind()||8],ok=valid(i,j,obj)
diamond(x,y,1,ok?'#9bff7d42':'#a5122444',ok?'#e7ffc799':'#ffb8a499')
}
}}
function flowers(x,y,q){
for(let i=0;i<6;i++){let a=x+rand(i,q)*42-21,d=y+rand(q,i)*19-9;line(a,d,a-2,d-6,2,'#56952e');oval(a-2,d-7,3,2.6,i%2?'#fffbd9':'#ffcc2d')}}
function shade(x,y,w,h,opacity=.45){
c.save();c.translate(x,y);c.scale(w,h)
let gr=c.createRadialGradient(0,0,.12,0,0,1)
gr.addColorStop(0,'rgba(49,39,12,'+opacity+')');gr.addColorStop(1,'rgba(49,39,12,0)')
c.fillStyle=gr;c.fillRect(-1,-1,2,2);c.restore()}
function pathNetwork(){
let roads=[[iso(b[0]-.8,-1),iso(b[1]+.8,-1)], [iso(-2,b[2]-.8),iso(-2,b[3]+.8)]]
for(let [width,col] of [[61,'#65892650'],[54,'#bf924b'],[51,'#ebbb68'],[43,'#f1ca83']])
for(let [a,d] of roads)line(...a,...d,width,col)
for(let [a,d] of roads){
let n=Math.floor(Math.hypot(d[0]-a[0],d[1]-a[1])/2)
for(let i=0;i<n;i++){
let f=i/n,m=rand(i,44)*2-1,sign=Math.sign(d[0]-a[0])
let x=a[0]+(d[0]-a[0])*f+m*12,y=a[1]+(d[1]-a[1])*f-m*23*sign
oval(x,y,1+rand(i,11)*3,1+rand(i,16)*1.5,i%2?'#b670354a':'#ffe6b4aa')
if(Math.abs(m)>.94&&i%3===0)oval(x,y,5,2,'#acbd4677')
}}}
function rail(x,y,dx,dy){
line(x+4,y+3,x+dx+4,y+dy+3,6,'#4c431c44')
for(let h of [7,17]){
line(x,y-h+1,x+dx,y+dy-h+1,6,'#8e4d24')
line(x,y-h,x+dx,y+dy-h,5,'#df9f52')
line(x,y-h-2,x+dx,y+dy-h-2,2,'#ffecb3')
}}
function post(x,y){
shade(x+2,y,14,6,.6)
line(x,y,x,y-22,10,'#78421f');line(x-1,y-2,x-1,y-22,7,'#cc823e')
line(x-3,y-3,x-3,y-21,2,'#ffe19b');oval(x,y-23,5.5,3.3,'#ffdf95')
oval(x,y-17,1.3,1.3,'#804425')
for(let j of [-1,1])line(x+j*5,y+1,x+j*9,y-4,2,'#699731')
}
function borders(add){
let posts=new Map()
function section(i,j,axis){
if(items.some(o=>{if(!(o[2]===1||isPen(o[2])||isShop(o[2])))return false;let a=size(o),f=placeOffset(o),cx=o[0]+f,cy=o[1]+f;return axis?Math.abs(i-cx)===a+.5&&Math.abs(j+.5-cy)<=a:Math.abs(j-cy)===a+.5&&Math.abs(i+.5-cx)<=a}))return
let [x,y]=iso(i,j),dx=axis?-54:54
posts.set(x+','+y,[x,y]);posts.set((x+dx)+','+(y+28),[x+dx,y+28])
add(y+14,()=>rail(x,y,dx,28))
}
for(let i=b[0];i<=b[1];i++)for(let j of [b[2]-.5,b[3]+.5])if(i!==-2)section(i-.5,j,false)
for(let j=b[2];j<=b[3];j++)for(let i of [b[0]-.5,b[1]+.5])if(j!==-1)section(i,j-.5,true)
for(let [x,y] of posts.values())add(y+1,()=>post(x,y))
}
const henHouse=items.find(a=>a[2]===1),mill=items.find(a=>a[2]===3)
// Cache nearby foreground silhouettes once per layout, in local world coordinates.
function cutout(x,y,w,h,depth,q){
let canvas=document.createElement('canvas'),front=c,hits=targets,origin=hub
canvas.width=w*2;canvas.height=h*2;c=canvas.getContext('2d')
c.scale(2,2);c.translate(-x,-y);targets=[]
for(let [level,paint,u] of q)if((u==null||u>x-155&&u<x+w+155)&&level>depth&&level<y+h+270)paint()
c=front;targets=hits;hub=origin
return ()=>{c.save();c.globalCompositeOperation='destination-out';c.drawImage(canvas,x,y,w,h);c.restore()}
}
let masks=[],maskKey=''
function field(o,x,y){
let p=s.plots[o[3]],r=p?left(p.end):0
diamond(x,y+4,.99,'#723513');diamond(x,y,.99,'#ac5725','#eaac58')
for(let i=-1;i<=1;i++){let a=iso(i*.27,-.32),d=iso(i*.27,.32)
line(x+a[0],y+a[1],x+d[0],y+d[1],10,'#773c1e');line(x+a[0],y+a[1]-3,x+d[0],y+d[1]-3,6,'#ce7939')}
if(!p)return   // V56 : plus de croix sur les champs vides
for(let [a,d] of [[0,-8],[-18,1],[18,1],[0,11]]){
let stage=clamp(1-r/secs[p.t],0,1),w=10+24*stage
oval(x+a,y+d,13,5,'#55290988')
if(stage<.35){for(let j of [-1,1]){line(x+a,y+d,x+a+j*w*.32,y+d-w*.5,2,"#689938");oval(x+a+j*w*.32,y+d-w*.5,4,2,"#b5df43")}}
else sprite(cropSprite(p.t),x+a,y+d,w,false,.048*Math.sin(x+a+d))}
if(r)label(x,y-30,r+' s')
}
function wind(x,y){
c.save();c.translate(x,y);c.transform(.72,-.17,0,.81,0,0);c.rotate(t*.65)
for(let i=0;i<4;i++){c.rotate(Math.PI/2);line(0,0,0,-94,7,'#854321');c.fillStyle='#fff4c6';c.fillRect(2,-93,17,64);for(let n=0;n<6;n++)line(1,-93+13*n,19,-93+13*n,2,'#af6028');line(19,-93,19,-28,3,'#854321')}
oval(0,0,10,10,'#733313');oval(-1,-2,6,6,'#ffba3a');c.restore()}
function thing(o,x,y,decor=false){
let k=o[2],w=[239,149,180,118,97,88,78,0,0,95][k]
if(k===1){habitat(3,x,y,!!o[4]);targets.push({obj:o,x,y:y+30,w:169,h:148});return}
if(!decor&&orchard11.includes(k)){plant11(o,x,y);targets.push({obj:o,x,y:y+4,w:81,h:k===29?61:94});return}
if(k===30||k===31){if(k===30)apiary11(x,y);else ducks11(x,y);targets.push({obj:o,x,y:y+12,w:82,h:83});return}
if(k>=32){siteArt(k,x,y,!!o[4]);targets.push({obj:o,x,y:y+38,w:111,h:131});return}
if(k>=25){garden9(k,x,y,!!o[4]);targets.push({obj:o,x,y:y+4,w:57,h:70});return}
if(k>=21){shade(x,y,46,16);sprite(k,x,y+15,83,!!o[4]);targets.push({obj:o,x,y:y+15,w:70,h:70});return}
if(k>=10){siteArt(k,x,y,!!o[4]);targets.push({obj:o,x,y:y+38,w:isPen(k)?168:111,h:131});return}
if(k===8){field(o,x,y);return}
let base=y+([58,16,46,26,8,7,9,0,0,19][k])
if(decor)w*=.78+rand(x,y)*.55
if(!imgs[k===9?12:k].naturalWidth)return
if(k===0||k===1||k===2||k===9){
shade(x+6,base-w*.18,w*.59,w*.25,.55)
shade(x,base-w*.115,w*.42,w*.15,.62)
if(k===0||k===2){
 let side=o[4]?-1:1
 for(let j=0;j<3;j++){
 let u=x-side*(w*.14+j*11),v=base-4+j*5
 oval(u,v,10,4,'#976630');oval(u,v-1.6,9,3.8,j%2?'#ecd29c':'#f3d9a8')
 }
 flowers(x+side*w*.33,base-w*.1,k+7)
}
}else if(k===3){
shade(x+9,base-9,88,34,.5)
shade(x,base-9,61,19,.82)
for(let i=0;i<36;i++){let a=i*2.4,r=56+rand(i,5)*11;oval(x+r*Math.cos(a),base-10+r*.32*Math.sin(a),4,2,i%2?'#8a9639':'#eec577')}
}else{
shade(x+w*.16,base-w*.05,w*.57,w*.19,.39)
shade(x,base-4,w*.28,w*.09,.68)
}
let h=k===2&&!decor?shopArt16(x,base,w,!!o[4]):k===0&&s.style9?house9(x,base,w,!!o[4]):sprite(k===9?12:k,x,base,w,!!o[4])
if(k===3&&h)hub=[x+(o[4]?1:-1)*w*.151,base-h*.54]
if(!decor)targets.push({obj:o,x,y:base,w:w*.84,h:h*.94})
}
function river(){
let f=y=>-1410+Math.sin(y*.007)*77
for(let [w,color] of [[205,'#82b334'],[175,'#e1bd73'],[150,'#57d6dd'],[119,'#29b9dc'],[98,'#25acd6']]){
c.beginPath();for(let y=-2400;y<2400;y+=12)c.lineTo(f(y),y);c.lineWidth=w;c.strokeStyle=color;c.stroke()}
for(let i=0;i<350;i++){let y=(i*17)%4000-2000,x=f(y)+rand(i,2)*100-50
line(x,y,x+12+8*Math.sin(i),y,2,'#b1ffff88')}
}
// V61 · tuiles de décor à la résolution de l'écran (512 px, ou 1024 px quand on est proche ou sur un écran dense), moins nombreuses en 1024.
const chunkRes60=(step,r)=>step*r>1100?1024:step*r>640?768:512,chunkCap60=res=>Math.max(16,Math.floor(96e6/(res*res*4)))
// Reuse the scenery while moving around the map. Only visible chunks are baked.
const chunks=new Map(),surface=$('back'),screenLayer=surface.getContext('2d',{alpha:false})
// V60 · background/bg modifiables : le défilement échange deux toiles (spare) au lieu de tout redessiner.
let background=document.createElement('canvas'),bg=background.getContext('2d',{alpha:false}),spare=null
let previous='',landKey='',originX=0,originY=0,pad=160
imgs.forEach(img=>img.addEventListener('load',()=>{chunks.clear();previous=''}))
const stale68=new Set()
function altChunk68(step,i,j){
 for(const q of [512,768,1024]){const k=chunks.get([step,i,j,q].join());if(k)return [[k,0,0,k.width,0,0,1]]}
 if(step===512){const pi=Math.floor(i/2),pj=Math.floor(j/2);for(const q of [1024,768,512]){const k=chunks.get([1024,pi,pj,q].join());if(k){const h=k.width/2;return [[k,(i-2*pi)*h,(j-2*pj)*h,h,0,0,1]]}}}
 else{const out=[];for(let a=0;a<2;a++)for(let b2=0;b2<2;b2++){let f=null;for(const q of [512,768,1024]){f=chunks.get([512,2*i+a,2*j+b2,q].join());if(f)break}if(!f)return null;out.push([f,0,0,f.width,a/2,b2/2,.5])}return out}
 return null
}
function scenery(scale){
let key=b.join(',')
if(key!==landKey){chunks.clear();previous='';landKey=key}
let view=[X,Y,z,cv.width,cv.height].join()
if(view===previous)return
previous=view
if(surface.width!==cv.width||surface.height!==cv.height){
surface.width=cv.width;surface.height=cv.height
pad=s.light?100:192
background.width=cv.width+pad*2;background.height=cv.height+pad*2}
let r=scale*z,L=-(originX+pad)/r,T=-(originY+pad)/r,step=z<.64?1024:512
bg.setTransform(1,0,0,1,0,0)
for(let i=Math.floor(L/step);i*step<L+background.width/r;i++)for(let j=Math.floor(T/step);j*step<T+background.height/r;j++){
let res=chunkRes60(step,r),x=i*step,y=j*step,id=[step,i,j,res].join(),cache=chunks.get(id)
// V68t · tuile absente à cette résolution : on réutilise la même tuile à une autre résolution (ou sa voisine 512/1024)
// pour cette image, et elle sera refaite nette pendant une pause (prebake53), au lieu de tout refaire d'un coup.
if(!cache&&s.zoomPreview68!==false){const alt=altChunk68(step,i,j);if(alt){
 let dx=Math.round((x-L)*r),dy=Math.round((y-T)*r),dw=Math.round((x+step-L)*r)-dx,dh=Math.round((y+step-T)*r)-dy
 for(const [cv2,sx,sy,sw,fx,fy,fw] of alt)bg.drawImage(cv2,sx,sy,sw,sw,dx+fx*dw,dy+fy*dh,fw*dw,fw*dh)
 stale68.add(id);continue}}
if(!cache){
cache=document.createElement('canvas');cache.width=cache.height=res
let main=c;c=cache.getContext('2d',{alpha:false})
c.scale(res/step,res/step);c.translate(-x,-y)
ground(x,y,step);if(x<-1200&&x+step>-1650)river()
for(let row=Math.floor((y-60)/28);row<=(y+step+220)/28;row++){
for(let a=Math.floor((x-100)/108+row/2);a<=(x+step+100)/108+row/2;a++){
let d=row-a
if(a>=b[0]-1&&a<=b[1]+1&&d>=b[2]-1&&d<=b[3]+1)continue
let u=(a-d)*54,v=row*28
if(v>1060)continue
if(u< -1535&&u> -2410&&v> -540&&v<650)continue
if(Math.abs(u+1410-Math.sin(v*.007)*77)<110)continue
let n=rand(a,d)
if(n>.62)thing([a,d,n>.92?6:n>.74?5:4],u,v,true)
else if(n<.27)flowers(u,v,a+d)
}}
c=main
}else chunks.delete(id)
chunks.set(id,cache)
let dx=Math.round((x-L)*r),dy=Math.round((y-T)*r)
bg.drawImage(cache,dx,dy,Math.round((x+step-L)*r)-dx,Math.round((y+step-T)*r)-dy)
}
while(chunks.size>chunkCap60(chunkRes60(step,r)))chunks.delete(chunks.keys().next().value)
}
if(!items.some(o=>o[2]===9)){
let slots=[]
for(let j=b[2];j<=b[3];j++)for(let i=b[0];i<=b[1];i++)if(valid(i,j,[i,j,9]))slots.push([i,j,9])
let score=([i,j])=>(i+2)**2+(j+4)**2
if(slots.length)items.push(slots.sort((a,b)=>score(a)-score(b))[0])}
let staticHits=[],hub=null,sceneKey='',revision=0,sceneZ68=0,zoomed68=false
let cropRevision=0,lastFrame=-100;function draw(ms){
if(mode){if(mode==='market'&&ms-marketFrame16>65){marketFrame16=ms;display16()}perfStart9=ms;frames9=0;requestAnimationFrame(draw);return}
if(ms-lastFrame<(pts.size?10:s.light?45:15)){requestAnimationFrame(draw);return}lastFrame=ms
smooth13();animate11(ms);t=ms*.001;runStep14();X=clamp(X,-2390,1580);Y=clamp(Y,-1200,1650)
let scale=cv.width/W;c.setTransform(scale*z,0,0,scale*z,Math.round(scale*(W/2-X*z)),Math.round(scale*(H/2-Y*z)))
c.clearRect(X-W/2/z-2,Y-H/2/z-2,W/z+4,H/z+4)
let tx=Math.round(scale*(W/2-X*z)),ty=Math.round(scale*(H/2-Y*z))
let keyA68=[items.filter(o=>orchard11.includes(o[2])).map(stage11).join(""),s.climate,s.light?0:Math.floor(Date.now()/30000),items.filter(o=>o[7]>Date.now()).length,cv.dataset.generation,z,cv.width,cv.height,revision,cropRevision,tool,tool?picked:null,(typeof fieldKey53==='function'?fieldKey53():s.plots.some(p=>p&&p.end>Date.now())?Math.floor(Date.now()/1000):0),imgs.filter(i=>i.complete).length]
let key=keyA68.join();keyA68[5]='z';const keyZ68=keyA68.join()
let rebuild=key!==sceneKey||Math.abs(tx-originX)>pad||Math.abs(ty-originY)>pad
// V68t · pendant un zoom, l'ancien fond est agrandi ou réduit tel quel (comme une photo) au lieu d'être redessiné
// à chaque image : il est reconstruit une seule fois, net, dès que le zoom s'arrête.
if(z!==draw.z68){draw.z68=z;draw.zAt68=ms}
if(rebuild&&keyZ68===draw.keyZ68&&sceneZ68&&ms-draw.zAt68<200&&s.zoomPreview68!==false){
 const k=z/sceneZ68,bw=background.width,bh=background.height,dx=tx-k*(originX+pad),dy=ty-k*(originY+pad)
 screenLayer.setTransform(1,0,0,1,0,0);screenLayer.fillStyle='#93c157';screenLayer.fillRect(0,0,surface.width,surface.height)
 screenLayer.imageSmoothingQuality='low';screenLayer.drawImage(background,0,0,bw,bh,dx,dy,bw*k,bh*k)
 draw.tx=tx;draw.ty=ty;rebuild=false;zoomed68=true
}
if(rebuild){draw.keyZ68=keyZ68;sceneZ68=z;zoomed68=false}
if(rebuild){
// V60 · défilement par bandes : si seule la caméra a bougé, l'ancien fond est recopié décalé
// et seule la bande découverte est redessinée (découpe), au lieu de tout le fond.
let sx=tx-originX,sy=ty-originY,shift=s.scroll60!==false&&key===sceneKey&&Math.abs(sx)<background.width/2&&Math.abs(sy)<background.height/2
if(shift){
if(!spare||spare.width!==background.width||spare.height!==background.height){spare=document.createElement('canvas');spare.width=background.width;spare.height=background.height}
let sc=spare.getContext('2d',{alpha:false});sc.setTransform(1,0,0,1,0,0);sc.drawImage(background,sx,sy)
let old=background;background=spare;spare=old;bg=sc
bg.save();bg.beginPath();bg.rect(0,0,background.width,background.height);bg.rect(sx,sy,background.width,background.height);bg.clip('evenodd')
}
// bandes découvertes, en coordonnées du monde, pour ne redessiner que les objets qui les touchent
let strips=null
if(shift){let Wb=background.width,Hb=background.height,r=scale*z,wx=p=>(p-pad-tx)/r,wy=p=>(p-pad-ty)/r,box=(x0,y0,x1,y1)=>[(wx(x0)+wx(x1))/2,(wy(y0)+wy(y1))/2,(x1-x0)/2/r,(y1-y0)/2/r]
strips=[];if(sx>0)strips.push(box(0,0,sx,Hb));if(sx<0)strips.push(box(Wb+sx,0,Wb,Hb));if(sy>0)strips.push(box(0,0,Wb,sy));if(sy<0)strips.push(box(0,Hb+sy,Wb,Hb))}
const seen60=(u,d,m)=>strips?strips.some(([x,y,hw,hh])=>Math.abs(u-x)<hw+m&&Math.abs(d-y)<hh+m):inView9(u,d,pad/z+m)
originX=tx;originY=ty
sceneKey=key
targets=[]
previous=''
scenery(scale)
// en mode bande, les tests « est-ce visible ? » (inView9…) couvrent tout le fond, marges comprises
let W0=W,H0=H;if(shift){W+=2*pad/scale;H+=2*pad/scale}
let front=c;c=bg;c.setTransform(scale*z,0,0,scale*z,originX+pad,originY+pad)
landscape();glade9();shore11();sun9()
let q=[],add=(y,fn,u,kind)=>q.push([y,fn,u,kind])
floorPaint(add);grid();borders(add)
if(henHouse!==picked)yard(...iso(...henHouse),add,3,henHouse)
for(let o of items){
let [x,y]=world(o)
if(o===picked&&o!==mill)continue
if(isPen(o[2]))yard(x,y,add,o[2]===18?2:o[2]===19?0:o[2]-10,o)
add(y+(isShop(o[2])?15:[31,5,23,14,2,2,0,0,0,6,5,5,5][o[2]]??3),()=>{if(o===picked)c.globalAlpha=0;thing(o,x,y);if(o[6])detail9(o,x,y);c.globalAlpha=1},x,o[2])
}
q.sort((a,b)=>a[0]-b[0]);if(run14)run14.layers=q.filter(entry=>entry[3]!==8);for(let [d,fn,u] of q)if(u==null||seen60(u,d,255))fn()
let maskState=[hub,revision,imgs.filter(a=>a.complete).length,tool,picked].join()
if(maskKey!==maskState&&hub){
maskKey=maskState
animalMasks=[10,11,12,18,19].map(i=>{let o=built(i);if(!o)return null;let [x,y]=world(o);return cutout(x-119,y-55,238,130,y+15,q)})
let [u,v]=iso(...henHouse)
masks=[cutout(hub[0]-105,hub[1]-125,210,250,iso(...mill)[1]+14,q),cutout(u-120,v-35,240,115,v+15,q)]
}
W=W0;H=H0
if(shift)bg.restore()
staticHits=targets;c=front
}
if(rebuild||draw.tx!==tx||draw.ty!==ty){
screenLayer.drawImage(background,tx-originX-pad,ty-originY-pad)
draw.tx=tx;draw.ty=ty
}
targets=staticHits.slice();hits15=[];drawRun14()
if(mill!==picked&&hub&&Math.abs(hub[0]-X)<W/2/z+110&&Math.abs(hub[1]-Y)<H/2/z+130){wind(...hub);masks[0]?.()}
flock7(3,henHouse,typeof hens63==='function'?hens63():4,s.egg);masks[1]?.();if(!tool&&!s.light&&night()<.7){if(worker13&&t-worker13.at<3.6)work13();else{let p=Math.sin(t*.19);walk7(...iso(-2.39,3+1.32*p),p)}}truck();livestock();if(!tool){breeze();roadside();machines()}
let dest13=draft13?.pos||hover
if(dest13&&(picked||holding||fees[tool]||tool.startsWith("site"))){
let [i,j]=dest13, ghost=picked||holding||[i,j,kind()]
let [u,v]=iso(i,j),ok=valid(i,j,ghost);v+=56*placeOffset(ghost)
c.save();diamond(u,v,1+2*size(ghost),ok?"#91ff7dbb":"#ff4a4188","white");c.globalAlpha=.95
let saved=hub
if(ghost[2]===8)diamond(u,v,.97,'#8a451b')
else{
 let n=targets.length,preview=Object.assign(ghost.slice(),{0:i,1:j,4:draft13?draft13.flip:ghost[4]}),k=preview[2]
 thing(preview,u,v)
 if(k===1||isPen(k))yard(u,v,(depth,paint)=>paint(),k===1?3:k===18?2:k===19?0:k-10,preview)
 targets.length=n;hub=saved
}
c.restore()
let r=1+2*size(ghost)
for(let d of [-1,1])line(u,v+28*r,u+d*54*r,v,3,ok?'#adff67':'#ff6542')
}
if(!tool){
let o=items.find(a=>a[2]===1),[x,y]=iso(...o),r=left(s.egg)
y-=136
let w=s.egg?label(x,y,r?r+' s':(s.eggs20||2)+' œufs !',!r?'#d8ff88':'#fff4c6'):44/z   // V58 : la bulle « faim » avec « ! » suffit
targets.push({obj:o,x,y:y+18/z,w,h:36/z})
}
for(let i=0;i<(s.light||typeof bfly68==='function'?0:3);i++){   // V68j : 3 papillons plus petits (au lieu de 7) ; remplacés par la planche papillons-1 si elle est là
if(Math.sin(t*.05+i*2.1)<0)continue   // posés la moitié du temps
let x=565*Math.sin(i*53+t*.14)+Math.sin(t*2+i)*13,y=Math.cos(i*25+t*.22)*240+18*Math.cos(t*1.3)
let w=1+Math.abs(Math.cos(t*11+i))*2.6
oval(x-w/2,y-1,w/1.7,2.6,i%2?'#fff39c':'#ff9035');oval(x+w/2,y,w/1.7,2.6,'#fff6b8');oval(x,y,.6,1.6,'#704125')}
fx=fx.filter(([x,y,a,v,w])=>{let u=t-a;if(u>1)return false;oval(x+u*v,y-w*u*2+166*u*u,5*(1-u),5*(1-u),'#fff49b');return true})
if(tool==='land'){
for(let k=0;k<4;k++){
if(Math.abs(b[k])>=landLimit(k))continue
let n=b[k]+(k%2?2:-2),a=(b[0]+b[1])/2,d=(b[2]+b[3])/2
for(let j=k<2?b[2]:b[0];j<=(k<2?b[3]:b[1]);j++)for(let l=-1;l<=1;l++)diamond(...(k<2?iso(n+l,j):iso(j,n+l)),1,'#daff7877','#fffdd8aa')
let [x,y]=k<2?iso(n,d):iso(a,n);sprite(11,x,y+12,82)
let w=label(x,y+21,fee()+' pièces','#ffdd75')
targets.push({x,y:y+21+18/z,w,h:105+18/z,side:k})
}}
if(!$('loading9').hidden)$('loading9').hidden=true
extras9(ms);if(!tool){sea11();life11();farmGuest15()}ambient();weather13();marker12(ms);harvestFX();requestAnimationFrame(draw)}
function launch(){render();pulse12();updateSites();if(!viewing17)setInterval(tick,500)
// Le premier dessin attend que tous les scripts de la page soient exécutés (V38 : servis très vite par le cache hors connexion)
Promise.allSettled([...imgs.map(a=>a.decode()),new Promise(r=>document.readyState==='loading'?addEventListener('DOMContentLoaded',r,{once:true}):r())]).then(()=>{chunks.clear();requestAnimationFrame(draw)})

}
function placeOffset(o){return isShop(o[2])?.5:0}
