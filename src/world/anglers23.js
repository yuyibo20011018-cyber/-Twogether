export function registerAnglers23(game){
  const {cos,sin,PI,hypot}=Math
  const fabrics=[
    // shell, sun sleeves, trousers, hat, tackle box
    [0x315666,0xa4bcc2,0x4d483d,0xdebb78,0xdaece6],
    [0xae582d,0xefe9d0,0x303e50,0x414e4d,0x9eb8b9],
    [0x66744f,0xa0aa88,0x393833,0xebd99e,0xd48845],
    [0x743e45,0xc4b5ae,0x454e54,0xb0aaa0,0x608796]
  ]
  const styles=new Map(),schools=new WeakMap()
  let cloth,filament,thread
  // One indexed, shaded mesh each for the stationary kit, the pivoting
  // angler and the float. The line connects the two moving endpoints.
  function pattern(id,near){
    const key=id*2+Number(near)
    if(styles.has(key))return styles.get(key)
    const T=game.T,Geometry=game.BG7||Object.getPrototypeOf(T.BoxGeometry.prototype).constructor
    const Attr=game.FA7||new T.BoxGeometry().attributes.position.constructor
    let points=[],colors=[],index=[]
    function finish(){
      const geometry=new Geometry()
      geometry.setAttribute('position',new Attr(points,3))
      geometry.setAttribute('color',new Attr(colors,3))
      geometry.setIndex(index)
      geometry.computeVertexNormals()
      geometry.computeBoundingSphere()
      points=[];colors=[];index=[]
      return geometry
    }
    // Sweep elliptical sections normal to the limb, so the clothing
    // follows the knee and elbow angles instead of shearing at the joints.
    function form(color,a,b,sections,n=10,square=false){
      const [x,y,z]=a,dx=b[0]-x,dy=b[1]-y,dz=b[2]-z
      const h=hypot(dx,dy),l=hypot(h,dz),ux=h?dy/h:1,uy=h?-dx/h:0
      const vx=uy*dz/l,vy=-ux*dz/l,vz=h/l
      const c=new T.Color(color)
      if(!near)n=Math.min(5,n)
      if(square)n=near?8:4
      for(let j=0;j<sections.length;j++){
        const [t,w,d=w,shade=1]=sections[j],base=points.length/3
        for(let i=0;i<n;i++){
          const alpha=2*PI*(i+(square?.5:0))/n
          const ex=cos(alpha),ez=sin(alpha)
          const u=w*(square?Math.sign(ex)*(near&&Math.abs(ex)<.5?.82:1):ex)
          const v=d*(square?Math.sign(ez)*(near&&Math.abs(ez)<.5?.86:1):ez)
          points.push(x+t*dx+ux*u+vx*v,y+t*dy+uy*u+vy*v,z+t*dz+vz*v)
          const ao=shade*(.83+.16*t+.04*ex)
          colors.push(c.r*ao,c.g*ao,c.b*ao)
          const k=base+i,m=base+(i+1)%n
          if(j)index.push(k-n,k,m,m,m-n,k-n)
          if(i>0&&i<n-1){
            if(!j)index.push(base,k,k+1)
            if(j===sections.length-1)index.push(base,k+1,k)
          }
        }
      }
    }
    const bar=(c,a,b,r,s=r,n=7)=>form(c,a,b,[[0,r],[1,s]],n)
    function oval(c,x,y,z,w,h,d,n=9){
      form(c,[x,y-h,z],[x,y+h,z],near?
        [[0,w*.26,d*.26],[.18,w*.79,d*.79],[.49,w,d],[.82,w*.78,d*.78],[1,w*.24,d*.24]]:
        [[0,w*.35,d*.35],[.48,w,d],[1,w*.32,d*.32]],n)
    }
    function box(c,x,y,z,w,h,d){
      form(c,[x,y-h/2,z],[x,y+h/2,z],[[0,w/2,d/2],[1,w/2,d/2]],8,true)
    }
    const [shell,sleeves,trouser,hat,boxColor]=fabrics[id]
    const steel=0x99a3a5,black=0x20292e,tan=0xaa7540,cream=0xf1e2bc
    const skin=[0xd69c73,0xe8b58d,0xb98462,0xecbe9e][id],hair=[0x73716d,0x352a26,0x302d26,0x4c332d][id]
    const seated=id%2===0,hip=seated?.515:.919,lean=[.155,.064,.084,.102][id]
    // Small planked fishing platform outside the walkable shoreline.
    box(0x73503b,.034,-.107,0,1.33,.155,1.48)
    if(near){
      for(let j=0;j<8;j++){
        const x=-.547+j*.166
        box([0xb8956e,0xa17d5c,0xb0865e][j%3],x,-.02,0,.158,.04,1.47)
        for(const side of [-1,1])bar(black,[x,-.002,side*.642],[x,.002,side*.642],.009,.009,5)
      }
    }
    for(const side of [-1,1])for(const x of [-.44,.54]){
      bar(0x543e32,[x,-.99,side*.61],[x,-.13,side*.61],.066)
    }
    const platform=finish()
    const bx=seated?0:-.332,bz=seated?0:-.39
    box(boxColor,bx,.216,bz,.409,.395,.536)
    box(black,bx,.044,bz,.419,.066,.537)
    box(black,bx,.4,bz,.424,.063,.553)
    if(near){
      box(steel,bx,.346,bz,.419,.028,.548)
      for(const sign of [-1,1]){
        box(black,bx+.209,.326,bz+sign*.163,.024,.101,.057)
        box(steel,bx+.225,.31,bz+sign*.163,.016,.054,.048)
        box(shell,bx,.229,bz+sign*.269,.23,.071,.008)
        box(cream,bx,.229,bz+sign*.274,.158,.017,.009)
      }
    }
    const bucket=[.205,0,.49],lip=[.205,.296,.49]
    bar(boxColor,bucket,lip,.108,.144,16)
    bar(cream,[.205,.27,.49],[.205,.304,.49],.15,.15,16)
    bar(0x274c50,[.205,.304,.49],[.205,.306,.49],.133,.133,16)
    if(near){
      for(let j=0;j<10;j++){
        const handle=t=>[.205+.148*cos(t*PI/10),.255+.143*sin(t*PI/10),.49]
        bar(j===4||j===5?black:steel,handle(j),handle(j+1),j===4||j===5?.01:.004)
      }
    }
    for(const side of [-1,1]){
      const seat=[0,hip,side*.096]
      const knee=[seated?.373:.054,.478,side*(seated?.16:.111)]
      const x=seated?(side<0?.443:.284):side*.12
      const z=side*(seated?.194:.147),foot=[x,.116,z]
      form(trouser,seat,knee,[[0,.095,.105],[.26,.105,.097],[.93,.074,.082],[1.09,.073,.069]])
      form(trouser,knee,foot,[[0,.08],[.18,.083],[.81,.067],[.93,.073],[1.07,.066]])
      oval(trouser,...knee,.079,.079,.074)
      oval(0x423f34,x+.047,.08,z,.138,.066,.069)
      box(black,x+.047,.023,z,.256,.046,.137)
      if(near){
        bar(black,[x,.068,z],[x,.157,z],.073,.076)
        box(0x807463,x+.088,.122,z,.042,.013,.092)
        for(let j=0;j<3;j++)
          box(cream,x+.054+j*.023,.138-.005*j,z,.009,.009,.075)
      }
    }
    const lower=finish()
    // Upper body is local to the hips. A gentle lean also raises the rod.
    form(shell,[0,-.064,0],[lean,.54,0],
      [[0,.105,.166],[.12,.148,.184],[.19,.136,.182],[.36,.124,.163],
        [.72,.148,.199],[.89,.12,.218],[.98,.09,.158],[1,.068,.095]],14)
    bar(skin,[lean,.465,0],[lean+.027,.614,0],.077,.064,12)
    if(near){
      bar(sleeves,[lean,.486,0],[lean,.555,0],.104,.094,14)
      bar(cream,[.139,.047,0],[lean+.124,.439,0],.006)
      // Contrasting shoulder yoke, folded hood and reflective back piping.
      const rear=lean*.61-.13
      box(shell,rear,.285,0,.085,.178,.248)
      box(sleeves,rear-.048,.329,0,.017,.039,.246)
      box(cream,rear-.048,.217,0,.014,.012,.212)
      for(const side of [-1,1]){
        bar(sleeves,[rear-.035,.352,side*.112],[lean-.06,.475,side*.126],.016,.019)
      }
      oval(shell,lean-.13,.426,0,.07,.063,.171)
      bar(sleeves,[lean-.178,.438,-.11],[lean-.178,.438,.11],.013)
      if(id===1||id===3)oval(cream,rear-.061,.27,0,.012,.027,.026)
      for(const side of [-1,1]){
        box(shell,lean+.12,.326,side*.085,.052,.131,.097)
        box(sleeves,lean+.147,.362,side*.085,.021,.035,.092)
        box(black,lean+.149,.264,side*.084,.012,.028,.065)
      }
    }
    const hx=lean+.049
    form(skin,[hx+.014,.54,0],[hx,.794,0],
      [[0,.066,.047],[.13,.092,.071],[.48,.109,.09],[.73,.103,.094],[1,.068,.075]],14)
    oval(hair,hx-.047,.704,0,.088,.115,.097,12)
    if(near){
      oval(skin,hx+.109,.645,0,.022,.028,.017)
      bar(hair,[hx+.106,.601,-.021],[hx+.106,.601,.021],.003)
      for(const side of [-1,1]){
        oval(skin,hx-.013,.643,side*.092,.021,.032,.015)
        oval(black,hx+.106,.677,side*.047,.018,.034,.045)
        oval(0x304a53,hx+.114,.681,side*.047,.014,.026,.039)
        bar(black,[hx+.106,.687,side*.076],[hx-.017,.676,side*.098],.005)
      }
      bar(black,[hx+.111,.682,-.02],[hx+.111,.682,.02],.008)
      if(id===3)oval(hair,hx-.142,.579,0,.049,.124,.057)
    }
    const brim=[.209,.161,.185,.213][id]
    form(hat,[hx,.714,0],[hx-.016,.839,0],[
      [0,brim,brim*.91,.67],[.081,brim,brim*.91],[.22,.123,.113],
      [.81,.112,.101],[1,.093,.083]],near?20:7)
    if(near)bar(shell,[hx-.005,.748,0],[hx-.008,.778,0],.12,.118,18)
    // The dominant hand at the reel and the supporting hand both sit
    // on the tangent of the blank. A deeper bend at the tip suggests load.
    const grip=lean+.303,height=[.235,.313,.302,.197][id]
    const slope=[.295,.137,.395,.244][id]
    const shaft=t=>[grip+t,height+slope*t-(t>0?.046*t*t*t:0),.036]
    for(const side of [-1,1]){
      const shoulder=[lean,.444,side*.195]
      const elbow=[lean+(side>0?.01:.089),.155+height*.16,side*.235]
      const hand=shaft(side>0?-.044:.114)
      form(shell,shoulder,elbow,[[-.19,.049],[.01,.082],[.27,.087],[.69,.072],[1.07,.061]])
      oval(shell,...elbow,.067,.065,.063)
      form(sleeves,elbow,hand,[[0,.056],[.37,.061],[.79,.044],[.88,.042]])
      oval(skin,...hand,.061,.051,.053)
      if(near){
        const wrist=t=>elbow.map((v,i)=>v+(hand[i]-v)*t)
        bar(black,wrist(.735),wrist(.798),.052,.049,10)
        for(let n=-1;n<=1;n++)
          oval(skin,hand[0]+n*.021,hand[1]+.011,hand[2]-side*.034,.015,.04,.022)
      }
    }
    bar(tan,shaft(-.26),shaft(.22),.026,.022)
    bar(black,shaft(-.28),shaft(-.23),.03)
    const reel=shaft(.054)
    bar(black,reel,[reel[0],reel[1]-.106,reel[2]],.013)
    oval(black,reel[0],reel[1]-.103,reel[2],.054,.043,.042)
    bar(steel,[reel[0]+.035,reel[1]-.103,.036],[reel[0]+.086,reel[1]-.085,.036],.035)
    const pieces=near?12:6
    for(let j=0;j<pieces;j++){
      const t=.2+2.17*j/pieces
      const r=.018-j/pieces*.012
      bar(0x213c42,shaft(t),shaft(t+2.17/pieces),r,r-.012/pieces,near?7:4)
      if(near&&!(j%2))bar(j%4?steel:0xeca740,shaft(t),shaft(t+.036),r+.002)
    }
    const upper=finish()
    bar(0x262811,[0,-.048,0],[0,.116,0],.009,.006)
    oval(0xf96426,0,.008,0,.026,.042,.026)
    bar(cream,[0,.059,0],[0,.094,0],.009)
    bar(0xf64c2b,[0,.105,0],[0,.142,0],.009)
    const bobber=finish()
    const result={platform,lower,upper,bobber,hip,tip:shaft(2.37)}
    styles.set(key,result)
    return result
  }
  // x, z, direction of cast, outfit, name, conversational cue, base height,
  // optional pier extension. The competition docks have their own floor.
  const spots=[
    [9.94,-56.36,0,0,'吴伯','看那圈水纹，轻轻点一下的时候别急，等漂沉下去。',.16,4.42],
    [9.5,-13.12,0,1,'阿蕊','我喜欢钓岸边，抛得远也不一定追得上鱼影。',.18,3.94],
    [19.6,-34.1,-PI/2-.42,2,'老沈','鱼猛蹿的时候我就松一松，等它慢下来再收。',.15,4.9],
    [28.3,-33.8,-PI/2,3,'晴姐','莲叶底下常有鱼。看见影子往哪儿去了没？',.22,4.66],
    [53.7,-72.95,PI/2,2,'陆叔','浮漂轻轻晃两下，鱼还在试探呢。',.17,4.41],
    [72.08,-36.43,PI,1,'小程','光顾着收线可不行，线绷太紧了要放。',.18,3.39],
    [45.5,-14,0,1,'小朵','我和对岸那位约好了，今晚比谁钓得大。',.19,-1],
    [58.5,-14,PI,0,'高师傅','她今天可厉害了，我还在等一条大的。',.19,-1],
    [45.5,-19.4,0,2,'阿健','今天水面真静，漂一动就能看出来。',.19,-1],
    [58.5,-19.4,PI,3,'春梅','我带了两只桶，万一真钓满了呢？',.19,-1],
    [111.62,-72.62,PI/2,3,'小虞','海风起来了，注意看漂，别光顾着看浪。',.21,6.1]
  ]
  game.buildAnglers23=()=>{
    const {T,world}=game
    if(schools.has(world))return
    cloth??=new T.MeshStandardMaterial({vertexColors:true,roughness:.82,metalness:0})
    filament??=new T.CylinderGeometry(.0023,.0023,1,4)
    thread??=new T.MeshStandardMaterial({color:0xb1c7b1,roughness:.56})
    const entries=[]
    schools.set(world,entries)
    for(const [x,z,yaw,id,name,tip,y,pier=0] of spots){
      const root=new T.Group()
      root.position.set(x,y,z)
      root.rotation.y=yaw
      root.name=name
      world.add(root)
      const shape=pattern(id,false)
      function add(geometry,mat=cloth){
        const m=new T.Mesh(geometry,mat)
        root.add(m)
        m.castShadow=m.receiveShadow=mat===cloth
        return m
      }
      const deck=pier>=0?add(shape.platform):null
      if(pier>0){
        const walk=add(shape.platform)
        walk.scale.set(pier/1.33,1,.69)
        walk.position.x=-.613-pier*.5
      }
      // Turn into the water a little, keeping both feet on the deck.
      const rig=new T.Group()
      root.add(rig)
      rig.rotation.y=[.32,-.29,.17,-.34,.28,-.29,0,0,0,0,-.31][entries.length]
      const lower=add(shape.lower),upper=add(shape.upper),bobber=add(shape.bobber)
      const line=add(filament,thread)
      for(const o of [lower,upper,bobber,line])rig.add(o)
      upper.position.y=shape.hip
      const tail=Math.max(0,pier)+.58,dx=cos(yaw),dz=-sin(yaw)
      entries.push({x,z,y,id,name,tip,root,lower,upper,bobber,line,deck,shape,
        tail,dx,dz,baseX:x-tail*dx,baseZ:z-tail*dz,
        rodX:cos(yaw+rig.rotation.y),rodZ:-sin(yaw+rig.rotation.y)})
    }
    game.anglerFrame23(0)
  }
  game.nearAngler23=(x,z)=>{
    if(game.level!==4)return
    const match=schools.get(game.world)?.find(a=>hypot(x-a.baseX,z-a.baseZ)<3.2||hypot(x-a.x,z-a.z)<3.2)
    if(match)return {name:match.name,tip:match.tip}
  }
  // Clip a platform or fishing line against the player's casting lane,
  // including oblique casts. No footprint is added to the town route grid.
  function crosses(bank,x,z,dx,dz,length,width){
    const u=(x-bank.x)*bank.dx+(z-bank.z)*bank.dz
    const v=(x-bank.x)*bank.dz-(z-bank.z)*bank.dx
    const du=dx*bank.dx+dz*bank.dz,dv=dx*bank.dz-dz*bank.dx
    const far=5.2+(bank.reach22||0)
    if(Math.abs(du)<1e-7&&(u<-.4||u>far))return false
    if(Math.abs(dv)<1e-7&&Math.abs(v)>width)return false
    const lo=Math.max(0,Math.abs(du)<1e-7?0:((du>0?-.4:far)-u)/du,
      Math.abs(dv)<1e-7?0:((dv>0?-width:width)-v)/dv)
    const hi=Math.min(length,Math.abs(du)<1e-7?length:((du>0?far:-.4)-u)/du,
      Math.abs(dv)<1e-7?length:((dv>0?width:-width)-v)/dv)
    return lo<=hi
  }
  let up,delta
  game.anglerFrame23=time=>{
    const entries=schools.get(game.world)
    if(!entries)return
    const {T}=game
    up??=new T.Vector3(0,1,0)
    delta??=new T.Vector3()
    const eye=game.cat.position,bank=game.E13?.props?.bank21
    for(let i=0;i<entries.length;i++){
      const a=entries[i],{root,id,upper,lower,bobber,line,deck}=a
      const distance=hypot(a.x-eye.x,a.z-eye.z)
      root.visible=distance<54&&!game.wide11
      if(!root.visible)continue
      if(bank&&distance<17&&(
        crosses(bank,a.baseX,a.baseZ,a.dx,a.dz,a.tail+.65,1.88)||
        crosses(bank,a.x,a.z,a.rodX,a.rodZ,3.5,1.41))){
        root.visible=false
        continue
      }
      const next=pattern(id,distance<13)
      if(a.shape!==next){
        a.shape=next
        upper.geometry=next.upper
        lower.geometry=next.lower
        if(deck)deck.geometry=next.platform
        bobber.geometry=next.bobber
      }
      line.visible=bobber.visible=distance<22
      const t=(time||0)*.001+i*7.21
      const tug=Math.max(0,sin(t*.71))**24
      const angle=distance<22?.009*sin(t*2)+.014*cos(t*.52)+.074*tug:0
      upper.rotation.z=angle
      if(!line.visible)continue
      const [x,y,z]=next.tip
      bobber.position.set(3.48+.026*cos(t),-.24-a.y+.017*sin(t*3.4)-.043*tug,.036)
      delta.set(x*cos(angle)-y*sin(angle),next.hip+x*sin(angle)+y*cos(angle),z)
      delta.sub(bobber.position)
      line.position.copy(bobber.position).addScaledVector(delta,.5)
      line.scale.y=delta.length()
      line.quaternion.setFromUnitVectors(up,delta.normalize())
    }
  }
}
