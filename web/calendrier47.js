// V47 · Résumé d'absence et calendrier de 7 jours.
// À ton retour (après 10 minutes ou plus), une fiche montre ce qui est prêt à la ferme.
// Chaque jour de connexion, un cadeau t'attend. Un jour manqué ne fait rien perdre : la série reprend où elle était.
// L'heure de départ est gardée à part (localStorage.preFleuri47), jamais en réécrivant la partie : un import suivi d'un rechargement reste intact.
// Sauvegarde : s.cal47={d:jour du dernier cadeau,n:cadeaux reçus}. Que des entiers.
const away47=10*60*1000
const gifts47=[
 {coins:50,txt:'50 pièces'},
 {mats:2,txt:'2 matériaux'},
 {coins:100,txt:'100 pièces'},
 {mats:3,txt:'3 matériaux'},
 {coins:150,xp:20,txt:'150 pièces · 20 XP'},
 {mats:5,txt:'5 matériaux'},
 {coins:300,xp:50,deco:1,txt:'300 pièces · 50 XP · une décoration'}]
const icons47=['🪙','🧰','💰','🧰','⭐','🧰','🎁']
if(!s.cal47||typeof s.cal47!=='object')s.cal47={d:0,n:0}
function seen47(){try{localStorage.preFleuri47=String(Date.now())}catch{}}
function last47(){let v=0;try{v=+localStorage.preFleuri47||0}catch{}return v||s.saved18||Date.now()}
let gone47=Date.now()-last47(),open47=false
delete s.left47
seen47()

function canClaim47(){return s.cal47.d!==day42()}
function ready47(){
 let r=[],ripe=items.filter(o=>o[2]===8&&s.plots[o[3]]&&!left(s.plots[o[3]].end)).length
 if(ripe)r.push(['🌾',ripe+(ripe>1?' champs prêts à récolter':' champ prêt à récolter')])
 let shops={};(s.works||[]).forEach((w,i)=>{let n=(w?.jobs||[]).filter(j=>!left(j.end)).length;if(n&&built(shopKind(i)))shops[machines18[i]?.n||'Atelier']=n})
 for(let k in shops)r.push(['🏭',shops[k]+(shops[k]>1?' lots prêts':' lot prêt')+' · '+k])
 let pens=(s.herd||[]).filter(a=>a&&a.end&&!left(a.end)).length
 if(pens)r.push(['🐄',pens+(pens>1?' enclos prêts':' enclos prêt')])
 if(s.egg&&!left(s.egg))r.push(['🥚','Des œufs t\'attendent au poulailler'])
 let sold=(s.stalls||[]).filter(a=>a&&!left(a.end)),cash=sold.reduce((u,a)=>u+a.total,0)
 if(sold.length)r.push(['🧺',sold.length+(sold.length>1?' ventes conclues':' vente conclue')+' · '+cash+' pièces à encaisser'])
 return r
}
function away47txt(ms){let m=Math.round(ms/6e4);if(m<60)return m+' min';let h=Math.floor(m/60);if(h<48)return h+' h'+(m%60&&h<10?' '+String(m%60).padStart(2,'0'):'');return Math.floor(h/24)+' jours'}
function calendar47(){
 let n=s.cal47.n%7,can=canClaim47()
 return '<div class="cal47'+(quiet172()?' still47':'')+'">'+gifts47.map((g,i)=>{
  let st=i<n?'done':i===n?(can?'now':'next'):'later'
  return '<div class="day47 '+st+'"><b>Jour '+(i+1)+'</b><span>'+(i<n?'✅':icons47[i])+'</span><small>'+g.txt+'</small></div>'}).join('')+'</div>'+
  (can?btn('Recevoir le cadeau du jour '+(n+1),'claim47()'):'<p class="wait47">Prochain cadeau demain · série : '+s.cal47.n+' jour'+(s.cal47.n>1?'s':'')+'</p>')
}
function claim47(){
 if(!canClaim47())return
 let i=s.cal47.n%7,g=gifts47[i],got=[]
 if(g.coins){s.money+=g.coins;got.push(g.coins+' pièces')}
 if(g.mats){s.mats18=s.mats18||[0,0,0,0,0,0];let c=[0,0,0,0,0,0];for(let k=0;k<g.mats;k++)c[Math.floor(Math.random()*6)]++;c.forEach((v,k)=>{if(v){s.mats18[k]+=v;got.push(v+' '+mats18[k][1])}})}
 if(g.deco){let pool=Object.keys(deco28).map(Number).filter(k=>!deco28[k].fete&&!deco28[k].defi&&deco28[k].lvl<=levelNow());if(!pool.length)pool=[62];let k=pool[Math.floor(Math.random()*pool.length)];s.bag.push([0,0,k]);got.push(deco28[k].n+' (dans ton sac)')}
 s.cal47={d:day42(),n:s.cal47.n+1}
 if(typeof jingle40==='function')jingle40([72,76,79,84,0,79,84],.09)
 try{burst(...world(items.find(o=>o[2]===0)))}catch(e){}
 change('📅 Cadeau du jour '+(i+1)+' · '+got.join(', '),g.xp||0)
 if(mode==='cal47')panel('cal47')
}
const panel0_47=panel
panel=function(m){
 if(m!=='cal47')return panel0_47(m)
 panel0_47('gift');mode='cal47'
 let r=open47?ready47():null,h='<button aria-label="Fermer" onclick="closePanel()" class="close wood">×</button>'
 if(r){h+='<h2>Bon retour !</h2><p class="lead47">Tu étais absent·e '+away47txt(open47)+'. Voici ce qui t\'attend :</p>'+
  (r.length?'<div class="sum47">'+r.map(a=>'<div><span>'+a[0]+'</span>'+a[1]+'</div>').join('')+'</div>':'<p class="lead47">Tout est calme à la ferme. 🌼</p>')+'<h3>Calendrier de 7 jours</h3>'}
 else h+='<h2>📅 Calendrier de 7 jours</h2><p class="lead47">Un cadeau par jour de connexion. Manquer un jour ne fait rien perdre.</p>'
 $('modal').innerHTML=h+calendar47()
 open47=false
}
function welcome47(ms){
 if(viewing17||mode||s.tuto41!==99)return
 open47=ms;panel('cal47')
}
const bonus0_47=bonus
bonus=function(){return btn('📅 Calendrier'+(canClaim47()?' · cadeau !':''),"panel('cal47')")+' '+bonus0_47()}
function badge47(){let g=$('gift')||document.querySelector('[onclick*="\'gift\'"]');if(g)g.classList.toggle('cal47dot',canClaim47())}
setInterval(()=>{if(!document.hidden)seen47()},15000)
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)seen47()
 else{let ms=Date.now()-last47();seen47();if(ms>=away47)setTimeout(()=>welcome47(ms),600);badge47()}
})
setTimeout(()=>{badge47();if(gone47>=away47||canClaim47()&&s.cal47.n>0)welcome47(gone47>=away47?gone47:0)},1500)
setInterval(badge47,60000)
document.head.insertAdjacentHTML('beforeend',`<style>
.lead47{margin:.2em 0 .6em}
.sum47{display:grid;gap:6px;margin-bottom:10px}
.sum47>div{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:12px;background:#fff8e6;border:2px solid #ecd9a6;font-weight:700}
.sum47 span{font-size:22px}
.cal47{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:6px;margin:6px 0 10px}
.day47{display:grid;justify-items:center;gap:2px;padding:8px 4px;border-radius:12px;border:2px solid #d9c9a0;background:#fffdf5;text-align:center;min-height:92px}
.day47 span{font-size:26px}.day47 small{font-size:11px;line-height:1.2}
.day47.done{opacity:.6;background:#eef7e6;border-color:#9cc77d}
.day47.now{background:linear-gradient(#fff3b0,#ffe07a);border-color:#e0a100;box-shadow:0 0 0 3px #ffd34d88}
.day47.next{border-style:dashed;border-color:#e0a100}
.day47:last-child{grid-column:span 2}
.day47:last-child span{filter:drop-shadow(0 0 4px #ffcc33)}
.wait47{text-align:center;font-weight:700}
.cal47dot{position:relative}.cal47dot::before{content:'';position:absolute;top:2px;left:2px;width:12px;height:12px;border-radius:50%;background:#e8442e;border:2px solid #fff;pointer-events:none}
@media (prefers-reduced-motion:no-preference){.day47.now span{animation:hop47 1.6s ease-in-out infinite}}
@keyframes hop47{0%,100%{transform:none}50%{transform:translateY(-4px)}}
.still47 .day47.now span{animation:none!important}
</style>`)
