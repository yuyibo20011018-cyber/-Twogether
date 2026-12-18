export function registerMotoring(game){
  // Local +z is the bonnet. Open cabin keeps the wheel, arms and cargo visible.
  game.roadster8=(x,z,yaw,scene='drive')=>{
    const b=game.box,e=game.egg,d=game.cyl,paint=scene==='shop'?0xe48053:0x388888,cream=0xffedca,dark=0x363337
    let hatch,door
    const car=game.makeObj13(()=>{
      b(paint,0,.49,0,1.65,.57,3.23,.19)
      b(cream,0,.69,.99,1.59,.29,1.14,.11)
      b(cream,0,.69,-1.22,1.56,.18,.63,.06)
      b(dark,0,.79,-1.23,1.27,.07,.59)
      hatch=game.makeObj13(()=>b(paint,0,0,-.37,1.56,.12,.77,.055),game.holder)
      hatch.position.set(0,.88,-.85)
      door=game.makeObj13(()=>b(paint,0,0,-.54,.11,.46,1.08,.05),game.holder)
      door.position.set(.79,.84,.46)
      b(paint,-.79,.84,-.08,.11,.46,1.08,.05)
      b(dark,0,.3,1.61,1.41,.14,.11,.04)
      for(const s of [-1,1]){
        for(const l of [-1,1]){
          d(dark,s*.78,.31,l*1.02,.61,.24).rotation.z=1.57
          d(cream,s*.92,.31,l*1.02,.32,.034).rotation.z=1.57
        }
        e(0xffe6a3,s*.54,.61,1.59,.32,.26,.1)
        e(0xb93129,s*.54,.58,-1.59,.32,.18,.08)
        b(0x704741,s*.37,.93,-.52,.61,.83,.24,.1)
        b(dark,s*.72,1.09,.53,.061,.66,.065).rotation.x=-.2
      }
      b(cream,0,1.4,.46,1.5,.07,.085)
      game.hoop(dark,-.36,1.03,.29,.223,.036).rotation.x=.44
    })
    car.position.set(x,.06,z);car.rotation.y=yaw
    const driver=game.resident15(0,.54,{})
    car.add(driver);driver.position.set(-.35,.44,-.16)
    for(const [j,k] of ['Right','Left'].entries()){
      const arm=driver.getObjectByName(k+'0')
      arm.rotation.x=-1.21;arm.rotation.z=(j?1:-1)*.13
      driver.getObjectByName((j?'L':'R')+'Leg0').rotation.x=-1.53
    }
    if(scene==='drive')return car
    const shopping=scene==='shop',person=game.resident15(3,.79,{})
    car.add(person)
    const cargo=shopping?game.makeObj13(()=>{
      b(0xd2a160,0,0,0,.64,.46,.41,.05)
      for(let j=0;j<4;j++)e([0x60984a,0xe76636,0xbcd454,0x388546][j],-.23+j*.15,.28,0,.17,.43,.2,j*.23-.31)
    },car):game.pet8(10)
    car.add(cargo);if(!shopping)cargo.scale.setScalar(.42)
    const smooth=(t,a,h)=>game.T.MathUtils.smoothstep(t,a,h)
    game.motions.push(()=>{
      const time=game.clock%20,t=Math.min(time,20-time)
      const open=smooth(t,0,1)-smooth(t,3.6,4.6),out=smooth(t,1,3.5)
      door.rotation.y=-open*1.29
      const turn=smooth(t,4.5,5.2),travel=smooth(t,5.1,8),load=smooth(t,8.1,9.4)
      const p=person.position
      p.set(.35+out*1.19,.44-out*.38,-.14)
      if(shopping){p.z-=travel*2.13;p.x-=.89*smooth(t,7.55,8.2)}
      else p.z+=travel*2.64
      person.scale.setScalar(.54+.22*out)
      person.rotation.y=out*1.57+turn*(shopping?1.57:-1.57)-(shopping?Math.PI*smooth(t,7.4,8.3):0)
      person.rotation.x=shopping?.33*Math.sin(load*Math.PI):0
      game.stride14(person,3,game.clock*9,(t>1&&t<3.5||t>5.1&&t<8)?.41:0)
      for(const s of ['R','L'])person.getObjectByName(s+'Leg3').rotation.x-=(1-out)*1.48
      for(const s of ['Right','Left'])person.getObjectByName(s+'3').rotation.x=-1.1-(shopping?.59*Math.sin(load*Math.PI):0)
      hatch.rotation.x=shopping?1.28*smooth(t,6.9,8):0
      const a=person.rotation.y
      cargo.position.set(p.x+Math.sin(a)*.43,p.y+person.scale.x*(shopping?1.13:.94),p.z+Math.cos(a)*.43)
      cargo.rotation.y=a
      if(shopping){cargo.position.lerp(game.v(.17,.99,-1.34),load);cargo.position.y+=.39*Math.sin(load*Math.PI)}
      if(t>8.8)game.greet8(car,shopping?'晚饭的菜买齐啦！':'抱紧咯，小家伙。')
    })
    return car
  }
}
