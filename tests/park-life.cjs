const assert=require('node:assert/strict')
// Park life: guests on the walk graph, queues beside the rings, staff, shops, the balloon cart and the family meal.
module.exports=g=>{
 g.arrive9('park')
 const L=g.parkLayout12,life=g.parkLife12
 assert(life&&life.crowd,'park life add-on built')
 const run=(sec,step=.1)=>{for(let t=0;t<sec;t+=step){g.clock+=step;for(const f of [...g.motions])f()}}
 run(.2)
 const C=life.crowd,cash=g.purse.cash
 const walking=C.units.reduce((n,u)=>n+u.members.length,0)
 assert(walking>=20&&walking<=30,'20-30 walking guests, got '+walking)
 // the walk graph only uses free, dry ground and reaches every station's neighbourhood
 const live=C.live()
 assert(live.length>80,'walk graph size '+live.length)
 for(const i of live)assert(C.ok(...C.N[i]),'graph node off the walk '+C.N[i])
 for(const s of [...L.STATIONS,...L.SPOTS]){
  const near=live.some(i=>Math.hypot(C.N[i][0]-s.queue[0],C.N[i][1]-s.queue[1])<3.2)
  assert(near,'walk graph reaches '+s.id)
 }
 const onWalk=(x,z)=>{for(const [dx,dz] of [[0,0],[.3,0],[-.3,0],[0,.3],[0,-.3]])if(L.onWalk(x+dx,z+dz)&&!L.onWater(x+dx,z+dz)||L.onBridge(x+dx,z+dz))return true;return false}
 for(let k=0;k<6;k++){
  run(8,.2)
  for(const u of C.units)for(const {p} of u.members){
   assert(onWalk(p.x,p.z),'guest left the walk at '+[p.x.toFixed(2),p.z.toFixed(2)])
   assert(!L.onWater(p.x,p.z)||L.onBridge(p.x,p.z),'guest in the lake at '+[p.x,p.z])
  }
 }
 // queues and staff stand beside the rings, never on them and never in the strip south of a ring
 const rings=[...L.STATIONS,...L.SPOTS].map(s=>s.queue)
 assert(C.fixed.length>=20,'queues, staff and diners '+C.fixed.length)
 for(const p of C.fixed)for(const [x,z] of rings){
  assert(Math.hypot(p.x-x,p.z-z)>=.9,'someone stands on the queue ring '+[x,z])
  assert(!(p.z-z>0&&p.z-z<2.1&&Math.abs(p.x-x)<.8),'someone would hide Lion at '+[x,z])
 }
 assert(C.tris()<=12000,'crowd triangle budget '+C.tris())
 // balloon cart: only the cart is solid, its queue point stays free
 const cart=L.SPOTS.find(s=>s.id==='balloons')
 assert(!g.free(...cart.at)&&g.free(...cart.queue),'balloon cart footprint')
 for(const id of ['icecream','souvenir','restaurant','balloons'])assert.equal(typeof g.parkActs12[id],'function',id+' action')
 // buying spends coins, fills the bag, and Lion carries the item for a while
 g.purse.cash=30
 assert(life.buy('icecream','樱花草莓',0xf7a8c0))
 assert.equal(g.purse.cash,27)
 assert.equal(life.carry().kind,'icecream')
 assert.equal(life.carry().o.parent,g.head,'cone held at the head')
 assert(g.parkDone12('icecream')&&!g.parkDone12('souvenir'),'guide ticks shops bought today')
 assert(life.buy('balloons','猫耳红气球',0xe85d5d))
 assert.equal(life.carry().kind,'balloons');assert.equal(life.carry().o.parent,g.cat)
 run(.3)
 run(50,.5)
 assert.equal(life.carry(),null,'balloon floats away after a while')
 assert(life.buy('souvenir','风铃小礼帽',0x267877,'hat'))
 assert(g.data.park9.bag12.owned.hat&&g.data.park9.bag12.log.length>=3,'bag12 keeps purchases')
 assert.equal(life.carry().kind,'hat')
 g.purse.cash=1
 assert(!life.buy('icecream','湖水薄荷',0x9fe0c8),'not enough coins')
 assert.equal(g.purse.cash,1)
 // leaving the park drops whatever Lion carries
 g.shop7=null;g.go(1,0,0)
 assert.equal(life.carry(),null,'item dropped outside the park')
 g.arrive9('park')
 // the family meal: four family members at the terrace table, Lion on the end chair, back to the queue point after
 const R=g.parkLife12
 g.purse.cash=40
 g.cat.position.set(16.4,.08,-13.8)
 R.eat(0,'猫爪蛋包饭','番茄酱画了一只猫爪')
 assert.equal(g.purse.cash,28)
 const m=R.meal();assert(m&&m.diners.length===4,'family seated')
 run(.3)
 assert(Math.hypot(g.cat.position.x-14.4,g.cat.position.z+17.3)<.05,'Lion on the end chair')
 run(13,.25)
 assert.equal(R.meal(),null,'meal finished')
 assert(Math.hypot(g.cat.position.x-16.4,g.cat.position.z+13.8)<.05,'Lion back at the terrace gate')
 assert(!m.diners.some(([c])=>c.parent),'diners cleared')
 g.cat.position.set(16.4,.08,-13.8)
 const food0=g.data.food,cash0=g.purse.cash,log0=g.data.park9.bag12.log.length
 R.eat(1,'湖鲜小馄饨','汤里漂着一圈葱花');const m2=R.meal()
 assert.equal(g.purse.cash,cash0-12)
 g.wake();run(.3)
 assert(!R.meal()&&!m2.diners.some(([c])=>c.parent),'moving away ends the meal')
 assert.equal(g.purse.cash,cash0,'meal refunded when Lion leaves the table early')
 assert.equal(g.data.food,food0,'no food from an unfinished meal')
 assert.equal(g.data.park9.bag12.log.length,log0,'unfinished meal is not logged')
 // a scene change mid-meal refunds too; a first meal left early keeps its memory for later
 delete g.data.park9.bag12.owned.meal12
 g.cat.position.set(16.4,.08,-13.8)
 R.eat(2,'风铃松饼塔','三层松饼顶着一颗草莓');run(.3)
 g.shop7=null;g.go(1,0,0)
 assert.equal(g.purse.cash,cash0,'meal refunded on a scene change')
 assert(!g.data.park9.bag12.owned.meal12,'first-meal memory still pending')
 g.arrive9('park')
 const R2=g.parkLife12
 g.cat.position.set(16.4,.08,-13.8)
 R2.eat(0,'猫爪蛋包饭','番茄酱画了一只猫爪');run(13,.25)
 assert(g.data.park9.bag12.owned.meal12&&g.parkDone12('restaurant'),'finished meal is remembered')
 g.purse.cash=cash0
 // carried items drop on any teardown of the park world, even a go() that keeps a stale shop7
 assert(R2.buy('balloons','猫耳红气球',0xe85d5d))
 const bo=R2.carry().o
 g.refreshTime(true)
 assert.equal(g.parkLife12.carry()?.kind,'balloons','a time-of-day rebuild keeps the balloon')
 const bo2=g.parkLife12.carry().o
 assert(!bo.parent&&bo2.parent===g.cat,'balloon re-made on the rebuilt park')
 g.go(1,0,0)
 assert(!bo2.parent&&!g.parkLife12.carry(),'balloon gone after leaving, shop7 left stale')
 run(.1)
 g.shop7=null;g.arrive9('park')
 assert(!g.parkLife12.carry(),'not handed back on a later visit')
 // the daytime float rolls along the parade route
 const f=g.parkLife12.crowd.float()
 if(g.phase<2){
  assert(f,'daytime float')
  const s0=f.s;run(6,.2)
  assert(f.s>s0||f.wait>0,'float moves')
  assert(L.onWalk(f.base.position.x,f.base.position.z),'float on the parade route')
 }else assert(!f,'no daytime float after dusk')
 // Lion standing still on the route: the daytime wagon waits, then steers round him, never over him
 {const ph0=g.data.phase;g.data.phase=1;g.refreshTime(true);g.arrive9('park');run(.2)
 const f=g.parkLife12.crowd.float();assert(f,'daytime float for the pass test')
 for(const [x,z] of [[-4,-29.1],[0,-3.5],[0,-24]]){
  g.cat.position.set(x,.08,z);g.wake();let inside=0;const s1=f.s
  for(let t=0;t<200;t+=.25){g.clock+=.25;for(const m of [...g.motions])m()
   const o=f.base,dx=x-o.position.x,dz=z-o.position.z,y=f.yaw
   if(o.visible&&Math.abs(dx*Math.sin(y)+dz*Math.cos(y))<1.15&&Math.abs(dx*Math.cos(y)-dz*Math.sin(y))<.65)inside+=.25}
  assert(inside<.01,'daytime float over Lion at '+[x,z]+' for '+inside+' s')
  assert(f.s-s1>20,'daytime float keeps going past Lion at '+[x,z])
 }
 g.data.phase=ph0;g.refreshTime(true);g.arrive9('park')}
 g.purse.cash=cash;g.parkLife12.drop()
 // every time of day keeps 20-30 walking guests and the same standing rules
 const phase=g.data.phase
 for(const ph of [0,1,2,3]){
  g.data.phase=ph;g.refreshTime(true);g.arrive9('park');run(.2)
  const c=g.parkLife12.crowd,n=c.units.reduce((k,u)=>k+u.members.length,0)
  assert(n>=20&&n<=30,'phase '+ph+' guests '+n)
  for(const p of c.fixed)for(const [x,z] of rings)assert(Math.hypot(p.x-x,p.z-z)>=.9&&!(p.z-z>0&&p.z-z<2.1&&Math.abs(p.x-x)<.8),'phase '+ph+' standing rule at '+[x,z])
  assert.equal(!!c.float(),ph<2,'float only by day')
 }
 g.data.phase=phase;g.refreshTime(true)
 g.arrive9('park')
 console.log('Park life passed: guests',walking,'standing',C.fixed.length,'graph',live.length,'crowd tris',C.tris())
}
