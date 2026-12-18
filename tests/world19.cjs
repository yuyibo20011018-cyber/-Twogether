// Run after build. Each child starts a fresh copy of the bundled runtime with
// two Beta 18 homes and a sentinel in both the other home and the Lion slot.
const fs = require('node:fs')
const assert = require('node:assert/strict')
const {spawnSync} = require('node:child_process')

if (!process.env.TWOGETHER_CASE19) {
  for (const mode of ['pet', 'solo', 'visitor']) {
    const result = spawnSync(process.execPath, [__filename, ...process.argv.slice(2)], {
      env: {...process.env, TWOGETHER_CASE19: mode}, stdio: 'inherit', timeout: 60000
    })
    if (result.error) throw result.error
    assert.equal(result.status, 0, mode + ' world regression')
  }
} else {
  // Share the same software-renderer harness used for the legacy game.
  const smoke = fs.readFileSync(__dirname + '/smoke.cjs', 'utf8')
  const split = smoke.indexOf('(async () => {')
  const stop = smoke.indexOf('  for (const i of [0, 1, 2]) {', split)
  assert(split > 0 && stop > split, 'Update test bootstrap for new smoke harness')
  const harness = smoke.slice(0,split) + '\nseedStorage();\n' + smoke.slice(split,stop)
    + '\nawait check(runtime,step);\n})().then(()=>process.exit(0),e=>{console.error(e);process.exit(1)})'
  new Function('require','seedStorage','check',harness)(require,seedStorage,check)
}

function seedStorage() {
  const pet = process.env.TWOGETHER_CASE19 === 'pet'
  const homes = [true,false].map((hasCat,i)=>({
    id: (i?'b':'a').repeat(32), name: i?'阿禾':'小波', title: i?'海边的家':'窗边的小家',
    pet:hasCat, cat:'团子', coat:i, note:'留一盏灯', layout:i, theme:i, plant:i, spot:i,
    night:hasCat, inbox:[], friends:[],
    ...(hasCat ? {decor:[485,320,681,373,'ba9169']} : {})
  }))
  const selected = homes[pet?0:1], other = homes[pet?1:0]
  const key = h=>'twogether.world.v1.'+h.id+'.lionFamily8'
  const story = JSON.stringify({name:'Lion',food:17})
  const neighbor = JSON.stringify({name:'邻居',food:21})
  global.fixture19 = {selected,other,key,story,neighbor}
  global.localStorage = {
    getItem(k){return Object.hasOwn(this,k)?this[k]:null},
    setItem(k,v){this[k]=String(v)},
    removeItem(k){delete this[k]},
    lionFamily8:story, [key(other)]:neighbor,
    // The URL, not the last active home, decides which world to open.
    'twogether.homes.v1': JSON.stringify({homes,active:other.id})
  }
  if(process.env.TWOGETHER_CASE19==='visitor'){
    const api=Function(fs.readFileSync(__dirname+'/../src/home/letters.js','utf8')+';return letters18()')()
    location.hash='#tour19-'+api.invite(selected)
    global.fixture19.original=JSON.stringify(localStorage)
    return
  }
  location.hash = (pet?'#world-':'#soft-world-')+selected.id
}

async function check(g,step) {
  const {selected,other,key,story,neighbor} = global.fixture19
  const inRoom = () => {
    assert.equal(g.profile19.id,selected.id)
    assert.equal(g.profile19.pet,selected.pet)
    assert.equal(g.data.name,selected.pet?selected.cat:selected.name)
    assert.equal(g.level,7)
    assert.equal(g.shop7,'cottage19')
    assert(g.free(g.cat.position.x,g.cat.position.z),'blocked spawn')
  }
  inRoom()
  g.choose(0)
  step()
  const targets = [g.points19.tea,g.points19.window,g.points19.sofa,[0,4.84]]
  for (const [x,z] of targets) {
    assert(g.free(x,z),'blocked interaction point '+[x,z])
    const path = g.route(x,z)
    for (const [u,v] of path) assert(g.free(u,v),'path crosses furniture '+[u,v])
    const [u,v] = path.at(-1) || [g.cat.position.x,g.cat.position.z]
    assert(Math.hypot(x-u,z-v)<.45,'unreachable '+[x,z]+' stopped at '+[u,v])
  }
  g.leave7()
  assert.equal(g.level,4)
  step()
  g.enter19()
  inRoom()
  step()
  const before = JSON.parse(localStorage.getItem('twogether.homes.v1'))
  const patch = {night:!g.profile19.night,theme:2}
  assert.equal(g.updateProfile19(patch),true)
  if(process.env.TWOGETHER_CASE19==='visitor'){
    assert(g.tourCode19)
    g.save()
    assert.equal(JSON.stringify(localStorage),global.fixture19.original)
    console.log('Guest snapshot, 4 routes, travel and isolated storage passed')
    return
  }
  const after = JSON.parse(localStorage.getItem('twogether.homes.v1'))
  Object.assign(before.homes.find(x=>x.id===selected.id),patch)
  assert.deepEqual(after,before,'3D settings must patch only this room')
  g.data.food = selected.pet ? 69 : 72
  g.save()
  assert.equal(JSON.parse(localStorage.getItem(key(selected))).food,g.data.food)
  assert.equal(localStorage.lionFamily8,story)
  assert.equal(localStorage.getItem(key(other)),neighbor)
  console.log('Personal world passed', process.env.TWOGETHER_CASE19, '4 routes, city round trip, isolated save')
}
