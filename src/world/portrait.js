export function registerPortrait9(game){
  let shot,view
  // Camera-only overrides. Player position and the saved angle are never replaced.
  function layout(){
    if(view)return view
    const css=document.createElement('style')
    css.textContent=`
    body.inShot9>:is(#nav10,#pins,#doorLights,#pcTools,#destinations,#straight,#wallet19,#bag20,#story5,#forecast,#bench,#say,#pairWave,#skyFX,#daybar,#dock,#where,#hint,#tasks9,#fold18,#pet,#weather){display:none!important}
    #shot9{position:fixed;inset:0;z-index:1100;touch-action:none;display:flex;flex-direction:column;justify-content:space-between;align-items:center;background:linear-gradient(#43321133,transparent 14%,transparent 62%,#33160959);padding:calc(14px + env(safe-area-inset-top)) 12px calc(16px + env(safe-area-inset-bottom));color:#483122}
    #shot9[hidden]{display:none}
    #shot9 header,#shot9 footer{display:flex;gap:8px;align-items:center}
    #shot9 header{justify-content:space-between;width:min(100%,800px)}
    #shot9 button,#shot9 strong{margin:0;background:#fff8e8;color:#2d594c;border-radius:28px;font-family:inherit;font-weight:700;font-size:15px;line-height:1.3;padding:11px 17px;border:none;box-shadow:0 2px 10px #331a1322}
    #shot9 button[aria-pressed=true],#shot9 footer button:first-child{background:#245c4e;color:#fffbed}
    #shot9 section{width:min(550px,100%);text-align:left;padding:15px 20px;background:#fff9e9fa;border:2px solid #ffeace;border-radius:23px;box-shadow:0 7px 30px #47251633}
    #shot9 small{color:#a45032;font-size:14px}
    #shot9 p{font-size:17px;line-height:1.44;margin:6px 0 13px}
    #shot9 footer{flex-wrap:wrap}
    #shot9 button:focus-visible{outline:3px solid #fdb446}
    @media(max-height:520px),(max-width:490px){#shot9{padding:8px}#shot9 section{padding:9px 14px}#shot9 p{font-size:14px;margin:2px 0 6px}#shot9 button,#shot9 strong{font-size:13px;padding:8px 11px}}
    @media(max-height:520px) and (orientation:landscape){#shot9 section{width:43%;align-self:flex-start}#shot9 header{width:100%}}
    `
    document.head.append(css)
    const panel=document.createElement('div')
    panel.id='shot9';panel.hidden=true
    const make=(type,text='')=>{const el=document.createElement(type);el.textContent=text;return el}
    const header=make('header'),title=make('strong'),modes=make('div'),front=make('button','近景'),top=make('button','俯视'),exit=make('button','返回')
    const content=make('section'),tag=make('small'),line=make('p'),footer=make('footer')
    line.setAttribute('aria-live','polite')
    modes.append(front,' ',top);header.append(title,modes,exit)
    content.append(tag,line,footer);panel.append(header,content)
    document.body.append(panel)
    const angle=up=>{
      if(!shot)return
      shot.up=up;front.setAttribute('aria-pressed',String(!up));top.setAttribute('aria-pressed',String(up))
    }
    front.onclick=()=>angle(false);top.onclick=()=>angle(true);exit.onclick=()=>game.closePortrait9()
    window.addEventListener('keydown',e=>{
      if(!shot)return
      if(e.key==='Escape'){game.closePortrait9();e.preventDefault()}
      e.stopImmediatePropagation()
    },true)
    return view={panel,angle,exit,title,tag,line,footer}
  }
  game.closePortrait9=()=>{
    if(!shot)return
    const {o,y,rotation,arm,armRot,head,headRot,hidden}=shot
    o.position.y=y;o.rotation.copy(rotation)
    if(arm)arm.rotation.copy(armRot)
    if(head)head.rotation.copy(headRot)
    for(const obj of hidden)obj.visible=true
    shot=null
    document.body.classList.remove('inShot9');view.panel.hidden=true
    game.resetKeys()
  }
  game.inShot9=o=>shot?.o===o
  game.petPortrait9=()=>game.visiting()&&game.homePets9?.[0]?.open()
  game.meet9=(o,name,kind,pet,back,other)=>{
    if(!game.visiting()||!o?.parent)return
    game.closePortrait9();game.wake();game.resetKeys()
    const ui=layout()
    const arm=pet?o.getObjectByName(kind==='黑柴'?'Shin3':'Shin1'):o.getObjectByName('Wave')||o.children.find(m=>m.name?.startsWith('Right'))
    const head=o.getObjectByName('Puppy')||o.getObjectByName('Muzzle9')||o.children.find(m=>m.name?.startsWith('Face'))
    const hidden=[game.cat,...game.homePets9.map(x=>x.o),game.host9].filter(obj=>obj!==o&&obj?.visible)
    for(const obj of hidden)obj.visible=false
    shot={o,pet,name,y:o.position.y,rotation:o.rotation.clone(),arm,armRot:arm?.rotation.clone(),head,headRot:head?.rotation.clone(),hidden,tilt:.24,action:'',start:game.clock}
    document.body.classList.add('inShot9');ui.panel.hidden=false
    ui.title.textContent=name+' · '+kind
    const dog=['黑柴','萨摩耶'].includes(kind)
    ui.line.textContent=pet?dog?name+'把前爪并在一起，眼睛跟着你的手转。':name+'歪着脑袋，尾巴尖轻轻打了个弯。':game.raining()?'雨声刚好。靠过来，听窗子在唱什么。':'Lion，抬头看看我。今天想聊点什么？'
    ui.angle(false);ui.footer.replaceChildren()
    function update(){ui.tag.textContent=game.homeNumber+' 幢　·　好感 '+(game.social12().ties[name]||0)}
    function add(label,fn){
      const button=document.createElement('button');button.textContent=label;button.onclick=fn;ui.footer.append(button)
    }
    function react(action,msg){
      shot.start=game.clock;shot.action=action
      if(pet&&game.homeNumber===24)game.event9?.('play')
      const days=game.data.portraitDays9??={}
      if(days[name]!==game.day()){
        days[name]=game.day()
        game.memory12(name,msg,1);update();msg+='　好感 +1'
      }
      ui.line.textContent=msg
    }
    update()
    add(pet?'摸摸头':'打招呼',()=>react('tilt',pet?dog?'它蹭了蹭手心，又悄悄把脑袋往上顶了顶。':'它歪着脑袋呼噜起来，像一台小小的发动机。':'喵！我学得像不像？'))
    add(pet?dog?'握爪':'逗一逗':'挥挥手',()=>react('paw',pet?name+'抬起小爪，在你掌心轻轻拍了一下。':'路过我家时记得抬头，我在窗边等你。'))
    if(other)add('换一只',()=>{game.closePortrait9();other()})
    add(pet?'继续玩':'继续聊天',()=>{game.closePortrait9();back()})
    ui.exit.focus?.({preventScroll:true})
  }
  game.portraitFrame9=dt=>{
    if(!shot)return
    if(!game.visiting()||game.E13.running||game.dialog.open)return game.closePortrait9()
    const {o,arm,armRot,head,headRot,pet,up,action,start}=shot
    const age=game.clock-start,wave=Math.sin(Math.PI*Math.min(1,age/1.92)),paw=action==='paw'?wave:0
    shot.tilt+=((up?1.07:.24)-shot.tilt)*(1-Math.exp(-dt*8))
    const tilt=shot.tilt
    o.rotation.set(-.05*paw,.09*Math.sin(game.clock*1.5),.018*Math.sin(game.clock*2.7))
    o.position.y=shot.y+.012*Math.sin(game.clock*4)+.05*paw
    if(arm){arm.rotation.copy(armRot);arm.rotation.x-=paw*(pet?1.31:1.82);arm.rotation.z+=paw*(.32+.19*Math.sin(age*12))}
    if(head){
      head.rotation.copy(headRot)
      if(pet){head.rotation.x-=tilt*.62;head.rotation.z+=.07*Math.sin(game.clock*2.1)}
      if(action==='tilt')head.rotation.z+=wave*.18*Math.sin(age*4.5)
    }
    const cam=game.cam,p=o.position,aspect=innerWidth/innerHeight,wide=innerHeight<=520&&aspect>1
    const h=Math.max(pet?2.68:4.12,(pet?1.94:2.92)/aspect)*o.scale.x,w=h*aspect
    const centre=game.v(p.x-(wide?.201*w:0),p.y+(pet?.79:1.26)*o.scale.x,p.z+(pet?.26:0))
    const target=centre.clone().add(game.v(0,-Math.cos(tilt),Math.sin(tilt)).multiplyScalar(wide?0:h*.075))
    Object.assign(cam,{left:-w/2,right:w/2,top:h/2,bottom:-h/2})
    cam.position.copy(target).add(game.v(.016,Math.sin(tilt),Math.cos(tilt)).multiplyScalar(12))
    cam.lookAt(target);cam.updateProjectionMatrix();cam.updateMatrixWorld()
  }
}
