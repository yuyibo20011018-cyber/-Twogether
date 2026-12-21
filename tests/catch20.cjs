const assert = require('node:assert/strict')
;(async () => {
  const {registerCatch20} = await import('../src/state/catch20.js')
  const {registerStateShop} = await import('../src/state/shop.js')
  const {registerActivitiesFishing} = await import('../src/activities/fishing.js')
  const g = {data:{town19:{fish:[{name:'鲫鱼',len:20,price:19}],cash:10,log:[]}},
    pay19:{},charges19:{},job13:()=>({name:'卖鱼'}),hm:()=>'',nowMin:()=>0,$:()=>({})}
  const load = save=>{g.data=JSON.parse(save);g.purse=g.data.town19}
  let saved = JSON.stringify(g.data), fail = false
  g.save=()=>{if(fail)return false; saved=JSON.stringify(g.data);return true}
  load(saved)
  registerActivitiesFishing(g)
  registerStateShop(g)()
  registerCatch20(g)
  const pond = g.pond20
  const old = pond().bag[0]
  assert(!old.manual && !old.at && !pond().records.length)
  assert.equal(saved, JSON.stringify(g.data))
  assert.equal(old.id, pond().bag[0].id)
  fail=true
  assert.match(g.moveFish20(old.id),/保存失败/)
  assert.equal(saved, JSON.stringify(g.data))
  fail=false
  g.moveFish20(old.id)
  assert.equal(g.fishVal19(),0)
  assert.equal(pond().tank[0].id,old.id)
  load(saved)
  g.moveFish20(old.id)
  assert.equal(g.fishVal19(),19)
  assert.equal(pond().bag.length,1)
  const catchFish = (kind,manual=true,len) => {
    const [name,min,max,spot] = g.species10[kind], cm = len ?? max
    g.keep19(name,cm)
    const item={name,kind,cm,spot,manual}
    const f=g.recordCatch20(item)
    assert(f && f.grams===g.weigh20(kind,cm))
    assert(!g.recordCatch20(item),'already stamped')
    return f
  }
  const winner=catchFish(8)
  const captured=winner.grams
  const fishId=winner.id
  winner.grams=999999
  g.moveFish20(fishId)
  assert.equal(pond().tank.length,1)
  assert.equal(pond().tank[0].grams,captured)
  assert.equal(pond().records[0].grams,captured)
  assert.equal(pond().bag.length,1)
  g.nameFish20(fishId,'  小金  ')
  assert.equal(pond().tank[0].nickname,'小金')
  g.nameFish20(fishId,'\u0000\u202e<>')
  assert.equal(pond().tank[0].nickname,'小金')
  fail=true
  assert.match(g.feedFish20(fishId),/保存失败/)
  assert.equal(pond().tank[0].feeds,0)
  fail=false
  const real=Date.now
  let now=real()
  try {
    Date.now=()=>now
    for(let i=0;i<8;i++){
      g.feedFish20(fishId)
      g.feedFish20(fishId)
      load(saved)
      assert.equal(pond().tank[0].feeds,Math.min(i+1,6))
      now+=60000
    }
  } finally { Date.now=real }
  assert(g.grown20(pond().tank[0])>captured)
  assert.equal(pond().records[0].grams,captured)
  assert.equal(pond().records[0].feeds,0)
  assert.equal(pond().tank[0].nickname,'小金')
  const price=g.fishVal19()
  g.settle19('sell19')
  assert.equal(g.purse.cash,10+price)
  assert.equal(pond().bag.length,0)
  assert.equal(pond().tank[0].id,fishId)
  g.moveFish20(old.id)
  assert.equal(pond().bag.length,0)
  for(let i=0;i<5;i++)g.moveFish20(catchFish(i).id)
  assert.equal(pond().tank.length,6)
  const over=catchFish(4,false)
  assert.match(g.moveFish20(over.id),/六位/)
  assert.equal(pond().bag.length,1)
  assert(!pond().records[0].manual)
  g.moveFish20(fishId)
  g.settle19('sell19')
  assert.equal(pond().tank.length,5)
  for(let i=0;i<120;i++)catchFish(i%g.species10.length,true,g.species10[i%g.species10.length][1])
  load(saved)
  assert(pond().records.some(f=>f.id===fishId && f.grams===captured))
  assert(pond().records.length<=100+g.species10.length)
  assert.equal(new Set(pond().bag.map(f=>f.id)).size,120)
  load('{"town19":{"fish":[]}}')
  assert.deepEqual(pond(),{bag:[],tank:[],records:[]})
  load('{"town19":{"fish":[null,{}],"catches20":[false,null,{}],"tank20":{"junk":1}}}')
  assert.deepEqual(pond(),{bag:[],tank:[],records:[]})
  console.log('Beta 20 creel, all species, tank, feeding, ranking snapshots and old saves passed')
})().catch(e=>{console.error(e);process.exitCode=1})
