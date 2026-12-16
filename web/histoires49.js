// V49 · Histoires des villageois.
// Lou, Malo, Rose et Nina (les habitants de la place, V15) ont chacun une histoire en 5 chapitres.
// Un chapitre s'ouvre avec ton niveau et ton amitié sur la place (paniers livrés, rank15) ; tu le termines en livrant sa demande.
// Récompense : pièces et XP ; le dernier chapitre offre aussi un souvenir (une décoration dans le sac).
// Sauvegarde : s.story49=[chapitres terminés par villageois] (entiers).
const stories49=[
 {end:'Le bistrot du pont ne désemplit plus. Lou a gravé ton nom sur la meilleure table.',ch:[
  {lvl:1,t:'Le bistrot rouvre ce soir, mais la cuisine est vide ! Des carottes pour la soupe et deux truites à griller, et je suis sauvé.',need:[[21,2],[1,3]]},
  {lvl:3,t:'Le passeur se marie sur le pont. Il veut un repas simple et bon, « comme chez sa grand-mère ».',need:[[2,4],[22,1]]},
  {lvl:6,t:'Concours de soupe entre les bistrots de la rivière ! Le jury adore les légumes du pré.',need:[[43,1],[1,4]]},
  {lvl:9,t:'Des pêcheurs du lac viennent goûter ma cuisine. Il me faut des brochettes dignes de leur prise.',need:[[52,2]]},
  {lvl:12,t:'Un critique gastronomique réserve pour demain. Je joue tout sur le menu du pêcheur !',need:[[54,1],[53,1]]}]},
 {end:'Les paniers de l\'épicerie sont les plus beaux de la vallée. Malo t\'appelle « l\'associé ».',ch:[
  {lvl:1,t:'Les meuniers arrivent à l\'aube et mes sacs sont vides. Tu as du blé à me prêter ?',need:[[0,6]]},
  {lvl:3,t:'J\'ouvre un rayon « petit-déjeuner ». Farine et œufs frais, et je commence demain.',need:[[4,2],[3,2]]},
  {lvl:5,t:'La foire du moulin approche. Je veux une vitrine qui sente le pain chaud et le beurre.',need:[[9,2],[32,1]]},
  {lvl:8,t:'Le maïs est à la mode ! Les clients ne parlent que de ton pain de maïs.',need:[[30,2],[12,4]]},
  {lvl:12,t:'Soirée cinéma sur la place : je tiens le stand. Pizza et pop-corn pour tout le monde !',need:[[47,1],[45,2]]}]},
 {end:'Les corbeilles de Rose décorent toutes les fêtes du village. Chacune porte une fleur de ton pré.',ch:[
  {lvl:1,t:'Ma première corbeille de la saison ! Il me manque juste des fraises bien rouges.',need:[[13,3]]},
  {lvl:3,t:'Une cliente veut un panier « goût d\'enfance » : des pommes et un pot de confiture.',need:[[14,4],[15,1]]},
  {lvl:6,t:'Le verger fête ses cent ans. Je sers du jus de pomme et des cerises à l\'ombre des arbres.',need:[[16,2],[25,3]]},
  {lvl:9,t:'C\'est l\'été, la place a chaud ! Je tiens un petit stand de douceurs glacées.',need:[[51,1],[33,1]]},
  {lvl:12,t:'Mon frère se marie au milieu des fleurs. Tu nous fais le gâteau et un peu de miel ?',need:[[40,1],[28,2]]}]},
 {end:'La boulangerie de Nina sert les meilleures fournées de la région. Sa recette secrète ? Tes ingrédients.',ch:[
  {lvl:1,t:'Le four est chaud mais je manque de tout. Du blé et un œuf, et je lance la première fournée !',need:[[0,4],[3,1]]},
  {lvl:3,t:'L\'école fait une sortie au moulin. Je prépare le goûter des enfants.',need:[[9,2]]},
  {lvl:5,t:'Concours de viennoiseries ! Mes muffins contre les brioches du village voisin.',need:[[18,2],[11,1]]},
  {lvl:8,t:'Ma grand-mère fête ses quatre-vingt-dix ans. Elle adore la tarte aux pommes et le gâteau aux carottes.',need:[[38,1],[39,1]]},
  {lvl:12,t:'La fête du village a lieu chez moi cette année. Il me faut le plus beau gâteau des fêtes !',need:[[42,1]]}]}
]
const thanks49=['Merci, tu me sauves !','Quel bonheur, merci !','Tu es formidable !','C\'est parfait, merci !','Je n\'oublierai jamais ça.']
if(!Array.isArray(s.story49)||s.story49.length!==4)s.story49=[0,0,0,0]
function chapter49(i){let n=s.story49[i];return n<5?stories49[i].ch[n]:null}
function rankNeed49(n){return Math.min(3,n)}
function lock49(i){
 let n=s.story49[i],ch=chapter49(i);if(!ch)return 'done'
 if(levelNow()<ch.lvl)return 'Niveau '+ch.lvl+' requis'
 if(rank15(i)<rankNeed49(n))return 'Amitié « '+titles15[rankNeed49(n)]+' » requise : livre des paniers à '+people15[i][0]+' sur la place'
 return ''
}
function ready49(i){let ch=chapter49(i);return !!ch&&!lock49(i)&&ch.need.every(([id,q])=>s.stock[id]>=q)}
function reward49(i){let n=s.story49[i],ch=stories49[i].ch[n],v=ch.need.reduce((u,[id,q])=>u+q*price[id],0);return {coins:Math.round(v*1.5+30+n*25),xp:10+n*10}}
function tell49(i){
 if(!ready49(i))return
 let n=s.story49[i],ch=chapter49(i),{coins,xp}=reward49(i),extra=''
 for(let [id,q] of ch.need){s.stock[id]-=q;progress('sell',q)}
 s.money+=coins;s.story49[i]=n+1
 if(n===4){let pool=Object.keys(deco28).map(Number).filter(k=>!deco28[k].fete&&!deco28[k].defi);let k=pool[(i*7+3)%pool.length];s.bag.push([0,0,k]);extra=' · souvenir : '+deco28[k].n+' (dans ton sac)'}
 if(typeof jingle40==='function')jingle40(n===4?[72,76,79,84,0,79,84,88]:[72,76,79],.1)
 try{burst(...world(items.find(o=>o[2]===0)))}catch(e){}
 change('📖 '+people15[i][0]+' · « '+thanks49[n]+' » +'+coins+' pièces'+extra,xp)
 if(mode==='vie49')panel('vie49')
}
function card49(i){
 let [name,place]=people15[i],n=s.story49[i],ch=chapter49(i),dots='<span class="dots49">'+[0,1,2,3,4].map(j=>'<i class="'+(j<n?'on49':j===n?'now49':'')+'"></i>').join('')+'</span>'
 let head='<div class="head49">'+portrait15(i)+'<div><b>'+name+'</b><small>'+place+'</small>'+dots+'</div></div>'
 if(!ch)return '<div class="card49 fin49">'+head+'<p class="say49">'+stories49[i].end+'</p><b class="end49">♥ Histoire terminée</b></div>'
 let lk=lock49(i),{coins,xp}=reward49(i)
 let need=ch.need.map(([id,q])=>{let have=s.stock[id];return '<span class="need49'+(have>=q?' ok49':'')+'">'+product(id)+'<em>'+names[id]+'</em><strong>'+Math.min(have,q)+' / '+q+'</strong></span>'}).join('')
 return '<div class="card49'+(lk?' lock49':'')+'">'+head+'<small class="num49">Chapitre '+(n+1)+' / 5</small><p class="say49">'+(lk&&levelNow()<ch.lvl?'…':ch.t)+'</p>'+
  (lk?'<p class="why49">🔒 '+lk+'</p>':'<div class="list49">'+need+'</div><small class="gain49">Récompense : '+coins+' pièces · '+xp+' XP'+(n===4?' · un souvenir':'')+'</small>'+btn('Livrer','tell49('+i+')',!ready49(i)))+'</div>'
}
const panel0_49=panel
panel=function(m){
 if(m!=='vie49')return panel0_49(m)
 panel0_49('gift');mode='vie49'
 let done=s.story49.reduce((u,v)=>u+v,0)
 $('modal').innerHTML='<button aria-label="Fermer" onclick="closePanel()" class="close wood">×</button><h2>📖 Histoires du village</h2><p class="lead49">Aide les habitants de la place, chapitre après chapitre. '+done+' / 20 chapitres.</p><div class="grid49">'+[0,1,2,3].map(card49).join('')+'</div>'
 portraits15()
}
function readyAny49(){return [0,1,2,3].some(ready49)}
const dailyBoard0_49=dailyBoard
dailyBoard=function(){
 let n=[0,1,2,3].filter(ready49).length,done=s.story49.reduce((u,v)=>u+v,0)
 return dailyBoard0_49()+'<div class="mission story49"><b>📖 Histoires du village</b><small>'+done+' / 20 chapitres'+(n?' · '+n+' prêt'+(n>1?'s':'')+' à livrer':'')+'</small>'+btn('Lire les histoires',"panel('vie49')")+'</div>'
}
const taskHUD0_49=taskHUD
taskHUD=function(){let r=taskHUD0_49.apply(this,arguments);let q=$('quest');if(q){let b=q.querySelector('.badge49');if(readyAny49()&&!b)q.insertAdjacentHTML('beforeend','<b class="badge badge49">📖</b>');else if(!readyAny49()&&b)b.remove()}return r}
document.head.insertAdjacentHTML('beforeend',`<style>
.lead49{margin:.2em 0 .7em}
.grid49{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px}
.card49{background:#fffaf0;border:2px solid #e8d2a0;border-radius:16px;padding:10px 12px;display:grid;gap:6px;align-content:start}
.card49.lock49{background:#f6f1e6}
.card49.fin49{background:linear-gradient(#fff4f6,#ffe6ec);border-color:#f0a8bb}
.head49{display:flex;gap:10px;align-items:center}
.head49 canvas{width:56px;height:56px;border-radius:50%;background:#ffe9b8;border:2px solid #e0b860;flex:none}
.head49 b{display:block;font-size:17px}.head49 small{display:block;opacity:.75}
.dots49{display:flex;gap:4px;margin-top:3px}.dots49 i{width:10px;height:10px;border-radius:50%;background:#e2d4b6}
.dots49 i.on49{background:#e86f8f}.dots49 i.now49{background:#ffd34d;box-shadow:0 0 0 2px #e0a100}
.num49{font-weight:800;opacity:.7}
.say49{margin:0;padding:8px 10px;border-radius:12px;background:#fff;border:1px solid #ecdcb8;font-style:italic;line-height:1.35}
.why49{margin:0;font-weight:700;color:#8a5a1e}
.list49{display:grid;gap:4px}
.need49{display:flex;align-items:center;gap:8px;padding:3px 6px;border-radius:10px;background:#fff3dc}
.need49 .icon,.need49 img{width:30px!important;height:30px!important}.need49>span{font-size:24px!important}
.need49 em{flex:1;font-style:normal;font-weight:700}.need49 strong{color:#b0442a}.need49.ok49 strong{color:#3f8a2a}
.gain49{opacity:.8}
.end49{color:#c2416a}
.story49{background:linear-gradient(#fff5f7,#ffe9ef);border:2px solid #f0b3c3}
.story49 small{display:block;margin:-2px 0 6px;opacity:.8}
</style>`)
