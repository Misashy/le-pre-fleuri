const kind=()=>holding?.[2]||Number(tool.slice(4))||({tree:4,pine:5,field:8})[tool]
for(let i=0;i<8;i++)fees['site'+(10+i)]=i<3?animalPrice[i]:shopPrice[i-3]
fees.site10=0;fees.site18=48;fees.site19=70
function starter(){
if(built(10))return
let slots=[]
for(let i=b[0]+1;i<b[1];i++)for(let j=b[2]+1;j<b[3];j++)if(valid(i,j,[i,j,10]))slots.push([i,j,10])
let score=([i,j])=>i*i+(j-4)**2
if(slots.length){items.push(slots.sort((a,b)=>score(a)-score(b))[0]);save()}}
function world(o){let d=placeOffset(o);return iso(o[0]+d,o[1]+d)}
function siteArt(k,x,y,flip){
if(k>=32)return shop18(k,x,y,flip)
if(k>=18)return ranch9(k,x,y,flip)
if(k>=16)return atelier(k,x,y,flip)
if(k>=13){shade(x+4,y,77,31,.6);sprite(k,x,y+34,128,flip);return}
habitat(k-10,x,y,flip)}
function livestock(){
for(let k of [10,11,12,18,19]){
let o=built(k);if(!o||o===picked||!inView9(...world(o)))continue
let i=penIndex(k)
flock7(i>=3?i+1:i,o,s.herd[i].count,s.herd[i].end)
animalMasks[i]?.()
}
if(!tool)for(let k of [10,11,12,13,14,15,16,17,18,19,32,33,34,35,36,53,54,55,56,57,58,59]){
let o=built(k);if(!o||!inView9(...world(o)))continue
let [x,y]=world(o),end=isPen(k)?s.herd[penIndex(k)].end:s.works[shopIndex(k)].jobs[0]?.end
if(!end||!isPen(k)&&!left(end))continue
let r=left(end),h=y-(isPen(k)?118:123)
if(isPen(k))x+=46
let w=label(x,h,r?r+' s':'Prêt !',r?'#fff5ce':'#cafa77')
targets.push({obj:o,x,y:h+18/z,w,h:36/z})
}}
let animalMasks=[]
function truck(){
if(tool||viewing17)return
let rem=((s.truck||0)-Date.now())/1000,travel=rem>0?Math.min(1,(10-rem)/3,rem/3):0
let d=.65+(b[3]+2.7)*travel,[x,y]=iso(-2,d)
if(travel>=1)return
c.save();c.globalAlpha=Math.min(1,(1-travel)*8)
shade(x,y+3,56,17,.64);sprite(16,x,y+20,91,rem<=0||rem>3,rem>0?.015*Math.sin(t*21):0)
c.restore()
targets.push({truck:true,x,y:y+20,w:80,h:73})
}
if(!viewing17)starter()
launch()
