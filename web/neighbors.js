const aliases17=['Pivoine','Myrtille','Noisette','Basilic','Capucine','Mirabelle','Trèfle','Romarin']
let net17=null,message17='',busy17=false,profile17={alias:0,avatar:0},picture17=null,visitor17=null
function photo17(){
 let {color,sign,trim}=s.shop16
 return {bounds:b,items:items.map(o=>[o[0],o[1],o[2],+!!o[4],o[2]===8?s.plots[o[3]]?.t??-1:0,o[6]||0]),
 tiles:Object.entries(s.tiles).filter(([,v])=>v).map(([k,v])=>[...k.split(',').map(Number),v]),
 herd:s.herd.map(h=>[h.count,+!!h.large,h.tint||0,+!!h.baby]),
 look:[s.style9,s.fence9,color,sign,trim,...s.pals.map(Number)]}
}
function name17(p){return aliases17[p.alias]+' · '+p.code.slice(-4)}
function date17(n){return new Date(n).toLocaleString('fr-FR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}
async function request17(data){
 let res=await fetch('/api/neighbors',data?{method:'POST',headers:{'Content-Type':'application/json','X-Farm':'17'},body:JSON.stringify(data)}:{cache:'no-store'})
 let value=await res.json();if(!res.ok)throw Error(value.error);return value
}
async function sync17(data,success=''){
 if(busy17)return
 busy17=true;message17='';panel('neighbors17')
 try{
  if(data)await request17(data)
  net17=await request17();message17=success
 }catch(e){message17=({code:'Code inconnu, demande déjà enregistrée ou liste complète.',auth:'Connecte-toi au site pour utiliser les voisins.',self:'Ce code est le tien.',closed:'Accès indisponible. Actualise ta liste.',invalid:'Vérifie le code ou les données de ta ferme.'})[e.message]||'Connexion aux voisins indisponible. Ta ferme reste jouable.'}
 finally{busy17=false;if(mode==='neighbors17')panel(mode)}
}
function open17(){sync17()}
function setup17(){
 profile17={avatar:net17.me?.avatar??0,alias:net17.me?.alias??0};panel('profile17')
}
function form17(){
 return '<p>Ton profil est lié à ta connexion ChatGPT sur ce site. Les autres joueurs voient uniquement ton pseudo, ton portrait et ton code.</p><div class="avatars17">'+[0,1,2,3].map(i=>'<button aria-label="Portrait '+(i+1)+'" class="'+(profile17.avatar===i?'pick17':'')+'" onclick="profile17.avatar='+i+';panel(\'profile17\')">'+portrait15(i)+'</button>').join('')+'</div><div class="names17">'+aliases17.map((n,i)=>'<button class="'+(profile17.alias===i?'pick17':'')+'" onclick="profile17.alias='+i+';panel(\'profile17\')">'+n+'</button>').join('')+'</div><div class="actions15">'+btn('Enregistrer',"sync17({op:'profile',...profile17},'Profil enregistré')")+btn('Annuler',"panel('neighbors17')")+'</div>'
}
function send17(){
 let code=$('code17').value.toUpperCase().replace(/[- ]/g,'')
 if(!/^[A-F0-9]{12}$/.test(code)){$('error17').textContent='Il faut 12 caractères, de A à F ou de 0 à 9.';return}
 sync17({op:'request',code},'Demande envoyée')
}
async function copy17(){
 try{await navigator.clipboard.writeText(net17.me.code);$('copied17').textContent='Copié !'}
 catch{$('copied17').textContent='Sélectionne le code pour le copier.'}
}
function action17(i,op){
 let a=net17.neighbors[i]
 if(op==='remove'&&a.accepted&&!confirm('Retirer '+name17(a)+' et fermer les visites réciproques ?'))return
 sync17({op,code:a.code},op==='accept'?'Bienvenue dans le voisinage !':op==='like'?'Cœur envoyé !':'Lien retiré')
}
function neighbors17(){
 let me=net17?.me,n=net17?.neighbors||[]
 let preview=btn('Aperçu de ma ferme','preview17()')
 if(busy17)return '<p>Connexion au voisinage…</p>'
 let alert=message17?'<div role="status" class="mission">'+message17+'</div>':''
 if(!me)return alert+'<div class="welcome17">'+portrait15(0)+portrait15(2)+portrait15(3)+'</div><h3>Ouvre ta ferme à tes voisins</h3><p>Crée ton profil, échange ton code avec un joueur qui a accès au site et accepte sa demande. Chaque visite se fait en lecture seule.</p><small>La partie reste enregistrée dans ce navigateur. Tu choisis quand partager la vue de ta ferme.</small><div class="actions15">'+(net17?btn('Créer mon profil','setup17()'):btn('Réessayer','open17()'))+preview+'</div>'
 return alert+'<div class="line">'+portrait15(me.avatar)+'<div>'+name17(me)+'<small>♥ '+n.filter(a=>a.received).length+' · '+n.filter(a=>a.accepted).length+' voisin(s)</small></div>'+btn('Modifier','setup17()')+'</div><div class="mission">Mon code<div class="line"><code class="mycode17">'+me.code+'</code>'+btn('Copier','copy17()')+'</div><small id="copied17">Le code ne donne pas accès au site privé.</small></div>'+
 '<div class="mission"><b>'+(me.updated?'Vue partagée le '+date17(me.updated):'Visites fermées')+'</b><small>Seuls les voisins acceptés verront le décor, les champs et les animaux. Tes stocks et tes pièces restent privés. Actualise la vue après tes changements.</small><div class="actions15">'+preview+btn(me.updated?'Actualiser la vue':'Partager ma vue',"sync17({op:'publish',picture:photo17()},'Vue partagée avec tes voisins')")+(me.updated?btn('Masquer',"sync17({op:'hide'},'Visites fermées')"):'')+'</div></div>'+
 '<h3>Ajouter un voisin</h3><div class="line"><input id="code17" maxlength="16" spellcheck="false" autocapitalize="characters" placeholder="Code du joueur" aria-label="Code du joueur">'+btn('Inviter','send17()')+'</div><small id="error17" role="alert"></small><div class="row">Mon voisinage'+btn('Actualiser','open17()')+'</div>'+
 (n.map((a,i)=>'<div class="mission"><div class="line">'+portrait15(a.avatar)+'<div>'+name17(a)+'<small>'+(a.accepted?(a.updated?'Vue du '+date17(a.updated):'Visites fermées'):a.outgoing?'Demande envoyée':'Souhaite devenir ton voisin')+'</small>'+(a.received?'♥ A aimé ta ferme':'')+'</div></div><div class="actions15">'+
 (a.accepted?btn('Visiter','see17('+i+')',!a.updated):a.outgoing?'':btn('Accepter',"action17("+i+",'accept')"))+btn(a.accepted?'Retirer':a.outgoing?'Annuler':'Refuser',"action17("+i+",'remove')")+'</div></div>').join('')||'<small>Pas encore de voisin. Échange ton code pour commencer.</small>')
}
async function see17(i){
 if(busy17)return
 let a=net17.neighbors[i];busy17=true;panel('neighbors17')
 try{let data=await request17({op:'visit',code:a.code})
 if(mode==='neighbors17')show17(data.picture,a)
 }catch{message17='Vue indisponible. Actualise ta liste de voisins.'}
 finally{busy17=false;if(mode==='neighbors17')panel(mode)}
}
function preview17(){show17(photo17(),null)}
function show17(data,a){
 picture17=data;visitor17=a;closePanel();mode='view17'
 let box=$('view17')
 box.innerHTML='<iframe title="Visite en lecture seule" src="./?visite=17"></iframe><div class="cream top17">'+(a?name17(a):'Aperçu de ma ferme')+'<small>Lecture seule</small></div><div class="cream bottom17">'+btn('−','zoom17(.8)')+btn('+','zoom17(1.25)')+(a?btn(a.liked?'♥ Aimée':'♥ Aimer','like17()',!!a.liked):'')+btn('Retour','leave17()')+'</div>'
 box.hidden=false
}
function zoom17(f){$('view17').querySelector('iframe').contentWindow.farmZoom?.(f)}
function leave17(){
 $('view17').hidden=true;$('view17').innerHTML='';picture17=null;visitor17=null;mode='';panel('neighbors17')
}
async function like17(){
 let a=visitor17;if(!a||a.liked)return
 let button=$('view17').querySelectorAll('button')[2];button.disabled=true
 try{await request17({op:'like',code:a.code});a.liked=1;button.textContent='♥ Aimée'}
 catch{button.textContent='Réessayer';button.disabled=false}
}
addEventListener('keydown',e=>{if(e.key==='Escape'&&mode==='view17')leave17()})
