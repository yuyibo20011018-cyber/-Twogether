export function registerCottage19(game) {
  // The home editor stores projected coordinates. Keep the movable furniture
  // inside two separate clearings so every saved layout leaves a way through.
  game.cottage19=()=>{
    const p=game.profile19, night=p.night, m=p.layout===1?-1:1, cosy=p.layout===2
    const [tx,ty,px,py]=p.decor||[400,cosy?388:364,655,339]
    const x=(tx-400)*.014,z=(ty-358)*.018
    const potX=m*(4.48+(px-655)*.009),potZ=.86+(py-339)*.036
    const [fabric,mid,ink,wall]=[
      [0xbadca7,0x71af93,0x30685f,0xfff0ce],
      [0xffc1b5,0xe17f73,0x994650,0xffe9d7],
      [0xa7d8da,0x599db5,0x365c81,0xfff3de]
    ][p.theme]
    const wood=0xb16d43, walnut=0x77432e, maple=0xe8a868, cream=0xfff5d9, red=0xdf6450, gold=0xffbc54
    const {box:b,block,mesh,T}=game
    // Small details share low-poly geometries and the main instancing pass.
    const sphere=game.geo.drop19??=new T.SphereGeometry(.5,8,6)
    const disk=game.geo.disc19??=new T.CylinderGeometry(.5,.5,1,14)
    const soft=game.geo.soft19??=new game.RoundedBoxGeometry(1,1,1,1,.135)
    const e=(c,...v)=>mesh(sphere,c,...v)
    const d=(c,X,Y,Z,w,h,l=w)=>mesh(disk,c,X,Y,Z,w,h,l)
    const cushion=(c,...v)=>mesh(soft,c,...v)
    const lit=o=>{if(night)o.material=game.glow20;return o}
    const circle=(X,Y,Z,r,c)=>{const a=d(c,X,Y,Z,r,.032);a.rotation.x=Math.PI/2}
    function plant(X,Y,Z,s,kind){
      mesh(game.cone,0xc77451,X,Y+.31*s,Z,.75*s,.62*s,.75*s).rotation.x=Math.PI
      d(cream,X,Y+.56*s,Z,.82*s,.10*s)
      d(walnut,X,Y+.62*s,Z,.70*s,.04*s)
      for(let i=0;i<9;i++){
        const t=i*2.4,h=(.55+.1*(i%5))*s
        const a=X+.24*s*Math.cos(t),q=Z+.24*s*Math.sin(t)
        e([0x719741,0x3c8669,0x92b756][i%3],a,Y+.6*s+h*.43,q,.32*s,h,.17*s,-.5,-t)
        if(kind&&i%2){
          const y=Y+.6*s+h*.88
          for(let k=0;k<5;k++){
            const u=k*Math.PI*.4
            e(kind===1?0xff9080:cream,a+.12*s*Math.cos(u),y+.10*s*Math.sin(u),q+.06*s*Math.sin(u),.18*s,.17*s,.16*s)
          }
          e(gold,a,y,q+.06*s,.14*s,.14*s,.14*s)
        }
      }
    }
    function cutaway(draw,hidden){
      const group=game.makeObj13(draw)
      game.batch(group)
      group.traverse(o=>{if(o.isMesh)o.castShadow=false})
      game.motions.push(()=>{group.visible=!hidden()})
    }
    game.points19={tea:[x,z+1.36],window:[-1.34*m,-3.14],sofa:[-3.05*m,cosy?-.84:-.34]}
    // An open dollhouse base, tongue-and-groove oak floor and short front step.
    b(walnut,0,-.30,0,12.1,.54,9.04)
    b(maple,0,-.16,0,12.17,.18,9.1)
    for(let i=0;i<15;i++){
      const Z=-4.2+i*.6
      b([0xf2c28e,0xf5ce9b,0xeeba82,0xffd49e][i%4],0,-.023,Z,12,.055,.59)
      for(let j=0;j<3;j++)b(0xd09c70,-5+(i*7%13)*.19+j*3.7,.006,Z,.015,.006,.57)
    }
    b(wood,0,-.14,4.99,2.15,.28,1.15)
    b(ink,0,.014,4.68,1.86,.025,.81)
    for(let i=-2;i<=2;i++)b(fabric,i*.33,.031,4.68,.16,.012,.16,0,0,.785)
    for(const sign of [-1,1]){
      b(maple,sign*3.54,.07,4.43,4.94,.13,.16)
      b(mid,sign*5.92,.13,0,.15,.24,8.88)
      b(wood,sign*5.92,.27,0,.19,.065,8.88)
    }
    cutaway(()=>{
      b(wall,0,2,-4.44,12.04,4,.2)
      b(fabric,0,.51,-4.29,11.9,1,.12)
      b(wood,0,1.04,-4.2,12,.10,.13)
      b(wood,0,4.03,-4.42,12.21,.15,.32)
      b(maple,0,4.12,-4.42,12.23,.065,.34)
      // A layered miniature landscape recessed behind the window mullions.
      const wx=-1.7*m
      b(walnut,wx,2.35,-4.23,6.95,2.93,.18)
      b(night?0x344474:0x8bdaed,wx,2.35,-4.12,6.67,2.65,.06)
      circle(wx+1.24*m,3.05,-4.06,.63,night?cream:0xffeb98)
      for(let i=0;i<4;i++)e(night?0x575884:0x8ac7ac,wx-2.44+i*1.55,1.92,-4.06,2,.85+i%3*.31,.09)
      b(night?0x38537a:0x5ab4c2,wx,1.54,-3.99,6.66,.86,.06)
      for(let i=0;i<13;i++){
        const u=wx-2.98+i*.48
        b(cream,u,1.32+(i*7%13)*.045,-3.94,.18+i%3*.085,.027,.02)
        if(night)b(0xffeda5,u,2.8+(i*3%7)*.112,-4.065,.047,.047,.02)
      }
      for(const k of [-3,-1,1,3])b(cream,wx+k*1.10,2.38,-3.87,.09,2.75,.12)
      b(cream,wx,2.88,-3.86,6.78,.08,.14)
      b(maple,wx,1.06,-3.97,7.04,.14,.68)
      if(game.data.trip19?.shell){
        // A fluted scallop on a blue keepsake stand, facing the room.
        const u=-1.34*m
        d(ink,u,1.17,-3.78,.75,.075,.34)
        for(let j=-3;j<=3;j++){
          const angle=j*.32
          e(j%2?0xffb3ab:0xfff5e6,u+.22*Math.sin(angle),1.27+.22*Math.cos(angle),-3.74,
            .18,.55,.155,-angle)
        }
        e(0xff8879,u,1.27,-3.68,.36,.14,.15)
        e(cream,u,1.34,-3.59,.15,.15,.15)
      }
      b(walnut,wx,3.82,-3.86,7.4,.084,.095)
      for(const sign of [-1,1]){
        for(let i=0;i<4;i++){
          const u=wx+sign*(3.47-i*.17)
          d(i%2?mid:fabric,u,2.46,-3.73,.29,2.64,.21)
        }
        b(gold,wx+sign*3.21,2.1,-3.59,.83,.12,.07)
      }
      // Sunset print, clock and book ledge.
      game.frame(2.64*m,2.69,-4.17,1.44,0xf3b08d)
      circle(4.52*m,3.13,-4.12,.89,wood)
      circle(4.52*m,3.13,-4.08,.73,cream)
      b(ink,4.52*m,3.25,-4.04,.039,.25,.03)
      b(ink,4.60*m,3.09,-4.04,.19,.045,.03,0,-.47*m)
      b(wood,4.41*m,2.08,-4.02,1.92,.09,.52)
      for(let i=0;i<6;i++)b([ink,mid,cream,red,gold][i%5],(3.7+i*.168)*m,2.33+i%3*.05,-3.99,.16,.41+i%3*.10,.35)
      plant(4.99*m,2.12,-4,.46,0)
    },()=>Math.cos(game.rot)<-.14)
    // Only the far side rises to full height. Cut it away upon camera rotation.
    cutaway(()=>{
      b(wall,-5.94*m,1.92,0,.17,3.84,8.86)
      b(wood,-5.94*m,3.88,0,.23,.14,8.92)
      b(fabric,-5.82*m,.69,0,.1,1.25,8.76)
      b(maple,-5.76*m,1.32,0,.12,.08,8.76)
      for(let i=0;i<3;i++){
        const u=(i-1)*1.35
        b(wood,-5.76*m,2.57,u,.09,1.39,1.08)
        b(cream,-5.69*m,2.57,u,.06,1.26,.96)
        e([gold,mid,red][i],-5.63*m,2.7,u,.06,.55,.55)
        b(ink,-5.63*m,2.23,u,.05,.05,.47)
      }
    },()=>m*Math.sin(game.rot)<-.13)
    // Sideboard with books, two doors, brass handles and a flower pot.
    const shelf=3.41*m
    b(walnut,shelf,.66,-3.56,4.18,1.12,.95)
    b(maple,shelf,1.26,-3.56,4.28,.14,1.06)
    b(wood,shelf,.21,-3.56,4.2,.2,1)
    for(let i=0;i<11;i++){
      const h=.48+(i*7%9)*.04,u=(1.54+i*.17)*m
      b([mid,red,gold,cream,ink][i%5],u,.31+h*.5,-3.04,.16,h,.31)
      b(cream,u,.45,-2.88,.13,.042,.018)
    }
    for(let k=0;k<2;k++){
      b(0xd79056,(3.94+k)*m,.745,-3.04,.976,.91,.17)
      e(gold,(4.28+k*.3)*m,.79,-2.9,.12,.12,.12)
    }
    block(shelf,-3.52,4.25,1.25)
    plant(2.04*m,1.33,-3.53,.63,2)
    for(let i=0;i<3;i++)b([mid,cream,red][i],3.1*m,1.4+i*.12,-3.5,.85,.12,.58,0,0,.17*i)
    // Comfy two-seat sofa with stitched daisy cushions.
    const sx=-4.75*m,sz=cosy?-.69:-.21
    for(const a of [-1,1])for(const k of [-1,1])d(walnut,sx+a*.57,.23,sz+k*1.84,.16,.42)
    cushion(ink,sx,.49,sz,1.8,.53,4.34)
    for(const k of [-1,1]){
      cushion(mid,sx-.69*m,1.14,sz+k*.93,.45,1.41,1.88)
      cushion(fabric,sx+.19*m,.85,sz+k*.93,1.35,.37,1.84)
      cushion(mid,sx,.91,sz+k*2.02,1.76,.99,.39)
      const u=sz+k*1.21
      cushion(k===1?gold:cream,sx-.23*m,1.41,u,.46,.85,.83,-m*.19)
      for(let i=0;i<5;i++){
        const a=1.257*i
        e(k===1?cream:mid,sx+.015*m,1.41+.16*Math.cos(a),u+.16*Math.sin(a),.066,.18,.18)
      }
      e(k===1?red:gold,sx+.042*m,1.41,u,.09,.18,.18)
    }
    block(sx,sz,1.82,4.43)
    // Woven rug and radial embroidery.
    game.cyl(0xc2875e,0,.015,.14,6.5,.016,5.64)
    game.cyl(cream,0,.029,.14,6.42,.016,5.54)
    game.cyl(mid,0,.042,.14,6.16,.015,5.27)
    game.cyl(0xffe9bd,0,.054,.14,5.99,.017,5.1)
    for(let i=0;i<28;i++){
      const a=i*Math.PI/14
      b(i%2?fabric:mid,2.72*Math.cos(a),.065,.14+2.28*Math.sin(a),i%2?.22:.081,.009,i%2?.22:.081,0,0,.785-a)
    }
    // The current letter determines the object between the two teacups.
    for(let i=0;i<3;i++)d(wood,x+.73*Math.cos(i*2.094),.47,z+.50*Math.sin(i*2.094),.14,.87)
    game.cyl(wood,x,.9,z,2.28,.18,1.74)
    game.cyl(0xf7ca88,x,1,z,2.31,.095,1.77)
    block(x,z,2.31,1.77)
    for(const k of [-1,1]){
      const u=x+k*.635
      d(cream,u,1.08,z,.56,.05)
      d(k<0?mid:red,u,1.24,z,.355,.29)
      d(cream,u,1.392,z,.362,.022)
      d(walnut,u,1.409,z,.304,.018)
      e(k<0?mid:red,u+k*.2,1.25,z,.2,.18,.08)
    }
    const gift=p.inbox?.[0]?.gift
    if(gift===1)plant(x,1.05,z,.59,1)
    else if(gift===3){
      d(cream,x,1.09,z,.67,.06)
      d(red,x,1.26,z,.52,.30)
      d(cream,x,1.26,z,.53,.076)
      d(cream,x,1.43,z,.552,.086)
      e(red,x,1.56,z,.186,.22,.192)
      e(0x68894e,x+.04,1.7,z,.091,.15,.045,-.7)
    }else{
      b(gift===2?cream:ink,x,1.09,z,.55,.078,.42,0,0,-.18)
      d(gift===2?red:gold,x,1.14,z,.13,.03)
    }
    plant(potX,0,potZ,1.38,p.plant)
    block(potX,potZ,1.17,1.12)
    plant(-4.51*m,0,3.11,.85,0)
    block(-4.51*m,3.11,.86,.86)
    if(p.pet){
      const u=3.67*m
      d(mid,u,.16,2.94,2.06,.29,1.4)
      e(cream,u,.32,2.94,1.88,.33,1.24)
      for(const k of [-1,1])e(fabric,u+k*.82,.45,2.94,.39,.53,1.14)
      e(fabric,u,.49,2.45,1.75,.62,.37)
      e(gold,u+.3,.55,3.04,.25,.25,.25)
      block(u,2.94,2.07,1.47)
    }
    // Reading lamp next to the cabinet, no external textures or bloom pass.
    const lx=4.91*m
    d(walnut,lx,.08,-1.88,.76,.14)
    d(wood,lx,1.29,-1.88,.073,2.52)
    mesh(game.cone,night?0xffcd6a:gold,lx,2.58,-1.88,1.18,.74,1.18)
    lit(d(cream,lx,2.23,-1.88,1.19,.093))
    lit(e(cream,lx,2.12,-1.88,.4,.34,.4))
    block(lx,-1.88,.77,.78)
    const sky=game.scene.children.find(o=>o.isHemisphereLight)
    if(sky){
      sky.intensity=night?1.26:1.84
      sky.color.setHex(night?0xefdaef:0xfff9f4)
      sky.groundColor.setHex(night?0xf6b479:0xffe3c5)
    }
    if(night){
      const lamp=new T.PointLight(0xffbb60,5,10,1.4)
      lamp.position.set(lx,2.07,-1.88)
      game.world.add(lamp)
    }
  }
}
