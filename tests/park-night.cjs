const assert=require('node:assert/strict')
// Park night show: lights, float parade, music fountain, fireworks and seasonal decorations.
module.exports=g=>{
 const run=(sec,step=.1)=>{for(let t=0;t<sec;t+=step){g.clock+=step;for(const f of [...g.motions])f()}}
 const keep={phase:g.data.phase,season:g.data.season},pos=g.cat.position
 const enter=(phase,season=3)=>{g.data.phase=phase;g.data.season=season;g.arrive9('park');return g.parkShow12.state()}
 const L=()=>g.parkLayout12
 const near=(x,z,r)=>{for(let a=0;a<12;a++){const u=x+r*Math.cos(a*Math.PI/6),w=z+r*Math.sin(a*Math.PI/6);if(L().onWalk(u,w))return true}return L().onWalk(x,z)}
 const segDist=(x,z)=>{let best=1e9;const R=L().PARADE;for(let i=1;i<R.length;i++){const [a,b]=R[i-1],[c,d]=R[i],dx=c-a,dz=d-b,t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1)));best=Math.min(best,Math.hypot(x-a-dx*t,z-b-dz*t))}return best}
 // ── day: decorations only, no show; the daytime float from park-life still runs ──
 let S=enter(1,3)
 assert(S&&!S.lit&&!S.full,'day state')
 assert.equal(S.blocks,0,'night show adds no blocks')
 assert.equal(S.counts.floats,0);assert.equal(S.counts.pool,0);assert.equal(S.counts.bulbs,0)
 assert.equal(g.parkShow12.fireworks(),null,'no fireworks by day');assert.equal(g.parkShow12.parade(),null);assert.equal(g.parkShow12.fountain(),null)
 assert(S.decor.site,'winter centrepiece found free ground')
 assert(S.counts.garlands>=3&&S.counts.toppers>=12,'avenue garland and market toppers '+S.counts.garlands+' '+S.counts.toppers)
 const [tx,tz]=S.decor.site
 assert(!L().onWalk(tx,tz)&&g.free(...L().GATE),'tree stands off the walk')
 run(.2);assert(g.parkLife12.crowd.float(),'daytime float runs by day')
 assert(S.tris.total<=15000,'day triangles '+S.tris.total)
 // other seasons swap the decorations (summer pinwheels spin)
 S=enter(1,1);assert(S.counts.pinwheels>=10,'summer pinwheels '+S.counts.pinwheels)
 S=enter(1,0);assert(S.decor.site&&S.counts.pinwheels===0,'spring planter')
 // ── dusk: partial mode — lights, fountain and parade, no fireworks ──
 S=enter(2,3)
 assert(S.lit&&!S.full,'dusk state')
 run(.2);assert(!g.parkLife12.crowd.float(),'park-life daytime float stops at dusk')
 assert(S.counts.bulbs>=45&&S.counts.poles>=15&&S.counts.strings>=6,'string lights '+JSON.stringify(S.counts))
 assert(S.counts.ring>=10&&S.counts.uplights>=12&&S.counts.streaks>=10,'ring, uplights and lake streaks')
 assert.equal(S.counts.floats,5);assert(S.counts.dancers>=4)
 assert.equal(g.parkShow12.fireworks(),null,'no fireworks at dusk')
 assert(g.parkShow12.fountain(),'fountain runs at dusk')
 assert.equal(S.blocks,0)
 assert(S.tris.total<=15000,'dusk triangles '+S.tris.total)
 // ── night: everything ──
 S=enter(3,3)
 assert(S.lit&&S.full,'night state')
 assert.equal(S.blocks,0,'no blocks at night either')
 assert(S.counts.pool>=120,'fireworks pool '+S.counts.pool)
 assert(S.tris.total<=15000,'night triangles '+S.tris.total)
 // nothing of the show stands on a queue point or the walk: every stand point is still free
 for(const s of [...L().STATIONS,...L().SPOTS])assert(g.free(...s.queue),'queue point free '+s.id)
 // parade: five floats spaced along the route, advancing with Lion out of the way
 pos.set(0,.08,3.36)
 const p0=g.parkShow12.parade()
 assert.equal(p0.floats.length,5)
 assert.deepEqual(p0.floats.map(f=>f.name),['风铃花车','猫爪花车','纸鸢花车','灯笼鱼花车','星星马车'])
 run(.3)
 const a=g.parkShow12.parade()
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)assert(Math.hypot(a.floats[i].x-a.floats[j].x,a.floats[i].z-a.floats[j].z)>2.4,'floats keep apart '+i+','+j)
 pos.set(-20,.08,-1)
 run(12,.1)
 const b=g.parkShow12.parade()
 assert(b.s-a.s>4.5,'parade advances '+(b.s-a.s))
 for(const f of b.floats){assert(segDist(f.x,f.z)<.9,'float near the route '+[f.x,f.z]);assert(near(f.x,f.z,.6),'float on the walk '+[f.x,f.z])}
 // Lion standing just north of a float: its tall part lifts away; Lion in front: the parade waits
 const f0=b.floats[0]
 pos.set(f0.x,.08,f0.z-2);run(.2)
 const hid=g.parkShow12.parade().floats.some(f=>!f.top)
 assert(hid,'a float cuts away while it would hide Lion')
 {const P=g.parkShow12.state().parade,f=P.floats[2],y=f.yaw
  pos.set(f.g.position.x+Math.sin(y)*1.6,.08,f.g.position.z+Math.cos(y)*1.6)
  const s0=P.s;run(2,.1);assert(P.s-s0<.05&&P.wait>1,'parade waits for Lion '+(P.s-s0))
  run(6,.1);assert(P.s-s0>.3,'and rolls on after a while')}
 pos.set(-20,.08,-1);run(.3)
 assert(g.parkShow12.parade().floats.every(f=>f.top),'floats whole again when Lion is away')
 // Lion standing still on the route (pinball queue, spokes, street) is never swallowed by a visible float deck
 {const P=g.parkShow12.state().parade
  for(const [x,z] of [[-4,-29.1],[0,-20.6],[0,-24],[0,-3.5],[0,-8.3],[5.6,-11]]){
   pos.set(x,.08,z);let inside=0,s0=P.s
   for(let t=0;t<140;t+=.2){g.clock+=.2;for(const f of [...g.motions])f()
    for(const f of P.floats){const o=f.g,dx=x-o.position.x,dz=z-o.position.z,y=f.yaw
     if(o.visible&&Math.abs(dx*Math.sin(y)+dz*Math.cos(y))<1.15&&Math.abs(dx*Math.cos(y)-dz*Math.sin(y))<.65)inside+=.2}}
   assert(inside<.01,'float deck over Lion at '+[x,z]+' for '+inside.toFixed(1)+' s')
   assert(P.s-s0>8,'parade still gets past Lion at '+[x,z]+' '+(P.s-s0).toFixed(1))
  }
  pos.set(-20,.08,-1);run(.3)}
 // fireworks: a volley launches rockets, bursts fill the pool, sparks die out, and a new volley follows by itself
 const fw=g.parkShow12.state().fw
 fw.next=g.clock+1e9;run(6,.1)
 assert.equal(fw.info().alive,0,'sky clear before the test volley')
 const v0=g.parkShow12.fireworks(4)
 assert(v0.queued>=4,'volley queued')
 run(1.6,.05)
 const v1=fw.info()
 assert(v1.launched>=2&&v1.bursts>=1&&v1.alive>20,'rockets burst '+JSON.stringify(v1))
 assert(v1.alive<=v1.pool)
 run(3,.05)
 assert(fw.info().bursts>=4,'whole volley burst')
 run(4,.1)
 assert.equal(fw.info().alive,0,'sparks fade out')
 // the scheduler fires a volley on time and books the next one 20-30 s later
 const vol=fw.info().volleys;fw.next=g.clock+.5
 run(1,.1)
 assert.equal(fw.info().volleys,vol+1,'scheduled volley fired')
 const gap=fw.next-g.clock
 assert(gap>18.5&&gap<30.5,'next volley in 20-30 s, got '+gap)
 // music fountain: plays a short tune when Lion is close, at most every 16 s
 const F=g.parkShow12.fountain()
 pos.set(17.2,.08,-9.3)
 run(.3);const s1=g.parkShow12.fountain().songs
 assert(s1>=1&&g.parkShow12.fountain().notes>=5,'fountain tune')
 run(5,.1);assert.equal(g.parkShow12.fountain().songs,s1,'tune throttled')
 assert(g.parkShow12.fountain().height>1,'centre jet dancing')
 pos.set(0,.08,-24);run(20,.25);assert.equal(g.parkShow12.fountain().songs,s1,'silent when far away')
 assert(F.jets===9)
 // tower uplights fade with the tower when Lion walks behind it
 pos.set(0,.08,-19);run(.2);assert(!g.parkShow12.state().towerGlow.visible,'tower beams fade behind the tower')
 pos.set(0,.08,-6);run(.2);assert(g.parkShow12.state().towerGlow.visible,'tower beams back in front')
 // restore
 if(keep.phase==null)delete g.data.phase;else g.data.phase=keep.phase
 if(keep.season==null)delete g.data.season;else g.data.season=keep.season
 g.arrive9('park')
 console.log('Park night show passed: bulbs',S.counts.bulbs,'poles',S.counts.poles,'floats',S.counts.floats,'pool',S.counts.pool,'tris',S.tris.total)
}
