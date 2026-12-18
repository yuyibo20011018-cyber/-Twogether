const assert=require('node:assert/strict')
module.exports=function(g,step,photo){
  const missing=[...new Set([...require('fs').readFileSync('dist/index.html','utf8').matchAll(/\bgame\.(\w+)\(/g)].map(m=>m[1]).filter(k=>typeof g[k]!=='function'))]
  assert.deepEqual(missing,[])
  for(let i=1;i<g.suits19.length;i++){g.purse.wear=i;g.dress19();assert(g.outfit19)}
  g.purse.wear=0;g.dress19()
  const viewport=g.canvas.width;g.thumb7('can');g.resize();assert.equal(g.canvas.width,viewport)
  for(const id of Object.keys(g.shops7)){
    g.enter7(id)
    assert.equal(g.level,7)
    step()
    if(id==='fruit')photo('fruit')
    let path=g.route(-2.4,-1.15)
    let [x,z]=path.at(-1)||[0,0]
    console.log(id,x,z)
    assert(Math.hypot(x+2.4,z+1.15)<.8)
    assert(!g.free(0,-6))
    g.leave7()
    assert.equal(g.level,4)
    assert.equal(g.shop7,null)
  }
  g.E13.queue=[{id:'pier19',seconds:36}]
  g.E13.running=true
  g.play19('pier19',3,-74)
  let p=g.E13.props
  for(let n=0;n<=100;n++){
    p.play(n*.36)
    g.updateCamera(g.cat.position,.33)
    assert(Number.isFinite(g.cat.position.y))
    if(n===50){
      assert(g.cat.position.y>23)
      g.E13.elapsed=18
      step();photo('ride')
      p.wide=true
      for(let j=0;j<6;j++)g.updateCamera(g.cat.position,.33); step();photo('wide')
    }
  }
  p.play(18)
  g.stop13()
  assert(!g.world19.wheel.locked)
  assert.equal(g.cat.position.z,-74)
  assert.equal(g.cat.position.x,3)
  g.E13.queue=[]
  console.log('Store rooms and wheel passed')
}
