// V48 · L'étal du marché montre les produits que tu mets en vente.
// L'image de l'étal a 6 cageots de fruits peints. etal48.png donne, pour chaque cageot, la forme exacte du tas peint
// (rouge = 30 + 40 × n° du cageot). Le tas est remplacé par ce que tu vends :
//  - un emplacement occupé : un tas du produit proposé, avec une étiquette « ×quantité » ;
//  - une vente conclue : un tas de pièces et l'étiquette « Vendu » ;
//  - un emplacement libre : de la paille ;
//  - un emplacement pas encore acheté : une toile de jute ;
//  - le 6e cageot garde un bouquet de fleurs.
// Ordre des cageots : 0-2 devant (gauche → droite), 3-5 derrière. Emplacements 1-3 devant, 4-5 derrière.
const slots48=[0,1,2,3,4] // emplacement n → cageot
const mask48={img:new Image(),parts:null,box:[]}
mask48.img.onload=()=>{revision++}
mask48.img.src='etal48.png?v=48'
function parts48(){
 if(mask48.parts)return mask48.parts
 let a=mask48.img;if(!a.complete||!a.naturalWidth)return null
 let W=a.naturalWidth,H=a.naturalHeight,cv=document.createElement('canvas');cv.width=W;cv.height=H
 let g=cv.getContext('2d');g.drawImage(a,0,0);let d=g.getImageData(0,0,W,H).data
 let parts=[],box=[]
 for(let k=0;k<6;k++){let m=document.createElement('canvas');m.width=W;m.height=H;parts.push(m);box.push([W,H,0,0])}
 let datas=parts.map(m=>m.getContext('2d').createImageData(W,H))
 for(let i=0;i<d.length;i+=4){
  if(d[i+3]<128)continue
  let k=Math.round((d[i]-30)/40);if(k<0||k>5)continue
  let p=datas[k].data;p[i]=p[i+1]=p[i+2]=0;p[i+3]=255
  let x=(i/4)%W,y=Math.floor(i/4/W),b=box[k];if(x<b[0])b[0]=x;if(y<b[1])b[1]=y;if(x>b[2])b[2]=x;if(y>b[3])b[3]=y
 }
 parts.forEach((m,k)=>m.getContext('2d').putImageData(datas[k],0,0))
 mask48.box=box;mask48.data=d;mask48.W=W;mask48.H=H
 return mask48.parts=parts
}
function inside48(k,x,y){let {data,W,H}=mask48;x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=W||y>=H)return false;let i=(y*W+x)*4;return data[i+3]>127&&Math.round((data[i]-30)/40)===k}
// Icônes des produits telles qu'on les voit dans les menus (SVG, image ou emoji).
const pics48={};let loaded48=0
function pic48(id){
 if(pics48[id])return pics48[id]
 if(id===14)return pics48[id]={txt:'🍎'}
 let html='';try{html=product(id)}catch(e){}
 let r={txt:'📦'},m
 let load=src=>{let img=new Image();img.onload=()=>{loaded48++;revision++};img.onerror=()=>img.bad=true;img.src=src;return {img}}
 if(/^<svg/.test(html)){
  let svg=html.replace(/ class="icon"/,'').replace(/ style="[^"]*"/,'')
  if(!/xmlns=/.test(svg))svg=svg.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"')
  if(!/ width=/.test(svg.slice(0,svg.indexOf('>'))))svg=svg.replace('<svg','<svg width="64" height="64"')
  r=load('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg))
 }else if(m=html.match(/<img[^>]*src="([^"]+)"/))r=load(m[1])
 else if(m=html.match(/>([^<]+)</))r={txt:m[1].trim()}
 return pics48[id]=r
}
function drawPic48(g,id,size){
 let r=pic48(id)
 if(r.img){let a=r.img;if(!a.complete||a.bad||!a.naturalWidth)return;let k=size/Math.max(a.naturalWidth,a.naturalHeight);g.drawImage(a,-a.naturalWidth*k/2,-a.naturalHeight*k/2,a.naturalWidth*k,a.naturalHeight*k);return}
 g.font=Math.round(size*.86)+'px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(r.txt,0,size*.05)
}
// Points de pose dans un tas (de l'arrière vers l'avant), espacés de « step » pixels.
function spots48(k,step){
 let [x0,y0,x1,y1]=mask48.box[k],r=[],row=0
 for(let y=y0+step*.45;y<=y1-step*.2;y+=step*.62,row++)
  for(let x=x0+step*(.5+(row%2)*.5);x<=x1-step*.3;x+=step)
   if(inside48(k,x,y)&&inside48(k,x-step*.25,y)&&inside48(k,x+step*.25,y))r.push([x,y])
 if(!r.length)r.push([(x0+x1)/2,(y0+y1)/2])
 return r
}
function fill48(g,k,kind){
 let [x0,y0,x1,y1]=mask48.box[k],gr=g.createLinearGradient(0,y0,0,y1)
 let cols={goods:['#7b4d24','#4f2f12'],straw:['#f8df90','#c28f3c'],cloth:['#dcbd8f','#8c6840']}[kind]
 gr.addColorStop(0,cols[0]);gr.addColorStop(1,cols[1]);g.fillStyle=gr;g.fillRect(x0-2,y0-2,x1-x0+4,y1-y0+4)
 if(kind==='straw')for(let n=0;n<70;n++){let u=x0+rand(k*7+1,n)*(x1-x0),v=y0+rand(n,k*5+3)*(y1-y0),a=-.7+rand(n+3,k)*1.4
  g.beginPath();g.moveTo(u,v);g.lineTo(u+Math.cos(a)*16,v+Math.sin(a)*5);g.strokeStyle=n%3?'#fff1b8':'#a9772e';g.lineWidth=2;g.stroke()}
 if(kind==='cloth'){for(let n=0;n<4;n++){let v=y0+(n+.6)*(y1-y0)/4.2;g.beginPath();g.moveTo(x0,v+8);g.quadraticCurveTo((x0+x1)/2,v-10,x1,v+4);g.strokeStyle=n%2?'#f1dbb3':'#7a5833';g.lineWidth=2.4;g.stroke()}
  for(let n=0;n<60;n++){let u=x0+rand(k,n)*(x1-x0),v=y0+rand(n,k+9)*(y1-y0);g.fillStyle='#6d4d2b55';g.fillRect(u,v,2,2)}}
 // ombre douce en haut du tas (il est sous l'auvent)
 let sh=g.createLinearGradient(0,y0,0,y0+(y1-y0)*.45);sh.addColorStop(0,'#2a12054d');sh.addColorStop(1,'#2a120500');g.fillStyle=sh;g.fillRect(x0-2,y0-2,x1-x0+4,(y1-y0)*.5)
}
function coin48(g){for(let h=2;h>=0;h--){g.beginPath();g.ellipse(0,-h*4+3,12,6.5,0,0,7);g.fillStyle='#9c5f0c';g.fill();g.beginPath();g.ellipse(0,-h*4,12,6.5,0,0,7);g.fillStyle='#ffd23f';g.fill();g.strokeStyle='#b5770f';g.lineWidth=1.2;g.stroke()}g.beginPath();g.ellipse(-3,-9.5,5,2.2,0,0,7);g.fillStyle='#fff6b0';g.fill()}
function flower48(g,j){g.beginPath();g.ellipse(0,5,8,4,0,0,7);g.fillStyle='#4f8c2a';g.fill();for(let p=0;p<5;p++){let t2=p/5*Math.PI*2;g.beginPath();g.arc(Math.cos(t2)*4.5,Math.sin(t2)*4,4,0,7);g.fillStyle=['#ff7aa2','#fff3c4','#ffc23a','#c58cff'][j%4];g.fill()}g.beginPath();g.arc(0,0,2.6,0,7);g.fillStyle='#ffb21f';g.fill()}
function build48(flip){
 let parts=parts48();if(!parts)return null
 let {W,H}=mask48,comp=document.createElement('canvas');comp.width=W;comp.height=H
 let G=comp.getContext('2d'),tmp=document.createElement('canvas');tmp.width=W;tmp.height=H;let g=tmp.getContext('2d')
 let n=s.stalls.length,now=Date.now(),tags=[]
 let icon=(x,y,fn)=>{g.save();g.translate(x,y);if(flip)g.scale(-1,1);g.shadowColor='#2a120588';g.shadowBlur=4;g.shadowOffsetY=2;fn();g.restore()}
 for(let k of [3,4,5,0,1,2]){
  let slot=slots48.indexOf(k),a=slot>=0&&slot<n?s.stalls[slot]:undefined,kind
  if(slot<0)kind='bouquet';else if(a===undefined)kind='locked';else if(a===null)kind='empty';else if(a.end<=now)kind='sold';else kind='goods'
  g.globalCompositeOperation='source-over';g.clearRect(0,0,W,H)
  fill48(g,k,kind==='goods'?'goods':kind==='locked'?'cloth':'straw')
  g.globalCompositeOperation='destination-in';g.filter='blur(1.4px)';g.drawImage(parts[k],0,0);g.filter='none'
  g.globalCompositeOperation='source-over'
  if(kind==='goods')for(let [x,y] of spots48(k,23))icon(x,y,()=>drawPic48(g,a.i,31))
  if(kind==='sold')for(let [x,y] of spots48(k,26))icon(x,y,()=>coin48(g))
  if(kind==='bouquet')spots48(k,20).forEach(([x,y],j)=>icon(x,y,()=>flower48(g,j)))
  if(kind==='locked'){let [x0,y0,x1,y1]=mask48.box[k];icon((x0+x1)/2,(y0+y1)/2,()=>{g.font='22px sans-serif';g.textAlign='center';g.textBaseline='middle';g.globalAlpha=.8;g.fillText('🔒',0,0)})}
  G.drawImage(tmp,0,0)
  if(kind==='goods'||kind==='sold'){let [x0,,x1,y1]=mask48.box[k];tags.push([(x0+x1)/2,y1,kind==='sold'?'Vendu':'×'+a.qty,kind==='sold'])}
 }
 return {cv:comp,tags}
}
let cache48={key:'',art:null}
function stallSig48(){return (s.stalls||[]).map(a=>a?a.i+'.'+a.qty+'.'+(a.end<=Date.now()?1:0):'-').join()}
function art48(flip){
 let key=stallSig48()+'|'+flip+'|'+loaded48
 if(cache48.key!==key||!cache48.art){cache48.art=build48(flip);cache48.key=cache48.art?key:''}
 return cache48.art
}
function tag48(u,v,text,flip,gold){
 c.save();c.translate(u,v);c.rotate(flip?-.12:.12);if(flip)c.scale(-1,1)
 c.font='900 8px Trebuchet MS, sans-serif';c.textAlign='center';c.textBaseline='middle'
 let w=c.measureText(text).width+8
 c.beginPath();c.roundRect(-w/2,-5,w,10.5,3);c.fillStyle=gold?'#ffe066':'#fff6d8';c.fill();c.strokeStyle='#6b3a15';c.lineWidth=1;c.stroke()
 c.fillStyle='#5c2f0f';c.fillText(text,0,.6);c.restore()
}
const shopArt0_48=shopArt16
shopArt16=function(x,y,w,flip,style=shop16){
 let h=shopArt0_48(x,y,w,flip,style)
 if(!h||!Array.isArray(s.stalls))return h
 let art=null;try{art=art48(!!flip)}catch(e){}
 if(!art)return h
 c.save();c.translate(x,y-h);c.scale((flip?-1:1)*w/260,h/250);c.translate(-130,0)
 c.drawImage(art.cv,0,0,260,250)
 let k=260/mask48.W
 for(let [u,v,text,gold] of art.tags)tag48(u*k,v*k+6,text,!!flip,gold)
 c.restore()
 return h
}
// La scène est mise en cache : on la redessine quand l'étal change (nouvelle offre, vente conclue, encaissement).
let sig48=''
setInterval(()=>{let g=stallSig48();if(g!==sig48){if(sig48)revision++;sig48=g}},1000)
