// V42 · défis de la semaine : trois objectifs qui changent chaque lundi, un décor exclusif à gagner.
// Chargé après tuto41.js (utilise deco28, art28, icon28, progress, takeLot, dailyBoard, taskHUD) et avant cloud18.js.
// Sauvegarde : s.defi42={w,l,n:[a,b,c],got}, s.won42 (masque des décors gagnés), s.weeks42 (semaines réussies). Que des entiers.

// ---------- Décors exclusifs (kinds 77 à 80, jamais en boutique) ----------
Object.assign(deco28,{
 77:{n:'Coupe du Pré',fee:0,lvl:1,ch:8,h:84,defi:1},
 78:{n:'Ruche fleurie',fee:0,lvl:1,ch:8,h:62,defi:1},
 79:{n:'Petite montgolfière',fee:0,lvl:1,ch:8,h:118,defi:1},
 80:{n:'Arc-en-ciel fleuri',fee:0,lvl:1,ch:8,h:72,defi:1}
})
Object.assign(art28,{
 77(tt){ // Coupe du Pré
  shade(0,3,26,9)
  pg28('#b9b2a6',[[-20,0],[20,0],[16,-14],[-16,-14]]);rr28(-17,-20,34,7,2,'#d7d0c3')
  rr28(-11,-30,22,10,2,'#7a4a26');rr28(-7,-27,14,4,1,'#ffd75e','#9a6a10',1)
  rr28(-3,-44,6,14,2,'#f2b822','#9a6a10')
  c.beginPath();c.moveTo(-17,-78);c.lineTo(17,-78);c.quadraticCurveTo(16,-48,0,-46);c.quadraticCurveTo(-16,-48,-17,-78);c.closePath()
  let g=c.createLinearGradient(-17,0,17,0);g.addColorStop(0,'#ffe680');g.addColorStop(.45,'#ffc83a');g.addColorStop(1,'#d99512')
  c.fillStyle=g;c.fill();c.lineWidth=1.4;c.strokeStyle='#9a6a10';c.stroke()
  c.lineWidth=3;c.strokeStyle='#f2b822';c.beginPath();c.arc(-18,-66,7,1.2,4.6,false);c.stroke();c.beginPath();c.arc(18,-66,7,-1.4,1.9,false);c.stroke()
  el28(0,-78,17,3.5,'#ffe9a0','#9a6a10',1)
  bloom28(0,-62,'#ff6b8a',4)
  let sp=.5+.5*Math.sin(tt*2.4)
  c.save();c.globalAlpha=.4+.6*sp;pg28('#ffffff',[[-10,-72],[-8,-68],[-4,-67],[-8,-65],[-10,-61],[-11,-65],[-15,-67],[-11,-68]],0);c.restore()
  bloom28(-17,-7,'#ffffff',3);bloom28(15,-6,'#b48cff',3)
 },
 78(tt){ // Ruche fleurie
  shade(0,3,26,9)
  rr28(-20,-8,40,8,2,'#9a6034')
  let rows=[[-6,17],[-15,18],[-24,16],[-33,13],[-41,9]]
  for(let [y,w] of rows)rr28(-w,y-9,w*2,10,5,'#f2c14e','#9a6a10')
  el28(0,-50,6,4,'#e3a83a','#9a6a10',1)
  el28(0,-14,6,5,'#4b2a14',0)
  leafy28(-22,-6,8,5);leafy28(21,-5,7,4)
  bloom28(-24,-10,'#ff6b8a',3.4);bloom28(22,-9,'#ffffff',3.2);bloom28(-14,-45,'#b48cff',3)
  for(let i=0;i<3;i++){let a=tt*2.2+i*2.1,x=Math.cos(a)*(20+i*4),y=-34+Math.sin(a*1.6)*10-i*6
   el28(x,y,3,2.3,'#ffd23f','#2b2b33',.8);line(x-1,y-2.3,x-1,y+2.3,1,'#2b2b33');c.save();c.globalAlpha=.7;oval(x-1,y-4,2.4,1.6,'#ffffff');c.restore()}
 },
 79(tt){ // Petite montgolfière
  shade(0,3,22,8)
  let b=Math.sin(tt*1.3)*3
  rr28(-14,-6,28,6,2,'#9a6034');line(-10,-6,-10,-2,2,'#7a4a26');line(10,-6,10,-2,2,'#7a4a26')
  line(-8,-6,-9,-44+b,1,'#8a6a4a');line(8,-6,9,-44+b,1,'#8a6a4a')
  rr28(-8,-44+b,16,11,2,'#b07a46');line(-8,-40+b,8,-40+b,1,'#7a4a26')
  line(-7,-44+b,-12,-58+b,1,'#5b3a24');line(7,-44+b,12,-58+b,1,'#5b3a24')
  let env=()=>{c.beginPath();c.moveTo(-12,-58+b);c.bezierCurveTo(-34,-72+b,-30,-116+b,0,-117+b);c.bezierCurveTo(30,-116+b,34,-72+b,12,-58+b);c.closePath()}
  let cols=['#ff6b6b','#ffd23f','#6fb7e8','#9ad552','#b48cff','#ff9f43','#ff6b6b']
  c.save();env();c.clip();for(let i=0;i<7;i++){c.fillStyle=cols[i];c.fillRect(-28+i*8,-120+b,8,64)}
  c.fillStyle='rgba(0,0,0,.12)';c.fillRect(8,-120+b,22,64);c.restore()
  env();c.lineWidth=1.6;c.strokeStyle=INK28;c.stroke()
  c.save();c.globalAlpha=.35;el28(-10,-98+b,5,9,'#ffffff',0);c.restore()
  rr28(-12,-60+b,24,4,2,'#d9534f',INK28,1)
 },
 80(tt){ // Arc-en-ciel fleuri
  shade(0,3,34,10)
  let cols=['#ff6b6b','#ff9f43','#ffd23f','#9ad552','#6fb7e8','#b48cff']
  for(let i=0;i<6;i++){c.beginPath();c.arc(0,-14,32-i*4,Math.PI,0);c.lineWidth=4.4;c.strokeStyle=cols[i];c.stroke()}
  c.lineWidth=1.2;c.strokeStyle=INK28;c.beginPath();c.arc(0,-14,34.2,Math.PI,0);c.stroke();c.beginPath();c.arc(0,-14,9.8,Math.PI,0);c.stroke()
  for(let x of [-24,24]){puff(x,-10,13,9,'#ffffff','#a9c4dc');bloom28(x-5,-12,'#ff6b8a',3);bloom28(x+5,-6,'#ffd23f',2.6)}
  let sp=.5+.5*Math.sin(tt*2)
  c.save();c.globalAlpha=sp;pg28('#fff6c4',[[0,-58],[2,-53],[7,-52],[2,-50],[0,-45],[-2,-50],[-7,-52],[-2,-53]],0);c.restore()
 }
})
const ex42=[77,78,79,80]

// La boutique ne vend pas les décors de défi.
const cards0_42=cards28
cards28=function(){return cards0_42().filter(r=>!deco28[+String(r[0]).slice(4)]?.defi)}

// ---------- Semaine (du lundi 0 h au dimanche 24 h, heure locale) ----------
function day42(at=Date.now()){return Math.floor((at-new Date(at).getTimezoneOffset()*6e4)/864e5)}
function week42(at=Date.now()){return Math.floor((day42(at)+3)/7)}
function weekEnd42(w=week42()){let d=(w+1)*7-3,probe=d*864e5;return probe+new Date(probe).getTimezoneOffset()*6e4}

// Trois familles : champs, ventes, ateliers. La semaine choisit un défi dans chacune.
const pool42=[
 [['harvest','Récolter des parcelles','🌾',l=>40+5*l],['sow','Semer des parcelles','🌱',l=>40+5*l]],
 [['sell','Vendre des produits','🪙',l=>50+6*l],['order','Livrer des commandes','📦',l=>8+Math.round(l/2)]],
 [['make','Terminer des fabrications','⚙️',l=>12+2*l],['egg','Ramasser des œufs','🥚',l=>16+2*l]]
]
function goals42(d=s.defi42){return pool42.map((f,i)=>f[(d.w>>i)&1])}
function target42(g,d=s.defi42){return g[3](Math.min(40,Math.max(1,d.l)))}
function init42(){
 let w=week42()
 if(!s.defi42||s.defi42.w!==w)s.defi42={w,l:levelNow(),n:[0,0,0],got:0}
 s.won42??=0;s.weeks42??=0
 return s.defi42
}
function prize42(d=s.defi42){return ex42[d.w%4]}
function done42(d=init42()){return goals42(d).every((g,i)=>d.n[i]>=target42(g,d))}
function ready42(){let d=init42();return !d.got&&done42(d)}

function add42(event,n){
 let d=init42()
 goals42(d).forEach((g,i)=>{if(g[0]!==event)return
  let need=target42(g,d),was=d.n[i];d.n[i]=Math.min(need,was+Math.max(0,Math.round(n)))
  if(was<need&&d.n[i]>=need){note('🏆 Défi de la semaine réussi : '+g[1]+(done42(d)&&!d.got?' · ton décor exclusif t\'attend dans Quêtes !':''));if(typeof jingle40==='function')jingle40([67,72,76,79],.08)}
 })
}
const progress0_42=progress
progress=function(event,n=1){progress0_42(event,n);add42(event,n)}
const takeLot0_42=takeLot
takeLot=function(m){let was=s.milestones[1];let r=takeLot0_42.apply(this,arguments);if(s.milestones[1]>was)add42('make',s.milestones[1]-was);return r}

function claim42(){
 let d=init42();if(d.got||!done42(d))return
 let k=prize42(d),coins=120+10*Math.min(40,d.l)
 d.got=1;s.weeks42++;s.won42|=1<<(k-77)
 s.bag.push([0,0,k]);s.money+=coins
 closePanel();change('🏆 '+deco28[k].n+' rangé dans la réserve · +'+coins+' pièces · +40 XP',40)
 if(typeof jingle40==='function')jingle40([67,71,74,79,0,76,79,83],.1)
 try{burst(...world(items.find(o=>o[2]===0)))}catch(e){}
}

function left42(){
 let ms=Math.max(0,weekEnd42(init42().w)-Date.now()),h=Math.floor(ms/36e5),j=Math.floor(h/24)
 return j?j+' j '+(h%24)+' h':h?h+' h '+Math.floor(ms/6e4)%60+' min':Math.max(1,Math.floor(ms/6e4))+' min'
}
function board42(){
 let d=init42(),k=prize42(d),all=done42(d)
 let rows=goals42(d).map((g,i)=>{let need=target42(g,d),n=d.n[i],p=Math.round(100*n/need)
  return '<div class="row42'+(n>=need?' ok42':'')+'"><span>'+g[2]+'</span><div><b>'+g[1]+'</b><i><em style="width:'+p+'%"></em></i></div><strong>'+(n>=need?'✓':n+' / '+need)+'</strong></div>'}).join('')
 let shelf=ex42.map(e=>'<img class="'+(s.won42&1<<(e-77)?'':'no42')+(e===k?' now42':'')+'" src="'+icon28(e)+'" alt="'+deco28[e].n+'" title="'+deco28[e].n+'">').join('')
 return '<div class="mission defi42"><b>🏆 Défis de la semaine</b><small class="left42">Nouveaux défis dans '+left42()+'</small>'+rows+
  '<div class="prize42"><img src="'+icon28(k)+'" alt=""><div><b>'+deco28[k].n+'</b><small>Décor exclusif · ✨'+deco28[k].ch+' charme · introuvable en boutique</small></div></div>'+
  btn(d.got?'Décor reçu ✓ · reviens lundi':all?'Recevoir le décor exclusif':'Réussis les 3 défis pour le gagner','claim42()',d.got||!all)+
  '<div class="shelf42"><small>Ma vitrine · '+s.weeks42+' semaine'+(s.weeks42>1?'s':'')+' réussie'+(s.weeks42>1?'s':'')+'</small>'+shelf+'</div></div>'
}
const dailyBoard0_42=dailyBoard
dailyBoard=function(){return dailyBoard0_42()+board42()}

// Pastille sur le bouton Quêtes quand le décor est à récupérer.
const taskHUD0_42=taskHUD
taskHUD=function(){let r=taskHUD0_42.apply(this,arguments);let q=$('quest');if(q&&ready42()&&!q.querySelector('.badge42'))q.insertAdjacentHTML('beforeend','<b class="badge badge42">🏆</b>');return r}

init42()
document.head.insertAdjacentHTML('beforeend',`<style>
.defi42{background:linear-gradient(#fff9e6,#ffefc2);border:2px solid #e9b949}
.defi42 .left42{display:block;margin:-2px 0 6px;opacity:.75;font-size:13px}
.row42{display:flex;align-items:center;gap:8px;margin:6px 0}
.row42>span{font-size:22px;width:28px;text-align:center}
.row42>div{flex:1;min-width:0}.row42 b{display:block;font-size:14px}
.row42 i{display:block;height:9px;border-radius:6px;background:#ead9b0;overflow:hidden;margin-top:3px}
.row42 em{display:block;height:100%;border-radius:6px;background:linear-gradient(90deg,#8fd14f,#4fae3a)}
.row42 strong{min-width:64px;text-align:right}.ok42 strong{color:#3c8a2a;font-size:18px}
.prize42{display:flex;align-items:center;gap:10px;margin:8px 0;padding:6px 10px;border-radius:14px;background:#fffdf3;border:2px dashed #e0b44a}
.prize42 img{width:56px;height:56px}.prize42 small{display:block;opacity:.8}
.shelf42{margin-top:8px;text-align:center}.shelf42 small{display:block;opacity:.75;margin-bottom:2px}
.shelf42 img{width:44px;height:44px;margin:0 3px;border-radius:10px;background:#fff8dc}
.shelf42 .no42{filter:grayscale(1) brightness(1.3);opacity:.45}.shelf42 .now42{outline:2px solid #e9b949}
</style>`)
