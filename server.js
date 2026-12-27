import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {extname} from 'node:path'
const root=new URL('./public/',import.meta.url)
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.png':'image/png','.pdf':'application/pdf'}
let cache,expires=0,pending
async function projects(){
 if(Date.now()<expires)return cache
 if(!pending)pending=(async()=>{
  try{
   const response=await fetch('https://api.github.com/users/itzzsamy000/repos?sort=pushed&per_page=100',{signal:AbortSignal.timeout(4500),headers:{'User-Agent':'Sateesh-Portfolio'}})
   if(!response.ok)throw Error('GitHub unavailable')
   cache=JSON.stringify((await response.json()).filter(r=>!r.private&&!r.fork).map(({name})=>({name})))
   expires=Date.now()+600000
  }catch{expires=Date.now()+60000}
  finally{pending=null}
  return cache
 })()
 return pending
}
createServer(async(req,res)=>{
 function send(status,body,type='text/plain'){
  res.writeHead(status,{'Content-Type':type,'Content-Length':Buffer.byteLength(body),'X-Content-Type-Options':'nosniff','Cache-Control':'no-cache'})
  res.end(req.method==='HEAD'?undefined:body)
 }
 try{
  if(!['GET','HEAD'].includes(req.method))return send(405,'Read only')
  const path=new URL(req.url,'http://localhost').pathname
  if(path==='/api/projects'){
   const data=await projects()
   return data?send(200,data,types['.json']):send(503,'GitHub unavailable')
  }
  const file=({'/':'index.html','/api/profile':'profile.json','/api/resume':'resume.pdf'})[path]||path.slice(1)
  if(!/^(index\.html|profile\.json|resume\.pdf|app\.js|data\.js|shots\/[0-4]-[0-9]+\.png)$/.test(file))return send(404,'Not found')
  send(200,await readFile(new URL(file,root)),types[extname(file)])
 }catch{send(404,'Not found')}
}).listen(Number(process.env.PORT||3000),'0.0.0.0',()=>console.log('Portfolio running on port',process.env.PORT||3000))
