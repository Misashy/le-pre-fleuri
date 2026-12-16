// V46 · ateliers améliorables : chaque atelier monte du niveau 1 au niveau 5.
// Par niveau gagné : −4 % de temps (s'ajoute au moteur de la V20) et +5 % de chance de doubler un lot.
// Le décor de l'atelier évolue : pots de fleurs, enseigne étoilée, lanternes, enseigne dorée, étincelles.
// Chargé après maitrise45.js (enveloppe lotTime20, takeLot, workView, ambient) et avant cloud18.js.
// Sauvegarde : s.works[i].lvl46 (entier 1 à 5, absent = 1).

const max46=5
function lvl46(i){return Math.min(max46,Math.max(1,s.works[i]?.lvl46||1))}
function cut46(i){return .04*(lvl46(i)-1)}
function twin46(i){return .05*(lvl46(i)-1)}
function cost46(i){
 let l=lvl46(i),fee=shopPrice[i]||150
 return {coins:Math.round(fee*.5*l/10)*10,mats:[[i%6,l],[(i+2)%6,l]]}
}
function lack46(i){return cost46(i).mats.reduce((n,[m,q])=>n+Math.max(0,q-s.mats18[m]),0)}
const unit46=i=>25+10*lvl46(i)

// ---------- Effets ----------
const lotTime0_46=lotTime20
lotTime20=function(a,r){
 let i=s.works.indexOf(a),base=lotTime0_46(a,r)
 return i<0?base:Math.max(5,Math.round(base*(1-cut46(i))))
}
let twins46=0,twinTimer46=0
const takeLot0_46=takeLot
takeLot=function(m){
 let i=shopIndex(active),a=s.works[i],j=a?.jobs[m]
 let r=takeLot0_46.apply(this,arguments)
 if(j&&!a.jobs.includes(j)&&Math.random()<twin46(i)&&used(1)+j.n<=s.caps[1]){
  s.stock[j.id]+=j.n;twins46+=j.n
  clearTimeout(twinTimer46);twinTimer46=setTimeout(()=>{if(twins46){note('✨ Lot doublé · +'+twins46+' '+(twins46>1?'produits':'produit')+' en bonus');twins46=0}},60)
 }
 return r
}

// ---------- Amélioration ----------
function up46(pay){
 let i=shopIndex(active),a=s.works[i],l=lvl46(i);if(!a||l>=max46)return
 let {coins,mats}=cost46(i),lack=lack46(i),extra=pay?lack*unit46(i):0
 if(lack&&!pay||s.money<coins+extra)return
 if(pay)for(let [m,q] of mats)s.mats18[m]=Math.max(s.mats18[m],q)
 s.money-=coins+extra;for(let [m,q] of mats)s.mats18[m]-=q
 a.lvl46=l+1
 let o=built(active);if(o)burst(...world(o))
 if(typeof jingle40==='function')jingle40([67,72,76,79,84],.08)
 change('🏅 '+shops[i]+' · niveau '+(l+1)+' !',15*l)
}
function view46(){
 let i=shopIndex(active),l=lvl46(i)
 let head='<div class="mission lvl46"><div class="line"><span class="badge46">'+l+'</span><div><b>Atelier · niveau '+l+' / '+max46+'</b><small>'+
  (l>1?'−'+Math.round(cut46(i)*100)+' % de temps · '+Math.round(twin46(i)*100)+' % de chance de lot doublé':'Améliore l’atelier pour fabriquer plus vite et doubler des lots')+'</small></div></div>'
 if(l>=max46)return head+'<small>🏆 Atelier au niveau maximal : décor doré et étincelles.</small></div>'
 let {coins,mats}=cost46(i),lack=lack46(i),pay=lack*unit46(i)
 return head+'<small>Niveau '+(l+1)+' · −'+4*l+' % de temps · '+5*l+' % de lot doublé · '+deco46[l]+'</small>'+
  '<div class="cost20">'+coins+' 🪙'+mats.map(([m,q])=>'<span class="'+(s.mats18[m]>=q?'yes15':'no15')+'">'+mats18[m][1]+' '+s.mats18[m]+'/'+q+'</span>').join('')+'</div>'+
  btn('Améliorer','up46(0)',lack>0||s.money<coins)+(lack?' '+btn('Compléter · '+(coins+pay)+' pièces','up46(1)',s.money<coins+pay):'')+'</div>'
}
const deco46=['','pots de fleurs','enseigne étoilée','lanternes et enseigne dorée','étincelles dorées']
const workView0_46=workView
workView=function(){return workView0_46()+view46()}

// ---------- Décor qui évolue ----------
function sign46(x,y,l,gold,flip){
 line(x,y+2,x,y-22,3.4,'#7a4a26')
 c.save();c.translate(x,y-30)
 rr28(-24,-11,48,21,5,gold?'#ffd75e':'#f6e1b0',gold?'#9a6a10':INK28,1.6)
 if(gold){c.save();c.globalAlpha=.5;line(-18,-7,-8,-7,2,'#ffffff');c.restore()}
 c.font='bold 14px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=gold?'#8a4a00':'#c98a1a'
 c.fillText('★'.repeat(l-1),0,0)
 c.restore()
}
function pot46(x,y,col){
 pg28('#c8693a',[[x-6,y-9],[x+6,y-9],[x+4,y],[x-4,y]]);bloom28(x-3,y-12,col,3);bloom28(x+3,y-13,'#ffffff',2.6);leafy28(x,y-9,5,2)
}
function lantern46(x,y,tt){
 line(x,y,x,y-30,2,'#5b3a24');line(x,y-30,x+7,y-30,2,'#5b3a24')
 let g=.6+.4*Math.sin(tt*3+x)
 c.save();c.globalAlpha=.35*g;oval(x+7,y-23,8,8,'#ffd75e');c.restore()
 rr28(x+3,y-28,8,10,2,'#ffcf4a',INK28,1)
}
function decor46(tt){
 for(let i=0;i<s.works.length;i++){
  let l=lvl46(i);if(l<2)continue
  let k=shopKind(i),o=built(k);if(!o||o===picked)continue
  let [x,y]=world(o);if(!inView9(x,y,200))continue
  let f=o[4]?-1:1
  pot46(x-50*f,y+26,'#ff6b8a');pot46(x+50*f,y+28,'#b48cff')
  if(l>=3)sign46(x+20*f,y+44,l,l>=4,o[4])
  if(l>=4){lantern46(x-32*f,y+48,tt);lantern46(x+60*f,y+40,tt)}
  if(l>=5&&!quiet172())for(let n=0;n<4;n++){let a=tt*.7+n*1.57;glint32(x+Math.cos(a)*62,y-40+Math.sin(a)*24,.6+.4*Math.sin(tt*3+n),5)}
 }
}
const ambient0_46=ambient
ambient=function(){
 ambient0_46()
 if(tool||viewing17)return
 decor46(typeof time30==='function'?time30():t)
}

document.head.insertAdjacentHTML('beforeend',`<style>
.lvl46{background:linear-gradient(#fff8dc,#ffefc2);border:2px solid #e9b949}
.badge46{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#fff3b0,#f2b822);border:3px solid #9a6a10;font-weight:900;font-size:20px;color:#6b3a14}
</style>`)
