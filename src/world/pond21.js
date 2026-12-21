export function registerWorldPond21(game) {
  const colors=[0xbde5e2,0xefbe6b,0xd3f6ff,0xaadaea,0xff8141,0xbdd46d,0xf1ae55,0x8ace9d,0x6095ac,
    0xffbb31,0x608868,0xeee4ad,0xffc7ac,0xec6230,0xc37a43,0xbf9558,0x9c845c,0xf0fbff]
  for(const row of game.fishTraits23||[])colors.push(row[5][4])
  game.buildPond21=()=>{
    if(game.level!==0||game.tourCode19)return
    // A marker on the original pond rim, in reach from its existing path.
    // Keep both the four garden koi and their original feeding activity.
    const gifts=[]
    function gift(draw) {
      const parent=game.holder
      game.holder=game.group(parent)
      draw()
      game.batch(game.holder)
      gifts.push(game.holder)
      game.holder=parent
    }
    const root=game.item('庭院鱼塘',14.6,1.45,-3.6,()=>game.pondView21(),()=>{
      // The little lily at the edge is interactive before the first catch.
      game.lotus22(12.39,-3.65,.625,3300,.2345)
      game.bloom22(12.64,-3.58,.68,3301,.2345)
      gift(()=>{
        game.cyl(game.wood,12.12,.53,-4.24,.095,.93)
        game.box(0xffdfa3,12.12,1.03,-4.24,.88,.49,.115,.04)
        game.egg(0x17766b,12.16,1.03,-4.175,.41,.23,.053)
        game.egg(0x17766b,11.93,1.03,-4.175,.13,.23,.053)
        game.egg(0xffdb7f,12.26,1.064,-4.142,.058,.058,.028)
      })
      gift(()=>{
        game.cyl(0xb45736,16.61,.32,-3.95,.53,.31)
        game.cyl(0xe89f5c,16.61,.46,-3.95,.61,.13)
        game.cyl(0x447e67,16.61,.535,-3.95,.54,.035)
        const surface=.535+.035/2
        game.lotus22(16.46,-3.94,.23,3310,surface)
        game.lotus22(16.66,-3.81,.21,3311,surface)
        game.lotus22(16.71,-4.05,.25,3312,surface)
        game.bloom22(16.54,-4.02,.39,3320,surface)
        game.bloom22(16.74,-3.91,.29,3321,surface)
      })
      gift(()=>{
        game.cyl(game.wood,13.21,.53,-4.24,.095,.93)
        game.box(0x885932,13.21,1.03,-4.24,1.04,.61,.09)
        game.box(0xfff5cd,13.21,1.03,-4.18,.96,.53,.04)
        for(let i=0;i<6;i++){
          const x=12.94+(i%3)*.28,y=.92+Math.floor(i/3)*.22
          game.egg(colors[i],x,y,-4.15,.176,.107,.03)
          game.egg(colors[i],x-.1,y,-4.15,.055,.105,.03)
        }
      })
    },10.71,-3.32,6.15)
    const ball=game.geo.pondBody21??=new game.T.SphereGeometry(.5,7,4)
    // One draw call for every live catch together. Positions change in-place.
    const school=new game.T.InstancedMesh(ball,game.neutral,24*3)
    const part=new game.T.Group(), shade=new game.T.Color()
    root.add(school)
    school.frustumCulled=false
    let seen=null,stock=[],ledger
    function place(i,x,z,a,w,h,d,y=.255) {
      part.position.set(x,y,z)
      part.rotation.y=-a
      part.scale.set(w,h,d)
      part.updateMatrix()
      school.setMatrixAt(i,part.matrix)
    }
    function tick(){
      if(ledger!==game.purse?.angler21) {
        ledger=game.purse?.angler21
        const stage=game.quest21?.()?.step||0
        gifts.forEach((o,i)=>o.visible=i<stage)
      }
      if(seen!==game.purse?.pond21) {
        seen=game.purse?.pond21
        stock=game.yardFish21()
        stock.forEach((f,i)=>{
          f.scale=(.2+f.cm*.0027+f.feeds*.005)*(stock.length>12?.75:1)
          f.slim=[15,16,17,18,26,27,31].includes(f.kind)
          school.setColorAt(3*i,shade.setHex(colors[f.kind]))
          school.setColorAt(3*i+1,shade.multiplyScalar(.74))
          school.setColorAt(3*i+2,shade.setHex(0x2c302f))
        })
        if(school.instanceColor)school.instanceColor.needsUpdate=true
      }
      school.count=stock.length*3
      school.visible=!!stock.length
      if(!stock.length)return
      const t=game.clock
      stock.forEach(({scale:s,slim},i)=>{
        const a=t*(.45+.035*(i%5))+2.4*i,b=a*1.24+i
        const rx=1.16+.29*(i%4),rz=.51+.24*(i%5)
        const x=14.42+rx*Math.cos(a),z=-2.08+rz*Math.sin(b)
        const heading=Math.atan2(1.24*rz*Math.cos(b),-rx*Math.sin(a))
        const dx=Math.cos(heading)*s,dz=Math.sin(heading)*s
        place(i*3,x,z,heading,s,.09,s*(slim?.21:.38))
        place(i*3+1,x-dx*.54,z-dz*.54,heading+.55*Math.sin(a*11),s*.26,.053,s*.43)
        place(i*3+2,x+dx*.29,z+dz*.29,heading,s*.08,.024,s*.25,.292)
      })
      school.instanceMatrix.needsUpdate=true
      school.boundingSphere=null
    }
    gifts.forEach(o=>o.visible=false)
    tick()
    game.motions.push(tick)
  }
}
