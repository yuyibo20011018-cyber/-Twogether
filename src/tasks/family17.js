export function registerFamily17(game) {
  const names = {ribbon:'彩带', shell:'湖贝', leaf:'香樟叶'}
  const jobs = [
    {
      title:'车钥匙上的结', cost:{ribbon:1},
      ask:'爸爸把车钥匙和扳手搁在一起，一转身又找不着了。找一段亮色彩带，给钥匙打个结。',
      finish:'爸爸打了个歪歪的蝴蝶结，又剪短两截。\n「这下好找了。去车库看看？你来挑，今天换哪件。」',
      after:'爸爸从一堆扳手里拎出了那截彩带。\n「走，副驾的小师傅又来验车了。」',
      close:['爸爸敲了两下膝盖。Lion 也用尾巴尖答了两下。','爸爸把手背递过来。Lion 闻了半天，决定蹭一下。']
    },
    {
      title:'夹在菜谱里的夏天', cost:{leaf:1},
      ask:'妈妈又在找外婆那页手写的糖粥方子。捡一片香樟叶，给她当书签。',
      finish:'妈妈把叶子压进菜谱。纸边还有一行小字。\n「你外婆写的，桂花等关火再放。我老是忘。」',
      after:'菜谱自己摊开在那一页。叶片干了，妈妈给它套了张透明糖纸。',
      close:['妈妈摸到 Lion 脑袋上一小撮翘毛，刚抹平又立了起来。','妈妈轻轻眨眼。Lion 等了一会儿，也慢慢眨了一下。']
    },
    {
      title:'只许响一声', cost:{shell:2},
      ask:'小波想给自己的房门做个小门铃。找两枚湖贝，碰一碰，听听响不响。',
      finish:'两枚湖贝轻轻碰了一下。\n「我戴着耳机也能听见你来。别告诉妈妈，我昨晚又打游戏了。」',
      after:'「昨晚响了三次。」小波压低声音，「两次是你，第三次是妈妈。」',
      close:['小波眯起眼，Lion 也眯起眼。小波先笑了。','小波的手指沿地板走了两步，Lion 立刻歪头盯住它。']
    },
    {
      title:'把今天缝在包上', cost:{shell:1,ribbon:1},
      ask:'姐姐通勤包上的旧挂件掉了。找一枚湖贝和一段彩带，把湖边的散步带去上班。',
      finish:'姐姐把挂件系在拉链头上。\n「以前到楼下我就掏钥匙，怕你等急。以后听见这个响，你就知道我到了。」',
      after:'「昨天我还没掏出钥匙，门里就有小脚步了。」姐姐把挂件摇给 Lion 听。',
      close:['姐姐悄悄学了一声猫叫。Lion 歪过头，好像不太满意。','姐姐把额头凑过来，Lion 抬了抬下巴，打了一小串呼噜。']
    }
  ]
  const done = i => game.data.family17?.[i] === true
  const needs = i => {
    const stock = game.materials17()
    return Object.entries(jobs[i].cost).map(([id,need])=>({name:names[id],have:stock[id]||0,need}))
  }
  const ready = i => needs(i).every(n=>n.have>=n.need)
  const back = ['翻开手账',()=>game.book17()]
  function talk(i) {
    const job=jobs[i], who=game.names[i]
    const again = [['挨着坐一会儿',()=>game.speak(who+'身边多了一团白毛。')],back]
    if(i===0)again.unshift(['去车库',()=>game.garage17()])
    if(done(i))return game.show(who,job.after,again,i)
    if(!ready(i)){
      const missing = needs(i).filter(n=>n.have<n.need).map(n=>n.name+' × '+(n.need-n.have)).join('、')
      return game.show(who,job.ask+'\n\n还差 '+missing+'。散步、钓鱼或串门时留意一下。',[
        ['去湖边找材料',()=>game.scout17()],['去串门',()=>game.directory()],back
      ],i)
    }
    game.show(who+' · '+job.title,job.ask,[
      ['交给'+who,()=>{
        if(done(i)||!game.spend17(job.cost))return talk(i)
        ;(game.data.family17??={})[i]=true
        game.memory12(who,job.title,3)
        game.find17('family')
        game.show(who,job.finish+'\n\n好感 +3　收到一件改装配件',again,i)
      }],['先收好',()=>game.book17()]
    ],i)
  }
  function blocked(){
    return game.E13.running || game.E13.paused || game.playing9 || game.dining10 ||
      game.auto10 || game.walk10 || game.helpingActive() || game.stepNo || game.bench
  }
  function later(i,msg) {
    game.show(game.names[i],msg+'\n可以把游戏时间调到晚餐时碰面。之后在家庭日程中恢复本地时间。',[
      ['调到 18:40 再去找',()=>{game.jumpTime(1120,i); visit(i,true)}],back
    ],i)
  }
  function visit(i,atDinner=false) {
    if(blocked())return game.speak('先结束手头的活动，再来找家人吧。')
    const [,task,place,f,x,z,,kind]=game.current()[i],who=game.names[i]
    if(f<0||kind==='sleep'||place==='佛堂')return later(i,who+'正在'+place+'，'+task+'。')
    game.resetKeys()
    if(game.level===7)game.shop7=game.keeper7=null
    if(!atDinner && (game.level!==f||game.activeJobs[i]?.[0]!==game.current()[i][0]))game.go(f)
    const p=game.cat.position
    // Try the side nearest Lion first, then work around furniture. Never consume on arrival.
    function approach(){
      const face=Math.atan2(p.x-x,p.z-z)
      for(const delta of [0,.8,-.8,1.57,-1.57,2.35,-2.35,Math.PI]){
        const u=x+Math.sin(face+delta)*1.25, v=z+Math.cos(face+delta)*1.25
        if(!game.free(u,v)||(f===0&&u>1.85&&u<8.4&&v>1.29&&v<5.5))continue
        game.move(u,v,()=>{
          if(blocked()||game.level!==f||game.spots[i][1]!==x||game.spots[i][2]!==z||Math.hypot(p.x-x,p.z-z)>1.95)return
          game.cat.rotation.y=Math.atan2(x-p.x,z-p.z)
          talk(i)
        })
        const [a,b]=game.moving.at(-1)||[p.x,p.z]
        if(Math.hypot(a-x,b-z)<=1.95)return true
        game.wake()
      }
      return false
    }
    if(approach())return
    game.watch(i)
    if(!approach())game.show(who,'这里有点挤，换个时间再来吧。',[back,['看日程',()=>game.detail(i)]],i)
  }
  game.jobs17=()=>jobs.map((j,i)=>{
    const complete=done(i),who=game.names[i], place=game.current()[i][2]
    return {title:j.title,who,done:complete,needs:complete?[]:needs(i),go:()=>visit(i),
      action:(complete?'再去找':ready(i)?'送给':'去找')+who,
      hint:(complete?j.after:j.ask+'\n散步、钓鱼、串门都有机会找到。')+'\n现在在'+place+'。'}
  })
  let next=3, pose=null
  // Applied after the normal Lion pose. Base animation restores these channels on the next frame.
  game.affection17=dt=>{
    if(!(dt>0))return
    const t=game.clock
    if(!pose&&t<next)return
    if(game.level>3||game.walk||game.done||game.moving.length||game.action||blocked()||
      game.dialog.open||game.pcKeys.open||!game.$('#planner13').hidden||
      document.getElementById('phone16')?.isConnected===true||document.querySelector('dialog[open]')?.open===true){
      pose=null;next=t+1;return
    }
    const p=game.cat.position
    if(pose){
      const k=(t-pose.start)/1.8
      if(k>=1||pose.world!==game.world){pose=null;return}
      const w=Math.sin(Math.PI*k)
      game.head.rotation.x-=.33*w
      game.head.rotation.z+=pose.side*.32*w
      game.tail.rotation.y+=.45*w*Math.sin(9*k)
      if(k>.38&&k<.68)for(const eye of game.eyes)eye.visible=false
      return
    }
    next=t+3
    if(game.until>t||t-game.idle<2||game.data.food<=35||game.data.water<=35)return
    const near=[]
    for(let i=0;i<4;i++){
      const actor=game.people[i]
      if(actor.parent!==game.world||game.activeJobs[i][7]==='sleep')continue
      const {x,z}=actor.position
      if(Math.hypot(x-p.x,z-p.z)<2.15)near.push(i)
    }
    if(!near.length||Math.random()>.34)return
    const i=near[Math.floor(Math.random()*near.length)],who=game.names[i],{x,z}=game.people[i].position
    const word=jobs[i].close[Math.floor(Math.random()*2)]
    game.cat.rotation.y=Math.atan2(x-p.x,z-p.z)
    pose={start:t,world:game.world,side:Math.random()<.5?-1:1}
    next=t+70
    game.speak(word,5)
    const day=game.day(), seen=game.data.affection17??={}
    if(seen[i]!==day){
      seen[i]=day
      game.data.mood=Math.min(100,game.data.mood+4)
      game.memory12(who,word,1)
      game.stats()
    }
  }
}
