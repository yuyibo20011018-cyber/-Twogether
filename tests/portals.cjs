const assert=require('node:assert/strict')
module.exports=(g,run)=>{
 const old=g.r.render; g.r.render=()=>{}
 function walk(x,z,l){
  g.move(x,z)
  for(let j=0;j<360&&(g.moving.length||g.done);j++)run()
  run()
  console.log('Gate',x,z,'expected',l,'got',g.level,g.cat.position.toArray())
  assert.equal(g.level,l)
  for(let i=0;i<6;i++)run()
  assert.equal(g.level,l)
 }
 g.go(1)
 walk(-5.37,-4.02,0)
 walk(-5.37,-5.1,1)
 walk(-5.37,-4.02,0)
 walk(9.95,15.84,4)
 walk(-22,14.6,0)
 walk(9.95,15.84,4)
 for(let [id,s] of Object.entries(g.shops7)){
   walk(s.x,30.15,7)
   assert.equal(g.shop7,id)
   if(id==='mall'){
     for(const [name,x,z] of g.mallStops){
       assert(!g.free(x,z-1.38),name+" clerk collision")
       assert(g.free(x,z+3),name+" open entrance")
       for(const k of [-1,1])assert(!g.free(x+k*2.466,z+3),name+" window collision")
       assert(!g.free(x,z),name+" counter collision")
       walk(x,z+2,7)
       assert(Math.hypot(g.cat.position.x-x,g.cat.position.z-z-2)<.32,name)
     }
   }
   walk(0,5,4)
   g.jumpTo(id)
   assert.equal(g.shop7,id)
   g.jumpTo('street')
 }
 g.jumpTo('street')
 assert(Math.cos(g.rot)<0)
 const angle=g.rot
 g.overview11()
 run()
 assert(g.wide11&&g.cam.top>65)
 g.overview11()
 assert.equal(g.rot,angle)
 g.jumpTo('yard')
 assert.equal(g.level,0)
 g.jumpTo('home')
 assert.equal(g.level,1)
 g.r.render=old
}
