// The journal derives its counts from the save. No second stock ledger.
let tab12=0,focus12=null
const tabs12=['Récoltes','Animaux','Ateliers','Repères']
function entries12(){
 const rows=[]
 items.forEach((o,index)=>{
 let k=o[2],p=k===8?s.plots[o[3]]:null,fruit=orchard11.indexOf(k)
 let add=(group,name,id,end,qty,rest,action='',ready=0)=>{
 let seconds=left(end||0)
 rows.push({group,name,id,index,seconds,qty,rest,action,ready:ready||(!seconds&&end?1:0)})
 }
 if(p)add(0,names[p.t],p.t,p.end,2,'')
 else if(k===8)add(0,'Champ libre',0,0,0,'À semer')
 if(fruit>=0){
 let id=produce11[fruit],prune=o[8]>=3
 add(0,names[id],id,prune?0:o[5]||1,2,'À tailler')
 }
 if(k===1)add(1,'Poulailler',3,s.egg,2,'À nourrir',"panel('coop')")
 if(isPen(k)){
 let i=penIndex(k),a=s.herd[i]
 add(1,herds[i],yield9[i],a.end,a.count,'À nourrir','openSite('+k+')')
 }
 if(k===30||k===31)add(1,k===30?'Ruche':'Mare',k===30?28:29,k===30?o[5]||1:o[5],k===30?1:2,'À nourrir')
 if(isShop(k)&&recipes[shopIndex(k)]){
 let i=shopIndex(k),j=s.works[i].jobs,done=j.filter(v=>!left(v.end))
 add(2,shops[i],j[0]?.id??recipes[i][0].id,j[0]?.end,done.reduce((sum,v)=>sum+v.n,0),'File vide','openSite('+k+')',done.length)
 }
 if([0,2,3,9].includes(k)){
 let [name,id,m]=({0:['Maison',6,'stock'],2:['Marché',14,'market'],3:['Moulin',4,'mill'],9:['Silo',0,'silo']})[k]
 add(3,name,id,0,0,'',"panel('"+m+"')")
 }
 })
 return rows
}
function locate12(i){
 let o=items[i];if(!o)return
 let [x,y]=world(o)
 travel(x,y-38,1.15);focus12={o,start:performance.now()}
}
function marker12(ms){
 if(!focus12)return
 let f=(ms-focus12.start)/3200
 if(f>1||tool){focus12=null;return}
 let [x,y]=world(focus12.o),r=1+2*size(focus12.o)
 c.save();c.globalAlpha=Math.min(1,(1-f)*4)
 diamond(x,y,r,'#ffe95033','#fffabf')
 let d=y-52-39*(r-1)-7*Math.sin(16*f)
 poly7('#8e4217',[x-20,d-7],[x+20,d-7],[x,d+14])
 poly7('#ffe544',[x-16,d-6],[x+16,d-6],[x,d+10])
 c.restore()
}
function bulk12(){
 let space=s.caps[1]-used(1),lots=0,n=0
 let xp=0
 s.works.forEach((a,i)=>{
 a.jobs=a.jobs.filter(j=>{
 if(left(j.end)||j.n>space)return true
 space-=j.n;s.stock[j.id]+=j.n;lots++;n+=j.n;xp+=recipes[i].find(r=>r.id===j.id)?.xp??6;return false
 })
 })
 if(!lots)return panel('stock')
 s.milestones[1]+=lots;closePanel();change('Grange · +'+n+' produits · +'+xp+' XP',xp)
}
function journal12(rows=entries12()){
 const shown=rows.filter(v=>v.group===tab12).sort((a,b)=>b.ready-a.ready||(a.seconds||Infinity)-(b.seconds||Infinity))
 const ready=shown.reduce((sum,v)=>sum+v.ready,0)
 let head='<div class="bins12">'+['Silo','Grange'].map((name,k)=>{
 let n=used(k),cap=s.caps[k]
 return '<button onclick="panel(\''+(k?'stock':'silo')+'\')">'+name+' · '+n+' / '+cap+'<progress max="'+cap+'" value="'+n+'"></progress></button>'
 }).join('')+'</div>'
 head+='<div class="strip12">'+tabs12.map((name,i)=>'<button aria-pressed="'+(i===tab12)+'" onclick="tab12='+i+';panel(\'journal12\')">'+name+'</button>').join('')+'</div>'
 if(tab12===2&&ready)head+='<div class="bonus">'+btn('Ranger les lots prêts · '+ready,'bulk12()')+'</div><small>Les lots qui ne tiennent pas dans la grange restent à l’atelier.</small>'
 if(tab12===3)head+='<div class="bonus">'+btn('Étang','travel(-2050,-245,1)')+btn('Village','travel(-2020,390,1)')+btn('Port','travel(-1970,1290,1)')+'</div>'
 if(!shown.length)head+='<p>Aucun atelier installé.</p>'+btn('Choisir un atelier',"panel('sites')")
 return head+shown.map(v=>{
 let text=v.ready?(tab12===2?v.ready+' lot'+(v.ready>1?'s':'')+' à retirer':v.qty+' × '+names[v.id]+' à ramasser'):v.seconds?'Dans '+v.seconds+' s':v.rest
 return '<div class="task12">'+product(v.id)+'<div>'+v.name+'<small class="'+(v.ready?'ok12':'')+'">'+text+'</small></div>'+(v.action?btn('Ouvrir',v.action):'')+btn('Voir','locate12('+v.index+')')+'</div>'
 }).join('')
}
let prev12='',badge12=-1
function pulse12(){
 let rows=entries12(),n=rows.reduce((sum,v)=>sum+v.ready,0)
 if(n!==badge12){badge12=n;$('log12').innerHTML='Journal'+(n?'<b>'+n+'</b>':'')}
 if(mode!=='journal12'){prev12='';return}
 let key=rows.map(v=>[v.index,v.ready,v.seconds,v.rest].join()).join('|')+tab12
 if(prev12===key)return
 let box=$('modal'),pos=box.scrollTop
 if(prev12){panel('journal12');box.scrollTop=pos}
 prev12=key
}
