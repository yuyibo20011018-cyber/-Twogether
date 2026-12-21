// Full bundled game, no WebGL or browser dependency. Reload with just the
// previous storage and a new hash, so a stale runtime can't hide lost saves.
const fs = require('node:fs')
const assert = require('node:assert/strict')
const smoke = fs.readFileSync(__dirname + '/smoke.cjs','utf8')
const split = smoke.indexOf('(async () => {')
const stop = smoke.indexOf('  for (const i of [0, 1, 2]) {',split)
assert(split > 0 && stop > split, 'Check smoke bootstrap')
const harness = smoke.slice(0,split) + '\nconst load = ' + smoke.slice(split,stop) + `
    runtime.r.render=()=>{}
    src[1]='' // Only load the static Three.js vendor library once.
    return {g:runtime, step:()=>runtime.tick(t+=100)}
  })
  return check(async hash=>{
    location.hash=hash
    refs={}
    queue=[]
    return load()
  })`
new Function('require','check',harness)(require,check).catch(e=>{
  console.error(e)
  process.exitCode=1
})

function models(g) {
  assert(g.species10.length>=33)
  assert.deepEqual(g.species10.slice(0,18).map(x=>x[0]),'白鲢 鲫鱼 餐条 翘嘴 鲤鱼 草鱼 鳜鱼 鲈鱼 青鱼 黄颡鱼 黑鱼 鳊鱼 河虾 小龙虾 河蟹 泥鳅 鳗鲡 银鱼'.split(' '))
  assert(g.species10.filter((_,i)=>g.speciesWater23(i)==='sea').length>=6)
  for(const [k,[name]] of g.species10.entries()){
    const fish=g.makeFish21(k)
    const {mouth21,swim21}=fish.userData
    assert(mouth21>0 && Number.isFinite(mouth21),name)
    swim21(.6,1.2)
    fish.updateMatrixWorld(true)
    let meshes=0
    fish.traverse(node=>{
      assert(node.matrixWorld.elements.every(Number.isFinite),name)
      if(!node.isMesh)return
      meshes++
      const {position,normal}=node.geometry.attributes
      assert(position.count>=3 && position.array.every(Number.isFinite),name)
      assert(normal.count===position.count && normal.array.every(Number.isFinite),name)
    })
    assert(meshes>1,name)
    fish.removeFromParent()
  }
}

// smoke.cjs doesn't have DOM listeners or parent links. Mount the real HUD once
// and dispatch pointer gestures to its water surface through those listeners.
function mountLake(g,p,hook) {
  const create=document.createElement
  window.removeEventListener=()=>{}
  document.removeEventListener=()=>{}
  hook.parentNode=create('div')
  document.createElement=tag=>{
    const el=create(tag)
    const listeners=new Map()
    el.addEventListener=(name,fn)=>listeners.set(name,fn)
    el.pointer=(name,x,y)=>listeners.get('pointer'+name)({
      currentTarget:el,button:0,isPrimary:true,pointerId:8,clientX:x,clientY:y,preventDefault(){}
    })
    return el
  }
  try { g.setupTackle21(p) } finally { document.createElement=create }
  return p.hud21.water
}

function land({g,step}) {
  const hook=g.$('#hookNow')
  const press=()=>hook.onpointerdown({button:0,isPrimary:true,pointerId:1,preventDefault(){}})
  function until(stage,limit=200){
    for(let i=0;i<limit&&g.E13.props?.stage!==stage;i++)step()
    assert.equal(g.E13.props?.stage,stage,g.E13.summary)
  }
  until('aim')
  assert.equal(g.level,4)
  const p=g.E13.props
  assert(p.manual && p.bank21,'opening must put the player at the lakeshore')
  assert(!g.$('#fishControls').hidden)
  // Reading the new player guide shouldn't consume a one-minute session.
  for(let i=0;i<620;i++)step()
  assert.equal(g.E13.props?.stage,'aim')
  assert.equal(g.pond20().records.length,0)
  const water=mountLake(g,p,hook)
  assert.equal(p.hud21.quest.textContent,g.quest21().short+'  ·  +12 金币')
  assert.equal(p.hud21.bank.textContent,p.bank21.name)
  assert(!/\d+:\d+/.test(p.hud21.clock.textContent),'unlimited casts have no countdown')
  water.pointer('down',170,20)
  water.pointer('move',350,40)
  assert(p.look22.turn>0)
  step()
  water.pointer('up',350,40)
  assert.equal(p.look22,null)
  assert.equal(p.stage,'aim')
  assert.equal(p.chargeAt,null)
  water.pointer('down',170)
  step()
  water.pointer('cancel',170)
  assert.equal(p.chargeAt,null)
  assert.equal(p.stage,'aim')
  const align=()=>{
    const x=170+40*(p.targetLane-p.lane)
    water.pointer('down',170)
    water.pointer('move',x)
    assert.equal(p.lane,p.targetLane)
    for(let i=0;i<Math.round(13.8*p.targetPower);i++)step()
    water.pointer('up',x)
    assert(p.error<.26)
    until('bite')
  }
  // An early strike loses the bite. Retry without a teleport or a new task.
  align()
  hook.onclick()
  until('miss')
  assert.equal(g.pond20().records.length,0)
  hook.onclick()
  until('aim')
  align()
  for(let i=0;i<15&&g.clock-p.t<(p.next-p.t)*.45;i++)step()
  water.pointer('down',140)
  water.pointer('up',140)
  until('fight')
  assert(p.perfect21 && p.fight.energy<1,'a well timed strike should tire the fish')
  let braced=false,leapt=false
  for(let i=0;i<350&&p.stage==='fight';i++){
    const f=p.fight
    if(f.run){
      const dir=-f.dir
      if(p.lean!==dir)p.meter.sides[dir>0?1:0].onclick()
      assert.equal(p.lean,dir)
      braced=true
      if(p.hook.position.y>0 && p.spray.visible)leapt=true
    }
    const hold=f.tension<.51&&!f.run
    if(hold&&!f.held)press()
    if(!hold&&f.held)hook.onpointerup()
    step()
    if(p.fish){
      const mouth=p.fish.localToWorld(g.v(p.fish.userData.mouth21,0,0))
      assert(mouth.distanceTo(p.hook.position)<.001,'fish must stay on the hook')
    }
  }
  assert(braced && leapt,'fight must include counter-steering and a visible splash')
  assert(p.counters21>0,'a timed counter must tire the fish')
  until('land')
  assert.equal(typeof p.fish.userData.swim21,'function')
  const {bag,records}=g.pond20()
  assert.equal(records.length,1)
  const fish=records[0]
  assert.equal(bag[0].id,fish.id)
  assert.deepEqual(p.catches21.map(f=>f.id),[fish.id])
  assert(fish.manual && fish.grams===g.weigh20(p.kind,p.cm))
  assert.equal(fish.name,g.fishNames13[p.kind])
  assert.equal(fish.spot,g.species10[fish.kind][3])
  assert.equal(fish.water23,g.waterType23(p.bank21))
  assert.equal(g.data.fishBook10[fish.name].last,fish.cm)
  // Render the actual catch with the bundled Three build at two aspect ratios.
  const create=document.createElement, actions=Array.from({length:4},()=>create('button'))
  document.createElement=tag=>{
    const el=create(tag)
    el.querySelectorAll=()=>actions
    return el
  }
  try { g.trophy21(p,fish) } finally { document.createElement=create }
  assert(g.trophyOpen21)
  const room=new g.T.Scene(),parent=p.fish.parent,pos=p.fish.position.clone()
  const drag=g.$('.turn21')
  drag.onpointerdown({isPrimary:true,pointerId:2,clientX:220})
  drag.onpointermove({isPrimary:true,pointerId:2,clientX:400})
  for(const aspect of [1.8,.46]){
    assert(g.renderTrophy21(p,room,g.cam,aspect))
    assert(g.cam.projectionMatrix.elements.every(Number.isFinite))
    assert.equal(p.fish.parent,parent)
    assert(pos.equals(p.fish.position))
  }
  actions[1].onclick()
  assert(!g.trophyOpen21)
  until('aim')
  assert.equal(g.pond20().records.length,1)
  g.stop13()
  assert(!p.hud21 && g.$('#fishControls').hidden)
  return fish
}

// Exercise the real inventory pathway without replaying the same fight.
function collect(g,kind,manual=true) {
  const [name,cm,,spot]=g.species10[kind]
  g.keep19(name,cm)
  const fish=g.recordCatch20({name,cm,spot,kind,manual})
  assert(fish)
  g.stock21(fish.id)
  assert(g.yardFish21().some(f=>f.id===fish.id))
}

async function check(boot) {
  const home={id:'d'.repeat(32),name:'友人',title:'荷塘',pet:true,cat:'团子',coat:1,
    note:'来喝茶',layout:0,theme:0,plant:1,spot:0,night:false,inbox:[],friends:[]}
  const key='twogether.world.v1.'+home.id+'.lionFamily8'
  const legacy={name:'团子',town19:{cash:83,owned:[0],wear:0,fish:[{name:'鲫鱼',len:20,price:19}],
    plots:[null,null,null],veg:[0,0,0],log:[],first:{},check:{},bath:{},food:[0,0],fed:0}}
  global.localStorage={
    getItem(k){return Object.hasOwn(this,k)?this[k]:null},
    setItem(k,v){this[k]=String(v)},
    removeItem(k){delete this[k]},
    [key]:JSON.stringify(legacy),
    'twogether.homes.v1':JSON.stringify({homes:[home],active:home.id})
  }
  const first=await boot('#soft-fish')
  const g=first.g
  assert.equal(g.profile19,null)
  assert.equal(g.quest21().step,0)
  models(g)
  const fish=land(first)
  const before=g.purse.cash
  g.questStock21(fish)
  assert.equal(g.quest21().step,0,'landing alone must not finish stocking')
  assert.equal(g.purse.cash,before)
  g.stock21(fish.id)
  assert.equal(g.quest21().step,1)
  assert.equal(g.yardFish21()[0].id,fish.id)
  assert.equal(g.pond20().bag.length,0)
  const cash=g.purse.cash
  assert.equal(cash,before+12)
  g.stock21(fish.id)
  g.questStock21(fish)
  assert.equal(g.yardFish21().length,1)
  assert.equal(g.purse.cash,cash,'a repeated confirmation must not pay twice')
  g.feedPond21(fish.id)
  assert(g.grown20(g.yardFish21()[0])>fish.grams)
  assert.equal(localStorage[key],JSON.stringify(legacy))
  const lion=localStorage.lionFamily8
  const {g:privateGame}=await boot('#soft-world-'+home.id)
  assert.equal(privateGame.shop7,'cottage19')
  assert.equal(privateGame.data.name,home.cat)
  assert.equal(privateGame.pond20().records.length,0)
  const old=privateGame.pond20().bag[0]
  assert.equal(old.name,'鲫鱼')
  assert.equal(old.manual,false)
  assert.equal(privateGame.yardFish21().length,0)
  privateGame.stock21(old.id)
  assert.equal(privateGame.yardFish21()[0].name,old.name)
  assert.equal(privateGame.quest21().step,0,'legacy fish are welcome but unranked')
  collect(privateGame,3,false)
  assert.equal(privateGame.quest21().step,0,'automatic catches must not count')
  assert.equal(localStorage.lionFamily8,lion)
  const privateSave=localStorage[key]
  const {g:again}=await boot('#soft')
  assert.equal(again.quest21().step,1)
  assert.equal(again.yardFish21().length,1)
  assert.equal(again.yardFish21()[0].feeds,1)
  assert.equal(again.pond20().records[0].id,fish.id)
  const challenge=again.match20.decode('#fish20-'+again.match20.share(fish.id,'小波'))
  assert.equal(challenge.grams,fish.grams)
  collect(again,fish.kind)
  assert.equal(again.purse.cash,cash)
  for(let i=1;i<=5;i++) {
    collect(again,(fish.kind+i)%g.species10.length)
    assert.equal(again.quest21().step,i<2?1:i<5?2:3,'stock different species')
    assert.equal(again.purse.cash,cash+(i<2?0:i<5?25:75))
  }
  assert.equal(localStorage[key],privateSave)
  console.log('Beta 21 direct fishing, all models, guided pond, records, private save and reload passed',fish.name)
}
