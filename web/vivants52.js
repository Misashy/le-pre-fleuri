// V52 · Animaux vivants.
//  - Touche un animal : il sautille, pousse son cri et des cœurs s'envolent (l'enclos s'ouvre comme avant).
//  - Siestes de jour : chacun s'allonge de temps en temps quelques secondes (petits « z »), jamais quand il mange
//    ou quand sa production est prête ; une caresse le réveille.
//  - Petits sauts de joie spontanés (désactivés en mode léger ou avec la réduction des animations).
// Rien n'est sauvegardé : aucune donnée nouvelle dans la partie.
const pets52={}
const calm52=()=>s.light||matchMedia('(prefers-reduced-motion: reduce)').matches
function off52(k,j,m){return rand(k*5+j,m)*97}
function nap52(k,j,feeding,info){
 if(feeding||info?.ready)return false
 let p=pets52[k*16+j];if(p&&t-p.at<10)return false
 let cycle=55+(k*7+j*11)%30
 return (t+off52(k,j,3))%cycle<8
}
function lift52(k,j,sleep){
 if(sleep)return 0
 let p=pets52[k*16+j],calm=calm52()
 if(p){let r=(t-p.at)/.9;if(r>=0&&r<1)return Math.abs(Math.sin(r*Math.PI*2))*(calm?3:13)*(1-r*.35)}
 if(calm)return 0
 let q=(t+off52(k,j,8))%(31+k*3+j*2)
 return q<.45?Math.sin(q/.45*Math.PI)*6:0
}
const cry52=[
 ()=>{tone13(210,150,0,.6,.05,'sawtooth');tone13(105,80,0,.6,.03,'triangle')}, // vache
 ()=>{for(let i=0;i<2;i++)tone13(190,110,i*.17,.13,.05,'square')}, // cochon
 ()=>{for(let i=0;i<5;i++)tone13(440-i*6,420-i*6,i*.06,.07,.035,'sawtooth')}, // mouton
 ()=>{for(let i=0;i<3;i++)tone13(950+i*80,1300,i*.09,.07,.04,'triangle')}, // poule
 ()=>{for(let i=0;i<6;i++)tone13(560,530,i*.05,.06,.03,'sawtooth')}, // chèvre
 ()=>{tone13(420,820,0,.25,.04,'sawtooth');tone13(780,360,.24,.35,.035,'sawtooth')} // cheval
]
function pet52(a){
 let p=pets52[a.pet];if(p&&t-p.at<.6)return false
 pets52[a.pet]={at:t}
 try{cry52[a.pet>>3]?.()}catch(e){}
 return true
}
function heart52(x,y,sc,alpha){
 c.save();c.translate(x,y);c.scale(sc,sc);c.globalAlpha=alpha
 c.fillStyle='#ff5d73';c.strokeStyle='#fff5cf';c.lineWidth=1.5
 c.beginPath();c.moveTo(0,7);c.bezierCurveTo(-17,-3,-5,-13,0,-6);c.bezierCurveTo(5,-13,17,-3,0,7);c.fill();c.stroke()
 oval(-4,-4,1.6,1,'#ffc1b8');c.restore()
}
const critter0_52=critter
critter=function(k,x,y,j,...rest){
 let n0=targets.length
 critter0_52(k,x,y,j,...rest)
 let key=k*16+j,p=pets52[key];if(!p)return
 let r=(t-p.at)/1.8;if(r>1||r<0){delete pets52[key];return}
 let a=targets[targets.length-1];if(targets.length===n0||!a||a.pet!==key)return
 for(let i=0;i<3;i++){
  let q=r*1.25-i*.14;if(q<=0||q>=1)continue
  heart52(a.x+(i-1)*11+Math.sin(q*6+i)*4,a.y-a.h-2-q*32,.45+.12*i,Math.sin(q*Math.PI))
 }
 let land=(t-p.at)/.9
 if(land>.45&&land<.75&&!calm52()){let f=(land-.45)/.3;c.save();c.globalAlpha=.5*(1-f);for(let m of [-1,1])oval(a.x+m*(10+f*12),a.y-1,4+f*4,2+f*1.5,'#e8d6a8');c.restore()}
}
const tap0_52=tap
tap=function(u,v){
 if(!tool&&!mode&&!viewing17&&typeof run14!=='undefined'&&!run14){
  let [x,y]=xy(u,v),a=targets.slice().reverse().find(a=>a.pet!=null&&Math.abs(a.x-x)<a.w/2+4&&y<a.y+6&&y>a.y-a.h-8)
  if(a)pet52(a)
 }
 return tap0_52(u,v)
}
