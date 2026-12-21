// Exercise the assembled game, with the same software runtime as angling20.
const fs = require('node:fs')
const assert = require('node:assert/strict')
const smoke = fs.readFileSync(__dirname + '/smoke.cjs', 'utf8')
const stop = smoke.indexOf('  for (const i of [0, 1, 2]) {')
assert(stop > 0)
new Function('require','check',smoke.slice(0, stop) +
  '\ncheck(runtime,()=>runtime.tick(t+=100));\n})().catch(e=>{console.error(e);process.exitCode=1})')(require,check)

function check(g, step) {
  g.stop13()
  g.r.render = () => {}
  g.go(1)
  assert.equal(g.bank21(4,-60), null)
  assert.equal(g.castHere21(), false)
  g.go(4,3,-9)
  assert.equal(g.banks21[0].name,'柳堤浅湾')
  assert.equal(g.banks21[0].spot,0)
  assert(g.banks21.length >= 6)
  const saved = {id:'dad', seconds:30}
  g.E13.queue = [saved]
  // No fishing in a shop or street, on the middle of the arch, on a bench,
  // in open water or through the occupied boat dock.
  for (const [x,z] of [[-13,0], [31,-43], [13,-46], [4.03,-9], [12,-38], [6,-19], [NaN,-9]]) {
    assert.equal(g.bank21(x,z), null, 'invalid shore '+[x,z])
    assert.equal(g.castHere21({x,z,spot:2}), false)
  }
  // Scan the actual quarter-metre pathfinding grid rather than relying only on
  // the named waypoints. A bank must never send a player or their bait inland.
  let found = 0
  for (let x=3; x<=145; x+=.25) for (let z=-86; z<=19.25; z+=.25) {
    const b = g.bank21(x,z)
    if (!b) continue
    assert(g.free(x,z))
    for (const dist of [2.18,3.2,4.26]) for (const lane of [-.93,0,.93]) {
      const u=x+dist*b.dx-lane*b.dz, v=z+dist*b.dz+lane*b.dx
      if (u<=5 || g.allowed13(u,v)) assert.fail('landed on dry ground from '+[x,z]+' at '+[u,v])
    }
    found++
  }
  assert(found > 10000)
  const close = (v,w) => assert(Math.abs(v-w) < .00001, v+' differs from '+w)
  const directions = new Set()
  for (const b of g.banks21) {
    const {x,z,name,spot} = b
    assert.deepEqual(g.route16(x,z,3,-9).at(-1), [x,z], name)
    g.cat.position.set(x,.09,z)
    const bank = g.bank21()
    assert.equal(bank?.name,name)
    assert.equal(bank.spot,spot)
    const {dx,dz,rise} = bank
    directions.add(dx+','+dz)
    const original = [g.rot,g.tilt,g.zoom,g.cat.rotation.y]
    assert(g.castHere21(b))
    const p = g.E13.props
    assert(p.manual && p.type==='fish' && p.stage==='aim' && p.hook)
    assert.equal(p.bank21.name,name)
    assert.equal(p.spot,spot)
    assert(!g.castHere21(b), 'double tap must not restart the activity')
    g.$('#fishView').onclick()
    step()
    assert(p.near)
    close(p.rod.position.y,.62+rise)
    // Check the live model matrix, then verify that the simulation is restored.
    const restore = g.bankView21(p)
    const landing = p.landing.getWorldPosition(g.v(0,0,0))
    close(landing.x,x+2.18*dx)
    close(landing.z,z+2.18*dz)
    close(g.cat.position.y,.32+rise)
    for (const [w,h] of [[1280,720],[390,844]]) {
      Object.assign(global,{innerWidth:w,innerHeight:h})
      g.updateCamera(g.cat.position,.1)
      g.cam.updateMatrixWorld()
      for (const lane of [-.93,.93]) {
        const far = g.v(x+4.26*dx-lane*dz,-.2,z+4.26*dz+lane*dx).project(g.cam)
        assert(Math.abs(far.x)<1 && Math.abs(far.y)<1, 'cast out of view '+name)
      }
    }
    Object.assign(global,{innerWidth:1280,innerHeight:720})
    restore?.()
    assert.equal(p.rod.parent,g.world)
    close(g.cat.position.y,.32)
    g.$('#fishView').onclick()
    step()
    close(p.rod.position.y,.62)
    g.stop13()
    assert.deepEqual([g.cat.position.x,g.cat.position.z],[x,z])
    assert.deepEqual([g.rot,g.tilt,g.zoom,g.cat.rotation.y],original)
    assert.deepEqual(g.E13.queue,[saved])
  }
  assert.equal(directions.size,4)
  // The north corner by the bridge leaves space for an oblique cast.
  const corner = g.bank21(4,-49.5)
  assert(corner?.dx > 0 && corner.dz < 0)
  for (const lane of [-.93,0,.93]) {
    assert(!g.allowed13(corner.x + 2.18*corner.dx - lane*corner.dz,
      corner.z + 2.18*corner.dz + lane*corner.dx))
  }
  // A hand-picked location not in the waypoint list must also work.
  g.cat.position.set(4,.09,-37.6)
  assert(g.bank21())
  g.move(4,-30)
  assert(g.castHere21())
  assert.equal(g.moving.length,0)
  step()
  g.stop13()
  assert.equal(g.cat.position.z,-37.6)
  // Selecting a different quay uses the normal outdoor route, no teleport.
  const destination = g.banks21.find(b=>b.name==='石拱桥')
  assert(g.castHere21(destination))
  assert.equal(g.E13.stage,'travel')
  for (let i=0;i<150 && !g.E13.props;i++) step()
  assert.equal(g.E13.props?.bank21?.name,destination.name)
  g.stop13()
  assert.deepEqual([g.cat.position.x,g.cat.position.z],[destination.x,destination.z])
  assert.deepEqual(g.E13.queue,[saved])
  console.log('Bank routes, free casting, live rig and camera restoration passed',g.banks21.length,found)
}
