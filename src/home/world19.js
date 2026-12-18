export function registerPersonalWorld19(game){
  let bar,prev=''
  const inside=()=>game.level===7&&game.shop7==='cottage19'
  const busy=()=>game.E13.running||game.playing9||game.auto10||game.walk10||game.dining10||game.mini10||game.dialog.open
  const clear=()=>{
    game.wake()
    game.resetKeys()
    game.$('#district').classList.remove('large')
    game.shop7=game.keeper7=null
    game.arm7=false
  }
  game.enter19=()=>{
    if(!game.profile19||busy())return
    clear()
    game.shop7='cottage19'
    game.go(7,0,3.2)
    game.focus.set(0,1.33,0)
    game.tilt=.69
    game.rot=.39
    game.zoom=.94
    game.hideLabels=true
    game.hud19()
  }
  game.out19=then=>{
    if(!inside())return
    clear()
    game.go(4,3,-9)
    game.hud19()
    if(typeof then==='function')then()
    else game.speak(game.data.trip19?.shell?'沿着湖边走走吧。':'沿湖往北走，找找水边的贝壳。',3)
  }
  function remember(change){
    const before=game.data.trip19
    game.data.trip19={...before,...change}
    if(game.save())return true
    game.data.trip19=before
    game.speak(game.profileError19||'未能保存，请检查浏览器存储空间。')
    return false
  }
  let shell
  game.shore19=()=>{
    if(!game.profile19||game.data.trip19?.shell)return
    const item=game.makeObj13(()=>{
      for(let i=-3;i<=3;i++){
        const a=i*.33
        const part=game.egg(i%2?0xffb8a0:0xffefc9,3+.14*Math.sin(a),.15,-12-.14*Math.cos(a),.12,.14,.43)
        part.rotation.y=-a
      }
      game.egg(0xfffcdf,3,.21,-12,.13,.13,.13)
    })
    shell=item
    game.targets.push([item,3,-12,collect])
  }
  function collect(){
    if(game.level!==4||busy())return
    const p=game.cat.position
    if(Math.hypot(p.x-3,p.z+12)>14)return game.speak('先回小屋，再从门口去湖边。')
    game.move(3,-12,()=>{
      if(game.level!==4||Math.hypot(p.x-3,p.z+12)>.7)return
      if(!game.data.trip19?.shell&&remember({shell:true,date:game.day()})){
        if(shell)shell.visible=false
        game.show('第一件纪念品','捡到一枚粉白色的湖贝。回家后，窗台上有个地方刚好放得下。',[['带回小家',game.enter19],['继续散步',()=>{}]])
      }
    })
  }
  function interact(k){
    if(!inside()||busy())return
    const p=game.profile19,[x,z]=game.points19[k]
    game.move(x,z,()=>{
      if(!inside()||Math.hypot(x-game.cat.position.x,z-game.cat.position.z)>.72)return
      const r=p.inbox[0], trip=game.data.trip19
      if(k==='tea'){
        const note=r?r.from+' 留下了'+['','一束花','一封信','一块小蛋糕'][r.gift]+'。\n'+r.text:p.note||'两只杯子，一只留给远方的朋友。'
        game.show('桌边的便签',note,[[game.tourCode19?'给屋主回信':'布置小屋 · 邀请朋友',editor],['收好便签',()=>{}]])
      }else if(k==='window'){
        if(!trip?.shell)return game.show('窗边有个空位','去金鸡湖散步，捡一枚贝壳放在这里吧。',[['出门去湖边',()=>game.out19()],['再待一会儿',()=>{}]])
        game.show('窗台上的湖贝',trip.date+' · 金鸡湖\n'+(p.pet?p.cat+' 用爪尖轻轻碰了一下，贝壳在木头上打了个转。':'把贝壳举到耳边，楼下刚好有风吹过树梢。'),[['放回窗台',()=>{}]])
      }else{
        game.data.mood=Math.min(100,game.data.mood+5)
        if(remember({rest:game.day()}))game.speak(p.pet?p.cat+' 把下巴搁在软垫边上，眯了一会儿。':'靠着软垫坐了一会儿，肩膀终于放松了。')
      }
    })
  }
  function change(patch){
    if(!game.updateProfile19(patch))return game.speak(game.profileError19||'修改未保存，请重新打开小家。')
    const {x,z}=game.cat.position
    const view=[game.tilt,game.rot,game.zoom]
    game.wake()
    game.go(7,x,z)
    ;[game.tilt,game.rot,game.zoom]=view
    game.focus.set(0,1.33,0)
    game.hud19()
  }
  function editor(){
    if(!game.save()&&!game.profileError19)return game.speak('存储空间不足，请先检查存档。')
    location.hash=game.tourCode19||'home-'+game.profile19.id
    location.reload()
  }
  game.menu19=()=>{
    if(busy())return
    const p=game.profile19
    const options=inside()?[['换色调 · '+['杏花粉','晴空蓝','奶油绿'][p.theme],()=>change({theme:(p.theme+1)%3})],[game.tourCode19?'返回邀请 · 写回信':'布置与串门',editor],['画质与操作',()=>game.$('#bench').open=true]]:
      [['回我的小家',game.enter19],['去李公堤',()=>game.jumpTo('north')],['逛南门街',()=>game.jumpTo('street')],['去湖边',()=>game.jumpTo('lake')],[game.tourCode19?'返回邀请 · 写回信':'布置与串门',editor]]
    game.show(p.title,(p.pet?p.cat:p.name)+' · '+(game.data.trip19?.shell?'窗台上有一枚金鸡湖的贝壳。':'第一次散步，去湖边捡一枚贝壳吧。'),[...options,['关闭',()=>{}]])
  }
  game.hud19=()=>{
    if(!game.profile19||document.body?.nodeType!==1)return
    const p=game.profile19,indoor=inside()
    if(!bar){
      bar=document.createElement('div')
      bar.id='travel19'
      const style=document.createElement('style')
      style.textContent=`
      body.private19 :is(#wallet19,#bag20,#pcTools,#destinations,#bench:not([open]),#story5,#forecast,#pet,#hint,#tools,#where,#weather,#floors,#nav10,#dock){display:none!important}
      body.room19 :is(#district,#fold18,#doorLights){display:none!important}
      #travel19{position:fixed;z-index:28;inset:0;pointer-events:none;color:#244f43;font:600 14px system-ui}
      #travel19>div{position:absolute;display:flex;align-items:center;gap:6px;left:max(12px,env(safe-area-inset-left));right:max(12px,env(safe-area-inset-right));top:calc(12px + env(safe-area-inset-top))}
      #travel19>div+div{top:auto;bottom:calc(14px + env(safe-area-inset-bottom));justify-content:center}
      #travel19 button{font:inherit;color:inherit;pointer-events:auto;padding:10px 17px;min-height:46px;line-height:1.3;border-radius:24px;background:#fffdf0f7;box-shadow:0 3px 10px #41392926;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      #travel19 button:first-child{max-width:48vw}
      #travel19 .space{margin-right:auto}
      #travel19 .go{background:#225e51;color:#fffde9}
      @media(max-width:600px),(max-height:460px){#travel19 button{font-size:13px;padding:9px 11px}#travel19>div{gap:4px}}
      body.private19:not(.room19) #travel19>div+div{justify-content:flex-end}
      `
      document.head.append(style);document.body.append(bar)
    }
    const visible=!busy()&&!game.pcKeys.open&&!game.$('#bench').open&&game.$('#planner13').hidden&&!document.getElementById('phone16')&&!game.$('#district').classList.contains('large')&&!document.body.classList.contains('inShot9')
    const near=game.level===4&&Math.hypot(game.cat.position.x-3,game.cat.position.z+12)<13
    const key=[visible,indoor,game.level,p.night,near,!!game.data.trip19?.shell,game.profileError19].join()
    if(key===prev)return
    prev=key
    bar.hidden=!visible
    document.body.classList.toggle('private19',visible||game.dialog.open)
    document.body.classList.toggle('room19',indoor)
    if(!visible)return
    const top=document.createElement('div'),bottom=document.createElement('div')
    bar.replaceChildren(top,bottom)
    function add(el,label,fn,cls=''){
      const btn=document.createElement('button')
      btn.textContent=label;btn.className=cls;btn.onclick=fn;el.append(btn)
    }
    if(game.profileError19){add(top,'进度已变动 · 刷新',()=>location.reload(),'go');return}
    add(top,indoor?(game.tourCode19?'访客 · ':'')+p.title+'  ›':(p.pet?p.cat:p.name)+' · 旅行  ›',game.menu19,'space')
    if(indoor){
      add(top,p.night?'看晨光':'开夜灯',()=>change({night:!p.night}))
      add(top,game.tourCode19?'写回信':'布置',editor)
      add(bottom,'读便签',()=>interact('tea'))
      add(bottom,'歇一歇',()=>interact('sofa'))
      add(bottom,'去窗边',()=>interact('window'))
      add(bottom,'去湖边',()=>game.move(0,4.84,()=>game.out19()),'go')
    }else{
      add(top,'回小家',game.enter19,'go')
      if(near&&!game.data.trip19?.shell)add(bottom,'捡一枚湖贝',collect,'go')
      else if(game.level===4)add(bottom,'去哪里',game.menu19)
    }
  }
}
