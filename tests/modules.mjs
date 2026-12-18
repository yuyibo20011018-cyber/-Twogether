import { strict as assert } from 'node:assert'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
const read = path => readFileSync(path,'utf8')
const paths = JSON.parse(read('src/modules.json'))
const register = []
for (const path of paths) {
  const api = Object.values(await import('../src/' + path + '.js'))
  assert.equal(api.length, 1, path)
  register.push(api[0])
}
function makeGame(){
  const instance = {}
  const keys = new Set()
  for (const fn of register) {
    const snapshot = {...instance}
    fn(instance)
    for(const key in instance) if(instance[key] !== snapshot[key]){
      assert(!keys.has(key), 'duplicate API '+key)
      keys.add(key)
    }
  }
  return instance
}
const game = makeGame()
const raw = game.unpackFamily(read('assets/family.lz4.b64'))
assert.equal(createHash('sha256').update(Buffer.from(raw)).digest('hex'),'15055c9328b980ad14b97ae9b341c92d5dec4fce77cb5f787a5d8bd3b9a462e6')
assert(game.allowed13(-22,14.6))
assert(!game.allowed13(100,100))
assert.notEqual(game.tick,makeGame().tick)
global.window = globalThis
for(const [force,driver,expect] of [[false,2,'msaa'],[false,1,'plain'],[false,0,'cpu'],[true,2,'cpu']]){
  window.lionSoft=force
  global.document={createElement:()=>({
    getContext:(type,config)=>driver===0 || (driver===1&&config.antialias)?null:{getContextAttributes:()=>config},
    addEventListener(){}
  })}
  game.software=()=>({type:'cpu'})
  game.T={WebGLRenderer:class {constructor(opts){this.type=opts.antialias?'msaa':'plain'}}}
  assert.equal(game.createRenderer().type,expect)
}
let ratio, renders=0
Object.assign(game, {
  $:()=>({}), tier:2, rates:['流畅','均衡','原画质'], canvas:{},
  r:{isWebGLRenderer:true,setPixelRatio:v=>ratio=v,setSize(){},render(){renders++}},
  sun:{shadow:{map:{}}},world:{},slowHD:false
})
for(const [width,height,dpr,limit] of [[390,844,3,1.24],[844,390,3,1.65],[1920,1080,1,1.6]]){
  Object.assign(global,{innerWidth:width,innerHeight:height,devicePixelRatio:dpr})
  game.resize()
  assert.equal(ratio,limit)
}
for(const [t,expected] of [[0,true],[16,false],[33,true],[50,false]]){
  game.sun.shadow.needsUpdate=false
  game.renderHomeHD(t)
  assert.equal(game.sun.shadow.needsUpdate,expected)
}
assert.equal(renders,4)
console.log('Modules, model, routes, renderer fallbacks, viewport ratios and shadow scheduling passed')
game.resetTiming()
let at=0
game.trackFrame(at)
function windowOf(n){
  for(let i=1;i<=n;i++) game.trackFrame(at+i*1000/n)
  at+=1000
  return game.frameStats.pressure
}
assert.deepEqual([40,40,30,30,60,60,60,60,60,60,60,60].map(windowOf),[0,1,1,2,2,2,2,1,1,1,1,0])
assert.equal(game.tier,2)
assert(Math.abs(game.frameStats.p95-1000/60)<.001)
game.resetTiming()
at+=60000
game.trackFrame(at)
assert.equal(windowOf(60),0)
assert(game.frameStats.p95<17)
for(const [code,sky] of [[0,'晴'],[2,'多云'],[45,'雾'],[61,'雨'],[73,'雪'],[85,'雪'],[96,'雷雨']])assert.equal(game.skyCode(code),sky)
console.log('Weather code mappings passed')
await import('./lake-story.mjs')
