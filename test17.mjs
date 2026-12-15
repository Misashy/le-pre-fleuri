import {DatabaseSync} from 'node:sqlite'
import {api} from './worker/api.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const db=new DatabaseSync(':memory:')
db.exec(fs.readFileSync('drizzle/0000_neighbors.sql','utf8'))
const env={DB:{prepare:q=>({bind(...p){let s=db.prepare(q);return {first:()=>s.get(...p),all:()=>({results:s.all(...p)}),run:()=>({meta:s.run(...p)})}}})}}
async function call(id,op,data={},expected=200){
 let req=new Request('https://example.test/api/neighbors',{method:op?'POST':'GET',headers:{'oai-authenticated-user-id':id,'content-type':'application/json','x-farm':'17'},body:op?JSON.stringify({op,...data}):undefined})
 let r=await api(req,env);let j=await r.json();assert.equal(r.status,expected,JSON.stringify(j));return j
}
await call('',null,{},401)
for(let id of ['a','b','c'])await call(id,'profile',{alias:0,avatar:2})
let a=(await call('a')).me,b=(await call('b')).me
let picture={money:44,bounds:[-5,5,-5,5],items:[0,1,2,3,9].map((k,i)=>[i,0,k,0,0,0]),tiles:[],herd:Array(5).fill([1,0,0,0]),look:[0,1,2,0,1,0,1]}
await call('a','publish',{picture})
await call('b','request',a)
await call('b','accept',a,409)
await call('b','visit',a,403)
await call('a','accept',b)
assert(!('money' in (await call('b','visit',a)).picture))
await call('c','visit',a,403)
await call('b','like',a)
assert.equal((await call('a')).neighbors[0].received,1)
await call('a','hide')
await call('b','visit',a,403)
await call('a','publish',{picture})
await call('a','remove',b)
await call('b','visit',a,403)
await call('c','publish',{picture:{...picture,herd:[]}},400)
console.log('OK: auth, consent, redaction, visits, hearts, revocation, malformed input')
