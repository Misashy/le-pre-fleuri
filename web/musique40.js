// V40 : musique de ferme générée en direct (aucun fichier audio) et réglages de volume.
// Accords doux, basse, mélodie qui se répète puis varie, petit shaker. L'ambiance change avec la saison.
// Les effets sonores passent par un volume réglable. La musique se coupe quand l'onglet est caché.
// Volumes en entiers de 0 à 100 (la sauvegarde n'accepte que des nombres entiers)
s.mvol40??=60;s.fvol40??=80;s.music13??=true
let bus40=null
function buses40(){
 if(!ctx)return null
 if(bus40?.ctx===ctx)return bus40
 let music=ctx.createGain(),fx=ctx.createGain(),soft=ctx.createBiquadFilter()
 soft.type='lowpass';soft.frequency.value=2600;music.connect(soft);soft.connect(ctx.destination);fx.connect(ctx.destination)
 bus40={ctx,music,fx};level40();return bus40
}
function level40(){if(!bus40)return;bus40.music.gain.value=s.mvol40/100*.5;bus40.fx.gain.value=s.fvol40/100*1.25}
// Les effets existants passent désormais par le volume « Effets ».
tone13=function(freq,to,dt,len,gain,type='sine'){
 if(!s.sound||!ctx||ctx.state!=='running')return
 let out=buses40()?.fx||ctx.destination
 let a=ctx.createOscillator(),v=ctx.createGain(),now=ctx.currentTime+dt
 a.type=type;a.frequency.value=freq;a.frequency.exponentialRampToValueAtTime(to,now+len)
 v.gain.setValueAtTime(.0001,now);v.gain.exponentialRampToValueAtTime(gain,now+.017);v.gain.exponentialRampToValueAtTime(.0001,now+len)
 a.connect(v);v.connect(out);a.start(now);a.stop(now+len+.01)
}
// ---------- Moteur musical ----------
const hz40=m=>440*2**((m-69)/12)
// Sol majeur : Sol, Mi mineur, Do, Ré (et variantes selon la saison)
const moods40=[
 {bpm:88,prog:[[55,59,62],[52,55,59],[48,52,55],[50,54,57]],lead:'triangle',bright:1},   // printemps
 {bpm:92,prog:[[55,59,62],[48,52,55],[50,54,57],[55,59,62]],lead:'triangle',bright:1.1}, // été
 {bpm:80,prog:[[52,55,59],[48,52,55],[55,59,62],[50,54,57]],lead:'sine',bright:.85},     // automne
 {bpm:74,prog:[[55,59,62],[52,55,59],[48,52,55],[47,50,54]],lead:'sine',bright:.75}]     // hiver
const penta40=[67,69,71,74,76,79,81,83,86]
let song40={next:0,step:0,motif:null,seed:1,last:4}
function rnd40(){song40.seed=(song40.seed*16807)%2147483647;return song40.seed/2147483647}
function mood40(){return moods40[(s.season13??0)%4]||moods40[0]}
function motif40(){
 // 4 mesures × 8 croches ; -1 = silence. Mouvement surtout par petits pas, accents sur les temps forts.
 let m=[],p=song40.last
 for(let i=0;i<32;i++){
  let strong=i%4===0
  if(!strong&&rnd40()<.38){m.push(-1);continue}
  p=Math.max(0,Math.min(penta40.length-1,p+[-2,-1,-1,0,1,1,2][Math.floor(rnd40()*7)]))
  m.push(p)
 }
 m[31]=-1;m[30]=-1;song40.last=p;return m
}
function note40(dest,freq,at,len,gain,type,attack=.01){
 let o=ctx.createOscillator(),v=ctx.createGain()
 o.type=type;o.frequency.value=freq
 v.gain.setValueAtTime(.0001,at);v.gain.exponentialRampToValueAtTime(gain,at+attack);v.gain.exponentialRampToValueAtTime(.0001,at+len)
 o.connect(v);v.connect(dest);o.start(at);o.stop(at+len+.05)
}
let noise40=null
function shaker40(dest,at,gain){
 if(!noise40){noise40=ctx.createBuffer(1,ctx.sampleRate*.08,ctx.sampleRate);let d=noise40.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)}
 let n=ctx.createBufferSource(),f=ctx.createBiquadFilter(),v=ctx.createGain()
 n.buffer=noise40;f.type='highpass';f.frequency.value=6000;v.gain.value=gain
 n.connect(f);f.connect(v);v.connect(dest);n.start(at)
}
function schedule40(){
 let bus=buses40();if(!bus)return
 let md=mood40(),eighth=60/md.bpm/2,now=ctx.currentTime
 if(song40.next<now)song40.next=now+.08
 while(song40.next<now+.5){
  let st=song40.step,at=song40.next,bar=Math.floor(st/8)%4,inBar=st%8,chord=md.prog[bar]
  // Nouveau motif toutes les 3 répétitions de 4 mesures
  if(st%96===0||!song40.motif)song40.motif=motif40()
  if(inBar===0)for(let n of chord){note40(bus.music,hz40(n),at,eighth*8.2,.035,'sine',.35);note40(bus.music,hz40(n)*1.004,at,eighth*8.2,.02,'sine',.35)}
  if(inBar===0||inBar===4)note40(bus.music,hz40(chord[0]-12),at,eighth*3.6,.09,'sine',.02)
  let m=song40.motif[st%32]
  if(m>=0){let f=hz40(penta40[m]);note40(bus.music,f,at,eighth*1.8,.05*md.bright,md.lead,.008);note40(bus.music,f*2,at,eighth*.9,.008*md.bright,'sine',.005)}
  if(!s.light&&inBar%2===1)shaker40(bus.music,at,.05)
  song40.step++;song40.next+=eighth
 }
}
setInterval(()=>{
 if(!ctx||ctx.state!=='running'||!s.sound||!s.music13||document.hidden)return
 schedule40()
},120)
// ---------- Petits jingles ----------
function jingle40(notes,gap=.09,type='triangle',gain=.05){
 if(!s.sound||!ctx||ctx.state!=='running')return
 let bus=buses40(),t0=ctx.currentTime+.02
 notes.forEach((n,i)=>{if(n)note40(bus.fx,hz40(n),t0+i*gap,gap*3,gain,type,.006)})
}
if(typeof celebrate172==='function'){const cel0_40=celebrate172;celebrate172=function(){jingle40([67,71,74,79,0,76,79,83],.1);return cel0_40.apply(this,arguments)}}
if(typeof toast36==='function'){const toast0_40=toast36;toast36=function(list){jingle40([79,83,86],.07,'sine',.04);return toast0_40(list)}}
if(typeof claim36==='function'){const claim0_40=claim36;claim36=function(i){let had=s.album36?.claim.length;claim0_40(i);if(s.album36?.claim.length>had)jingle40([72,76,79,84,79,84,88],.08)}}
// ---------- Réglages ----------
function soundMenu40(){
 let slider=(label,key,on)=>'<label class="vol40"><span>'+label+'</span><input type="range" min="0" max="100" value="'+s[key]+'" oninput="s.'+key+'=+this.value;level40()" onchange="save()" '+(on?'':'disabled')+'></label>'
 return '<h3>Son</h3><div class="snd40">'+
  btn(s.sound?'🔊 Sons activés':'🔇 Sons coupés',"s.sound=!s.sound;save();panel(mode)")+' '+
  btn(s.music13?'🎵 Musique activée':'🎵 Musique coupée',"s.music13=!s.music13;if(s.music13)s.sound=true;try{ctx??=new AudioContext();ctx.resume()}catch(e){};save();panel(mode)")+
  '</div>'+slider('🎵 Musique','mvol40',s.sound&&s.music13)+slider('🔔 Effets','fvol40',s.sound)
}
const qualityMenu0_40=qualityMenu13
qualityMenu13=function(){
 // L'ancien bouton de musique est remplacé par la rubrique « Son »
 return qualityMenu0_40().replace(/<button class="action" onclick="s\.music13=[^"]*"[^>]*>[^<]*<\/button>/,'')+soundMenu40()
}
document.head.insertAdjacentHTML('beforeend','<style>.snd40{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px}.vol40{display:flex;align-items:center;gap:10px;margin:6px 0;font-weight:800;color:#6b3410}.vol40 span{min-width:96px}.vol40 input{flex:1;accent-color:#ff8a2a;height:28px}</style>')
