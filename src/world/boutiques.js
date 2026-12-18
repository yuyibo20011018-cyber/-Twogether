export function registerBoutiques(game){
  const cream=0xffefcd,ink=0x42312d,oak=0x955332,brass=0xf1b44e,blue=0x407895
  const themes=[
    [0x22544b,0xe6ba79,0x61402f],[0x235489,0xf19738,0x2c3441],[0xb84c44,0xffd365,0x2c7892],[0x605379,0xe9b79e,0x926b54],
    [0x276746,0xfdba46,0xb1643b],[0x9c4663,0xf9cdba,0x71344d],[0x994328,0xffc561,0x6c3926],[0x1a595b,0x92c6af,0x462f25]]
  const skin=[0xfac39d,0xeeb08c,0xffcfaa,0xffc8a5,0xf5b897,0xffd1b6,0xeeb696,0xf2b994]
  game.inkPerson=(i,coat=false)=>{
    const [c,a]=themes[i],hair=[0x333032,0x3f2a23,0x87432a,0x342327,0x645045,0x622835,0x6e5640,0x202737][i]
    const {egg:e,box:b,cyl}=game
    const model=game.makeObj13(()=>{
      for(const k of [-1,1]){
        cyl(0x39394d,k*.139,.29,0,.205,.49)
        e(ink,k*.14,.085,.037,.255,.19,.37)
        e(cream,k*.14,.055,.06,.256,.083,.36)
      }
      b(coat?c:cream,0,.775,0,.626,.72,.435,.16)
      b(c,0,.715,.184,.548,.59,.13,.061)
      b(a,0,.65,.259,.29,.16,.025,.012)
      for(const k of [-1,1]){
        b(c,k*.19,1,.199,.09,.27,.065,.03)
        e(skin[i],k*.462,1.515,0,.165,.234,.195)
      }
      e(skin[i],0,1.514,.026,1,.929,.88)
      e(hair,0,1.674,-.097,1.048,.922,.878)
      for(let k=-2;k<=2;k++)e(hair,k*.181,1.881-.033*Math.abs(k),.292-.033*k*k,.255,.27+.04*((k+i)%3),.218,-.39)
      for(const k of [-1,1]){
        e(ink,k*.19,1.517,.432,.079,.128,.052)
        e(0xffffff,k*.19-.013,1.547,.46,.024,.038,.014)
        e(0xf28c73,k*.289,1.398,.371,.117,.049,.041)
        e(hair,k*.189,1.66,.414,.144,.028,.029,k*.12)
        if([0,6,7].includes(i)){
          const ring=game.hoop(ink,k*.192,1.511,.465,.145,.013)
          ring.rotation.x=0
        }
        if([3,5].includes(i))e(hair,k*.432,1.46,-.034,.28,.76,.54)
      }
      if([0,6,7].includes(i))b(ink,0,1.53,.462,.105,.023,.023)
      for(const k of [-1,1])b(ink,k*.042,1.352,.441,.091,.018,.02,0,k*.34)
      if(i===6) e(cream,0,2.157,-.03,1.05,.49,.92)
      if(i===4||i===0)e(hair,.243,2.038,-.1,.493,.475,.476)
      if([1,2,4,6].includes(i)){
        cyl(i===6?cream:c,0,2,0,1,.173)
        e(i===6?cream:a,0,1.97,.324,1.04,.093,.66)
      }
      if(i===5)for(const k of [-1,1])e(a,.31+k*.098,1.978,.26,.25,.178,.135,k*.45)
      if(i===7)b(brass,0,1.051,.271,.295,.114,.044,.02)
      if(coat)cyl(a,0,1.151,0,.745,.155)
    })
    game.batch(model)
    for(const k of [-1,1]){
      const arm=game.makeObj13(()=>{
        game.cyl(coat?c:cream,0,-.166,0,.196,.354)
        eHand()
        function eHand(){game.egg(skin[i],0,-.397,0,.189,.217,.186)}
      },model)
      arm.name=k===1?'Wave':'Rest'
      arm.position.set(k*.392,1.036,0)
      arm.rotation.z=k*.16
    }
    return model
  }
  // All measurements relative to the sales counter. Leave the middle aisle free.
  game.fitShop=([name,x,z],i,visit)=>{
    const [c,a,wood]=themes[i],{box,egg,cyl,block}=game
    const B=(col,u,y,v,w,h,d,r=0,rz=0)=>box(col,x+u,y,z+v,w,h,d,r,rz)
    const E=(col,u,y,v,w,h,d,r=0)=>egg(col,x+u,y,z+v,w,h,d,r)
    const C=(col,u,y,v,w,h)=>cyl(col,x+u,y,z+v,w,h)
    function merch(u,y,v,s){
      const tone=[a,cream,0xed704f,0x4b9475,blue][Math.round(Math.abs(u)*7)%5]
      switch(i){
        case 0:
          for(let j=-2;j<=2;j++)B([0xb34135,0xe19740,0x416d78,0x506842,cream][j+2],u+j*.155*s,y+.26*s,v,.14*s,(.52+.04*Math.cos(j))*s,.34*s)
          break
        case 1:
          E(0xe97e38,u,y+.324*s,v,.65*s,.65*s,.65*s)
          game.hoop(ink,x+u,y+.324*s,z+v,.325*s,.017*s)
          game.hoop(ink,x+u,y+.324*s,z+v,.325*s,.017*s).rotation.x=0
          break
        case 2:
          for(const k of [-1,1])E(tone,u+k*.228*s,y+.681*s,v,.226*s,.22*s,.17*s)
          E(tone,u,y+.24*s,v,.476*s,.52*s,.413*s)
          E(tone,u,y+.525*s,v,.61*s,.495*s,.44*s)
          for(const k of [-1,1])E(ink,u+k*.105*s,y+.546*s,v+.21*s,.055*s,.065*s,.06*s)
          E(ink,u,y+.46*s,v+.22*s,.062*s,.045*s,.055*s)
          break
        case 3:
          C(wood,u,y+.29*s,v,.068*s,.58*s);C(wood,u,y+.035*s,v,.36*s,.065*s);C(tone,u,y+.595*s,v,.62*s,.34*s);break
        case 4:
          B(oak,u,y+.13*s,v,.86*s,.23*s,.54*s)
          for(let k=-1;k<=1;k++)E(u<0?0xf5902c:0xc63e2e,u+k*.252*s,y+.306*s,v,.25*s,.26*s,.25*s)
          break
        case 5:
          B(tone,u,y+.375*s,v,.485*s,.691*s,.13*s,.05)
          for(const k of [-1,1])B(tone,u+k*.288*s,y+.57*s,v,.206*s,.306*s,.14*s,0,k*.44)
          E(cream,u,y+.707*s,v,.177*s,.118*s,.15*s);break
        case 6:
          E(0xd27928,u,y+.173*s,v,.86*s,.355*s,.483*s)
          for(let k=-1;k<=1;k++)B(0xffda83,u+k*.156*s,y+.316*s,v,.059*s,.043*s,.203*s,0,.28)
          break
        case 7:
          C(cream,u,y+.211*s,v,.429*s,.396*s);C(ink,u,y+.415*s,v,.373*s,.012*s)
          game.hoop(cream,x+u+.21*s,y+.23*s,z+v,.119*s,.033*s).rotation.x=0
      }
    }
    B(c,0,.024,0,8,.036,7.2)
    B(i%2?0xffdfb4:0xffedce,0,.046,0,7.71,.02,6.92)
    for(let j=-5;j<=5;j++)B(0xdfbc94,0,.059,j*.58,7.5,.006,.018)
    B(c,0,.067,2.24,2.36,.012,1.85)
    for(const k of [-1,1])B(a,k*.984,.077,2.24,.045,.01,1.81)
    const room=game.makeObj13(()=>{
      B(wood,0,1.94,-3.3,7.78,3.88,.24)
      B(c,0,3.46,-3.09,7.75,.84,.28)
      for(const y of [3.08,3.866])B(a,0,y,-2.914,7.8,.055,.065)
      for(const k of [-1,1]){
        B(wood,k*3.68,1.37,.28,.25,2.72,5.9)
        B(a,k*3.68,2.765,.28,.29,.105,5.92)
        for(let j=0;j<5;j++)B(c,k*3.52,1.34,-2.1+j*1.14,.087,2.55,.128)
        C(ink,k*2,2.93,-1.45,.049,1.35)
        C(c,k*2,2.396,-1.45,.65,.23)
        E(0xffda70,k*2,2.261,-1.45,.466,.311,.466)
      }
      for(let j=-1;j<=1;j++){
        const u=j*2.268
        B(i===6?0xad5634:cream,u,1.489,-2.99,2.178,2.835,.23)
        if(j===0&&[3,6,7].includes(i)){
          B(ink,u,1.44,-2.655,1.924,2.129,.456,.12)
          for(const y of [1,1.84]){
            B(i===6?0xf1a641:0x6a968b,u,y,-2.412,1.62,.57,.066)
            B(brass,u,y+.292,-2.326,1.4,.063,.1)
          }
        }else{
          const num=[4,3,3,2,3,2,4,3][i]
          for(let h=0;h<num;h++){
            const y=.33+2.54*h/num
            B(wood,u,y,-2.596,2.15,.093,.601)
            for(const k of [-1,1])merch(u+k*.485,y+.052,-2.55,num===4?.92:1.05)
          }
        }
      }
    })
    game.batch(room)
    block(x,z-2.68,7.36,1.05)
    block(x,z-3.3,7.82,.25)
    const front=game.makeObj13(()=>{
      for(const k of [-1,1]){
        const u=k*2.466
        B(wood,u,.335,2.99,2.446,.61,.533)
        B(a,u,.663,2.99,2.48,.122,.65)
        for(const v of [1.306,3.61])B(wood,k*v,1.43,3,.159,2.83,.29)
        B(c,u,2.45,3,2.41,.43,.356)
        if([4,6,7].includes(i)){
          for(let j=-3;j<=3;j++){
            const stripe=j%2===0?c:cream
            B(stripe,u+j*.35,2.68,3.27,.35,.135,1).rotation.x=.29
            E(stripe,u+j*.35,2.481,3.74,.36,.29,.122)
          }
        }else if(i===1||i===2){
          for(let j=-2;j<=2;j++)B(j===0?a:c,u+j*.437,2.51,3.24,.22,.69,.17,0,-.48)
        }else{
          for(let j=-5;j<=5;j++){
            const r=j*.27
            B(a,u+1.1*Math.sin(r),1.75+.81*Math.cos(r),3.26,.34,.127,.16,0,-r)
          }
        }
        for(let j=-1;j<=1;j++)merch(u+j*.65,.74,3.013,.695)
        B(wood,u,1.884,3,2.355,.061,.121)
        B(a,u,2.182,3.21,2.45,.086,.12)
      }
    })
    game.batch(front)
    const lintel=game.makeObj13(()=>{
      B(wood,0,2.86,3,7.65,.189,.411)
      B(c,0,3.257,3,7.54,.688,.299)
      for(const h of [2.964,3.561])B(a,0,h,3.168,7.6,.053,.072)
      for(const j of [-4,-3,3,4])E(0xffe6ab,j*.75,3.249,3.172,.133,.134,.106)
    })
    game.batch(lintel)
    game.label17(name,x,3.27,z+3.24,3)
    const title=game.signs17[name]
    title.style.background='#'+c.toString(16).padStart(6,'0')
    title.style.letterSpacing='3px' 
    for(const k of [-1,1]){
      block(x+k*3.68,z+.28,.25,5.9)
      block(x+k*2.466,z+3,2.51,.65)
    }
    game.item(name,x,3.47,z-2.75,()=>visit(i),()=>{
      B(wood,0,.467,0,4,.876,1.2,.065)
      for(let j=-7;j<=7;j++)B(c,j*.254,.465,.618,.213,.72,.046)
      B(a,0,.941,0,4.13,.122,1.345,.04)
      for(const k of [-1,1])merch(k*1.24,1.01,0,.83)
      B(ink,0,1.178,0,.55,.367,.242,.045)
      B(0xa5d6cb,0,1.2,.13,.441,.211,.025)
    },x,z+2,8)
    block(x,z,4.13,1.35)
    const clerk=game.inkPerson(i)
    clerk.position.set(x,.07,z-1.38)
    block(x,z-1.38,.93,.91)
    game.targets.push([clerk,x,z+2,()=>visit(i)])
    const arm=clerk.getObjectByName('Wave')
    game.motions.push(()=>{
      const p=game.cat.position,dx=p.x-x,dz=p.z-z
      const near=Math.abs(dx)<4.48&&dz>-3.7&&dz<4.9
      const onScreen=Math.abs(dx)<game.cam.right+6&&Math.abs(dz)<game.cam.top*1.9+6
      room.visible=onScreen&&!(Math.abs(dx)<5.8&&dz< -2.03&&dz> -10)
      front.visible=room.visible&&!(near&&dz<3.5)
      lintel.visible=front.visible&&!(near&&dz<4.6)
      title.hidden=title.hidden||!lintel.visible||dz<0
      clerk.visible=room.visible
      if(clerk.visible){
        clerk.rotation.y=near?Math.max(-.55,Math.min(.55,dx*.18)):0
        arm.rotation.z=near?1.47+.25*Math.sin(game.clock*5):.16
      }
    })
  }
}
