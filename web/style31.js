// V31 · refonte graphique, étape 1 : base « éclatante ».
// Herbe vive avec pelouse en damier dans la ferme, chemins dorés, fleurs vives, dessins (webp) ravivés.
// Réglages → Graphismes : Classiques / Éclatants (par défaut Éclatants ; s.vif31===false = classiques).
// Chargé après peint30.js et avant cloud18.js.
const vif31=()=>s.vif31!==false

// ---------- Herbe ----------
const grass31=document.createElement('canvas');grass31.width=grass31.height=640
;(()=>{let g=grass31.getContext('2d');g.fillStyle='#84da48';g.fillRect(0,0,640,640)
 for(let i=0;i<5200;i++){let x=rand(i,13)*640,y=rand(i,17)*640,r=rand(i,19)*(i<380?42:2.6)
  g.fillStyle=i<380?(i%2?'#a2e35a1c':'#5fb83a14'):(i%3?'#b8ee6a88':'#64bb3a77');g.beginPath();g.ellipse(x,y,r,r*.45,0,0,7);g.fill()
  if(i%14===0){for(let k=-1;k<=1;k++){g.fillStyle=k?'#5aae34':'#7cc945';g.beginPath();g.moveTo(x+k*2,y);g.lineTo(x+k*5,y-8+Math.abs(k)*2);g.lineTo(x+k*2+2.5,y);g.fill()}}
  if(i%97===0){for(let k=0;k<3;k++){g.fillStyle='#5cb83c';g.beginPath();g.arc(x+Math.cos(k*2.1)*2.6,y+Math.sin(k*2.1)*1.4,2.3,0,7);g.fill()}}
 }})()
const pattern0_31=pattern,pattern31=c.createPattern(grass31,'repeat')

function lawn31(x0,y0,step){
 // pelouse en damier (cases voisines de deux verts) dans la ferme
 for(let i=b[0];i<=b[1];i++)for(let j=b[2];j<=b[3];j++){
  let [x,y]=iso(i,j);if(x<x0-60||x>x0+step+60||y<y0-30||y>y0+step+30)continue
  if((i+j)%2===0)continue
  c.beginPath();c.moveTo(x,y-28);c.lineTo(x+54,y);c.lineTo(x,y+28);c.lineTo(x-54,y);c.closePath();c.fillStyle='#c9ff7a3a';c.fill()
 }
}
const ground0_31=ground
ground=function(x0,y0,step){
 if(!vif31())return ground0_31(x0,y0,step)
 c.fillStyle=pattern31;c.fillRect(x0,y0,step,step)
 lawn31(x0,y0,step)
 pathNetwork()
 for(let i=0;i<step/4;i++){
  let u=x0+step*rand(x0+i,y0+5),v=y0+step*rand(y0+i,x0+7)
  if(Math.abs(u+v*1.93+216)<60||Math.abs(v+56)<24)continue
  for(let j=-1;j<2;j++)line(u+j*2,v,u+j*4,v-4-rand(i,j)*5,1.5,j?'#4fa52e88':'#d4ff86cc')
 }
 for(let i=b[0];i<=b[1];i++)for(let j=b[2];j<=b[3];j++){let [x,y]=iso(i,j);if(rand(i,j)>.7&&j!==-1&&i!==-2)flowers(x,y,i+j)}
}

// ---------- Chemins dorés ----------
const pathNetwork0_31=pathNetwork
pathNetwork=function(){
 if(!vif31())return pathNetwork0_31()
 let roads=[[iso(b[0]-.8,-1),iso(b[1]+.8,-1)],[iso(-2,b[2]-.8),iso(-2,b[3]+.8)]]
 for(let [w,col] of [[64,'#4f9e2e55'],[57,'#c8742c'],[53,'#f7b04c'],[45,'#ffd27a']])for(let [a,d] of roads)line(...a,...d,w,col)
 for(let [a,d] of roads){
  let n=Math.floor(Math.hypot(d[0]-a[0],d[1]-a[1])/3)
  for(let i=0;i<n;i++){
   let f=i/n,m=rand(i,44)*2-1,sign=Math.sign(d[0]-a[0])
   let x=a[0]+(d[0]-a[0])*f+m*12,y=a[1]+(d[1]-a[1])*f-m*23*sign
   if(i%4===0){oval(x,y+1,4.5,2.2,'#d0893c66');oval(x,y,4,2,i%8?'#fff1cf':'#ffe2a8')}
   else oval(x,y,1+rand(i,11)*2,1+rand(i,16),i%2?'#e7a2486e':'#fff4d6cc')
  }}
}
const road0_31=road9
road9=function(){
 if(!vif31())return road0_31()
 let keep=c.strokeStyle
 let routes=[]
 for(let [key,id] of Object.entries(s.tiles)){if(id!==1)continue;let [i,j]=key.split(',').map(Number),[x,y]=iso(i,j)
  routes.push({x,y,near:[[1,0],[-1,0],[0,1],[0,-1]].filter(([a,d])=>s.tiles[[i+a,j+d]]===1).map(([a,d])=>iso(a/2,d/2))})}
 for(let [w,color] of [[38,'#c8742c'],[33,'#f7b04c'],[26,'#ffd27a']])for(let {x,y,near} of routes){
  c.lineWidth=w;c.lineCap='round';c.strokeStyle=color
  if(near.length===2){let [a,d]=near;c.beginPath();c.moveTo(x+a[0],y+a[1]);c.quadraticCurveTo(x,y,x+d[0],y+d[1]);c.stroke()}
  else if(!near.length)oval(x,y,w*.65,w*.46,color)
  else for(let [u,v] of near)line(x,y,x+u,y+v,w,color)
 }
 for(let {x,y} of routes)for(let l=0;l<4;l++)oval(x+rand(l,x)*21-10,y+rand(l,y)*11-5,3,1.6,l%2?'#fff3d0':'#e9a24c99')
 c.strokeStyle=keep
}

// ---------- Fleurs vives ----------
const flowers0_31=flowers,petals31=['#ff5c8a','#ffd23f','#ffffff','#b07cff','#ff8a3d','#5cc8ff']
flowers=function(x,y,q){
 if(!vif31())return flowers0_31(x,y,q)
 for(let i=0;i<6;i++){let a=x+rand(i,q)*42-21,d=y+rand(q,i)*19-9,col=petals31[(q*7+i*3)%6>>0]||'#ffd23f'
  line(a,d,a-2,d-7,2,'#3f9a2a')
  for(let k=0;k<5;k++)oval(a-2+Math.cos(k*1.26)*2,d-8+Math.sin(k*1.26)*1.6,1.8,1.5,col)
  oval(a-2,d-8,1.1,1.1,col==='#ffd23f'?'#ff8a1c':'#ffe14d')}
}

// ---------- Couleurs vives pour les arbres et clôtures dessinés en code ----------
const viv31cache=new Map()
function viv31(col,sat=1.4,lift=.04){
 if(typeof col!=='string'||col[0]!=='#')return col
 let k=col+sat+lift;if(viv31cache.has(k))return viv31cache.get(k)
 let h=col.slice(1);if(h.length<=4)h=h.split('').map(x=>x+x).join('')
 let r=parseInt(h.slice(0,2),16)/255,g=parseInt(h.slice(2,4),16)/255,b2=parseInt(h.slice(4,6),16)/255,a=h.length>6?h.slice(6,8):''
 let mx=Math.max(r,g,b2),mn=Math.min(r,g,b2),l=(mx+mn)/2,d=mx-mn,hu=0,sa=0
 if(d){sa=l>.5?d/(2-mx-mn):d/(mx+mn);hu=mx===r?(g-b2)/d+(g<b2?6:0):mx===g?(b2-r)/d+2:(r-g)/d+4;hu/=6}
 sa=Math.min(1,sa*sat);l=Math.min(.92,l+lift)
 let q=l<.5?l*(1+sa):l+sa-l*sa,p=2*l-q,f=t2=>{t2=(t2+1)%1;return t2<1/6?p+(q-p)*6*t2:t2<1/2?q:t2<2/3?p+(q-p)*(2/3-t2)*6:p}
 let out='#'+[f(hu+1/3),f(hu),f(hu-1/3)].map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('')+a
 viv31cache.set(k,out);return out
}
const crown0_31=crown22
crown22=function(x,y,w,h,top,base,n,seed){return crown0_31(x,y,w,h,vif31()?viv31(top):top,vif31()?viv31(base,1.3,0):base,n,seed)}
const rail0_31=rail
rail=function(x,y,dx,dy){
 if(!vif31())return rail0_31(x,y,dx,dy)
 line(x+4,y+3,x+dx+4,y+dy+3,6,'#3a6a1c40')
 for(let h of [7,17]){line(x,y-h+1,x+dx,y+dy-h+1,6,'#a04e1a');line(x,y-h,x+dx,y+dy-h,5,'#ffaa4a');line(x,y-h-2,x+dx,y+dy-h-2,2,'#fff2c8')}
}

// ---------- Dessins ravivés (images webp de la ferme) ----------
const orig31=new Map()
function boost31(img){
 if(!img||!img.naturalWidth||img.dataset.vif31||/^data:image\/svg/.test(img.src))return
 try{
  let cv2=document.createElement('canvas');cv2.width=img.naturalWidth;cv2.height=img.naturalHeight
  let g=cv2.getContext('2d');g.drawImage(img,0,0);let d=g.getImageData(0,0,cv2.width,cv2.height),p=d.data
  for(let i=0;i<p.length;i+=4){if(!p[i+3])continue
   let r=p[i],gg=p[i+1],bb=p[i+2],l=.3*r+.59*gg+.11*bb
   r=l+(r-l)*1.5;gg=l+(gg-l)*1.5;bb=l+(bb-l)*1.5
   p[i]=(r-128)*1.07+134;p[i+1]=(gg-128)*1.07+134;p[i+2]=(bb-128)*1.07+132}
  g.putImageData(d,0,0)
  if(!orig31.has(img))orig31.set(img,img.src)
  img.dataset.vif31='1';img.src=cv2.toDataURL()
 }catch(e){}
}
function apply31(){
 for(let img of imgs){if(!img)continue
  if(vif31()){if(img.complete)boost31(img);else img.addEventListener('load',()=>vif31()&&boost31(img),{once:true})}
  else if(orig31.has(img)&&img.dataset.vif31){delete img.dataset.vif31;img.src=orig31.get(img)}
 }
 if(typeof siding9!=='undefined')siding9.length=0
 pattern=vif31()?pattern31:pattern0_31
 chunks.clear();previous='';sceneKey='';if(typeof maskKey!=='undefined')maskKey=''
 document.body.classList.toggle('vif31',vif31())
}
apply31()

// ---------- Interface plus colorée ----------
document.head.insertAdjacentHTML('beforeend','<style>'+
'body.vif31 header,body.vif31 footer,body.vif31 #dock10,body.vif31 .tray172{filter:saturate(1.25) brightness(1.03)}'+
'body.vif31 #modal{filter:saturate(1.15)}'+
'</style>')

// ---------- Réglage ----------
const qualityMenu0_31=qualityMenu13
qualityMenu13=function(){return qualityMenu0_31()+'<h3>Graphismes</h3>'+switches13(['Classiques','Éclatants'],vif31()?1:0,i=>"s.vif31="+!!i+";save();apply31();panel(mode)")}
