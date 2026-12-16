// V36 · étape 8 : album de collection et « Ma ferme en chiffres ».
// Un autocollant par produit obtenu au moins une fois et par décoration posée.
// Chaque page complétée donne une récompense. Les compteurs sont dans s.album36.
s.album36??=null
const pages36=(()=>{
 let crops=new Set(seedList21()),first={},feed=new Set()
 recipes.forEach((list,i)=>list.forEach(r=>{if(shops[i].startsWith('Fabrique'))feed.add(r.id);else first[r.id]??=i}))
 let sweet=[0,3,5,10,15,16],craft=[4,9,11],ids=n=>names.map((_,i)=>i)
 let all=ids(),outOf=g=>all.filter(i=>first[i]!=null&&g.includes(first[i]))
 return [
  {n:'Potager',sign:'🥕',ids:all.filter(i=>crops.has(i))},
  {n:'Verger',sign:'🍎',ids:all.filter(i=>siloIDs11.includes(i)&&!crops.has(i))},
  {n:'Ferme et étang',sign:'🐄',ids:[3,4,6,7,8,19,20,28,29,21,22,23,24].filter(i=>names[i])},
  {n:'Douceurs',sign:'🧁',ids:outOf(sweet)},
  {n:'Cuisine et boissons',sign:'🍲',ids:all.filter(i=>first[i]!=null&&!sweet.includes(first[i])&&!craft.includes(first[i]))},
  {n:'Artisanat',sign:'🧶',ids:outOf(craft)},
  {n:'Décorations',sign:'🌷',deco:true,ids:[21,22,23,24,25,26,...Object.keys(deco28).map(Number)]}]
})()
const total36=()=>pages36.reduce((a,p)=>a+p.ids.length,0)
const prize36=p=>({coins:p.ids.length*25,xp:p.ids.length*6})
function init36(){
 if(s.album36)return
 // Première ouverture : on reconnaît ce que la ferme possède déjà, sans fanfare.
 s.album36={p:[],d:[],claim:[],start:Date.now(),play:0,earned:0,got:{},last:s.money}
 scan36(true)
}
function has36(page,id){return (page.deco?s.album36.d:s.album36.p).includes(id)}
function count36(page){return page.ids.filter(id=>has36(page,id)).length}
// Regarde le stock et les décorations posées ; note les nouveautés.
function scan36(quiet){
 let a=s.album36,fresh=[]
 for(let i=0;i<s.stock.length;i++){
  let v=s.stock[i]||0,before=a.seen?.[i]??v
  if(v>before)a.got[i]=(a.got[i]||0)+(v-before)
  if(v>0&&!a.p.includes(i)&&names[i]){a.p.push(i);fresh.push(names[i])}
 }
 a.seen=s.stock.slice()
 let deco=pages36[6].ids
 for(let o of items)if(deco.includes(o[2])&&!a.d.includes(o[2])){a.d.push(o[2]);fresh.push(name28(o[2]))}
 if(s.money>a.last&&s.money-a.last<1e6)a.earned+=s.money-a.last
 a.last=s.money
 if(fresh.length&&!quiet){toast36(fresh);save()}
 return fresh
}
function toast36(list){
 let t=document.getElementById('toast36')
 if(!t){t=document.createElement('button');t.id='toast36';t.onclick=()=>{t.classList.remove('on36');panel('album36')};document.body.appendChild(t)}
 t.innerHTML='<span>📒</span><div><b>'+(list.length>1?'Nouveaux autocollants':'Nouvel autocollant')+' !</b><small>'+list.slice(0,3).join(', ')+(list.length>3?'…':'')+'</small></div>'
 t.classList.add('on36');clearTimeout(t.timer);t.timer=setTimeout(()=>t.classList.remove('on36'),3600)
}
let tick36=Date.now(),frac36=0
setInterval(()=>{
 if(viewing17)return;if(!s.album36)init36()
 // la sauvegarde n'accepte que des nombres entiers : on garde les fractions de seconde à part
 let now=Date.now();if(!document.hidden){frac36+=Math.min(5,(now-tick36)/1000);let w=Math.floor(frac36);s.album36.play=Math.round(s.album36.play||0)+w;frac36-=w};tick36=now
 scan36(false)
},1000)
// ---------- Panneau ----------
let tab36=0,page36=0
function sticker36(page,id,k){
 let got=has36(page,id),pic=page.deco?'<img src="'+(id>=62?icon28(id):'d'+(id-21)+'.webp')+'" alt="">':product(id)
 let tilt=((id*37+k*13)%9-4)
 return '<div class="stk36'+(got?' got36':'')+'" style="--r:'+tilt+'deg"><div class="pic36">'+pic+'</div><small>'+(got?(page.deco?name28(id):names[id]):'?')+'</small></div>'
}
function album36(){
 let p=pages36[page36],n=count36(p),done=s.album36.claim.includes(page36),pr=prize36(p)
 let tabs=pages36.map((q,i)=>{let c=count36(q),full=c===q.ids.length
  return '<button class="tab36'+(i===page36?' on36':'')+(full&&!s.album36.claim.includes(i)?' ready36':'')+'" onclick="page36='+i+';panel(\'album36\')">'+q.sign+'<small>'+c+'/'+q.ids.length+'</small></button>'}).join('')
 return '<div class="tabs36">'+tabs+'</div><div class="page36"><h3>'+p.sign+' '+p.n+' <small>'+n+' / '+p.ids.length+'</small></h3>'+
  '<progress max="'+p.ids.length+'" value="'+n+'"></progress>'+
  '<div class="grid36">'+p.ids.map((id,k)=>sticker36(p,id,k)).join('')+'</div>'+
  (done?'<div class="prize36 done36">✅ Page complétée · récompense reçue</div>':
   '<div class="prize36">Page complète : '+pr.coins+' 🪙 · '+pr.xp+' XP '+btn(n===p.ids.length?'Recevoir':'Encore '+(p.ids.length-n),'claim36('+page36+')',n<p.ids.length)+'</div>')+
  '</div>'
}
function claim36(i){
 let p=pages36[i];if(s.album36.claim.includes(i)||count36(p)<p.ids.length)return
 s.album36.claim.push(i);let pr=prize36(p);s.money+=pr.coins;s.album36.last=s.money
 if(typeof coins29==='function')coins29(W/2,H/2,pr.coins)
 change('📒 Page « '+p.n+' » complétée · +'+pr.coins+' pièces',pr.xp);panel('album36')
}
function fmtTime36(sec){sec=Math.floor(sec);let h=Math.floor(sec/3600),m=Math.floor(sec%3600/60);return h?h+' h '+String(m).padStart(2,'0'):m+' min'}
function stats36(){
 let a=s.album36,sum=(x)=>x.reduce((u,v)=>u+(v||0),0)
 let shopsBuilt=items.filter(o=>isShop(o[2])).length,beasts=sum((s.herd||[]).map(h=>h?.count||0))
 let decos=items.filter(o=>typeof charmOf28==='function'&&charmOf28(o[2])).length
 let top=Object.entries(a.got).sort((x,y)=>y[1]-x[1]).slice(0,3)
 let have=pages36.reduce((u,p)=>u+count36(p),0)
 let row=(sign,label,v)=>'<div class="stat36"><span>'+sign+'</span><small>'+label+'</small><b>'+v+'</b></div>'
 let nf=v=>Number(v||0).toLocaleString('fr-FR')
 return '<div class="stats36">'+
  row('🌱','Ferme suivie depuis',new Date(a.start).toLocaleDateString('fr-FR'))+
  row('⏱️','Temps de jeu',fmtTime36(a.play))+
  row('⭐','Niveau',levelNow()+' · '+nf(s.xp)+' XP')+
  row('🪙','Pièces gagnées',nf(a.earned))+
  row('🌾','Parcelles récoltées',nf(s.records[0]))+
  row('🍎','Fruits cueillis',nf(s.records[1]))+
  row('🥚','Produits animaux',nf(s.milestones?.[0]))+
  row('🧁','Lots fabriqués',nf(s.milestones?.[1]))+
  row('🚚','Commandes livrées',nf(s.records[2]))+
  row('🎣','Poissons pêchés',nf(sum(s.pond?.totals||[])))+
  row('⛵','Voyages du bateau',nf(s.harbor?.voyages))+
  row('🏠','Ateliers construits',shopsBuilt+' / 17')+
  row('🐑','Animaux',beasts)+
  row('🌷','Décorations posées',decos+(typeof charm28==='function'?' · ✨ '+charm28():''))+
  row('🏆','Paliers de trophées',sum(s.troph20||[])+' / '+(typeof trophies20!=='undefined'?trophies20.length*3:0))+
  row('📒','Autocollants',have+' / '+total36())+
  '</div>'+(top.length?'<h3 class="top36">Tes produits stars</h3><div class="podium36">'+top.map(([id,n],k)=>'<div><span>'+['🥇','🥈','🥉'][k]+'</span>'+product(+id)+'<small>'+names[id]+'</small><b>× '+nf(n)+'</b></div>').join('')+'</div>':'')
}
const panel0_36=panel
panel=function(m){
 if(m!=='album36')return panel0_36(m)
 if(viewing17)return
 init36();scan36(true)
 panel0_36('gift');mode='album36'
 $('modal').innerHTML='<button aria-label="Fermer" onclick="closePanel()" class="close wood">×</button><h2>📒 Mon album</h2>'+
  '<div class="switch36">'+['Autocollants','Ma ferme en chiffres'].map((t2,i)=>'<button class="'+(tab36===i?'on36':'')+'" onclick="tab36='+i+';panel(\'album36\')">'+t2+'</button>').join('')+'</div>'+
  (tab36?stats36():album36())
}
// Accès : dans « Cadeaux et succès », à côté des trophées.
const bonus0_36=bonus
bonus=function(){
 init36()
 let ready=pages36.filter((p,i)=>!s.album36.claim.includes(i)&&count36(p)===p.ids.length).length
 return btn('📒 Mon album · '+pages36.reduce((u,p)=>u+count36(p),0)+'/'+total36()+(ready?' · 🎁':''),"panel('album36')")+' '+bonus0_36()
}
init36()
document.head.insertAdjacentHTML('beforeend',`<style>
.switch36{display:flex;gap:6px;margin:4px 0 10px}.switch36 button{flex:1;border:3px solid #7a3d14;border-radius:14px;padding:8px;font:900 15px Trebuchet MS,sans-serif;background:#fff3d6;color:#6b3410}
.switch36 .on36{background:linear-gradient(#ffcf4a,#ff9d2a);color:#5a2a0a}
.tabs36{display:flex;gap:5px;overflow-x:auto;padding-bottom:4px}.tab36{flex:0 0 auto;border:3px solid #7a3d14;border-radius:14px;background:#fff8e6;font-size:22px;padding:3px 8px;display:flex;flex-direction:column;align-items:center;line-height:1}
.tab36 small{font:800 11px Trebuchet MS,sans-serif;color:#7a3d14}.tab36.on36{background:#ffd86b;transform:translateY(-2px)}.tab36.ready36{box-shadow:0 0 0 3px #7ddc3a}
.page36{background:repeating-linear-gradient(#fffaf0 0 26px,#f3e6c9 26px 27px);border:3px solid #7a3d14;border-radius:16px;padding:10px;margin-top:6px}
.page36 h3{margin:0 0 4px;color:#6b3410}.page36 h3 small{font-size:14px;color:#a0602a}.page36 progress{width:100%;height:12px;accent-color:#ff8a2a}
.grid36{display:grid;grid-template-columns:repeat(auto-fill,minmax(74px,1fr));gap:8px;margin:8px 0}
.stk36{background:#efe4cc;border:2px dashed #c9ab7a;border-radius:14px;padding:5px 3px;text-align:center;transform:rotate(var(--r))}
.stk36 .pic36{height:44px;display:flex;align-items:center;justify-content:center;filter:brightness(0) opacity(.18)}.stk36 .pic36 img,.stk36 .pic36 svg{max-width:44px;max-height:44px}
.stk36 small{display:block;font:800 10.5px Trebuchet MS,sans-serif;color:#9b8a6a;line-height:1.1;margin-top:2px}
.stk36.got36{background:#fff;border:3px solid #5b2e14;box-shadow:0 3px 0 #5b2e1433,inset 0 0 0 3px #fff6dc}.stk36.got36 .pic36{filter:drop-shadow(0 2px 0 #0002)}.stk36.got36 small{color:#5b2e14}
.prize36{display:flex;align-items:center;justify-content:space-between;gap:8px;font-weight:800;color:#6b3410;flex-wrap:wrap}.prize36.done36{color:#2f7a1e}
.stats36{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:7px}
.stat36{background:#fff8e6;border:3px solid #7a3d14;border-radius:14px;padding:6px 8px;display:grid;grid-template-columns:auto 1fr;align-items:center;column-gap:6px}
.stat36 span{font-size:24px;grid-row:span 2}.stat36 small{color:#a0602a;font-weight:800}.stat36 b{color:#5a2a0a;font-size:17px}
.top36{margin:12px 0 6px;color:#6b3410}.podium36{display:flex;gap:8px}.podium36 div{flex:1;background:#fff;border:3px solid #7a3d14;border-radius:14px;text-align:center;padding:6px}
.podium36 span{font-size:22px;display:block}.podium36 small{display:block;font-weight:800;color:#6b3410}.podium36 svg,.podium36 img{max-width:40px;max-height:40px}
#toast36{position:fixed;left:50%;top:84px;transform:translate(-50%,-160px);z-index:80;display:flex;gap:8px;align-items:center;background:linear-gradient(#fffbe8,#ffe7a8);border:3px solid #7a3d14;border-radius:18px;padding:6px 14px;box-shadow:0 5px 0 #7a3d1455;transition:transform .35s cubic-bezier(.3,1.6,.5,1);font-family:Trebuchet MS,sans-serif;color:#5a2a0a;text-align:left}
#toast36.on36{transform:translate(-50%,0)}#toast36 span{font-size:28px}#toast36 small{display:block}
@media (prefers-reduced-motion:reduce){#toast36{transition:none}.stk36{transform:none}}
</style>`)
