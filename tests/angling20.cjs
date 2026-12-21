// Run against the same bundled game and DOM stub as tests/smoke.cjs.
const fs = require('node:fs')
const assert = require('node:assert/strict')
const smoke = fs.readFileSync(__dirname + '/smoke.cjs', 'utf8')
const split = smoke.indexOf('(async () => {')
const stop = smoke.indexOf('  for (const i of [0, 1, 2]) {', split)
assert(split > 0 && stop > split, 'Check smoke bootstrap')
const harness = smoke.slice(0, split) + '\nseedStorage();\n' + smoke.slice(split, stop)
  + '\ncheck(runtime,()=>runtime.tick(t+=100));\n})().catch(e=>{console.error(e);process.exitCode=1})'
new Function('require', 'seedStorage', 'check', harness)(require, seedStorage, check)

function seedStorage() {
  const home = {
    id:'c'.repeat(32), name:'朵朵', title:'水边', pet:false, cat:'团子', coat:0,
    note:'等你来', layout:0, theme:1, plant:0, spot:0, night:false, inbox:[], friends:[]
  }
  global.localStorage = {
    getItem(k){return Object.hasOwn(this,k)?this[k]:null},
    setItem(k,v){this[k]=String(v)},
    lionFamily8:'{"name":"Lion"}',
    'twogether.homes.v1':JSON.stringify({homes:[home], active:home.id})
  }
  location.hash='#soft-world-'+home.id
}

function check(g,step) {
  g.r.render=()=>{}
  assert.equal(g.shop7,'cottage19')
  assert.equal(g.profile19.pet,false)
  const hook=g.$('#hookNow')
  const press=()=>hook.onpointerdown({button:0,isPrimary:true,pointerId:1,preventDefault(){}})
  function until(stage,limit=200){
    for(let i=0;i<limit&&g.E13.props?.stage!==stage;i++)step()
    assert.equal(g.E13.props?.stage,stage,g.E13.summary)
  }
  // No unattended catches. An interrupted gesture must not accidentally cast.
  g.goFishing10(1)
  until('aim')
  assert.equal(g.level,4)
  for(let i=0;i<45;i++)step()
  const initial=g.E13.props
  assert.equal(initial.stage,'aim')
  assert.equal(g.pond20().records.length,0)
  press()
  step()
  hook.onpointercancel()
  assert.equal(initial.chargeAt,null)
  assert.equal(initial.stage,'aim')
  hook.onclick()
  until('wait')
  const offTargetWait=initial.next-initial.t
  assert(initial.error>.26)
  g.stop13()
  g.goFishing10(1)
  until('aim')
  const p=g.E13.props
  // Steer and charge via the normal touch controls. Never assign simulation state.
  assert.equal(p.spot,1)
  assert.notEqual(p.lane,p.targetLane)
  p.meter.sides[p.targetLane>p.lane?1:0].onclick()
  assert.equal(p.lane,p.targetLane)
  press()
  for(let i=0;i<Math.round(13.8*p.targetPower);i++)step()
  hook.onpointerup()
  assert.equal(p.stage,'cast')
  assert(p.error<.26,'charged cast must land near the shoal')
  until('wait')
  assert(p.next-p.t<offTargetWait,'accurate casting must reduce waiting time')
  assert(p.spray.visible,'splash on water entry')
  until('bite')
  for(let i=0;i<15&&g.clock-p.t<(p.next-p.t)*.45;i++)step()
  hook.onclick()
  assert(p.hooked)
  until('fight')
  let held=false, pulls=0, releases=0, rushes=0
  for(let i=0;i<350&&p.stage==='fight';i++){
    const f=p.fight
    if(f.run)rushes++
    const reel=f.tension<.51&&!f.run
    if(held!==reel){
      held=reel
      if(held){press();pulls++}else{hook.onpointerup();releases++}
    }
    step()
  }
  assert(pulls&&releases&&rushes,'must reel, pay out line and face a running fish')
  until('land')
  const {bag,records}=g.pond20()
  assert.equal(bag.length,1)
  assert.equal(records.length,1)
  const fish=records[0]
  assert.equal(fish.id,bag[0].id)
  assert.equal(fish.name,g.fishNames13[p.kind])
  assert.equal(fish.cm,p.cm)
  assert.equal(fish.spot,g.species10[fish.kind][3])
  assert.equal(fish.water23,g.waterType23(p.bank21))
  assert(g.habitats23(fish.kind).includes(fish.water23))
  assert(fish.manual&&fish.grams>0)
  g.stop13()
  assert(g.$('#fishControls').hidden)
  assert.equal(hook.onpointerdown,null)
  g.enter19()
  assert.equal(g.shop7,'cottage19')
  g.moveFish20(fish.id)
  g.nameFish20(fish.id,'小浪')
  g.feedFish20(fish.id)
  const pond=g.pond20()
  assert.equal(pond.bag.length,0)
  assert.equal(pond.tank.length,1)
  assert.equal(pond.tank[0].nickname,'小浪')
  assert(g.grown20(pond.tank[0])>fish.grams)
  assert.deepEqual(pond.records,[fish],'growth cannot inflate a comparison record')
  const card=g.match20.share(fish.id,'小波')
  const challenge=g.match20.decode('#fish20-'+card)
  assert.equal(challenge.id,fish.id)
  assert.equal(challenge.grams,fish.grams)
  assert.equal(g.match20.board(fish.kind,'grams')[0].grams,fish.grams)
  const save=JSON.parse(localStorage.getItem('twogether.world.v1.'+g.profile19.id+'.lionFamily8'))
  assert.equal(save.town19.tank20[0].id,fish.id)
  assert.equal(save.town19.tank20[0].feeds,1)
  assert.equal(localStorage.lionFamily8,'{"name":"Lion"}')
  console.log('Private home, charged cast, reel, catch, tank and immutable catch weight passed',fish.name,fish.grams)
}
