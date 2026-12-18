export function registerJinji(game){
  game.buildJinji13=()=>{
    const {box:B,egg:E,cyl:C,T,night,phase}=game
    const {sin,cos,PI}=Math, dusk=phase===2
    const warm=night?0xffc272:dusk?0xffcc90:0xffefd2
    const skyColors=[[0xffc598,0xf4a4a3,0x9db8e1],[0xffe1ae,0xa5deeb,0x63b6e9],[0xffcc7a,0xff8e70,0x8c7db0],[0x985f82,0x554e81,0x293b69]][phase]
    const glow=o=>{if(night)o.material=game.glow20;return o}
    // Only the lake vista uses a backdrop. Ordinary cameras see open sky.
    const sky=game.makeObj13(()=>{
      for(let i=0;i<45;i++){
        const u=Math.min(i/22,1.99),j=Math.floor(u)
        const color=new T.Color(skyColors[j]).lerp(new T.Color(skyColors[j+1]),u-j).getHex()
        B(color,68,i*.56-.33,-128,235,.568,.1)
      }
      glow(E(night?0xfff7ce:0xfff2aa,65,night?10.6:8.4,-126,5.08,4.87,.31))
      for(let i=0;i<34;i++){
        const x=-5+i*5.23,y=3+sin(i*8)*1.1
        E(night?0x554c70:dusk?0xec9f8a:0xa9bfcc,x,y-2,-125,13,4+y*.85,2)
        E(night?0x9599c7:dusk?0xffcd99:0xfff5de,x,6.7+6*sin(i*3.79),-125.2,2+i%7,.14+i%3*.13,.34)
        if(night)glow(E(0xffedc3,x,10+6*cos(i*7),-125,.136,.14,.14))
      }
    })
    game.batch(sky)
    sky.children.forEach(o=>o.castShadow=o.receiveShadow=false)
    sky.visible=false
    game.motions.push(()=>{sky.visible=game.northVista12()})
    const glass=night?[0x314468,0x384e7c,0x555172]:dusk?[0x786e83,0x847987,0x997785]:[0x59829c,0x728fa1,0x83a4b7]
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
