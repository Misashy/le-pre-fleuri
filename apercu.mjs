import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
const types={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',webp:'image/webp',png:'image/png',webmanifest:'application/manifest+json'}
createServer(async(req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname
 const file=path==='/'?'index.html':path.slice(1)
 if(path==='/api/neighbors'){res.writeHead(503,{'Content-Type':'application/json'});return res.end('{"error":"service"}')}
 try{
  if(!/^[a-zA-Z0-9_-]+\.(js|html|webp|css|png|webmanifest)$/.test(file))throw Error()
  const data=await readFile(new URL('./web/'+file,import.meta.url))
  res.writeHead(200,{'Content-Type':types[file.split('.').pop()]})
  res.end(data)
 }catch{res.writeHead(404);res.end('Introuvable')}
}).listen(4173,'127.0.0.1',()=>console.log('Le Pré Fleuri — http://127.0.0.1:4173/'))
