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
      // Lower shoreline trees lean over the water. Each split keeps a visible
      // elbow between the trunk and its cascades of fine trailing shoots.
      const g=game.makeObj13(()=>{
        const stem=(a,b,d)=>{
          const v=b.clone().sub(a),m=a.clone().lerp(b,.5)
          const o=mesh(game.geo.branch22,0x614336,m.x,m.y,m.z,d,v.length()+.06,d)
          o.quaternion.setFromUnitVectors(game.v(0,1,0),v.normalize())
        }
        const bend=game.v(.42,1.32,.18),fork=game.v(.29,1.97,.37)
        stem(game.v(-.18,-.12,0),bend,.51)
        stem(bend,fork,.37)
        for(let j=0;j<7;j++){
          const a=j*2.4+x*.67,u=cos(a),v=sin(a),size=j<5?1.42:.62
          const y=(j<5?2.61:3.47)+rand()*.83+u*.33
          const shoulder=game.v(.32+size*u*.57,y-.43,.43+size*v*.56)
          const tip=game.v(.25+u*size,y,.54+v*size)
          stem(j%2?bend:fork,shoulder,.179)
          stem(shoulder,tip,.118)
          dab(j%2?dark:fern,tip.x,y,tip.z,1.46,.62,1.25,.2*v,a)
          dab(j%2?fern:grass,tip.x-.18,y+.29,tip.z,1.18,.49,1.08,.24*u,-a)
          for(let k=0;k<4;k++){
            const t=a+1.57*k,L=Math.min(y-.36,.79+rand()*1.68)
            const tint=pick([fern,grass,fern]),turn=rand()*.34-.17
            for(let n=0;n<2;n++){
              const angle=t+.72*n,h=L*(n?.67:1)
              mesh(game.geo.catkin22,tint,tip.x+.67*cos(angle),y+.29-h*.5,tip.z+.52*sin(angle),.43,h,.46,turn,-angle)
            }
            if(!k)mesh(leaf,grass,tip.x+.76*u,y+.19-L*.52,tip.z+.68*v,1.09,L*1.16,1.09,turn,-a)
          }
        }
      })
      game.batch(g)
      g.position.set(x,0,z)
      g.rotation.y=yaw
      g.scale.setScalar(scale)
      game.towers16.push({g,x,z,h:5.19*scale})
    }
    function reeds(x,z){
      const k=Math.round((x+z*17)*50)
      game.reed22(x,z,.76+.31*rand(),k)
      for(let i=0;i<4;i++)rand()
    }
    function lotus(x,z){
      if(x===23&&z===-36){
        // Two local colonies frame the casting channel, with the tallest
        // stems behind the rod's reach. Avoid concentric rings around flowers.
        for(const [u,v,r,i] of [
          [22.04,-36.29,1.03,4],[22.63,-36.8,.76,3],[22.11,-37.34,1.06,2],
          [22.82,-37.47,.82,1],[23.41,-37.08,.93,4],[23.15,-36.47,.8,0],
          [22.5,-35.84,.95,3],[21.99,-35.07,.78,5],[21.44,-36.6,1.06,1],
          [23.42,-37.85,.9,2],[22.77,-38.15,1.03,5],[21.97,-38,1.07,3],
          [23.98,-37.52,.54,0],[23.78,-36.56,.49,1],[21.64,-35.76,.84,5],
          [25.57,-36.7,1.09,1],[26.23,-36.92,.73,3],[26.71,-36.69,.91,2],
          [26.75,-35.86,1.18,4],[26.71,-37.36,1.3,1],[25.58,-37.48,.79,2]
        ])game.lotus22(u,v,r,i)
        game.bloom22(22.94,-37.06,1.07,0)
        game.bloom22(21.11,-35.27,.84,1)
        game.bloom22(26,-36.72,.9,2)
        game.bud22(22.43,-36.73,.95,2)
        game.bud22(23.58,-36.31,.61,1)
        for(let i=0;i<22;i++)rand()
        return
      }
      const id=Math.round(Math.abs(17*x+z*9))
      for(let j=0;j<11;j++){
        const a=j*2.4,r=.49*Math.sqrt(j),u=x+r*cos(a),v=z+r*.8*sin(a)
        game.lotus22(u,v,.61+rand()*.47,id+j)
        rand()
        if(j===0||j===7)game.bloom22(u+.14,v-.18,j?.59:.79,id+j)
      }
      game.bud22(x+.35,z+.36,.67,id)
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
        dab(pick([0x84877b,0x9d988a,0xb9b39f]),a,z===-39&&x<26?-.28:-.11,b,1.15+rand(),.46+rand()*.27,.74+rand()*.48,0,angle+.35*rand())
        const [m,n]=spot(reach+.54)
        // Shore reflections are provided by the water material.
        if(i%4===1){
          if(z===-39&&x<25){
            game.reed22(21.91,-37.39,.82,48)
            game.reed22(21.64,-37.78,.95,56)
            game.reed22(25.73,-37.54,.69,37)
            for(let j=0;j<5;j++)rand()
          }else reeds(m,n)
        }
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
