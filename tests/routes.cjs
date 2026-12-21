const assert=require('node:assert/strict')
module.exports=(g,run)=>{
 const render=g.r.render
 g.r.render=()=>{}
 for(const [level,id] of [[3,'fruit'],[1,'pier19'],[2,'bread'],[1,'aid'],[1,'parcel']]){
  g.go(level)
  g.quick13(id)
  let history=new Set(), frames=0, crossed=false, rode=false
  for(;frames<1700 && g.E13.running && !g.E13.paused;frames++){
    history.add(g.level)
    run()
    if(id==='pier19'&&g.level===4){
      const {x,z}=g.cat.position
      if(x>=103&&x<=109&&Math.abs(z+33)<2)crossed=true
      if(g.E13.props?.riding){
        assert(crossed,'wheel started before reaching the island')
        rode=true
      }
    }
    assert(g.cat.visible)
    assert(Number.isFinite(g.cat.position.y))
  }
  console.log('Route',id,[...history],frames,g.level,g.E13.summary,g.cat.position.toArray())
  assert(!g.E13.running)
  if(id==='pier19'){
    assert(rode,'missed the wheel ride')
    assert(Math.hypot(g.cat.position.x-91,g.cat.position.z+58)<.5,'wrong landing')
    assert(g.free(g.cat.position.x,g.cat.position.z))
  }
  assert(history.has(id==='pier19'?4:7))
  assert.equal(g.level,id==='pier19'?4:1)
 }
 g.go(1)
 const before=g.purse.fish.length
 g.quick13('fish',true)
 let misses=0,successes=0,losses=0
 const spots=new Set()
 for(let k=0;k<g.species10.length;k++){
   const model=g.fishModel13(k)
   assert(model.children.length>4)
   model.removeFromParent()
 }
 for(let i=0;i<1200 && g.E13.running && !g.E13.paused;i++){
   run()
   const p=g.E13.props
   if(p?.stage==='aim') g.$('#hookNow').onclick()
   if(p?.stage==='wait'&&spots.size<3){
     p.tabs[spots.size].onclick()
     spots.add(p.spot)
     assert(p.shadow.visible)
   }
   if(p?.stage==='land'){
     const name=g.fishNames13[p.kind],record=g.data.fishBook10[name]
     assert(record.best>=p.cm&&record.last===p.cm&&record.spots.includes(p.spot))
     assert(p.trophy.includes(name))
   }
   if(p?.stage==='fight'){
     const f=p.fight,btn=g.$('#hookNow')
     const hold=losses===0 || (losses>=2&&f.tension<.51&&!f.run)
     if(hold)btn.onpointerdown({button:0,pointerId:1,isPrimary:true,preventDefault(){}})
     else btn.onpointerup()
     assert.equal(f.held,hold)
   }
   if(p?.stage==='miss'&&/断线|太松/.test(p.reason)){
     assert.equal(g.purse.fish.length,before)
     assert.match(p.reason,losses===0?/断线/:/太松/)
     losses++
     g.$('#hookNow').onclick()
   }
   if(p?.stage==='bite' && p.hooked==null && (misses===0 || g.clock-p.t>.9)){
     g.$('#hookNow').onclick()
     if(p.hooked) successes++
     else misses++
   }
 }
 assert.equal(spots.size,3)
 assert.equal(misses,1)
 assert.equal(losses,2)
 assert(successes>losses)
 assert(!g.E13.running)
 assert.equal(g.purse.fish.length,before+successes-losses)
 assert(g.$('#fishControls').hidden)
 console.log('Manual fishing passed, landed, line failures, mistimed strikes',successes-losses,losses,misses)
 g.r.render=render
}
