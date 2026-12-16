// V41 : tutoriel pour débutants. Rose la fermière guide les premières minutes avec une flèche.
// Il démarre seul sur une ferme neuve ; les fermes déjà avancées ne le voient pas.
// On peut le revoir dans les réglages (la récompense finale n'est donnée qu'une fois).
const steps41=[
 {txt:'Bienvenue au Pré Fleuri ! Je suis Rose. Je te montre les bases en quelques gestes.',go:'C’est parti !'},
 {txt:'Tes cultures sont mûres ! <b>Glisse ton doigt (ou la souris, clic enfoncé) sur les champs</b> pour tout récolter.',at:()=>field41(true),done:b=>s.records[0]>b.harvest},
 {txt:'Touche un <b>champ vide</b>, appuie sur une graine et <b>garde appuyé en glissant</b> sur les champs pour tout semer d’un coup.',at:()=>field41(false),done:b=>sow41>b.sow},
 {txt:'Tes récoltes vont au silo. Ouvre <b>Stocks</b> pour les voir.',el:'barn',done:()=>mode==='silo'||mode==='stock'},
 {txt:'Le camion attend des produits. Ouvre <b>Commandes</b> : livre dès que tu as ce qu’il faut pour gagner des pièces et de l’XP.',el:'orders',done:()=>mode==='orders'},
 {txt:'Bravo, tu connais les bases ! Au niveau 2, construis une <b>boulangerie</b> dans <b>Ma ferme</b>. Et collectionne les autocollants dans <b>Cadeaux et succès</b>.',go:'Merci Rose !',gift:true}]
let sow41=0,base41=null
const progress0_41=progress
progress=function(event,n=1){if(event==='sow')sow41+=n;return progress0_41(event,n)}
if(s.tuto41==null)s.tuto41=(s.records[0]<3&&levelNow()<=2)?0:99
function field41(ripe){
 // le champ concerné au milieu du potager, bien visible
 let f=items.filter(o=>o[2]===8&&(ripe?s.plots[o[3]]&&!left(s.plots[o[3]].end):!s.plots[o[3]])).map(world)
 if(!f.length)return null
 let cx=f.reduce((u,a)=>u+a[0],0)/f.length,cy=f.reduce((u,a)=>u+a[1],0)/f.length
 f.sort((a,b)=>Math.hypot(a[0]-cx,a[1]-cy)-Math.hypot(b[0]-cx,b[1]-cy))
 return [f[0][0],f[0][1]+18]
}
function snap41(){base41={harvest:s.records[0],sow:sow41}}
function box41(){
 let b=document.getElementById('tuto41')
 if(!b){
  b=document.createElement('div');b.id='tuto41';document.body.appendChild(b)
  let a=document.createElement('div');a.id='arrow41';a.textContent='👇';document.body.appendChild(a)
 }
 return b
}
function show41(){
 let st=steps41[s.tuto41],b=box41()
 if(!st){b.hidden=true;$('arrow41').hidden=true;return}
 snap41()
 b.innerHTML='<div class="face41">👩‍🌾</div><div class="say41"><small>Rose · '+(s.tuto41+1)+' / '+steps41.length+'</small><p>'+st.txt+'</p><div>'+
  (st.go?'<button class="action" onclick="next41()">'+st.go+'</button>':'')+
  (s.tuto41<steps41.length-1?'<button class="skip41" onclick="skip41()">Passer le tutoriel</button>':'')+'</div></div>'
 b.hidden=false
}
function next41(){
 let st=steps41[s.tuto41]
 if(st?.gift&&!s.tutoGift41){s.tutoGift41=true;s.money+=50;change('🎁 Cadeau de Rose · +50 pièces',10)}
 s.tuto41++;save()
 if(s.tuto41>=steps41.length){s.tuto41=99;save();show41();return}
 if(typeof jingle40==='function')jingle40([72,76,79],.07,'sine',.035)
 show41()
}
function skip41(){s.tuto41=99;save();show41()}
function replay41(){s.tuto41=0;save();closePanel();show41()}
// Suivi : étape terminée, flèche placée sur la cible, bulle masquée quand un panneau est ouvert.
function tick41(){
 let b=document.getElementById('tuto41'),a=document.getElementById('arrow41'),st=steps41[s.tuto41]
 if(!b||!st||viewing17){if(b)b.hidden=true;if(a)a.hidden=true;return}
 if(st.done&&base41&&st.done(base41)){next41();return}
 b.hidden=!!mode
 let p=null
 if(st.at){let w=st.at();if(w)p=[(w[0]-X)*z+W/2,(w[1]-Y)*z+H/2-4]}
 else if(st.el){let e=$(st.el);if(e&&e.offsetParent){let r=e.getBoundingClientRect();p=[r.left+r.width/2,r.top-6]}}
 a.hidden=!p||!!mode
 if(p){a.style.left=p[0]+'px';a.style.top=p[1]+'px'}
}
setInterval(tick41,200)
addEventListener('load',()=>setTimeout(()=>{if(steps41[s.tuto41])show41()},900))
// Réglages : revoir le tutoriel
const qualityMenu0_41=qualityMenu13
qualityMenu13=function(){return qualityMenu0_41()+'<h3>Aide</h3>'+btn('👩‍🌾 Revoir le tutoriel','replay41()')}
document.head.insertAdjacentHTML('beforeend',`<style>
#tuto41[hidden],#arrow41[hidden]{display:none!important}
#tuto41{position:fixed;left:50%;bottom:118px;transform:translateX(-50%);z-index:74;display:flex;align-items:flex-end;gap:6px;width:min(520px,calc(100vw - 20px));pointer-events:none}
#tuto41 .face41{font-size:54px;line-height:1;filter:drop-shadow(0 3px 0 #0003);flex:0 0 auto}
#tuto41 .say41{pointer-events:auto;flex:1;background:linear-gradient(#fffbea,#ffeab0);border:3px solid #7a3d14;border-radius:18px 18px 18px 4px;padding:8px 12px;box-shadow:0 5px 0 #7a3d1440;font-family:Trebuchet MS,sans-serif;color:#5a2a0a}
#tuto41 small{font-weight:900;color:#c0601e}#tuto41 p{margin:3px 0 6px;font-size:15px;line-height:1.3}
#tuto41 .say41 div{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.skip41{background:none;border:0;color:#9b6a3a;text-decoration:underline;font:700 13px Trebuchet MS,sans-serif;cursor:pointer}
#arrow41{position:fixed;z-index:73;font-size:42px;transform:translate(-50%,-100%);pointer-events:none;animation:bob41 .9s ease-in-out infinite;filter:drop-shadow(0 3px 2px #0005)}
@keyframes bob41{50%{margin-top:-12px}}
@media (prefers-reduced-motion:reduce){#arrow41{animation:none}}
body.light #arrow41{animation:none}
</style>`)
