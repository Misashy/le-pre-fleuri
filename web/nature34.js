// V34 : arbres, rochers et cultures dans le style « autocollant ».
// Contour cartoon sur les dessins d'arbres, de rochers et de cultures ; arbres du décor
// mis en cache avec leur contour (plus léger à dessiner) ; reflets sur les parcelles mûres.
// Actif seulement avec Graphismes « Éclatants ».
Object.assign(out32,{4:97,5:88,6:78,8:60,9:60,10:60})
// Arbres du décor : 10 variantes par essence, dessinées une fois avec contour, puis recopiées.
const tree34=new Map(),box34={x:80,top:175,bottom:24},S34=2
function treeKey34(kind,q){return kind+'|'+q+'|'+(s.season13??'')}
function treeArt34(kind,q){
 let key=treeKey34(kind,q),h=tree34.get(key);if(h)return h
 let w=box34.x*2*S34,hh=(box34.top+box34.bottom)*S34
 let art=document.createElement('canvas');art.width=w;art.height=hh
 let front=c;c=art.getContext('2d');c.setTransform(S34,0,0,S34,box34.x*S34,box34.top*S34)
 try{wood0_34(0,0,kind,(q+.5)/10)}catch(e){}
 c=front
 let g=art.getContext('2d'),d=g.getImageData(0,0,w,hh),p=d.data
 let sil=document.createElement('canvas');sil.width=w;sil.height=hh
 let sd=new ImageData(w,hh),sp=sd.data
 for(let i=0;i<p.length;i+=4)if(p[i+3]>200){sp[i]=74;sp[i+1]=36;sp[i+2]=16;sp[i+3]=255}
 sil.getContext('2d').putImageData(sd,0,0)
 let out=document.createElement('canvas');out.width=w;out.height=hh
 let o=out.getContext('2d'),r=2.2*S34
 for(let a=0;a<16;a++){let t2=a/16*Math.PI*2;o.drawImage(sil,Math.cos(t2)*r,Math.sin(t2)*r)}
 // V52 : contour adouci (brun-vert translucide) pour que l'arbre s'implante dans le pré
 o.globalCompositeOperation='source-in';o.fillStyle='rgba(58,46,22,.3)';o.fillRect(0,0,w,hh);o.globalCompositeOperation='source-over'
 o.drawImage(art,0,0)
 // l'échelle et le sens que wood22 a pris à l'origine, pour les annuler au moment de recopier
 h={cv:out,s0:.85+.35*rand(0,0),flip:rand(0,0)>.5?1:-1}
 if(tree34.size>150)tree34.clear()
 tree34.set(key,h);return h
}
const wood0_34=wood22
wood22=function(x,y,kind,n){
 if(!on32())return wood0_34(x,y,kind,n)
 let q=Math.min(9,Math.floor(n*10)),h=treeArt34(kind,q)
 let s0=.85+.35*rand(x*.7,y*1.3),flip=rand(y,x)>.5?1:-1,k=s0/h.s0
 c.save();c.translate(x,y);c.scale(k*flip*h.flip,k)
 c.drawImage(h.cv,-box34.x,-box34.top,box34.x*2,box34.top+box34.bottom);c.restore()
}
// Petits reflets qui scintillent sur les parcelles prêtes à récolter.
function ripe34(tt){
 let n=0
 for(let o of items){
  if(o[2]!==8||o===picked)continue
  let p=s.plots[o[3]];if(!p||left(p.end))continue
  let [x,y]=world(o);if(!inView9(x,y,60))continue
  for(let i=0;i<2;i++){let f=(tt*.45+i*.5+rand(o[0],o[1]))%1.6;if(f>1)continue
   let a=rand(o[0]+i,o[1]*2)*6.28
   glint32(x+Math.cos(a)*20,y-16+Math.sin(a)*8-f*8,Math.sin(f*Math.PI),3.5+3*Math.sin(f*Math.PI))}
  if(++n>60)break
 }
}
const ambient0_34=ambient
ambient=function(){
 ambient0_34()
 if(tool||viewing17||!on32()||quiet172()||s.light)return
 ripe34(typeof time30==='function'?time30():t)
}
if(typeof apply31==='function'){const apply0_34=apply31;apply31=function(){tree34.clear();return apply0_34.apply(this,arguments)}}
