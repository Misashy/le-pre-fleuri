// V18.1 · sauvegarde liée au compte Claude, et export de fichier depuis le lien Claude.
// Chargé en dernier. Hors de Claude (aperçu local, autre hébergement), rien ne change : la partie reste dans le navigateur.
const cloud18={ref:null,state:'off',at:0,busy:false,dirty:false,timer:0,dl:null,offer:null}
const save0_18=save
save=function(){if(viewing17)return;s.saved18=Date.now();save0_18();queue18()}

function queue18(){
 if(cloud18.state!=='ready'&&cloud18.state!=='error')return
 cloud18.dirty=true
 if(!cloud18.timer)cloud18.timer=setTimeout(flush18,6000)
}
async function flush18(){
 clearTimeout(cloud18.timer);cloud18.timer=0
 if(!cloud18.ref||!cloud18.dirty||!['ready','error'].includes(cloud18.state))return
 if(cloud18.busy){cloud18.timer=setTimeout(flush18,2000);return}
 let body=JSON.stringify(s)
 if(body.length>240000){cloud18.state='big';return}
 cloud18.busy=true;cloud18.dirty=false
 try{
  await cloud18.ref.set({version:18,saved:s.saved18||Date.now(),level:levelNow(),money:s.money,state:body})
  let first=!cloud18.at;cloud18.at=Date.now();cloud18.state='ready'
  if(first&&!mode)note('☁️ Ferme sauvegardée sur ton compte')
 }catch(e){
  cloud18.dirty=true
  if(['invalid_argument','revoked','not_granted','capability_disabled','capability_removed','quota_exceeded'].includes(e?.code))cloud18.state='off'
  else{cloud18.state='error';cloud18.timer=setTimeout(flush18,30000)}
 }finally{cloud18.busy=false}
 if(mode==='backups')panel('backups')
 if(cloud18.dirty&&cloud18.state==='ready'&&!cloud18.timer)cloud18.timer=setTimeout(flush18,6000)
}
addEventListener('pagehide',()=>{if(cloud18.dirty)flush18()})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&cloud18.dirty)flush18()})

function timeout18(p,ms){return Promise.race([p,new Promise((_,no)=>setTimeout(()=>no({code:'timeout'}),ms))])}
async function start18(tries=0){
 if(viewing17||!window.claude?.use)return
 cloud18.state='wait'
 try{
  let [db,user,dl]=await Promise.all([claude.use('db'),claude.use('user'),claude.use('downloads')])
  cloud18.dl=dl
  let id=db&&user?await user.id():null
  if(!id){cloud18.state='off';return}
  cloud18.ref=db.doc('data/users/'+id+'/farm18')
  let snap=await timeout18(cloud18.ref.get(),10000)
  if(!snap.exists){
   // Un document absent lu depuis le cache ne prouve rien : on ne remplace pas une sauvegarde peut-être existante
   if(snap.metadata?.fromCache)throw {code:'unavailable'}
   cloud18.state='ready';cloud18.dirty=true;return flush18()
  }
  let d=snap.data(),local=JSON.stringify(s)
  if(typeof d.state==='string'&&d.state!==local&&(d.saved||0)>(s.saved18||0)+1500){
   let a=decode11(JSON.stringify({title:'Le Pré Fleuri',version:18,state:JSON.parse(d.state)}))
   cloud18.offer={a,saved:d.saved,level:a.curve25?lv25(a.xp):1+Math.floor(a.xp/50),money:a.money}
   // Partie neuve sur cet appareil : on reprend directement celle du compte
   if(!s.saved18&&s.xp===0)return use18()
   cloud18.state='choice';if(!mode)panel('cloud18');return
  }
  cloud18.state='ready';cloud18.at=Date.now()
  if(d.state!==local){cloud18.dirty=true;flush18()}
 }catch(e){
  cloud18.state='error'
  if(tries<4)setTimeout(()=>start18(tries+1),15000*(tries+1))
 }
}
function use18(){
 let o=cloud18.offer;if(!o)return
 try{localStorage.preFleuriBeforeImport=JSON.stringify(s);localStorage.preFleuri=JSON.stringify(o.a);location.reload()}
 catch{note('Espace insuffisant pour reprendre la partie')}
}
function keep18(){
 let o=cloud18.offer;if(!o)return
 try{localStorage.preFleuriBeforeImport=JSON.stringify(o.a)}catch{}
 cloud18.offer=null;cloud18.state='ready';closePanel();s.saved18=Date.now();save0_18();cloud18.dirty=true;flush18()
}
function ago18(t){let n=Math.round((Date.now()-t)/1000);return n<60?'à l’instant':n<3600?'il y a '+Math.round(n/60)+' min':new Date(t).toLocaleString('fr-FR',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})}
function choice18(){
 let o=cloud18.offer;if(!o)return '<p>Aucune autre partie à reprendre.</p>'
 return '<p>Une partie plus récente est enregistrée sur ton compte.</p><div class="mission"><b>☁️ Compte</b> · niveau '+o.level+' · '+o.money+' pièces<small>Sauvegardée '+ago18(o.saved)+'</small></div><div class="mission"><b>📱 Cet appareil</b> · niveau '+levelNow()+' · '+s.money+' pièces<small>'+(s.saved18?'Modifiée '+ago18(s.saved18):'Partie locale')+'</small></div><div class="bonus">'+btn('Reprendre celle du compte','use18()')+btn('Garder celle-ci','keep18()')+'</div><small>L’autre partie reste récupérable une fois avec « Revoir la partie précédente » dans Mes sauvegardes.</small>'
}
function status18(){
 let st=cloud18.state,msg={
  off:'Sauvegarde du compte indisponible ici · la partie reste dans ce navigateur.',
  wait:'Connexion à ton compte…',
  choice:'Deux parties différentes · choisis laquelle garder.',
  error:'Compte injoignable pour le moment · nouvel essai automatique.',
  big:'Ferme trop grande pour la sauvegarde du compte · utilise l’export.',
  ready:cloud18.at?'À jour · '+ago18(cloud18.at)+(cloud18.dirty?' · envoi en attente':''):'Connectée'}[st]
 return '<div class="mission cloud18"><div class="line"><span style="font-size:30px">☁️</span><div>Sauvegarde du compte<small>'+msg+'</small></div></div>'+
 (st==='choice'?btn('Choisir',"panel('cloud18')"):st==='ready'||st==='error'?btn('Sauvegarder maintenant','cloud18.dirty=true;flush18()',cloud18.busy):'')+'</div>'
}
const backups0_18=backups11
backups11=function(){return status18()+backups0_18()}

// Export : sur le lien Claude, le téléchargement passe par la plateforme
const export0_18=farmExport11
farmExport11=function(){
 if(!cloud18.dl)return export0_18()
 let body=JSON.stringify({title:'Le Pré Fleuri',version:18,state:s})
 cloud18.dl.save({filename:'Pre-Fleuri-'+today()+'.json',data:body}).then(()=>note('Fichier enregistré')).catch(e=>{if(e?.code==='declined')return;if(['unavailable','not_granted','capability_disabled','capability_removed','host_unavailable'].includes(e?.code))note('Export indisponible ici · ouvre le jeu dans un navigateur');else note('Export impossible pour le moment')})
}
start18()
