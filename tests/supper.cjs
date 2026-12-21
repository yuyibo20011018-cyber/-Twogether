const assert=require('node:assert/strict')
module.exports=g=>{
  g.stop13()
  g.go(1)
  const queued={id:'dad',seconds:30}
  g.E13.queue=[queued]
  g.quick13('fish',true)
  assert.deepEqual(JSON.parse(localStorage.lionTasks13).queue,[queued])
  g.stop13()
  assert.deepEqual(g.E13.queue,[queued])
  g.quick13('mom')
  g.finish13(true)
  assert(!g.E13.running)
  assert.deepEqual(g.E13.queue,[queued])
  g.E13.queue=[]
  assert(g.fishPages10().length>=33)
  for(let i=0;i<3;i++)assert.equal(g.fishPages10().slice(0,18).filter(p=>p.spot===i).length,6)
  const old=g.social12()
  const plates=new Set()
  for(const [name,len] of g.species10){
    const plate=g.aquaticArt10(name)
    assert.match(plate,/<svg/)
    assert.doesNotMatch(plate,/NaN|undefined/)
    plates.add(plate.replace(/plate10_\d+_/g,'prefix'))
    old.fish[name]=(old.fish[name]||0)+1
    g.logPractice10(name,len)
  }
  assert.equal(plates.size,g.species10.length)
  g.purse.fish=[]
  assert(g.fishPages10().every(p=>p.count&&p.best))
  g.collection10()
  g.collection10()
  assert.equal(g.plans9.awards.filter(a=>a.key==='allWaters10').length,1)
  assert.equal(g.plans9.awards.filter(a=>a.key==='allWaters23').length,1)
  g.dinner10()
  assert(g.dining10)
  assert(g.dinnerFrame10(.1))
  g.closeDinner10()
  assert(!g.dining10)
  console.log('Solo vs saved schedule, all plates, permanent records, collection and family dinner passed')
}
