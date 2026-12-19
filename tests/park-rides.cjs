const assert=require('node:assert/strict')
// Park rides: coaster, rapids, pirate ship and bumper cars board, run, alight, reward once a day and clean up.
module.exports=g=>{
 g.arrive9('park')
 const L=g.parkLayout12,api=g.rides12.api(),ids=['coaster','rapids','pirate','bumper']
 const spot=id=>L.SPOTS.find(s=>s.id===id)
 for(const id of ids){
  assert(api[id],'ride built '+id)
  assert.equal(typeof g.parkActs12[id],'function','boarding dialog '+id)
  const [x,z]=spot(id).queue
  assert(g.free(x,z),'queue point free '+id)
  for(const [dx,dz] of [[.4,0],[-.4,0],[0,.4],[0,-.4]])if(L.onWalk(x+dx,z+dz))assert(g.free(x+dx,z+dz),'queue surroundings free '+id+' '+[dx,dz])
 }
 // ride structures are solid where they touch the walk; the queue route from the gate stays open (park-layout checks routes)
 for(const [x,z,what] of [[33.3,-29.2,'coaster deck'],[-31.9,-12.8,'rapids dock'],[33.4,-5.15,'pirate stage'],[-30.3,-2.3,'bumper arena'],[-27.2,-2,'bumper rim']])assert(!g.free(x,z),what+' should be blocked')
 const run=(sec,stop)=>{let t=0;for(;t<sec;t+=.05){g.clock+=.05;for(const m of g.motions)m();if(stop?.()===false)break}return t}
 const up=()=>{const u=g.cat.up.clone().set(0,1,0).applyQuaternion(g.cat.quaternion);return u.y}
 const board=id=>{const [x,z]=spot(id).queue;g.wake();g.cat.position.set(x,.09,z);return g.rides12.begin(id)}
 const cam=()=>[g.rot,g.tilt,g.zoom].map(n=>+n.toFixed(4))
 g.data.park9.rides12={}
 g.purse.cash=100
 // ── coaster: lift to the crest, inverted at the top of the loop, back to the station ──
 const before=cam()
 assert(board('coaster'))
 const ride=g.rides12.active,riders=ride.riders.slice()
 assert.equal(riders.length,4,'family on the coaster')
 assert.equal(g.action,'ride9')
 let top=0,flip=1,loopV=99,time=0
 const C=api.coaster
 time=run(90,()=>{
  top=Math.max(top,g.cat.position.y);flip=Math.min(flip,up())
  const a=C.TR.at(C.st.s);if(C.TR.flag[a.i]==='loop'&&a.p.y>4.4)loopV=Math.min(loopV,C.st.v)
  if(!g.rides12.active)return false
 })
 assert(!g.rides12.active,'coaster ride ends')
 assert(top>6.5,'coaster climbs the lift hill '+top)
 assert(flip<-.6,'Lion goes upside down in the loop '+flip)
 assert(loopV>2,'train keeps speed over the loop '+loopV)
 assert(time>18&&time<60,'coaster lap time '+time)
 assert.equal(g.action,'')
 assert(Math.hypot(g.cat.position.x-27.4,g.cat.position.z+28.4)<.1,'back at the coaster queue')
 assert.deepEqual(cam(),before,'camera restored after the coaster')
 assert(riders.every(o=>!o.parent),'family riders removed')
 assert(Math.abs(up()-1)<1e-6,'Lion upright again')
 assert.equal(g.purse.cash,106,'first coaster ride pays 6')
 assert(g.parkDone12('coaster'),'guide ticks the coaster')
 assert.equal(g.parkDone12('rapids'),false)
 assert(board('coaster'));run(90,()=>!!g.rides12.active)
 assert.equal(g.data.park9.rides12.coaster.n,2)
 assert.equal(g.purse.cash,106,'reward only once per day')
 // ── rapids: one lap, lifted up the mesa and dropped into the pool ──
 assert(board('rapids'))
 let high=0,splash=false
 time=run(120,()=>{high=Math.max(high,g.cat.position.y);const s=g.world.children.find(o=>o.children.length===10&&o.visible&&o.children[0].userData.dir);if(s)splash=true;if(!g.rides12.active)return false})
 assert(high>2.8,'raft rides up the mesa '+high)
 assert(splash,'splash at the bottom of the drop')
 assert(Math.abs(time-api.rapids.PER-.5)<2,'rapids lap '+time+' vs '+api.rapids.PER)
 assert(Math.hypot(g.cat.position.x+27.2,g.cat.position.z+11)<.1,'back at the rapids queue')
 // ── pirate: swing builds past 55 degrees; walking away mid-ride restores everything ──
 assert(board('pirate'))
 let swing=0,xs=[]
 run(14,()=>{swing=Math.max(swing,Math.abs(api.pirate.pivot.rotation.z));xs.push(g.cat.position.x)})
 assert(swing>.75,'ship swings high '+swing)
 assert(Math.max(...xs)-Math.min(...xs)>3,'Lion swings with the ship')
 const pr=g.rides12.active.riders.slice()
 g.move(28.4,-3.6)
 run(.1)
 assert(!g.rides12.active,'moving ends the pirate ride')
 assert(pr.every(o=>!o.parent))
 assert.deepEqual(cam(),before,'camera restored after an interrupted ride')
 assert(!g.data.park9.rides12.pirate?.n,'interrupted ride is not counted')
 assert(board('pirate'));run(45,()=>!!g.rides12.active)
 assert.equal(g.data.park9.rides12.pirate.n,1)
 // ── bumper cars: player steering, AI chasers, bumps counted, cars stay in the arena ──
 assert(board('bumper'))
 const B=api.bumper
 let inside=true
 run(50,()=>{
  const me=B.cars[0],o=B.cars.slice(1).sort((a,b)=>Math.hypot(a.x-me.x,a.z-me.z)-Math.hypot(b.x-me.x,b.z-me.z))[0]
  const dx=o.x-me.x,dz=o.z-me.z,l=Math.hypot(dx,dz)||1
  B.input(dx/l,dz/l)
  for(const c of B.cars)if(c.x<-33.25||c.x>-27.35||c.z<-5.25||c.z>.65)inside=false
  if(!g.rides12.active)return false
 })
 B.input(0,0)
 assert(!g.rides12.active,'bumper round ends')
 assert(inside,'cars stay inside the arena')
 assert(B.bumps>=3,'bumps counted '+B.bumps)
 assert.equal(g.data.park9.rides12.bumper.best,B.bumps)
 assert.equal(g.purse.cash,106+6+5+5,'one reward per ride per day')
 // leaving the park mid-ride (any go(), even one that keeps a stale shop7) drops the ride and puts Lion upright
 assert(board('coaster'))
 const lr=g.rides12.active.riders.slice()
 let inv=false
 run(60,()=>{if(up()<-.6){inv=true;return false}})
 assert(inv,'reached the loop before leaving')
 g.go(1,0,0)
 assert(!g.rides12.active,'ride dropped when the park world goes away')
 assert(Math.abs(up()-1)<1e-6,'Lion upright in the next scene '+up())
 assert(Math.abs(g.cat.rotation.x)<1e-9&&Math.abs(g.cat.rotation.z)<1e-9,'no leftover seat tilt')
 assert(lr.every(o=>!o.parent),'riders removed on scene change')
 assert.equal(g.action,'')
 g.shop7=null;g.arrive9('park')
 // a time-of-day rebuild mid-ride gives the park view back instead of keeping the ride camera
 const c0=cam()
 assert(board('coaster'));run(9)
 assert.notDeepEqual(cam(),c0,'ride camera in use')
 g.refreshTime(true);run(.1)
 assert(!g.rides12.active,'rebuild ends the ride')
 assert.deepEqual(cam(),c0,'pre-ride camera after a rebuild')
 assert(Math.abs(up()-1)<1e-6,'upright after a rebuild')
 // old saves without ride data still open the guide, and other modules' spots fall through
 delete g.data.park9.rides12
 assert.equal(g.parkDone12('bumper'),false)
 g.parkGuide9();g.dialog.close?.()
 console.log('Park rides passed: coaster top',top.toFixed(1),'loop speed',loopV.toFixed(1),'rapids lap',api.rapids.PER.toFixed(1),'s, pirate swing',swing.toFixed(2),'bumps',B.bumps)
}
