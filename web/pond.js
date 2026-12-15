const species10=[
 ['Truite','#4a8797','#d8f6df','Au centre',19,50],
 ['Carpe','#a45421','#ffcd57','À gauche',32,83],
 ['Perche','#426936','#c0e074','À droite',15,38],
 ['Koï dorée','#de6115','#fff5a1','Dans le cercle doré',28,64]
]
s.pond??={totals:[s.stock[21]||0,0,0,0],sizes:[0,0,0,0],orders:[0,0,0],prize:false}
let leap10=null
const haven10=()=>s.pond.totals.slice(0,3).every(n=>n>0)
const trophy10=()=>s.pond.totals.every(n=>n>0)
function fin10(i,phase){
 let [,dark,light]=species10[i]
 c.save();c.translate(-11,0);c.rotate(.42*Math.sin(phase))
 poly7(dark,[2,0],[-10,-7],[-7,0],[-10,7]);c.restore()
 poly7(dark,[-8,-4],[-5,-10],[4,-4])
 let g=c.createLinearGradient(0,-7,0,7);g.addColorStop(0,dark);g.addColorStop(.64,light);g.addColorStop(1,'#fffae2')
 oval(0,0,14,7,g);oval(8,-1,2.4,2.4,'#fff');oval(8,-1,1.4,1.5,'#301e16')
 for(let j=0;j<4;j++)oval(j*3-8,-2,1.1,i===2?3:1.1,i===0?'#c55735':dark)
 poly7(dark,[2,2],[-4,8],[-4,3])
}
function school10(){
 for(let i=0;i<6;i++){
 let k=i%3,angle=t*(.6+.06*i)+i*2.7,x=[0,-133,133][k]+Math.sin(angle)*41,y=22*Math.cos(angle*.79)+(k===2?(i<3?-33:3):i<3?-15:30)
 c.save();c.translate(x,y);c.scale(Math.cos(angle)>0?1:-1,1);c.globalAlpha=.78;fin10(k,angle*9);c.restore()
 }
 if(!hook9&&haven10()){
 let x=51,y=-52
 knot9(x,y,34,15,'#ffec81');knot9(x,y,35+3*Math.sin(t*4),18,'#fff5b4aa')
 c.save();c.translate(x+10*Math.sin(t*2),y);fin10(3,t*9);c.restore()
 }
 if(hook9){
 let a=hook9,rem=a.hit-Date.now(),f=clamp(1-rem/1200,0,1)
 if(f>0){
 c.save();c.globalAlpha=.35+f*.43;c.translate(a.x+(1-f)*63,a.y+6+9*Math.sin(f*3.14));c.scale(-1,1);fin10(a.kind,t*14);c.restore()
 }
 if(rem<0){let r=clamp(1+rem/3000,0,1);line(-54,145,54,145,9,'#583920');line(-54,145,-54+108*r,145,6,r>.3?'#b4ee51':'#ff9357')}
 }
 if(leap10){
 let a=leap10,f=(Date.now()-a.start)/1100
 if(f>=1){leap10=null;return}
 c.save();c.translate(a.x+(96-a.x)*f,a.y+(55-a.y)*f-145*Math.sin(Math.PI*f))
 c.rotate((f-.5)*2.1);c.scale(1+Math.sin(f*Math.PI),1+Math.sin(f*Math.PI));fin10(a.kind,t*18);c.restore()
 for(let j=0;j<10;j++)oval(a.x+(j-5)*10*f,a.y-190*f*(1-f)*rand(j,4),3*(1-f),5*(1-f),'#e0ffff')
 }
}
function land10(a){
 let i=a.kind,p=s.pond,r=species10[i],length=r[4]+Math.floor(Math.random()*(r[5]-r[4]+1))
 let record=p.sizes[i]>0&&length>p.sizes[i]
 p.sizes[i]=Math.max(length,p.sizes[i]);p.totals[i]++;s.stock[21+i]++
 leap10={...a,start:Date.now()};hook9=null
 change((record?'Record ! ':'')+r[0]+' · '+length+' cm · +'+(i===3?8:4)+' XP',i===3?8:4)
}
function icon10(i){
 let [,a,b]=species10[i]
 return '<svg viewBox="0 0 64 42" width="50" height="38" aria-hidden="true"><path fill="'+a+'" d="M22 22L2 7l4 14-4 14zM22 13l4-11 17 10z"/><ellipse cx="36" cy="21" rx="25" ry="14" fill="'+b+'" stroke="'+a+'" stroke-width="3"/><path fill="'+a+'" d="M37 24l-14 3 6 12z"/><circle cx="49" cy="18" r="5" fill="white"/><circle cx="50" cy="18" r="3" fill="#362316"/><g fill="'+a+'"><circle cx="21" cy="19" r="2"/><circle cx="28" cy="15" r="2"/><circle cx="35" cy="19" r="2"/></g></svg>'
}
function log10(){
 let p=s.pond
 return '<div class="mission">Lance ta ligne en touchant l’eau. Quand le flotteur plonge, touche à nouveau dans les 3 secondes.<small>'+ (haven10()?'Le cercle doré est apparu près de la cascade.':'Pêche les trois premières espèces pour faire apparaître le cercle doré.')+'</small></div>'+species10.map(([n,,,area],i)=>'<div class="row"><div class="line">'+icon10(i)+'<div>'+n+'<small>'+area+' · '+p.totals[i]+' prise'+(p.totals[i]>1?'s':'')+'</small></div></div><b>'+(p.sizes[i]?p.sizes[i]+' cm':'—')+'</b></div>').join('')+'<div class="bonus">'+btn(p.prize?'Collection récompensée':'4 espèces · 90 pièces et 20 XP','prize10()',!trophy10()||p.prize)+'</div>'+btn('Aller pêcher','travel(-2050,-245,1)')+' '+btn('Voir le village','travel(-2020,390,1)')
}
function prize10(){
 if(!trophy10()||s.pond.prize)return
 s.pond.prize=true;s.money+=90;closePanel();change('Collection complète · +90 pièces · +20 XP',20)
}
const requests10=[
 ['Lou · Le panier du pont',[[[21,1],[0,2]],[[22,1],[1,2]],[[23,1],[2,2]]]],
 ['Malo · La table du moulin',[[[0,4],[1,2]],[[3,2],[4,1]],[[12,2],[2,2]]]],
 ['Rose · Au verger',[[[14,2],[13,1]],[[13,2],[3,1]],[[14,2],[12,2]]]]
]
let dockState10=''
function dock10(){
 let d=!tool&&Y>990?'sea':!tool&&X< -1650&&Y> -620&&Y<710?(Y<85?'lake':'town'):'farm'
 if(d===dockState10)return
 dockState10=d
 if(d!=='lake')hook9=null
 document.body.classList.toggle('west10',d!=='farm')
 if(d==='sea'){$('dock10').innerHTML=btn('Cargaison',"panel('port')")+' '+btn('Village','travel(-2020,390,1)')+' '+btn('Ferme','centerFarm()');return}
 $('dock10').innerHTML=(d==='lake'?btn('Carnet',"panel('journal10')")+' '+btn('Village','travel(-2020,390,1)'):btn('Commerces',"panel('village')")+' '+btn('Pêche','travel(-2050,-245,1)'))+' '+btn('Paniers',"panel('orders10')")+' '+btn('Ferme','centerFarm()')
}
