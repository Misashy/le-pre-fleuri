const viewing17=typeof location!=='undefined'&&location.search==='?visite=17'&&window.parent!==window
function hydrate17(state){
 const v=window.parent.picture17
 if(!v)return
 let [house,fence,color,sign,trim,dog,cat]=v.look
 state.plots=[]
 state.farm={bounds:v.bounds.slice(),items:v.items.map(([x,y,k,f,c,r])=>{
  let o=[x,y,k,null,!!f]
  if(k===8){o[3]=state.plots.length;state.plots.push(c===-1?null:{t:c,end:1})}
  if(r)o[6]=r
  return o
 })}
 state.tiles=Object.fromEntries(v.tiles.map(([x,y,n])=>[x+','+y,n]))
 state.herd=v.herd.map(([count,large,tint,baby])=>({count,large,tint,baby:baby?Date.now()+120000:0,end:0}))
 Object.assign(state,{style9:house,fence9:fence,pals:[!!dog,!!cat],shop16:{color,sign,trim,lots:0,history:[],units:0,earned:0},sound:false,climate:'soleil'})
}
if(viewing17)document.body.classList.add('readonly17')
