// V53 · Animaux peints : 4 poses générées (debout, marche, broute, dort) par espèce, détourées en webp 320 px.
// Surcouche de cute27 (animaux27.js). Les animations de pasture.js restent :
// marche (alternance marche/debout), repas (broute), sommeil (dort), respiration, demi-tour, sauts V52.
// Réglages → « Style peint » (s.paint53===false = dessin détaillé V27). Chargé après vivants52.js.
// sprites53[k] : nom des fichiers, largeur en unités du monde, centre du corps (px de l'image), bas des pieds par pose (px).
const sprites53={
 0:{name:'vache',w:74,cx:166,foot:{debout:254,marche:254,broute:254,dort:217}},
 1:{name:'cochon',w:58,cx:168,foot:{debout:257,marche:257,broute:257,dort:211}},
 2:{name:'mouton',w:62,cx:168,foot:{debout:246,marche:246,broute:246,dort:200},
    shorn:{name:'moutontondu',foot:{debout:246,marche:246,broute:246,dort:214}}},   // tondu quand fill<.25
 3:{name:'poule',w:50,cx:195,foot:{debout:349,marche:349,broute:349,dort:287}},     // broute = picore, dort = couve
 4:{name:'chevre',w:66,cx:165,foot:{debout:264,marche:264,broute:264,dort:231}},
 5:{name:'cheval',w:80,cx:160,foot:{debout:267,marche:267,broute:267,dort:224}}
}
function load53(d){d.img={};for(const p in d.foot){const im=new Image();im.src=d.name+'53_'+p+'.webp?v=53';d.img[p]=im}}
for(const k in sprites53){const d=sprites53[k];load53(d);if(d.shorn)load53(d.shorn)}
const cute0_53=cute27
cute27=function(k,o){
 const d=sprites53[k]
 if(!d||s.paint53===false)return cute0_53(k,o)
 const p=o.lie>.5?'dort':(o.eat>.5||o.nod>.55)?'broute':(o.speed>.12&&Math.sin(o.stride*1.3)>0)?'marche':'debout'
 const set=d.shorn&&o.fill<.25?d.shorn:d
 const im=set.img[p];if(!im.complete||!im.naturalWidth)return cute0_53(k,o)
 const r=d.w/320,breath=Math.sin(o.time*3)*.012*(1-o.lie*.5)
 const base=k===5?-25+13*o.lie:-19+7*o.lie                 // cy de repos dans pasture.js (le cheval est plus haut)
 const dy=o.cy-base-Math.sin(o.time*3)*.56   // garde le rebond de la marche ; la respiration devient un léger étirement
 c.save();c.translate(0,dy);c.scale(.6+.4*o.turn,1+breath)
 c.imageSmoothingQuality='high'
 c.drawImage(im,-d.cx*r,1.5-set.foot[p]*r,d.w,im.naturalHeight*r)
 c.restore()
}
const qualityMenu0_53=qualityMenu13
qualityMenu13=function(){return qualityMenu0_53()+'<h3>Style peint</h3><small>Animaux, icônes, champs et arbres</small>'+switches13(['Non','Oui'],s.paint53===false?0:1,i=>"s.paint53="+!!i+";save();revision++;panel(mode)")}
