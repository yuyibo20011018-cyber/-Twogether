const assert=require('node:assert/strict')
module.exports=(g,step)=>{
  const previous={show:g.show,data:g.data,purse:g.purse,save:g.save,profile19:g.profile19}
  const add=window.addEventListener
  const keys={}
  const key=(type,code)=>keys[type]({type,code,stopImmediatePropagation(){},preventDefault(){}})
  let result
  const wait=seconds=>{for(let i=0;i<seconds*10;i++)g.tickMischief20(.1)}
  try{
    g.data=JSON.parse(JSON.stringify(g.data))
    delete g.data.mischief20
    g.purse=g.data.town19
    g.save=()=>{}
    g.show=(...a)=>{result=a}
    window.addEventListener=(type,fn)=>{keys[type]=fn}
    g.go(1);step()
    const before=g.world.children.length,pos=g.cat.position.clone(),cash=g.purse.cash
    g.profile19={};assert.equal(g.mischief20(),false);g.profile19=null
    assert.equal(g.mischief20(),true)
    assert.equal(g.mischief20(),false)
    const toys=g.world.children.at(-1).children.filter(o=>o.isGroup)
    assert.equal(toys.length,18)
    assert(toys.every(o=>g.free(o.position.x,o.position.z)))
    for(const toy of toys){
      const rim=toy.children.find(o=>o.geometry===g.geo.mischiefRing20)
      assert(rim&&rim.position.x===0&&rim.position.z===0,'ring stays centered on the toy')
    }
    step()
    key('keydown','Space');wait(.5)
    assert(toys[3].rotation.x>1,'one swipe has a chain reaction')
    key('keydown','KeyD');wait(.5);key('keyup','KeyD')
    assert(g.cat.position.x>-1.3&&g.free(g.cat.position.x,g.cat.position.z))
    g.stopMischief20()
    assert.equal(g.world.children.length,before)
    assert(!g.data.mischief20)
    assert(g.cat.position.distanceTo(pos)<.001)
    g.mischief20();wait(46)
    assert.equal(g.data.mischief20.best,0)
    assert.equal(g.purse.cash,cash)
    // Approach each row from its end, pausing to look innocent if requested.
    const run=calm=>{
      assert(g.mischief20())
      for(const [x,z] of [[-1.55,.78],[-4.44,-1.87],[-1.35,2.04],[-.71,1.77]]){
        if(!g.mischiefActive20)break
        g.cat.position.set(x,.09,z)
        g.swat20();wait(.7)
        if(calm&&g.mischiefActive20){key('keydown','KeyQ');wait(2);key('keyup','KeyQ')}
      }
      wait(46)
      assert(!g.mischiefActive20)
    }
    run(false)
    assert.match(result[0],/发现/)
    assert.equal(g.purse.cash,cash)
    run(true)
    assert.match(result[0],/霸王/)
    assert.equal(g.purse.cash,cash+12)
    run(true)
    assert.equal(g.purse.cash,cash+12)
    assert.equal(g.world.children.length,before)
    console.log('Mischief passed: physical chain, keyboard, idle, suspicion, Q, daily reward and cleanup')
  }finally{
    g.stopMischief20()
    Object.assign(g,previous)
    window.addEventListener=add
  }
}
