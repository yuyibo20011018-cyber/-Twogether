export function registerStrollers(game){
  game.buildStrollers15=()=>{
    const {box:b,cyl:c,egg:e,twig,v,makeObj13:make,batch}=game
    const skin=0xffcc9e,ink=0x382a31,cream=0xfff6da,rose=0xe97460,denim=0x405d76,straw=0xe9ba65,green=0x368075
    const sin=Math.sin,cos=Math.cos
    // Local forward is +Z. Place articulated subgroups before batching fixed details.
    function part(parent,x,y,z,fn){
      const obj=make(fn,parent)
      obj.position.set(x,y,z)
      batch(obj)
      return obj
    }
    function resident(x,z,style,shirt,hair){
      const root=game.group(),artist=style===1,walker=style===2
      root.position.set(x,.064,z)
      const coat=part(root,0,0,0,()=>{
        e(shirt,0,.82,0,.69,.83,.48)
        c(cream,0,1.15,0,.4,.07)
        c(denim,0,.525,0,.57,.22,.46)
        for(let j=0;j<3;j++)e(cream,0,1-j*.14,.23,.038,.038,.038)
        if(artist){
          b(cream,0,.77,.215,.48,.58,.062,.026)
          for(let i=0;i<3;i++)e([denim,straw,rose][i],i*.1-.11,.68+i*.036,.255,.09,.11,.018)
        }
        if(walker){
          twig(v(-.21,1.16,.13),v(.31,.59,.16),.058,cream)
          b(0xb6653c,.29,.64,.14,.32,.32,.16,.06)
          e(straw,.29,.7,.228,.06,.06,.04)
        }
      })
      const head=part(coat,0,1.43,0,()=>{
        e(hair,0,.04,-.075,.89,.86,.76)
        e(skin,0,0,.065,.826,.754,.75)
        for(const s of [-1,1]){
          e(skin,.4*s,-.03,.03,.14,.194,.13)
          e(ink,.145*s,-.018,.414,.055,.107,.045)
          e(0xf39883,.235*s,-.099,.353,.115,.052,.026)
          e(hair,.25*s,.24,.262,.33,.25,.19,-s*.45)
        }
        e(ink,0,-.129,.416,.083,.027,.032)
        if(artist){
          e(rose,0,.354,-.04,.955,.36,.87,.16)
          c(ink,-.1,.54,0,.073,.102)
          for(let s of [-1,1])e(hair,.39*s,-.139,-.09,.27,.55,.38,-.22*s)
        }else{
          c(straw,0,.286,0,1.23,.057)
          e(straw,0,.34,0,.89,.475,.87)
          c(walker?rose:denim,0,.365,0,.902,.092)
          if(walker)e(hair,0,-.1,-.42,.42,.6,.39,.2)
          else e(cream,0,-.12,.425,.25,.08,.056)
        }
      })
      const arms=[],legs=[]
      for(const s of [-1,1]){
        arms.push(part(coat,s*.307,1.054,0,()=>{
          e(shirt,0,-.118,0,.214,.337,.252)
          e(skin,0,-.343,0,.146,.32,.16)
          e(skin,0,-.48,0,.16,.16,.17)
        }))
        legs.push(part(root,s*.146,.51,0,()=>{
          c(denim,0,-.177,0,.207,.38)
          e(cream,0,-.413,.042,.234,.195,.34)
          b(shirt,0,-.456,.059,.222,.065,.292,.024)
        }))
      }
      const canopy=part(root,0,2.33,0,()=>{
        c(ink,.53,-.723,-.11,.035,1.46)
        e(shirt,0,0,0,2.18,.64,2.18)
        c(cream,0,-.06,0,2.185,.054)
        c(ink,0,.32,0,.073,.19)
      })
      canopy.visible=game.raining()
      return {root,head,arms,legs,canopy}
    }
    const fisher=resident(3.74,-56,0,green,0x86766a)
    fisher.root.rotation.y=1.37
    fisher.arms[0].rotation.x=-1.46
    fisher.arms[1].rotation.x=-1.28
    const rod=part(fisher.root,0,1.1,.44,()=>{
      twig(v(-.31,-.097,-.12),v(.3,.013,.24),.065,0xb6874a)
      twig(v(.3,.013,.24),v(.3,.84,2.66),.044,ink)
      twig(v(.3,.84,2.66),v(.3,.89,3.24),.027,ink)
      twig(v(.3,.89,3.24),v(.3,-1.4,3.24),.012,cream)
      e(rose,.3,-1.348,3.24,.117,.244,.117)
    })
    const artist=resident(37.58,-42.82,1,0x75a2c0,0x4b3131)
    artist.root.rotation.y=-.28
    artist.arms[0].rotation.x=-1.16
    const canvas=part(artist.root,0,.75,.68,()=>{
      for(const s of [-1,1])twig(v(.4*s,-.73,0),v(0,.71,0),.049,0x875535)
      b(0x8d5c34,0,.195,0,.9,.74,.057)
      b(cream,0,.195,.034,.85,.679,.022)
      b(0x9dd6da,0,.204,.055,.737,.54,.02)
      e(straw,.18,.345,.074,.153,.153,.018)
      for(let i=0;i<3;i++)e([green,0x79b18b,0x4b9475][i],i*.183-.188,.15,.079+i*.011,.354,.196,.029)
      b(cream,-.044,.103,.114,.152,.111,.019)
      b(ink,-.044,.168,.116,.201,.036,.019)
    })
    part(artist.arms[1],0,-.47,0,()=>{
      twig(v(.047,.079,0),v(-.16,-.214,.16),.031,0x83593a)
      e(rose,-.16,-.214,.16,.056,.107,.05)
    })
    const walker=resident(53,-2.88,2,rose,ink)
    const paws=[]
    const pup=part(walker.root,-.49,0,.94,()=>{
      e(cream,0,.32,0,.4,.428,.72)
      e(straw,0,.35,-.14,.415,.402,.41)
      c(green,0,.482,.26,.418,.106)
      e(cream,0,.603,.31,.554,.494,.495)
      for(const s of [-1,1]){
        e(0xb86b3c,s*.23,.623,.283,.195,.45,.275,s*.27)
        e(ink,s*.1,.62,.539,.047,.067,.042)
      }
      e(ink,0,.543,.57,.083,.075,.049)
      e(rose,0,.479,.548,.072,.097,.024)
    })
    const tail=part(pup,0,.38,-.28,()=>e(cream,0,.119,-.068,.107,.34,.114,-.16))
    for(const side of [-1,1])for(const end of [-1,1])
      paws.push(part(pup,.11*side,.265,.196*end,()=>e(cream,0,-.121,0,.127,.283,.134)))
    const stories=[
      ['阿桥伯','等鱼咬钩','我这漂三分钟没动过。你蹲下来，它就沉了一寸。难道鱼也喜欢看猫？','盯着鱼漂','鱼漂一抖，阿桥伯收起一片柳叶。“今晚就叫它柳叶鱼吧。”','用尾巴打拍子','阿桥伯跟着哼起小调。一圈小鱼游到岸边，像来听评弹的。'],
      ['阿绫','看看画','还差一笔。你说，桥洞里应该有人撑船，还是有只猫在打呼噜？','画一只睡猫','画纸上多了两只尖耳朵。阿绫小声说：“船要慢点开，别把它吵醒。”','画上小船','阿绫把笔往旁边一歪，小船有了一条白尾巴。“糟了，还是画成猫了！”'],
      ['晴子和麦芽','和小狗玩','麦芽说它闻到面包了。可这条堤上只有我拎着的空袋子。你能帮它找找吗？','闻闻草帽','麦芽踮起脚，晴子摘下草帽。帽檐里居然卡着一粒芝麻。','绕着袋子跑','麦芽追你跑了两圈，尾巴把袋子拍得扑扑响。晴子笑弯了腰。']
    ]
    let bounce=-1
    function bind(actor,i,x,z){
      const [name,label,line,a,endA,b,endB]=stories[i]
      const talk=()=>{
        if(game.level!==4||game.E13.running||game.dialog.open)return
        const book=game.data.lakeChats15??={}
        const reply=k=>{
          book[i]=k
          game.save()
          if(i===2)bounce=game.clock+2
          game.show(name,k===1?endA:endB,[['再见啦',()=>{}]])
        }
        const remembered=book[i]?'上次，'+(book[i]===1?endA:endB)+'　这次呢？':line
        game.show(name,(game.raining()?'雨点落在伞上，噼啪响。':game.night?'水面映着一溜灯笼。':'')+remembered,[[a,()=>reply(1)],[b,()=>reply(2)],game.bondOption17(i),['挥挥爪子',()=>game.speak('明天还来呀！')]])
      }
      const target=[actor.root,x,z,talk]
      game.targets.push(target)
      game.bondProp17(i,target,k=>{
        if(i===2)bounce=game.clock+2
        game.action=i===2?'hop':i===1&&k?'nap':'eat'
        game.end=game.clock+2
        game.idle=game.clock
        game.speak(['阿桥伯把钓箱往边上挪了挪。','阿绫换了支细笔，开始描你的胡须。','麦芽高兴得跳了起来。'][i])
      })
      game.mark(name+' · '+label,actor.root.position.x,2.56,actor.root.position.z,()=>game.move(target[1],target[2],talk),4)
      return [target,game.pins.at(-1).point]
    }
    bind(fisher,0,2.68,-56)
    bind(artist,1,36.34,-43.24)
    const [target,pin]=bind(walker,2,53,-1.63)
    let phase=0,last=game.clock
    game.motions.push(()=>{
      const t=game.clock,dt=Math.min(.1,t-last)
      last=t
      if(game.level!==4)return
      fisher.canopy.visible=artist.canopy.visible=walker.canopy.visible=game.raining()
      fisher.head.rotation.x=.14+.11*sin(t*1.7)
      rod.rotation.x=.018*sin(t*2)+.055*Math.min(0,sin(t*.96))**8
      artist.head.rotation.y=.41*sin(t*.92)
      artist.arms[1].rotation.x=-1.38+.19*cos(t*4)
      artist.arms[1].rotation.z=-.26+.11*sin(t*5)
      canvas.rotation.x=.021*sin(t*.8)
      const pos=walker.root.position,cat=game.cat.position
      const wait=game.done?.follow17===target||game.done===target[3]||Math.hypot(pos.x-cat.x,pos.z-cat.z)<2||game.dialog.open
      if(!wait)phase+=dt*.28
      pos.x=53+6.25*sin(phase)
      walker.root.rotation.y=Math.atan(11*cos(phase))
      pin.x=target[1]=pos.x
      const step=wait?0:sin(31*phase)*Math.min(1,Math.abs(3*cos(phase)))
      walker.arms.forEach((arm,i)=>{
        arm.rotation.x=(i?1:-1)*step*.53
        walker.legs[i].rotation.x=-arm.rotation.x
      })
      walker.head.rotation.y=.29*sin(phase*4)
      pup.position.y=(bounce>t?.21:.036)*Math.abs(sin(t*7))
      tail.rotation.z=.76*sin(t*13)
      paws.forEach((leg,i)=>leg.rotation.x=step*([0,3].includes(i)?1:-1)*.65)
    })
  }
}
