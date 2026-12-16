// V45 · maîtrise des cultures : chaque culture des champs gagne jusqu'à 3 étoiles à force de récoltes.
// Chargé après serre44.js (enveloppe paint, seedCard18, fan11, bonus, panel) et avant cloud18.js.
// Sauvegarde : s.mast45={id: récoltes}, s.star45={id: étoiles déjà récompensées}. Que des entiers.

s.mast45??={};s.star45??={}
const steps45=[40,150,400]
// Effet selon le nombre d'étoiles : chance d'une unité en plus à la récolte, pousse plus rapide.
const perks45=[{bonus:0,speed:0},{bonus:.15,speed:0},{bonus:.15,speed:.1},{bonus:.3,speed:.2}]
const gifts45=[[50,20],[150,50],[400,120]]
function stars45(id){let n=s.mast45[id]||0;return steps45.filter(x=>n>=x).length}
function perk45(id){return perks45[stars45(id)]}
function starTxt45(n,max=3){return '<span class="st45">'+'★'.repeat(n)+'<i>'+'★'.repeat(max-n)+'</i></span>'}

// ---------- Récolte et semis ----------
const paint0_45=paint
paint=function(x,y){
 let o=fieldAt(x,y),before=o?s.plots[o[3]]:undefined
 let r=paint0_45.apply(this,arguments)
 if(!o)return r
 let after=s.plots[o[3]]
 if(before&&!after){
  let id=before.t;s.mast45[id]=(s.mast45[id]||0)+1
  let pk=perk45(id)
  if(pk.bonus&&Math.random()<pk.bonus&&used(0)+1<=s.caps[0]){
   s.stock[id]++;let [u,v]=iso(...o);fly.push({u:u+14,v:v-10,t,k:id});bonus45=(bonus45||0)+1
  }
  check45(id)
 }else if(!before&&after&&after.t!=null){
  let pk=perk45(after.t)
  if(pk.speed)after.end=Date.now()+Math.round(secs[after.t]*(1-pk.speed))*1000
 }
 return r
}
// Unités bonus d'un même geste : un seul message à la fin.
let bonus45=0
const finish0_45=finish
finish=function(){let r=finish0_45.apply(this,arguments);if(bonus45){note('🌟 Maîtrise · +'+bonus45+' récolte'+(bonus45>1?'s':'')+' en bonus');bonus45=0}return r}

function check45(id){
 let st=stars45(id),had=s.star45[id]||0
 if(st<=had)return
 let coins=0,xp=0
 for(let k=had;k<st;k++){coins+=gifts45[k][0];xp+=gifts45[k][1]}
 s.star45[id]=st;s.money+=coins
 change('🌟 '+names[id]+' · '+'★'.repeat(st)+' maîtrise ! +'+coins+' pièces',xp)
 if(typeof jingle40==='function')jingle40([72,76,79,84],.09)
 toast45(id,st)
}
function toast45(id,st){
 let el=document.getElementById('toast45')
 if(!el){el=document.createElement('button');el.id='toast45';el.onclick=()=>{el.classList.remove('on45');panel('mast45')};document.body.appendChild(el)}
 el.innerHTML='<span>'+product(id)+'</span><div><b>'+names[id]+' '+starTxt45(st)+'</b><small>'+perkTxt45(st)+'</small></div>'
 el.classList.add('on45');clearTimeout(el.timer);el.timer=setTimeout(()=>el.classList.remove('on45'),4200)
}
function perkTxt45(st){
 let p=perks45[st],a=[]
 if(p.bonus)a.push(Math.round(p.bonus*100)+' % de chance d’une récolte en plus')
 if(p.speed)a.push('pousse '+Math.round(p.speed*100)+' % plus vite')
 return a.join(' · ')||'Récolte cette culture pour gagner une étoile'
}

// ---------- Fiche de la graine et éventail ----------
const card0_45=seedCard18
seedCard18=function(id){
 let h=card0_45(id),st=stars45(id),n=s.mast45[id]||0,nx=steps45[st]
 if(perk45(id).speed)h=h.replace(fmt18(secs[id]),fmt18(Math.round(secs[id]*(1-perk45(id).speed)))+' <s>'+fmt18(secs[id])+'</s>')
 return h+'<div class="card45">'+starTxt45(st)+' Maîtrise · '+n+' récolte'+(n>1?'s':'')+(nx?' / '+nx:'')+'<small>'+perkTxt45(st)+'</small></div>'
}
const fan0_45=fan11
fan11=function(o){
 let r=fan0_45.apply(this,arguments)
 for(let bt of document.querySelectorAll('#fan11 button[data-seed]')){let st=stars45(+bt.dataset.seed);if(st&&!bt.querySelector('.fan45'))bt.insertAdjacentHTML('beforeend','<span class="fan45">'+'★'.repeat(st)+'</span>')}
 return r
}

// ---------- Panneau ----------
function list45(){return seedList21().filter(id=>levelNow()>=(level21[id]||1)||s.mast45[id])}
function board45(){
 let ids=list45(),total=ids.reduce((u,id)=>u+stars45(id),0)
 ids.sort((a,b)=>stars45(b)-stars45(a)||(s.mast45[b]||0)-(s.mast45[a]||0)||a-b)
 return '<p class="lead45">Récolte une culture encore et encore pour la maîtriser. Chaque étoile donne une récompense et un bonus permanent.</p>'+
  '<div class="sum45"><b>'+total+' / '+ids.length*3+' ★</b><small>'+steps45.map((x,i)=>'★'.repeat(i+1)+' '+x+' récoltes').join(' · ')+'</small></div>'+
  '<div class="grid45">'+ids.map(id=>{let n=s.mast45[id]||0,st=stars45(id),lo=st?steps45[st-1]:0,hi=steps45[st],p=hi?Math.round(100*(n-lo)/(hi-lo)):100
   return '<div class="cell45'+(st===3?' gold45':'')+'">'+product(id)+'<b>'+names[id]+'</b>'+starTxt45(st)+'<i class="bar45"><em style="width:'+p+'%"></em></i><small>'+(hi?n+' / '+hi:'Maîtrise complète')+'</small></div>'}).join('')+'</div>'
}
const panel0_45=panel
panel=function(m){
 if(m!=='mast45')return panel0_45(m)
 if(typeof viewing17!=='undefined'&&viewing17)return
 panel0_45('gift');mode='mast45'
 $('modal').innerHTML='<button aria-label="Fermer" onclick="closePanel()" class="close wood">×</button><h2>🌟 Maîtrise des cultures</h2>'+board45()
}
const bonus0_45=bonus
bonus=function(){let ids=list45(),n=ids.reduce((u,id)=>u+stars45(id),0);return btn('🌟 Maîtrise des cultures · '+n+' ★',"panel('mast45')")+' '+bonus0_45()}

document.head.insertAdjacentHTML('beforeend',`<style>
.st45{color:#f2b822;letter-spacing:1px;text-shadow:0 1px 0 #9a6a10}.st45 i{font-style:normal;color:#e6d6b0;text-shadow:none}
.fan45{position:absolute;top:-4px;right:-4px;background:#fff8dc;border:2px solid #e9b949;border-radius:10px;padding:0 4px;font-size:11px;line-height:16px;color:#e0a000;pointer-events:none}
.card45{margin-top:6px;padding:6px 8px;border-radius:10px;background:#fff8dc;border:1px solid #e9b949;font-size:13px}.card45 small{display:block;opacity:.8}
.lead45{margin:0 0 8px;font-size:14px}
.sum45{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;margin-bottom:10px;padding:8px 12px;border-radius:14px;background:linear-gradient(#fff8dc,#ffeab0);border:2px solid #e9b949;color:#6b3a14}.sum45 b{font-size:18px}.sum45 small{opacity:.8}
.grid45{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:8px}
.cell45{display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 6px;border-radius:14px;background:#fffdf3;border:2px solid #ead9b0;text-align:center}
.cell45 b{font-size:13px;line-height:1.1}.cell45 small{font-size:11px;opacity:.75}
.cell45 .bar45{display:block;width:90%;height:7px;border-radius:5px;background:#ead9b0;overflow:hidden}.cell45 .bar45 em{display:block;height:100%;background:linear-gradient(90deg,#ffd75e,#f2b822)}
.gold45{background:linear-gradient(#fff6cc,#ffe69a);border-color:#e9b949}
#toast45{position:fixed;left:50%;top:84px;transform:translate(-50%,-160%);transition:transform .35s;z-index:90;display:flex;align-items:center;gap:10px;padding:8px 16px;border-radius:18px;border:3px solid #e9b949;background:#fff8dc;color:#6b3a14;font:inherit;text-align:left;box-shadow:0 4px 0 #c9922a}
#toast45.on45{transform:translate(-50%,0)}#toast45 small{display:block;opacity:.8}#toast45 .icon{width:36px;height:36px}
</style>`)
