const assert=require('node:assert/strict')
module.exports=g=>{
  g.go(4,23,-46)
  for(const [x,z] of [[26,-45.5],[36.34,-43.24],[119.4,-17.4],[54,-46],[51,-1.63],[2.68,-56]]){
    assert(g.free(x,z),'Blocked view at '+[x,z])
    const [u,v]=g.route16(x,z,23,-46).at(-1)
    assert(Math.hypot(x-u,z-v)<.4,'Unreachable view at '+[x,z])
  }
  const original=g.show
  try{
    let buttons
    g.show=(_,body,options)=>buttons=options
    g.lakeAlbum15()
    assert.equal(buttons.length,7)
    for(const [name,fn] of buttons.slice(0,6)){
      fn()
      const {x,z}=g.cat.position
      assert(g.free(x,z),name)
      assert.equal(g.level,4)
    }
  }finally{g.show=original}
  console.log('Lake photo spots, restaurant and NPC approaches passed')
}
