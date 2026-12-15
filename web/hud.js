for(const id of ['farm172','explore172']){
 const menu=$(id)
 menu.addEventListener('click',event=>{
  if(event.target.closest('button'))menu.hidePopover()
 },true)
}
let lastStar172=-Infinity,festival172,levelTimer172
function quiet172(){return s.light||matchMedia('(prefers-reduced-motion: reduce)').matches}
function xp172(u,v,amount){
 if(viewing17)return
 let x=clamp(W/2+(u-X)*z,36,W-36),y=clamp(H/2+(v-Y)*z-14,84,H-28)
 let star=document.createElement('span')
 star.className='flight172'
 star.innerHTML=icon(7)+'<b>+'+amount+' XP</b>'
 star.style.left=x+'px';star.style.top=y+'px'
 document.body.append(star)
 lastStar172=performance.now()
 const target=$('level').getBoundingClientRect(),dx=target.left+target.width/2-x,dy=target.top+target.height/2-y
 const quiet=quiet172()
 const keyframes=quiet?[{opacity:1},{opacity:0,transform:'translateY(-28px)'}]:[
  {transform:'scale(.4)',opacity:0},
  {offset:.14,transform:'translateY(-26px) scale(1.16)',opacity:1},
  {offset:.38,transform:'translateY(-43px) scale(1)',opacity:1},
  {offset:.68,transform:'translate('+dx*.36+'px,'+(dy*.57-52)+'px) scale(.93)',opacity:1},
  {offset:.95,transform:'translate('+dx+'px,'+dy+'px) scale(.76)',opacity:1},
  {transform:'translate('+dx+'px,'+dy+'px) scale(.3)',opacity:0}]
 star.animate(keyframes,{duration:quiet?650:1030,easing:'ease-in-out'}).onfinish=()=>{
  star.remove()
  if(!quiet)$('level').animate([{scale:1},{scale:1.19},{scale:1}],{duration:280})
 }
}
function celebrate172(level,bonus){
 if(viewing17)return
 clearTimeout(levelTimer172);festival172?.remove()
 const quiet=quiet172(),banner=document.createElement('div')
 festival172=banner
 banner.className='festival172'+(quiet?' quiet172':'')+(unlockCards19(level).length?' long19':'')
 banner.setAttribute('popover','manual');banner.setAttribute('role','status')
 let news=unlockCards19(level)
 banner.innerHTML='<div class="prize172"><div class="rays172"></div><div class="medal172">'+icon(7)+'<b>'+level+'</b></div><strong>Niveau '+level+' !</strong><span>'+icon(4)+' +'+bonus+' pièces</span>'+(news.length?'<div class="news19"><b>Nouveau !</b><div>'+news.slice(0,6).map(n=>'<span>'+n.pic+'<small>'+n.name+'</small></span>').join('')+'</div>'+(news.length>6?'<small>… et '+(news.length-6)+' autre'+(news.length>7?'s':'')+' dans le livre de recettes</small>':'')+'</div>':'')+'</div>'
 document.body.append(banner)
 if(banner.showPopover)banner.showPopover()
 if(!quiet){
  for(let n=0;n<36;n++){
   const part=document.createElement('i'),a=2*Math.PI*n/36,r=(.56+.44*rand(n,8))*Math.min(295,W*.48,H*.45)
   let dx=Math.cos(a)*r,dy=Math.sin(a)*r*.9
   part.style.background=['#ffc236','#ff7047','#9df678','#fffad5','#4fe5ff'][n%5]
   banner.append(part)
   part.animate([{transform:'scale(0)',opacity:0},{offset:.12,opacity:1},{offset:.53,transform:'translate('+dx+'px,'+(dy-48)+'px) rotate(340deg)',opacity:1},{transform:'translate('+dx*1.25+'px,'+(dy+110)+'px) rotate(740deg)',opacity:0}],{duration:1640,delay:260+rand(n,4)*240,fill:'both'})
  }
 }
 ;[523,659,784,1047].forEach((f,i)=>tone13(f,f,i*.105+.12,.52,.038,'triangle'))
 levelTimer172=setTimeout(()=>banner.remove(),banner.classList.contains('long19')?5200:2650)
}
