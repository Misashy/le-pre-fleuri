const orchard11=[4,27,28,29],produce11=[14,25,26,27],dur11=[90,70,100,50],palette11=['#e93819','#af1239','#ffde2c','#ed3279']
const extras11=['Cerisier','Citronnier','Framboisier','Ruche','Mare aux canards']
const pics11=['🍒','🍋','🫐','🍯','🦆']
Object.assign(fees,{prop27:28,prop28:30,prop29:22,prop30:38,prop31:44})
s.pals??=[false,false]
function orchardPanel19(){
 return '<p>Choisis un emplacement libre. Les arbres donnent deux fruits par récolte. Après trois récoltes, touche la plante pour la tailler.</p><div class="catalog">'+[4,27,28,29,30,31].map((k,i)=>{
 let id=i?'prop'+k:'tree'
 return '<button class="part" onclick="edit(\''+id+'\')" '+(fees[id]>s.money?'disabled':'')+'><span>'+(i&&i<5?icon11(24+i):i?'🦆':'🍎')+'</span><b>'+(i?extras11[i-1]:'Pommier')+'</b><small>'+fees[id]+' pièces</small></button>'
 }).join('')+'</div><small>La ruche produit du miel toutes les 25 min. Donne 1 aliment pour poules aux canards pour obtenir 2 œufs de cane en 30 s.</small>'
}
function palsPanel19(){
 return '<p>Les compagnons se promènent dans la ferme et lui donnent de la vie.</p>'+[['Chien','🐶'],['Chat','🐱']].map(([n,e],i)=>'<div class="row"><div class="line"><span style="font-size:38px">'+e+'</span><div>'+n+'<small>'+(s.pals[i]?'Vit à la ferme':'25 pièces')+'</small></div></div>'+btn(s.pals[i]?'Adopté':'Adopter · 25 pièces','adopt11('+i+')',s.pals[i]||s.money<25)+'</div>').join('')
}
function nursery11(){return orchardPanel19()+'<h3>Compagnons</h3>'+palsPanel19()}
function adopt11(i){
 if(s.pals[i]||s.money<25)return
 s.money-=25;s.pals[i]=true;closePanel();change('Un nouveau compagnon à la ferme !',5)
}
function stage11(o){
 if(o[8]>=3)return 3
 let r=left(o[5]||0)
 if(!r)return 2
 return r>dur11[orchard11.indexOf(o[2])]*.52?0:1
}
function plant11(o,x,y){
 let k=orchard11.indexOf(o[2]),stage=stage11(o)
 if(k===0&&stage===2){shade(x,y,48,17,.6);sprite(4,x,y+8,97);return}
 c.save();c.translate(x,y)
 if(k===3)c.scale(.86,.61)
 shade(0,0,49,17,.62)
 for(let j of [-1,1]){line(0,-4,j*18,-39,8,'#703b24');line(0,-6,j*17,-40,4,'#a85b32')}
 line(0,0,0,-52,11,'#693b23');line(-2,-4,-2,-51,5,'#b6733c')
 for(let j=0;j<20;j++){
 let a=j*2.39,r=32*Math.sqrt(1-j/21),u=r*Math.cos(a),v=-48+r*.8*Math.sin(a)-j*.8
 puff(u,v,14,14,stage===3?'#b39541':j%2?'#8fbd36':'#6aa739',stage===3?'#795325':'#356827')
 }
 for(let j=0;j<18;j++){
 let a=j*2.39,r=36*Math.sqrt(1-j/19),u=r*Math.cos(a),v=-53+r*.82*Math.sin(a)
 if(stage===0){for(let m=0;m<5;m++)oval(u+3*Math.sin(m*1.257),v+3*Math.cos(m*1.257),2.6,2.6,k===1?'#ffbfce':'#fff8df');oval(u,v,2,2,'#fcc129')}
 if(stage===1||stage===2){
 let size=stage===1?2.7:5
 line(u,v,u+2,v-7,1.4,'#435817')
 puff(u,v,size,k===2?size*1.35:size,stage===1?'#bedc41':palette11[k],stage===1?'#6c9421':k===2?'#e98b15':'#881837',.42)
 oval(u-1,v-2,1.3,1,'#fffac9')
 if(k===1&&stage===2)puff(u+6,v+2,4,4,'#eb2841','#761126')
 }
 }
 c.restore()
 if(stage===3)label(x,y-74,'Tailler')
}
function fruit11(o){
 let i=orchard11.indexOf(o[2]),id=produce11[i]
 if(o[8]>=3){o[8]=0;o[5]=Date.now()+dur11[i]*1000;revision++;return change('Taille terminée · nouvelle floraison',2)}
 if(left(o[5]||0))return note(names[id]+' · '+left(o[5])+' s')
 if(used(0)+2>s.caps[0])return note('Silo plein · ouvre Stocks')
 s.stock[id]+=2;o[8]=(o[8]||0)+1;o[5]=Date.now()+dur11[i]*1000;s.records[1]+=2
 revision++;burst(...world(o));xp172(...world(o),3);drop18(.06,...world(o));change('+2 × '+names[id]+' · +3 XP',3)
}
function groveAt11(u,v){
 let [x,y]=xy(u,v)
 return targets.slice().reverse().find(a=>a.obj&&orchard11.includes(a.obj[2])&&Math.abs(a.x-x)<a.w/2&&y<a.y&&y>a.y-a.h)?.obj
}
let swipe11=null
function sweep11(x,y){
 let o=groveAt11(x,y)
 if(!o||swipe11.has(o))return
 swipe11.add(o);fruit11(o)
}
function apiary11(x,y){
 shade(x,y,46,16,.55)
 for(let i of [-1,1])line(x+i*15,y,x+i*15,y-16,6,'#813e22')
 for(let i=0;i<4;i++){let d=y-11-i*10;line(x-22,d,x+13,d+4,11,'#a85724');line(x-22,d-2,x+13,d+2,8,i%2?'#fab333':'#ffce54');line(x+13,d+2,x+25,d-4,9,'#b86a21')}
 poly7('#aa3926',[x-31,y-43],[x-8,y-69],[x+31,y-47],[x+13,y-37])
 poly7('#f26028',[x-31,y-43],[x-8,y-69],[x+13,y-37])
 oval(x-6,y-18,6,5,'#4e2f1e');flowers(x-28,y+5,4)
}
function ducks11(x,y){
 for(let [w,color] of [[52,'#829630'],[48,'#d89845'],[45,'#89e9de'],[40,'#39adcb']])oval(x,y,w,w*.49,color)
 for(let i=0;i<3;i++){let a=x-36+i*5;line(a,y-10,a-3,y-30-i*4,2,'#619428');line(a-3,y-30-i*4,a-3,y-36-i*4,4,'#995020')}
}
function gather11(o){
 let duck=o[2]===31
 if(left(o[5]||0))return note('Encore '+left(o[5])+' s')
 if(duck&&!o[5]){
 if(s.stock[63]<1)return note('Il faut 1 aliment pour poules · fabrique-le à la fabrique d’aliments')
 s.stock[63]--;o[5]=Date.now()+30000;return change('Canards nourris · 30 s')
 }
 let n=duck?2:1
 if(used(1)+n>s.caps[1])return panel('stock')
 s.stock[duck?29:28]+=n;o[5]=duck?0:Date.now()+45000;burst(...world(o));xp172(...world(o),5);drop18(.06,...world(o));change(duck?'+2 œufs de cane':'+1 pot de miel',5)
}
function life11(){
 for(let o of items){
 let k=o[2];if(k!==30&&k!==31||o===picked)continue
 let [x,y]=world(o);if(!inView9(x,y,95))continue
 if(k===30&&!s.light)for(let j=0;j<4;j++){
 let a=t*(1+j*.13)+j*2,u=x-14+34*Math.cos(a),v=y-27+24*Math.sin(a*2)
 oval(u,v-3,3,2+Math.sin(t*37),'#e7fcff');oval(u,v,4,2.6,'#37251a');oval(u,v,2,2.6,'#ffb300')
 }else if(k===31)for(let j=0;j<2;j++){
 let a=t*.95+j*Math.PI,u=x+22*Math.cos(a),v=y+9*Math.sin(a)
 c.save();c.translate(u,v);c.scale(Math.sin(a)>0?-1:1,1);knot9(0,0,13,4,'#affff0');puff(0,-5,10,6,'#fff8d8','#c99652');puff(6,-13,6,6,j?'#fff5cd':'#24876d','#225652');oval(12,-12,4,2,'#ff9815');oval(8,-14,1,1,'#302525');c.restore()
 }
 if(!left(o[5]||0))label(x,y-(k===30?83:51),k===30?'Miel':o[5]?'Œufs':'Aliment')
 }
 for(let i=0;i<2;i++)if(s.pals[i]){
 let both=s.pals[0]&&s.pals[1],a=both?t*.84-.31-i*.42:t*(i?.37:.5)+2*i,p=Math.sin(a),[x,y]=iso(-2+(i?.26:-.21),2.9+1.86*p)
 if(both&&!i){
 let [u,v]=iso(-2,2.9+1.86*Math.sin(t*.84))
 shade(u,v,8,3);puff(u,v-5-8*Math.abs(Math.sin(t*5)),5,5,'#ffec70','#df4720')
 }
 if(!inView9(x,y,65))continue
 let col=i?'#78707e':'#df9238',step=Math.sin(23*p)
 shade(x,y,19,6,.64);c.save();c.translate(x,y);c.scale(Math.cos(a)>0?-1:1,1)
 for(let m of [-1,1])for(let n of [-1,1])line(m*7,-10,m*7+step*3*n,-2-Math.max(0,step*m*n)*3,4,col)
 line(-9,-12,-15,-18+Math.sin(t*7)*4,4,col);if(i)line(-15,-18+Math.sin(t*7)*4,-16,-27,4,col)
 puff(0,-11,12,7,col,'#523129');line(8,-17,9,-7,4,'#df3825')
 c.translate(10,-17+step)
 for(let j of [-1,1])if(i)poly7(col,[j*9,-3],[j*8,-14],[j,-6]);else puff(j*8,0,4,8,'#844521','#4a281a',-j*.35)
 puff(0,0,9,9,col,'#653727');puff(4,4,6,4,'#fff8dc','#c8884e');oval(6,2,2,1.4,'#422621')
 for(let j of [-2,5])eye27(j,-2,1.35);blush27(7,3,.6)
 c.restore()
 }
}
function icon11(i){
 let art=''
 if(i===25)art='<path fill="none" stroke="#548625" stroke-width="4" d="M17 37Q37 28 36 7L48 39"/><path fill="#8eb72e" d="M36 8Q18 2 9 13Q30 25 36 8"/><circle fill="#cb1938" cx="17" cy="41" r="13"/><circle fill="#f43142" cx="45" cy="45" r="14"/><path stroke="white" fill="none" d="M9 39l5-5M37 43l5-5"/>'
 if(i===26)art='<path fill="#ffce21" d="M4 50Q10 45 9 35Q10 14 35 13L50 9Q56 12 55 18L56 30Q54 53 24 55L9 59Z"/><path fill="#94c83a" d="M50 10Q29 -3 15 7Q24 20 50 10"/><path fill="none" stroke="#fff9a3" stroke-width="5" d="M16 34Q18 23 32 20"/>'
 if(i===27)art='<path fill="#8cbf34" d="M31 25L9 7L28 11L31 2L38 12L55 7L44 25Z"/>'+[[21,24],[33,21],[45,24],[15,34],[27,33],[40,33],[50,35],[22,44],[34,44],[43,45],[32,53]].map(([x,y])=>'<circle fill="#e83963" cx="'+x+'" cy="'+y+'" r="8"/><circle stroke="none" fill="#ff9bac" cx="'+(x-2)+'" cy="'+(y-2)+'" r="2"/>').join('')
 if(i===28)art='<rect x="11" y="13" width="42" height="46" rx="12" fill="#f9951c"/><path fill="#ffd94b" d="M13 16H51V31Q46 42 43 27L34 28Q31 54 25 29H12Z"/><rect x="9" y="6" width="46" height="12" rx="4" fill="#c87930"/><path fill="#fffbbe" d="M23 39l9-5 9 5v10l-9 5-9-5Z"/>'
 if(i===29)art='<path fill="#b9e8d2" d="M32 4C13 4 -4 57 32 58C68 57 51 4 32 4Z"/><path stroke="white" stroke-width="6" d="M21 25l5-9"/><circle cx="36" cy="43" r="2" fill="#94745a"/><circle cx="41" cy="35" r="1.5" fill="#94745a"/>'
 return '<svg class="icon" viewBox="0 0 64 64" stroke="#813e1a" stroke-linejoin="round" stroke-linecap="round" stroke-width="2">'+art+'</svg>'
}
