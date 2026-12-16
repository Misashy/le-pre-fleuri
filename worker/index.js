export default {
 async fetch(req,env){
  const path=new URL(req.url).pathname
  if(path==='/api/neighbors'){
   try{return await api(req,env)}catch{return reply({error:'service'},503)}
  }
  const key=path==='/'?'index.html':path.slice(1)
  if(!Object.hasOwn(files,key))return new Response('Introuvable',{status:404})
  let [type,raw]=files[key]
  let body=type.startsWith('image/')?Uint8Array.from(atob(raw),c=>c.charCodeAt(0)):raw
  return new Response(body,{headers:{'content-type':type,'cache-control':type.startsWith('image/')?'private, max-age=86400':'no-cache'}})
 }
}
