export function registerNeighbors(game){
  const households=[
    [24,'霖霖','来喜',1,'来喜听到门铃，叼着拖鞋跑了三趟。第三趟才想起来，Lion 有四只脚。'],
    [22,'小春','橘子',0,'橘子睡在书上，我只好从最后一页往前读。'],
    [17,'小禾','豆包',2,'豆包守着烤箱。它听得出面包裂开的声音。'],
    [10,'小枫','团团',3,'我画到一半，团团一脚踩出了湖边的云。'],
    [9,'小秋','雪糕',1,'雪糕喜欢薄荷盆旁的那一小块阳光。'],
    [25,'小雪','煤球',0,'煤球每天等送报纸的人，今天等来了一只白猫。'],
    [23,'小山','栗子',2,'栗子不肯放下菜篮子，看来还想逛一圈。'],
    [18,'小海','麦芽',3,'麦芽从湖边捡来一块像月亮的石头。'],
    [26,'小橙','灰灰',1,'灰灰钻到花架下，鼻尖上还挂着一片叶子。'],
    [27,'小杉','杏仁',0,'杏仁每晚都要听我读两页书。'],
    [19,'小夏','阿福',2,'阿福的饭碗边多了一只小碟，留给你喝水。'],
    [36,'小冬','松子',3,'松子只肯让我画背影，今天你帮我逗逗它？'],
    [35,'小云','桃子',1,'桃子有一盆自己的猫草，刚好长出了新芽。']
  ]
  const themes=[
    ['窗边书房',0x355d68,0xe2ad55,'一起读绘本','我念到小鱼跳出水面，Lion 用爪子按住了书页。'],
    ['花房客厅',0x388376,0xdf835b,'照料窗台的花','水珠从叶尖落下来。我们把最小的那盆留给了你。'],
    ['烘焙人家',0xaf5635,0xefbb58,'帮忙压饼干','面团上多了一排梅花印。这一盘要送给楼下的邻居。'],
    ['湖景画室',0x666293,0xe8997f,'一起画明信片','我画了湖面的风，你在角落里签了一枚爪印。']
  ]
  const families=()=>households.concat(game.homes16.filter(([n])=>!households.some(h=>h[0]===n)).map(([n],i)=>[n,['阿岚','何老师','方叔','小雨','阿青','苏姨','佳宁','文文','阿良','夏老师','安安','青禾'][i],'',i%4,['书架上空了一格，等你来挑一本。','窗台上的新芽是上个月从小区花园带回来的。','邻居送的南瓜，刚好够做一盘小饼。','今天的云很低，画纸上要多留一点白。'][i%4]]))
  const resident=n=>families().find(h=>h[0]===n)
  game.raining=()=>['雨','雷雨'].includes(game.weatherKind())
  game.atLin=()=>game.level===4&&Math.abs(game.cat.position.x+101)<4.22&&Math.abs(game.cat.position.z-8)<3.5
  const memory=()=>game.data.neighborBook??={}
  function talk(n,stage=0){
    const [,name,pet,k,line]=resident(n),[theme,,,action,ending]=themes[k],m=memory(),today=m[n]?.day===game.day()
    const hello=game.raining()?'听，雨点在窗台上敲鼓。先把爪子擦干吧。':game.weatherKind()==='雪'?'外面好冷，快进来暖暖爪子。':'刚把窗户推开，你就来了。'
    const pages=[(m[n]?'又见面啦，Lion。':'你好呀，我叫'+name+'。')+hello,line,ending]
    const finish=()=>{
      if(m[n]?.day!==game.day()){
        m[n]={day:game.day(),count:(m[n]?.count||0)+1}
        game.memory12(name,theme+' · '+ending);game.effect('邻里手记 · '+name,'mood',4);game.save()
      }
      talk(n,2)
    }
    const rows=stage===2?[]:[[stage?'再聊聊':pet?'聊聊'+pet:'聊聊你的家',()=>talk(n,stage?0:1)],[today?'重温今天的手记':action,finish]]
    if(pet&&stage!==2)rows.push(['和'+pet+'打招呼',()=>petTalk(n)])
    rows.push(['先逛逛',()=>{}])
    game.show(name+'  ·  '+n+' 幢',pages[stage],rows)
    game.$('section').classList.add('dialogue7')
  }
  function petTalk(n){
    const [,name,pet]=resident(n)
    game.show(pet+'  ·  '+name+'家',pet+'把鼻尖凑过来，轻轻碰了碰 Lion。',[['陪它玩一会儿',()=>{game.petPlayUntil=game.clock+4;game.speak(pet+'开心地蹦了起来！')}],['和'+name+'聊天',()=>talk(n)],['稍后再来',()=>{}]])
  }
  game.neighborMenu=(n)=>{
    const [,name,pet,k]=resident(n)
    game.show(n+' 幢 · '+name+'家',themes[k][0]+(pet?'　和'+pet+'一起住':'')+'　·　手记 '+(memory()[n]?.count||0)+' 篇',[['敲门拜访',()=>game.enterHouse(n)],...(n===24?[['喂食与兜风',game.villaMenu19]]:[]),['返回',()=>{}]])
  }
  game.directory=(page=0)=>{
    const list=families()
    game.show('邻居簿　'+(page+1)+' / 5','点门牌拜访，和主人一起做点小事。',[
      ...list.slice(page*5,page*5+5).map(([n,name,pet,k])=>[n+' 幢 · '+name+(pet?' 和 '+pet:'')+'　'+themes[k][0]+(memory()[n]?' ✓':''),()=>game.neighborMenu(n)]),
      ...(page?[['上一页',()=>game.directory(page-1)]]:[]),...(page<4?[['下一页',()=>game.directory(page+1)]]:[]),['关闭',()=>{}]])
  }
  game.enterHouse=n=>{
    if(game.E13.running||game.playing9)return
    if(game.auto10)game.halt11()
    if(game.level!==4||game.wide11){
      const [,x,z]=game.homes16.find(h=>h[0]===n)
      game.go(4,x,z+4.98)
      if(!game.free(x,z+4.98))game.go(4,-76,16)
    }
    const p=game.cat.position
    game.back7=[p.x,p.z,game.rot,game.tilt,game.zoom,game.manualView]
    game.homeNumber=n;game.shop7='home'+n;game.petPlayUntil=0
    game.keeper7=null
    game.resetKeys();game.wake();game.go(7,0,3.36)
    game.$("#where").textContent=n+" 幢 · "+resident(n)[1]+"家";game.$("#hint").textContent="点主人聊天，走到地垫离开"
    game.hideLabels=false;game.rot=0;game.tilt=.78;game.zoom=1;game.preferredView()
    game.focus.set(0,.55,-.7);game.cat.rotation.y=Math.PI
    game.speak(n+' 幢 · '+resident(n)[1]+'家，点主人聊天',3)
  }
  game.exitHouse=then=>{
    const [x,z,...camera]=game.back7
    game.shop7=null;game.go(4,x,z)
    ;[game.rot,game.tilt,game.zoom,game.manualView]=camera
    then?.()
  }
  game.visiting=()=>game.level===7&&game.shop7?.startsWith('home')
  game.buildApartment=()=>{
    const n=game.homeNumber,[,name,pet,k]=resident(n),[,c,a]=themes[k]
    const {box:b,egg:e,cyl:d,block}=game,w=0x784638,f=0xffefcf,side=k===2||k===3?-1:1
    const sky=game.scene.children.find(o=>o.isHemisphereLight)
    sky.intensity=2.04;sky.color.setHex(0xfff5de);sky.groundColor.setHex(0xffdfbf)
    game.sun.color.setHex(0xffe2b5);game.sun.intensity=1.65
    for(let j=0;j<21;j++)b([0xe7ba83,0xedca94,0xe3b57d][j%3],0,-.073,-5.75+j*.5,14,.15,.495)
    b(f,0,1.93,-6,14,3.86,.18)
    for(const i of [-1,1]){
      b(f,i*6.97,1.7,-.8,.16,3.4,10.4)
      b(w,i*6.86,.17,-.8,.11,.34,10.4)
      const x=i*3.64
      b(w,x,2.25,-5.87,3.64,2.46,.15)
      for(const t of [-1,1]){
        b(game.raining()?0x849dad:0x92cfdd,x+t*.88,2.25,-5.77,1.67,2.24,.08)
        for(let j=0;j<4;j++)b(j%2?c:a,x+t*(1.72+j*.111),2.2,-5.53,.145,2.92,.23,.04)
      }
      b(w,x,1,-5.62,4.29,.15,.63)
      b(w,x,2.6,-5.7,3.57,.07,.07)
    }
    b(c,0,.024,.53,5.7,.04,4.56,.02)
    b(f,0,.05,.53,5.47,.024,4.33)
    b(a,0,.071,.53,5.23,.023,4.08)
    for(let j=-7;j<=7;j++)for(let i of [-1,1])b(f,j*.341,.091,.53+i*1.83,.17,.014,.17,0,0,.78)
    const X=side*-4.54
    // Bedroom and desk nook
    b(w,X,.26,-3.72,3.33,.5,3.83,.09)
    b(f,X,.62,-3.72,3.27,.34,3.78,.14)
    b(c,X,.83,-3.04,3.31,.24,2.44,.11)
    for(const i of [-1,1])b(f,X+i*.75,.91,-5,1.37,.3,.79,.13)
    b(a,X,.97,-2.35,3.33,.05,.32)
    block(X,-3.72,3.4,3.87)
    b(w,side*-2.54,1.08,-4.43,.17,2.16,3.12)
    block(side*-2.54,-4.43,.18,3.12)
    for(let j=0;j<8;j++)b(w,side*-2.54,2.67,-5.86+j*.41,.086,1.19,.086)
    b(w,0,1.54,-5.52,3,3.08,.76);block(0,-5.52,3,.83)
    for(let j=0;j<4;j++){
      for(let t=0;t<10;t++)b([a,c,0xeb9377,f,0x91b392][(j+t+n)%5],-1.22+t*.27,.42+j*.71,-5.13,.21,.46+.18*Math.sin(t*4),.36)
      b(0xb87d50,0,.085+j*.71,-5.07,3.05,.1,.65)
    }
    const desk=side*4.27
    b(w,desk,.5,-5.01,4.49,.95,1.21);block(desk,-5,4.5,1.3)
    b(f,desk,1.03,-5.01,4.61,.14,1.29)
    for(let j=-2;j<=2;j++){
      const x=desk+j*.81
      if(k===1||j===-2){
        d(0xb95630,x,1.29,-4.88,.51,.39)
        for(let t=0;t<6;t++)e(t%2?0x4f8f4b:0x8abb54,x+.16*Math.cos(t),1.64,-4.9+.16*Math.sin(t),.27,.64,.22,t)
        e(j%2?a:f,x,1.95,-4.87,.29,.27,.3)
      }else if(k===2){
        d(f,x,1.14,-4.93,.72,.06);e(0xbf6a2c,x,1.28,-4.93,.61,.33,.4)
      }else{
        b(w,x,1.59,-4.97,.74,1,.13)
        b(f,x,1.59,-4.89,.63,.87,.06)
        e(j%2?c:a,x,1.63,-4.83,.44,.46,.05)
      }
    }
    const sofa=-4.86*side
    b(c,sofa,.48,1.16,3.66,.89,1.55,.2)
    b(c,sofa,1.06,.51,3.66,1.4,.38,.16)
    block(sofa,1.16,3.68,1.58)
    for(let j of [-1,1]){
      b(f,sofa+j*.81,.93,1.34,1.57,.24,1.16,.11)
      b(j===1?a:0xed9886,sofa+j*1.16,1.35,.87,.7,.68,.31,.13,j*.23)
    }
    d(w,sofa,.37,3,1.44,.65);block(sofa,3,1.42,1.4)
    d(f,sofa,.725,3,1.49,.09);d(c,sofa,.924,3,.32,.34)
    const tx=side*4.94
    if(pet){
      d(c,tx,.22,1.46,2.17,.43);d(f,tx,.44,1.46,1.94,.11)
      const dog=[24,17,25,18,19,36].includes(n),animal=game.strip19((dog?game.dog:game.cat).clone())
      if(!dog)animal.traverse(o=>{
        if(o.isMesh&&o.material.name==='fffaf5'){
          o.material=o.material.clone()
          o.material.color.setHex(({22:0xefaa52,10:0x899aaa,9:0xfff4da,26:0x8f928b})[n]||0xeab56f)
        }
      })
      game.world.add(animal);animal.visible=true;animal.scale.setScalar(dog?.83:.78);animal.rotation.set(0,-side*.88,0)
      game.motions.push(()=>animal.position.set(tx,.51+(game.clock<game.petPlayUntil?.24*Math.abs(Math.sin(game.clock*5)):0),1.46))
      game.targets.push([animal,side*3.1,1.45,()=>petTalk(n)])
      game.mark(pet+' · 玩耍',tx,1.88,1.46,()=>petTalk(n),8)
      block(tx,1.46,2.12,2.12)
      for(let i of [-1,1]){d(i===1?a:c,tx+i*.42,.16,3,.67,.31);d(i===1?0x875439:0x89bccf,tx+i*.42,.32,3,.53,.03)}
      block(tx,3,1.52,.65)
    }else{
      d(w,tx,.52,1.46,1.75,1);d(f,tx,1.06,1.46,1.91,.13);block(tx,1.46,1.9,1.9)
      for(const i of [-1,1])d(c,tx+i*.45,1.25,1.46,.34,.32)
    }
    const seed=name.charCodeAt(1),i=seed%4
    const host=n===24?game.people[4].clone():households.some(h=>h[0]===n)?game.vary7(game.resident15(i,.88,{}),i,seed):game.inkPerson(n%8,true)
    if(n===24){game.world.add(host);host.visible=true;host.rotation.set(0,0,0);host.scale.setScalar(1);host.getObjectByName('gear')?.removeFromParent()}
    host.position.set(1,.09,-1.65);block(1,-1.65,1,1)
    game.motions.push(()=>host.rotation.y=Math.atan2(game.cat.position.x-1,game.cat.position.z+1.65))
    game.targets.push([host,.75,-.44,()=>talk(n)])
    game.mark(name+' · 聊天',1,2.79,-1.65,()=>talk(n),9)
    game.mark(themes[k][0],desk,2.55,-4.96,()=>game.move(desk,-3.41,()=>talk(n,1)),8)
    b(c,0,.032,3.96,1.98,.05,.83)
    if(n===24){
      // A photo of Laixi and the leash beside the door.
      b(w,6.815,2.13,.59,.11,1.51,1.54)
      b(f,6.74,2.13,.59,.08,1.34,1.37)
      e(0x39343a,6.63,2.09,.59,.09,.84,.9)
      for(const j of [-1,1]){
        e(0x39343a,6.63,2.44,.59+j*.29,.11,.47,.26)
        e(f,6.57,2.18,.59+j*.2,.06,.11,.1)
      }
      e(0xd89958,6.55,1.92,.59,.08,.31,.51)
      e(0x392525,6.49,1.98,.59,.07,.12,.13)
      for(let j=0;j<3;j++)e([0x6da889,0xfbc657,0xda7955][j],2.8+j*.23,.21,2.9+j*.14,.3,.3,.3)
    }
  }
}
