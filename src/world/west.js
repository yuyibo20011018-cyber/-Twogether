export function registerWest(game){
  let trip=null
  const west=[-127.6,-36],home=[-23.45,12.72],yard=[7.83,13.51]
  const rides={
    0:['爸爸','爸爸开车','系好安全带，今天你来当领航员。','风车转得真快，要不要一起数数？','到家啦，记得把风车带下车。'],
    3:['姐姐','姐姐开车','把相机收好，出发去拍晚霞吧！','那片云像不像 Lion 的小爪子？','照片洗好后，第一张给你。'],
    2:['小波','小波同行 · 爸爸开车','爸爸开车，我陪你坐在后面。','左边一朵，右边一朵，追上风车啦！','明天把我们的风车插到花盆里吧。']
  }
  let guest=0
  // The courtyard meshes are batched twice. A separate pick volume leaves their paint untouched.
  game.parkedCar11=()=>{
    const town=game.level===4
    if(!town&&game.level!==0)return
    const seat=town?home:yard
    const target=game.tag(...seat,game.familyCar11,()=>{
      const hit=game.box(game.cream,...(town?[-25.28,.91,12.72,1.94,1.46,2.52]:[5.72,1.08,13.51,2.46,1.95,4.56]))
      hit.visible=false
    })
    target.name='familyCar11'
  }
  function homeCar(){
    game.shop7=game.keeper7=null
    game.go(4,...home)
    game.cat.rotation.y=-Math.PI/2
  }
  game.familyCar11=()=>{
    if(trip||game.dining10||game.E13.running||game.playing9)return
    if(game.auto10)game.halt11()
    game.$('#district').classList.remove('large')
    game.resetKeys()
    game.wake()
    const a=game.cat.position,[x,z]=game.level?home:yard
    if(![0,4].includes(game.level)||Math.hypot(a.x-x,a.z-z)>1.08){
      homeCar()
      // Modal dialogs suspend the frame loop. Draw the new parking spot once before opening.
      game.updateCamera(a,0)
      game.cull16();game.updateRegions();game.inkFrame();game.renderHomeHD(performance.now())
    }
    const ties=game.social12().ties
    if(game.dialog.open)game.dialog.close()
    game.show('29 幢 · 一起兜风','西郊风铃乐园还有 8.4 公里。今天谁来陪 Lion？',[0,3,2].map(i=>[
      rides[i][1]+'　♡ '+(ties[rides[i][0]]||0),()=>game.driveWith11(i)
    ]))
  }
  game.driveWith11=i=>{
    if(trip||![0,2,3].includes(i)||game.E13.running||game.playing9)return
    if(game.dialog.open)game.dialog.close()
    guest=i
    start(false)
  }
  game.isTrip9=()=>game.level===7&&['drive','park','bath'].includes(game.shop7)
  game.clearDrive9=()=>{
    if(!trip)return
    game.cat.scale.copy(trip.scale)
    trip.controls?.remove()
    document.body.classList.remove('road9')
    trip=null
  }
  const street=()=>{
    if(game.shop7!=='bath')return homeCar()
    game.shop7=null;game.go(4,...west)
  }
  game.return9=then=>{
    if(then||game.shop7!=='park'){street();if(typeof then==='function')then()}
    else start(true)
  }
  game.travel9=place=>{
    if(game.auto10)game.halt11()
    game.$('#district').classList.remove('large')
    if(place==='bath')game.arrive9(place)
    else game.familyCar11()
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
    ui.style.pointerEvents='auto'
    trip.status=ui.querySelector('b')
    trip.line=ui.querySelector('small')
    trip.line.style.cssText='color:#fff4d8;max-width:78vw;white-space:pre-line;line-height:1.55'
    ui.querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>{if(trip){if(i===1)trip.t=14;else trip.lane=i-1}})
    game.focus.set(0,.5,-2);game.until=0
  }
  game.buildDrive9=()=>{
    const {box:b,egg:e,cyl:d}=game
    const car=game.roadster8(-1.65,2.6,Math.PI)
    const sections=[],tokens=[]
    const driver=guest===2?0:guest
    if(driver===3){
      car.getObjectByName('Face0').parent.removeFromParent()
      const sister=game.resident15(3,.54,{})
      car.add(sister)
      sister.position.set(-.35,.44,-.16)
      for(const arm of ['Right','Left'])sister.getObjectByName(arm+'3').rotation.x=-1.21
      for(const k of ['RLeg','LLeg'])sister.getObjectByName(k+'3').rotation.x=-1.53
    }
    let boy=null
    if(guest===2){
      boy=game.resident15(2,.485,{})
      car.add(boy)
      boy.position.set(.35,.66,-1.2)
      for(const arm of ['Right','Left'])boy.getObjectByName(arm+'2').rotation.x=-.9
      for(const k of ['RLeg','LLeg'])boy.getObjectByName(k+'2').rotation.x=-1.41
    }
    const trim=guest===3?0xee838b:guest===2?0xf8bb46:0x488d86
    game.makeObj13(()=>{
      b(trim,0,.56,-1.633,.62,.2,.045,.018)
      b(0xffedcf,0,.55,-1.664,.31,.07,.017)
      for(const sign of [-1,1]){
        b(trim,.85*sign,.81,-.09,.04,.1,.88)
        b(0x713f36,.37*sign,1.09,-1.52,.66,.42,.11,.055)
      }
      b(trim,boy?-.34:.34,.99,-1.14,.67,.1,.67,.045)
    },car)
    trip={car,t:0,sections,tokens,lane:-1,score:0,boy,scale:game.cat.scale.clone(),face:car.getObjectByName('Face'+driver)}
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
      const [name]=rides[guest],reward=score>=4?2:1
      game.data.windmills9=(game.data.windmills9||0)+score
      const days=game.data.roadDays11??={}
      const gain=days[guest]===game.day()?0:reward
      if(gain){
        days[guest]=game.day()
        game.memory12(name,'和 Lion 一起去西郊。'+(score?'在路边收集了 '+score+' 枚风车。':rides[guest][3]),gain)
      }else game.save()
      game.speak((back?'到家了':'到乐园啦')+' · '+name+(gain?' 好感 +'+gain:' 同行')+' · 风车 × '+score,3.1)
      return
    }
    const k=game.keys
    if(k.a||k.arrowleft)r.lane=-1
    if(k.d||k.arrowright)r.lane=1
    const v=r.lane*1.65-r.car.position.x
    r.car.position.x+=v*(1-Math.exp(-dt*5))
    r.car.rotation.y=Math.PI-v*.087
    r.face.rotation.y=.08*Math.sin(r.t*2)+v*.1
    if(r.boy){
      r.boy.getObjectByName('Face2').rotation.y=-.46+.2*Math.sin(r.t*2)
      r.boy.getObjectByName('Right2').rotation.x=-1.85-.65*Math.sin(r.t*4)
    }
    game.cat.scale.setScalar(.55)
    game.cat.position.copy(r.car.localToWorld(game.v(r.boy?-.34:.34,1.04,-1.14)))
    game.cat.rotation.y=r.car.rotation.y+(r.boy?1:-1)*(2.24+.58*Math.sin(r.t*1.31))
    const [name,,hello,chat,bye]=rides[guest]
    const line=r.back?(r.t<10?'坐稳啦，咱们回家咯。':bye):r.t<5?hello:chat
    if(line!==r.spoken){
      r.spoken=line
      r.line.textContent=name+' · '+line+'\n左右换道，沿路收集风车'
    }
    game.moving=[];game.done=null
    r.sections.forEach((g,i)=>g.position.z=(i*4+10*r.t)%52-34)
    r.tokens.forEach((g,i)=>{
      g.position.z=10*r.t-18-i*18;g.rotation.z=3*r.t
      if(g.visible&&Math.abs(g.position.z-2.6)<1.9&&Math.abs(r.car.position.x-g.position.x)<1.07){
        g.visible=false;r.score++;game.ding(610+r.score*62)
      }
    })
    r.status.textContent=(r.back?'回家 · 29 幢':'西郊 · 风铃乐园')+'　'+(8.4-.6*r.t).toFixed(1)+' km　✿ '+r.score+'/6'
  }
}
