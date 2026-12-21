export function registerJinji(game){
  // Low-relief outer shoreline, in fixed world space. The front of each bank
  // faces local +Z. A low shelf carries the city, then rises into two ridges.
  function distantShore(index,x,z,length,turn,glass,rim,warm){
    const {T,box:B,mesh,night,season}=game
    const {sin,cos,PI}=Math
    const key='hills22/'+index
    let seed=5029+7717*index
    const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
    const trees=[
      [0x35584c,0x567856,0x729164],[0x2c5142,0x48684e,0x588058],
      [0x46594b,0x8b784f,0xab8048],[0x455856,0x627571,0x8b9994]
    ][season]
    const crag=game.geo.riverTree22??=new T.SphereGeometry(.5,6,4)
    if(!game.geo[key]){
      const cols=124,rows=10,g=new T.PlaneGeometry(1,1,cols,rows)
      const p=g.attributes.position
      for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
        const offset=j*(cols+1)+i
        const u=(i/cols-.5)*(length+44),v=rows-j
        const a=u+index*54
        const folds=sin(a*.117+v*.487)*.96+.47*cos(a*.249-v*.214)+.22*sin(a*.8)+.16*cos(a*2.8)
        const distance=[0,.76,2,11,15,19,26,38,51,64,77][v]
        const ridge=[0,.26,.43,.28,2.4,4,2.3,6.4,9.3,6,0][v]
        const h=v===0||v===rows?-1:ridge*(1+folds*.31+.29*sin(a*.072+v*.2))
        p.setXYZ(offset,u,h,-distance+.49*sin(a*.41+v)+.19*folds)
      }
      g.computeVertexNormals()
      game.geo[key]=g
    }
    const strip=game.makeObj13(()=>{
      mesh(game.geo[key],season===3?0x61767a:0x415e55,0,0,0,1,1,1)
      // Crowns are attached to the toe of the bank. Uneven clumps leave
      // sight lines to the lower facades instead of forming a continuous wall.
      for(let i=0;i<length/2;i++){
        const a=i*2-length/2+random(),b=-1-random()*.62
        const h=.79+random()**2*1.66+.29*sin(i*.49)
        mesh(crag,trees[i%2],a,h*.41,b,3+random()*2.4,h,2+random(),.17*sin(i),i)
        if(i%3)mesh(crag,trees[1+i%2],a+.49,h*.8,b-.15,2+random(),h*.77,2,.21*cos(i),i)
      }
      const ellipse=game.geo.ovalTower22??=new T.CylinderGeometry(.41,.5,1,10,1)
      for(let a=-length*.49,lot=0;a<length*.49;lot++){
        const w=2.12+2.1*random()
        a+=w+.7+random()*1.8
        if(index===0&&(Math.abs(x+a-50)<7||Math.abs(x+a-37)<4.4))continue
        // Leave stretches of unbuilt headland between the separate clusters.
        const skyline=.5+.5*sin(.129*a+index*2.7)
        if(skyline<.18&&index)continue
        const b=-4.6-random()*3.8,d=w*.83
        const h=2.2+1.17*random()+skyline*(1.4+random()**2*(index===0?8:12))
        const trim=night?0x647287:0xa8bbbc,tone=glass[lot%3],accent=glass[(lot+1)%3]
        const light=o=>{if(night)o.material=game.glow20}
        if(lot%4===0){
          mesh(ellipse,tone,a,h/2,b,w,h,d)
          mesh(ellipse,trim,a,h,b,w*.856,.136,d*.856)
          for(let floor=1;floor<h;floor+=1.33){
            const scale=1.039-.18*floor/h
            mesh(ellipse,accent,a,floor,b,w*scale,.126,d*scale)
          }
        }else{
          // Shear core, stepped penthouse and projecting floor slabs.
          B(tone,a,h/2,b,w,h,d)
          B(trim,a-w*.34,h*.516,b+.024,w*.118,h*1.03,d+.116)
          B(accent,a+w*.124,h+.23,b,w*.53,.51,d*.76)
          B(trim,a,h-.03,b,w+.1,.131,d+.16)
          if(h>6)B(trim,a+w*.39,h*.495,b,.086,h*.989,d+.071)
          for(let floor=1;floor<h-.17;floor+=.94){
            const litChance=random()
            const lit=(night||game.phase===2)&&litChance<.45
            const u=lit?.47:.81
            const band=B(lit?warm:trim,a+w*(.5-u/2),floor,b+d/2+.027,w*u,.129,.056)
            if(lit)light(band)
          }
          if(h>8){
            B(trim,a,h+.96,b,.041,1.12,.041)
            light(B(rim,a,h+1.54,b,.089,.076,.089))
          }
        }
      }
    })
    strip.position.set(x,0,z)
    if(index<2)strip.userData.coastBackdrop23=true
    strip.rotation.y=turn
    game.batch(strip)
    for(const o of strip.children)o.castShadow=o.receiveShadow=false
  }
  game.buildJinji13=()=>{
    const {box:B,egg:E,cyl:C,T,night,phase}=game
    const {sin,cos,PI}=Math, dusk=phase===2
    const warm=night?0xffc272:dusk?0xffcc90:0xffefd2
    const glow=o=>{if(night)o.material=game.glow20;return o}
    game.buildWater22()
    const glass=night?[0x24374d,0x3e4c68,0x465475]:dusk?[0x5e6272,0x8b7b76,0x756a7c]:[0x3f6475,0x698698,0x90abb3]
    const rim=night?0xffb15c:dusk?0xffce97:0xd1e4e5
    distantShore(0,84,-114.5,158,0,glass,rim,warm)
    distantShore(1,163,-35,159,-PI/2,glass,rim,warm)
    distantShore(2,84,44,158,PI,glass,rim,warm)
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
    // Hull sections narrow into an upturned bow, leaving the keel submerged.
    if(!game.geo.hull22){
      const g=new T.BoxGeometry(1,1,1,1,1,14),p=g.attributes.position
      for(let i=0;i<p.count;i++){
        const z=p.getZ(i)*2,deck=p.getY(i)+.5
        const beam=(.52+.48*deck)*(.99-.87*z*z+.04*z)
        p.setXYZ(i,p.getX(i)*beam,p.getY(i)+.32*z**4,z*(.43+.07*deck))
      }
      g.computeVertexNormals()
      game.geo.hull22=g
    }
    const hull=(c,y,w,h,d)=>game.mesh(game.geo.hull22,c,0,y,0,w,h,d)
    const sails=[]
    // Three north-lake tacks and the two small harbour boats. Routes stay
    // beyond the longest cast, clear of the pavilion, lily beds and dock.
    const tacks=[
      [31,-80,8.7,0xe97149],[48,-87,9.1,0x2c8484],[65,-94,9.1,0xe8ad44],
      [27,-20.5,6.9,0xe47746],[20,15.7,5.7,0x438e9c]
    ]
    for(const [,,,paint] of tacks){
      const boat=game.makeObj13(()=>{
        hull(0x264358,.01,1.15,.58,3.71)
        hull(0xffefd6,.23,1.21,.28,3.78)
        hull(paint,.35,1.245,.073,3.81)
        B(0x50727f,0,.413,-.26,.71,.132,1.04)
        B(0xfff1d6,0,.522,-.24,.52,.091,.71)
        C(0x553924,0,2.09,0,.058,3.57)
        B(paint,0,3.75,.29,.037,.18,.58)
        if(night)glow(E(warm,0,3.94,0,.12,.12,.12))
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
    for(const [x,z] of [[16.5,-29],[30,-66]]){
      const boat=game.makeObj13(()=>{
        hull(0x472b20,-.028,1.43,.47,4.35)
        hull(0x985e39,.167,1.46,.115,4.4)
        for(const side of [-1,1]){
          B(0x68402a,0,.27,side*1.22,.94,.09,.19)
          B(0x4d2d1a,side*.61,.427,0,.055,.38,1.91)
          for(const end of [-1,1])B(0xce8960,side*.615,.494,end*.91,.065,.561,.071)
        }
        for(let i=-4;i<=4;i++){
          const a=i*.338
          B(i%2?0x2d3a3f:0x364349,.631*sin(a),.57+.631*cos(a),0,.234,.063,1.97,0,-a)
          for(const s of [-1,1])B(0x986042,.63*sin(a),.57+.63*cos(a),s*.994,.227,.063,.036,0,-a)
        }
        B(0x703d2d,.37,.407,1.22,2.73,.064,.072,0,-.32)
        B(0x986246,1.72,-.053,1.22,.53,.086,.216,0,-.32)
        B(0x573b2b,0,.56,-1.58,.037,.736,.037)
        B(0x573b2b,0,.917,-1.72,.049,.057,.38)
        glow(E(warm,0,.726,-1.875,.218,.281,.218))
      })
      game.batch(boat)
      game.motions.push(()=>{boat.position.set(x,-.11+.045*sin(game.clock*1.7+x),z);boat.rotation.y=.42*sin(x)+.04*sin(game.clock)})
    }
    game.motions.push(()=>{
      const t=game.clock
      const lake=game.wide11||game.northVista12()||game.E13.props?.type==="fish"||game.cat.position.z < -35||game.E13.props?.id==='pier19'
      swifts.visible=lake&&!night
      if(swifts.visible)swifts.position.set(48+17*sin(t*.108),5.9+1.4*cos(.31*t),-92+4*cos(t*.108))
      gate.visible=lake
      sails.forEach((g,i)=>{
        g.visible=i>=3||lake
        if(!g.visible)return
        const u=t*.098+i*.55, [x,z,run]=tacks[i]
        g.position.set(x+run*sin(u),-.195+.032*sin(2*t+i),z+1.15*cos(u))
        g.rotation.set(.018*sin(t*2),Math.atan2(run*cos(u),-1.15*sin(u)),.021*cos(t*2.2+i))
      })
    })
  }
}
