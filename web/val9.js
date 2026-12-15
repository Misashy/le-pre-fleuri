// The west bank is outside the buildable rectangle even at maximum expansion.
const lake9=[-2050,-245],town9=[-2020,390]
let hook9=null
const inView9=(x,y,r=220)=>Math.abs(x-X)<W/2/z+r&&Math.abs(y-Y)<H/2/z+r
function knot9(x,y,w,h,color){
 c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.strokeStyle=color;c.lineWidth=2;c.stroke()
}
function glade9(){
 if(X-W/2/z-pad/z>-1530)return
 c.save();c.translate(...lake9)
 for(let w of [64,54,46]){
 c.beginPath();c.moveTo(500,245);c.bezierCurveTo(300,205,345,316,110,320);c.quadraticCurveTo(-40,328,-74,493);c.strokeStyle=w===64?'#86ac45':w===54?'#cf944d':'#f3c678';c.lineWidth=w;c.lineCap='round';c.stroke()
 }
 for(let j=0;j<46;j++){
 let a=j*2.4,u=(280+rand(j,11)*53)*Math.cos(a),v=(148+rand(j,5)*48)*Math.sin(a)
 if(v>60&&u>45)continue
 flowers(u,v,j)
}
for(let [r,col] of [[266,'#7db345'],[255,'#e4b66b'],[244,'#8de1ca'],[230,'#45c5c6'],[215,'#24a9c5'],[192,'#238fba']])oval(0,0,r,r*.55,col)
 for(let i=0;i<36;i++){
 let a=i*2.399,u=248*Math.sin(a),v=135*Math.cos(a)
 if(v>60&&u>0||v< -90)continue
 if(i%3===0)sprite(6,u,v+5,35+rand(i,5)*48)
 else{for(let j=-2;j<=2;j++)line(u,v,u+5*j,v-13-rand(i,j)*18,3,j%2?'#558329':'#8baa39');line(u,v-20,u,v-32,5,'#99532b')}
 }
 for(let i=0;i<12;i++){
 let u=Math.cos(i*7)*(125+rand(i,5)*80),v=Math.sin(i*7)*97
 if(v< -55&&Math.abs(u)<65)continue
 oval(u,v,13,7,'#187e77');oval(u,v-2,12,6,'#82c432')
 if(i%2===0){for(let j=-1;j<2;j++)puff(u+4*j,v-6,4,5,'#fff9ec','#f785ae',j*.6);oval(u,v-6,3,2,'#ffb517')}
 }
 for(let i=-3;i<=3;i++){sprite(5,i*55,-128+Math.abs(i)*10,110+rand(i,8)*48)}
 for(let j=0;j<3;j++)for(let i=-2;i<=2;i++)sprite(6,i*37,-60-j*30,106-j*13)
 for(let i=-5;i<=5;i++)line(i*6,-166,i*7,-66,10,i%2?'#94eff1':'#69d7ed')
 for(let i=0;i<11;i++){let u=98+i*8,v=58+i*8;line(u-27,v+13,u+27,v-13,12,'#713e26');line(u-27,v+10,u+27,v-16,10,i%2?'#ebad60':'#d48d4d');if(i%5===0)for(let j of [-1,1])post(u+j*26,v-j*13)}
 c.restore()
 c.save();c.translate(...town9)
 for(let r of [308,295,280])oval(0,0,r,r*.5,r===308?'#8eb74d':r===295?'#ce9654':'#f5cb84')
 for(let i=0;i<200;i++){let a=rand(i,55)*6.28,r=rand(i,44)*270;oval(Math.cos(a)*r,Math.sin(a)*r*.5,5,2,i%2?'#ffd998':'#eab66e')}
 square15()
 shade(-55,-98,112,37,.55);sprite(0,-55,-70,195)
 for(let i of [-1,1])for(let j of [-1,1]){let u=i*265,v=j*85;shade(u,v,65,21);sprite(4,u,v,97);flowers(u-20,v,9)}
 shade(8,38,76,23);sprite(22,8,56,128)
 c.restore()
}
function west9(){
 if(tool)return
 if(inView9(...lake9,350)){
 c.save();c.translate(...lake9)
 for(let i=0;i<16;i++){
 let p=(t*1.45+rand(i,9))%1,x=i*4-30
 line(x,-163+89*p,x,-158+89*p,3,'#e6ffffbe')
 puff(x*1.36,-67+4*Math.sin(t*5+i),9,7,'#ecffff','#74dcee')
 }
 school10()
 let now=Date.now(),a=hook9
 if(a&&now>a.hit+3000){hook9=null;a=null;note('Le poisson a filé !')}
 let ready=a&&now>=a.hit
 if(a){
 let v=a.y+(ready?Math.sin(t*22)*5:Math.sin(t*3)*2)
 line(93,52,a.x,v,1,'#ffffffaa')
 for(let i=0;i<2;i++){let r=(t*(ready?30:14)+i*16)%32;knot9(a.x,v,r,r*.5,'#affaffbb')}
 oval(a.x,v-2,5,6,'white');oval(a.x,v-6,5,4,'#e64229')
 }
 label(0,182,ready?'Ça mord ! Touche l’eau':a?'Attends la touche…':'Carpe   ·   Truite   ·   Perche',ready?'#dafe74':'#fff3c9')
 c.restore()
 }
 if(inView9(...town9,400)){
 c.save();c.translate(...town9)
 animateTown15();c.restore()
 }
}
function westTap9(x,y){
 if(Math.hypot((x-town9[0])/335,(y-town9[1])/205)<1.15){panel('village');return true}
 let u=x-lake9[0],v=y-lake9[1]
 if(Math.hypot(u/245,v/137)>1&&!(Math.abs(u)<166&&Math.abs(v-182)<30/z))return false
 if(used(1)>=s.caps[1]){panel('stock');return true}
 let now=Date.now()
 if(!hook9)hook9={kind:haven10()&&Math.hypot((u-51)/40,(v+52)/25)<=1?3:u< -70?1:u>70?2:0,x:clamp(u,-150,150),y:clamp(v,-42,58),hit:now+1500+Math.random()*2400}
 else if(now<hook9.hit){hook9=null;note('Trop tôt ! Relance ta ligne.')}
 else if(now<hook9.hit+3000){land10(hook9)}
 else hook9=null
 return true
}
const deals9=[[21,2,42,'La poissonnerie'],[19,2,49,'La fromagerie'],[20,1,33,'Le relais'],[0,6,17,'La minoterie'],[22,1,25,'La brasserie'],[23,1,23,'Le bistro'],[24,1,65,'Le bassin du parc']]
function village9(){
 return btn('Paniers des habitants',"panel('orders10')")+'<p>Les commerçants achètent tes produits au prix du village.</p>'+deals9.map(([id,n,p,shop],i)=>'<div class="row"><div class="line">'+product(id)+'<div>'+shop+'<small>'+names[id]+' · '+s.stock[id]+' / '+n+'</small></div></div>'+btn('Vendre · '+p,'deal9('+i+')',s.stock[id]<n)+'</div>').join('')+btn('Aller pêcher','travel(-2050,-245,1)')+' '+btn('Ma ferme','travel(0,-59,1)')
}
function deal9(i){
 let [id,n,p]=deals9[i]
 if(s.stock[id]<n)return
 s.money+=p;s.stock[id]-=n;progress('sell',n);closePanel();change('Vente au village · +'+p+' pièces',4)
}

// Improvements persist on the building, including after relocation.
s.style9??=0
s.fence9??=0
const penIndex=k=>k>=18?k-15:k-10
const yield9=[6,7,8,19,20]
function animalPic(i){return i<3?photo(i+4,55):'<span style="font-size:38px">'+(i===3?'🐐':'🐴')+'</span>'}
function ranch9(k,x,y,flip){
 let horse=k===19
 c.save();c.translate(x,y);if(flip)c.scale(-1,1)
 diamond(0,0,2.52,horse?'#cf944d':'#80af3c');diamond(0,0,2.42,horse?'#f1cb80':'#bdd960')
 for(let j=0;j<90;j++){let [u,v]=iso(rand(j,12)*2.2-1.1,rand(j,9)*2.2-1.1);oval(u,v,3,1.3,j%2?'#ffffa557':'#7b591a33')}
 if(horse){
 shade(-10,-13,70,23);sprite(0,-10,0,125)
 for(let j=0;j<2;j++){let a=49+j*18;puff(a,-20+9*j,13,12,'#ffc844','#c17621');oval(a,-20+9*j,7,7,'#eb9829');oval(a,-21+9*j,4,4,'#ffd250')}
 }else{
 sprite(6,-44,-8,86);sprite(6,-23,-24,67)
 for(let u of [3,65]){line(u,-8,u,-42,7,'#835833');line(u-1,-9,u-1,-42,3,'#f1be74')}
 for(let j=0;j<11;j++)line(5+6*j,-42,17+6*j,-70,8,j%2?'#ecf2ca':'#30978f')
 for(let i=0;i<5;i++)line(16+i*7,-18,18+i*7,-29,6,'#edc450')
 }
 line(-85,-8,-57,5,14,'#61391c');line(-85,-12,-57,1,13,'#c38b54');line(-85,-14,-57,-1,7,'#79daed')
 c.restore()
}
const colors9=['Rouge ferme','Bleu du lac','Vert sauge']
function style9(){
 return '<h3>Maison de la ferme</h3><div class="tabs">'+colors9.map((n,i)=>'<button class="'+(s.style9===i?'current':'')+'" onclick="s.style9='+i+';revision++;change(\'\')">'+n+'</button>').join('')+'</div><h3>Clôtures des chemins</h3><div class="tabs">'+['Bois','Blanc','Haie fleurie'].map((n,i)=>'<button class="'+(s.fence9===i?'current':'')+'" onclick="s.fence9='+i+';revision++;change(\'\')">'+n+'</button>').join('')+'</div><h3>Rénovations</h3><small>Les niveaux ajoutent des jardinières puis un fanion. Le chantier dure 12 secondes.</small>'+items.filter(o=>o[2]===0||isShop(o[2])).map(o=>{
 let k=o[2],level=o[6]||1,price=level*30
 return '<div class="row">'+(k===0?'Maison':shops[shopIndex(k)])+' · niv. '+level+btn(left(o[7]||0)?'En chantier':level>=3?'Terminé':'Améliorer · '+price,'upgrade9('+k+')',!!left(o[7]||0)||level>=3||s.money<price)+'</div>'
 }).join('')
}
function upgrade9(k){
 let o=built(k),level=o[6]||1
 if(level>=3||s.money<30*level||left(o[7]||0))return
 s.money-=30*level;o[6]=level+1;o[7]=Date.now()+12000;revision++;closePanel()
 ;[X,Y]=world(o);change('Rénovation en cours · 12 s',5)
}
function detail9(o,x,y){
 let big=o[2]===0,w=big?96:54,h=big?141:90
 if(o[6]>=2&&!left(o[7]||0)){
 for(let i=0;i<2;i++){
 let u=x-w*.64+i*19,v=y+(big?27:16)+i*8
 line(u-9,v-4,u+9,v+4,10,'#8e4727');line(u-9,v-7,u+9,v+1,4,'#f4af63')
 for(let j=0;j<5;j++){let a=u-8+4*j,d=v-10+2*j;oval(a,d,5,5,'#588931');oval(a,d-4,3,3,j%2?'#fff5b4':'#ff5381')}
 }
 if(o[6]>=3){let u=x+w*.43;line(u,y-h+26,u,y-h-25,3,'#71431f');poly7('#db3a37',[u,y-h-25],[u+34,y-h-17],[u,y-h-7]);oval(u,y-h-26,3,3,'#ffc953')}
 }
}
function construction9(o){
 let [x,y]=world(o),w=o[2]===0?95:52,h=o[2]===0?120:82
 for(let i of [-1,0,1]){let u=x+w*i;line(u,y+25,u,y-h,6,'#6e391c');line(u-1,y+24,u-1,y-h,3,'#efb36c')}
 for(let j=0;j<3;j++){let v=y+16-j*h*.43;line(x-w,v,x+w,v,7,'#7c3d20');line(x-w,v-2,x+w,v-2,4,'#ffc673');line(x-w,v,x,v-h*.43,3,'#b16d3e')}
 label(x,y-h-23,'Travaux · '+left(o[7])+' s')
}
function customRail9(x,y,dx){
 if(!s.fence9){rail(x-dx/2,y-14,dx,28);post(x-dx/2,y-14);post(x+dx/2,y+14);return}
 for(let i=0;i<=8;i++){
 let u=x-dx/2+i*dx/8,v=y-14+i*3.5
 if(s.fence9===1){line(u,v,u,v-20,6,'#967041');line(u,v-1,u,v-21,5,'#fff6da');oval(u,v-21,2.8,2,'#fffde6')}
 else{puff(u,v-6,9,10,'#93c434','#407526');oval(u,v-10,3,3,i%2?'#f77989':'#fffad1')}
 }
 if(s.fence9===1)line(x-dx/2,y-23,x+dx/2,y+5,3,'#e1c59b')
}
function road9(){
 let routes=[]
 for(let [key,id] of Object.entries(s.tiles)){
 if(id!==1)continue
 let [i,j]=key.split(',').map(Number),[x,y]=iso(i,j)
 let near=[[1,0],[-1,0],[0,1],[0,-1]].filter(([a,d])=>s.tiles[[i+a,j+d]]===1).map(([a,d])=>iso(a/2,d/2))
 routes.push({x,y,near})
 }
 for(let [w,color] of [[36,'#b88442'],[32,'#f2c87e']])for(let {x,y,near} of routes){
 c.lineWidth=w;c.lineCap='round';c.strokeStyle=color
 if(near.length===2){let [a,b]=near;c.beginPath();c.moveTo(x+a[0],y+a[1]);c.quadraticCurveTo(x,y,x+b[0],y+b[1]);c.stroke()}
 else if(!near.length)oval(x,y,w*.65,w*.46,color)
 else for(let [u,v] of near)line(x,y,x+u,y+v,w,color)
 }
 for(let {x,y} of routes)for(let l=0;l<5;l++)oval(x+rand(l,x)*21-10,y+rand(l,y)*11-5,2.6,1.3,l%2?'#fff3b5':'#d99e58')
}
let perfStart9=0,frames9=0
function extras9(ms){
 dock10()
 if(s.fps9){if(!perfStart9)perfStart9=ms;frames9++;if(ms-perfStart9>700){$('fps9').textContent=Math.round(1000*frames9/(ms-perfStart9))+' FPS';frames9=0;perfStart9=ms}}
 if(!tool)for(let o of items)if(o[7]&&left(o[7]))construction9(o)
 west9()
}
function counter9(){
 s.fps9=!s.fps9;$('fps9').hidden=!s.fps9;frames9=0;perfStart9=performance.now();change('')
}
$('fps9').hidden=!s.fps9
function sun9(){
 if(s.light||night()>.58)return
 let side=s.climate==='auto'?Math.sin(Date.now()/720000*2*Math.PI):.55
 for(let o of items){
 let [x,y]=world(o),k=o[2]
 if(!inView9(x,y,200)||k===8||k===6)continue
 let w=k===0?105:k===4||k===5?42:k>=21&&!isShop(k)?28:56
 shade(x+w*.45*side,y+6,w*1.3,w*.42,.29)
 }
}
function garden9(k,x,y,flip){
 c.save();c.translate(x,y);if(flip)c.scale(-1,1);shade(0,0,45,15,.65)
 if(k===25){
 for(let j of [-1,1]){line(j*21,2,j*21,-49,7,'#84552c');line(j*21,1,j*21,-49,4,'#ffe4b2')}
 for(let i=0;i<15;i++){let a=Math.PI*i/14,u=21*Math.cos(a),v=-48-20*Math.sin(a);puff(u,v,8,7,'#8dc639','#3d791e');oval(u-2,v-2,4,4,i%2?'#ff8b89':'#fff8e0');oval(u-2,v-2,1.5,1.5,'#ffb624')}
 }else{
 for(let i of [-1,1]){line(0,1,i*18,-48,5,'#955025');line(i*18,-47,i*18,-13,4,'#824624');puff(i*18,-16,10,12,'#ffc752','#bc4b20');line(i*18-6,-27,i*18+6,-27,4,'#75401a')}
 line(0,1,0,-59,6,'#824624');puff(0,-60,5,5,'#e99831','#944a18')
 }
 c.restore()
}
// Cache the siding palette, retaining warm hay, the roof and the stone floor.
const siding9=[]
function house9(x,y,w,flip){
 let src=imgs[0],style=s.style9
 if(!siding9[style]){
 let layer=document.createElement('canvas')
 layer.width=src.naturalWidth;layer.height=src.naturalHeight
 let paint=layer.getContext('2d')
 paint.drawImage(src,0,0)
 let data=paint.getImageData(0,0,layer.width,layer.height),p=data.data
 for(let i=0;i<p.length;i+=4){
 let r=p[i],g=p[i+1],b=p[i+2]
 if(!p[i+3]||r-g<17||g-b>(r-g)*.52||b>g+15)continue
 let a=clamp((r-g-17)/35,0,1),v=r-g
 let color=style===1?[g*.93,g+v*.56,g+v*1.04]:[g+v*.32,g+v*.81,g+v*.4]
 for(let j=0;j<3;j++)p[i+j]=p[i+j]*(1-a)+color[j]*a
 }
 paint.putImageData(data,0,0);siding9[style]=layer
 }
 let h=w*src.naturalHeight/src.naturalWidth
 c.save();c.translate(x,y);if(flip)c.scale(-1,1);c.drawImage(siding9[style],-w/2,-h,w,h);c.restore();return h
}
