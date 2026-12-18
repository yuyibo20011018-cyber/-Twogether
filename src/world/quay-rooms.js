export function registerQuayRooms(game){
  const seats=game.quaySeats13=[-1.8,1.85,0,-2.3,0,2.25].map(x=>[x,-.95])
  const ivory=0xffedcf,oak=0x87492e,ink=0x492f2d,gold=0xf2b64b,jade=0x377d6b,rose=0xe2777e
  const colors=[jade,0xad4767,0x317789,0x677653,0xab3631,0x3d555e]
  game.buildQuay13=i=>{
    const {box:b,egg:e,cyl:d,block,hoop,v,twig}=game
    const [x,z]=seats[i],c=colors[i]
    const sky=game.scene.children.find(o=>o.isHemisphereLight)
    if(sky){sky.intensity=1.84;sky.color.setHex(0xfff1dd);sky.groundColor.setHex(0xffdab7)}
    game.sun.intensity=1.17
    const palette=[rose,gold,jade,0x739aca,0xc03738,ivory]
    function tea(a,y,t){
      e(0x974732,a,y+.21,t,.57,.42,.52)
      d(ink,a,y+.41,t,.35,.055)
      e(gold,a,y+.48,t,.1,.1,.1)
      hoop(oak,a-.25,y+.24,t,.132,.035).rotation.x=0
      twig(v(a+.17,y+.16,t),v(a+.42,y+.37,t),.11,oak)
      for(let s of [-1,1]){
        d(ivory,a+s*.41,y+.1,t+.33,.234,.2)
        d(0xc47f24,a+s*.41,y+.204,t+.33,.184,.016)
      }
    }
    function table(a,t,w=2,h=.83){
      block(a,t,w,1.28)
      b(oak,a,h-.075,t,w,.15,1.28,.045)
      for(let s of [-1,1])b(ink,a+s*(w/2-.21),h/2,t,.16,h,1)
    }
    function flower(a,y,t,r){
      for(let j=0;j<5;j++){
        const k=j*Math.PI*.4
        e(rose,a+Math.sin(k)*r,y+Math.cos(k)*r,t,r,r*1.57,.051,-k)
      }
      e(gold,a,y,t+.03,r,r,.08)
    }
    function books(a,y,t){
      for(let j=0;j<9;j++){
        const h=.39+.065*((j*7+Math.round(y*3))%5)
        b(palette[j%6],a+(j-4)*.205,y+h/2,t,.19,h,.44)
        b(ivory,a+(j-4)*.205,y+.1,t+.226,.13,.047,.018)
      }
    }
    function cakes(a,y,t){
      d(0xd38d46,a,y+.1,t,.99,.19)
      d(ivory,a,y+.197,t,.89,.025)
      for(let j=0;j<6;j++){
        let k=j*Math.PI/3,u=a+Math.cos(k)*.29,w=t+Math.sin(k)*.29
        e([0xffb3a6,0xaac887,ivory][j%3],u,y+.29,w,.19,.18,.3,0,k)
        e(gold,u,y+.385,w,.065,.039,.067)
      }
    }
    function pipa(a,y,t){
      e(oak,a,y+.51,t,.87,1.11,.25)
      e(0xe5a65c,a,y+.53,t+.095,.77,1.07,.14)
      b(oak,a,y+1.34,t,.18,1.19,.13)
      for(let j=0;j<4;j++){
        b(ink,a+(j%2?1:-1)*.092,y+1.85-j*.13,t,.26,.065,.08)
        b(ivory,a+(j-1.5)*.034,y+.99,t+.17,.014,1.27,.022)
      }
      b(ink,a,y+.36,t+.19,.42,.067,.034)
    }
    function camera(a,y,t){
      b(ink,a,y+.24,t,.86,.48,.44,.044)
      b(gold,a,y+.37,t+.22,.86,.039,.022)
      b(ink,a+.23,y+.51,t,.21,.1,.26)
      d(0x24252b,a,y+.23,t+.27,.41,.32).rotation.x=1.57
      d(0x719dab,a,y+.23,t+.435,.297,.029).rotation.x=1.57
    }
    function embroidery(a,y,t){
      d(ivory,a,y,t,1.55,.068).rotation.x=1.57
      hoop(oak,a,y,t,.8,.053).rotation.x=0
      twig(v(a-.31,y-.66,t+.049),v(a+.2,y+.23,t+.049),.04,jade)
      flower(a+.2,y+.23,t+.073,.2)
      e(jade,a-.21,y-.25,t+.05,.17,.44,.069,.77)
    }
    b(ink,0,-.155,0,12,.28,8.92)
    for(let j=0;j<18;j++)b(j%2?0xe9b979:0xf3c78c,0,.007,j*.49-4.16,11.96,.055,.48)
    b(oak,0,-.034,4.92,2.18,.1,1.13)
    b(c,0,.05,3.9,2.09,.03,.93)
    b(ivory,0,2.13,-4.44,12,4.35,.17)
    for(const y of [.2,1,3.94])b(oak,0,y,-4.29,12,.13,.16)
    for(const s of [-1,1]){
      b(oak,s*5.91,.44,0,.2,.9,8.92)
      for(const a of [1.83,5.78])b(ink,s*a,2.14,-4.23,.17,4.34,.24)
      const a=4.91*s
      d(ink,a,3.76,-3.4,.048,1.03)
      e(0xe65b35,a,3.02,-3.4,.68,.89,.68)
      for(const y of [2.61,3.42])d(gold,a,y,-3.4,.39,.089)
      d(gold,a,2.4,-3.4,.08,.41)
    }
    d(0x94cbd1,0,2.46,-4.27,2.65,.09).rotation.x=1.57
    hoop(oak,0,2.46,-4.19,1.35,.079).rotation.x=0
    e(0xffdf87,.49,2.84,-4.16,.54,.54,.066)
    for(let j=-3;j<=3;j++)b(oak,j*.34,2.46,-4.09,.04,2*Math.sqrt(1.75-j*j*.116),.05)
    // Woven runners and seasonal stems frame the aisle without covering the shopkeeper.
    b(c,0,.042,1.53,2.05,.012,3.82)
    for(let s of [-1,1]){
      b(gold,.91*s,.052,1.53,.045,.005,3.75)
      for(let j=0;j<11;j++)b(ivory,.78*s,.053,j*.34-.15,.087,.005,.087,0,0,.785)
      let a=s*5.12
      block(a,3.48,.68,.68)
      d(ink,a,.16,3.48,.55,.31)
      e(c,a,.53,3.48,.71,.83,.71)
      d(gold,a,.92,3.48,.42,.115)
      for(let k=-1;k<=1;k++){
        const u=a+k*.31,t=1.64+.25*Math.cos(k*3)
        twig(v(a,.92,3.48),v(u,t,3.48),.035,oak)
        e(jade,u-.11,t-.18,3.48,.15,.39,.14,.96)
        e(0x80a252,u+.12,t-.11,3.48,.16,.33,.15,-.87)
        flower(u,t,3.55,.115)
      }
    }
    b(c,x,.53,-2.09,3.1,1,.91,.06)
    b(oak,x,1.06,-2.09,3.23,.14,1.04,.04)
    for(let j=-3;j<=3;j++)b(gold,x+j*.42,.54,-1.62,.18,.18,.037,0,.785)
    block(x,-2.09,3.26,1.04)
    block(x,-3.17,1.15,1.26)
    if(i===0){
      tea(x+.8,1.14,-2.18)
      for(const [a,t] of [[-3.46,1.4],[3.08,.23]]){
        table(a,t);tea(a,.83,t)
        for(const s of [-1,1]){
          d(oak,a+s*1.41,.29,t,.62,.55)
          d(jade,a+s*1.41,.59,t,.65,.09)
          block(a+s*1.41,t,.65,.65)
        }
      }
      for(let j=0;j<4;j++){
        d(c,2+j*.62,.74,-3.41,.54,1.39)
        d(gold,2+j*.62,1.47,-3.41,.57,.09)
      }
      block(2.93,-3.41,2.5,.64)
    }else if(i===1){
      table(-2.91,-.17,2.63);embroidery(-2.91,1.66,-.17)
      table(3.46,1.41,2.58)
      block(-3.7,-3.93,2.22,.16)
      for(let j=0;j<6;j++){
        const a=j*.37
        b(palette[j],-4.63+a,2.1,-3.93,.345,2.11,.16)
        d(palette[j],2.48+a,1.26,1.41,.33,.86)
        for(let y of [.88,1.68])d(oak,2.48+a,y,1.41,.36,.062)
        d(palette[j],x-.94+a*.32,1.3,-2,.1,.32)
      }
    }else if(i===2){
      cakes(x+.93,1.13,-2.09)
      for(let s of [-1,1]){
        table(3.57*s,.68,2.72)
        for(let k of [-1,1])cakes(3.57*s+k*.64,.83,.68)
        for(let j=0;j<7;j++)d(j%2?0xe8b460:0xc37d3d,3.57*s,.2+.238*j,-2.6,1.49,.22)
        block(3.57*s,-2.6,1.49,1.49)
      }
    }else if(i===3){
      for(let j=0;j<4;j++)b(palette[j],x+.94,1.19+j*.115,-2.15,.74,.107,.52,0,0,.12*j)
      for(const a of [-4.62,1.55,3.73]){
        b(oak,a,1.5,-4.02,2.08,3,.12)
        for(let j=0;j<4;j++){
          b(oak,a,.2+j*.75,-3.65,2.08,.085,.69)
          books(a,.25+j*.75,-3.63)
        }
        block(a,-3.73,2.08,.91)
      }
      table(3.19,.46,2.42)
      for(let s of [-1,1])b(ivory,3.19+s*.37,.92,.46,.75,.14,.91,0,-s*.13)
      b(c,-3.61,.39,1.28,2.52,.74,1.19,.19)
      b(c,-3.61,.91,.8,2.52,.93,.38,.16)
      block(-3.61,1.28,2.52,1.23)
    }else if(i===4){
      tea(x-.95,1.13,-2.2)
      for(let s of [-1,1]){
        for(let j=0;j<8;j++)d(j%2?c:0x852e2b,s*(2+j*.44),2.09,-3.89,.55,4.14)
        d(oak,s*2.8,.19,-2.24,1.55,.33)
        pipa(s*2.8,.36,-2.24)
        block(s*2.8,-2.24,1.55,1.55)
        for(let t of [.28,2.23]){
          table(s*2.97,t,3,.57)
          b(c,s*2.97,.6,t,3.03,.09,1.22,.04)
        }
      }
    }else{
      camera(x+.98,1.13,-2.14)
      b(0x85b1bc,-2.79,1.62,-3.49,4.29,3.23,.13)
      for(let j=0;j<3;j++)e(0x487c78,-4+j*1.26,.36,-3.33,1.7,1.71+.48*Math.sin(j),.19)
      e(ivory,-3.61,2.48,-3.28,.91,.91,.1)
      block(-2.79,-3.44,4.29,.34)
      for(let t of [-1,1])twig(v(-2.79,1.52,1.48),v(-2.79+t*.62,.04,1.9),.085,ink)
      twig(v(-2.79,1.52,1.48),v(-2.79,.04,.96),.085,ink)
      const cam=game.makeObj13(()=>camera(0,0,0))
      cam.position.set(-2.79,1.52,1.48);cam.rotation.y=Math.PI
      block(-2.79,1.48,1.26,1.02)
      table(3.5,1.33)
      for(let j=0;j<3;j++){
        b(ivory,2.94+j*.53,1.07,1.32,.43,.48,.092)
        e(palette[j],2.94+j*.53,1.08,1.38,.3,.36,.03)
      }
    }
    const o=game.inkPerson([0,5,6,7,3,1][i],true)
    o.position.set(x,.07,-3.03)
    const hand=o.getObjectByName('Wave')
    game.motions.push(()=>{
      o.rotation.y=Math.max(-.82,Math.min(.82,Math.atan2(game.cat.position.x-x,game.cat.position.z+3.03)))
      hand.rotation.x=-.84+.23*Math.sin(game.clock*2.4+i)
    })
    const talk=()=>game.quayCounter13(i)
    game.targets.push([o,x,z,talk])
    game.mark(['桂香茶楼','绣坊','船点铺','花窗书屋','评弹馆','湖光照相馆'][i]+' · 柜台',x,2.61,-2.58,()=>game.move(x,z,talk),9)
  }
}
