export function registerWorldMarina(game){
  const red=0xee6446,cream=0xfff2c9,teal=0x137673,wood=0xa76437,gold=0xffb832,ink=0x295066
  const {sin,cos,hypot,PI}=Math
  const route=[[0,-5],[-7,-10],[-14,-4],[-8,5],[2,2],[10,-8],[14,2],[6,10],[0,8]]
  let play
  function craft(parent,sup){
    const {box:b,egg:e}=game
    const g=game.makeObj13(()=>{
      if(sup){
        e(teal,0,.13,0,1.29,.3,3.83)
        e(cream,0,.21,0,1.23,.22,3.74)
        b(red,0,.31,.12,.82,.06,2,.03)
        for(let k=-3;k<=3;k++)b(gold,0,.35,.11+k*.23,.73,.03,.065)
        e(teal,0,.29,1.39,.52,.07,.43)
      }else{
        e(red,0,.23,0,2.1,1.04,3.93)
        e(cream,0,.42,0,2.12,.72,4.03)
        e(ink,0,.54,0,1.91,.53,3.83)
        for(const z of [-.81,0,.81])b(wood,0,.80,z,1.58,.1,.38,.04)
        for(const s of [-1,1])e(teal,s*.87,.61,0,.19,.23,1.87)
      }
    },parent)
    g.userData.paddles=[]
    for(const s of sup?[1]:[-1,1]){
      const arm=game.makeObj13(()=>{
        b(wood,.46*s,0,0,1.89,.075,.081)
        e(sup?red:gold,1.36*s,0,0,.84,.11,.29)
      },g)
      arm.position.set(s*(sup?.37:.83),sup?.95:.85,0)
      arm.rotation.z=-s*(sup?.75:.49)
      g.userData.paddles.push(arm)
    }
    return g
  }
  function pier(parent){
    const {box:b,egg:e,cyl:d,hoop,twig,v}=game
    const dock=game.makeObj13(()=>{
      for(let i=0;i<23;i++)b(i%3?0xdca16a:0xe7b37a,0,.22,(i-11)*.37,2.54,.25,.35)
      for(const s of [-1,1]){
        for(const x of [-1.06,1.06]){
          d(wood,x,.4,s*4,.24,1.45)
          d(cream,x,1.14,s*4,.27,.1)
        }
        b(teal,0,.05,s*2.56,2.63,.32,2.85,.09)
        d(ink,.88,1.84,s*2.92,.113,3.4)
        e(gold,.88,3.59,s*2.92,.27,.28,.27)
        hoop(cream,.88,1.15,s*2.92,.46,.118).rotation.x=0
        for(let i=0;i<4;i++)e(red,.88+.46*cos(i*PI/2),1.15+.46*sin(i*PI/2),s*2.92,.27,.27,.27)
        for(let i=0;i<3;i++)b([red,gold,teal][i],1.08+.32*i,3.27-i*.053,s*2.92,.33,.52-i*.1,.06)
      }
      for(let j=0;j<10;j++){
        const z=-2.92+.584*j,y=z=>3.04+.04*z*z
        twig(v(.88,y(z),z),v(.88,y(z+.584),z+.584),.034,wood)
        e([cream,gold,red][j%3],.88,y(z)-.13,z,.17,.24,.17)
      }
    },parent)
    game.batch(dock)
    return dock
  }
  game.buildMarina11=()=>{
    const dock=pier(game.world)
    dock.position.set(9.18,-.263,-19)
    game.targets.push([dock,6,-19,game.marina11])
    for(const sup of [true,false]){
      const g=craft(game.world,sup)
      g.position.set(sup?11.46:12.22,-.26,sup?-16.93:-21.06)
      game.targets.push([g,6,-19,game.marina11])
      game.motions.push(()=>{
        g.position.y=-.26+.055*sin(game.clock*2+Number(sup))
        g.rotation.z=.044*cos(game.clock*1.52)
      })
    }
  }
  game.marina11=()=>{
    if(play||game.E13.running||game.playing9)return
    const best=game.data.marina11?.best
    game.show('晴湾水上码头','小艇自由拾贝，桨板依次绕标。按方向键、WASD 或按住水面控制方向，松手减速。'+(best?' 桨板纪录 '+best+' 秒。':''),[
      ['小艇拾贝',()=>launch(false)],['桨板竞速 · 45 秒',()=>launch(true)],['去钓鱼',()=>game.goFishing10(game.data.spot10||0)]
    ])
  }
  function basin(a){
    const {box:b,egg:e,cyl:d,hoop}=game
    const lake=game.makeObj13(()=>{
      b(0x5abdc3,0,-.165,0,120,.3,115)
      for(let i=0;i<190;i++){
        const x=26*sin(19*i),z=21*cos(7.31*i)
        e([0x89e0de,0x45adb7,0xb2eee3][i%3],x,0,z,.42+.68*(i%4),.019,.1)
      }
      for(let i=0;i<64;i++){
        const x=i<36?(i%18-8.5)*2.47:i%2?21:-21,z=i<36?(i<18?-17:17):(Math.floor((i-36)/2)-6.5)*2.3
        if(z===17&&Math.abs(x)<4)continue
        e(0x98cf73,x,0,z,5,.98,4)
        e(0x598f68,x,.65,z,2.89,1.72,2.5)
        e(0x9dd970,x,.97,z,.98,1.83,1.5)
        if(i%3===0){
          d(wood,x,1.67,z,.31,3.41)
          e(0x488262,x,3.07,z,3.11,3.75,3.23)
          e(0x76ad58,x-.43,3.88,z,2.57,2.98,2.29)
        }
      }
      for(let i=0;i<13;i++){
        const x=17*sin(i*2.1),z=13*cos(i*3.12)
        for(let j=0;j<6;j++)d(0x559756,x+sin(j*5),.025,z+cos(9*j),.71,.053)
        for(let j=0;j<5;j++)e(0xffb4bc,x+.16*sin(j*1.26),.16,z+.16*cos(j*1.26),.28,.35,.23)
      }
    },a.scene)
    game.batch(lake)
    pier(a.scene).position.set(0,0,16.7)
    a.goals=route.map(([x,z],i)=>{
      const g=game.makeObj13(()=>{
        hoop(cream,0,.035,0,1.6,.06)
        if(a.race){
          for(const s of [-1,1]){
            d(teal,1.54*s,.17,0,.52,.36)
            d(cream,1.54*s,1.06,0,.09,1.76)
            b(red,1.9*s,1.74,0,.74,.39,.062)
          }
        }else{
          for(let k=-2;k<=2;k++)e(k%2?0xffd1a6:0xf49981,k*.209,.53-.048*k*k,0,.41,1.19,.39,-k*.31)
          e(cream,0,.32,.31,.64,.64,.64)
        }
      },a.scene)
      g.position.set(x,0,z)
      if(a.race){
        const [px,pz]=route[i-1]||[0,8]
        g.rotation.y=Math.atan2(x-px,z-pz)
      }
      return g
    })
    a.marker=game.makeObj13(()=>{
      hoop(gold,0,.095,0,1.73,.118)
      for(let j=0;j<4;j++)e(gold,0,1.34,0,.47,1.35,.4,PI*j/4)
    },a.scene)
    a.boat=craft(a.scene,a.race)
    a.boat.position.set(0,0,8)
    a.boat.rotation.y=PI
    const cat=game.cat.clone()
    cat.position.set(0,a.race?.36:.85,0)
    cat.rotation.set(0,0,0)
    cat.visible=true
    a.boat.add(cat)
    a.wake=Array.from({length:5},()=>game.makeObj13(()=>{
      hoop(0xcefff1,0,0,0,1,.046)
    },a.scene))
  }
  function launch(race){
    if(play)return
    const scene=new game.T.Scene(),camera=new game.T.OrthographicCamera(-12,12,9,-9,.1,120)
    scene.background=new game.T.Color(0x89cdd1)
    game.lights(scene)
    const a=play={race,scene,camera,time:0,vx:0,vz:0,n:0,keys:{},focus:0}
    basin(a)
    game.sailing11=true
    game.resetKeys()
    const hud=a.hud=document.createElement('div')
    hud.id='marina11'
    hud.style.cssText='position:fixed;inset:0;z-index:9002;touch-action:none;user-select:none;text-align:center;color:white;font-weight:700'
    game.canvas.classList.add('sailing11')
    const style=document.createElement('style')
    style.textContent='body>canvas.sailing11{z-index:9001!important;position:fixed!important;inset:0!important} #marina11 span,#marina11 button{background:#114e52e8;color:#fff9da;padding:9px 15px;border-radius:22px;position:absolute;font-size:clamp(12px,2vw,16px);white-space:nowrap;left:50%;transform:translateX(-50%)}'
    hud.append(style)
    document.body.append(hud)
    function label(css,text,kind='span'){
      const o=document.createElement(kind)
      o.textContent=text;o.style.cssText=css;hud.append(o)
      return o
    }
    a.score=label('top:14px;left:14px;transform:none','')
    a.tip=label('bottom:18px','按住水面划行，或用方向键 · 松开减速')
    a.arrow=label('top:55%;color:#ffdf76;pointer-events:none','')
    const back=label('right:14px;left:auto;top:14px;transform:none','靠岸','button')
    back.onclick=()=>finish(false)
    const point=e=>{if(e.pointerId===a.id)a.point=[e.clientX,e.clientY]}
    hud.onpointerdown=e=>{
      if(e.target===back||!e.isPrimary)return
      a.id=e.pointerId;hud.setPointerCapture(a.id);point(e)
    }
    hud.onpointermove=point
    hud.onpointerup=hud.onpointercancel=hud.onlostpointercapture=e=>{if(e.pointerId===a.id){a.point=null;a.id=null}}
    const key=e=>{
      if(e.ctrlKey||e.metaKey||e.altKey)return
      e.stopImmediatePropagation()
      if(e.key==='Escape')finish(false)
      else a.keys[e.key.toLowerCase()]=e.type==='keydown'
    }
    const clear=()=>{a.keys={};a.point=null}
    window.addEventListener('keydown',key,true)
    window.addEventListener('keyup',key,true)
    window.addEventListener('blur',clear)
    a.clean=()=>{
      window.removeEventListener('keydown',key,true)
      window.removeEventListener('keyup',key,true)
      window.removeEventListener('blur',clear)
      hud.remove()
      game.canvas.classList.remove('sailing11')
      scene.traverse(o=>{if(o.isInstancedMesh)o.dispose()})
      game.resetKeys()
    }
  }
  function finish(done){
    const a=play
    if(!a)return
    play=null
    a.clean()
    game.sailing11=false
    const data=game.data.marina11??={}
    const record=a.race&&done&&(!data.best||a.time<data.best)
    if(record)data.best=+a.time.toFixed(2)
    const mode=a.race?'race':'shell'
    const prize=done&&data[mode]!==game.day()?(a.race?12:8):0
    if(done){
      data[mode]=game.day()
      if(prize)game.cash19(prize,a.race?'桨板竞速':'晴湾拾贝')
      game.save()
    }
    game.show(done?(record?'刷新桨板纪录！':'顺利靠岸'):a.time>=45&&a.race?'时间到了':'回到码头',
      (a.race?'通过浮标 ':'拾到贝壳 ')+a.n+' / '+route.length+' · '+a.time.toFixed(2)+' 秒'+(prize?' · 今日首胜 +'+prize+' 金币':''),
      [['再来一局',()=>launch(a.race)],['切换项目',game.marina11],['去钓鱼',()=>game.goFishing10(game.data.spot10||0)],['上岸',()=>{}]])
  }
  game.marinaFrame11=dt=>{
    const a=play
    if(!a)return false
    game.resize()
    const ratio=innerWidth/innerHeight,h=Math.max(9.5,6.4/ratio),w=h*ratio
    const p=a.boat.position,k=a.keys
    let x=+(k.d||k.arrowright||0)-(k.a||k.arrowleft||0),z=+(k.s||k.arrowdown||0)-(k.w||k.arrowup||0)
    if(a.point){
      x=(a.point[0]-innerWidth/2)
      z=(a.point[1]-innerHeight/2)/.8
      if(hypot(x,z)<12)x=z=0
    }
    const speed=(a.race?7.8:5.3)/Math.max(1,hypot(x,z))
    if(x||z)a.started=true
    if(a.started)a.time+=dt
    if(a.race&&a.time>45){finish(false);return true}
    for(let left=dt;left>0;left-=.03){
      const t=Math.min(.03,left),r=1-Math.exp(-t*(a.race?4:2.9))
      a.vx+=(x*speed-a.vx)*r;a.vz+=(z*speed-a.vz)*r
      p.x=Math.max(-17,Math.min(17,p.x+a.vx*t))
      p.z=Math.max(-13,Math.min(10.4,p.z+a.vz*t))
      if(!a.race){
        let best=Infinity
        a.goals.forEach((g,i)=>{
          const d=hypot(p.x-g.position.x,p.z-g.position.z)
          if(g.visible&&d<best){best=d;a.focus=i}
        })
      }
      const g=a.goals[a.focus]
      if(hypot(p.x-g.position.x,p.z-g.position.z)<1.45){
        g.visible=false;a.n++;game.ding(600+a.n*55)
        if(a.n===route.length){finish(true);return true}
        if(a.race)a.focus++
      }
    }
    const target=a.goals[a.focus].position,dx=target.x-p.x,dz=target.z-p.z
    a.marker.position.set(target.x,.04*sin(game.clock*4),target.z)
    const moving=hypot(a.vx,a.vz),power=Math.min(1,moving/4)
    const angle=Math.atan2(a.vx,a.vz)-a.boat.rotation.y
    if(moving>.12)a.boat.rotation.y+=Math.atan2(sin(angle),cos(angle))*(1-Math.exp(-dt*10))
    p.y=.044*sin(game.clock*4)
    a.boat.rotation.z=.04*sin(game.clock*3)
    a.boat.userData.paddles.forEach(o=>{
      const side=Math.sign(o.position.x)
      o.rotation.y=side*.79*power*sin(game.clock*6)
      o.rotation.z=-side*((a.race?.75:.49)+.32*power*cos(game.clock*6))
    })
    a.wake.forEach((o,i)=>{
      const t=(game.clock+i*.2)%1
      o.position.set(p.x-a.vx*t*.76,.04,p.z-a.vz*t*.76)
      o.scale.set(1+t*.79,.59,1+t*.79);o.visible=power>.14&&t<.95
    })
    Object.assign(a.camera,{left:-w,right:w,top:h,bottom:-h})
    a.camera.position.set(p.x,32,p.z+24)
    a.camera.lookAt(p.x,0,p.z)
    a.camera.updateProjectionMatrix()
    game.r.render(a.scene,a.camera)
    a.score.textContent=(a.race?'桨板 · '+Math.ceil(45-a.time)+' 秒':'小艇 · 拾贝')+'　'+a.n+' / '+route.length
    if(a.started)a.tip.textContent=a.race?'依次通过金色浮标':'收集湖面的粉色贝壳'
    const phi=Math.atan2(dz*.8,dx)
    a.arrow.hidden=hypot(dx,dz)<3.15
    a.arrow.style.left=(50+cos(phi)*Math.min(28,23/ratio))+'%'
    a.arrow.style.top=(50+sin(phi)*23)+'%'
    a.arrow.style.transform='translate(-50%,-50%)'
    const dir=Math.round(phi*4/PI)
    a.arrow.textContent='→↘↓↙←↖↑↗'[(dir+8)%8]+' '+Math.ceil(hypot(dx,dz))+' m'
    return true
  }
}
