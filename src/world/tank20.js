export function registerTank20(game) {
  const colors=[0xeffadc,0xfabc65,0xe7ffff,0xb0ddff,0xff8845,0xe7d671,0xffdb8d,0xafe2aa,0x8dd5ff,
    0xffb238,0x9ab3b3,0xffddab,0xffc4ae,0xf16937,0xee7755,0xbb9063,0xceab74,0xeefcef]
  for(const row of game.fishTraits23||[])colors.push(row[5][4])
  game.buildTank20=()=>{
    const cottage=game.level===7 && game.shop7==='cottage19'
    if(game.tourCode19 || (!cottage && game.level!==1))return
    const m=game.profile19?.layout===1?-1:1
    // Reuse the cottage sideboard or hang the tank above the 29th house's
    // north sofa. Both stopping points are on the clear side of the furniture.
    const [x,y,z,tx,tz]=cottage?[4.51*m,1.33,-3.39,3.64*m,-1.97]:[-2.06,1.78,-4.28,-1.84,-1.71]
    const ball=game.geo.tankBall20??=new game.T.SphereGeometry(.5,7,4)
    const pebble=(...a)=>game.mesh(ball,...a)
    const b=game.box
    const slots=[]
    const root=game.item('观赏鱼缸',x,y+.74,z,()=>game.aquarium20(),()=>{
      const holder=game.holder
      const wood=0x884628,glass=0xcafcf1
      b(wood,0,.045,0,1.72,.09,.44)
      b(0xf5ce8a,0,.106,0,1.64,.045,.39)
      b(0x388899,0,.389,-.162,1.61,.536,.061)
      b(0x61c3ca,0,.53,-.154,1.61,.252,.067)
      b(0x85ebe1,0,.645,-.141,1.61,.045,.069)
      for(const sign of [-1,1]){
        for(const d of [-1,1])b(glass,sign*.809,.394,d*.166,.029,.59,.029)
        b(glass,sign*.809,.674,0,.034,.035,.36)
        for(let i=0;i<4;i++){
          const h=.17+.17*(i%2)
          pebble(i%2?0x458a54:0x88c64c,sign*(.55+i*.055),.12+h*.42,-.071,.084,h,.065,.44*Math.cos(i*4))
          pebble(i%2?0xbb764a:0xffdf8c,sign*(.47+.078*i),.14,.079,.12,.074,.098)
        }
      }
      b(glass,0,.676,.164,1.64,.023,.029)
      b(wood,0,.673,-.17,1.68,.045,.073)
      if(!cottage)for(const k of [-1,1]){
        b(wood,k*.74,.32,-.224,.073,.64,.072)
        b(wood,k*.74,.032,-.205,.073,.061,.18)
      }
      game.batch(holder)
      holder.traverse(o=>{if(o.isMesh)o.castShadow=false})
    },tx,tz,4.65)
    root.position.set(x,y,z)
    if(!cottage)root.scale.z=.78
    function makeFish() {
      const before=game.holder, o=game.holder=game.group(root)
      const body=pebble(0xffc258,0,0,0,.222,.118,.082)
      const tail=pebble(0xff9643,-.121,0,0,.085,.107,.033,.19)
      b(0x372d30,.062,.012,.034,.022,.022,.014)
      o.children.forEach(part=>part.castShadow=false)
      game.holder=before
      return {o,body,tail}
    }
    let seen=null
    const tick=()=>{
      // Moves, feeding and renaming replace the array. Other frames only
      // update transforms, even with a very large inventory or fishing log.
      if(seen!==game.purse?.tank20){
        seen=game.purse?.tank20
        const tank=seen?.length?game.pond20().tank:[]
        slots.forEach(slot=>slot.o.visible=false)
        tank.slice(0,6).forEach((f,i)=>{
          const slot=slots[i]??=makeFish()
          slot.o.visible=true
          slot.size=.74+Math.min(.40,f.cm/180)+.02*f.feeds
          slot.bottom=f.kind>=12 && f.kind<=15
          slot.body.material=game.cache[colors[f.kind]]??=new game.T.MeshStandardMaterial({color:colors[f.kind]})
        })
      }
      const t=game.clock
      slots.forEach(({o,tail,size,bottom},i)=>{
        if(!o.visible)return
        const a=t*(.78+i*.047)+i*2.4
        o.position.set(.54*Math.sin(a),bottom?.21:.24+((i+2)%6)*.054+.024*Math.cos(a*2),-.025+.055*(i%3))
        o.scale.set(Math.cos(a)<0?-size:size,size,size)
        tail.rotation.y=.43*Math.sin(a*7)
      })
    }
    tick()
    game.motions.push(tick)
  }
}
