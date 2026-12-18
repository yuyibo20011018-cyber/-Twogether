export function registerHouseholds(game){
  // Keyed by building, not visit order. Each row is a story seed, a choice and its consequence.
  // Scripts are authored offline. Choice and completion use the existing social save.
  const stories={
    24:['来喜把一只红球塞进我鞋里。它每天藏一次，我每天找一次。','假装没找到','它忍不住自己叼出来，放到你脚边。以后你也来当裁判吧。'],
    22:['绘本第九页有个洞，橘子总把眼睛贴上去。','从背面看','那边正好是月亮。原来我画了一本会眨眼的书。'],
    17:['我想做一种出炉就能叫醒整栋楼的早餐。','给面团盖爪印','大家都来排队了。第一炉的名字就叫早安 Lion。'],
    10:['湖水该用什么颜色？我调了一下午。','指指窗帘的影子','对，是一层紫灰。我把那片影子放进了画里。'],
    9:['雪糕每天把我的薄荷盆推开一点点。','看看花盆后面','原来它给自己挪出了一条晒太阳的小路。'],
    25:['爸爸寄来的报纸里夹着一枚老车票。','闻闻票根','有海盐味！原来他小时候也坐这班车去看海。'],
    23:['篮子里最后一颗番茄要给谁呢？','送给隔壁小海','他拿它换了两颗贝壳，一颗给你。'],
    18:['石头背面刻着一个小小的帆。','用纸拓下来','拼上昨天的半张，就是一条完整的船。'],
    26:['我的小树苗一直朝墙那边长。','找反光','对面窗户把夕阳送进来了！我把花架也移过去。'],
    27:['睡前故事里的小熊走丢了。','替小熊叫一声','杏仁从被子里钻出来了，今晚它演小熊。'],
    19:['阿福的碗里漂着一朵白花。','打开窗','风又送来一朵。楼下那棵栀子终于开了。'],
    36:['松子不肯看镜头，照片都只有尾巴。','在镜头旁摇铃','咔嚓！第一张正脸，连你的耳朵也拍进去了。'],
    35:['桃子把猫草分成了两堆。','蹲着等等','它把大一点的那堆推给了你。'],
    28:['旧地图上少了一条巷子。','沿爪印画线','这条近路现在叫猫步巷。'],
    21:['今天的音乐课缺个打拍子的。','敲三下窗台','雨声正好接上了第四拍。'],
    15:['修收音机时掉了个小旋钮。','摸摸毯子边','找到了！第一首歌点给你。'],
    12:['我想给远方的朋友寄一片云。','在信封上吹气','印泥还湿，真的晕出了一朵云。'],
    11:['窗外的小鸟叼走了毛线。','探头看看','它在织窝呢。剩下的线也留给它吧。'],
    20:['这张全家福还空着一角。','靠过去','定时器响了。你现在也在相框里。'],
    14:['奶奶的旧菜谱上只有一句，等香味。','守在锅边','你一抬头我就知道，该关火了。'],
    13:['纸船老是在水里打转。','拍平船尾','它终于直直往前漂，像一尾银鱼。'],
    7:['门铃坏了，客人到了都不知道。','碰一下风铃','叮！以后这就是我们俩的暗号。'],
    42:['星星躲在云后面了。','关一盏灯','看，玻璃上有整条街的倒影，像银河。'],
    41:['我练了三天，还是不会吹口哨。','跟着哼','我们凑出一首怪好听的二重奏。'],
    34:['阳台上多了一串湿脚印。','比比爪子','比你小一圈。明天给那位小客人留块毯子吧。']
  }
  game.story8=(n,name)=>{
    const [start,choice,end]=stories[n],book=game.data.chapters8??={},stage=book[n]||0
    const next=()=>{book[n]=stage+1;game.memory12(name,stage?end:choice,stage?3:2);game.story8(n,name)}
    game.show(name+' · 好感 '+(game.social12().ties[name]||0),stage===0?start:stage===1?end:'上次的事，我还记得。'+end,
      [...(stage<2?[[stage?'记进湖畔手记 · 好感 +3':choice+' · 好感 +2',next]]:[]),['一起散步',()=>game.join8(name,name.charCodeAt(1)%4,n)],['下次见',()=>{}]])
  }
  const breeds=['狸花猫','萨摩耶','布偶猫','咖啡猫','橘白猫']
  const type=n=>({24:5,22:4,17:3,10:2,9:1,25:0,23:3,18:1,26:0,27:2,19:1,36:3,35:4}[n]??n%5)
  game.breed8=n=>breeds[type(n)]||'黑柴'
  game.extra8=n=>({10:'小满',17:'牛乳',25:'米粒',26:'奶糖',35:'小暑',28:'团子',14:'阿福仔',42:'胡桃'})[n]
  function model(t){
    if(t===5){const dog=game.strip19(game.dog.clone());game.world.add(dog);dog.visible=true;dog.scale.setScalar(.83);return dog}
    const e=game.egg,white=0xfff6df,base=[0x978879,white,0xffefd9,0xb3754a,0xe99239][t],ink=[0x4a3935,0xecd6b3,0x604d50,0x623222,0xbe5321][t],dog=t===1
    return game.makeObj13(g=>{
      e(base,0,.49,0,.72,.71,1.13)
      for(let i=0;i<4;i++){
        const x=i%2?.21:-.21,z=i<2?.31:-.31
        const leg=game.makeObj13(()=>{e(base,0,-.13,0,.24,.39,.26);e(white,0,-.29,.04,.27,.18,.29)},g)
        leg.name='Shin'+i;leg.position.set(x,.38,z)
      }
      const tail=game.makeObj13(()=>{for(let j=0;j<5;j++)e(dog?white:j%2?ink:base,0,j*.13,-.18*Math.sin(j*.68),dog||t===2?.36:.17,.27,dog?.37:.21)},g)
      tail.position.set(0,.49,-.45);tail.name='Tail'
      if(dog||t===2)for(let j=0;j<10;j++)e(white,.33*Math.cos(j*.63),.64+.28*Math.sin(j*.63),.38,.36,.4,.42)
      const face=game.makeObj13(()=>{
      e(base,0,.9,.42,t===3?1:.9,.81,.77)
      for(const s of [-1,1]){
        e(t===2?ink:base,s*.29,1.2,.37,.27,.5,.22,s*-.43)
        e(dog?0xf3c0a6:ink,s*.29,1.23,.46,.15,.31,.1,s*-.43)
        if(t===2)e(ink,s*.2,.96,.707,.35,.43,.15)
        e(t===2?0x66beea:0x251a1a,s*.186,.93,.797,.112,.14,.068)
        e(white,s*.186-.017,.96,.834,.034,.036,.023)
        e(white,s*.088,.79,.795,.24,.18,.14)
        if(!dog&&t!==2)for(let j=0;j<3;j++)e(ink,s*.322,.55,-.29+j*.22,.079,.41,.076,.16*s)
      }
      e(dog?0x35282a:0xa75851,0,.84,.877,.13,.089,.074)
      if(!dog&&t!==2)for(let j=-1;j<=1;j++)e(ink,j*.106,1.167,.702,.056,.194,.065,j*.23)
      for(const s of [-1,1]){
        e(0xeea28a,s*.263,.827,.725,.104,.042,.029)
        e(ink,s*.18,1.045,.772,.103,.024,.019,s*.16)
        e(0x583123,s*.038,.74,.86,.091,.017,.023,s*.4)
        if(!dog)for(let k=0;k<2;k++)e(0x7a5140,s*.285,.754+k*.04,.787,.208,.009,.013,s*(k?.15:-.13))
      }
      if(dog)e(0xf49080,0,.68,.822,.109,.141,.055)
      },g)
      face.name='Muzzle9';face.position.set(0,.84,.39)
      for(const part of face.children)part.position.sub(face.position)
      g.scale.setScalar(dog?1.07:.82)
    })
  }
  game.pet8=n=>model(type(n))
  game.roam8=(n,pet,side,fn)=>{
    for(let j=0;j<=(game.extra8(n)?1:0);j++){
      const t=j?(type(n)+2)%5:type(n),o=model(t),name=j?game.extra8(n):pet
      if(n===17&&!j){
        let bell
        game.makeObj13(()=>{bell=game.egg(0xffc64b,0,.41,.51,.17,.17,.17);bell.userData.dynamic=true},o)
        game.motions.push(()=>bell.visible=!!game.data.duet17)
      }
      const play=j?()=>open():fn
      const open=()=>game.meet9(o,name,breeds[t]||'黑柴',true,j?()=>{game.petPlayUntil=game.clock+4;game.speak(name+'开心地跳起来！')}:fn,game.homePets9[1-j]?.open)
      game.homePets9.push({o,open})
      game.makeObj13(()=>{
        const e=game.egg,col=[0x609397,0xe08841,0x6892c7,0x598975,0xbb6060,0x7bad38][t]
        for(const s of [-1,1]){
          e(col,.088*s,.52,.568,.205,.128,.082,s*.37)
          e(0xffd473,.102*s,.54,.605,.034,.034,.021)
        }
        e(0xffbf51,0,.492,.621,.127,.132,.097)
        e(0x875226,0,.467,.668,.058,.016,.014)
      },o)
      const target=[o,0,0,play];game.targets.push(target)
      game.mark(name+' · '+(breeds[t]||'黑柴'),0,1.76,0,play,10)
      const pin=game.pins.at(-1),legs=[0,1,2,3].map(k=>o.getObjectByName('Shin'+k)),tail=o.getObjectByName(t===5?'Curl':'Tail')
      o.position.set(side*2.6,.11,j?-.3:1.87)
      game.motions.push(()=>{
        const play=game.petPlayUntil>game.clock,time=game.clock*(t===5?1.46:.78)+n+j*3
        const stride=n===17?Math.sin(game.clock*1.3-(j?.68:0))*1.55:2.31*Math.sin(time)
        const x=side*(.46+stride),z=(j?-.38:1.91)+.47*Math.cos(time*2)
        const p=o.position,dx=x-p.x,dz=z-p.z,dist=Math.hypot(dx,dz),step=Math.min(dist,(play?5:t===5?3.65:1.95)*(game.dt8||.016))
        if(dist>.01&&!game.inShot9(o)){
          const angle=Math.atan2(dx,dz)-o.rotation.y;o.rotation.y+=Math.atan2(Math.sin(angle),Math.cos(angle))*.27
          const u=p.x+dx*step/dist,v=p.z+dz*step/dist
          if(Math.hypot(u-game.cat.position.x,v-game.cat.position.z)>.8&&game.free(u,v)){p.x=u;p.z=v}
        }
        if(game.inShot9(o)){legs.forEach(leg=>leg.rotation.x=0);tail.rotation.y=Math.sin(game.clock*8)*.66;return}
        p.y=.104+Math.abs(Math.sin(game.clock*8))*(play?.37:.056)
        tail.rotation.y=Math.sin(game.clock*9)*.94
        legs.forEach((leg,k)=>leg.rotation.x=Math.sin(game.clock*11+(k===1||k===2?Math.PI:0))*.49)
        pin.point.set(p.x,p.y+1.68,p.z);target[1]=p.x;target[2]=p.z
      })
    }
  }
}
