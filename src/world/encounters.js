export function registerEncounters(game){
  // Each incident has two resolutions. One asks Lion to follow a trail in
  // the actual street, the other asks the player to identify a clue.
  const list=[
    ['fire','花坛边的烟','陈阿姨','橙红色的火苗从花坛旁冒出来。消防员正在赶来，陈阿姨在集合处数人。“不对，穿黄雨衣的小姑娘呢？”','带人去集合点','大家顺着 Lion 的叫声聚在一起。小姑娘穿着黄雨衣，从奶奶身后探出了头。消防员扑灭了火。','帮忙认人','孩子穿的是什么？',['黄雨衣','蓝外套','红毛衣'],'陈阿姨认出了那抹黄色，全员到齐。消防员收好水带，朝 Lion 竖起拇指。'],
    ['thief','不翼而飞的挎包','方叔','有人抢走了方叔的蓝布包，朝路口跑去。小波已经报警。Lion 在安全的地方发现了一枚掉下来的向日葵胸针。','带警员找线索','警员沿途找到第二枚胸针，调看录像后抓住了小偷。方叔领回包，先摸了摸里面的全家福。','帮忙指认失物','包上别着什么？',['向日葵','小熊','羽毛'],'警员核对了向日葵胸针，把找回的挎包交还给主人。方叔也送了 Lion 一朵真花。'],
    ['dogs','两只狗的拔河赛','霖霖','黑柴和白狗为了一个红球吵起来，冲着对方龇牙。两位主人各自牵好了绳子。霖霖问，“另一颗球呢？”','去找备用球','Lion 从路边滚回来一颗黄球。两位主人各带一只狗分开玩，远处又传来拍球声。','帮主人找原来的球','刚才争的是哪只？',['红球','蓝球','黄球'],'霖霖收好红球，带来喜绕了远路。和白狗隔街相望时，来喜已经不叫了。'],
    ['rescue','纸箱里的细声音','夏医生','纸箱在轻轻晃，里面的小奶猫不敢出来。箱角压着一截紫色毛线，夏医生在另一头喊，“我带了航空箱！”','带夏医生过来','Lion 回头看了三次，终于把夏医生带到纸箱旁。小猫进了温暖的航空箱。','认领走失线索','纸箱上压着什么？',['紫毛线','绿丝带','蓝花布'],'夏医生想起了寻猫启事里那只爱叼紫毛线的小猫。主人赶来，一声呼唤，小耳朵就立起来了。'],
    ['groceries','会跑的番茄','林阿姨','购物袋的底破了，番茄沿着地砖缝一个个往前滚。袋子里只剩一把葱，林阿姨两手都没空。','追上滚远的番茄','Lion 绕到番茄前头，尾巴一拦。林阿姨用新袋子把它们装好，夸你是小守门员。','向摊主报个信','袋子里还剩什么？',['葱','茄子','白菜'],'摊主拎着一只结实的布袋赶来。葱从袋口探出来，像 Lion 的第二条尾巴。'],
    ['letter','风把邮差吹急了','快递员大齐','信封飘出了邮筐。大齐只看清了“24 幢”，收件人的名字被雨点晕开了。','跟着信纸跑','Lion 按住信封角。背面有来喜的爪印，这封迟到的生日卡终于到了霖霖手里。','帮大齐想地址','信上写着几幢？',['24 幢','42 幢','29 幢'],'大齐敲开 24 幢的门。来喜整只趴在门垫上，仿佛它才是等信的人。'],
    ['music','走失的第三拍','小波','小波的校庆排练要开始了，小铃铛却从鼓棒上掉了下来。它滚过石板，响了三声。','沿路找铃铛','Lion 跑过最后一块石板，铃铛从草丛里闪了一下。小波把它重新系好，这次打了两个结。','陪小波打拍子','刚才响了几声？',['三声','两声','五声'],'Lion 连拍三下地面。校庆那天，这一小段猫爪独奏竟然得了最多掌声。'],
    ['kite','倒着飞的鲸鱼','小枫','小枫的鲸鱼风筝尾巴散了，落了一地的蓝丝带。就剩一只圆圆的眼睛还望着天空。','收集飘走的丝带','Lion 跑过花圃，踩住最后一截丝带。鲸鱼再次起飞，身后拖着一道蓝色的波浪。','帮小枫挑颜色','原先尾巴是什么颜色？',['蓝色','粉色','棕色'],'小枫补上蓝丝带，又剪了一只小白猫贴在鲸鱼背上。Lion 今天也飞了一圈。'],
    ['rain','刚好两双雨鞋','苏姨','苏姨撑着黄伞等在路边，手里提着两双小雨鞋。两个孩子在屋檐下等她，谁都没舍得踩湿新袜子。','为苏姨领路','Lion 选了一条短路，雨鞋送到了。孩子们终于如愿踩进了同一个水坑。','告诉孩子伞的颜色','苏姨带了哪把伞？',['黄伞','绿伞','黑伞'],'两只小手在屋檐下朝黄伞招了招。等他们穿好雨鞋，雨却停了。'],
    ['sparrow','慢一点，小麻雀','小春','一只小麻雀扑扇翅膀，在树下蹦。远处的大鸟衔着一条青虫。小春想让经过的狗狗们绕开这里。','给路人带路绕行','遛狗的人跟着 Lion 绕开了树下的空地。身后，小麻雀终于等到了它的午饭。','陪小春远远观察','大鸟嘴里衔着什么？',['青虫','树叶','稻草'],'大鸟把青虫喂给小麻雀。小春合上观察本，把这片树荫起名叫“小小饭堂”。']
  ]
  const records=()=>game.data.encounters10??={seen:{},last:'',muted:false}
  const pick=a=>a[Math.floor(Math.random()*a.length)]
  let scene=null,clock=24,offer=null,ui
  const busy=()=>game.dining10||game.E13.running||game.playing9||game.auto10||game.walk10||game.wide11||game.stepNo||game.mini10||game.shop7==='drive'
  function layout(){
    if(ui)return ui
    const root=document.createElement('aside')
    root.style.cssText='position:fixed;z-index:21;top:calc(67px + env(safe-area-inset-top));left:50%;transform:translateX(-50%);display:flex;gap:4px;max-width:85vw;align-items:center'
    const control=(label,fn)=>{
      const b=document.createElement('button')
      b.textContent=label;b.onclick=fn
      b.style.cssText='font:bold 14px/1.3 system-ui;color:#fff9df;background:#2d645af7;padding:9px 14px;border-radius:21px;box-shadow:0 3px 9px #30241530'
      root.append(b);return b
    }
    const main=control('',()=>game.encounter10())
    const cancel=control('×',()=>clear())
    cancel.setAttribute('aria-label','跳过这次巧遇')
    document.body.append(root)
    ui={root,main};return ui
  }
  function clear(){
    scene?.set.removeFromParent()
    scene?.ring.removeFromParent()
    if(ui)ui.root.style.display='none'
    offer=scene=null;clock=55+Math.random()*40
  }
  function choose(){
    const book=records()
    const candidates=list.filter(([key])=>key!==book.last&&(key!=='rain'||game.raining())&&(key!=='fire'||!game.raining()))
    const fresh=candidates.filter(([key])=>!book.seen[key])
    return pick(fresh.length?fresh:candidates)
  }
  // Stay on a short, clear strip of playable ground, well away from door triggers.
  function strip(){
    const p=game.cat.position,offset=Math.random()*Math.PI*2
    for(const length of [5,3.5,2.3])for(let j=0;j<16;j++){
      const a=offset+j*Math.PI/8,dx=Math.sin(a),dz=Math.cos(a)
      const point=(t,side=0)=>[p.x+dx*t+dz*side,p.z+dz*t-dx*side]
      let ok=true
      for(let d=.5;d<=length+.25;d+=.38){
        const [x,z]=point(d)
        if(z>29||z< -90||Math.hypot(x+22,z-14.6)<1.5||Math.hypot(x+130,z+36)<1.6||!game.free(x,z)){ok=false;break}
      }
      if(!ok)continue
      for(const side of [1.7,-1.7]){
        const [x,z]=point(length*.58,side)
        if([[0,0],[.72,0],[-.72,0],[0,.58],[0,-.58]].every(([u,v])=>game.free(x+u,z+v)))return {x,z,ends:[point(length),point(.3)]}
      }
    }
  }
  function create(row,trail){
    const id=row[0],set=game.group(),b=game.box,e=game.egg
    set.position.set(trail.x,.09,trail.z)
    const pieces=[]
    const pet=(n,x,rot)=>{
      const o=game.pet8(n)
      set.add(o);o.position.set(x,0,0);o.rotation.y=rot
      o.scale.multiplyScalar(.72);pieces.push(o)
    }
    if(id==='dogs'){pet(24,-.62,1.57);pet(9,.62,-1.57)}
    else if(id==='rescue')pet(22,0,.2)
    else if(id!=='fire'&&id!=='sparrow'){
      const who=game.resident15(['thief','letter'].includes(id)?0:id==='music'?2:1,.78,{})
      set.add(who);who.position.set(-.43,0,0)
      who.rotation.y=Math.atan2(game.cat.position.x-trail.x,game.cat.position.z-trail.z)
      pieces.push(who)
    }
    const props=game.makeObj13(()=>{
      if(id==='dogs')e(0xe5413a,0,.19,.33,.32,.32,.32)
      if(id==='fire'){
        b(0xab7755,0,.25,0,1.4,.5,.8,.08)
        for(let i=0;i<5;i++)e(i%2?0xffc64e:0xe25d34,(i-2)*.24,.65,0,.43,.72+(i%3)*.27,.42,.12*i)
        for(let i=0;i<3;i++)e(0x8b9195,i*.17,1.49+i*.42,0,.42,.36,.47)
      }
      if(id==='thief'){e(0x2b7452,.42,.26,0,.18,.41,.18);game.flower(.42,.54,0,1.2,2)}
      if(id==='rescue'){
        for(const s of [-1,1]){b(0xbd8b53,s*.5,.21,0,.07,.42,1);b(0xd9a669,0,.21,s*.5,1,.42,.067)}
        game.hoop(0x8752bb,0,.52,.51,.19,.04)
      }
      if(id==='groceries')for(let j=0;j<3;j++){e(0xe34e33,.33+j*.19,.19,j*.32,.36,.36,.36);e(0x699244,.33+j*.19,.37,j*.32,.23,.08,.23)}
      if(id==='letter'){b(0xfff0cd,.41,.58,0,.67,.48,.08,0,.26);e(0xdf654d,.41,.58,.056,.15,.15,.07)}
      if(id==='music'){e(0xe8a12f,.52,.29,.09,.42,.48,.42);game.hoop(0x714638,.52,.53,.09,.08,.023).rotation.x=0}
      if(id==='kite'){b(0x3d95ae,.47,.86,0,.78,.78,.09,0,.78);for(let j=0;j<4;j++)b(0x83d7ea,.43+.06*Math.sin(j*2),.42-j*.12,0,.17,.18,.027,0,.34)}
      if(id==='rain'){e(0xffca39,-.4,2.19,0,1.85,.54,1.85);game.cyl(0x855637,-.12,1.53,.28,.041,1.1)}
      if(id==='sparrow'){
        e(0x9a6347,0,.28,0,.58,.53,.72);e(0xd8ab70,0,.57,.25,.54,.47,.49)
        for(const s of [-1,1]){e(0x492c25,s*.14,.62,.43,.078,.078,.08);e(0x724b3a,s*.3,.33,0,.27,.15,.49,s*.44)}
        e(0xef9733,0,.55,.53,.16,.1,.16)
      }
    },set)
    const ring=game.makeObj13(()=>{game.hoop(0xffda49,0,.1,0,.7,.055);game.hoop(0xfffbda,0,.11,0,.58,.022)})
    ring.visible=false
    return {row,trail,set,props,ring,pieces,leg:-1,world:game.world}
  }
  function finish(s,i){
    if(scene!==s)return
    const row=s.row,book=records(),key=row[0],prior=book.seen[key]||0
    const fresh=!(prior&(1<<i)),ending=row[i?9:5]
    book.last=key;book.seen[key]=prior|(1<<i)
    clear();game.wake();game.resetKeys()
    if(fresh){
      game.cash19(6,'街坊巧遇 · '+row[1])
      game.memory12(row[2],row[1]+' · '+ending,2)
    }
    const n=list.filter(([id])=>book.seen[id]).length
    game.show(row[1],ending+'\n\n'+(fresh?'金币 +6　'+row[2]+' 好感 +2':'已记录这个结局')+'　·　巧遇 '+n+' / '+list.length,[['继续散步',()=>{}],['再遇一件',()=>game.encounter10()],['湖畔手记',game.journal12]])
  }
  function quiz(s){
    const a=s.row[8],answers=a.slice()
    for(let i=2;i>0;i--){const j=Math.floor(Math.random()*(i+1));[answers[i],answers[j]]=[answers[j],answers[i]]}
    game.show(s.row[2],s.row[7],answers.map(answer=>[answer,()=>{
      if(scene!==s)return
      if(answer===a[0])finish(s,1)
      else game.show('再想想','Lion 摇摇头。再看看周围，有什么被漏掉了？',[['回到现场',()=>open(s)],['先走了',clear]])
    }]))
  }
  function ringAt(s,index){
    s.leg=index
    const [x,z]=s.trail.ends[index]
    s.ring.visible=true;s.ring.position.set(x,.08,z)
    layout().main.textContent=(index?'回到第二个光圈':'走到第一个光圈')+' · 点此带路'
  }
  function open(s){
    if(scene!==s)return
    if(s.leg>=0){game.move(...s.trail.ends[s.leg]);return}
    const row=s.row,book=records(),mask=book.seen[row[0]]||0
    game.resetKeys();game.wake()
    game.show('巧遇 · '+row[1],row[2]+'　'+row[3],[
      [row[4]+(mask&1?' ✓':''),()=>ringAt(s,0)],
      [row[6]+(mask&2?' ✓':''),()=>quiz(s)],
      ['观察现场',()=>{}],['跳过',clear],
      [book.muted?'恢复随机巧遇':'关闭随机巧遇',()=>{book.muted=!book.muted;game.save();clear()}]
    ])
  }
  game.encounter10=id=>{
    if(game.dialog.open||busy())return game.speak('先结束当前活动，再看看附近吧。')
    if(game.level!==4)game.jumpTo('town')
    if(scene?.world!==game.world&&scene)clear()
    if(scene)return open(scene)
    const row=list.find(row=>row[0]===id)||offer||choose(),trail=strip()
    if(!trail){clear();game.speak('附近太窄，去开阔一点的地方看看。');return}
    offer=null;scene=create(row,trail)
    const ui=layout();ui.root.style.display='flex';ui.main.textContent='巧遇 · '+row[1]
    open(scene)
  }
  game.encounterTick10=dt=>{
    if(game.level!==4||busy()||(scene&&scene.world!==game.world)){if(scene||offer)clear();return}
    if(game.dialog.open||!dt)return
    if(game.$('#district').classList.contains('large')||!game.$('#planner13').hidden||game.pcKeys.open){
      if(ui)ui.root.style.display='none'
      return
    }
    if(scene||offer)layout().root.style.display='flex'
    const s=scene
    if(!s){
      if(game.data.encounters10?.muted||!game.opts.story)return
      if(offer){if((clock-=dt)<0)clear();return}
      if(game.walk&&(clock-=dt)<0){
        offer=choose();clock=18
        const view=layout();view.root.style.display='flex'
        view.main.textContent='附近有事 · '+offer[1]
      }
      return
    }
    const p=game.cat.position,t=game.clock
    if(Math.hypot(p.x-s.trail.x,p.z-s.trail.z)>27){clear();return}
    s.props.position.y=Math.abs(Math.sin(t*3))*.09
    if(s.row[0]==='fire')s.props.scale.y=.93+.13*Math.sin(t*8)
    for(const [i,o] of s.pieces.entries()){
      const tail=o.getObjectByName('Curl')||o.getObjectByName('Tail')
      if(tail){tail.rotation.y=.66*Math.sin(8*t+i);o.position.y=.09*Math.abs(Math.sin(t*4+i))}
      else {const arm=o.children.find(x=>x.name.startsWith('Right'));if(arm)arm.rotation.x=-1.34+.24*Math.sin(t*4)}
    }
    if(s.leg<0)return
    s.ring.position.y=.08+.04*Math.sin(5*t)
    if(Math.hypot(p.x-s.ring.position.x,p.z-s.ring.position.z)<.68&&!game.done){
      game.wake()
      if(!s.leg){ringAt(s,1);game.speak('找到了！再跑回亮圈里。',2)}
      else finish(s,0)
    }
  }
}
