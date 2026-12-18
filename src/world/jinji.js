export function registerJinji(game){
  let plane,painting
  // Two cached watercolour washes. The lake remains geometry and reflections
  // move independently, so a moving camera never scrolls a screen overlay.
  function paint(phase){
    if(!game.r.isWebGLRenderer)return
    if(painting?.phase===phase)return painting
    const {T}=game,night=phase===3,dusk=phase===2
    let seed=1727
    const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
    function sheet(width,height){
      const el=document.createElement('canvas')
      el.width=width;el.height=height
      return el.getContext('2d')
    }
    const c=sheet(2048,512),w=sheet(1536,512)
    if(!c?.ellipse||!w?.ellipse)return
    function gradient(ctx,colors){
      const {width,height}=ctx.canvas,g=ctx.createLinearGradient(0,0,0,height)
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
      ctx.fillStyle=g;ctx.fillRect(0,0,width,height)
    }
    function dab(ctx,x,y,rx,ry,fill){
      ctx.fillStyle=fill;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill()
    }
    gradient(c,[
      ['#528bcb','#91c4ef','#f3c5ba','#ffe2a6'],
      ['#095baf','#147ad2','#40b6f2','#d7fbff'],
      ['#354377','#835991','#fa8270','#ffda79'],
      ['#081430','#132c54','#3b447e','#a97591']
    ][phase])
    if(night)for(let i=0;i<350;i++)dab(c,rnd()*2048,120+rnd()*365,.4+rnd()*.7,.75,'#fff9cfd9')
    // The backing plane spans x=-48..208 and reaches y=64.
    const sx=(65+48)*8,sy=512-(night?12:dusk?7.8:12.4)*8
    const halo=c.createRadialGradient(sx,sy,9,sx,sy,85)
    halo.addColorStop(0,night?'#fff4c796':'#fff9bcce')
    halo.addColorStop(1,'#ffe2ac00')
    dab(c,sx,sy,86,86,halo)
    dab(c,sx,sy,night?12:17,night?12:17,'#fffad6')
    const cloud=night?['#364178','#515991','#7775a6']:dusk?['#d97885','#ffb78c','#ffe2a4']:['#9bdaf8','#dcf8ff','#fffef5']
    // Wind-sheared cumulus, shadowed bases and broken sunlit edges.
    for(let i=0;i<32;i++){
      const x=i*65+rnd()*24,y=307+rnd()*155
      if(Math.abs(x-sx)<45&&Math.abs(y-sy)<42)continue
      const s=.28+rnd()*.79
      c.save();c.translate(x,y);c.scale(s,s)
      for(let k=0;k<11;k++){
        const off=k*10-52,h=(9+rnd()*22)*(1-Math.abs(off)/66)
        dab(c,off,-h*.54,17,h,cloud[0])
        dab(c,off,-h*.93,15,h*.8,cloud[1])
        for(let j=0;j<7;j++)dab(c,off+(rnd()-.5)*17,-h*(1.21+rnd()*.55),4+rnd()*8,2+rnd()*4,cloud[2])
      }
      for(let j=0;j<13;j++)dab(c,rnd()*170-85,rnd()*8,2+rnd()*24,.38+rnd()*1.3,cloud[j%2+1])
      c.restore()
    }
    const mountains=night?['#49436d','#28365b']:dusk?['#ba7390','#876983']:['#72bed6','#5ca8a4']
    for(let i=0;i<2;i++){
      c.fillStyle=mountains[i];c.beginPath();c.moveTo(0,512)
      for(let x=0;x<=2048;x+=2){
        const y=474+i*19+13*Math.sin(x*.027+i)+6*Math.cos(x*.064)+2*rnd()
        c.lineTo(x,y)
      }
      c.lineTo(2048,512);c.fill()
    }
    gradient(w,[
      ['#f7c7aa','#83bbd2','#50aabb','#89c6ce'],
      ['#85d5ed','#218dcc','#289fbd','#64d7cd'],
      ['#f4af80','#bb8c95','#788eba','#68a4ac'],
      ['#685686','#344677','#1a426c','#325882']
    ][phase])
    for(let i=0;i<5100;i++){
      const x=rnd()*1536,y=rnd()*512
      dab(w,x,y,.8+rnd()*19,.36+rnd()*1.3,i%3?'#07569520':'#e2ffff52')
    }
    for(let i=0;i<200;i++){
      const y=rnd()*375
      dab(w,(65-5)*9.6+(rnd()-.5)*(19+y*.29),y,.8+rnd()*9,.46+rnd()*1.27,dusk?'#fff6a2b0':'#fffde791')
    }
    // Feather the near edge into the shared community water.
    w.globalCompositeOperation='destination-in'
    const fade=w.createLinearGradient(0,0,0,512)
    fade.addColorStop(0,'#fff');fade.addColorStop(.58,'#fff');fade.addColorStop(1,'#fff0')
    w.fillStyle=fade;w.fillRect(0,0,1536,512)
    function mat(ctx,transparent){
      const map=new T.Texture(ctx.canvas)
      map.colorSpace='srgb';map.needsUpdate=true
      return new T.MeshBasicMaterial({map,transparent,depthWrite:!transparent,fog:false})
    }
    if(painting)for(const old of [painting.sky,painting.water]){old.map.dispose();old.dispose()}
    plane??=new T.PlaneGeometry()
    return painting={phase,sky:mat(c,false),water:mat(w,true)}
  }
  game.buildJinji13=()=>{
    const {box:B,egg:E,cyl:C,T,night,phase}=game
    const {sin,cos,PI}=Math, dusk=phase===2
    const warm=night?0xffc272:dusk?0xffcc90:0xffefd2
    const skyColors=[[0xffc598,0xf4a4a3,0x9db8e1],[0xd1fbff,0x4cbafa,0x0d72d7],[0xffcc7a,0xff8e70,0x8c7db0],[0x985f82,0x554e81,0x293b69]][phase]
    const glow=o=>{if(night)o.material=game.glow20;return o}
    // Only the lake vista uses a backdrop. Ordinary cameras see open sky.
    const art=paint(phase)
    const sky=game.makeObj13(()=>{
      if(art){
        const backdrop=new T.Mesh(plane,art.sky)
        backdrop.position.set(80,31.8,-128)
        backdrop.scale.set(256,64,1)
        game.holder.add(backdrop)
        return
      }
      for(let i=0;i<45;i++){
        const u=Math.min(i/10,1.99),j=Math.floor(u)
        const color=new T.Color(skyColors[j]).lerp(new T.Color(skyColors[j+1]),u-j).getHex()
        B(color,68,i*1.14-.33,-128,235,1.16,.1)
      }
      glow(E(night?0xfff7ce:0xfff2aa,65,night?10.6:8.4,-126,5.08,4.87,.31))
      for(let i=0;i<34;i++){
        const x=-5+i*5.23,y=3+sin(i*8)*1.1
        E(night?0x554c70:dusk?0xec9f8a:0xa9bfcc,x,y-2,-125,13,4+y*.85,2)
        const yCloud=11+6*sin(i*3.79)
        E(night?0x515991:dusk?0xffcd99:0xd8f5fe,x,yCloud,-125.2,3+i%7,.24+i%3*.13,.34)
        if(i%3===1)for(let j=-2;j<=2;j++){
          const h=2.24-j*j*.36
          E(night?0x676696:dusk?0xffd9aa:0xfffefd,x+j*1.04,yCloud+h*.41,-125.3,2.23,h,.46)
        }
        if(night)glow(E(0xffedc3,x,10+6*cos(i*7),-125,.136,.14,.14))
      }
    })
    game.batch(sky)
    sky.children.forEach(o=>o.castShadow=o.receiveShadow=false)
    if(art){
      const surface=new T.Mesh(plane,art.water)
      surface.rotation.x=-PI/2
      surface.scale.set(160,65,1)
      surface.position.set(85,-.26,-82.5)
      surface.userData.dynamic=true
      game.world.add(surface)
    }else{
      const palette=[0x88bed5,0x399dca,0x9b95b1,0x314b7b]
      const near=[0x8cbecb,0x39a8bb,0x83aabe,0x3f648c]
      for(let i=0;i<20;i++){
        const tint=new T.Color(palette[phase]).lerp(new T.Color(near[phase]),i/19)
        B(tint.getHex(),85,-.262,-113.375+i*3.25,160,.006,3.26)
      }
    }
    sky.visible=false
    game.motions.push(()=>{sky.visible=game.northVista12()})
    const glass=night?[0x314468,0x384e7c,0x555172]:dusk?[0x786e83,0x847987,0x997785]:[0x42799c,0x6297ad,0x83b4ca]
    const rim=night?0xffb15c:dusk?0xffce97:0xd1e4e5
    // Keep the shoreline in the district's regular spatial batches.
    B(0x658478,84,-.07,-118,158,.5,7)
    for(let i=0;i<47;i++){
      const x=7+i*3.34,z=-117.3-(i%3)*1.23
      E(i%2?0x57765b:0x43695c,x,.49,-115,3.66,1.15+.32*cos(i*7),1.41)
      if(Math.abs(x-50)<5.85||Math.abs(x-37)<2.8)continue
      const h=Math.abs(x-65)<4?2:1.9+(i*7%9)*.76
      B(glass[i%3],x,h/2,z,2.67,h,3)
      B(rim,x,h,z,2.72,.16,3)
      if(i%3!==0)B(i%2?glass[0]:rim,x-.93,h*.5,z+1.55,.14,h,.075)
      if(i%5===0)C(rim,x+.78,h+.74,z,.065,1.52)
      for(let y=1;y<h;y+=1.07){
        const lit=(night||dusk)&&(i+Math.floor(y))%3
        const window=B(lit?warm:0x8eabb6,x,y,z+1.52,2.26,.112,.055)
        if(lit)glow(window)
      }
      if(i%2===0)B(glass[(i+1)%3],x,h+.37,z,1.8,.7,1.5)
    }
    const outer=t=>4.18+.24*sin(t*PI)-.56*t*t
    const inner=t=>t<.87?1.94*Math.sqrt(1-(t/.87)**4):.02
    // Bend a single indexed box per pier or light strip, rather than stacking blocks.
    function profile(sign,band){
      const key='jinji14:'+sign+':'+band
      if(game.geo[key])return game.geo[key]
      const geo=new T.BoxGeometry(1,14,1,1,48,1),p=geo.attributes.position
      for(let k=0;k<p.count;k++){
        const t=p.getY(k)/14+.5,u=p.getX(k)
        const x=band===0?sign*(outer(t)+inner(t))/2+u*(outer(t)-inner(t)):
          sign*(band===1?inner(t):outer(t))+.095*u
        p.setX(k,x)
      }
      geo.computeVertexNormals()
      return game.geo[key]=geo
    }
    const gate=game.makeObj13(()=>{
      for(const sign of [-1,1]){
        game.mesh(profile(sign,0),glass[0],0,7,0,1,1,2.28)
        for(const band of [1,2])glow(game.mesh(profile(sign,band),rim,0,7,1.2,1,1,.1))
        for(let j=0;j<24;j++){
          const t=(j+.5)/24
          B(j%5?glass[2]:rim,sign*(outer(t)+inner(t))/2,t*14,1.15,outer(t)-inner(t)-.07,j%5?.36:.08,.064)
        }
        for(let k=0;k<8;k++){
          const x=.22+k*.45,h=14.12+.68*sin(k*.42)
          B(glass[1],sign*x,14.01+(h-14)/2,0,.45,h-13.94,2.22)
          glow(B(rim,sign*x,h,0,.45,.083,2.24))
          if(k>=5)B(0xc4d2cb,sign*x,h/2,1.25,.043,h,.053)
        }
      }
    })
    gate.position.set(50,0,-118)
    game.batch(gate)
    for(let j=0;j<6;j++){
      const w=3.32-.39*j,y=j*2.27
      B(glass[1],37,y+1.13,-118,w,2.28,w)
      glow(B(rim,37,y+2.25,-118,w,.092,w))
      for(let k=-1;k<=1;k++)B(0xc4d6d4,37+k*w*.41,y+1.13,-117.99+w/2,.072,2.28,.064)
    }
    C(rim,37,14.44,-118,.078,1.89)
    glow(E(warm,37,15.4,-118,.17,.17,.17))
    // Broken strokes follow the north-facing facade across the lake.
    for(const [x,length,tint] of [[22,7,glass[1]],[37,16,glass[1]],[47,18,glass[0]],[53,17,glass[1]],[65,25,warm],[77,9,glass[2]],[104,10,glass[2]]]){
      for(let j=0;j<length*2;j++){
        const t=j/(2*length)
        const stroke=B(j%5?tint:rim,x+sin(j*2)*(.28+t),-.252,-114+j*.5,(1-t)*(2.53+cos(j*7))+.27,.012,.13+.068*cos(j*2))
        if(j%6===0)glow(stroke)
      }
    }
    const ripples=[]
    for(let j=0;j<2;j++){
      const g=game.makeObj13(()=>{
        for(let i=0;i<85;i++){
          const x=11+(i*23.63+j*4)%113,z=-71-(i*7.3+j*6)%43
          B(i%5?(night?0x6782af:0x98cdd4):warm,x,-.242+j*.006,z,.52+i%5*.25,.008,.068)
        }
      })
      game.batch(g);g.children.forEach(o=>o.castShadow=false)
      ripples.push(g)
    }
    const swifts=game.makeObj13(()=>{
      for(let i=0;i<4;i++){
        const x=i*1.14,y=.43*Math.sin(i*2),size=.52+.19*cos(i)
        for(const side of [-1,1]){
          B(0x344764,x+side*size*.21,y,-i*.41,size*.52,.051,.093,0,.49*side)
          B(0x344764,x+side*size*.64,y+.073,-i*.41,size*.48,.032,.046,0,-.14*side)
        }
      }
    })
    game.batch(swifts)
    const sails=[]
    for(let i=0;i<3;i++){
      const paint=[0xe97149,0x2c8484,0xe8ad44][i]
      const boat=game.makeObj13(()=>{
        E(0x395067,0,.016,0,1.12,.56,3.76)
        E(0xffedd4,0,.17,0,1.18,.43,3.71)
        E(paint,0,.27,0,.97,.31,3.29)
        C(0x553924,0,1.95,0,.068,3.8)
        B(paint,0,3.78,.29,.047,.23,.59)
        if(night)glow(E(warm,0,3.94,0,.12,.12,.12))
        for(const side of [-1,1]){
          B(night?0x8ea3c1:0xcfeddb,side*.78,-.02,.52,.084,.025,1.82,0,side*.24)
          B(night?0x6e91bc:0xa8dadd,side*.93,-.02,.92,.072,.021,1.29,0,side*.26)
        }
        for(const side of [-1,1]){
          const key='jinjiSail'+side
          if(!game.geo[key]){
            const geo=new T.BoxGeometry(.048,1,1,1,7,1),p=geo.attributes.position
            for(let k=0;k<p.count;k++){
              const u=p.getY(k)+.5
              p.setX(k,p.getX(k)+.15*sin(u*PI))
              p.setZ(k,side*(.08+.14*u)+(p.getZ(k)+side*.5)*(1-.97*u))
            }
            p.needsUpdate=true
            geo.computeVertexNormals()
            game.geo[key]=geo
          }
          const h=side===1?2.92:2.21
          game.mesh(game.geo[key],side===1?0xffefcf:paint,0,.5+h/2,0,1,h,side===1?1.48:1.15)
        }
      })
      game.batch(boat)
      sails.push(boat)
    }
    for(const [x,z] of [[17,-32],[32,-58]]){
      const boat=game.makeObj13(()=>{
        E(0x492d27,0,0,0,1.4,.56,4.3)
        B(0xb37d4f,0,.17,0,1.12,.12,3.24)
        for(let i=-3;i<=3;i++){
          const a=i*.42
          B(i%2?0x364852:0x52616b,.6*sin(a),.44+.6*cos(a),0,.28,.09,1.88,0,-a)
        }
        B(0x703d2d,0,.45,1.22,1.99,.065,.075,0,.12)
      })
      game.batch(boat)
      game.motions.push(()=>{boat.position.set(x,-.11+.045*sin(game.clock*1.7+x),z);boat.rotation.y=.42*sin(x)+.04*sin(game.clock)})
    }
    game.motions.push(()=>{
      const t=game.clock
      const lake=game.wide11||sky.visible||game.cat.position.z < -35||game.E13.props?.id==='pier19'
      swifts.visible=lake&&!night
      if(swifts.visible)swifts.position.set(48+17*sin(t*.108),5.9+1.4*cos(.31*t),-92+4*cos(t*.108))
      gate.visible=lake
      ripples.forEach(g=>g.visible=lake)
      sails.forEach(g=>g.visible=lake)
      if(!lake)return
      ripples.forEach((g,i)=>{g.position.z=.44*sin(t*1.22+i*PI);g.position.x=.23*cos(t*.92+i*PI)})
      sails.forEach((g,i)=>{
        const u=t*.098+i*.55
        g.position.set(31+i*17+9.1*sin(u),-.195+.032*sin(2*t+i),-76-i*7.7+1.15*cos(u))
        g.rotation.set(.018*sin(t*2),PI/2+.19*sin(u),.021*cos(t*2.2+i))
      })
    })
  }
}
