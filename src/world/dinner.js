export function registerDinner10(game){
  let p
  game.dining10=false
  function diningRoom(){
    const {box:b,egg:e,cyl:d}=game,obj=game.stage20(p,0xf6cf9a,7)
    const oak=0xa85d3a,ivory=0xfff2d1,pine=0x397f71
    game.batch(obj(()=>{
      for(let j=0;j<19;j++) b(j%2?0xe8b578:0xf2c68c,0,-.06,j*.61-4,21,.1,.6)
      b(0xffdda8,0,2.8,-4,21,6,.2)
      b(oak,0,2.48,-3.8,5.2,3.2,.18)
      b(0x33466a,0,2.5,-3.69,4.95,2.94,.05)
      e(0xffefb0,.85,3.46,-3.62,.55,.55,.07)
      for(let j=0;j<12;j++){
        let x=(j-5.5)*.4,h=1+(j*7%5)*.22
        b(0x202e51,x,h/2+.86,-3.6,.39,h,.04)
        for(let i=0;i<3;i++)b((i+j)%3?0xf8c261:0x586589,x, .67+h-.25*i,-3.56,.14,.12,.03)
        e(ivory,x,2.9+.17*(j*7%6),-3.61,.04,.04,.04)
      }
      b(oak,0,2.5,-3.45,.085,3,.11)
      b(oak,0,1,-3.45,5.4,.13,.5)
      for(let s of [-1,1]){
        for(let j=0;j<5;j++)d(j%2?0x45968c:pine,s*(2.08+.16*j),2.4,-3.39,.22,3.55)
        b(oak,4*s,.69,-3.44,1.94,1.4,.79,.05)
        b(ivory,4*s,1.4,-3.44,2.05,.12,.9,.04)
        d(0xf68952,4*s,1.71,-3.4,.45,.49)
        for(let j=-2;j<=2;j++)e(j%2?pine:0x84ab52,4*s+j*.18,2.25-.1*Math.abs(j),-3.43,.25,.84,.26,-.47*j)
        for(let t of [-1,1])b(oak,1.57*s,.52,.74*t,.14,1.04,.14)
      }
      d(0xbb573b,0,.012,0,6.65,.03,4.9)
      d(0xf9cb7d,0,.031,0,6.3,.02,4.57)
      b(oak,0,1.11,0,3.76,.17,1.9,.075)
      b(0xf7d391,0,1.2,0,3.72,.025,1.87,.012)
      b(0xcf5942,0,1.22,0,3.7,.018,.83)
      for(let s of [-1,1]){
        for(let side of [false,true]){
          let x=(side?2.33:.87)*s,z=side?.07:-1.46
          b(oak,x,.35,z,.66,.67,.64,.05)
          b(pine,x,.68,z,.82,.14,.8,.065)
          b(oak,x+(side?s*.42:0),.94,z-(side?0:.42),side?.1:.82,1.16,side?.79:.1,.04)
          let a=side?s*1.54:x,c=side?z:-.68
          e(pine,a,1.31,c,.39,.25,.39)
          e(ivory,a,1.4,c,.345,.135,.345)
          d(0xe67b47,a-.32*s,1.33,c+.04,.16,.22)
          d(0x894329,a-.32*s,1.442,c+.04,.135,.01)
          for(let i of [0,1]) b(oak,a,1.24,c+.23+i*.045,.45,.024,.024)
        }
        d(ivory,.8*s,1.25,.14,.56,.058)
        for(let j=0;j<7;j++)e(s>0?0x76a74d:0xd95b32,s*.8+.16*Math.cos(j),1.34,.14+.16*Math.sin(j),.19,.15,.18)
      }
      e(ivory,0,1.26,0,1.13,.12,.64)
      e(0xe69b52,0,1.33,0,.84,.2,.35)
      e(0xdb734d,-.39,1.33,0,.21,.09,.36)
      e(0x452c20,.29,1.425,.025,.045,.04,.05)
      for(let j=-2;j<3;j++)b(pine,.088*j,1.43,0,.04,.023,.18,0,0,.43)
      d(oak,1.13,.39,1.48,1,.73)
      e(pine,1.13,.77,1.48,1.19,.28,1.14)
      d(0x568abd,.58,1.29,.71,.42,.14)
      for(let j=0;j<8;j++)e(0xfcad82,.58+.13*Math.cos(j),1.38,.71+.13*Math.sin(j),.1,.085,.1)
    }))
    p.steam=Array.from({length:5},()=>obj(()=>e(ivory,0,0,0,.045,.09,.05)))
    p.family=[0,1,2,3].map(i=>{
      let s=i%2?1:-1,side=i>1
      const a=game.actor20(p,i,s*(side?2.33:.87),side?.07:-1.46,[0x648ca7,0xef9266,0xefb63f,0xe78795][i])
      a.position.y=.078
      a.rotation.y=-s*(side?1.18:.2)
      const part=k=>a.getObjectByName(k+i)
      for(let k of ['RLeg','LLeg'])part(k).rotation.x=-1.41
      part('Left').rotation.x=-1.27
      return {face:part('Face'),arm:part('Right'),s}
    })
    p.cat=game.actor20(p,-1,1.15,1.51)
    p.cat.position.y=.9
    p.cat.rotation.y=-.92
    p.head=p.cat.getObjectByName('KittyHead')
    p.cam=new game.T.OrthographicCamera(-8,8,5,-5,.1,95)
  }
  game.dinnerFrame10=dt=>{
    if(!p)return false
    const t=p.t+=dt
    game.idle=game.clock
    p.family.forEach(({face,arm,s},i)=>{
      face.rotation.y=-s*(.11+.16*Math.sin(t*1.5+i))
      face.rotation.x=(p.who===i?.03:.009)*Math.sin(t*6+i)
      arm.rotation.x=-1.32-.42*(1+Math.sin(t*2.4+i))
    })
    if(p.head)p.head.rotation.x=.17*Math.sin(t*3)
    p.steam.forEach((o,i)=>{
      const k=(t*.61+i*.2)%1
      o.position.set(.13*Math.sin(i*5+t),1.46+.47*k,.04)
      o.scale.setScalar(Math.sin(k*Math.PI))
    })
    const cam=p.cam,ratio=innerWidth/innerHeight
    const ease=1-Math.exp(-dt*5)
    p.x+=((p.wide?0:[-.69,.69,-.98,.98,.88][p.who])-p.x)*ease
    p.span+=((p.wide?6.35:4.65)-p.span)*ease
    const h=Math.max(p.span,(p.span*1.32)/ratio)
    cam.left=-(cam.right=h*ratio/2)
    cam.bottom=-(cam.top=h/2)
    cam.position.set(p.x*.2,5.84,12)
    cam.lookAt(game.v(p.x,1.12-h*.091,0))
    cam.updateProjectionMatrix()
    game.r.render(p.room,cam)
    return true
  }
  game.closeDinner10=()=>{
    if(!p)return
    document.body.classList.remove('dinner10')
    p.el.remove()
    p.room.traverse(o=>{if(o.isInstancedMesh)o.dispose()})
    p.room.clear()
    p=null
    game.dining10=false
    game.resetKeys()
  }
  globalThis.window?.addEventListener('keydown',e=>{
    if(!p)return
    if(e.key==='Escape')game.closeDinner10()
    e.stopImmediatePropagation()
  },true)
  game.dinner10=()=>{
    if(p||game.playing9||game.E13.running)return
    game.closePortrait9?.()
    if(game.dialog.open)game.dialog.close()
    game.wake()
    game.resetKeys()
    const create=k=>document.createElement(k)
    p={el:create('div'),wide:true,t:0,x:0}
    diningRoom()
    game.dining10=true
    const {el}=p,css=create('style'),panel=create('div'),speaker=create('b'),line=create('div'),buttons=create('div')
    css.textContent=`
      body.dinner10>:not(canvas):not(#dinner10):not(script):not(style){display:none!important}
      #dinner10{position:fixed;inset:0;z-index:9999;padding:2vmin;text-align:right;color:#603c2a}
      #dinner10>div{position:absolute;bottom:2vmin;left:50%;transform:translateX(-50%);width:min(600px,94vw);padding:1.35vmin 3vmin;background:#fff9e8f5;border-radius:22px;box-shadow:0 6px 20px #512b2740;text-align:left;line-height:1.55;font-size:clamp(13px,2.2vmin,19px)}
      #dinner10 b{color:#ae572d}
      #dinner10 button{font-size:clamp(12px,2.1vmin,16px);padding:1vmin 2vmin;margin:1vmin 1vmin 0 0;background:#286457;color:#fff7e1;border-radius:24px}
      #dinner10>div>div:last-child{text-align:right}
    `
    el.id='dinner10'
    function button(parent,label,fn){
      const btn=create('button')
      btn.textContent=label
      btn.onclick=fn
      parent.append(btn)
    }
    button(el,'切换景别',()=>p.wide=!p.wide)
    button(el,'离席',game.closeDinner10)
    panel.append(speaker,line,buttons)
    el.append(css,panel)
    document.body.append(el)
    document.body.classList.add('dinner10')
    const fish=game.purse?.fish?.at(-1)
    const catchName=fish?fish.len+' 厘米的'+fish.name:game.social12().lengths?.[0]
    function say(i,words,options){
      p.who=i
      speaker.textContent=(game.names[i]||'Lion')+'  ·  一家人的晚餐'
      line.textContent=words
      buttons.replaceChildren()
      for(const [label,fn] of options)button(buttons,label,fn)
    }
    function finish(story){
      game.lakeEvent13(6)
      p.wide=true
      const first=game.data.dinnerDay10!==game.day()
      if(first){
        game.data.dinnerDay10=game.day()
        game.data.food=Math.min(100,game.data.food+25)
        game.data.mood=Math.min(100,game.data.mood+12)
        for(let who of game.names.slice(0,4))game.memory12(who,story,2)
        game.save()
        game.stats()
        game.event9?.('dinner')
      }
      say(4,'呼噜噜……'+(first?'四位家人好感各加 2，饱腹和心情得到照顾。':'今天已经领过奖励，再陪大家坐一会儿吧。'),[['收好小碗',game.closeDinner10],...(game.quayCount13()?[['翻开湖畔相册',()=>{game.closeDinner10();game.lakeStory13()}]]:[])])
    }
    function toast(story){
      say(1,'小碗里那份是清蒸的，刺都挑好啦。慢慢吃，今天谁也不急着走。',[['蹭蹭妈妈的手',()=>finish(story)]])
    }
    function story(lake){
      p.wide=false
      const memory=lake?'晚餐时小波拿筷子当鱼竿，姐姐差点笑掉了勺子。':'全家摁下快门的那一刻，Lion 打了个哈欠。'
      say(lake?2:3,lake?(catchName?'还记得那条'+catchName+'吗？':'下次去湖边，我来拿抄网！')+'我用筷子演给你们看，鱼一冲，就得松线。':'大家看这边！定时拍照还有三秒。Lion，别睡呀！',[
        [lake?'用爪子假装上钩':'打个大哈欠',()=>say(lake?3:0,lake?'小波，你钓到了一只会呼噜的鱼！我的勺子都快笑掉啦。':'洗出来就贴在冰箱上。以后谁想熬夜，先看看这张照片。',[['围着桌子坐好',()=>toast(memory)]])],
        ['先闻闻小碗',()=>toast('一家人给 Lion 围了个圈，看它一口一口吃晚饭。')]
      ])
    }
    say(0,'多拿一把椅子。小波，记得把小垫子给 Lion 铺好。今天想聊点什么？',[[catchName?'聊聊那条鱼':'约好去钓鱼',()=>story(true)],['拍张全家福',()=>story(false)]])
  }
}
