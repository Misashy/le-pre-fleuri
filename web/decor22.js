// V22 · décor varié autour de la ferme et placement sans chevauchement.
// Chargé après cultures21.js. Enveloppe thing() et valid() ; répare une fois les fermes existantes (s.fix22).

// ---------- Arbres variés hors de la ferme ----------
// Les pommiers sont réservés au verger. Le décor mélange chênes, bouleaux, érables, peupliers, saules, cerisiers en fleurs, buissons et sapins bleus.
const woods22=[
 ['chêne',22],['bouleau',12],['érable',10],['peuplier',10],['saule',7],['cerisier',6],['buisson',14],['sapin',10],['hêtre',9]]
function pick22(n){let sum=woods22.reduce((a,[,w])=>a+w,0),r=n*sum;for(let [k,w] of woods22){if(r<w)return k;r-=w}return 'chêne'}
function crown22(x,y,w,h,top,base,n=7,seed=0){
 for(let i=0;i<n;i++){
  let a=i/n*Math.PI*2+seed,rx=w*(.45+.2*rand(i,seed)),ry=h*(.4+.2*rand(seed,i))
  puff(x+Math.cos(a)*w*.42,y+Math.sin(a)*h*.36,rx,ry,top,base)
 }
 puff(x,y-h*.12,w*.62,h*.55,top,base)
}
function wood22(x,y,kind,n){
 let s0=.85+.35*rand(x*.7,y*1.3),flip=rand(y,x)>.5?1:-1
 c.save();c.translate(x,y);c.scale(s0*flip,s0)
 const trunk=(w,h,col='#7a4a24',dark='#4e2d14')=>{poly7(dark,[-w/2,0],[w/2,0],[w*.32,-h],[-w*.32,-h]);poly7(col,[-w/2,0],[0,0],[-w*.05,-h],[-w*.32,-h])}
 if(kind==='chêne'){shade(0,2,44,15,.5);trunk(16,46);line(-2,-34,-20,-52,6,'#6b3e1c');line(2,-38,18,-56,6,'#6b3e1c');crown22(0,-74,46,38,'#5f9e34','#2f5d1d',8,n*6)}
 if(kind==='hêtre'){shade(0,2,40,14,.5);trunk(13,44,'#8f8a7e','#5d5850');crown22(0,-76,40,40,'#79b23e','#3d6d22',7,n*5);puff(-14,-92,14,12,'#9ccc52','#5a8f2c')}
 if(kind==='bouleau'){shade(0,2,30,11,.45);poly7('#f4efe4',[-6,0],[6,0],[3,-70],[-3,-70]);for(let k=0;k<6;k++)line(-4,-10-k*11,1+(k%2)*3,-12-k*11,2.2,'#3b342e');crown22(0,-84,26,34,'#a7d14e','#5f8f2a',6,n*4);puff(6,-106,14,12,'#c4e266','#7aa83a')}
 if(kind==='érable'){shade(0,2,40,14,.5);trunk(13,42);crown22(0,-72,42,36,n>.5?'#f08a24':'#e2522a',n>.5?'#a8461a':'#8a2412',8,n*7);puff(-10,-88,16,12,'#ffb347','#c46a1e')}
 if(kind==='peuplier'){shade(0,2,22,9,.45);trunk(8,30);for(let k=0;k<5;k++)puff(0,-40-k*17,16-k*1.6,18,'#6eaa3c','#2f5d1d');puff(-3,-118,9,12,'#8cc24a','#4a7a26')}
 if(kind==='saule'){shade(0,2,46,15,.5);trunk(14,40,'#6d4a2a','#45301a');puff(0,-70,40,26,'#8bbf4a','#4a7a26');for(let k=-4;k<=4;k++){let u=k*9;c.strokeStyle=k%2?'#7ab342':'#5c9a34';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(u,-72);c.quadraticCurveTo(u+6,-46,u+2*Math.sin(t+k),-24+Math.abs(k)*3);c.stroke()}}
 if(kind==='cerisier'){shade(0,2,40,14,.5);trunk(12,40,'#5e3a2a','#3b2418');crown22(0,-70,40,32,'#ffc2da','#d9709c',8,n*5);for(let k=0;k<9;k++)oval(-30+rand(k,n)*60,-90+rand(n,k)*40,2.2,1.6,'#fff0f6')}
 if(kind==='buisson'){shade(0,2,34,11,.45);crown22(0,-18,30,18,n>.6?'#6aa83a':'#4f8f2e','#2c5a1c',6,n*3);if(n>.35)for(let k=0;k<7;k++)oval(-22+rand(k,n*9)*44,-26+rand(n*9,k)*18,2.6,2,n>.7?'#ff6f91':n>.5?'#ffffff':'#ffd23f')}
 if(kind==='sapin'){shade(0,2,30,11,.5);line(0,0,0,-18,8,'#6b3e1c');for(let k=0;k<4;k++){let w=30-k*6,yy=-14-k*20;poly7(k%2?'#3f7a6e':'#356b63',[-w,yy],[w,yy],[0,yy-34]);poly7('#5d9c8a',[-w,yy],[0,yy],[0,yy-34])}if(rand(n,3)>.5){poly7('#f4fbff',[-8,-86],[8,-86],[0,-98])}}
 c.restore()
}
const thing0_22=thing
thing=function(o,x,y,decor=false){
 let n=rand(o[0]*3.1,o[1]*1.7)
 // Rien de haut juste devant la clôture de la ferme : elle resterait cachée
 if(decor&&o[0]>=b[0]-1&&o[1]>=b[2]-1&&(o[0]<=b[1]+3&&o[1]<=b[3]+3)&&(o[0]>b[1]||o[1]>b[3]))return
 if(decor&&(o[2]===4||o[2]===5&&n>.55))return wood22(x,y+4,pick22(o[2]===4?n:rand(n,7)),n)
 return thing0_22(o,x,y,decor)
}

// ---------- Placement : marge autour des enclos et ateliers ----------
const tall22=k=>k===4||k===5||k===6||k===30||k===31||(typeof orchard11!=='undefined'&&orchard11.includes(k))
const big22=k=>isPen(k)||isShop(k)
const valid0_22=valid
valid=function(x,y,o,skip=false){
 if(!valid0_22(x,y,o,skip))return false
 let k=o[2],a=size(o),off=placeOffset(o),cx=x+off,cy=y+off
 // Arbres, rochers, ruche et mare gardent une case libre autour des enclos et ateliers
 for(let j of items){
  if(j===o)continue
  let other=j[2]
  // Les sapins et rochers à défricher n’empêchent pas de construire : le chantier les dégage (clear22)
  if(!(big22(k)&&tall22(other)&&other!==5&&other!==6||tall22(k)&&big22(other)))continue
  let dx=j[0]+placeOffset(j)-cx,dy=j[1]+placeOffset(j)-cy
  // Un élément haut placé devant un enclos le masquerait : une case d’écart devant
  let front=tall22(other)?dx+dy>0:dx+dy<0
  if(Math.max(Math.abs(dx),Math.abs(dy))<=size(j)+a+(front?1:0))return false
 }
 return true
}
// Réparation unique des fermes déjà construites
function spot22(o){
 let best=null,d0=1e9
 for(let i=b[0];i<=b[1];i++)for(let j=b[2];j<=b[3];j++){
  let d=Math.hypot(i-o[0],j-o[1]);if(d>=d0)continue
  if(valid(i,j,o))best=[i,j],d0=d
 }
 return best
}
function repair22(){
 let moved=0
// Rochers et arbres collés à un enclos : on les déplace un peu plus loin
 for(let o of items.filter(o=>tall22(o[2])))if(!valid(o[0],o[1],o,true)){
  // Sapins et rochers à défricher : retirés. Arbres du verger, ruche et mare : déplacés.
  if(o[2]===5||o[2]===6){items.splice(items.indexOf(o),1);moved++;continue}
  let p=spot22(o);if(p){o[0]=p[0];o[1]=p[1];moved++}
 }
 return moved
}
if(!s.fix22&&!viewing17){
 s.fix22=1
 try{let n=repair22();if(n){revision++;save();setTimeout(()=>note('Ferme rangée · '+n+' élément'+(n>1?'s':'')+' déplacé'+(n>1?'s':'')+' ou dégagé'+(n>1?'s':'')+' pour éviter les chevauchements'),1800)}else save()}catch(e){console.warn(e)}
}
// Après chaque action : retire les sapins et rochers à défricher collés à un enclos ou un atelier
function clear22(){
 let gone=0
 for(let o of items.slice()){
  if(o[2]!==5&&o[2]!==6)continue
  for(let j of items){
   if(!big22(j[2]))continue
   let dx=o[0]-j[0]-placeOffset(j),dy=o[1]-j[1]-placeOffset(j)
   if(Math.max(Math.abs(dx),Math.abs(dy))<=size(j)+(dx+dy>0?1:0)){items.splice(items.indexOf(o),1);gone++;break}
  }
 }
 if(gone){revision++;save()}
 return gone
}
const change0_22=change
change=function(msg,xp=0){if(!viewing17&&clear22())msg=msg?msg+' · terrain dégagé':'Terrain dégagé autour du chantier';change0_22(msg,xp)}
