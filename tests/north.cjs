const assert=require('node:assert/strict')
module.exports=g=>{
 g.go(4,3,-9)
 const west=[3,-9],wheel=[91,-58],pavilion=[50,-64],promenade=[53,-1]
 const tour=[[13,-46],[31,-43],[71,-44],[80,-42],[78,-29],[65,-53],[23,-46]]
 const stops=[...g.quayShops13.map(([,x,z])=>[x,z]),...tour,wheel,pavilion,promenade]
 const water=[
   // Old links to the north pier, open lake and the wet sides of the pavilion.
   [12,-74],[12,-59],[24,-61],[40,-55],[47,-55],[53,-55],[50,-70],
   [12,-38],[31,-31],[50,-34],[60,-15],[71,-33],
   // Only the south neck connects the island. There is no shortcut across its west channel.
   [85,-46],[85,-58],[91,-33],[101,-33],[111,-33],[119,-32],[108,-70],[128,-46]
 ]
 for(const pt of water){
  assert(!g.onCauseway11(...pt),'water mapped as causeway '+pt)
  assert(!g.allowed13(...pt)&&!g.free(...pt),'walkable lake '+pt)
 }
 assert(g.bridgeRise12(13,-46)>2)
 for(const pt of [[3,-46],[23,-46],[13,-35]])assert.equal(g.bridgeRise12(...pt),0)
 let routes=0
 function check(start,dest){
   const path=g.route16(...dest,...start),[x,z]=path.at(-1)||start
   const label=start+' to '+dest
   assert(Math.hypot(x-dest[0],z-dest[1])<.45,label+' stopped at '+[x,z])
   let [a,b]=start
   for(const [u,v] of path){
     assert(Math.hypot(u-a,v-b)<.36,label+' jumped to '+[u,v])
     assert(g.free(u,v),label+' crosses water or obstacle at '+[u,v])
     a=u;b=v
   }
   if(start===wheel||dest===wheel)
     assert(path.some(([u,v])=>u>=103&&u<=109&&Math.abs(v+33)<.15),label+' missed island bridge')
   if(start===pavilion||dest===pavilion)
     assert(path.some(([u,v])=>Math.abs(u-50)<1.5&&Math.abs(v+55)<.15),label+' missed pavilion pier')
   routes++
 }
 for(const dest of [...stops,[6,-19],[-23.45,12.72]])check(west,dest)
 for(const start of stops)for(const dest of stops)if(start!==dest)check(start,dest)
 console.log('Lake routes and water gaps passed',routes,water.length)
 require('./quay.cjs')(g)
}
