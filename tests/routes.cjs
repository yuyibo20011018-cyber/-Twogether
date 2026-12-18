const assert=require('node:assert/strict')
module.exports=(g,run)=>{
 const render=g.r.render
 g.r.render=()=>{}
 for(const [level,id] of [[3,'fruit'],[1,'pier19'],[2,'bread'],[1,'aid'],[1,'parcel']]){
  g.go(level)
  g.quick13(id)
  let history=new Set(), frames=0
  for(;frames<1700 && g.E13.running && !g.E13.paused;frames++){
    history.add(g.level)
    run()
    assert(g.cat.visible)
    assert(Number.isFinite(g.cat.position.y))
  }
  console.log('Route',id,[...history],frames,g.level,g.E13.summary,g.cat.position.toArray())
  assert(!g.E13.running)
  assert(history.has(id==='pier19'?4:7))
  assert.equal(g.level,id==='pier19'?4:1)
 }
 g.go(1)
 const before=g.purse.fish.length
 g.quick13('fish',true)
 let misses=0,successes=0
 for(let i=0;i<1200 && g.E13.running && !g.E13.paused;i++){
   run()
   const p=g.E13.props
   if(p?.stage==='bite' && p.hooked==null && (misses===0 || g.clock-p.t>.9)){
     g.$('#hookNow').onclick()
     if(p.hooked) successes++
     else misses++
   }
 }
 assert.equal(misses,1)
 assert(successes>0)
 assert(!g.E13.running)
 assert.equal(g.purse.fish.length,before+successes)
 assert(g.$('#fishControls').hidden)
 console.log('Manual fishing passed',successes,misses)
 g.r.render=render
}
