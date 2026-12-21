export function registerFishery23(game) {
  // Same water and sight lines as the south bank. All structures stand on
  // piles outside the walkable path. Leave the centre lane clear to z=-19.
  let equipment
  function buildFishery23() {
    const {box:B,mesh,geo,T}=game
    const steel=0x294452, enamel=0xe8ede7, oak=0xad7952, pine=0xd9a575, rope=0x50655f
    const navy=0x15455d, sea=0x117c80, gold=0xffba47, vermilion=0xe8522c
    const pipe=geo.pipe23??=new T.CylinderGeometry(.5,.5,1,8)
    const sphere=geo.buoy23??=new T.SphereGeometry(.5,8,5)
    const cyl=(c,x,y,z,w,h)=>mesh(pipe,c,x,y,z,w,h,w)
    const ball=(c,x,y,z,w,h,d)=>mesh(sphere,c,x,y,z,w,h,d)
    const {sin,cos,PI}=Math
    const pole=(x,z,h)=>{
      cyl(steel,x,h/2-.22,z,.095,h+.48)
      cyl(enamel,x,h-.07,z,.105,.093)
      cyl(gold,x,h,z,.116,.061)
    }
    // Physical lettering readable even on the low-power rasterizer.
    const glyphs=[
      [[1,2,9,2],[5,0,5,4],[1,10,1,4,9,4,9,10,8,10],[3,4,4,6],[7,4,6,6],[3,6,7,6],[3,8,7,8],[5,6,5,10]],
      [[1,1,1,3,9,3,9,1],[5,0,5,3],[9,4.7,2,4.7,2,8,.7,10],[4,6.3,9,6.3],[3,8,10,8],[6.5,6.3,6.5,10]],
      [[2.3,.3,.7,3],[1.4,1.7,4,1.7],[1.1,4,4,4],[.4,6,4.3,6],[2.5,4,2.5,9.7,4.5,8.4],[6.5,.3,5,4],[6,2,9.4,2,9.1,8.4,8.5,9.7,7.2,9.5],[6,5,7.3,6.4]],
      [[.5,4,3.8,4],[2.3,1,2.3,8],[.4,8.7,4,7.5],[4.1,1.2,8.9,1.2,4.5,4.4,9.5,4.4,9.1,9.3,8.2,9.8,7.3,9.5],[6,4.5,5.3,6.1,3.9,7.3],[8,4.5,7,7,4.3,9.8]]
    ]
    function stroke(path,x,y,z,scale,width,c) {
      for(let i=2;i<path.length;i+=2){
        const a=path[i-2], b=path[i-1], u=path[i], v=path[i+1]
        B(c,x+(a+u)*scale/2,y-(b+v)*scale/2,z,Math.hypot(u-a,v-b)*scale+width*.65,width,.035,0,Math.atan2(b-v,u-a))
      }
    }
    // Ticket house above the far containment net, with an open sales window.
    const back=-24
    B(steel,52,-.01,back,19,.29,2.38)
    B(oak,52,.154,back,19,.095,2.39)
    B(0x336169,52,1.49,back-.56,8.66,2.62,1.18)
    B(pine,52,.68,back+.54,8.48,1,.85)
    B(steel,52,1.21,back+.62,8.81,.117,1.21)
    for(let k=-3;k<=3;k++)B(game.night?0xffbe54:k%2?0x6a9298:0x37606c,52+k*1.174,1.92,back+.07,1.12,1.32,.1)
    for(let k=-2;k<=2;k++)B(steel,52+2.09*k,1.97,back+.83,.122,1.71,.117)
    B(navy,52,2.68,back,9.72,.21,3.15).rotation.x=.057
    B(steel,52,.32,back+1.022,8.62,.181,.09)
    for(let i=-9;i<=9;i++){
      B(i%2?sea:enamel,52+i*.501,2.49,back+1.49,.487,.28,.093)
      B(i%2?0xb4754c:0x965633,52+i*.44,.724,back+1.037,.402,.684,.075)
    }
    for(const s of [-1,1]){
      // Pair of weight scales, sunlit lamps and bait jars in the counter bays.
      const xx=52+s*1.87
      B(navy,xx,1.334,back+.804,.804,.179,.483)
      cyl(steel,xx,1.57,back+.751,.076,.496)
      B(steel,xx,1.822,back+.753,.622,.338,.193)
      B(gold,xx,1.822,back+.859,.485,.163,.046)
      for(let i=0;i<3;i++){
        const q=52+s*(2.645+.37*i),h=.295+i*.058
        cyl([enamel,gold,sea][i],q,1.254+h*.5,back+.756,.307,h)
        cyl(navy,q,1.254+h,back+.756,.334,.072)
      }
      const lx=52+s*4.283
      cyl(steel,lx,2.251,back+1.17,.123,.462)
      ball(vermilion,lx,1.96,back+1.17,.588,.705,.588)
      cyl(gold,lx,1.961,back+1.17,.596,.131)
      cyl(steel,lx,1.637,back+1.17,.317,.092)
      cyl(gold,lx,1.443,back+1.17,.118,.311)
    }
    B(0x163b42,52,3.55,back+.96,8.75,1.87,.26)
    B(0x13636c,52,3.55,back+1.1,8.53,1.69,.057)
    for(const d of [-1,1]){
      B(gold,52,3.55+.82*d,back+1.146,8.46,.049,.033)
      B(gold,52+d*3.7,3.55,back+1.146,.34,.34,.035,0,PI/4)
      B(steel,52+d*3.65,4.56,back+1.13,.18,.21,.7)
      B(enamel,52+d*3.65,4.46,back+1.52,.58,.19,.24)
    }
    glyphs.forEach((word,i)=>word.forEach(p=>stroke(p,48.93+1.63*i,4.19,back+1.16,.127,.126,0xffefd2)))
    // Each jetty has a rear service aisle and two angling stations.
    const digits=[[],[5,0,5,8],[0,0,5,0,5,4,0,4,0,8,5,8],[0,0,5,0,5,8,0,8],[0,0,0,4,5,4,5,8,5,0]]
    for(const s of [-1,1]){
      const rail=52+9.04*s, x=52+7*s
      const accent=s<0?sea:0xb84c36
      B(steel,rail,-.024,-14,1.9,.25,18.01)
      B(oak,rail,.144,-14,1.9,.098,18.01)
      B(pine,rail-.94*s,.076,-14,.093,.203,18.01)
      for(let i=0;i<=6;i++){
        const z=-5.6-i*3.09,side=rail+.73*s
        pole(side,z,1.15)
        if(i===6)break
        for(const h of [.42,.74,1.08])B(rope,side,h,z-1.54,.03,.032,3.08)
        for(let j=0;j<6;j++)B(rope,side,.74,z-.285-j*.51,.027,.85,.027).rotation.x=j%2?.65:-.65
      }
      for(let k=0;k<2;k++){
        const z=-14-5.4*k, n= k===0 ? (s<0?1:2) : (s<0?3:4)
        B(steel,x,.024,z,2.17,.121,2.6)
        for(let i=-4;i<=4;i++)B(i%2?pine:0xc6905c,x,.135,z+i*.289,2.17,.11,.277)
        for(const d of [-1,1]){
          pole(x-.964*s,z+d*1.17,.33)
          cyl(steel,x+.83*s,1.2,z+d*1.18,.083,2.29)
          B(steel,x+.025*s,2.22,z+d*1.18,2.22,.065,.072,0,s*.13)
          B(steel,x+.58*s,2.031,z+d*1.18,.86,.046,.055,0,s*.87)
        }
        for(let j=-3;j<=3;j++)B(Math.abs(j)===2?enamel:accent,x+.038*s,2.32,z+j*.406,2.49,.069,.409,0,s*.13)
        B(accent,x-.91*s,2.01,z,.11,.261,2.85)
        B(enamel,x-.976*s,1.922,z,.044,.045,2.83)
        const label=x-.86*s
        B(navy,label,1.86,z+1.45,.74,.827,.09)
        B(gold,label,1.86,z+1.51,.631,.734,.052)
        stroke(digits[n],label-.147,2.099,z+1.561,.06,.077,steel)
        if(n===3)stroke([0,4,5,4],label-.14,2.099,z+1.561,.06,.077,steel)
        // Lidded bait boxes parked beside the rear post, clear of the anglers.
        B(k?sea:vermilion,x+.42*s,.399,z+.87,.58,.406,.398)
        B(enamel,x+.42*s,.636,z+.87,.614,.081,.436)
        B(steel,x+.42*s,.557,z+1.082,.112,.134,.038)
        cyl(navy,x+.32*s,.351,z-.75,.39,.32)
        cyl(enamel,x+.32*s,.525,z-.75,.402,.045)
        cyl(0x66503c,x+.32*s,.553,z-.75,.332,.022)
      }
      // Floats mark the exclusion line around the motor and the shore corners.
      for(let k=0;k<5;k++){
        const u=52+s*(3.35+.98*k), v=-9.5+.44*k
        ball(k%2?enamel:vermilion,u,-.18,v,.27,.265,.27)
        if(k)B(rope,u-.49*s,-.163,v-.22,1.08,.031,.031,0,0,-s*.422)
        game.lotusContact22?.(u,v,.146,.57)
      }
      const buoy=52+s*3.35
      cyl(steel,buoy,.061,-9.5,.037,.6)
      cyl(gold,buoy,.28,-9.5,.047,.16)
      ball(vermilion,buoy,.422,-9.5,.128,.128,.128)
      // Far barrier, with a working rail over the seine.
      for(let i=0;i<4;i++)pole(52+s*(1.26+2.26*i),-22.62,.71)
      B(navy,52+s*4.6,-.102,-22.62,9.21,.31,.09)
      for(const h of [.21,.384,.565])B(rope,52+s*4.6,h,-22.62,9.21,.025,.025)
      for(let i=0;i<17;i++)B(rope,52+s*(.26+.551*i),.321,-22.62,.027,.68,.027,0,i%2?.66:-.66)
    }
    // Twin paddle wheel on two sealed pontoons. All moving blades share one
    // local transform. Foam droplets use one reusable instance buffer.
    const ax=55.77, az=-17.68
    for(const d of [-1,1]){
      B(0x197d94,ax+1.06*d,-.151,az,.343,.36,1.76)
      B(steel,ax+1.06*d,.07,az,.218,.125,1.03)
      B(steel,ax,.058,az+d*.47,2.13,.092,.095)
    }
    B(0x1e6686,ax,.248,az,.707,.492,.695)
    B(gold,ax,.535,az,.79,.115,.796)
    for(let k=-2;k<=2;k++)B(steel,ax+k*.099,.28,az+.353,.046,.21,.049)
    const rotor=game.makeObj13(()=>{
      cyl(steel,0,0,0,.106,2.22).rotation.z=PI/2
      for(const d of [-1,1]){
        cyl(vermilion,d*.699,0,0,.279,.337).rotation.z=PI/2
        for(let i=0;i<8;i++){
          const a=i*PI/4
          B(gold,d*.699,.279*cos(a),.279*sin(a),.309,.369,.054).rotation.x=a
        }
      }
    })
    rotor.position.set(ax,.093,az)
    game.batch(rotor)
    const spray=new T.InstancedMesh(sphere,game.cache[enamel],28)
    spray.userData.dynamic=true
    spray.position.set(ax,-.216,az)
    spray.frustumCulled=false
    game.world.add(spray)
    const mat=new T.Matrix4()
    equipment={rotor,spray,mat}
    game.world.addEventListener('removed',()=>{if(equipment?.rotor===rotor)equipment=null})
    fisheryFrame23(0)
  }
  function fisheryFrame23(time) {
    if(!equipment||game.level!==4)return
    const {rotor,spray,mat}=equipment
    const pt=game.cat.position,near=Math.abs(pt.x-52)<38&&Math.abs(pt.z+17)<35
    spray.visible=near
    rotor.rotation.x=time*.0042
    if(!near)return
    for(let i=0;i<spray.count;i++){
      const u=(time*.00172+i*.277)%1, d=i%2?1:-1
      const size=(1-u*.63)*(.073+.015*(i%4))
      mat.makeScale(size,.091+size,size)
      mat.setPosition(d*(.552+.057*(i%6)+.19*u),u*(1-u)*(1.63+i%3*.46),.256+u*(.66+.044*(i%9)))
      spray.setMatrixAt(i,mat)
    }
    spray.instanceMatrix.needsUpdate=true
  }
  Object.assign(game,{buildFishery23,fisheryFrame23})
}
