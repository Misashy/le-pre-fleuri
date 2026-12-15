const reply=(data,status=200)=>Response.json(data,{status,headers:{'cache-control':'private, no-store'}})
function check(v){if(!v)throw new TypeError('invalid')}
function num(v,max,min=0){check(Number.isInteger(v)&&v>=min&&v<=max);return v}
function list(a,max){check(Array.isArray(a)&&a.length<=max);return a}
// Only numeric, visual state is accepted. No stock, save file or private profile metadata.
function visual(v){
 const bounds=list(v.bounds,4).map(n=>num(n,14,-14))
 check(bounds.length===4&&bounds[0]<bounds[1]&&bounds[2]<bounds[3])
 const items=list(v.items,900).map(([x,y,k,f,c,r])=>{
  num(k,61);check(k!==7&&k!==20&&(k<=36||k>=40))
  if(k===8)check([-1,0,1,2,12,13].includes(c))
  return [num(x,14,-14),num(y,14,-14),k,num(f,1),k===8?c:0,num(r,3)]
 })
 for(let k of [0,1,2,3,9])check(items.filter(a=>a[2]===k).length===1)
 const tiles=list(v.tiles,900).map(([x,y,t])=>[num(x,14,-14),num(y,14,-14),num(t,3,1)])
 const herd=list(v.herd,5).map(([n,l,h,b])=>[num(n,4),num(l,1),num(h,2),num(b,1)])
 check(herd.length===5&&herd.every(([n,l,h,b])=>n+b<=3+l))
 const look=list(v.look,7);check(look.length===7)
 return {items,bounds,tiles,herd,look:look.map((n,i)=>num(n,[2,2,3,3,2,1,1][i]))}
}
export async function api(request,env){
 const user=request.headers.get('oai-authenticated-user-id')
 if(!user)return reply({error:'auth'},401)
 const db=env.DB
 const stmt=(sql,...args)=>db.prepare(sql).bind(...args)
 const me=()=>stmt('SELECT code,avatar,alias,updated FROM profiles17 WHERE owner=?',user).first()
 const mine=await me()
 if(request.method==='GET'){
  if(!mine)return reply({me:null,neighbors:[]})
  let {results}=await stmt(`SELECT p.code,p.avatar,p.alias,p.updated,t.accepted,
   t.sender=? AS outgoing,
   CASE WHEN t.sender=? THEN t.sender_heart ELSE t.recipient_heart END AS liked,
   CASE WHEN t.sender=? THEN t.recipient_heart ELSE t.sender_heart END AS received
   FROM ties17 t JOIN profiles17 p ON p.code=CASE WHEN t.sender=? THEN t.recipient ELSE t.sender END
   WHERE t.sender=? OR t.recipient=? ORDER BY t.accepted DESC,p.updated DESC LIMIT 100`,...Array(6).fill(mine.code)).all()
  return reply({me:mine,neighbors:results})
 }
 if(request.method!=='POST'||!request.headers.get('content-type')?.startsWith('application/json')||request.headers.get('x-farm')!=='17')return reply({error:'request'},403)
 let a
 try{
  let raw=await request.text();check(raw.length<75000)
  a=JSON.parse(raw);check(a&&typeof a.op==='string')
  if(a.op==='profile'){num(a.avatar,3);num(a.alias,7)}
  else if(a.op==='publish')a.picture=visual(a.picture)
  else if(!['hide'].includes(a.op))check(typeof a.code==='string'&&/^[A-F0-9]{12}$/.test(a.code))
 }catch{return reply({error:'invalid'},400)}
 if(a.op==='profile'){
  let id=crypto.randomUUID().replaceAll('-','').slice(0,12).toUpperCase()
  await stmt('INSERT INTO profiles17(owner,code,alias,avatar) VALUES(?,?,?,?) ON CONFLICT(owner) DO UPDATE SET alias=excluded.alias,avatar=excluded.avatar',user,id,a.alias,a.avatar).run()
  return reply({ok:true})
 }
 if(!mine)return reply({error:'auth'},403)
 const self=mine.code,other=a.code,pair=[self,other].sort().join('/')
 if(self===other)return reply({error:'self'},400)
 let result
 switch(a.op){
  case 'publish':case 'hide':
   result=await stmt('UPDATE profiles17 SET picture=?,updated=? WHERE owner=?',a.op==='hide'?null:JSON.stringify(a.picture),a.op==='hide'?0:Date.now(),user).run()
   break
  case 'request':
   result=await stmt('INSERT OR IGNORE INTO ties17(pair,sender,recipient) SELECT ?,?,code FROM profiles17 WHERE code=? AND (SELECT count(*) FROM ties17 WHERE sender=? OR recipient=?)<50 AND (SELECT count(*) FROM ties17 WHERE sender=? OR recipient=?)<50',pair,self,other,self,self,other,other).run()
   break
  case 'accept':
   result=await stmt('UPDATE ties17 SET accepted=1 WHERE pair=? AND recipient=? AND accepted=0',pair,self).run()
   break
  case 'remove':
   result=await stmt('DELETE FROM ties17 WHERE pair=? AND (sender=? OR recipient=?)',pair,self,self).run()
   break
  case 'visit':{
   let row=await stmt('SELECT picture,updated FROM profiles17 JOIN ties17 ON (code=sender OR code=recipient) WHERE pair=? AND code=? AND accepted=1 AND picture IS NOT NULL',pair,other).first()
   return row?reply({picture:JSON.parse(row.picture),updated:row.updated}):reply({error:'closed'},403)
  }
  case 'like':
   result=await stmt('UPDATE ties17 SET sender_heart=CASE WHEN sender=? THEN 1 ELSE sender_heart END,recipient_heart=CASE WHEN recipient=? THEN 1 ELSE recipient_heart END WHERE pair=? AND accepted=1 AND EXISTS(SELECT 1 FROM profiles17 WHERE code=? AND picture IS NOT NULL)',self,self,pair,other).run()
   break
  default:return reply({error:'invalid'},400)
 }
 return result.meta.changes?reply({ok:true}):reply({error:a.op==='request'?'code':'closed'},409)
}
