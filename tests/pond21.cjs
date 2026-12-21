const assert=require('node:assert/strict')
;(async()=>{
  const {registerCatch20}=await import('../src/state/catch20.js')
  const {registerActivitiesFishing}=await import('../src/activities/fishing.js')
  const {registerPond21}=await import('../src/activities/pond21.js')
  const {registerWorldPond21}=await import('../src/world/pond21.js')
  const {registerWorldGarden}=await import('../src/world/garden.js')
  const {registerWorldGeometry}=await import('../src/world/geometry.js')
  const g={data:{},purse:{fish:[{name:'鲫鱼',len:20,price:13}]}}
  let saved=JSON.stringify(g.purse), fail=false, rewards=0
  g.save=()=>{if(fail)return false;saved=JSON.stringify(g.purse);return true}
  g.questStock21=f=>{
    assert(g.yardFish21().some(x=>x.id===f.id))
    rewards++
    return '给鱼塘添个伙伴。'
  }
  registerActivitiesFishing(g)
  registerCatch20(g)
  registerPond21(g)
  registerWorldPond21(g)
  const legacy=g.pond20().bag[0].id
  assert.deepEqual(g.yardFish21(),[])
  assert.equal(JSON.stringify(g.purse),saved,'read-only inspection of a legacy save')
  fail=true
  assert.match(g.stock21(legacy),/保存失败/)
  assert.equal(JSON.stringify(g.purse),saved)
  assert.equal(rewards,0)
  fail=false
  assert.match(g.stock21(legacy),/手钓的新品种才计入/)
  assert.equal(g.purse.fish.length,0)
  assert.equal(g.yardFish21().length,1)
  g.stock21(legacy)
  assert.equal(rewards,1,'double confirmation is stale')
  g.returnFish21(legacy)
  assert.equal(g.purse.fish[0].price,13)
  assert.equal(g.pond20().bag[0].id,legacy)
  assert.equal(g.pond20().records.length,0)
  const catchFish=kind=>{
    const [name,,cm,spot]=g.species10[kind]
    g.purse.fish.push({name,len:cm,price:19})
    return g.recordCatch20({name,kind,cm,spot,manual:true})
  }
  const f=catchFish(4), id=f.id
  const history=JSON.stringify(g.purse.catches20)
  g.moveFish20(id)
  assert.equal(g.pond20().tank[0].id,id)
  g.stock21(id)
  assert.equal(g.pond20().tank.length,0)
  assert.equal(g.yardFish21()[0].id,id)
  g.tourCode19='guest'
  g.feedPond21(id);g.namePond21(id,'访客');g.returnFish21(id)
  assert.equal(g.yardFish21()[0].feeds,0)
  assert.equal(g.yardFish21()[0].nickname,'')
  g.tourCode19=null
  fail=true
  for(const msg of [g.feedPond21(id),g.returnFish21(id,true),g.namePond21(id,'试试')])assert.match(msg,/保存失败/)
  assert.equal(JSON.stringify(g.purse),saved)
  fail=false
  g.namePond21(id,'  <荷>\u200b叶 ')
  assert.equal(g.yardFish21()[0].nickname,'荷叶')
  assert.match(g.feedPond21(id),/长了/)
  assert.match(g.feedPond21(id),/秒后/)
  const weight=g.grown20(g.yardFish21()[0])
  assert(weight>f.grams)
  g.returnFish21(id,true)
  assert.match(g.feedFish20(id),/秒后/,'cooldown survives moving to aquarium')
  g.stock21(id)
  g.purse=JSON.parse(saved)
  assert.equal(g.yardFish21()[0].nickname,'荷叶')
  assert.equal(g.grown20(g.yardFish21()[0]),weight)
  assert.equal(JSON.stringify(g.purse.catches20),history,'never edit the ranked catch')
  for(let i=0;i<23;i++)g.stock21(catchFish((i+12)%g.species10.length).id)
  assert.equal(g.yardFish21().length,24)
  const extra=catchFish(8)
  assert.match(g.stock21(extra.id),/24/)
  assert.equal(g.pond20().bag[0].id,extra.id)
  for(let i=0;i<6;i++)g.moveFish20(catchFish(i).id)
  assert.match(g.returnFish21(id,true),/已满/)
  assert.equal(g.yardFish21().length,24)
  assert.equal(g.pond20().tank.length,6)
  const owner=g.purse
  g.purse={fish:[{name:'泥鳅',len:10}]}
  assert.equal(g.yardFish21().length,0,'switching personal accounts must not leak fish')
  g.purse=owner
  const stable=JSON.stringify(g.purse)
  g.purse.fish.push({...g.purse.pond21[0]})
  assert.match(g.stock21(id),/已.*变化/)
  assert.match(g.returnFish21(id),/已.*变化/)
  g.purse.fish.pop()
  assert.equal(JSON.stringify(g.purse),stable)
  g.purse.pond21='broken'
  assert.deepEqual(g.yardFish21(),[])
  assert.match(g.stock21(extra.id),/异常/)
  assert.equal(g.pond20().bag[0].id,extra.id)
  assert.equal(g.purse.pond21,'broken')
  g.level=1
  g.buildPond21() // no duplicate build on the living room floor
  g.level=0;g.tourCode19='guest'
  g.buildPond21()
  // The wider water and coping must both stay inside the original obstacle.
  const boxes=[],pins=[],noop=()=>{}
  const yard={season:0,blocks:[],motions:[]}
  registerWorldGeometry(yard)
  registerWorldGarden(yard)
  Object.assign(yard,{box:(...a)=>boxes.push(a),item:(...a)=>pins.push(a),
    egg:noop,cyl:noop,group:noop,split:noop,panel:noop,rug:noop})
  yard.pond()
  const [rim,water]=boxes,[block]=yard.blocks
  assert.deepEqual(block,[14.42,-2.08,5.02/2+.22,4.11/2+.22])
  assert(water[4]*water[6]>=4.66*3.78*1.20,'at least 20% more water area')
  assert(rim[4]>water[4] && rim[6]>water[6])
  for(const layer of [rim,water]){
    assert.equal(layer[1],block[0]);assert.equal(layer[3],block[1])
    assert(layer[4]<2*block[2]&&layer[6]<2*block[3])
  }
  assert(pins.some(([label])=>label==='鱼池 · 喂鱼'),'original koi feeding remains available')
  console.log('Pond 21 passed • old saves, exact moves, capacities, feed/rename, record integrity, rollback, guest and profile isolation')
})().catch(e=>{console.error(e);process.exitCode=1})
