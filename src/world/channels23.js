export function registerChannels23(game){
  const {cos,sin}=Math
  let active
  // Alluvial bars in the non-walkable channel beyond the bridge. The entire
  // bridge casting fan ends north of -31.7. Keep the marina fairway clear.
  game.buildChannels23=()=>{
    const {T}=game
    let n=22351
    const rnd=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296
    if(!game.geo.schist23){
      const geo=new T.SphereGeometry(.5,10,6),p=geo.attributes.position
      for(let i=0;i<p.count;i++){
        const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
        const k=1+.12*cos(17*x+9*y)+.08*sin(20*z-6*x)
        p.setXYZ(i,x*k-.09*y,Math.min(.42,y)+.045*cos(11*z+2*x)-.05*x,z*k)
      }
      geo.computeVertexNormals()
      game.geo.schist23=geo
    }
    const rock=(x,y,z,w,h,d,i)=>game.mesh(game.geo.schist23,[0x4e5852,0x93897a,0x6d7770,0x7d8168,0xada693][i%5],x,y,z,w,h,d,.22*sin(x*z),i*1.09)
    for(const [x,z,width,angle,count] of [[18.8,-30.2,2.92,.36,6],[9.64,-26.9,1.29,-.5,4],[17.8,-11.83,1.86,.71,5],[86.3,-31.2,1.46,1.25,5]]){
      for(let j=-count;j<=count;j++){
        const d=j/count,u=x+cos(angle)*d*width,v=z+sin(angle)*d*width
        const h=(1-d*d)*(.36+.41*rnd())+.25
        rock(u,-.197,v,1.28,h,.99,j+count)
        for(let k=0;k<3;k++){
          const a=k*3+j*2.4
          rock(u+.58*cos(a),-.211,v+.49*sin(a),.28+rnd()*.4,h*.37,.41,k)
        }
        if(j%2===0)game.reed22(u+.17,v+.35,.61+h*.64,j)
        if(j===0||j===-1){
          game.cyl(0x543c2f,u,.28,v,.155,1.31)
          game.cyl(0x936c45,u,.94,v,.14,.02)
          for(let k=0;k<3;k++)game.hoop(0xa69a7b,u,.65+.041*k,v,.082,.021)
        }
      }
    }
    // Small, folded foam crests trace the current. Chum falls in a short
    // arc from the player's actual bank, then leaves widening ripple rings.
    const group=new T.Group()
    game.world.add(group)
    const add=(g,c,n)=>{
      const m=new T.InstancedMesh(g,game.cache[c]??=new T.MeshStandardMaterial({color:c}),n)
      m.frustumCulled=false;group.add(m);return m
    }
    const foam=add(game.geo.schist23,0xd2efdf,54)
    const seed=add(game.geo.schist23,0xc48332,26)
    const hoop=add(game.geo.chum23??=new T.TorusGeometry(1,.012,4,30),0xb1e3d9,3)
    active={group,foam,seed,hoop,m:new T.Matrix4()}
    game.channelFrame23(0)
  }
  game.channelFrame23=time=>{
    if(!active||active.group.parent!==game.world)return
    const {foam,seed,hoop,m}=active
    const p=game.E13.props,b=p?.bank21,pt=game.cat.position
    const t=(time||0)*.001
    const loc=game.waterType23(b)
    const river=pt.x<22&&Math.abs(pt.z+46)<9
    const eddy=loc==='bay'
    foam.visible=eddy||river
    if(foam.visible) {
      const x=eddy?b.x+b.dx*6.4:13,z=eddy?b.z+b.dz*6.4:-32
      for(let i=0;i<foam.count;i++){
        const a=2.4*i+.69*t, r=.78+i%11*.205, u=(t*.31+i*.127)%1
        const size=(.025+.091*sin(u*3.14))*(i%4+1)*.32
        if(eddy)m.makeRotationY(-a).scale(game.v(.024,.012,size)).setPosition(x+r*cos(a),-.202,z+r*sin(a))
        else m.makeScale(.031,.015,size*1.94).setPosition(x+3*sin(i*2.76)+.29*cos(a),-.207,z-6+u*12)
        foam.setMatrixAt(i,m)
      }
      foam.instanceMatrix.needsUpdate=true
    }
    const d=game.clock-p?.chumTime23
    seed.visible=hoop.visible=!!b&&d>=0&&d<2.38
    if(!seed.visible)return
    const distance=3+p.reach22
    for(let i=0;i<seed.count;i++){
      const u=(d-i*.012)/.75,along=u*(distance+.51*sin(i)),side=.52*cos(i*2.4)*u,k=u>=0&&u<1?.041:0
      m.makeScale(k,k,k).setPosition(b.x+along*b.dx-side*b.dz,(1-u)*(1.09+b.rise+4*u)-.21,b.z+along*b.dz+side*b.dx)
      seed.setMatrixAt(i,m)
    }
    for(let i=0;i<3;i++){
      const u=(d-.73-i*.17)/1.25
      m.makeRotationX(1.571).scale(game.v(u>0&&u<1?u:0,u>0&&u<1?u:0,.45))
      m.setPosition(b.x+distance*b.dx+.25*cos(i*3),-.201,b.z+distance*b.dz+.2*sin(i*2))
      hoop.setMatrixAt(i,m)
    }
    seed.instanceMatrix.needsUpdate=hoop.instanceMatrix.needsUpdate=true
  }
}
