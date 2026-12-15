let fanWidth11=0,fanHeight11=0
let fanTarget11=null,preview11=null,glide11=null,oldMoney11=s.money,oldXP11=s.xp
function fan11(o){
 let [x,y]=world(o),u=(x-X)*z+W/2,v=(y-Y)*z+H/2,r=Math.min(122,W*.37),box=$('fan11')
 fanTarget11=o
 fanWidth11=innerWidth;fanHeight11=innerHeight
 box.style.left=clamp(u,r+32,W-r-32)+'px';box.style.top=clamp(v,48,H-48)+'px'
 box.innerHTML=[0,1,2,12,13].map((id,i)=>{
 let a=(i-2)*.685
 return '<button class="cream" style="left:'+Math.sin(a)*r+'px;top:'+(v<175?1:-1)*Math.cos(a)*r+'px" aria-label="Semer '+names[id]+'" data-seed="'+id+'" onclick="sow11('+id+')">'+product(id)+'<small>'+names[id]+'</small></button>'
 }).join('')+'<button class="wood" aria-label="Fermer les graines" onclick="hide11()">×</button>';box.hidden=false
}
function hide11(){$('fan11').hidden=true;fanTarget11=null;hideCard18()}
function sow11(id){
 if(!fanTarget11)return
 let [x,y]=world(fanTarget11);hide11();seed=id;brush={harvest:false,count:0,seen:new Set()}
 paint((x-X)*z+W/2,(y-Y)*z+H/2);finish()
}
document.addEventListener('pointerdown',e=>{if(fanTarget11&&!$('fan11').contains(e.target))hide11()},true)
addEventListener('keydown',e=>{if(e.key==='Escape')hide11()})
addEventListener('resize',()=>{if(fanTarget11&&(innerWidth!==fanWidth11||innerHeight!==fanHeight11))fan11(fanTarget11)})
function gains11(){
 if(s.money>oldMoney11){tone13(1190,1310,0,.16,.04);tone13(1590,1670,.085,.19,.035)}
 if(!s.light)for(let [n,id] of [[s.money-oldMoney11,'cash'],[s.xp-oldXP11,'profile']]){
 if(n<=0||id==='profile'&&performance.now()-lastStar172<1100)continue
 let el=$(id)
 el.animate?.([{scale:1},{scale:1.09},{scale:1}],{duration:420})
 let tag=document.createElement('span');tag.className='reward11';tag.textContent='+'+n+(id==='cash'?' pièces':' XP')
 el.appendChild?.(tag);setTimeout(()=>tag.remove(),1400)
 }
 oldMoney11=s.money;oldXP11=s.xp
}
function animate11(ms){
 if(!glide11)return
 let a=glide11,f=clamp((ms-a.ms)/420,0,1),p=1-(1-f)**3
 X=a.x+a.dx*p;Y=a.y+a.dy*p
 if(f===1)glide11=null
}
function farmExport11(){
 let body=JSON.stringify({title:'Le Pré Fleuri',version:18,state:s})
 let url=URL.createObjectURL(new Blob([body],{type:'application/json'})),a=document.createElement('a')
 a.href=url;a.download='Pre-Fleuri-'+today()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),4000)
}
function decode11(txt){
 let root=JSON.parse(txt),a=root.state
 function check(v){if(!v)throw Error('Fichier invalide')}
 function tree(obj,depth){
 check(depth<12)
 if(obj==null||typeof obj==='boolean')return
 if(typeof obj==='number')return check(Number.isSafeInteger(obj)&&Math.abs(obj)<1e14)
 if(typeof obj==='string')return check(/^(auto|orage|pluie|soleil|nuit|\d{4}-\d\d-\d\d)$/.test(obj))
 check(typeof obj==='object')
 for(let [k,v] of Object.entries(obj)){check(/^(?:[a-zA-Z][a-zA-Z0-9]*|\d+|-?\d+,-?\d+)$/.test(k)&&k!=='constructor');tree(v,depth+1)}
 }
 check(root.title==='Le Pré Fleuri'&&[11,12,13,14,15,16,17,18].includes(root.version)&&a);tree(a,0)
 // Les parties plus anciennes reçoivent les nouveaux produits et ateliers à zéro
 if(Array.isArray(a.stock))while(a.stock.length<names.length)a.stock.push(0)
 if(Array.isArray(a.works))while(a.works.length<recipes.length)a.works.push({slots:2,jobs:[]})
 let numeric=n=>Number.isSafeInteger(n)&&n>=0,vec=(v,n)=>Array.isArray(v)&&v.length===n&&v.every(numeric)
 check((!a.mats18||vec(a.mats18,6))&&(!a.store18||vec(a.store18,2)))
 check([0,1,2].includes(a.engine14??0)&&(!a.party15||numeric(a.party15)))
 check(numeric(a.money)&&numeric(a.xp)&&vec(a.stock,names.length)&&vec(a.caps,2)&&Array.isArray(a.plots)&&a.plots.every(p=>!p||secs[p.t]&&numeric(p.end)))
 let f=a.farm
 check(f.bounds.length===4&&f.bounds.every(n=>Number.isInteger(n)&&Math.abs(n)<=14)&&Array.isArray(f.items))
 check([0,1,2,3,9].every(k=>f.items.filter(o=>o[2]===k).length===1))
 check([...f.items,...a.bag].every(o=>Array.isArray(o)&&Number.isInteger(o[0])&&Number.isInteger(o[1])&&numeric(o[2])&&(o[2]<=36||o[2]>=40&&o[2]<=59)&&![7,20].includes(o[2])&&(o[2]!==8||numeric(o[3])&&o[3]<a.plots.length)))
 check(a.herd.length===5&&a.herd.every(h=>numeric(h.count)&&h.count<=(h.large?4:3)&&(!h.baby||numeric(h.baby)&&h.count<(h.large?4:3))&&[0,1,2].includes(h.tint??0))&&a.works.length===recipes.length&&a.works.every(w=>Array.isArray(w.jobs)&&numeric(w.slots)&&w.slots<=9)&&a.works.every((w,i)=>w.jobs.every(j=>recipes[i].some(r=>r.id===j.id))))
 check(numeric(a.egg)&&numeric(a.runs)&&numeric(a.done)&&a.orders.length===3&&Array.isArray(a.stalls)&&a.stalls.length>=3&&a.stalls.length<=5&&a.plots.length<=2000)
 check(a.tasks.length===3&&a.tasks.every(q=>numeric(q.id)&&numeric(q.n))&&a.orders.every(o=>vec(o,3)&&o[0]<names.length)&&a.stalls.every(v=>!v||numeric(v.i)&&v.i<names.length))
 check(a.stalls.every(v=>!v||numeric(v.qty)&&v.qty>0&&v.qty<=10&&numeric(v.total)&&v.total>0&&numeric(v.end)&&numeric(v.buyer??0)&&(v.buyer??0)<4))
 if(a.shop16){
 let b=a.shop16
 check([b.color,b.sign,b.trim,b.earned,b.lots,b.units].every(numeric)&&b.color<4&&b.sign<4&&b.trim<3)
 check(Array.isArray(b.history)&&b.history.length<=8&&b.history.every(r=>vec(r,4)&&r[0]<names.length&&r[3]<4))
 }
 check((vec(a.pond.orders,3)||vec(a.pond.orders,4))&&(!a.visit15||vec(a.visit15,2)&&a.visit15[0]<4)&&vec(a.pond.sizes,4)&&vec(a.pond.totals,4)&&numeric(a.harbor.round)&&Array.isArray(a.harbor.loaded)&&a.pals.length===2&&a.tiles&&vec(a.records,3)&&vec(a.medals,3)&&vec(a.milestones,3))
 return a
}
async function inspect11(file){
 if(!file)return
 preview11=null
 try{
 if(file.size>2000000)throw Error()
 preview11=decode11(await file.text());panel('restore11')
 }catch{panel('invalid11')}
}
function restore11(){
 if(!preview11)return
 try{localStorage.preFleuriBeforeImport=JSON.stringify(s);preview11.saved18=Date.now();localStorage.preFleuri=JSON.stringify(preview11);location.reload()}
 catch{closePanel();note('Espace insuffisant pour importer la partie')}
}
function backups11(){
 return '<p>La sauvegarde automatique reste dans ce navigateur. Exporte ta ferme pour garder une copie de secours.</p>'+btn('Exporter ma partie','farmExport11()')+'<p></p><label class="action">Importer un fichier<input hidden type="file" accept=".json,application/json" onchange="inspect11(this.files[0]);this.value=\'\'"></label>'+(localStorage.preFleuriBeforeImport?'<p></p>'+btn('Revoir la partie précédente','preview11=JSON.parse(localStorage.preFleuriBeforeImport);panel(\'restore11\')'):'')
}
