const assert=require('node:assert/strict')
;(async()=>{
  const g={day:()=> '2026-12-21',hm:()=> '10:30',nowMin:()=>630,$:()=>({}),purse:{cash:3},commitCatch21:diff=>{Object.assign(g.purse,diff);return true}}
  ;(await import('../src/world/fishing-bank21.js')).registerFishingBank21(g)
  ;(await import('../src/ui/waters23.js')).registerWaters23(g)
  assert.deepEqual(g.banks21.map(g.waterType23),['lake','bay','river','lake','lake','bay','pit','sea'])
  const p={bank21:g.banks21[6],manual:true}
  const record=(id,grams=850)=>({id,grams,manual:true,water23:'pit'})
  g.scorePit23(p,record('a'))
  g.scorePit23(p,record('a'))
  g.scorePit23(p,{...record('b'),manual:false})
  g.scorePit23({...p,bank21:g.banks21[7]},record('b'))
  assert.equal(g.purse.pit23.weigh.length,1)
  g.scorePit23(p,record('b',180))
  g.scorePit23(p,record('c',590))
  assert.equal(g.purse.cash,3)
  g.scorePit23(p,record('d',1250))
  assert.equal(g.purse.cash,19)
  assert.equal(g.purse.pit23.total,2020)
  g.scorePit23(p,record('e'))
  assert.equal(g.purse.cash,19)
  g.day=()=> '2026-12-22'
  g.tourCode19='guest'
  g.scorePit23(p,record('f'))
  assert.equal(g.purse.pit23.day,'2026-12-21')
  g.tourCode19=null
  g.scorePit23(p,record('f'))
  assert.equal(g.purse.pit23.weigh.length,1)
  g.commitCatch21=()=>false
  g.scorePit23(p,record('g'))
  assert.equal(g.purse.pit23.weigh.length,1)
  console.log('Waterway registration, pit weigh-in, reward, guest, save failure and rollover passed')
})().catch(e=>{console.error(e);process.exitCode=1})
