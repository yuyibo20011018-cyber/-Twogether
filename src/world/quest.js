export function registerQuest(game) {
  // The journal consumes completed world events, never button clicks.
  const chapters = [
    {
      title:'门口多了一只鞋', speaker:'霖霖', color:'#26695c', icon:'鞋印',
      intro:'“今天来喜叼回来三只拖鞋。我和它说，多的那只得还回去。它听懂了，刚才又叼回来一只。”',
      common:['home24','霖霖把四只拖鞋排成一列。最小的那双鞋底，粘着半截蓝色的纸。来喜用鼻尖顶了顶 Lion。'],
      routes:[
        ['把拖鞋当球门','play','来喜一脚踩扁球门，蓝纸掉了出来。上面画着两只并排的小动物，背面写着「新队员，欢迎回家」。','四只脚的新队员','来喜守门，Lion 负责趁它转身，把球从尾巴底下捅进去。比分写在了鞋底。'],
        ['出门找鞋主人','walk','路上你们碰见一位穿着同款拖鞋的奶奶。“那双是我给来喜缝的呀。另一双，给它每天等的白猫。”','奶奶的针脚','鞋口留得很宽，刚好够两枚爪印。来喜把自己的那双也推了过来。']
      ]
    },
    {
      title:'小波的声音相册', speaker:'小波', color:'#315e82', icon:'声纹',
      intro:'“照片上听不到风。”小波把手机搁在球鞋里，按下录音。起先只有沙沙声，接着，咕噜咕噜，Lion 睡着了。',
      common:['walk','相册里多了一段脚步声。小波摘下一只耳机递给你。“你走四下我才走一下。再录一段，给姐姐猜猜我们在哪儿。”'],
      routes:[
        ['录鱼线绷紧的声音','fish','鱼线嘶嘶作响。鱼出水的那一刻，姐姐发来语音。“我听见小波喊了三遍，Lion 别掉下去！”','湖面的回信','姐姐猜错了鱼的大小，却一下就听出了你的呼噜声。'],
        ['录澡堂里的回声','bath','热气里传来一声短短的喵，墙壁又还回来两声。姐姐立刻回信。“你们这是，又收养了两只？”','三只 Lion','小波把回声剪进了手机铃声。姐姐每次打来，都像有三只猫在接电话。']
      ]
    },
    {
      title:'西行的空座位', speaker:'来喜', color:'#924c32', icon:'车票',
      intro:'来喜在夏医生的门口不肯走。它叼着一张旧票，票角缺了一小块，背面有一个歪歪扭扭的字，像个「西」。',
      common:['clinic','夏医生拉开抽屉，拿出一张很久以前的照片。照片上的来喜还没有药箱高。“那年游乐园刚开门，它怕汽笛，没敢上车。”'],
      routes:[
        ['先回家拿旧毯子','home24','霖霖从沙发底下翻出那条蓝毯子。来喜踩在上面转了三圈，给 Lion 留出半个圆。','靠窗的一半','车窗里的两张脸贴在一起，怕汽笛的小狗终于舍得把眼睛睁开。'],
        ['先去澡堂暖暖爪','bath','柜台的阿姨认出了旧车票。“那天开车的是我老伴。他给这只小黑狗留了靠窗的位子。”','十七号座位','门口的人朝你们挥了挥手。票背的「西」底下，有人补了一个小小的勾。']
      ],
      final:['park','车停在西郊。汽笛响了一声，来喜把耳朵往后一贴。Lion 用尾巴碰了碰它的鼻尖。这回，它先迈出了第一步。']
    }
  ]
  const book=()=>game.data.album9??={pages:{},active:null}
  const read=(id)=>book().pages[id]||{step:0,route:null,done:[]}
  const goals={
    home24:['拜访 24 幢','去霖霖家',()=>game.enterHouse(24)],
    walk:['和伙伴一起走满 30 米','约小波散步',()=>game.join8('小波',2)],
    play:['点来喜，陪它玩一会儿','去找来喜',()=>game.enterHouse(24)],
    fish:['手动钓上一条鱼','去湖边钓鱼',()=>{game.jumpTo('lake');game.quick13('fish',true)}],
    clinic:['走进北岸宠物医院','去北岸医院',()=>game.jumpTo('clinic')],
    park:['坐车到西郊游乐园','出发去游乐园',()=>game.jumpTo('park')],
    bath:['到澡堂收集线索','去澡堂',()=>game.jumpTo('bath')]
  }
  function target(c,p){
    if(p.step===1)return c.common[0]
    if(p.step===3)return c.routes[p.route][1]
    if(p.step===4&&c.final)return c.final[0]
    return null
  }
  function caption(c,p){
    if(p.step===0)return '未读来信'
    if(p.step===2)return '选择下一步'
    if(p.step===6)return p.done.length===2?'两张都已收藏':'已收录一张'
    return goals[target(c,p)]?.[0]||'收下明信片'
  }
  let toast,timer
  function removeToast(){toast?.remove();toast=null;clearTimeout(timer)}
  function notify(c,p){
    if(typeof document==='undefined')return
    removeToast()
    toast=document.createElement('button')
    toast.style.cssText='position:fixed;bottom:calc(108px + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);z-index:23;background:#24594e;color:#fff9e8;border-radius:20px;box-shadow:0 4px 14px #4837252b;padding:9px 17px;font-size:14px;max-width:86vw'
    toast.textContent='手记更新 · '+caption(c,p)+'  ›'
    toast.onclick=()=>game.quest9()
    document.body.append(toast)
    timer=setTimeout(removeToast,6500)
  }
  game.event9=id=>{
    const album=game.data?.album9,idx=album?.active
    if(idx==null||!chapters[idx])return false
    const c=chapters[idx],p=album.pages[idx]
    if(!p||!id||id!==target(c,p))return false
    p.step++
    game.save()
    notify(c,p)
    return true
  }
  const count=()=>chapters.reduce((v,_,id)=>v+read(id).done.length,0)
  const close=()=>{if(game.dialog.open)game.dialog.close()}
  function panel(title){
    removeToast();close()
    game.pane9(title)
    const root=game.$('#studio')
    root.innerHTML='<div id="letter9" style="text-align:left"></div>'
    return game.$('#letter9')
  }
  function text(parent,tag,value,style){
    const el=document.createElement(tag)
    el.style.cssText=style;el.textContent=value;parent.append(el)
    return el
  }
  function action(label,fn,primary=false){
    const el=game.btn('#letter9','',fn,primary?'action':'')
    el.textContent=label
    el.style.cssText='margin:4px 4px 4px 0;line-height:1.45'
    return el
  }
  function leaf(root,c,subtitle,line){
    const el=document.createElement('article')
    el.style.cssText='background:#fffdf6;border:1px solid #ead9bc;border-left:5px solid '+c.color+';padding:14px 16px'
    text(el,'strong',subtitle,'color:'+c.color+';font-size:15px')
    text(el,'div',line,'margin-top:6px;line-height:1.78;color:#473d32;font:500 17px/1.78 LionSerif,"Songti SC",serif')
    root.append(el)
  }
  function index(){
    const root=panel('Lion 的来信簿')
    text(root,'div','明信片  '+count()+' / 6　·　每封信有两个结局','font-size:14px;color:#715641;margin-bottom:10px')
    chapters.forEach((c,id)=>{
      const p=read(id),active=book().active===id
      const el=action((active?'●  ':'')+c.title,()=>page(id))
      el.style.cssText='display:block;width:100%;text-align:left;padding:13px 16px;margin:9px 0;background:#fffdf5;color:'+c.color+';border:1px solid #ead9bc;border-left:5px solid '+c.color+';font-size:17px'
      text(el,'small',c.speaker+'　·　'+caption(c,p),'margin-bottom:0;font-weight:500')
    })
    if(count()===6)leaf(root,chapters[0],'第七页 · 空白','小波在最后一页按了一枚爪印。“这是明天的。别急着填满，咱们还有好多路要走。”')
    if(book().active!=null)action('继续当前故事',()=>page(book().active),true)
    action('合上来信簿',close)
  }
  function page(id){
    const c=chapters[id],p=read(id),route=c.routes[p.route],album=book()
    const root=panel(c.title)
    text(root,'div',c.speaker+' 的来信　·　'+caption(c,p),'font-size:14px;color:'+c.color)
    const commit=(patch)=>{
      Object.assign(p,patch);album.pages[id]=p;album.active=id;game.save();page(id)
    }
    if(p.step===6){
      for(const n of p.done)leaf(root,c,'已收藏 · '+c.routes[n][3],c.routes[n][4])
      if(p.done.length<2)action('再走另一条路',()=>commit({step:2,route:null}),true)
    }else if(!p.step){
      leaf(root,c,'第一封 · '+c.icon,c.intro)
      text(root,'small','第一站　'+goals[c.common[0]][0]+'。接信后开始记录，其他故事进度会保留。','')
      action('接下这封信',()=>commit({step:1}),true)
    }else{
      const destination=target(c,p)
      const scene=p.step===1?c.intro:p.step<=3?c.common[1]:p.step===4?route[2]:c.final[1]
      leaf(root,c,p.step===1?'刚刚收到':p.step<=3?'找到了线索':p.step===4?route[0]:'到站了',scene)
      if(p.step===2){
        c.routes.forEach(([choice,key],n)=>{
          if(!p.done.includes(n))action(choice+' · '+goals[key][0],()=>commit({step:3,route:n}),true)
        })
      }else if(destination){
        const [goal,label,go]=goals[destination]
        text(root,'small','目标　'+goal+'。完成后从「更多」重新打开来信簿。','')
        action(label,()=>{
          if(game.E13.running||game.playing9){close();game.speak('先结束当前活动，再去下一站吧。');return}
          album.active=id;game.save();close();go()
        },true)
        if(p.step===3&&!p.done.length)action('重新选路线',()=>commit({step:2,route:null}))
      }else{
        leaf(root,c,'明信片 · '+route[3],route[4])
        action('收藏 · 12 金币和 3 点好感',()=>{
          if(p.done.includes(p.route))return
          p.done.push(p.route);p.step=6
          if(album.active===id)album.active=null
          game.cash19(12,c.title+' · '+route[3])
          game.memory12(c.speaker,route[3]+' · '+route[4],3)
          page(id)
        },true)
      }
    }
    action('全部来信',index);action('稍后再读',close)
  }
  game.quest9=()=>{
    if(game.E13.running||game.playing9){game.speak('先结束当前活动，来信已保留。');return}
    const id=book().active
    if(id!=null&&chapters[id])page(id);else index()
  }
}
