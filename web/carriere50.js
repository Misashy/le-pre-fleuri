// V50 · La carrière.
// Un nouvel endroit (Explorer → Carrière), ouvert au niveau 6 après une remise en état.
// On y envoie des wagonnets en expédition (petit filon, galerie, grande veine) : au retour, des matériaux de chantier (mats18).
// La moitié du butin, au moins, est du matériau choisi ; le reste est au hasard. Les grandes veines peuvent rapporter une pépite d'or.
// Sauvegarde (entiers) : s.quarry50={on:0|1,carts:nb de wagonnets,pick:matériau visé,runs:expéditions,jobs:[[type,fin,matériau],…]}
const trips50=[
 {n:'Petit filon',lvl:6,min:10,coins:60,goods:[],loot:2},
 {n:'Galerie',lvl:9,min:30,coins:120,goods:[[9,1]],loot:4},
 {n:'Grande veine',lvl:13,min:120,coins:200,goods:[[43,1],[9,2]],loot:8,gold:.35}]
const open50={lvl:6,coins:500},cart50={lvl:15,coins:800}
function q50(){
 let q=s.quarry50
 if(!q||typeof q!=='object')q=s.quarry50={on:0,carts:2,pick:0,runs:0,jobs:[]}
 if(!Array.isArray(q.jobs))q.jobs=[]
 return q
}
q50()
function fmt50(sec){sec=Math.max(0,sec);let h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),x=sec%60;return h?h+' h '+String(m).padStart(2,'0'):m?m+' min '+String(x).padStart(2,'0'):x+' s'}
function repair50(){let q=q50();if(q.on||levelNow()<open50.lvl||s.money<open50.coins)return;s.money-=open50.coins;q.on=1;if(typeof jingle40==='function')jingle40([60,64,67,72],.1);change('⛏️ La carrière est remise en état !',20);panel('carr50')}
function moreCart50(){let q=q50();if(q.carts>=3||levelNow()<cart50.lvl||s.money<cart50.coins)return;s.money-=cart50.coins;q.carts=3;change('Un 3e wagonnet rejoint la carrière',10);panel('carr50')}
function aim50(i){q50().pick=i;panel('carr50')}
function can50(t){let q=q50(),r=trips50[t];return q.on&&levelNow()>=r.lvl&&q.jobs.length<q.carts&&s.money>=r.coins&&r.goods.every(([id,n])=>s.stock[id]>=n)}
function send50(t){
 if(!can50(t))return
 let q=q50(),r=trips50[t]
 s.money-=r.coins;for(let [id,n] of r.goods)s.stock[id]-=n
 q.jobs.push([t,Date.now()+r.min*60000,q.pick])
 if(typeof jingle40==='function')jingle40([55,59,62],.08)
 change('🚃 Wagonnet parti · '+r.n)
}
function loot50(t,pick){
 let r=trips50[t],got=[0,0,0,0,0,0],half=Math.ceil(r.loot/2)
 got[pick]+=half
 for(let k=half;k<r.loot;k++)got[Math.floor(Math.random()*6)]++
 return got
}
function back50(j){
 let q=q50(),job=q.jobs[j];if(!job||left(job[1]))return
 let [t,,pick]=job,got=loot50(t,pick),gold=0
 got.forEach((v,k)=>s.mats18[k]+=v)
 if(trips50[t].gold&&Math.random()<trips50[t].gold){gold=150+Math.floor(Math.random()*4)*50;s.money+=gold}
 q.jobs.splice(j,1);q.runs++
 if(typeof jingle40==='function')jingle40([67,71,74,79],.09)
 change('⛏️ Retour de la carrière · '+got.map((v,k)=>v?v+' '+mats18[k][1]:'').filter(Boolean).join(' ')+(gold?' · pépite d\'or : +'+gold+' pièces':''),5+t*10)
}
function backAll50(){let q=q50();for(let j=q.jobs.length-1;j>=0;j--)if(!left(q.jobs[j][1]))back50(j)}
function ready50(){return q50().jobs.filter(j=>!left(j[1])).length}
// Illustration de la carrière : falaise, rails, wagonnets (immobiles en mode calme).
function scene50(){
 let el=$('scene50');if(!el)return
 let g=el.getContext('2d'),W=el.width,H=el.height,q=q50(),now=Date.now(),calm=quiet172()
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);g.scale(W/360,H/150)
 let sky=g.createLinearGradient(0,0,0,150);sky.addColorStop(0,'#bfe8ff');sky.addColorStop(1,'#eaf8ff');g.fillStyle=sky;g.fillRect(0,0,360,150)
 // falaise
 g.beginPath();g.moveTo(0,150);g.lineTo(0,40);g.lineTo(40,22);g.lineTo(90,30);g.lineTo(130,12);g.lineTo(190,26);g.lineTo(240,18);g.lineTo(300,34);g.lineTo(360,28);g.lineTo(360,150);g.closePath()
 let rock=g.createLinearGradient(0,10,0,150);rock.addColorStop(0,'#c9b8a3');rock.addColorStop(1,'#8f7a66');g.fillStyle=rock;g.fill();g.strokeStyle='#5c4636';g.lineWidth=2.5;g.stroke()
 for(let i=0;i<14;i++){let x=rand(i,50)*360,y=40+rand(50,i)*70;g.beginPath();g.moveTo(x,y);g.lineTo(x+14,y+6);g.lineTo(x+6,y+14);g.strokeStyle='#7a6553';g.lineWidth=1.5;g.stroke()}
 // veines colorées
 let cols=['#c9773c','#b8462f','#8a6a3d','#6e4a2a','#d9b46a','#4f8fd6'];for(let i=0;i<9;i++){g.beginPath();g.ellipse(30+i*38,58+rand(i,7)*40,5,3,.4,0,7);g.fillStyle=cols[i%6];g.fill()}
 // entrée de galerie
 g.beginPath();g.moveTo(240,120);g.lineTo(240,78);g.quadraticCurveTo(270,58,300,78);g.lineTo(300,120);g.closePath();g.fillStyle='#2b1d14';g.fill()
 g.strokeStyle='#7a4a22';g.lineWidth=6;g.beginPath();g.moveTo(240,120);g.lineTo(240,78);g.lineTo(300,78);g.lineTo(300,120);g.stroke()
 // sol et rails
 g.fillStyle='#c9a46a';g.fillRect(0,118,360,32)
 g.strokeStyle='#6b4a2c';g.lineWidth=2;for(let x=6;x<360;x+=16){g.beginPath();g.moveTo(x,126);g.lineTo(x+8,136);g.stroke()}
 g.strokeStyle='#5d5d66';g.lineWidth=2.4;g.beginPath();g.moveTo(0,128);g.lineTo(300,128);g.moveTo(0,134);g.lineTo(300,134);g.stroke()
 if(!q.on){g.fillStyle='#7a4a22';g.fillRect(150,92,70,22);g.fillStyle='#fff3c4';g.font='900 11px Trebuchet MS';g.textAlign='center';g.fillText('FERMÉ',185,107);return}
 // wagonnets : en route vers la galerie, ou garés et pleins au retour
 for(let j=0;j<q.carts;j++){
  let job=q.jobs[j],x=30+j*62,full=false
  if(job){let tot=trips50[job[0]].min*60000,rest=job[1]-now;if(rest>0){let p=1-rest/tot;x=30+j*62+(250-j*62-30)*Math.min(1,p*1.2);if(p>.83)x=-100}else full=true}
  if(x<-50)continue
  let bob=calm?0:Math.sin(now/180+j)*.6
  g.save();g.translate(x,118+bob)
  g.fillStyle='#8a5a2b';g.strokeStyle='#4a2c12';g.lineWidth=2;g.beginPath();g.moveTo(-18,-18);g.lineTo(18,-18);g.lineTo(14,0);g.lineTo(-14,0);g.closePath();g.fill();g.stroke()
  if(full){for(let k=0;k<5;k++){g.beginPath();g.arc(-10+k*5,-20-(k%2)*3,4,0,7);g.fillStyle=cols[(k+j)%6];g.fill()}}
  for(let w of [-8,8]){g.beginPath();g.arc(w,3,4,0,7);g.fillStyle='#3d3d45';g.fill()}
  g.restore()
 }
}
const panel0_50=panel
panel=function(m){
 if(m!=='carr50')return panel0_50(m)
 panel0_50('gift');mode='carr50'
 let q=q50(),L=levelNow(),h='<button aria-label="Fermer" onclick="closePanel()" class="close wood">×</button><h2>⛏️ La carrière</h2><canvas id="scene50" width="720" height="300"></canvas>'
 if(!q.on){
  h+='<p class="lead50">Une vieille carrière dort derrière les collines. Remise en état, elle te fournira des matériaux de chantier pour agrandir le silo, la grange et améliorer tes ateliers.</p>'+
   (L<open50.lvl?'<p class="why50">🔒 Niveau '+open50.lvl+' requis</p>':btn('Remettre en état · '+open50.coins+' pièces','repair50()',s.money<open50.coins))
 }else{
  h+='<div class="mats50">'+mats18.map(([n,e],k)=>'<button class="mat50'+(q.pick===k?' on50':'')+'" onclick="aim50('+k+')" aria-pressed="'+(q.pick===k)+'"><span>'+e+'</span>'+n+'<small>'+s.mats18[k]+'</small></button>').join('')+'</div><small class="hint50">Matériau visé : au moins la moitié du butin.</small>'
  h+='<h3>Wagonnets · '+q.jobs.length+' / '+q.carts+'</h3><div class="jobs50">'+(q.jobs.length?q.jobs.map((j,k)=>{let r=left(j[1]);return '<div class="job50"><span>🚃</span><div><b>'+trips50[j[0]].n+'</b><small>'+mats18[j[2]][1]+' '+mats18[j[2]][0]+'</small></div>'+(r?'<strong data-end50="'+j[1]+'">'+fmt50(r)+'</strong>':btn('Décharger','back50('+k+');panel(\'carr50\')'))+'</div>'}).join(''):'<p class="lead50">Aucun wagonnet en route.</p>')+'</div>'
  if(ready50()>1)h+=btn('Tout décharger','backAll50();panel(\'carr50\')')
  h+='<h3>Expéditions</h3><div class="trips50">'+trips50.map((r,t)=>{
   let need=r.goods.map(([id,n])=>'<span class="need50'+(s.stock[id]>=n?'':' no50')+'">'+n+'× '+names[id]+'</span>').join('')
   return '<div class="trip50'+(L<r.lvl?' lock50':'')+'"><b>'+r.n+'</b><small>'+fmt50(r.min*60)+' · '+r.loot+' matériaux'+(r.gold?' · pépite possible':'')+'</small><div>'+r.coins+' pièces '+need+'</div>'+
    (L<r.lvl?'<p class="why50">🔒 Niveau '+r.lvl+'</p>':btn('Envoyer','send50('+t+');panel(\'carr50\')',!can50(t)))+'</div>'}).join('')+'</div>'
  if(q.carts<3)h+='<p class="more50">'+(L<cart50.lvl?'🔒 3e wagonnet au niveau '+cart50.lvl:btn('Acheter un 3e wagonnet · '+cart50.coins+' pièces','moreCart50()',s.money<cart50.coins))+'</p>'
  h+='<small class="runs50">'+q.runs+' expédition'+(q.runs>1?'s':'')+' réussie'+(q.runs>1?'s':'')+'</small>'
 }
 $('modal').innerHTML=h;scene50()
}
// Comptes à rebours et illustration vivante tant que le panneau est ouvert.
setInterval(()=>{
 if(mode!=='carr50')return
 let back=false
 document.querySelectorAll('[data-end50]').forEach(el=>{let r=left(+el.dataset.end50);if(r)el.textContent=fmt50(r);else back=true})
 if(back)panel('carr50');else scene50()
},1000)
// Bouton dans Explorer, avec pastille quand un wagonnet est rentré.
document.getElementById('explore172')?.insertAdjacentHTML('beforeend','<button id="quarry50" onclick="panel(\'carr50\')"><span>⛏️</span>Carrière</button>')
function badge50(){let n=ready50();for(let id of ['quarry50','explorer172']){let el=$(id);if(!el)continue;let b=el.querySelector('.badge50');if(n&&!b)el.insertAdjacentHTML('beforeend','<b class="badge badge50">⛏️</b>');else if(!n&&b)b.remove()}}
setInterval(badge50,5000);setTimeout(badge50,1500)
// Le résumé d'absence (V47) signale aussi les wagonnets rentrés.
if(typeof ready47==='function'){const ready0_50=ready47;ready47=function(){let r=ready0_50(),n=ready50();if(n)r.push(['⛏️',n+(n>1?' wagonnets rentrés':' wagonnet rentré')+' de la carrière']);return r}}
document.head.insertAdjacentHTML('beforeend',`<style>
#modal #scene50{position:static;inset:auto;touch-action:auto;cursor:default;width:100%;height:auto;aspect-ratio:12/5;border-radius:14px;border:2px solid #c9a46a;display:block;margin:4px 0 8px}
.lead50{margin:.2em 0 .6em}.why50{font-weight:700;color:#8a5a1e;margin:.3em 0}
.mats50{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.mat50{display:grid;justify-items:center;gap:1px;padding:6px 4px;min-height:44px;border-radius:12px;border:2px solid #e2cd9c;background:#fffaf0;font-weight:700;font-size:13px}
.mat50 span{font-size:22px}.mat50 small{opacity:.7}
.mat50.on50{background:linear-gradient(#fff3b0,#ffe07a);border-color:#e0a100;box-shadow:0 0 0 2px #ffd34d88}
.hint50,.runs50{display:block;opacity:.75;margin-top:4px}
.jobs50{display:grid;gap:6px}
.job50{display:flex;align-items:center;gap:10px;padding:6px 10px;border-radius:12px;background:#fff3dc}
.job50>span{font-size:24px}.job50>div{flex:1}.job50 b,.job50 small{display:block}.job50 strong{font-variant-numeric:tabular-nums}
.trips50{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:8px}
.trip50{display:grid;gap:4px;padding:8px 10px;border-radius:14px;background:#fffaf0;border:2px solid #e8d2a0;align-content:start}
.trip50.lock50{opacity:.65}.trip50 small{opacity:.75}
.need50{display:inline-block;margin-left:6px;padding:1px 6px;border-radius:8px;background:#e9f6dc}.need50.no50{background:#fde2dc}
.more50{margin:.6em 0 0}
</style>`)
