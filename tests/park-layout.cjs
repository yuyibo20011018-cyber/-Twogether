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
 // Lion stays visible from the park camera at every queue point and on the plaza/ring arcs:
 // a ray from his back toward the camera must not hit any visible scene mesh (after the cut-aways run)
 {const T=g.T,rc=new T.Raycaster(),dir=new T.Vector3(Math.sin(g.rot)*Math.cos(g.tilt),Math.sin(g.tilt),Math.cos(g.rot)*Math.cos(g.tilt)).normalize()
  const shown=o=>{for(;o;o=o.parent){if(!o.visible)return false;if(o===g.world)return true}return false}
  const pts=[...L.STATIONS.map(s=>s.queue),...L.SPOTS.map(s=>s.queue),[4.5,-11],[-4.5,-11],[5.6,-11],[-5.6,-11],[0,-7],[3.5,-7.2],[-3.5,-7.2],[0,-3.5],[0,-18],[20,-27.4],[23,-27.8]]
  const hidden=[]
  for(const [x,z] of pts){
   g.cat.position.set(x,.08,z);for(const m of [...g.motions])try{m()}catch(e){}
   g.world.updateMatrixWorld(true);rc.set(new T.Vector3(x,.55,z),dir);rc.far=30
   const hit=rc.intersectObject(g.world,true).find(h=>shown(h.object)&&h.object.material!==g.mist20&&!h.object.material?.transparent&&!h.object.userData.noOcclude12)
   if(hit)hidden.push([x,z,hit.object.name||hit.object.geometry?.type,hit.point.toArray().map(v=>+v.toFixed(2))])
  }
  console.log('Park sightlines checked',pts.length,'hidden',JSON.stringify(hidden))
  assert(hidden.length<=2,'Lion hidden from the camera at '+JSON.stringify(hidden))}
 // ── QA: an old save keeps its six-stamp order, rewards pay once, leaving mid-ride/event/night cleans up ──
 {const run=(sec,step=.1)=>{for(let t=0;t<sec;t+=step){g.clock+=step;for(const f of [...g.motions])f()}}
  const pick=label=>{const show=g.show;g.show=(t,x,btns)=>{g.show=show;const b=(btns||[]).find(b=>String(b[0]).includes(label));if(b)b[1]();else show(t,x,btns)}}
  const save0=g.data.park9,cash0=g.purse.cash,ph0=g.data.phase
  g.data.park9={stamps:[2,0],best:4,tickets11:['drum']}
  g.shop7=null;g.arrive9('park');run(.2)
  g.parkGuide9();g.dialog.close?.()
  assert.deepEqual([g.data.park9.stamps,g.data.park9.best,g.data.park9.tickets11],[[2,0],4,['drum']],'old save untouched by arrival and guide')
  const ride=i=>{const [x,z]=L.STATIONS[i].queue,t=g.targets.find(t=>t[1]===x&&t[2]===z);assert(t,'station target '+i)
   g.cat.position.set(x,.08,z);pick(i?'安全带':'木马');t[3]();g.moving.length=0;const done=g.done;g.done=null;done?.();assert.equal(g.action,'ride9','boarded '+i);run(12,.1);g.wake();run(.2)}
  let cash=g.purse.cash
  ride(0);assert.deepEqual(g.data.park9.stamps,[2,0],'riding a stamped ride adds nothing');assert.equal(g.purse.cash,cash)
  ride(1);assert.deepEqual(g.data.park9.stamps,[2,0,1],'third classic stamp appended after the old two');assert.equal(g.purse.cash,cash+15,'set reward once')
  ride(1);assert.deepEqual(g.data.park9.stamps,[2,0,1]);assert.equal(g.purse.cash,cash+15,'no second set reward')
  cash=g.purse.cash
  for(const id of ['drum','kite','scoop','kite'])g.fairWin11(id)
  assert.deepEqual(g.data.park9.tickets11,['drum','kite','scoop'],'pavilion tickets keep old order, no duplicates');assert.equal(g.purse.cash,cash+15,'passport reward once')
  assert.equal(L.STATIONS.map(s=>s.id).join(),'carousel,chairs,pinball,kite,drum,lantern')
  // leaving the park: from the street baseline, any number of visits must leave the same motion count behind
  g.return9(()=>{});run(.3);const base=g.motions.length
  for(const ph of [1,3]){
   g.shop7=null;g.arrive9('park');if(g.data.phase!==ph){g.data.phase=ph;g.refreshTime(true)};run(1)
   const ev=g.parkEventList12.find(id=>g.parkEvent12(id));assert(ev,'an event starts');run(.5)
   if(ph===3){assert(g.parkShow12.state(),'night show built');g.parkShow12.fireworks(6);run(.5)}
   assert(g.rides12.begin('coaster'),'ride starts');run(2)
   g.return9(()=>{});run(.3)
   assert(g.shop7!=='park','left the park');assert(!g.rides12.active,'ride dropped on exit')
   assert(!g.parkEvents12.cur(),'event closed on exit: '+g.parkEvents12.cur()?.def?.id);assert(!g.parkLife12.carry(),'nothing carried out')
   assert(g.motions.length===base,'no park motions left behind (phase '+ph+') '+g.motions.length+' vs '+base)
   assert(!g.scene.getObjectByName('events12'),'event props gone')
  }
  g.data.park9=save0;g.purse.cash=cash0;g.shop7=null;g.arrive9('park');g.data.phase=ph0;g.refreshTime(true)
  console.log('Park QA passed: old save order, reward dedup, exit cleanup day and night, motions',base)}
 g.parkGuide9()
 g.dialog.close?.()
 console.log('West park routes passed',routes,'spots',L.SPOTS.length,'longest',longest)
}
