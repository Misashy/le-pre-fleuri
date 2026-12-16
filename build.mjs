import fs from 'node:fs'
const files={}
for(const name of fs.readdirSync('web')){
 let type={webp:'image/webp',js:'text/javascript; charset=utf-8',html:'text/html; charset=utf-8',css:'text/css; charset=utf-8',png:'image/png',webmanifest:'application/manifest+json'}[name.split('.').pop()]
 if(type)files[name]=[type,fs.readFileSync('web/'+name,type.startsWith('image/')?'base64':'utf8')]
}
fs.mkdirSync('dist/server',{recursive:true})
fs.writeFileSync('dist/server/index.js','const files='+JSON.stringify(files)+';\n'+fs.readFileSync('worker/api.mjs','utf8').replace('export async function api','async function api')+'\n'+fs.readFileSync('worker/index.js','utf8'))
