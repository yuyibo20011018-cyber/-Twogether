export function registerPark(game){
  const tau=Math.PI*2,cream=0xffedc6,red=0xdc4947,teal=0x267877,gold=0xffbc3d,wood=0x8b4836
  const colors=[red,gold,teal,0xf18b79,0x599bbe,0x9974bb]
  const names=['彩云旋转木马','星空飞椅','弹珠星市']
  const card=()=>game.data.park9??={stamps:[],best:0}
  function stamp(i){
    const book=card()
    if(!book.stamps.includes(i)){
      book.stamps.push(i)
      if(book.stamps.length===3){
        game.memory12('小波','西郊的最后一枚印章，盖成了一只猫爪。',3)
        game.cash19(15,'西郊乐园集齐三枚章')
      }
    }
    game.save()
    game.parkWin9?.(i)
    return '乐园印章 '+book.stamps.length+' / 3'
  }
  // The ball takes 420 ms to reach the moving goal. Predict its course.
  function challenge(){
    game.show('弹珠星市','提前瞄准！小球从正中飞出，落进移动的篮子就得分。五球中三球得印章。',[])
    const field=document.createElement('div'),goal=document.createElement('div'),ball=document.createElement('div')
    field.style.cssText='width:100%;height:clamp(95px,23vh,200px);position:relative;border-radius:18px;overflow:hidden;margin:8px auto;background:radial-gradient(circle,#fff3a9 1px,transparent 2px) 0 0/39px 33px,linear-gradient(#243e68,#588c9f)'
    goal.style.cssText='position:absolute;top:20%;width:30%;height:19%;border-radius:5px 5px 22px 22px;border-top:6px solid #ffdd88;background:repeating-linear-gradient(65deg,#dd6048 0 10px,#fff0ba 10px 18px);transform:translateX(-50%)'
    ball.style.cssText='position:absolute;top:86%;left:50%;width:20px;height:20px;border-radius:50%;background:radial-gradient(circle at 30% 26%,white,#ffc342 28%,#dd6339);transform:translate(-50%,-50%)'
    field.append(goal,ball);game.$('section').append(field)
    let n=0,score=0,fire=null,origin=performance.now()
    const press=game.btn('section','投球 · 还剩 5 球',()=>{
      if(fire===null){fire=performance.now();press.disabled=true}
    },'action')
    const tick=()=>{
      if(!field.isConnected||!game.dialog.open)return
      const now=performance.now(),target=t=>50+34*Math.sin((t-origin)*(.0025+n*.00027))
      goal.style.left=target(now)+'%'
      if(fire!==null){
        const t=Math.min(1,(now-fire)/420)
        ball.style.top=(86-68*t-19*Math.sin(Math.PI*t))+'%'
        if(t>=1){
          const hit=Math.abs(target(fire+420)-50)<=15
          score+=+hit;n++;fire=null;ball.style.top='86%'
          game.ding(hit?990:288)
          press.disabled=false;press.textContent=(hit?'命中！':'差一点！')+' '+score+' 分 · 再投 '+(5-n)+' 球'
          if(n===5){
            const book=card()
            book.best=Math.max(score,book.best)
            const win=score>=3,first=win&&book.day!==game.day()
            if(first){book.day=game.day();game.cash19(8,'弹珠星市首胜')}
            game.save();game.dialog.close()
            game.show('进了 '+score+' 球 · 最佳 '+book.best+' 球',win?stamp(2)+(first?'　今天首胜 +8 金币':''):'等篮子从边缘往中间折返时再出手试试。',[['再投五球',challenge],['集章卡',game.parkGuide9],['继续逛',()=>{}]])
            return
          }
        }
      }
      requestAnimationFrame(tick)
    }
    tick()
  }
  game.buildPark9=()=>{
    const {box:b,egg:e,cyl:d,block,twig,v,hoop}=game
    const sky=game.scene.children.find(o=>o.isHemisphereLight)
    sky.intensity=1.94;sky.color.setHex(0xfff3cf);sky.groundColor.setHex(0xffd0b1)
    game.sun.color.setHex(0xffe6bf);game.sun.intensity=1.71
    b(0x8fc278,0,-.17,-8,68,.29,58)
    b(0xe4ab6f,0,-.05,-8,36,.1,26)
    b(cream,0,.004,-8,6,.015,26)
    b(0xfad29c,0,.013,-1.75,36,.013,4.65)
    for(let x=-17;x<=17;x+=2)for(let z of [-3.8,.3])b(cream,x,.029,z,1.72,.03,.25)
    for(let x of [-2.65,2.65])for(let z=-18;z<=3;z+=2)d(teal,x,.026,z,.27,.025)
    for(let k=0;k<13;k++){
      const x=k*4.7-28
      e(0x6b997b,x,0,-31,14,10+5*Math.cos(k),13)
      e(0x608969,x,0,-25,10,7+2*Math.sin(k),7)
    }
    for(let k=0;k<38;k++){
      const x=k<18?k*2.15-18.25:k%2?19:-19,z=k<18?-22:-20+Math.floor((k-18)/2)*2.65
      d(wood,x,1.19,z,.42,2.4)
      for(let j=-1;j<=1;j++)e([0x326956,0x64984f,0x9ec456][j+1],x+j*.66,3.1+.62*Math.cos(k)+j*.33,z,2.89,3.19,2.72)
    }
    for(let x=-18;x<=18;x+=1.5)b(cream,x,.62,-21,.18,1.24,.16)
    b(cream,0,.77,-21,36,.21,.11)
    for(let s of [-1,1]){
      for(let k=0;k<3;k++)b(k===1?gold:teal,s*17.96,.33+k*.43,-8,.14,.15,26)
      for(let z=-20;z<=4;z+=2)b(cream,s*17.96,.7,z,.15,1.4,.21)
      for(let z of [2.2,-16.8]){
        const x=s*(z>0?7:10),w=z>0?5:10
        b(cream,x,.32,z,w,.64,2.33,.17);b(0x397b54,x,.64,z,w-.22,.32,2.17,.15)
        block(x,z,w,2.33)
        for(let j=0;j<w*3;j++)e(colors[j%4],x-w*.43+j*.29,1+.15*Math.cos(j),z+.59*Math.sin(j*2),.48,.46,.47)
        d(wood,x,2.7,z,.15,4.1)
        for(let j=-1;j<=1;j++){
          twig(v(x,4.16,z),v(x+j*.79,5.23,z),.027,cream)
          e(colors[j+2+(s===1?2:0)],x+j*.79,5.44+.45*Math.cos(j*2),z,1,1.27,.98)
        }
      }
    }
    // Visitors can board a moving mount. Wake restores the unobstructed queue point on any interruption.
    let ride=null
    function start(i){
      if(ride)return
      const p=game.cat.position
      game.returnSpot=[p.x,p.z];game.action='ride9';game.end=game.clock+12
      ride={i,start:game.clock}
      game.speak('坐稳啦！移动即可下车。',1.4)
    }
    const queue=[[-8,-2],[8,-2],[0,-13]]
    const visit=i=>{
      const [x,z]=queue[i]
      game.move(x,z,()=>{
        if(game.shop7!=='park'||Math.hypot(game.cat.position.x-x,game.cat.position.z-z)>.55)return
        if(i===2)return challenge()
        game.show(names[i],i?'风从森林那边吹过来。想不想试试飞到树梢的感觉？':'挑一匹白色小马，跟着铃声转一圈。',[[i?'系好安全带':'坐上木马',()=>start(i)],['再逛逛',()=>{}]])
      })
    }
    game.parkGuide9=()=>{
      const book=card()
      game.show('西郊 · 风铃乐园','集齐三枚章可获 15 金币。弹珠星市最高纪录 '+book.best+' 球。',[
        ...names.map((name,i)=>[(book.stamps.includes(i)?'✓ ':'')+name,()=>visit(i)]),
        ['回停车场',()=>game.move(0,4.84,()=>game.leave7())]])
    }
    game.mark('乐园集章卡',0,.42,.42,game.parkGuide9,11)
    for(let i=0;i<2;i++){
      const x=i?8:-8,z=-7,c=i?teal:red
      d(c,x,.14,z,8.2,.27);d(cream,x,.28,z,7.9,.08)
      hoop(gold,x,.34,z,3.56,.043);block(x,z,8.21,8.21)
      d(c,x,2.52,z,.88,4.6);d(gold,x,2.47,z,1.04,1.2)
      const rotor=game.group()
      const canopy=game.makeObj13(()=>{
        d(c,0,4.68,0,i?5.8:7.23,.35)
        d(gold,0,4.44,0,i?5.96:7.35,.16)
        for(let j=0;j<16;j++){
          const a=j*tau/16,r=i?2.75:3.47
          e(j%2?cream:c,Math.sin(a)*r*.51,5.24,Math.cos(a)*r*.51,1.26,.66,r+.25,0,a).rotation.x=.31
          e(gold,Math.sin(a)*r,4.34,Math.cos(a)*r,.25,.25,.25)
        }
        d(gold,0,6,0,.1,1.78);e(gold,0,5.89,0,1,1,1)
        b(c,.57,6.63,0,1.11,.56,.1)
      },rotor)
      game.batch(canopy);rotor.position.set(x,0,z)
      const rim=game.makeObj13(()=>hoop(gold,0,4.5,0,i?2.46:2.56,.068),rotor)
      const mounts=[]
      for(let j=0;j<6;j++){
        const seat=game.makeObj13(()=>{
          if(!i){
            d(gold,0,1.54,-.51,.074,4.03)
            e(cream,0,0,0,.74,.77,1.75)
            e(cream,0,.46,.69,.52,.94,.57)
            e(cream,0,.86,.86,.57,.58,.92)
            e(wood,0,.62,.44,.35,.89,.32)
            for(let s of [-1,1]){
              e(wood,s*.24,.93,1,.081,.11,.11)
              e(cream,s*.16,1.18,.73,.14,.37,.13)
              for(let q of [-1,1])d(cream,s*.2,-.37,q*.46,.18,.62)
            }
            b(colors[j],0,.35,-.07,.81,.21,.94,.1)
          }else{
            b(colors[j],0,0,0,1.27,.22,1.28,.09)
            b(colors[j],0,.4,-.57,1.27,.91,.17,.08)
            for(let s of [-1,1])b(gold,s*.58,.28,0,.097,.45,1.17)
          }
        },rotor)
        game.batch(seat)
        const a=j*tau/6
        seat.rotation.y=a+Math.PI/2
        const rope=i?game.makeObj13(()=>{
          for(let s of [-1,1])d(gold,s*.58,-1,0,.046,2)
        },rotor):null
        mounts.push({a,seat,rope})
      }
      game.mark(names[i],x,1,-3.49,()=>visit(i),13)
      game.targets.push([rotor,x,-2,()=>visit(i)])
      game.motions.push(()=>{
        const now=game.clock,active=ride?.i===i,t=active?now-ride.start:0
        if(active&&game.action!=='ride9')ride=null
        if(ride?.i===i&&t>=9){
          game.wake();ride=null;game.speak(stamp(i));game.ding(840)
        }
        const lift=i?.68+.49*Math.sin(now*.93):0,r=i?2.46+lift:2.56
        rotor.rotation.y=now*(i?.85:.7)
        // Cut the roof away during the ride so the back seats remain in frame.
        canopy.visible=ride?.i!==i
        rim.visible=!canopy.visible
        for(const {a,seat,rope} of mounts){
          const y=i?.92+lift*.92:1.36+.23*Math.sin(a+now*2)
          seat.position.set(r*Math.sin(a),y,r*Math.cos(a))
          if(rope){
            rope.position.set(2.46*Math.sin(a),4.5,2.46*Math.cos(a))
            rope.rotation.set(0,a+Math.PI/2,-Math.atan2(lift,4.5-y),'YXZ')
            rope.scale.y=Math.hypot(lift,4.5-y)*.5
          }
          if(ride?.i===i&&a===0){
            const angle=rotor.rotation.y
            game.cat.position.set(x+r*Math.sin(angle),y+(i?.14:.48),z+r*Math.cos(angle))
            game.cat.rotation.y=angle+Math.PI/2
          }
        }
      })
    }
    // Prize arcade on the far side of the avenue.
    b(teal,0,1.88,-18,8,3.76,3.42)
    b(wood,0,.71,-15.91,8.4,1.42,1.19)
    b(gold,0,1.42,-15.91,8.6,.18,1.25)
    block(0,-17.5,8.62,4.65)
    for(let j=-5;j<=5;j++){
      const x=j*.78
      b(j%2?red:cream,x,3.91,-16.93,.78,.22,4.1).rotation.x=.19
      e(j%2?red:cream,x,3.5,-14.94,.78,.64,.33)
      e(colors[(j+6)%6],x,1.83,-15.86,.58,.58,.58)
      e(gold,x,2.63-.29*Math.cos(x*.81),-16,.23,.23,.23)
    }
    game.mark(names[2],0,2,-15,()=>visit(2),12)
    b(teal,0,.037,4,2.6,.056,1.75)
  }
}
