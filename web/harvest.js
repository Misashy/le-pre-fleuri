// Machines work only on neighboring field tiles. Every pass uses the manual crop rules.
s.engine14??=0
let run14=null,pinching14=false,mid14,activeSeed14=0
const plants14=[0,1,2,12,13],field14=()=>items.filter(o=>o[2]===8)
function needed14(o,harvest){
 let p=s.plots[o[3]]
 return harvest?p&&!left(p.end):!p
}
function garage14(){
 let fields=field14(),ready=fields.filter(o=>needed14(o,true)).length,empty=fields.filter(o=>needed14(o,false)).length
 let price=45+45*s.engine14,id=activeSeed14,room=s.caps[0]-used(0)
 return '<div class="fleet14"><div class="line"><canvas class="model14" width="188" height="126"></canvas><div>Moissonneuse<small>'+cases14(ready,'mûre')+' · '+room+' places au silo</small></div></div>'+btn(room<2?'Libérer le silo':'Moissonner',room<2?"panel('stock')":'launch14(true)',room>=2&&!ready)+'</div>'+
 '<div class="fleet14"><div class="line"><canvas class="model14" width="188" height="126"></canvas><div>Tracteur et semoir<small>'+cases14(empty,'libre')+' · '+names[id]+'</small></div></div>'+
 '<div class="tabs">'+plants14.map(k=>'<button class="'+(k===id?'current':'')+'" onclick="activeSeed14='+k+';panel(\'garage14\')" aria-label="'+names[k]+'">'+product(k)+'<small>'+s.stock[k]+'</small></button>').join('')+'</div><small>Par case, 1 '+names[id].toLowerCase()+' du silo, puis '+(cost[id]?cost[id]+' pièces':'semis gratuit')+'.</small>'+btn('Semer · '+names[id],'launch14(false)',!empty||(!s.stock[id]&&s.money<cost[id]))+'</div>'+
 '<small>Touche la parcelle de départ. La machine parcourt les champs reliés par un côté. Tu peux arrêter le passage à tout moment.</small><div class="row"><div>Moteur · niv. '+(s.engine14+1)+'<small>'+[100,135,175][s.engine14]+' % de vitesse</small></div>'+(s.engine14<2?btn('Améliorer · '+price+' pièces','motor14()',s.money<price):'Maximum')+'</div>'
}
function motor14(){
 let price=45+45*s.engine14
 if(s.money<price||s.engine14>=2)return
 s.money-=price;s.engine14++;change('Moteur amélioré')
}
function launch14(h){
 if(run14||brush)return
 let fields=field14().filter(o=>needed14(o,h))
 if(!fields.length)return
 edit('machine14');glide11=zoom13=null
 let [u,v]=world(fields[0]);if(Math.abs(u-X)>W*.34/z||Math.abs(v-Y)>H*.28/z){X=u;Y=v}
 run14={h,id:activeSeed14,count:0,fields}
 $('editing').innerHTML=(h?'Touche une culture mûre':'Touche un champ vide')+btn('Tout le secteur','route14(run14.fields[0])')+btn('Annuler','stop14()')
}
function route14(first){
 let r=run14
 if(!r||r.path)return
 if(!first||!needed14(first,r.h))return note(r.h?'Choisis une culture mûre':'Choisis une case vide')
 let map=new Map(field14().map(o=>[o[0]+','+o[1],o])),visited=new Set([first]),queue=[first],path=[first],parent=new Map(),direction=1
 // Spanning tree and return paths keep the wheels on connected ground.
 while(queue.length){
  let o=queue.at(-1),next
  for(let [di,dj] of [[direction,0],[-direction,0],[0,1],[0,-1]]){
   let a=map.get((o[0]+di)+','+(o[1]+dj))
   if(a&&!visited.has(a)){next=a;direction=di||-direction;break}
  }
  if(next){queue.push(next);visited.add(next);parent.set(next,o);path.push(next)}
  else{queue.pop();if(queue.length)path.push(parent.get(o))}
 }
 let jobs=new Set(path.filter(o=>needed14(o,r.h)))
 while(!jobs.has(path.at(-1)))path.pop()
 Object.assign(r,{path,jobs,total:jobs.size,index:0,last:t,progress:0})
 X=world(first)[0];Y=world(first)[1];z=Math.max(z,Math.min(1.18,W/340,H/290))
 $('editing').innerHTML='<span id="pace14"></span>'+btn('Arrêter','stop14()')
 $('pace14').textContent='Départ · '+r.total+' cases'
}
function stop14(msg){
 let r=run14;if(!r)return
 run14=null;edit('')
 if(msg||r.count)note((msg?msg+' · ':'')+(r.h?'Récolte · +'+2*r.count+' au silo':r.count+' semis'))
}
function runStep14(){
 let r=run14
 if(!r?.path)return
 if(!r.free&&pts.size===0){
  let [u,v]=world(r.path[r.index]),edgeX=Math.max(0,W*.38/z-42),edgeY=Math.max(0,H*.32/z-42)
  X+=(u-X-clamp(u-X,-edgeX,edgeX))*.12
  Y+=(v-Y-clamp(v-Y,-edgeY,edgeY))*.12
 }
 r.progress+=Math.min(.1,t-r.last)*[1.45,1.96,2.54][s.engine14];r.last=t
 if(r.progress<1)return
 let o=r.path[r.index]
 if(r.jobs.delete(o)&&needed14(o,r.h)){
  let prev=seed;seed=r.id;brush={harvest:r.h,count:0,seen:new Set()}
  let [u,v]=world(o)
  paint((u-X)*z+W/2,(v-Y)*z+H/2)
  let {count,warning}=brush
  seed=prev;finish();worker13=null;$('toast').hidden=true
  if(!count)return stop14(warning)
  r.count++;$('pace14').textContent=(r.h?'Moisson':'Semis')+' · '+r.count+' / '+r.total
 }
 r.index++;r.progress-=1
 if(r.index===r.path.length||!r.jobs.size){render();stop14('Passage terminé')}
}
function drawRun14(){
 let r=run14;if(!r)return
 if(!r.path){
  for(let o of r.fields){let [u,v]=world(o);if(inView9(u,v,60))diamond(u,v,.91,'#edff7444','#ffffc3')}
  return
 }
 let a=r.path[Math.max(0,r.index-1)],b=r.path[r.index],d=r.index?a:b,e=r.index?b:r.path[1]||b
 let [u,v]=world(a),[x,y]=world(b),[i,j]=world(d),[k,l]=world(e),f=r.progress
 x=u+(x-u)*f;y=v+(y-v)*f
 if(!inView9(x,y,160))return
 let heading=k<i?-1:1,tilt=l<j?-1:1
 let before=r.path[r.index-2],amount=1
 if(before){
  let [px,py]=world(before),turn=clamp(f*3,0,1)
  if((i<px?-1:1)!==heading){
   amount=1-.46*Math.sin(Math.PI*turn)
   if(turn<.5)heading=-heading
  }
  tilt=tilt*turn+(j<py?-1:1)*(1-turn)
 }
 c.save();c.translate(x,y);c.scale(heading*.89*amount,.89)
 if(!s.light)for(let m=0;m<5;m++){let h=(t*1.7+m/5)%1;oval(-16-26*h,-2-h*10+m,4+h*5,3+h*3,'rgba(249,217,154,'+(.45-.45*h)+')')}
 vehicle14(r.h,t*8,r.count,tilt)
 c.restore()
 let pos=f<.5?a:b
 if(r.maskTile!==pos&&r.layers){
  let [u,v]=world(pos)
  r.maskTile=pos
  r.mask=cutout(u-90,v-74,180,118,v+7,r.layers)
 }
 r.mask?.()
}
function vehicle14(h,a,load,dir=1){
 const dark='#3a3030',body=h?'#ed9f23':'#278a68',lit=h?'#ffdc50':'#7ccc62',rim=h?'#ba5621':'#176052'
 function wheel(x,y,r){
  c.save();c.translate(x,y);c.scale(.87,1)
  oval(-2,1,r+1,r+1,'#211d26');oval(0,0,r,r,'#49444a')
  for(let i=0;i<10;i++){let p=a+i*.628;line(Math.cos(p)*r*.8,Math.sin(p)*r*.8,Math.cos(p+.12)*r,Math.sin(p+.12)*r,2,dark)}
  oval(0,0,r*.58,r*.58,'#ffb334');oval(0,0,r*.3,r*.3,'#ba4724');oval(Math.cos(a)*2,Math.sin(a)*2,1.5,1.5,'#fff0bb');c.restore()
 }
 let box=(x,y,w,b,col,top,edge)=>{
  poly7(edge,[x,y],[x+w,y],[x+w,y+b],[x,y+b])
  poly7(col,[x,y],[x+w,y],[x+w,y+b-2],[x,y+b-2])
  poly7(top,[x,y],[x+8,y-5],[x+w+8,y-5],[x+w,y])
  poly7(edge,[x+w,y],[x+w+8,y-5],[x+w+8,y+b-5],[x+w,y+b])
 }
 shade(1,1,43,12,.66)
 c.save();c.transform(1,dir*.22,0,1,0,0)
 if(h){
  shade(-37,1,22,7,.6);line(-26,-6,-12,-6,3,dark)
  box(-51,-17,23,11,'#aa6234','#f4be71','#754324')
  for(let n=0;n<Math.min(12,load*3);n++)oval(-44+n%6*3,-19-2*Math.floor(n/6),3,2,'#ffd749')
  wheel(-41,-4,5);wheel(-32,-4,5)
 }
 wheel(22,-12,8)
 box(-20,-20,37,12,body,lit,rim)
 box(-16,-35,17,15,'#367186','#bff6ee','#25536b')
 poly7('#a8eff0',[-14,-33],[-3,-33],[-12,-23],[-14,-23])
 line(-7,-34,-7,-21,1.7,'#204b5a')
 box(-19,-38,22,4,'#ffedcd','#fffde8','#ab632f')
 box(2,-24,17,11,body,lit,rim)
 for(let m=0;m<3;m++)line(6+m*3,-21,6+m*3,-16,1.6,rim)
 line(15,-26,15,-36,3,dark);oval(15,-37,2.6,1.4,dark)
 oval(22,-20,2.4,2.4,'#fffdd3')
 wheel(-11,-9,11);wheel(15,-6,7)
 if(h){
  line(19,-8,28,-6,5,rim)
  for(let m=-3;m<=3;m++)line(29+m*3,-7-m*2,36+m*3,-4-m*2,2,'#ebc351')
  for(let m=0;m<4;m++){let p=a+m*1.57;line(20+4*Math.cos(p),-2+4*Math.sin(p),38+4*Math.cos(p),-14+4*Math.sin(p),2.3,'#cf4821')}
 }else{
  line(-16,-6,-28,-4,3,dark);box(-35,-15,9,8,'#ce4533','#ffba66','#932e26')
  for(let n=0;n<4;n++)line(-34+n*3,-7,-36+n*3,-1,2,'#513948')
 }
 c.restore()
}
function preview14(){
 let old=c
 try{document.querySelectorAll('.model14').forEach((el,i)=>{
  c=el.getContext('2d');c.translate(i?88:100,89);c.scale(1.85,1.85);vehicle14(!i,0,3)
 })}finally{c=old}
}
const young14=['veau','porcelet','agneau','chevreau','poulain']
function nurseryPen14(i){
 let a=s.herd[i],p=Math.ceil(animalPrice[i]*.6),name=young14[i]
 return (a.baby?'<div class="mission">Ton '+name+' grandit<progress max="120" value="'+(120-left(a.baby))+'"></progress><small>'+(left(a.baby)?left(a.baby)+' s avant l’âge adulte':'Ramasse la production pour l’intégrer au troupeau.')+'</small></div>':
 a.count>=(a.large?4:3)?'Enclos complet':
 btn('Accueillir un '+name+' · '+p+' pièces','baby14()',s.money<p)+'<small>Il grandit en 2 minutes et produira ensuite avec les adultes.</small>')+
 '<h3>Enclos</h3>'+switches13(['Bois','Sauge','Bleu'],a.tint||0,n=>'tint14('+n+')')+
 (a.large?'<small>Grand enclos · 4 places</small>':btn('Agrandir à 4 places · 65 pièces','bigger14()',s.money<65))
}
function bigger14(){
 let a=s.herd[penIndex(active)]
 if(a.large||s.money<65)return
 a.large=true;s.money-=65;revision++;change('')
}
function tint14(n){s.herd[penIndex(active)].tint=n;revision++;change('')}
function baby14(){
 let i=penIndex(active),a=s.herd[i],p=Math.ceil(animalPrice[i]*.6)
 if(a.baby||a.count>=(a.large?4:3)||s.money<p)return
 a.baby=Date.now()+120000;s.money-=p;closePanel();change('Bienvenue au '+young14[i]+' !')
}
function mature14(){
 for(let [i,a] of s.herd.entries())if(a.baby&&a.baby<=Date.now()&&!a.end){
  a.baby=0;a.count++;undo13=null;save()
  if(mode==='herd')panel(mode)
  else if(!mode&&!run14)note(herds[i]+' · un nouvel adulte !')
 }
}
function cases14(n,adj){return n+' case'+(n===1?'':'s')+' '+adj+(n===1?'':'s')}
