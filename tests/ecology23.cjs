const assert=require('node:assert/strict')

;(async()=>{
  const {registerActivitiesFishing}=await import('../src/activities/fishing.js')
  const {registerAngler21}=await import('../src/activities/angler21.js')
  const {registerEcology23}=await import('../src/activities/ecology23.js')
  const {registerFishingBank21}=await import('../src/world/fishing-bank21.js')
  const {registerForecast}=await import('../src/world/forecast.js')
  const {registerTackleShop23}=await import('../src/activities/tackleshop23.js')
  let bait='worm', chum=null, portions=0, ticks=0
  const types=['lake','bay','river','lake','lake','bay','pit','sea']
  const g={data:{},purse:{fish:[{name:'草鱼',len:36}]},phase:1,E13:{running:true},
    bait23:()=>bait,chumActive23:b=>b.name===chum,
    consumeBait23:()=>{portions++},tickChum23:b=>{assert.equal(b,g.E13.props.bank21);ticks++}}
  for(const register of [registerActivitiesFishing,registerAngler21,registerForecast,
    registerFishingBank21,registerEcology23])register(g)
  g.waterType23=b=>types[g.banks21.findIndex(s=>s.name===b.name)]
  const [start,bay,river,lake,deep,,pit,sea]=g.banks21
  const names=b=>g.forecast23(b).map(row=>row.name)
  const chance=(b,name)=>g.forecast23(b).find(row=>row.name===name)?.prob||0
  const save=JSON.stringify(g.purse)
  const p=g.E13.props={type:'fish',bank21:start,spot:start.spot,manual:true,
    caught:0,attempts:0,stage:'aim',error:0}
  assert.deepEqual(names(start).sort(),['白鲢','翘嘴','鳜鱼'].sort())
  assert.equal(g.rollFish21({...p,manual:false}),undefined)
  assert.equal(g.rollFish21({...p,bank21:null}),undefined)
  assert.equal(JSON.stringify(g.purse),save)
  p.caught=1
  assert(names(start).length>3)
  p.caught=0
  g.purse.angler21=[0,1,2,3,4,5,0,-1,999]
  assert.equal(g.quest21().target,g.species10.length)
  assert.equal(g.quest21().species.length,6)
  assert(names(start).length>3)
  assert.deepEqual(names(sea).sort(),['黑鲷','真鲷','鲐鱼','鲅鱼','黄姑鱼','石斑鱼'].sort())
  for(const [bank,target] of [[pit,'镜鲤'],[river,'江团'],[sea,'石斑鱼'],[lake,'鳙鱼']]){
    assert(chance(bank,target)>0)
    assert.equal(chance(bay,target),0)
  }
  assert(chance(bay,'鲫鱼')>0)
  assert(chance(lake,'鲤鱼')>chance(deep,'鲤鱼'))
  for(const [bank,target,preferred,other] of [[sea,'黑鲷','shrimp','worm'],
    [pit,'镜鲤','corn','lure'],[river,'江团','worm','corn'],
    [bay,'翘嘴','lure','corn'],[lake,'鳙鱼','paste','lure']]){
    bait=other
    const before=chance(bank,target)
    bait=preferred
    assert(chance(bank,target)>before,target+' bait')
  }
  const ordinary=chance(pit,'镜鲤'), unaffected=g.forecast23(lake)
  chum=pit.name
  assert(chance(pit,'镜鲤')>ordinary)
  assert.deepEqual(g.forecast23(lake),unaffected)
  chum=null
  const day=chance(lake,'黄颡鱼')
  g.phase=3
  const night=chance(lake,'黄颡鱼')
  assert(night>day)
  g.previewWeather('雨')
  assert(chance(lake,'黄颡鱼')>night)
  assert.match(g.fishClock23(),/雨.*夜/)
  const seen=new Set()
  const original=Math.random
  try{
    for(const b of g.banks21){
      Object.assign(p,{bank21:b,spot:b.spot,stage:'cast',error:.9})
      const wide=g.forecast23(b)
      p.error=.02
      assert.notDeepEqual(g.forecast23(b),wide)
      for(const sky of ['晴','雨','雾','多云','雷雨','雪']){
        g.previewWeather(sky)
        for(g.phase=0;g.phase<4;g.phase++){
          const rows=g.forecast23({...b})
          let cdf=0, last=1
          for(const {name,prob} of rows){
            assert(prob>0&&prob<=last)
            last=prob
            // The midpoint of every interval must roll its displayed species
            // through the real hook entry point, including very rare catches.
            Math.random=()=>cdf+prob/2
            const kind=g.rollFish21(p)
            assert.equal(g.species10[kind][0],name)
            assert(g.habitats23(kind).includes(g.waterType23(b)))
            seen.add(kind)
            cdf+=prob
          }
          assert(Math.abs(cdf-1)<1e-12)
        }
      }
    }
    assert.equal(seen.size,g.species10.length)
    assert.equal(portions,0)
    assert.equal(ticks,0)
    g.phase=1
    Object.assign(p,{stage:'bite',attempts:1,hooked:false})
    Math.random=()=>0
    g.rollFish21(p)
    p.hooked=true
    g.E13.paused=true
    g.rollFish21(p)
    g.E13.paused=false
    g.rollFish21({...p})
    assert.equal(portions,0)
    assert.equal(ticks,0)
    const caught=g.rollFish21(p)
    Math.random=()=>.999999
    assert.equal(g.rollFish21(p),caught)
    g.forecast23(p.bank21)
    assert.equal(portions,1)
    assert.equal(ticks,1)
    p.attempts++
    assert.notEqual(g.rollFish21(p),caught)
    assert.equal(portions,2)
    assert.equal(ticks,2)
    // Exercise the actual bait ledger as well. The last corn and chum
    // portion must influence the draw that spends them, before replenishment.
    g.commitCatch21=changes=>{Object.assign(g.purse,changes);return true}
    registerTackleShop23(g)
    g.purse.tackle23={stock:{corn:1,worm:5,chum:1},equipped:'corn'}
    g.chum23(pit)
    assert.equal(g.chumLeft23(pit),3)
    Object.assign(p,{bank21:pit,spot:pit.spot,error:1,attempts:3})
    const forecast=g.forecast23(pit)
    assert.equal(g.bait23(),'corn')
    assert.equal(g.chumLeft23(pit),3)
    Math.random=()=>forecast[0].prob*.99
    const k=g.rollFish21(p)
    assert.equal(g.species10[k][0],forecast[0].name)
    assert.equal(g.bait23(),'worm')
    assert.equal(g.chumLeft23(pit),2)
    assert.equal(g.rollFish21(p),k)
    assert.equal(g.chumLeft23(pit),2)
    p.attempts++
    p.bank21=lake
    g.rollFish21(p)
    assert.equal(g.chumLeft23(pit),2,'unrelated banks do not use the chum')
    p.bank21=pit
    for(const remaining of [1,0]){
      p.attempts++
      g.rollFish21(p)
      assert.equal(g.chumLeft23(pit),remaining)
    }
    assert(!g.chumActive23(pit))
  }finally{Math.random=original}
  console.log('Ecology 23 passed • first strike, habitats, weather, light, bait, chum, exact odds and single consumption')
})().catch(e=>{console.error(e);process.exitCode=1})
