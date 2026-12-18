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
 g.go(4,-13,8.9)
 g.rot=.61;g.zoom=.9;g.resetView()
 assert.equal(g.rot,.61);assert.equal(g.zoom,.9)
 const p=g.cat.position
 g.$('#planner13').hidden=true
 g.opts.direction=2;g.cat.rotation.y=0
 g.keys={s:true};run()
 assert(p.z<8.9,JSON.stringify([p,g.walk,g.keys,g.free(-13,8.4),g.pcKeys.open,g.auto10,g.playing9]));assert.equal(g.cat.rotation.y,0)
 let z=p.z
 g.opts.reverse=1;run();assert(p.z>z)
 g.opts.direction=1;g.opts.reverse=0
 g.keys={w:true};z=p.z;run();assert(p.z<z);assert.equal(p.x,-13)
 g.resetKeys();g.opts.direction=0
 g.opts.doors=0
 g.go(4,-81,30.15);g.arm7=true;run();assert.equal(g.level,4)
 g.opts.doors=1;run();assert.equal(g.level,7)
 g.leave7()
 assert(Math.cos(g.rot)<0)
 g.previewWeather('雨')
 for(const [n] of g.homes16){
   g.enterHouse(n);run()
   assert(g.visiting()&&g.free(0,3.36)&&!g.free(1,-1.65))
   assert(g.route(.75,-.44).length>0,n+' meet family')
   assert(g.route(0,4.84).length>0,n+' leave home')
   if(n===24)walk(0,4.84,4)
 }
 g.exitHouse();assert.equal(g.level,4)
 console.log('All 25 homes, host, collision and exit checks passed')
 g.r.render=old
}
