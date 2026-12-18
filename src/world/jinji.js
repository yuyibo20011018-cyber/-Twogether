export function registerJinji(game){
  game.buildJinji13=()=>{
    const {box:B,egg:E,cyl:C,T,night,phase}=game
    const {sin,cos,PI}=Math, dusk=phase===2
    const warm=night?0xffc272:dusk?0xffcc90:0xffefd2
    const skyColors=[[0xffc598,0xf4a4a3,0x9db8e1],[0xffe1ae,0xa5deeb,0x63b6e9],[0xffcc7a,0xff8e70,0x8c7db0],[0x985f82,0x554e81,0x293b69]][phase]
    // One instanced backdrop. Keep sky geometry out of ordinary street views.
    const sky=game.makeObj13(()=>{
      for(let i=0;i<45;i++){
        const u=Math.min(i/22,1.99),j=Math.floor(u)
        const color=new T.Color(skyColors[j]).lerp(new T.Color(skyColors[j+1]),u-j).getHex()
        B(color,59,i*.56-.33,-56,.1,.568,161)
      }
      E(night?0xfff7ce:0xfff2aa,57.6,night?10.6:7.7,-56,.36,4.7,5.08)
      // The remote shore continues behind the wheel in the northern panorama.
      for(let i=0;i<19;i++){
        const h=2+(i*5%11)*.48,z=-120+i*1.86
        B(night?0x484673:dusk?0xb17d81:0x8db0bf,54,h/2-.5,z,1.8,h,1.86)
        if(i%3===1)B(night?0xdec880:0xf8c7a3,53.08,h-1.2,z,.05,.1,1.5)
      }
      for(let i=0;i<31;i++){
        const z=-122+i*4.12,y=3+sin(i*8)*1.1
        E(night?0x554c70:dusk?0xec9f8a:0xa9bfcc,56.5,y-2,z,2,4+y*.85,11)
        E(night?0x9599c7:dusk?0xffcd99:0xfff5de,57,6.7+6*sin(i*3.79),z,.34,.14+i%3*.13,2+i%7)
        if(night)E(0xffedc3,56,10+6*cos(i*7),z,.136,.14,.14)
      }
    })
    game.batch(sky)
    sky.children.forEach(o=>o.castShadow=o.receiveShadow=false)
    sky.visible=false
    game.motions.push(()=>{sky.visible=game.northVista12()})
    const glass=night?[0x314468,0x384e7c,0x555172]:dusk?[0x786e83,0x847987,0x997785]:[0x59829c,0x728fa1,0x83a4b7]
    const rim=night?0xffb15c:dusk?0xffce97:0xd1e4e5
    B(0x658478,49,-.07,-48,7,.5,88)
    for(let i=0;i<27;i++){
      const z=-8-i*3.15,x=48.2+(i%3)*1.23
      for(let j=-1;j<=1;j++)E([0x57765b,0x43695c,0x829560][(j+i+1)%3],45.95,.49,z+j*1.04,1.49,.93+.34*cos(i*7+j),1.64)
      if(Math.abs(z+61)<5.4||Math.abs(z+73)<2.45)continue
      const h=Math.abs(z+50)<3?2:2.2+(i*7%9)*.66
      B(glass[i%3],x,h/2,z,3,h,2.56)
      B(rim,x,h,z,3,.18,2.61)
      for(let y=1;y<h;y+=.84)B((night||dusk)&&(i+Math.floor(y))%3?warm:0x8eabb6,x-1.52,y,z,.055,.105,2.27)
      if(i%2===0)B(glass[(i+1)%3],x,h+.37,z,1.8,.7,1.5)
    }
    // Twin curved glass piers, recessed arch, split roof and vertical fins.
    const gate=game.makeObj13(()=>{
      for(const sign of [-1,1]){
        for(let j=0;j<34;j++){
          const t=j/33,outer=4.18+.24*sin(t*PI)-.56*t*t
          const inner=t<.87?1.94*Math.sqrt(1-(t/.87)**4):.02
          const y=.22+j*.416,w=outer-inner
          B(glass[0],sign*(outer+inner)/2,y,0,w,.422,2.28)
          B(glass[2],sign*(outer+inner)/2,y,1.15,w,.335,.078)
          B(rim,sign*outer,y,1.18,.13,.43,.12)
          B(warm,sign*inner,y,1.18,.086,.43,.1)
          if(j%5===0)B(rim,sign*(outer+inner)/2,y+.19,1.21,w,.051,.04)
        }
        for(let k=0;k<8;k++){
          const x=.22+k*.45,h=14.12+.68*sin(k*.42)
          B(glass[1],sign*x,14.01+(h-14)/2,0,.45,h-13.94,2.22)
          B(rim,sign*x,h,0,.45,.083,2.24)
          if(k>=5)B(0xc4d2cb,sign*x,h/2,1.25,.043,h,.053)
        }
      }
    })
    gate.position.set(49,0,-61)
    gate.rotation.y=-1.16
    game.batch(gate)
    for(let j=0;j<6;j++){
      const w=3.32-.39*j,y=j*2.27
      B(glass[1],48.8,y+1.13,-73,w,2.28,w)
      B(rim,48.8,y+2.25,-73,w,.092,w)
      for(let k=-1;k<=1;k++)B(0xc4d6d4,48.79-w/2,y+1.13,-73+k*w*.41,.064,2.28,.072)
    }
    C(rim,48.8,14.44,-73,.078,1.89)
    E(warm,48.8,15.4,-73,.17,.17,.17)
    // Mirror the shoreline in short, broken strokes, not a second render pass.
    for(const [z,length,tint] of [[-73,12,glass[1]],[-63,15,glass[0]],[-59,13,glass[1]],[-51,16,warm],[-41,7,glass[2]],[-29,9,glass[2]]]){
      for(let j=0;j<length*2;j++){
        const u=j*.5
        B(j%5?tint:rim,45-u,-.252,z+u*.42+sin(j*2)*.64,.13+.068*cos(j*2),.012,(1-j/(length*2))*(2.53+cos(j*7))+.27)
      }
    }
    const ripples=[]
    for(let j=0;j<2;j++){
      const g=game.makeObj13(()=>{
        for(let i=0;i<76;i++){
          const x=29+(i*3.63+j*4)%16,z=-24-(i*7.3+j*6)%55
          B(i%4?(night?0x6782af:0x98cdd4):warm,x,-.242+j*.006,z,.05,.008,.52+i%5*.19)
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
    for(const [x,z] of [[10,-29],[26,-52]]){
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
      gate.visible=game.wide11||game.northVista12()||game.cat.position.x>-17&&game.cat.position.z<0&&sin(game.rot)<.48
      ripples.forEach((g,i)=>{g.position.z=.44*sin(t*1.22+i*PI);g.position.x=.23*cos(t*.92+i*PI)})
      sails.forEach((g,i)=>{
        const u=t*.098+i*2.21
        g.position.set(32+i*4+.92*cos(u),-.19+.048*sin(2*t+i),-58+i*7.7+8.1*sin(u))
        g.rotation.set(.046*sin(t*2),.26*sin(u)-.25,.058*cos(t*2.2+i))
      })
    })
  }
}
