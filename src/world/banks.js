export function registerBanks(game){
  // Eight tapered leaves on one continuous stem. The shared mesh is repeated
  // with different lengths and azimuths instead of animating individual leaves.
  function sprig(){
    if(game.geo.sprig15)return game.geo.sprig15
    const g=new game.T.CylinderGeometry(.5,.5,1,4,24)
    const p=g.attributes.position
    for(let j=0;j<p.count;j++){
      const t=.5-p.getY(j),i=Math.round(t*24)
      const leaf=i%3!==0,side=i%6<3?-1:1
      const size=(1-.7*t)*(leaf?1:.16)
      p.setXYZ(j,p.getX(j)*.13*size+.14*t*t+(leaf?side*size*(i%3===1?.041:.105):0),.5-t,p.getZ(j)*.102*size)
    }
    g.computeVertexNormals()
    return game.geo.sprig15=g
  }
  game.willowLeaf15=sprig
  game.buildBanks15=()=>{
    const {cos,sin,PI}=Math
    const {mesh,T}=game
    const pebble=game.geo.bank15??=new T.SphereGeometry(.5,7,5)
    const leaf=sprig()
    const [dark,fern,grass,sun,straw]=[
      [0x26584e,0x478753,0x80b450,0xb8d860,0xf1e190],
      [0x205a4a,0x3a844b,0x6eac49,0x9ccb53,0xe6d47c],
      [0x5c6943,0x9c8e39,0xc5ac52,0xf0bd4b,0xf8df94],
      [0x40605a,0x75947b,0x9db392,0xd6dfba,0xfcf9e1]
    ][game.season]
    // Stable positions across weather changes, independent of the town RNG.
    let seed=3407
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
    const pick=ar=>ar[Math.floor(rand()*ar.length)]
    const dab=(...args)=>mesh(pebble,...args)
    function willow(x,z,scale,yaw){
      const g=game.makeObj13(()=>{
        const branch=(a,b,w)=>{
          const delta=b.clone().sub(a)
          const stem=dab(0x644638,(a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2,w,delta.length()*1.39,w)
          stem.quaternion.setFromUnitVectors(game.v(0,1,0),delta.normalize())
        }
        const shoulder=game.v(.36,1.64,.14)
        branch(game.v(-.16,-.21,0),shoulder,.49)
        branch(shoulder,game.v(.13,3.48,.61),.32)
        for(let j=0;j<7;j++){
          const a=2*PI*j/7,u=1.2*cos(a),v=.49+sin(a)
          const y=2.76+rand()*.78
          if(j%2===0)branch(shoulder,game.v(u,y,v),.196)
          dab(j%2?dark:fern,u,y,v,2.13,1.2,1.88)
          dab(j%3?grass:sun,u-.21,y+.41,v,1.84,.91,1.54)
          for(let k=0;k<4;k++){
            const angle=a+k*.25-.375
            const h=1.21+rand()*1.46
            const o=mesh(leaf,pick([grass,fern,sun]),u+.8*cos(angle),y+.28-h*.5,v+.73*sin(angle),1.29,h,1.21,0,-angle)
            o.rotation.order='YXZ'
            o.rotation.z=.082+.17*rand()
          }
        }
        dab(grass,0,3.69,.47,2.97,1.04,2.76)
        dab(sun,-.21,3.99,.29,2.34,.71,2.17)
      })
      game.batch(g)
      g.position.set(x,0,z)
      g.rotation.y=yaw
      g.scale.setScalar(scale)
      game.towers16.push({g,x,z,h:4.56*scale})
    }
    function reeds(x,z){
      for(let k=-2;k<=2;k++){
        const h=.49+rand()*.69
        dab(k%2?fern:grass,x+k*.14,h*.45-.16,z+.11*cos(k*3),.122,h,.096,-.2*k)
        if(!k)dab(straw,x,h-.15,z+.11,.127,.35,.12,.08)
      }
    }
    function lotus(x,z){
      for(let j=0;j<11;j++){
        const a=j*2.4,r=.53*Math.sqrt(j)
        const u=x+r*cos(a),v=z+r*.78*sin(a)
        const w=.66+rand()*.61
        dab(pick([dark,fern,0x539451]),u,-.209+.022*sin(j),v,w,.095,w*.8,.071,a)
        if(j===0||j===7){
          for(let k=0;k<6;k++){
            const q=PI*k/3
            dab(k%2?0xffb5bf:0xffecdc,u+.134*cos(q),-.022,v+.134*sin(q),.17,.355,.15,-.84,-q)
          }
          dab(0xf2be4f,u,.067,v,.166,.152,.166)
        }
      }
    }
    // Follow the exposed edges only. The central path and boat basin retain
    // their original bounds. All low plants use the district's spatial batches.
    function margin(ax,az,bx,bz,width,phase){
      const length=Math.hypot(bx-ax,bz-az),dx=(bx-ax)/length,dz=(bz-az)/length
      const angle=-Math.atan2(dz,dx)
      for(let i=0;i<=Math.ceil(length/1.78);i++){
        const q=i*length/Math.ceil(length/1.78)
        const reach=width*(.67+.19*sin(q*.44+phase)+.16*cos(q*.87)+.13*rand())
        const x=ax+q*dx,z=az+q*dz
        const spot=(out,along=0)=>[x+dx*along-dz*out,z+dz*along+dx*out]
        const [u,v]=spot(reach*.42)
        dab(i%3?grass:fern,u,-.195,v,3.95,.68,reach*1.48+.43,0,angle)
        const [a,b]=spot(reach*.82)
        dab(pick([0x84877b,0x9d988a,0xb9b39f]),a,-.11,b,1.15+rand(),.46+rand()*.27,.74+rand()*.48,0,angle+.35*rand())
        const [m,n]=spot(reach+.54)
        dab(i%2?0x75bcb2:0x8cc8bc,m,-.235,n,1.65,.024,.178,0,angle)
        if(i%4===1)reeds(m,n)
        if(i%3!==1){
          const [p,t]=spot(reach*.46,.59)
          dab(fern,p,.111,t,1.34,.62,.96,0,angle)
          dab(i%2?sun:grass,p-.11,.29,t,.96,.43,.72,0,angle)
          if(i%3===0)for(let k=0;k<5;k++){
            dab(k%2?0xffefd0:game.season===2?0xffba39:0xf5958f,p+cos(k*2.4)*.34,.49+.09*sin(k),t+sin(k*2.4)*.24,.193,.161,.175)
          }
        }
        for(let k=0;k<3;k++){
          const [p,t]=spot(rand()*.79-.65,rand()*1.4-.7)
          dab(k%2?sun:fern,p,.091,t,.18+.42*rand(),.039,.09,.014,angle+rand())
        }
      }
    }
    margin(7,2,130,2,1.61,.45)
    margin(70,-5,7,-5,1.85,2)
    margin(71,-28,71,-6,1.45,1)
    margin(130,2,130,-7,2.15,.72)
    margin(130,-7,138,-7,2.62,.4)
    margin(138,-9,145,-9,2.35,.7)
    margin(145,-9,145,-14,2.72,2)
    margin(145,-14,138,-14,2.76,1)
    margin(138,-17,130,-17,2.76,.6)
    margin(130,-20,123,-20,2.8,1)
    margin(123,-24,115,-24,2.46,0)
    margin(115,-28,110,-28,1.53,2)
    margin(102,-28,83,-28,1.58,.3)
    margin(21,-39,41,-39,1.62,1)
    margin(41,-43,61,-43,1.72,1)
    // Round the stair steps between the peninsula terraces with mossy outcrops.
    for(const [a,b,c] of [[130,2.61,1],[132,-6,1],[138,-7.8,1],[145.69,-8.62,1],[145.77,-14.4,-1],[138,-16,-1],[130,-19,-1],[123,-22,-1],[115,-26,-1],[41,-40,1]]){
      dab(fern,a,-.175,b,5.15,.62,4.94)
      dab(grass,a+.19,-.111,b+.25*c,4.54,.57,3.97)
      for(let j=0;j<6;j++){
        const theta=.285*j
        const x=a+2.16*cos(theta),z=b+c*2.23*sin(theta)
        dab(pick([0x978d7c,0x858878,0xb3b4a1]),x,-.075,z,.88+rand()*.57,.48+.25*rand(),.94,0,theta)
        if(j%2===0)dab(grass,x-.27,.16,z-.21*c,.81,.41,.74)
      }
    }
    for(const [x,z] of [[21,5],[25,5.5],[49,5.26],[72,5.16],[76,5.34],[112,5.37],[131,-1],[134,-2],[147,-6],[127,-23],[122,-27],[86,-31],[68,-11],[66,-13],[27,-8.36],[33,-8.8],[60,-8.27],[23,-36],[51,-39]])lotus(x,z)
    for(const [x,z,k,a] of [[19,-5.56,.84,3.14],[36,-5.6,1.06,3.18],[64,-5.56,.87,3.6],[70.52,-15,1.04,-1.4],[92,-28.64,.91,2.9],[128,-20.44,1.11,3.2],[145.43,-11.8,1.15,1.47],[136,-6.35,.81,.42],[29,-38.48,.82,0]])willow(x,z,k,a)
  }
}
