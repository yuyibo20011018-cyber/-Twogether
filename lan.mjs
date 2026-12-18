// Two devices on a trusted LAN. Only serves the game and ephemeral poses.
import {createServer} from 'node:http'
import {randomBytes} from 'node:crypto'
import {readFileSync,existsSync} from 'node:fs'
import {networkInterfaces} from 'node:os'
import {pathToFileURL} from 'node:url'
export function host(html,token=randomBytes(18).toString('hex')) {
  const room='/'+token+'/'
  const page=html.replace('<title>','<meta name="twogether-local" content="pair"><title>')
  const peers=new Map()
  const server=createServer(async(req,res)=>{
    res.setHeader('Cache-Control','no-store')
    res.setHeader('Referrer-Policy','no-referrer')
    const reply=(code,data='')=>{res.writeHead(code);res.end(data)}
    if(req.url===room && req.method==='GET'){
      res.setHeader('Content-Type','text/html; charset=utf-8')
      return reply(200,page)
    }
    if(req.url!==room+'pose'||req.method!=='POST')return reply(404)
    if(req.headers.origin!=='http://'+req.headers.host||req.headers['content-type']!=='application/json')return reply(403)
    const size=Number(req.headers['content-length'])
    if(!Number.isInteger(size)||size<1||size>512)return reply(413)
    try{
      let raw=''
      for await(const piece of req)raw+=piece
      const {id,scene,pose,wave}=JSON.parse(raw)
      if(typeof id!=='string'||!/^[a-f0-9]{32}$/.test(id)||typeof scene!=='string'||
         !/^(?:[0-4]|7:(?:store19|sell19|aid|bread|parcel|fruit)|away)$/.test(scene)||
         !Array.isArray(pose)||pose.length!==4||!pose.every(n=>Number.isFinite(n)&&Math.abs(n)<512))return reply(400)
      const now=Date.now()
      for(const [k,p] of peers)if(now-p.time>4500)peers.delete(k)
      if(!peers.has(id)&&peers.size>=2)return reply(409)
      peers.set(id,{scene,pose,wave:wave===true,time:now})
      const other=[...peers].find(([k])=>k!==id)?.[1]
      res.setHeader('Content-Type','application/json')
      return reply(200,JSON.stringify(other||null))
    }catch{return reply(400)}
  })
  return {room,server}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const file=process.argv[2]|| (existsSync('Twogether-1.2.0-beta.1.html')?'Twogether-1.2.0-beta.1.html':'dist/index.html')
  const {room,server}=host(readFileSync(file,'utf8'))
  server.listen(8787,'0.0.0.0',()=>{
    console.log('请在同一可信局域网的两台设备上打开同一个链接，按 Ctrl+C 关闭。')
    for(const net of Object.values(networkInterfaces()).flat())if(net.family==='IPv4'&&!net.internal)console.log('http://'+net.address+':8787'+room)
  })
}
