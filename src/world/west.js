export function registerWest(game){
  let trip=null
  const west=[-127.6,-36]
  game.isTrip9=()=>game.level===7&&['drive','park','bath'].includes(game.shop7)
  game.clearDrive9=()=>{
    if(!trip)return
    trip.controls.remove()
    document.body.classList.remove('road9')
    trip=null
  }
  const street=()=>{game.shop7=null;game.go(4,...west)}
  game.return9=then=>{
    if(then||game.shop7!=='park'){street();if(typeof then==='function')then()}
    else start(true)
  }
  game.travel9=place=>{
    if(game.auto10)game.halt11()
    game.$('#district').classList.remove('large')
    if(place==='bath')game.arrive9(place)
    else start(false)
  }
  function room(id){
    game.shop7=id;game.keeper7=null;game.resetKeys();game.wake();game.go(7,0,3.36)
    game.rot=0;game.tilt=id==='park'?.65:id==='bath'?.78:.54;game.zoom=1
    game.focus.set(0,.7,id==='park'?1:-1)
    game.cat.rotation.y=Math.PI;game.hideLabels=false
  }
  game.arrive9=id=>{
    room(id)
    game.$('#where').textContent=id==='park'?'西郊 · 风铃乐园':'松风澡堂'
    game.event9?.(id)
    game.speak(id==='park'?'前面是游乐园，点「乐园导览」选项目。':'松风澡堂，来帮忙调一池好水吧。',2.4)
  }
  function start(back){
    room('drive')
    trip.back=back
    document.body.classList.add('road9')
    const ui=trip.controls=document.createElement('div')
    ui.id='drive9'
    ui.innerHTML='<div><b></b><small>左右换道，沿路收集风车</small></div><footer><button>◀ 左</button><button>跳过车程</button><button>右 ▶</button></footer>'
    document.body.append(ui)
    trip.status=ui.querySelector('b')
    ui.querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>{if(trip){if(i===1)trip.t=14;else trip.lane=i-1}})
    game.focus.set(0,.5,-2);game.until=0
  }
  game.buildDrive9=()=>{
    const {box:b,egg:e,cyl:d}=game
    const car=game.roadster8(-1.65,2.6,Math.PI)
    const sections=[],tokens=[]
    trip={car,t:0,sections,tokens,lane:-1,score:0}
    b(0x96bd67,0,-.22,-2,80,.38,64)
    b(0x64696b,0,-.06,-2,7,.22,64)
    for(const s of [-1,1]){
      b(0xffebca,3.27*s,.06,-2,.1,.02,64)
      b(0xeac485,3.75*s,.01,-2,.54,.06,64)
      for(let j=0;j<6;j++)e(j%2?0x82ada0:0x689997,s*(j*5+1),1.5,-19-j%2*2,13,8+j%3*4,9)
    }
    for(let j=0;j<13;j++){
      const g=game.makeObj13(()=>{
        b(0xffecae,0,.06,0,.11,.03,1.68)
        for(const s of [-1,1]){
          const x=s*(5+j%3*.71)
          d(0x80543b,x,1,0,.32,2)
          for(let l=0;l<3;l++)e([0x327357,0x59954e,0x99c442][l],x,1.84+l*.61,0,2.55-l*.6,1.94,2.51-l*.56)
          for(let k=0;k<5;k++)e(k%2?0xffe07a:0xfff1db,s*(4.23+k*.39),.17,1.48+.27*Math.sin(k),.33,.34,.37)
          b(0xf4e5c6,4.09*s,.38,-1,.14,.76,.12)
          b(0xf4e5c6,4.09*s,.62,0,.1,.1,4)
        }
      })
      game.batch(g);sections.push(g)
    }
    for(let j=0;j<6;j++){
      const g=game.makeObj13(()=>{
        for(let i=0;i<4;i++){
          const a=i*Math.PI/2
          e(i%2?0xffbe40:0xff755e,.38*Math.cos(a),.38*Math.sin(a),0,.68,.37,.19,a+.5)
        }
        e(0xfff3d4,0,0,.1,.39,.39,.25)
      })
      g.position.set([1,-1,-1,1,1,-1][j]*1.65,1,-18-j*18)
      tokens.push(g)
    }
  }
  game.driveTick9=dt=>{
    if(!trip)return
    const r=trip
    r.t+=dt
    if(r.t>=14){
      const {score,back}=r
      if(back)street();else game.arrive9('park')
      if(score>0){
        game.data.windmills9=(game.data.windmills9||0)+score
        game.memory12('爸爸','西郊公路上收集了 '+score+' 枚风车。',score>=4?2:1)
        game.speak('风车 × '+score+'，爸爸好感 +'+(score>=4?2:1))
      }
      return
    }
    const k=game.keys
    if(k.a||k.arrowleft)r.lane=-1
    if(k.d||k.arrowright)r.lane=1
    const v=r.lane*1.65-r.car.position.x
    r.car.position.x+=v*(1-Math.exp(-dt*5))
    r.car.rotation.y=Math.PI-v*.087
    game.cat.position.set(r.car.position.x-.36,.85,2.74)
    game.cat.rotation.y=Math.PI
    game.moving=[];game.done=null
    r.sections.forEach((g,i)=>g.position.z=(i*4+10*r.t)%52-34)
    r.tokens.forEach((g,i)=>{
      g.position.z=10*r.t-18-i*18;g.rotation.z=3*r.t
      if(g.visible&&Math.abs(g.position.z-2.6)<1.9&&Math.abs(r.car.position.x-g.position.x)<1.07){
        g.visible=false;r.score++;game.ding(610+r.score*62)
      }
    })
    r.status.textContent=(r.back?'回小区':'西郊 · 风铃乐园')+'　'+(8.4-.6*r.t).toFixed(1)+' km　✿ '+r.score+'/6'
  }
}
