const assert=require('node:assert/strict')
module.exports=(g,run)=>{
 const draw=g.r.render;g.r.render=()=>{}
 g.previewWeather('晴')
 for(const place of ['clinic','spa']){
   g.jumpTo(place);run()
   assert(g.inCare8()&&g.route(1.25,.34).length&&g.route(0,4.84).length)
   g.leave7();run();assert.equal(g.level,4)
   assert(g.free(g.cat.position.x,g.cat.position.z),'blocked exit '+place)
   const x=place==='spa'?-66:-85
   g.opts.doors=1;g.move(x,-91.6);for(let q=0;q<20;q++)run()
   assert(g.inCare8(),'walk in '+place);g.leave7()
 }
 g.go(4,-76,14);g.manualView=true;g.rot=.4
 g.cat.position.z=21
 for(let i=0;i<15;i++)run()
 assert(Math.cos(g.rot)<-.9)
 g.cat.position.z=12
 for(let i=0;i<15;i++)run()
 assert(Math.abs(g.rot-.4)<.01)
 g.join8('小波',2)
 const b=g.buddy8,orig=b.o.position.clone()
 g.move(-76,19)
 for(let i=0;i<22;i++)run()
 assert(b.o.position.distanceTo(orig)>1)
 g.previewWeather('雨')
 for(let i=0;i<80;i++)run()
 g.previewWeather('晴')
 for(let i=0;i<80;i++)run()
 g.enterHouse(24);run()
 const dog=g.targets.find(([o])=>o.getObjectByName('Curl'))[0],pos=dog.position.clone()
 // A pet can walk back to its start. Measure the largest excursion within the original window.
 let excursion=0
 for(let i=0;i<14;i++){run();excursion=Math.max(excursion,dog.position.distanceTo(pos))}
 console.log('Laixi peak and final displacement',excursion,dog.position.distanceTo(pos))
 assert(excursion>.25)
 g.r.render=draw
 console.log('Care rooms, camera, companion, weather transition and Laixi passed')
}
