const assert=require('node:assert/strict')
module.exports=g=>{
 g.go(4,3,-9)
 const stops=[...g.quayShops13.map(([,x,z])=>[x,z]),[15,-27.5],[23,-67],[8,-46],[17,-51],[22,-56],[26,-46],[3,-74],[14,-46]]
 for(const [x,z] of [...stops,[6,-19],[-23.45,12.72]]){
  const [a,b]=g.route16(x,z,3,-9).at(-1)||[3,-9]
  assert(Math.hypot(a-x,b-z)<.45,'town to '+[x,z])
 }
 let routes=0
 for(const start of stops)for(const dest of stops){
  if(start===dest)continue
  const path=g.route16(...dest,...start),[x,z]=path.at(-1)||start
  assert(Math.hypot(x-dest[0],z-dest[1])<.45,start+' to '+dest)
  assert(path.every(([u,v])=>g.free(u,v)),start+' crosses shoreline to '+dest)
  routes++
 }
 for(const [x,z] of [[8,-52],[14,-40],[24,-37],[22,-41],[26,-54]])assert(!g.free(x,z))
 assert(g.bridgeRise12(10,-46)>1&&g.bridgeRise12(15,-46)===0)
 console.log('Northern shore routes passed',routes)
 require("./quay.cjs")(g)
}
