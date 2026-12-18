export function registerCauseway(game) {
  const bridges = [-46,-59,-74]
  // Use the same footprints for manual controls and the district routing grid.
  game.onCauseway11 = (x,z) => x>=0 && z>=-86 && z<=-38 && (
    x<=4.8 || x<=12 && bridges.some(c=>Math.abs(z-c)<=(c===-74?1.6:1.45)) ||
    x>=11.5 && x<=27.5 && z>=-63 && z<=-42
  )

  const tour = [
    ['双桥听水',8,-46,'小波用指节敲了两下石栏。桥洞底下，水声竟像第三下敲门声。','趴下来听','水底冒出三个小泡泡。小波偷偷回答，“在家呢！”','用爪子敲回去','小波敲两下，Lion 敲一下。你们编出了过桥的暗号。'],
    ['月门借景',17,-51,'霖霖举起速写本，“这个圆，刚好能把桥和天装进一张画。还缺一点什么？”','让尾巴入镜','画上多了一条毛茸茸的船。霖霖把它取名叫「小狮子号」。','给来喜留个位子','速写本上有了两枚爪印。来喜那枚总算没盖住桥。'],
    ['水榭品茗',22,-56,'茶娘捧来一小碟桂花，还有一杯留给 Lion 的清水。风吹在杯沿，花香就跑出来了。','闻闻新摘的花','Lion 打了个喷嚏。茶娘笑着把花装进布包，留给小波带回家。','等一朵花落下','一朵金色的小花轻轻落在小波手心。他把它夹进了北岸的游览册。'],
    ['荷塘看鱼',26,-46,'莲叶摇了两下。一尾红鲤从叶子底下游出来，在岸边拐了个弯。','跟着鱼影数圈','数到第三圈，小波也跟着转了半圈。原来是两条鱼在轮流领路。','安静守候','水面慢慢变平。一只蜻蜓把 Lion 的胡须当成了芦苇。']
  ]
  const album=()=>game.data.causeway11??={}
  function visit(i){
    const [name,x,z,text,a,endA,b,endB]=tour[i]
    if(game.level!==4 || Math.hypot(game.cat.position.x-x,game.cat.position.z-z)>.75)
      return game.speak('离景点还有一段路，请从北岸导览重新出发。')
    const choose=(choice,ending)=>{
      const book=album(),fresh=!book[i]
      book[i]??=choice
      const n=tour.filter((_,j)=>book[j]).length
      const reward=fresh&&n===tour.length
      if(reward)game.cash19(18,'北岸 · 双桥游印')
      if(fresh)game.memory12('北岸漫游',name+' · '+ending,0)
      game.show(name,ending+'\n\n'+(reward?'集齐四枚游印，获得 18 金币。':('北岸游印　'+n+' / 4')),[
        ['下一站',()=>goTo((i+1)%tour.length)],['翻开游览册',guide],['自由散步',()=>{}]
      ])
    }
    game.show(name,(game.raining()?'细雨落在青石板上。':game.night?'倒映在水里的灯笼亮了。':'')+text,[
      [a,()=>choose(1,endA)],[b,()=>choose(2,endB)],['稍后再来',()=>{}]
    ])
  }
  function goTo(i){
    const [name,x,z]=tour[i]
    game.resetKeys()
    game.move(x,z,()=>visit(i))
    game.speak('沿堤漫步 · '+name,2)
  }
  function guide(){
    const book=album()
    game.show('李公堤 · 北岸漫游','从双桥走上湖心小岛，穿过月洞门，在水榭歇歇脚。每处留下一个选择，集满四枚游印得 18 金币。',[
      ...tour.map(([name],i)=>[(book[i]?'✓ ':'')+name,()=>goTo(i)]),
      ['北端摩天轮',()=>game.move(3,-74,()=>game.speak('到码头了，看看附近的摩天轮。'))],
      ['自由散步',()=>{}]
    ])
  }
  game.causeway11=()=>{
    if(game.E13.running||game.playing9)return game.speak('请先结束当前活动')
    if(game.auto10)game.halt11()
    game.resetKeys();game.wake()
    game.$('#district').classList.remove('large')
    if(game.level!==4||!game.onCauseway11(game.cat.position.x,game.cat.position.z))game.go(4,2.5,-44)
    if(game.wide11)game.overview11()
    game.hideLabels=false
    guide()
  }

  game.buildCauseway11=()=>{
    const B=game.box,E=game.egg,C=game.cyl,stone=0xc9c6b7,ink=0x364852,tile=0x52616b,
      rice=0xfff7df,beam=0x703d2d,red=0xdf4731,gold=0xf9c265
    function lantern(x,y,z){
      C(beam,x,y+.4,z,.036,.51)
      E(game.night?0xff9344:red,x,y,z,.49,.63,.49)
      for(const s of [-1,1])C(gold,x,y+s*.29,z,.26,.068)
      C(red,x,y-.42,z,.048,.23)
    }
    // Extend the existing timber walk. The north pier meets the wheel at x=11.5.
    B(0x815943,2.5,-.14,-62.9,5,.28,47.2)
    for(let i=0;i<94;i++)
      B([0xb99472,0xcfa979,0xd4b28a][i%3],2.5,.025,-39.5-i*.5,4.99,.06,.487)
    for(let i=0;i<47;i++){
      const z=-40-i
      if(bridges.some(center=>Math.abs(z-center)<=2))continue
      B(0x895144,4.97,.51,z,.15,1.06,.15)
      B(stone,4.97,1.08,z,.23,.11,.23)
      for(const h of [.43,.87])B(beam,4.97,h,z,.09,.082,1.01)
    }
    for(const z of bridges){
      const wood=z===-74
      B(wood?beam:stone,8.25,-.12,z,6.5,.31,4)
      for(let i=0;i<13;i++)B(wood?[0xcea075,0xc59362][i%2]:[0xeee7d2,0xe0d9c8][i%2],5.25+.5*i,.049,z,.486,.018,3.95)
      for(const s of [-1,1]){
        const Z=z+s*1.93
        for(let i=0;i<=8;i++){
          const x=5+i*.81,h=wood?.9:.75+.42*Math.sin(i*Math.PI/8)
          B(wood?beam:stone,x,h/2,Z,.18,h,.18)
          E(wood?gold:rice,x,h+.06,Z,.23,.21,.23)
          if(i===8)break
          const slope=wood?0:.42*Math.sin((i+1)*Math.PI/8)+.75-h
          for(const y of [.23,h-.14])B(wood?beam:stone,x+.405,y+slope/2,Z,.84,.12,.16,0,Math.atan2(slope,.81))
        }
      }
    }
    // Low stone quay, bonded paving and a tree-lined courtyard.
    B(0x908d84,19.5,-.20,-52.5,16.9,.46,21.9)
    for(let i=0;i<11;i++)for(let j=0;j<8;j++)
      B([0xd8d6c7,0xddd9c8,0xe2ddcf][(i+2*j)%3],12.15+2.1*j,.04,-42.55-1.99*i,2.086,.04,1.98)
    for(const z of [-41.65,-63.36])B(stone,19.5,.17,z,16.85,.28,.22)
    for(const x of [11.13,27.84])for(let j=0;j<22;j++){
      const z=-42-j
      if(x<12&&bridges.some(c=>Math.abs(c-z)<=2))continue
      B(stone,x,.18,z,.19,.3,1)
    }
    function willow(x,z){
      C(0x6d5139,x,1.52,z,.36,3)
      C(0x7b8559,x,.13,z,1.42,.24)
      game.block(x,z,1.3,1.3)
      for(let j=0;j<10;j++){
        const u=x+Math.cos(j*.63)*1.05,v=z+Math.sin(j*.63)*1.05
        E([0x477554,0x7d9e48,0x64964c][j%3],u,3.19+.28*Math.sin(j*2),v,1.82,1.32,1.72)
        E(0x83a957,u+.57*Math.cos(j*.63),2.37,v+.57*Math.sin(j*.63),.27,1.48+j%3*.38,.24)
      }
    }
    for(const [x,z] of [[13,-43.35],[26.3,-53.45],[13.1,-55.4]])willow(x,z)
    // Two distinct waterfront halls, with stepped gables and tiled, upturned eaves.
    function hall(x,z,w,d,h){
      game.block(x,z,w+.25,d+.72)
      const building=game.makeObj13(()=>{
        B(rice,x,h*.5,z,w,h,d)
        B(ink,x,.24,z,w+.16,.39,d+.15)
        const front=z+d/2
        for(let i=-1;i<=1;i++){
          const u=x+i*w*.288
          B(beam,u,1.48,front+.09,w*.25,2.48,.18)
          B(game.night?gold:0x79a29a,u,1.61,front+.2,w*.212,1.75,.06)
          for(let j=-2;j<=2;j++)B(beam,u+w*.04*j,1.61,front+.25,.044,1.75,.054)
          for(let j=0;j<3;j++)B(beam,u,1.14+.5*j,front+.25,w*.215,.052,.067)
        }
        for(const s of [-1,1]){
          for(let j=0;j<3;j++){
            const y=h+.13+j*.36
            B(rice,x+s*w*.5,y,z,.23,.68,d+.38-j*.98)
            B(ink,x+s*w*.5,y+.35,z,.32,.12,d+.55-j*.98)
          }
          const r=d*.5+.54
          const pitch=Math.atan2(1.12,r)
          B(tile,x,h+.6,z+s*r*.5,w+.38,.2,Math.hypot(r,1.12)).rotation.x=s*pitch
          for(let i=0;i<=22;i++)
            B(ink,x+(i/22-.5)*w,h+.74,z+s*r*.5,.065,.095,Math.hypot(r,1.12)).rotation.x=s*pitch
          B(ink,x+s*(w/2+.2),h+1.42,z,.93,.16,.22,0,s*.48)
          B(beam,x+s*(w/2-.37),h/2,front+.44,.17,h,.18)
          lantern(x+s*(w/2-1.03),h-.59,front+.46)
        }
        B(ink,x,h+1.3,z,w+.5,.28,.29)
      })
      game.batch(building)
      game.towers16.push({g:building,x,z,h:h+1.8})
    }
    hall(21.55,-60.33,8.1,4.12,3.82)
    hall(22.1,-50.27,5.4,3.79,3.17)
    // Circular passage opens onto the north teahouse.
    for(const s of [-1,1]){
      const x=17+s*2.17
      B(rice,x,1.43,-53,1.36,2.86,.31)
      B(tile,x,2.91,-53,1.5,.16,.53)
      game.block(x,-53,1.55,.4)
    }
    game.hoop(ink,17,1.37,-53,1.52,.16).rotation.x=0
    for(let i=0;i<78;i++){
      const x=5.6+(i*7.37)%24,z=-40-(i*5.29)%45
      if((x>10&&z>-84&&z< -41)||bridges.some(c=>Math.abs(z-c)<2.25))continue
      B(game.night?0x64909e:0xbce2da,x,-.249,z,.47+i%6*.24,.014,.045).castShadow=false
    }
    for(let i=0;i<19;i++){
      const x=28.3+(i%3)*.55,z=-43-i*.62
      E(i%2?0x548858:0x6b9b50,x,-.214,z,.91,.11,.73)
      if(i%3===0)game.flower(x,-.082,z,1.3,3)
    }
    const carp=game.makeObj13(()=>{
      E(0xf28441,0,0,0,.29,.18,.81)
      E(rice,0,.023,.09,.31,.17,.25)
      for(const s of [-1,1])E(red,s*.09,0,-.42,.15,.08,.36).rotation.y=-s*.52
    })
    game.motions.push(()=>{
      const t=game.clock*.72
      carp.position.set(28.47+.4*Math.cos(t),-.22,-46+1.1*Math.sin(t))
      carp.rotation.y=Math.atan2(-.4*Math.sin(t),1.1*Math.cos(t))
    })
    function sign(x,z,label,fn){
      game.item(label,x,2.05,z,fn,()=>{
        C(beam,x-.85,.77,z,.11,1.48)
        B(0x32594e,x-.85,1.31,z,.92,.57,.11)
        B(gold,x-.85,1.31,z+.067,.48,.065,.034)
        B(ink,x-.85,1.68,z,1.15,.12,.46)
      },x,z,7)
      game.block(x-.85,z,.33,.28)
    }
    tour.forEach(([name,x,z],i)=>sign(x,z,name,()=>visit(i)))
  }
}
