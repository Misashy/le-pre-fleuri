// V33 : les 17 ateliers et machines dans le style « autocollant » de la V32 :
// contour cartoon, toits et murs ravivés, petite étincelle quand un atelier travaille.
// Actif seulement avec Graphismes « Éclatants ».
const ring33=new Map(),look33={}
// Version ravivée des couleurs d'un atelier (toits, murs, planches).
function vivLook33(k){
 let p=shopLook18[k];if(!p)return null
 if(!look33[k]){let q={};for(let key in p)q[key]=Array.isArray(p[key])?p[key].map(v=>viv31(v,1.55,.03)):viv31(p[key],1.55,.03);look33[k]=q}
 return look33[k]
}
// Contour : l'atelier est dessiné hors écran, on garde ce qui est bien opaque (pas l'ombre), puis on l'élargit.
const box33={x:150,top:230,bottom:90},S33=2
function halo33(k,flip,draw){
 let key=k+(flip?'f':''),h=ring33.get(key);if(h)return h
 let w=box33.x*2*S33,hh=(box33.top+box33.bottom)*S33
 let cv2=document.createElement('canvas');cv2.width=w;cv2.height=hh
 let front=c,hits=targets,origin=hub,saved=typeof hits15!=='undefined'?hits15:null
 c=cv2.getContext('2d');c.setTransform(S33,0,0,S33,box33.x*S33,box33.top*S33);targets=[]
 try{draw()}catch(e){}
 c=front;targets=hits;hub=origin;if(saved)hits15=saved
 let g=cv2.getContext('2d');g.setTransform(1,0,0,1,0,0)
 let d=g.getImageData(0,0,w,hh),p=d.data,empty=true
 for(let i=0;i<p.length;i+=4){if(p[i+3]>200){p[i]=74;p[i+1]=36;p[i+2]=16;p[i+3]=255;empty=false}else p[i+3]=0}
 if(empty)return null
 g.putImageData(d,0,0)
 let out=document.createElement('canvas');out.width=w;out.height=hh
 let q=out.getContext('2d'),r=2.6*S33
 for(let a=0;a<24;a++){let t2=a/24*Math.PI*2;q.drawImage(cv2,Math.cos(t2)*r,Math.sin(t2)*r)}
 for(let a=0;a<12;a++){let t2=a/12*Math.PI*2;q.drawImage(cv2,Math.cos(t2)*r*.5,Math.sin(t2)*r*.5)}
 h={cv:out};ring33.set(key,h);return h
}
const siteArt0_33=siteArt
siteArt=function(k,x,y,flip){
 if(!isShop(k)||!on32())return siteArt0_33(k,x,y,flip)
 let old=shopLook18[k],v=vivLook33(k)
 if(v)shopLook18[k]=v
 try{
  let h=halo33(k,!!flip,()=>siteArt0_33(k,0,0,flip))
  if(h){c.save();c.globalAlpha*=.9;c.drawImage(h.cv,x-box33.x,y-box33.top,box33.x*2,box33.top+box33.bottom);c.restore()}
  return siteArt0_33(k,x,y,flip)
 }finally{if(v)shopLook18[k]=old}
}
// Étincelles au-dessus des ateliers qui travaillent.
function busy33(tt){
 for(let k=13;k<=115;k++){
  if(!isShop(k))continue
  let o=built(k);if(!o||o===picked)continue
  let job=s.works[shopIndex(k)]?.jobs[0];if(!job||!left(job.end))continue
  let [x,y]=world(o);if(!inView9(x,y-80,160))continue
  for(let i=0;i<3;i++){let f=(tt*.5+i/3+k*.13)%1
   glint32(x+(o[4]?-1:1)*(-20+i*22)+Math.sin(tt*2+i)*4,y-70-f*40,Math.sin(f*Math.PI),4+3*Math.sin(f*Math.PI))}
 }
}
const ambient0_33=ambient
ambient=function(){
 ambient0_33()
 if(tool||viewing17||!on32()||quiet172()||s.light)return
 busy33(typeof time30==='function'?time30():t)
}
if(typeof apply31==='function'){const apply0_33=apply31;apply31=function(){ring33.clear();return apply0_33.apply(this,arguments)}}
