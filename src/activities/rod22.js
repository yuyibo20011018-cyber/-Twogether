export function registerRod22(game) {
  // The reel, the paws and the bending blank share one eye-space transform.
  // The wet end of the line stays in lake coordinates, even on a curved bridge.
  let kit
  const {sin,cos,min,max,PI}=Math
  const clamp=t=>max(0,min(1,t))
  function build(){
    const {T,v}=game,world=new T.Group()
    world.name='Jinji · 185'
    world.userData.rod22=true
    const group=(parent,x=0,y=0,z=0)=>{
      const obj=new T.Group()
      obj.position.set(x,y,z)
      parent.add(obj)
      return obj
    }
    const view=group(world),grip=group(view),tackle=group(world),lure=group(world)
    const up=v(0,1,0),forward=v(0,0,-1)
    const brass=0xd99439,light=0xffe0a0,bronze=0x8b4823,ice=0xb7ced2,
      steel=0x455b6a,black=0x101825,carbon=0x172b3b,jade=0x167268,red=0xe94527
    const mat=(roughness,metalness)=>new T.MeshStandardMaterial({roughness,metalness})
    const metal=mat(.24,.43),satin=mat(.45,.21),matte=mat(.86,0)
    const cork=mat(.85,0),coat=mat(.95,0)
    let seed=38
    const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
    // Generate two small, UV-locked microtextures once. The metal definition,
    // bindings and cork pits remain actual geometry on the CPU rendering path.
    if(game.r?.isWebGLRenderer && T.Texture){
      for(const finish of [cork,coat]){
        const tile=document.createElement('canvas')
        tile.width=tile.height=256
        const ctx=tile.getContext('2d')
        ctx.fillStyle='#f8f8f8';ctx.fillRect(0,0,256,256)
        const fur=finish===coat
        for(let i=0;i<11000;i++){
          const x=rnd()*256,y=rnd()*256
          ctx.strokeStyle=i%2?'#ffffff88':fur?'#6d62791c':i%71?'#8e624333':'#603f2f88'
          ctx.beginPath();ctx.moveTo(x,y)
          if(fur)ctx.lineTo(x+4*rnd()+3,y+sin(.15*x)+rnd())
          else ctx.lineTo(x+rnd()*(i%71?2:14),y+rnd())
          ctx.stroke()
        }
        const texture=new T.Texture(tile)
        texture.colorSpace='srgb';texture.needsUpdate=true
        finish.map=texture
        finish.bumpMap=texture
        finish.bumpScale=fur?.00014:.00035
      }
    }
    const cylinder=new T.CylinderGeometry(1,1,1,18),
      thin=new T.CylinderGeometry(1,1,1,6),
      ball=new T.SphereGeometry(1,16,11),
      wire=new T.TorusGeometry(1,.11,6,18)
    const ref=new T.Group(),color=new T.Color(),dir=v()
    // Batch by identical primitive and finish. Avoid one draw per collar,
    // groove or pit in the cork. Both the CPU and GPU read instance colours.
    function instances(parent,g,finish,n){
      const m=new T.InstancedMesh(g,finish,n)
      m.frustumCulled=false
      parent.add(m)
      return m
    }
    function pieces(parent,fn){
      const buckets=new Map()
      function part(g,finish,c,x,y,z,w,h,d,rx=0,ry=0,rz=0){
        const id=g.id+'_'+finish.id
        if(!buckets.has(id))buckets.set(id,{g,finish,list:[]})
        ref.position.set(x,y,z)
        ref.scale.set(w,h,d)
        ref.rotation.set(rx,ry,rz)
        ref.updateMatrix()
        buckets.get(id).list.push([c,ref.matrix.clone()])
      }
      const lathe=(c,z,r,h,x=0,y=0,finish=metal)=>part(cylinder,finish,c,x,y,z,r,h,r,PI/2)
      const oval=(c,x,y,z,w,h,d,rx=0,ry=0,rz=0,finish=matte)=>part(ball,finish,c,x,y,z,w,h,d,rx,ry,rz)
      fn({part,lathe,oval})
      for(const {g,finish,list} of buckets.values()){
        const o=instances(parent,g,finish,list.length)
        list.forEach(([c,m],i)=>{o.setMatrixAt(i,m);o.setColorAt(i,color.setHex(c))})
      }
    }

    // Cork foregrip, an anodised reel seat and thread binding.
    pieces(grip,({lathe,part})=>{
      lathe(black,-.038,.020,.401)
      lathe(0x75391c,.047,.029,.294,0,0,cork)
      for(let i=0;i<10;i++){
        part(cylinder,matte,i%2?0x894726:0x9b5630,0,0,.084+.011*i,.03,.0102,.03,1.66)
      }
      lathe(brass,.191,.030,.007)
      lathe(black,.204,.031,.021,0,0,satin)
      lathe(light,.216,.028,.004)
      lathe(jade,.219,.025,.005)
      lathe(black,.222,.018,.003)
      lathe(brass,.224,.008,.002,0,-.004)
      for(let j=-1;j<2;j++)lathe(light,.224,.003,.002,j*.008,.008-.002*j*j)
      lathe(0xe2ae72,-.176,.026,.117,0,0,cork)
      lathe(jade,-.276,.018,.09,0,0,satin)
      for(let i=0;i<59;i++){
        const a=rnd()*2*PI
        part(thin,matte,[0x90643a,0xffcd8a,0xab7142][i%3],
          .026*cos(a),.026*sin(a),-.125-rnd()*.105,.00066,.002+rnd()*.009,.0007,0,0,a)
      }
      for(const [z,r,h,c] of [[.128,.031,.006,light],[.121,.032,.009,black],
        [-.067,.031,.008,brass],[-.078,.029,.013,carbon],[-.086,.03,.004,light],
        [-.113,.03,.012,steel],[-.12,.028,.004,light],[-.231,.027,.008,bronze],
        [-.238,.026,.009,brass],[-.244,.025,.004,light],[-.249,.022,.007,black],
        [-.285,.019,.004,light],[-.297,.019,.013,black],[-.309,.018,.008,brass],
        [-.316,.016,.004,light]])lathe(c,z,r,h)
      for(let i=0;i<5;i++)lathe(i%2?0x334456:0x121923,-.089-.004*i,.026,.004)
    })

    // Spinning reel. The spool travels along its axle, the bail winds round
    // that axle, and the crank turns about a separate transverse shaft.
    const gearbox=group(grip,0,-.085,-.107)
    const crank=group(gearbox,.037,0,0),bail=group(gearbox,0,0,-.036)
    const spool=group(gearbox)
    pieces(gearbox,({oval,part,lathe})=>{
      part(cylinder,metal,black,0,.047,.004,.011,.081,.019,.14)
      part(cylinder,metal,brass,.009,.049,.007,.003,.068,.005,.14)
      oval(carbon,0,-.003,.013,.036,.043,.059,.16,0,0,satin)
      oval(steel,0,-.011,.044,.031,.031,.034,.24,0,0,metal)
      lathe(black,.066,.024,.012,0,-.015)
      lathe(brass,.073,.021,.004,0,-.015)
      lathe(jade,.077,.019,.005,0,-.015)
      lathe(light,.08,.008,.003,0,-.015)
      for(let i=0;i<4;i++)lathe([black,brass,light,black][i],-.025-i*.005,.043,.005)
      for(const sign of [-1,1]){
        for(const [x,r,c] of [[.024,.032,steel],[.03,.026,brass],[.033,.022,carbon],[.037,.012,light]])
          part(cylinder,metal,c,x*sign,0,0,r,.007,r,0,0,PI/2)
      }
    })
    pieces(spool,({lathe})=>{
      lathe(black,-.067,.036,.056)
      lathe(0x2aa391,-.07,.038,.034,0,0,satin)
      for(let i=0;i<7;i++)lathe(0x6bc8b6,-.054-.005*i,.0384,.001,0,0,satin)
      for(const [z,r,c] of [[-.046,.044,bronze],[-.051,.043,light],[-.087,.042,brass],
        [-.09,.044,light],[-.094,.043,brass],[-.099,.032,black],[-.104,.018,steel]])lathe(c,z,r,.005)
    })
    pieces(bail,({part,oval})=>{
      for(const s of [-1,1]){
        oval(carbon,.047*s,0,-.024,.009,.016,.041,0,-s*.14,0,satin)
        part(cylinder,metal,brass,.052*s,0,-.05,.008,.008,.008,0,0,PI/2)
      }
      for(let i=0;i<16;i++){
        const a=PI*(i+.5)/16
        part(thin,metal,ice,.052*cos(a),.052*sin(a),-.05,.002,.011,.002,0,0,a)
      }
    })
    pieces(crank,({part,oval})=>{
      part(cylinder,metal,brass,.018,0,0,.008,.035,.008,0,0,PI/2)
      part(cylinder,metal,steel,.039,.036,0,.006,.081,.009,0,0,-.20)
      part(cylinder,metal,light,.059,.074,0,.007,.04,.007,0,0,PI/2)
      oval(black,.083,.074,0,.019,.025,.015)
      part(cylinder,metal,brass,.099,.074,0,.012,.007,.012,0,0,PI/2)
    })

    // Curled toes wrap across the grip. Respect the player's own coat.
    const fur=0xffffff,shade=0xcfcfcf
    const wrist=group(grip)
    pieces(wrist,({oval,part})=>{
      oval(fur,-.136,-.059,.071,.185,.062,.066,0,.34,.47,coat)
      oval(fur,-.049,-.001,.004,.066,.071,.079,0,0,.16,coat)
      for(let i=0;i<4;i++){
        const a=i-1.5,curve=1-.074*a*a
        oval(shade,.006,.035*curve,a*.033,.043*curve,.024,.020,0,.07*a,-.49,coat)
        oval(fur,.004,.044*curve,a*.033,.045*curve,.027,.018,0,.07*a,-.49,coat)
      }
      oval(fur,.004,-.035,.025,.033,.022,.031,0,0,.37,coat)
      // Braided cuff with gold edges, a fastening button and an enamel inset.
      for(const [t,r,h,c] of [[0,.068,.031,0x8c2d1e],[-.012,.069,.005,brass],[.012,.069,.005,light],[0,.069,.014,red]])
        part(cylinder,satin,c,-.117+t*.84,-.049+t*.45,.063-t*.30,r,h,r,0,.34,-1.10)
      oval(brass,-.094,-.045,.127,.023,.022,.01,0,.18,0,metal)
      oval(jade,-.092,-.043,.132,.016,.015,.009,0,.18,0,satin)
      oval(light,-.091,-.04,.14,.005,.004,.002,0,0,0,metal)
    })
    const paw=wrist.children.find(m=>m.material===coat)
    const tone=Array.from({length:paw.count},(_,i)=>paw.instanceColor.getX(i))
    let current=null
    function recolour(){
      const home=game.profile19,custom=home?.decor?.[4]
      const hex=home&&!home.pet?0x436276:game.petObj10?0xe9ba80:
        /^[0-9a-f]{6}$/i.test(custom||'')?parseInt(custom,16):home?
        [0xfffaf0,0xed9c48,0x3e3c48,0xa6a8ae][home.coat]:
        [0xfffaf5,0xf6a455,0x8594ab][game.data?.skin]
      if(current===hex)return
      current=hex
      tone.forEach((amount,i)=>paw.setColorAt(i,color.setHex(hex??0xfffaf5).multiplyScalar(amount)))
      paw.instanceColor.needsUpdate=true
    }

    // Sections of a single tapered load curve. Every guide travels with its
    // section, so changes in line tension move the line and the blank together.
    const sections=20, length=1.86, ferrules=[3,8,12,15,18,20]
    const blank=instances(grip,new T.CylinderGeometry(.958,1,1,12),satin,sections)
    const bands=instances(grip,cylinder,metal,ferrules.length*2)
    const guides=instances(grip,wire,metal,ferrules.length)
    const feet=instances(grip,thin,metal,ferrules.length)
    const cord=instances(world,new T.CylinderGeometry(.96,1,1,5),matte,24)
    const points=Array.from({length:sections+1},()=>v())
    const eyes=ferrules.map(()=>v())
    for(let i=0;i<sections;i++)blank.setColorAt(i,color.setHex(i<4?0x114a50:carbon))
    for(let i=0;i<ferrules.length;i++){
      bands.setColorAt(i*2,color.setHex(brass))
      bands.setColorAt(i*2+1,color.setHex(light))
      guides.setColorAt(i,color.setHex(ice))
      feet.setColorAt(i,color.setHex(steel))
    }
    for(let i=0;i<cord.count;i++)cord.setColorAt(i,color.setHex(i<6?0x9ee2d1:0xd4e8de))
    const spoolEnd=v(),prev=v(),next=v(),middle=v(),hook=v(),top=v(),bottom=v()
    function link(mesh,i,a,b,r,extra=0){
      ref.position.copy(a).lerp(b,.5)
      dir.subVectors(b,a)
      ref.scale.set(r,max(.0001,dir.length()+extra),r)
      ref.quaternion.setFromUnitVectors(up,dir.normalize())
      ref.updateMatrix()
      mesh.setMatrixAt(i,ref.matrix)
    }
    function bend(load,side){
      let ring=0
      for(let i=0;i<=sections;i++){
        const t=i/sections, flex=t*t*(.43+.57*t)
        const pos=points[i].set(side*flex,-load*flex,-.314-t*(length-.314)+.36*load*load*t*t*t)
        if(!i)continue
        const radius=.014-.0099*t
        link(blank,i-1,points[i-1],pos,radius,.001)
        if(i!==ferrules[ring])continue
        const r=.025-.015*t
        const center=eyes[ring].copy(pos)
        center.y-=radius+r+.003
        link(feet,ring,pos,middle.copy(center).addScaledVector(up,r),.003)
        dir.subVectors(pos,points[i-1]).normalize()
        ref.position.copy(center)
        ref.scale.setScalar(r)
        ref.quaternion.setFromUnitVectors(forward,dir)
        ref.updateMatrix()
        guides.setMatrixAt(ring,ref.matrix)
        for(let j=0;j<2;j++){
          ref.position.copy(pos).addScaledVector(dir,j?-.024:-.011)
          ref.scale.set(radius+.002,j?.004:.019,radius+.002)
          ref.quaternion.setFromUnitVectors(up,dir)
          ref.updateMatrix()
          bands.setMatrixAt(ring*2+j,ref.matrix)
        }
        ring++
      }
      for(const o of [blank,bands,guides,feet])o.instanceMatrix.needsUpdate=true
    }

    // A fine, high-visibility quill with a balsa body, metal eye and split shot.
    pieces(tackle,({oval})=>{
      oval(0xf8e6bf,0,0,0,.034,.086,.034,0,0,0,satin)
      oval(0xde3921,0,.035,0,.032,.061,.032,0,0,0,satin)
      oval(black,0,-.036,0,.033,.06,.033,0,0,0,satin)
    })
    const stem=group(tackle)
    stem.rotation.x=PI/2
    pieces(stem,({lathe})=>{
      lathe(black,-.063,.009,.368,0,0,satin)
      for(let i=0;i<6;i++)lathe([light,red,black,0xfaff93,black,0xff461a][i],-.096-.029*i,.011,.025,0,0,matte)
      lathe(0xff632c,-.271,.011,.045,0,0,matte)
    })
    pieces(lure,({part,oval})=>{
      part(wire,metal,steel,0,0,0,.013,.015,.013)
      oval(0xda682e,.007,-.009,0,.013,.013,.009)
      oval(brass,0,.034,0,.006,.011,.006,0,0,0,metal)
    })
    function thread(p,stage,u,force,t,cam){
      grip.updateWorldMatrix(true,false)
      spoolEnd.set(.049*cos(bail.rotation.z),-.085+.049*sin(bail.rotation.z),-.193).applyMatrix4(grip.matrixWorld)
      let n=0
      for(const eye of eyes){
        eye.applyMatrix4(grip.matrixWorld)
        link(cord,n++,spoolEnd,eye,.00145)
        spoolEnd.copy(eye)
      }
      const tip=spoolEnd
      const suspended=stage==='aim'||stage==='inspect'||stage==='bait'
      const casting=stage==='cast'
      const a=suspended?1:casting?1-u:0
      p.hook.getWorldPosition(hook)
      if(a){
        next.set(.038*sin(2.4*t),-.78,.024*cos(2*t)).multiplyScalar(grip.scale.x).add(tip)
        next.y=max(-.13,next.y)
        hook.lerp(next,a)
        if(casting)hook.y+=.17*sin(PI*u)
      }
      lure.visible=a>.18
      lure.position.copy(hook)
      const taut=stage==='fight'||stage==='lift'||stage==='land'||casting
      dir.copy(up)
      if(taut)dir.subVectors(tip,hook).normalize()
      const length=min(.39*(1-a*(1-.67*grip.scale.x)),tip.distanceTo(hook)*.52)
      const size=min(1,length/.39)
      tackle.scale.setScalar(max(.001,size))
      tackle.position.copy(hook).addScaledVector(dir,length)
      tackle.position.y+=taut?0:.013*sin(t*4)
      tackle.quaternion.setFromUnitVectors(up,dir)
      top.copy(tackle.position).addScaledVector(dir,.293*size)
      bottom.copy(tackle.position).addScaledVector(dir,-.12*size)
      link(cord,n++,hook,bottom,.0019)
      const sag=stage==='fight'?.29*(1-force)**2:casting?.09:stage==='wait'?.049:.012
      prev.copy(tip)
      for(let i=1;i<=12;i++){
        const q=i/12
        next.copy(tip).lerp(top,q)
        next.y-=sag*4*q*(1-q)
        if(p.fight?.run)next.z+=.025*force*sin(t*28)*sin(q*PI)
        link(cord,n++,prev,next,.00108*max(1,prev.distanceTo(cam.position)))
        prev.copy(next)
      }
      cord.count=n
      cord.instanceMatrix.needsUpdate=true
    }
    return {world,grip,view,crank,bail,spool,bend,thread,recolour}
  }

  game.rod22=(p,cam,dt)=>{
    if(!p?.rod||!p.hook||!cam)return
    kit??=build()
    kit.recolour()
    const {world,view,grip,crank,bail,spool,bend,thread}=kit
    const t=game.clock,stage=p.stage,f=p.fight
    const u=clamp((t-p.t)/max(.001,p.next-p.t)),phase=u*u*(3-2*u)
    const force=f?.tension??0
    const charge=p.chargeAt==null?0:1-Math.abs(1-((t-p.chargeAt)/1.38)%2)
    const snap=stage==='cast'?sin(min(1,u*1.9)*PI):0
    const strike=f?sin(min(1,f.age*2.2)*PI):0
    const lift=stage==='lift'?phase:stage==='land'?1:0
    const tilt=stage==='aim'?.03+.14*charge:stage==='bite'?-.034*Math.abs(sin(10*t)):0
    const lane=p.lane??0
    const offset=stage==='aim'?lane:f?(p.lean??0):stage==='cast'?lane*(1-phase):0
    const reel=p.reel22??={spin:0,angle:0}
    const step=max(0,min(.16,dt??game.dt8??0))
    reel.angle+=(offset-reel.angle)*(1-Math.exp(-step*14))
    reel.spin+=step*(f?(f.held?10:f.run?-4:-1):stage==='lift'?6:0)
    crank.rotation.x=reel.spin+.77
    bail.rotation.z=reel.spin*3.2+.3
    spool.position.z=.008*sin(reel.spin)
    const tan=1/cam.projectionMatrix.elements[5],ratio=cam.aspect||innerWidth/innerHeight
    const narrow=ratio<.87, height=.518*tan
    const size=min(1,height/.295,ratio*.87+.21)
    const tug=f?.run?.035*sin(19*t):0
    view.position.copy(cam.position)
    view.quaternion.copy(cam.quaternion)
    grip.scale.setScalar(size)
    grip.position.set(-height*min(1.04,ratio*(narrow?.56:.52))+.011*reel.angle,
      height*(narrow?-.28:-.51)+.004*sin(2.8*t)+.035*(strike+lift)-.022*snap,
      -.518+.036*charge-.063*snap)
    grip.rotation.set((narrow?.29:.32)+tilt-.218*snap+.205*strike+.21*force+.135*lift+tug+.005*cos(1.8*t),
      -.068*min(1,ratio)-.19*reel.angle*min(1,ratio*1.4)-.005*sin(1.8*t),-.07+.086*reel.angle,'YXZ')
    bend(.021+.56*force+.093*snap+.055*strike+.045*lift+tug,f?.dir*force*.12||0)
    thread(p,stage,phase,force,t,cam)
    const hidden=[p.rod,p.line,p.float]
    if(stage==='aim'||stage==='inspect'||stage==='bait'||(stage==='cast'&&phase<.82))hidden.push(p.hook)
    const visible=hidden.filter(o=>o?.visible)
    for(const o of visible)o.visible=false
    game.scene.add(world)
    return ()=>{
      world.removeFromParent()
      for(const o of visible)o.visible=true
    }
  }
}
