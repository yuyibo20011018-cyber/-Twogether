const assert=require('node:assert/strict')
// West park layout: entrance, six stations and the exit, 56 directed routes, water and wall checks.
module.exports=g=>{
 g.arrive9('park')
 assert.equal(g.shop7,'park')
 const L=g.parkLayout12
 assert(L&&L.STATIONS.length===6,'park layout table')
 assert.deepEqual(L.STATIONS.map(s=>s.id),['carousel','chairs','pinball','kite','drum','lantern'],'old save indices')
 const points=[L.GATE,...L.STATIONS.map(s=>s.queue),L.EXIT]
 for(const [x,z] of points)assert(g.free(x,z),'stand point '+[x,z])
 const clear=(a,b,c,d)=>{for(let t=0;t<=1;t+=.125){const x=a+(c-a)*t,z=b+(d-b)*t;if(!g.free(x,z)||L.onWater(x,z)&&!L.onBridge(x,z))return false}return true}
 let routes=0,longest=0
 for(const start of points)for(const dest of points){
  if(start===dest)continue
  const path=g.route(...dest,...start),[x,z]=path.at(-1)||start
  assert(Math.hypot(x-dest[0],z-dest[1])<.45,start+' to '+dest+' ended at '+[x,z])
  let prev=start
  for(const step of path){assert(clear(...prev,...step),start+' to '+dest+' crosses water or a wall near '+step);prev=step}
  longest=Math.max(longest,path.length);routes++
 }
 assert.equal(routes,56)
 // water, tower piers, rides, arcade and outside the fence are all solid
 for(const [x,z,what] of [[23.5,-19,'lake'],[20,-9,'south bay'],[19.4,-13.4,'shore beside boardwalk'],[1.4,-12.6,'tower pier'],[-12,-9.4,'carousel'],[11.8,-9.4,'chairs'],[-4,-31.9,'arcade'],[15.6,-29.8,'drum tower'],[22,-14.6,'lantern basin'],[0,-37,'theatre'],[-4.5,-3,'street house'],[-40,-10,'outside fence'],[-20,-8,'garden behind the midway'],[24,-26.4,'lake north shore'],[22.5,-4.8,'bay edge'],[10,-20,'hub woodland']])assert(!g.free(x,z),what+' should be blocked')
 // the tower is walk-through under its arches, the lantern platform only by the boardwalk
 assert(g.free(0,-14)&&g.free(0,-15.2)&&g.free(-1.2,-14),'tower passage')
 assert(g.free(21,-14.6)&&g.free(19.2,-14.6),'boardwalk and platform')
 // Beta 15 spots: every queue point stands on the walk and is reachable from the gate and back
 assert(L.SPOTS.length>=13&&new Set(L.SPOTS.map(s=>s.id)).size===L.SPOTS.length,'spot table')
 for(const sp of L.SPOTS){
  assert(g.free(...sp.queue),'spot stand point '+sp.id)
  for(const [a,b] of [[L.GATE,sp.queue],[sp.queue,L.GATE]]){
   const path=g.route(...b,...a),[x,z]=path.at(-1)||a
   assert(Math.hypot(x-b[0],z-b[1])<.45,sp.id+' route ended at '+[x,z])
   let prev=a
   for(const step of path){assert(clear(...prev,...step),sp.id+' route crosses water or a wall near '+step);prev=step}
   longest=Math.max(longest,path.length)
  }
 }
 for(const [x,z] of L.PARADE)assert(L.onWalk(x,z),'parade point on the walk '+[x,z])
 // every material colour is a real number (a negative palette index once produced undefined)
 for(const k of ['undefined','NaN','null'])assert(!(k in g.cache),'material cached for colour '+k)
 // one constructor per geometry cache key across the park modules (shared keys once shrank the hub arches)
 {const fs=require('fs'),seen={}
  for(const f of fs.readdirSync('src/world').filter(f=>/^park.*\.js$/.test(f))){
   const src=fs.readFileSync('src/world/'+f,'utf8')
   for(const m of src.matchAll(/(?:game\.geo|\bG)\.(\w+)\s*\?\?=\s*(new\s+(?:game\.)?T\.\w+\([^)]*\)(?:\.\w+\([^)]*\))*)/g)){
    const ctor=m[2].replace(/\s|game\./g,'')
    assert(!seen[m[1]]||seen[m[1]][0]===ctor,'geometry key '+m[1]+' built two ways: '+seen[m[1]]?.[1]+' and '+f)
    seen[m[1]]??=[ctor,f]
   }
  }}
 g.parkGuide9()
 g.dialog.close?.()
 console.log('West park routes passed',routes,'spots',L.SPOTS.length,'longest',longest)
}
