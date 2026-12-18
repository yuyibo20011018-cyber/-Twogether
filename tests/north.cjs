const assert=require('node:assert/strict')
module.exports=g=>{
 g.go(4,3,-9)
 for(const [x,z] of [[8,-46],[17,-51],[22,-56],[26,-46],[3,-74],[6,-19],[-23.45,12.72]]){
  const [a,b]=g.route16(x,z,3,-9).at(-1)||[3,-9]
  console.log('north',x,z,a,b)
  assert(Math.hypot(a-x,b-z)<.45)
 }
 assert(!g.free(8,-52))
}
