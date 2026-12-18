const assert=require('node:assert/strict')
// Midway games: five booths, their queue points, playable rounds with win/fail judgement, prizes and the treasure hunt.
module.exports=g=>{
 g.arrive9('park')
 const L=g.parkLayout12,api=g.parkGames12
 assert(api&&api.IDS.length===5,'park games api')
 const games=L.SPOTS.filter(s=>s.kind==='game')
 assert.deepEqual(games.map(s=>s.id).sort(),[...api.IDS].sort(),'every midway spot has a game')
 for(const sp of games){
  assert.equal(typeof g.parkActs12[sp.id],'function',sp.id+' action')
  assert(g.free(...sp.queue),sp.id+' queue stays free')
  assert(g.targets.some(t=>t[1]===sp.queue[0]&&t[2]===sp.queue[1]),sp.id+' booth is clickable')
  assert(g.pins.some(p=>p.label===sp.name),sp.id+' booth label')
 }
 // fresh save keys only under park9
 const park=g.data.park9
 delete park.games12;delete park.prizes12;delete park.hunt12
 const purse=g.purse.cash
 g.dialog.open=true
 const step=(cur,sec,dt=.05)=>{for(let t=0;t<sec&&g.parkGames12.cur===cur;t+=dt)cur.update(dt)}
 // 1 balloon darts: aim exactly where a balloon will be when the dart lands -> win
 g.cat.position.set(-10.6,.08,-1.4)
 let cur=api.play('balloon');assert.equal(cur.id,'balloon')
 cur.draw()
 for(let k=0;k<5;k++){
  const S=cur.S,b=S.balloons.find(b=>!b.back&&b.x>120&&b.x<520),row=[[84,44],[154,-62],[224,82]][b.row]
  const v=row[1]*(1+Math.min(.5,(S.t+.15)*.02)),x=b.x+v*.3,y=row[0]+6*Math.sin((S.t+.3)*2.3+b.ph)
  assert(S.shoot(x,y),'dart thrown');step(cur,.35);cur.draw()
 }
 step(cur,2)
 assert.equal(api.last.id,'balloon');assert(api.last.win&&api.last.score>=3,'balloon round won with '+api.last.score)
 assert(api.last.prizes.length===1&&park.prizes12.items[api.last.prizes[0]]===1,'balloon prize on the shelf')
 assert.equal(g.purse.cash,purse+5,'first win of the day pays coins')
 g.dialog.open=true
 // a second win the same day pays nothing more; missing every dart is a loss
 cur=api.play('balloon')
 for(let k=0;k<5;k++){cur.S.shoot(320,290);step(cur,.35)}
 step(cur,2)
 assert(!api.last.win&&api.last.score===0,'missed darts lose');assert.equal(g.purse.cash,purse+5)
 g.dialog.open=true
 // 2 ring toss: lock the meters on the gold bottle
 cur=api.play('rings')
 for(let k=0;k<5;k++){
  const S=cur.S,gold=S.bottles.find(b=>b.p===5)
  S.phase='power';S.ang=(gold.x-320)/(170+(345-gold.y)*.25);S.pow=(345-gold.y)/270;S.ph=0
  // freeze the oscillators for the throw: act reads the locked values
  S.act();step(cur,.7);cur.draw()
 }
 step(cur,2)
 assert(api.last.id==='rings'&&api.last.win&&api.last.score>=10,'rings won with '+api.last.score)
 assert.equal(api.last.prizes[0],'橘猫大玩偶','big prize for a high ring score')
 g.dialog.open=true
 // 3 claw machine: park the claw over a toy and drop three times
 cur=api.play('claw')
 for(let k=0;k<3;k++){
  const S=cur.S,toy=S.toys.find(t=>t.kind!=='lion')
  S.x=toy.x;S.drop();step(cur,8)
 }
 step(cur,3)
 assert(api.last.id==='claw','claw finished')
 assert(api.last.score>=1&&api.last.prizes.length>=1,'aligned claw grabs a plush ('+api.last.score+')')
 g.dialog.open=true
 cur=api.play('claw')
 for(let k=0;k<3;k++){cur.S.x=120;cur.S.drop();step(cur,8)}
 step(cur,3)
 assert(api.last.id==='claw'&&!api.last.win&&api.last.prizes.length===0,'claw far from every toy grabs nothing')
 g.dialog.open=true
 // 4 water guns: follow a duck with the spray for the whole round
 cur=api.play('watergun')
 cur.S.spray=true
 for(let t=0;t<23&&api.cur===cur;t+=.05){
  const S=cur.S,o=S.T.find(o=>o.down<=0&&o.kind==='duck'&&o.x>40&&o.x<600)||S.T.find(o=>o.down<=0&&o.kind==='cat'&&o.up>.5)
  if(o)S.aim=[o.x,o.kind==='duck'?o.y:o.y-20]
  cur.update(.05)
 }
 assert(api.last.id==='watergun'&&api.last.win,'water gun round won with '+api.last.score)
 g.dialog.open=true
 cur=api.play('watergun');cur.S.spray=true;cur.S.aim=[320,380]
 step(cur,23)
 assert(api.last.id==='watergun'&&!api.last.win&&api.last.score===0,'spraying the counter scores nothing')
 // 5 treasure hunt: five reachable chests on the walk, away from queue points and water
 g.dialog.open=false
 const h=api.startHunt()
 assert.equal(h.spots.length,5)
 const pts=[L.GATE,L.EXIT,...L.STATIONS.map(s=>s.queue),...L.SPOTS.map(s=>s.queue)]
 for(const [x,z] of h.spots){
  assert(g.free(x,z),'chest on a free cell '+[x,z])
  assert(!L.onWater(x,z)&&!L.onBridge(x,z),'chest not on water '+[x,z])
  assert(pts.every(([a,b])=>Math.hypot(a-x,b-z)>1.5),'chest clear of queue points '+[x,z])
  const path=g.route(x,z,...L.GATE),[a,b]=path.at(-1)||L.GATE
  assert(Math.hypot(a-x,b-z)<.45,'chest reachable '+[x,z])
 }
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)assert(Math.hypot(h.spots[i][0]-h.spots[j][0],h.spots[i][1]-h.spots[j][1])>3.9,'chests spread out')
 assert.equal(api.chests.length,5,'chests built')
 // rebuilding the park keeps the hunt; walking up to each chest collects it
 g.arrive9('park')
 assert.equal(api.chests.length,5,'chests rebuilt with the park')
 g.parkActs12.treasure();g.dialog.open=false
 h.spots.forEach(([x,z],i)=>{g.cat.position.set(x+.3,.08,z);api.huntTick();assert.equal(park.hunt12.found[i],1,'chest '+i+' collected')})
 assert(park.hunt12.done&&api.last.id==='treasure'&&api.last.win,'treasure hunt finished')
 assert(park.prizes12.items['猫爪罗盘']||park.prizes12.items['宝箱徽章'],'treasure prize')
 g.arrive9('park')
 assert.equal(api.chests.length,0,'no chests after the hunt')
 // guide ticks, shelf and save shape
 assert.equal(g.parkDone12('balloon'),true);assert.equal(g.parkDone12('rings'),true)
 assert.equal(g.parkDone12('nosuch'),undefined,'unknown spots have no tick')
 assert(park.prizes12.points>0&&Object.keys(park.prizes12.items).length>=4)
 api.showShelf();g.dialog.close?.()
 g.parkGuide9();g.dialog.close?.()
 g.dialog.open=false
 console.log('Park midway games passed: prizes',Object.keys(park.prizes12.items).length,'points',park.prizes12.points)
}
