// V21 · nouvelles cultures (64 à 97), champs labourés plus réalistes, ruche animée.
// Chargé après fete20.js et avant cloud18.js. Les niveaux et durées sont propres au Pré Fleuri.
// [nom, niveau, secondes, prix du semis, prix de vente, plante, icône, couleur, couleur 2]
const crops21=[
 ['Soja',2,25,3,6,'bush:pod','pods','#a9c95a'],
 ['Canne à sucre',3,35,4,7,'cane','cane','#a7cf5f'],
 ['Haricot noir',3,20,3,5,'bush:pod','beans','#3a2f45'],
 ['Pomme de terre',4,45,4,8,'bush:flower','tuber','#c99a5b','#f6f1ff'],
 ['Citrouille',4,60,6,12,'ground:pumpkin','pumpkin','#f08a1c'],
 ['Indigo',5,50,5,10,'bush:flower','flower','#5a48c8','#5a48c8'],
 ['Coton',5,55,5,10,'bush:puff','cotton','#ffffff'],
 ['Piment',6,50,5,10,'bush:long','pepper','#e0261b'],
 ['Camomille',6,25,4,8,'flower:small','flower','#ffffff','#ffd21f'],
 ['Laitue',7,35,4,8,'head','head','#9bd659'],
 ['Riz',7,30,4,7,'grain','grain','#e8d68a'],
 ['Tournesol',8,45,5,10,'sunflower','flower','#ffcc1a','#7a4a1c'],
 ['Ail',8,25,4,7,'bulb','bulb','#f3ecd8'],
 ['Oignon',9,60,5,11,'bulb','bulb','#c0703a'],
 ['Chou',9,40,5,9,'head','head','#86bd74'],
 ['Sésame',10,40,5,9,'grain','seeds','#efe2b8'],
 ['Ananas',10,50,6,12,'pineapple','pineapple','#e8b52a'],
 ['Lys',11,45,6,12,'flower:big','flower','#ff9ec4','#fff1a8'],
 ['Concombre',11,30,5,9,'ground:cucumber','cucumber','#4d9a2e'],
 ['Betterave',12,35,5,9,'root','root','#8e1745'],
 ['Asperge',12,70,7,14,'spears','spears','#79a83a'],
 ['Poivron',13,65,6,13,'bush:round','bell','#f04a1a'],
 ['Gingembre',14,60,6,13,'cane','ginger','#d9a95c'],
 ['Feuille de thé',14,75,7,15,'bush:none','leaves','#3f8a3a'],
 ['Pivoine',15,60,7,14,'flower:big','flower','#e84a8a','#ffd0e2'],
 ['Brocoli',15,40,6,11,'broccoli','broccoli','#3f7f34'],
 ['Raisin',16,60,7,14,'bush:cluster','grapes','#6b2f8a'],
 ['Menthe',16,55,6,12,'bush:none','leaves','#47b36b'],
 ['Fruit de la passion',17,40,7,13,'bush:round','round','#5b2a4e'],
 ['Champignon',17,20,5,9,'mushroom','mushroom','#d6b49a'],
 ['Aubergine',18,35,6,11,'bush:long','eggplant','#4a2559'],
 ['Pastèque',19,75,8,16,'ground:melon','melon','#2f7d32'],
 ['Pois chiche',20,40,6,11,'bush:pod','beans','#d2b56f'],
 ['Avoine',20,15,3,5,'grain','grain','#d7c27a']]
const first21=names.length
const level21={0:1,1:1,2:1,12:1,13:1}
crops21.forEach(([n,l,t,c0,p],k)=>{let id=first21+k;names.push(n);price.push(p);secs[id]=t;cost[id]=c0;level21[id]=l;siloIDs11.push(id)})
while(s.stock.length<names.length)s.stock.push(0)
const crop21=id=>id>=first21&&id<first21+crops21.length?crops21[id-first21]:null
const seedList21=()=>[0,1,2,12,13,...crops21.map((_,k)=>first21+k)]
const openSeeds21=()=>seedList21().filter(id=>levelNow()>=(level21[id]||1))

// ---------- Dessins (SVG) ----------
const L21='#4f9a2e',D21='#2f6a1f',K21=' stroke="#3b2410" stroke-width="1.2" stroke-linejoin="round"'
const leaf21=(x,y,r,a,col=L21)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+(r*.45)+'" transform="rotate('+a+' '+x+' '+y+')" fill="'+col+'"'+K21+'/>'
function plantSvg21(id){
 let [,,,,,shape,,a,b]=crop21(id),[kind,v]=shape.split(':'),g=''
 if(kind==='bush'){
  g+=leaf21(20,44,12,0,D21)+leaf21(12,36,9,-35)+leaf21(28,36,9,35)+leaf21(15,26,9,-60)+leaf21(25,26,9,60)+leaf21(20,20,8,90)+leaf21(20,34,10,0,'#6bb83a')
  let spots=[[12,30],[27,29],[20,24],[16,38],[25,39]]
  for(let [x,y] of spots){
   if(v==='pod')g+='<path d="M'+x+' '+y+'q4 4 1 10q-3-4-1-10" fill="'+a+'"'+K21+'/>'
   if(v==='puff')g+='<circle cx="'+x+'" cy="'+y+'" r="4.2" fill="#fff"'+K21+'/><circle cx="'+(x-1)+'" cy="'+(y-1)+'" r="1.6" fill="#f0ece0"/>'
   if(v==='flower')g+='<circle cx="'+x+'" cy="'+y+'" r="3.2" fill="'+b+'"'+K21+'/><circle cx="'+x+'" cy="'+y+'" r="1.2" fill="#ffd43b"/>'
   if(v==='round')g+='<circle cx="'+x+'" cy="'+y+'" r="3.8" fill="'+a+'"'+K21+'/><circle cx="'+(x-1.2)+'" cy="'+(y-1.3)+'" r="1.1" fill="#fff8"/>'
   if(v==='long')g+='<path d="M'+x+' '+(y-2)+'q4 1 3 9q-1 4-3 3q-3-6 0-12" fill="'+a+'"'+K21+'/><path d="M'+(x-1)+' '+(y-3)+'h3" stroke="#3f7a22" stroke-width="2"/>'
   if(v==='cluster')g+=[[0,0],[3,0],[1.5,2.6],[-1.5,2.6],[4.5,2.6],[0,5.2],[3,5.2],[1.5,7.8]].map(([dx,dy])=>'<circle cx="'+(x-1.5+dx)+'" cy="'+(y+dy)+'" r="1.8" fill="'+a+'" stroke="#2c1035" stroke-width=".6"/>').join('')
  }
 }
 if(kind==='cane'){for(let i=0;i<5;i++){let x=10+5*i,top=6+(i%2)*6;g+='<path d="M'+x+' 50V'+top+'" stroke="'+(id===first21+22?'#8bbf4f':a)+'" stroke-width="3.2"/>';for(let y=top+6;y<48;y+=8)g+='<path d="M'+(x-2)+' '+y+'h4" stroke="#6b8a2f" stroke-width="1.2"/>';g+=leaf21(x+(i%2?5:-5),top+12,7,i%2?30:-30)}}
 if(kind==='grain'){for(let i=0;i<6;i++){let x=8+5*i,tip=x+(i-2.5)*1.6;g+='<path d="M20 50Q'+x+' 30 '+tip+' 10" stroke="#8aa346" stroke-width="1.6" fill="none"/><ellipse cx="'+tip+'" cy="10" rx="2.4" ry="6" fill="'+a+'"'+K21+' transform="rotate('+((i-2.5)*6)+' '+tip+' 10)"/>'}g+=leaf21(13,38,8,-55)+leaf21(27,38,8,55)}
 if(kind==='flower'){let big=v==='big',r=big?6:3.5;for(let [x,y,h] of [[11,16,1],[20,8,1],[29,15,1],[15,26,0],[26,24,0]]){g+='<path d="M20 50Q'+x+' '+(y+20)+' '+x+' '+y+'" stroke="#5a9a2f" stroke-width="1.6" fill="none"/>';for(let k=0;k<(big?6:8);k++){let t=k*Math.PI*2/(big?6:8);g+='<ellipse cx="'+(x+Math.cos(t)*r*.7).toFixed(1)+'" cy="'+(y+Math.sin(t)*r*.7).toFixed(1)+'" rx="'+r*.6+'" ry="'+r*.32+'" transform="rotate('+(t*57.3).toFixed(0)+' '+(x+Math.cos(t)*r*.7).toFixed(1)+' '+(y+Math.sin(t)*r*.7).toFixed(1)+')" fill="'+a+'" stroke="#6b2a40" stroke-width=".6"/>'}g+='<circle cx="'+x+'" cy="'+y+'" r="'+r*.32+'" fill="'+b+'"/>'}g+=leaf21(14,40,7,-40)+leaf21(26,40,7,40)}
 if(kind==='sunflower'){g+='<path d="M20 50V12" stroke="#5a9a2f" stroke-width="3"/>'+leaf21(13,34,8,-30)+leaf21(27,28,8,30)+leaf21(14,22,6,-20);for(let k=0;k<12;k++){let t=k*Math.PI/6;g+='<ellipse cx="'+(20+Math.cos(t)*7).toFixed(1)+'" cy="'+(11+Math.sin(t)*7).toFixed(1)+'" rx="4.5" ry="2" transform="rotate('+(t*57.3).toFixed(0)+' '+(20+Math.cos(t)*7).toFixed(1)+' '+(11+Math.sin(t)*7).toFixed(1)+')" fill="'+a+'" stroke="#a86a00" stroke-width=".6"/>'}g+='<circle cx="20" cy="11" r="5" fill="'+b+'"'+K21+'/>'}
 if(kind==='head'){g+=leaf21(10,42,10,-20,D21)+leaf21(30,42,10,20,D21)+'<circle cx="20" cy="36" r="13" fill="'+a+'"'+K21+'/><path d="M12 34q8-8 16 0M14 40q6-5 12 0M20 24v14" stroke="#ffffff88" stroke-width="1.4" fill="none"/>'+leaf21(9,34,8,-50,a)+leaf21(31,34,8,50,a)}
 if(kind==='broccoli'){g+='<path d="M20 50V32M16 48l4-10M24 48l-4-10" stroke="#8cbf5a" stroke-width="4"/>'+leaf21(9,40,9,-30,'#5b9a3a')+leaf21(31,40,9,30,'#5b9a3a');for(let [x,y] of [[13,28],[20,24],[27,28],[16,33],[24,33],[20,29]])g+='<circle cx="'+x+'" cy="'+y+'" r="5.5" fill="'+a+'" stroke="#1f4a1a" stroke-width=".8"/><circle cx="'+(x-1.5)+'" cy="'+(y-1.5)+'" r="1.4" fill="#6fae5a"/>'}
 if(kind==='bulb'||kind==='root'){for(let i=0;i<5;i++)g+='<path d="M20 44Q'+(10+5*i)+' 26 '+(8+6*i)+' '+(6+(i%2)*5)+'" stroke="'+(kind==='bulb'?'#6fae3a':L21)+'" stroke-width="'+(kind==='bulb'?2.4:1.6)+'" fill="none"/>'+(kind==='root'?leaf21(8+6*i,10+(i%2)*5,5,(i-2)*25,'#5ca33a'):'');g+='<ellipse cx="20" cy="45" rx="'+(kind==='bulb'?8:9)+'" ry="6" fill="'+a+'"'+K21+'/>'}
 if(kind==='spears'){for(let i=0;i<6;i++){let x=9+4.5*i,top=8+(i*7)%16;g+='<path d="M'+x+' 50V'+top+'" stroke="'+a+'" stroke-width="3.4" stroke-linecap="round"/><path d="M'+(x-2)+' '+(top+3)+'l2-3 2 3" fill="#5d7f2a"/>'}}
 if(kind==='pineapple'){for(let i=0;i<7;i++)g+=leaf21(20+(i-3)*3,24-Math.abs(i-3)*1,9,90+(i-3)*22,'#4c8f3a');g+='<ellipse cx="20" cy="38" rx="8" ry="11" fill="'+a+'"'+K21+'/><path d="M13 32l14 12M13 40l12-10M15 46l12-10M12 36l9 9" stroke="#9a6a12" stroke-width=".9"/>'+leaf21(10,45,8,-15,D21)+leaf21(30,45,8,15,D21)}
 if(kind==='mushroom'){for(let [x,y,r] of [[12,38,7],[25,34,9],[18,44,5]])g+='<path d="M'+(x-2)+' '+(y+1)+'h4v'+(r*.8)+'h-4Z" fill="#fff4e0"'+K21+'/><path d="M'+(x-r)+' '+(y+1)+'q'+r+'-'+(r*1.4)+' '+(2*r)+' 0Z" fill="'+a+'"'+K21+'/><circle cx="'+(x-r*.3)+'" cy="'+(y-r*.35)+'" r="'+r*.18+'" fill="#fff8"/>'}
 if(kind==='ground'){
  g+=leaf21(8,38,10,-15,D21)+leaf21(32,38,10,15,D21)+leaf21(14,30,8,-40)+leaf21(26,30,8,40)+'<path d="M6 44q10-8 28-2" stroke="#4f8a2a" stroke-width="1.6" fill="none"/>'
  if(v==='pumpkin')g+='<ellipse cx="20" cy="42" rx="13" ry="8" fill="'+a+'"'+K21+'/><path d="M14 36q-2 6 0 13M20 34v15M26 36q2 6 0 13" stroke="#b55a0b" stroke-width="1.2" fill="none"/><path d="M20 34q1-4 4-5" stroke="#5a7a22" stroke-width="2.2" fill="none"/>'
  if(v==='melon')g+='<ellipse cx="20" cy="42" rx="14" ry="8" fill="'+a+'"'+K21+'/><path d="M9 38q11 4 22 0M8 43q12 4 24 0M10 47q10 3 20 0" stroke="#9fd16a" stroke-width="2" fill="none"/>'
  if(v==='cucumber')g+=[[13,42,-20],[26,44,15]].map(([x,y,r])=>'<ellipse cx="'+x+'" cy="'+y+'" rx="8" ry="3.4" transform="rotate('+r+' '+x+' '+y+')" fill="'+a+'"'+K21+'/>').join('')+'<circle cx="20" cy="30" r="2.4" fill="#ffd43b"/>'
 }
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 50" width="80" height="100">'+g+'</svg>'
}
function iconSvg21(id){
 let [,,,,,,ic,a,b]=crop21(id),g='',S=' stroke="#6b3a14" stroke-width="1.6" stroke-linejoin="round"'
 if(ic==='pods')g='<path d="M8 30q10-16 24-22q-2 14-18 26Z" fill="'+a+'"'+S+'/><circle cx="16" cy="25" r="3" fill="#d7ec8f"/><circle cx="21" cy="20" r="3" fill="#d7ec8f"/><circle cx="26" cy="15" r="3" fill="#d7ec8f"/>'
 if(ic==='beans')g=[[13,24],[22,18],[26,27],[16,31],[20,25]].map(([x,y])=>'<ellipse cx="'+x+'" cy="'+y+'" rx="5" ry="3.4" transform="rotate(-25 '+x+' '+y+')" fill="'+a+'"'+S+'/><ellipse cx="'+(x-1.5)+'" cy="'+(y-1)+'" rx="1.4" ry=".8" fill="#fff6"/>').join('')
 if(ic==='cane')g='<path d="M12 36L22 4M19 37L29 5" stroke="'+a+'" stroke-width="5" stroke-linecap="round"/><path d="M13 30l5 1M16 20l5 1M23 30l5 1M26 18l5 1" stroke="#6b8a2f" stroke-width="1.6"/>'+'<path d="M22 6q8 0 12-4" stroke="#4f9a2e" stroke-width="2.4" fill="none"/>'
 if(ic==='tuber')g=[[14,24,9,7],[25,27,8,6]].map(([x,y,rx,ry])=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+a+'"'+S+'/><circle cx="'+(x-2)+'" cy="'+(y-1)+'" r=".9" fill="#7a5530"/><circle cx="'+(x+3)+'" cy="'+(y+2)+'" r=".9" fill="#7a5530"/>').join('')
 if(ic==='pumpkin')g='<ellipse cx="20" cy="24" rx="15" ry="11" fill="'+a+'"'+S+'/><path d="M13 15q-3 9 0 19M20 13v22M27 15q3 9 0 19" stroke="#b55a0b" stroke-width="1.4" fill="none"/><path d="M20 13q0-6 5-8" stroke="#5a7a22" stroke-width="3" fill="none"/>'
 if(ic==='flower'){let big=id===first21+11;g='<path d="M20 38V20" stroke="#5a9a2f" stroke-width="2.4"/>'+leaf21(15,31,6,-30).replace(K21,S)+leaf21(25,29,6,30).replace(K21,S);for(let k=0;k<(big?12:6);k++){let t=k*Math.PI*2/(big?12:6),x=(20+Math.cos(t)*7).toFixed(1),y=(14+Math.sin(t)*7).toFixed(1);g+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+(big?5:6)+'" ry="'+(big?2.2:3.4)+'" transform="rotate('+(t*57.3).toFixed(0)+' '+x+' '+y+')" fill="'+a+'"'+S+'/>'}g+='<circle cx="20" cy="14" r="'+(big?6:3.6)+'" fill="'+b+'"'+S+'/>'}
 if(ic==='cotton')g='<path d="M20 38V24" stroke="#7a5530" stroke-width="2.4"/>'+[[14,18],[26,18],[20,11],[20,22]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="7" fill="#fff"'+S+'/>').join('')+'<path d="M12 26l8-3 8 3" stroke="#8a5a2a" stroke-width="2" fill="none"/>'
 if(ic==='pepper')g='<path d="M24 6q3 3 0 6q-12 6-14 24q-4-14 6-26Z" fill="'+a+'"'+S+'/><path d="M22 4q2-2 6 0" stroke="#3f7a22" stroke-width="3" fill="none"/>'
 if(ic==='head')g='<circle cx="20" cy="22" r="15" fill="'+a+'"'+S+'/><path d="M8 22q12-12 24 0M11 29q9-8 18 0M20 8v26" stroke="#fff8" stroke-width="1.6" fill="none"/>'
 if(ic==='grain')g=[0,1,2,3,4].map(i=>{let x=10+5*i;return '<path d="M20 38L'+x+' 12" stroke="#a88a3a" stroke-width="1.6"/><ellipse cx="'+x+'" cy="10" rx="3" ry="7" fill="'+a+'"'+S+'/>'}).join('')+'<path d="M14 30h12" stroke="#c0392b" stroke-width="3"/>'
 if(ic==='seeds')g='<path d="M8 32q12-28 24 0Z" fill="#c98a4a"'+S+'/>'+[[14,26],[19,22],[24,26],[17,30],[22,30],[20,17]].map(([x,y])=>'<ellipse cx="'+x+'" cy="'+y+'" rx="2.4" ry="1.4" fill="'+a+'" stroke="#8a6a3a" stroke-width=".6"/>').join('')
 if(ic==='bulb')g='<path d="M20 6q2 8 0 10M17 7q2 6 3 9M23 7q-2 6-3 9" stroke="#6fae3a" stroke-width="2" fill="none"/><path d="M20 15q14 6 11 16q-3 7-11 7q-8 0-11-7q-3-10 11-16Z" fill="'+a+'"'+S+'/><path d="M14 22q-2 8 2 14M26 22q2 8-2 14M20 17v20" stroke="#0002" stroke-width="1.2" fill="none"/>'
 if(ic==='root')g='<path d="M18 13q-6-8-10-8M20 12V3M22 13q6-8 10-8" stroke="#4f9a2e" stroke-width="2.4" fill="none"/><path d="M20 12q13 2 11 14q-3 10-11 14q-8-4-11-14q-2-12 11-14Z" fill="'+a+'"'+S+'/>'
 if(ic==='spears')g=[10,16,22,28].map((x,i)=>'<path d="M'+x+' 38L'+(x+2)+' 6" stroke="'+a+'" stroke-width="4.4" stroke-linecap="round"/><path d="M'+(x+.5)+' 10l1.5-4 1.5 4" fill="#5d7f2a"/>').join('')+'<path d="M8 30h26" stroke="#c0392b" stroke-width="3"/>'
 if(ic==='bell')g='<path d="M20 10q14-2 13 14q-1 12-13 12q-12 0-13-12q-1-16 13-14Z" fill="'+a+'"'+S+'/><path d="M20 10q0-6 4-7" stroke="#3f7a22" stroke-width="3" fill="none"/><path d="M14 16q-2 8 1 14" stroke="#fff8" stroke-width="2" fill="none"/>'
 if(ic==='ginger')g='<path d="M6 26q2-10 12-8q4-10 10-6q8 0 6 10q-2 8-12 6q-4 8-12 4q-6-2-4-6Z" fill="'+a+'"'+S+'/><path d="M12 24q4-2 6 0M22 18q2 2 6 0" stroke="#8a5a2a" stroke-width="1" fill="none"/>'
 if(ic==='leaves')g=leaf21(14,24,12,-40,a).replace(K21,S)+leaf21(26,20,12,40,a).replace(K21,S)+leaf21(20,14,10,90,'#6fbf5a').replace(K21,S)+'<path d="M20 36V14" stroke="#2f6a1f" stroke-width="1.4"/>'
 if(ic==='broccoli')g='<path d="M17 38l1-14h4l1 14Z" fill="#9ccc65"'+S+'/>'+[[11,19],[20,13],[29,19],[15,24],[25,24],[20,20]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="6.5" fill="'+a+'"'+S+'/>').join('')
 if(ic==='grapes')g='<path d="M20 6v6M20 8q6-6 12-2" stroke="#6b4a1e" stroke-width="2" fill="none"/>'+[[14,14],[20,14],[26,14],[17,20],[23,20],[29,20],[11,20],[14,26],[20,26],[26,26],[17,32],[23,32],[20,37]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="3.8" fill="'+a+'" stroke="#2c1035" stroke-width="1"/>').join('')
 if(ic==='round')g=[[14,24],[25,20]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="9" fill="'+a+'"'+S+'/><circle cx="'+(x-3)+'" cy="'+(y-3)+'" r="2" fill="#fff6"/>').join('')+'<ellipse cx="18" cy="31" rx="7" ry="4" fill="#ffd34d"'+S+'/>'
 if(ic==='mushroom')g='<path d="M16 22h8v14h-8Z" fill="#fff4e0"'+S+'/><path d="M5 23q15-24 30 0Z" fill="'+a+'"'+S+'/><circle cx="14" cy="15" r="2" fill="#fff8"/><circle cx="24" cy="13" r="1.6" fill="#fff8"/>'
 if(ic==='pineapple'){g='';for(let i=0;i<5;i++)g+=leaf21(20+(i-2)*3,9,7,90+(i-2)*25,'#4c8f3a').replace(K21,S);g+='<ellipse cx="20" cy="26" rx="10" ry="12" fill="'+a+'"'+S+'/><path d="M12 20l16 14M12 30l14-14M14 36l12-10M15 16l12 12" stroke="#9a6a12" stroke-width="1"/>'}
 if(ic==='cucumber')g='<ellipse cx="20" cy="21" rx="16" ry="7" transform="rotate(-30 20 21)" fill="'+a+'"'+S+'/><path d="M10 26l18-11" stroke="#9fd16a" stroke-width="2"/><circle cx="15" cy="22" r=".9" fill="#d8f0b0"/><circle cx="24" cy="18" r=".9" fill="#d8f0b0"/>'
 if(ic==='eggplant')g='<path d="M24 10q8 4 4 16q-4 12-14 10q-8-4-2-14q4-8 12-12Z" fill="'+a+'"'+S+'/><path d="M22 6l2 6l6-2l-4 4" fill="#4f8a2a"'+S+'/><path d="M14 26q2-6 6-10" stroke="#fff6" stroke-width="2" fill="none"/>'
 if(ic==='melon')g='<path d="M4 18a16 16 0 0 0 32 0Z" fill="#2f7d32"'+S+'/><path d="M7 18a13 13 0 0 0 26 0Z" fill="#ff4d5e"/>'+[[14,22],[20,26],[26,22],[17,30],[23,30]].map(([x,y])=>'<ellipse cx="'+x+'" cy="'+y+'" rx="1" ry="1.6" fill="#2b1b16"/>').join('')
 return '<svg class="icon" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">'+g+'</svg>'
}
// Images des plantes pour le canevas : imgs[cropSprite(id)] = imgs[id+8]
const cropPics21={}
for(let k=0;k<crops21.length;k++){
 let id=first21+k,img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(plantSvg21(id));imgs[cropSprite(id)]=img
 let ico=new Image();ico.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(iconSvg21(id).replace('class="icon" ','width="80" height="80" '));cropPics21[id]=ico
}
const art0_21=art18
art18=function(id){return crop21(id)?iconSvg21(id).replace('class="icon"','class="icon" style="width:36px;height:36px"'):art0_21(id)}
const glyph0_21=glyph18
glyph18=function(id,x,y){let img=cropPics21[id];if(img&&img.complete&&img.naturalWidth)return c.drawImage(img,x-13,y-21,26,26);return glyph0_21(id,x,y)}

// ---------- Champs labourés ----------
function field(o,x,y){
 let p=s.plots[o[3]],r=p?left(p.end):0,wet=!!p
 // Bord surélevé, terre travaillée
 diamond(x,y+6,.99,'#5a2a10');diamond(x,y+3,.99,'#7a3e1a')
 diamond(x,y,.97,wet?'#7d4220':'#9a5a2c',wet?'#5b2c12':'#c48444')
 // Sillons : creux sombres et buttes éclairées
 const rows=[-.36,-.12,.12,.36]
 for(let i of rows){
  let a=iso(i,-.42),d=iso(i,.42)
  line(x+a[0],y+a[1]+1,x+d[0],y+d[1]+1,8,wet?'#4e230d':'#6d3416')
  line(x+a[0],y+a[1]-2,x+d[0],y+d[1]-2,6,wet?'#94552a':'#b4703a')
  line(x+a[0]+1,y+a[1]-4,x+d[0]+1,y+d[1]-4,1.6,wet?'#b06e3a':'#d79a5c')
 }
 for(let n=0;n<10;n++){let q=iso(rand(o[3]+n,3)*.8-.4,rand(n,o[3]+7)*.8-.4);oval(x+q[0],y+q[1],1.3,.8,'#4a210b88')}
 if(!p){line(x-6,y,x+6,y,3,'#ffdfa5');line(x,y-6,x,y+6,3,'#ffdfa5');return}
 let stage=clamp(1-r/secs[p.t],0,1),ready=!r,pts=[]
 for(let i of rows)for(let j of [-.27,0,.27])pts.push(iso(i,j))
 pts.sort((m,n)=>m[1]-n[1])
 for(let [a,d] of pts){
  let u=x+a,v=y+d-2,seedOf=rand(Math.round(u),Math.round(v))
  if(stage<.3){
   let h=3+stage*22
   for(let j of [-1,1]){line(u,v,u+j*h*.35,v-h*.6,1.6,'#5f9a2f');oval(u+j*h*.35,v-h*.6,2.6,1.3,'#9ad23c')}
  }else{
   let w=(9+15*stage)*(crop21(p.t)?1.15:1)*(.92+.16*seedOf)
   sprite(cropSprite(p.t),u,v+1.5,w,seedOf>.5,.05*Math.sin(t*1.3+u*.05))
  }
  // Butte de terre sur le pied : la plante sort du sol
  oval(u,v+1.2,5.2,2.3,wet?'#8c4c22':'#a8622f');oval(u-1,v+.4,3,1,wet?'#a8653a':'#c37d45')
 }
 if(r)label(x,y-34,r+' s')
 else if(!s.light){let k=(t*1.6+o[3])%3;if(k<1){c.save();c.globalAlpha=Math.sin(k*Math.PI);c.fillStyle='#fff7c2';c.font='14px sans-serif';c.fillText('✨',x+18,y-26);c.restore()}}
}

// ---------- Éventail et menus de graines ----------
let page21=0
function fan11(o){
 let [x,y]=world(o),u=(x-X)*z+W/2,v=(y-Y)*z+H/2,r=Math.min(132,W*.38),box=$('fan11')
 fanTarget11=o
 fanWidth11=innerWidth;fanHeight11=innerHeight
 box.style.left=clamp(u,r+32,W-r-32)+'px';box.style.top=clamp(v,48,H-48)+'px'
 let list=openSeeds21(),per=6,pages=Math.ceil(list.length/per);page21=Math.min(page21,pages-1)
 let shown=list.slice(page21*per,page21*per+per),n=shown.length
 box.innerHTML=shown.map((id,i)=>{
  let a=(i-(n-1)/2)*.62
  return '<button class="cream" style="left:'+Math.sin(a)*r+'px;top:'+(v<175?1:-1)*Math.cos(a)*r+'px" aria-label="Semer '+names[id]+'" data-seed="'+id+'" onclick="sow11('+id+')">'+product(id)+'<small>'+names[id]+'</small></button>'
 }).join('')+'<button class="wood" aria-label="Fermer les graines" onclick="hide11()">×</button>'+
 (pages>1?'<button class="wood page21" style="left:-46px;top:'+(v<175?-6:6)+'px" aria-label="Graines précédentes" onclick="event.stopPropagation();page21=(page21+'+(pages-1)+')%'+pages+';fan11(fanTarget11)">‹</button><button class="wood page21" style="left:46px;top:'+(v<175?-6:6)+'px" aria-label="Graines suivantes" onclick="event.stopPropagation();page21=(page21+1)%'+pages+';fan11(fanTarget11)">›</button><b class="dots21" style="top:'+(v<175?-40:30)+'px">'+(page21+1)+' / '+pages+'</b>':'')
 box.hidden=false
}
function plantMenu(){
 let lv=levelNow()
 return seedList21().map(i=>{
  let need=level21[i]||1,lock=lv<need
  return '<div class="row'+(lock?' locked18':'')+'">'+product(i)+'<div>'+names[i]+' × '+s.stock[i]+'<small>'+(lock?'🔒 Niveau '+need+' · ':'')+'Pousse en '+fmt18(secs[i])+' · '+cost[i]+' pièces à vide · vente '+price[i]+' pièces</small></div>'+(lock?'':btn('Choisir','closePanel();choose('+i+')'))+'</div>'
 }).join('')
}
const seedCard0_21=seedCard18
seedCard18=function(id){let h=seedCard0_21(id),l=level21[id];return l>1?h.replace('</dl>','<dt>🔓 Niveau</dt><dd>'+l+'</dd></dl>'):h}
// Nouveautés de niveau et marchandises demandées
const unlockCards0_21=unlockCards19
unlockCards19=function(l){return [...unlockCards0_21(l),...crops21.map((_,k)=>first21+k).filter(id=>level21[id]===l).map(id=>({name:names[id],pic:product(id)}))]}
const unlocks0_21=unlocks18
unlocks18=function(l){return [...unlocks0_21(l),...crops21.map((_,k)=>first21+k).filter(id=>level21[id]===l).map(id=>names[id])]}
const goods0_21=availableGoods
availableGoods=function(){let ids=goods0_21();for(let id of openSeeds21())if(id>=first21&&(s.stock[id]||s.plots.some(p=>p&&p.t===id)))ids.push(id);return ids}

// ---------- Ruche : abeilles qui butinent, fleurs qui accélèrent le miel ----------
const flowers21=[first21+8,first21+11,first21+17,first21+24,first21+5]
function bloom21(o){
 let [x,y]=world(o)
 return items.filter(f=>f[2]===8&&s.plots[f[3]]&&flowers21.includes(s.plots[f[3]].t)).map(f=>world(f)).filter(([u,v])=>Math.hypot(u-x,v-y)<520).sort((m,n)=>Math.hypot(m[0]-x,m[1]-y)-Math.hypot(n[0]-x,n[1]-y))
}
const gather0_21=gather11
gather11=function(o){
 if(o[2]!==30)return gather0_21(o)
 if(left(o[5]||0))return note('Les abeilles travaillent · encore '+left(o[5])+' s')
 let near=bloom21(o).length,n=near?2:1
 if(used(1)+n>s.caps[1])return panel('stock')
 s.stock[28]+=n;o[5]=Date.now()+(near?30000:45000);burst(...world(o));xp172(...world(o),4+2*n);drop18(.06,...world(o))
 change('+'+n+' pot'+(n>1?'s':'')+' de miel'+(near?' · fleurs à proximité 🌼':''),4+2*n)
}
function bees21(){
 if(s.light||tool)return
 for(let o of items){
  if(o[2]!==30||o===picked)continue
  let [x,y]=world(o);if(!inView9(x,y,420))continue
  let spots=bloom21(o).slice(0,3),full=!left(o[5]||0)
  // Pot de miel qui se remplit
  let fill=full?1:1-left(o[5]||0)/45
  c.save();c.translate(x+24,y-16);oval(0,4,7,2.5,'#0003');c.fillStyle='#fff4d8';c.strokeStyle='#8a4a14';c.lineWidth=1.4;c.beginPath();c.roundRect(-6,-10,12,14,3);c.fill();c.stroke()
  c.fillStyle='#f5a20b';c.fillRect(-5,4-13*clamp(fill,0,1),10,13*clamp(fill,0,1));c.fillStyle='#c87930';c.fillRect(-7,-12,14,3);c.restore()
  for(let j=0;j<6;j++){
   let target=spots[j%Math.max(1,spots.length)],u,v
   if(target){
    let p=(t*.22+j*.37)%1,go=p<.5?p*2:(1-p)*2,e=go*go*(3-2*go),[fx,fy]=target
    u=x+(fx-x)*e+10*Math.sin(t*7+j*3);v=y-40+(fy-20-(y-40))*e+8*Math.cos(t*6+j)-26*Math.sin(e*Math.PI)
   }else{let a=t*(1+j*.13)+j*2;u=x-6+40*Math.cos(a);v=y-40+22*Math.sin(a*2)}
   oval(u-2,v-3,3,2+Math.sin(t*41+j),'#e7fcffcc');oval(u+2,v-3,3,2+Math.cos(t*39+j),'#e7fcffcc')
   oval(u,v,4,2.8,'#ffb300');line(u-2,v-2.5,u-2,v+2.5,1.4,'#37251a');line(u+1,v-2.6,u+1,v+2.6,1.4,'#37251a')
  }
 }
}
const life0_21=life11
life11=function(){life0_21();bees21()}
// La ruche apparaît aussi dans l’onglet Animaux
const listSites0_21=listSites
listSites=function(){
 let h=listSites0_21()
 if(siteTab19!==0)return h
 let hive=items.find(o=>o[2]===30)
 let row='<div class="row"><div class="line"><span style="font-size:40px">🐝</span><div>Ruche et abeilles<small>'+(hive?(left(hive[5]||0)?'Miel dans '+left(hive[5])+' s':'Miel prêt ! Touche la ruche'):'Produit du miel toutes les 45 s · 30 s près des fleurs')+'</small></div></div>'+(hive?btn('Voir',"closePanel();travel(...world(items.find(o=>o[2]===30)),1.2)"):btn('Installer · '+fees.prop30+' pièces',"edit('prop30')",s.money<fees.prop30))+'</div>'
 let k=h.indexOf('<div class="row">')
 return k>=0?h.slice(0,k)+row+h.slice(k):h+row
}
// Le garage ne propose que les graines débloquées
const garage0_21=garage14
garage14=function(){plants14.splice(0,plants14.length,...openSeeds21());if(!plants14.includes(activeSeed14))activeSeed14=0;return garage0_21()}
