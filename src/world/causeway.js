export function registerCauseway(game) {
  const bridges = [-46,-59,-74]
  // Shared shoreline slices for paving, navigation and the district map.
  const strips=game.quays12=[
    [13,18,-26,-29],[12,20,-29,-33],[13,22,-33,-37],[15,21,-37,-39],
    [17,20,-39,-42],[15,24,-42,-44],[15,27,-44,-48],[15,24,-48,-51],
    [14,23,-51,-55],[15,25,-55,-58],[16,28,-58,-63],[16,28,-63,-66],[20,26,-66,-68]
  ]
  const spans=game.spans12=[[-46,15],[-59,16],[-74,11.5]]
  game.bridgeRise12=(x,z)=>Math.abs(z+46)<1.95&&x>5&&x<15?1.04*Math.sin(Math.PI*(x-5)/10):0
  game.onCauseway11=(x,z)=>x>=0&&(
    (x<=4.8&&z>=-86&&z<=-38)||
    spans.some(([c,end])=>x<=end+.5&&Math.abs(z-c)<=1.43)||
    strips.some(([l,r,a,b])=>x>=l+.34&&x<=r-.34&&z<=a&&z>=b&&
      (z<=a-.3||strips.some(([u,v,,t])=>t===a&&x>=u+.34&&x<=v-.34))&&
      (z>=b+.3||strips.some(([u,v,t])=>t===b&&x>=u+.34&&x<=v-.34)))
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
    walkTo(x,z,()=>visit(i))
    game.speak('沿堤漫步 · '+name,2)
  }
  game.northVista12=()=>game.level===4&&!game.wide11&&!game.E13.running&&!game.playing9&&
    game.zoom>2.1&&game.tilt<.4&&Math.abs(game.rot+1.16)<.15&&
    game.onCauseway11(game.cat.position.x,game.cat.position.z)
  game.northView12=()=>{
    game.rot=-1.16;game.tilt=.275;game.zoom=2.46;game.manualView=true
    game.focus.set(game.cat.position.x+6,7.7,game.cat.position.z-3)
  }
  function walkTo(x,z,done){
    game.rot=-.42;game.tilt=.74;game.zoom=1.22
    game.move(x,z,done)
  }
  function mooring(){
    game.show('听潮埠 · 船夫的暗号','船夫收起竹篙。小波蹲在石阶上，指了指乌篷船。“还记得桥洞下那三声吗？”',[
      ['用爪子敲三下',()=>game.show('一长两短','船里传来三声回应。一只花猫从竹帘后探出头，原来它才是船长。',[['去水上码头划船',()=>game.jumpTo('marina')],['继续沿堤走',guide]])],
      ['沿堤往北',()=>walkTo(23,-67,lookout)],['去码头钓鱼或划船',()=>game.jumpTo('marina')]
    ])
  }
  function lookout(){
    game.show('望湖台 · 两座塔','姐姐把相机递给你。“左边那座像一支铅笔，右边那座呢？”',[
      ['把两座塔框成猫耳朵',()=>{game.northView12();game.speak('姐姐笑着按下快门。整座城市都变成了猫。',4)}],
      ['回廊桥',()=>walkTo(14,-46,guide)]
    ])
  }
  function guide(){
    const book=album()
    game.show('李公堤 · 北岸漫游','从廊桥上堤，往南走到听潮埠，往北穿月门、过茶街，到堤头看湖。每处留下一个选择，集满四枚游印得 18 金币。',[
      ...tour.map(([name],i)=>[(book[i]?'✓ ':'')+name,()=>goTo(i)]),
      ['远眺湖城',game.northView12],['沿街近景',()=>{game.rot=-.36;game.tilt=.71;game.zoom=1.08}],
      ['南堤 · 听潮埠',()=>walkTo(15,-27.5,mooring)],
      ['北堤 · 望湖台',()=>walkTo(23,-67,lookout)],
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
    // A five-bay rising gallery. Deck, paws and railings use the same height.
    for(const [z,end] of spans){
      const wood=z===-74,covered=z===-46,n=Math.round((end-5)*2)
      for(let i=0;i<n;i++){
        const x=5+i*.5,mid=x+.25,h=game.bridgeRise12(mid,z)
        const slope=Math.atan2(game.bridgeRise12(x+.5,z)-game.bridgeRise12(x,z),.5)
        B(wood?0xbd916c:0xe8deca,mid,h-.034,z,.515,.18,3.9,0,slope)
        for(const side of [-1,1]){
          const u=z+side*1.86
          if(i%2===0){
            const y=game.bridgeRise12(x,z)
            B(stone,x,y+.42,u,.15,.84,.15)
            B(rice,x,y+.87,u,.23,.12,.23)
          }
          for(const y of [.29,.69])B(wood?beam:stone,mid,h+y,u,.53,.09,.12,0,slope)
          if(covered){
            const k=i%4,depth=(k===0||k===3)?.41:.18
            B(stone,mid,h-.11-depth/2,u,.52,depth,.24,0,slope)
            if(k===0){
              const y=game.bridgeRise12(x,z)
              B(ink,x,(y-.39)/2,u,.22,y+.4,.5)
              if(i>=4){
                C(beam,x,2.15+y*.5,u,.15,4.3-y)
                lantern(x,3.56,u+side*.16)
              }
            }
          }
        }
      }
    }
    // Roof over the centre only. Fade as Lion walks underneath.
    const canopy=game.makeObj13(()=>{
      for(const side of [-1,1]){
        B(beam,10,4.23,-46+side*1.82,6.6,.18,.24)
        B(tile,10,4.68,-46+side*1.12,7,.19,2.43).rotation.x=side*.36
        for(let i=0;i<=24;i++)B(ink,6.52+i*.29,4.8,-46+side*1.12,.07,.08,2.43).rotation.x=side*.36
        B(ink,10+side*3.51,5.37,-46,1.1,.16,.2,0,side*.4)
      }
      B(ink,10,5.21,-46,7,.24,.25)
    })
    game.batch(canopy)
    game.motions.push(()=>{canopy.visible=Math.abs(game.cat.position.z+46)>3||Math.abs(game.cat.position.x-10)>3.5})
    for(const [l,r,a,b] of strips){
      const w=r-l,u=(r+l)/2
      B(0x868177,u,-.19,(a+b)/2,w,.44,a-b)
      for(let z=b;z<a;z++){
        B(z%2?0xdedbcd:0xe4decb,u,.042,z+.5,w,.027,.985)
        for(const x of [l+.13,r-.13])B(stone,x,.063,z+.5,.26,.074,.985)
        if(b!==-42)B(0xc4b9a0,u,.059,z+.5,.05,.01,.985)
      }
    }
    // Vegetated revetment follows the stone edge, keeping both landing zones open.
    for(const [l,r,a,b] of strips){
      if(b===-42)continue
      for(let z=b+.35;z<a;z+=.73)for(const x of [l,r]){
        if(x===l&&bridges.some(t=>Math.abs(t-z)<2.32)||x===27&&Math.abs(z+46)<2)continue
        const u=x+(x===l?-.14:.14)
        E(0x8e9282,u,-.15,z,1.12,.42,1.55)
        E([0x54845c,0x7a9d52,0x476f52][Math.abs(Math.floor(5*z))%3],u,.12,z,.83,.65+.24*Math.sin(z*6),1.05)
        if(Math.cos(5*z)>.42)E(0xffce86,u,.45,z,.21,.14,.23)
      }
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
    for(const [x,z] of [[15.9,-43.1],[23.3,-49],[14.9,-54.5],[12.9,-29.7],[20.2,-38],[27.1,-62.2],[20.4,-65.05],[21,-34]])willow(x,z)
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
          const side=x+s*(w*.5+.025)
          B(beam,side,1.7,z,.08,1.6,d*.55)
          B(game.night?gold:0x659298,side+s*.055,1.7,z,.06,1.4,d*.49)
          for(let j=-2;j<=2;j++)B(beam,side+s*.1,1.7,z+d*j*.093,.06,1.45,.05)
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
    hall(21.9,-60.76,6.4,3.5,3.82)
    hall(25.9,-64.71,2.82,2.12,3.12)
    hall(14.8,-31.35,3.45,2.52,3.23)
    hall(19.64,-35.1,3.45,2.63,2.96)
    hall(21.33,-43.42,4.22,2.19,3.05)
    hall(21.05,-50.27,4.08,3.56,3.17)
    // Across the open water the skyline has a pair of staggered glass towers.
    const horizon=game.makeObj13(()=>{
      const palette=game.night?[0x7a6981,0x2e436a]:[0xffdaa6,0xaccce3]
      for(let i=0;i<24;i++){
        const color=new game.T.Color(palette[0]).lerp(new game.T.Color(palette[1]),Math.min(i/16,1)).getHex()
        const band=B(color,56,i-.25,-54,.1,1.03,130)
        band.castShadow=band.receiveShadow=false
      }
    })
    horizon.visible=false
    game.motions.push(()=>{horizon.visible=game.northVista12()})
    B(0x70978d,48,-.07,-48,5,.51,88)
    for(let i=0;i<22;i++){
      const z=-9-i*3.72,x=48+(i%3)*1.53,h=i===12?12.6:i===14?9.7:1.4+Math.sin(i*4.7)*2+i%5
      const glass=[0x7295ad,0x8eb0c2,0x71899d,0xaeacae][i%4]
      B(glass,x,h/2,z,3.2,h,2.51+i%3*.22)
      for(let j=-1;j<=1;j++){
        E(0x46725f,45.8,.57,z+j*1.22,1.4,.95+.34*Math.cos(i*7+j),1.75)
        if(i%3!==1)B(0x7fb2ba,42.3+j*1.38,-.25,z+j*.25,.13,.014,2.26)
      }
      B(0xded6bf,x,h+.1,z,3,.19,3)
      for(let y=1;y<h;y+=1.24)B(game.night&&((i+Math.floor(y))%3)?gold:0xb7ced6,x-1.61,y,z,.05,.12,2.48+i%3*.22)
      if(h>9){
        for(let j=-1;j<=1;j++)B(0xedd5af,x-1.64,h/2,z+j*1.48,.09,h,.086)
        B(glass,x,h+.53,z,2.7,1,2.4)
        C(0xbfcacc,x,h+1.34,z,.05,.84)
      }
    }
    for(let i=0;i<90;i++){
      const x=29+(i*3.63)%16,z=-24-(i*7.3)%47
      B(i%3?0x96ced2:0xe8caa5,x,-.25,z,.045,.016,.52+i%5*.19).castShadow=false
    }
    for(const [x,z] of [[11,-28],[26,-52],[30,-62]]){
      const boat=game.makeObj13(()=>{
        E(0x492d27,0,0,0,1.4,.56,4.3)
        B(0xb37d4f,0,.17,0,1.12,.12,3.24)
        for(let i=-3;i<=3;i++){
          const a=i*.42
          B(i%2?ink:tile,.6*Math.sin(a),.44+.6*Math.cos(a),0,.28,.09,1.88,0,-a)
        }
        B(beam,0,.45,1.22,1.99,.065,.075,0,.12)
      })
      game.motions.push(()=>{boat.position.set(x,-.11+.045*Math.sin(game.clock*1.7+x),z);boat.rotation.y=.42*Math.sin(x)+.04*Math.sin(game.clock)})
    }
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
      const x=27.66+(i%3)*.55,z=-43-i*.62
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
      carp.position.set(27.56+.4*Math.cos(t),-.22,-46+1.1*Math.sin(t))
      carp.rotation.y=Math.atan2(-.4*Math.sin(t),1.1*Math.cos(t))
    })
    function sign(x,z,label,fn){
      game.item(label,x,2.05,z,fn,()=>{
        C(beam,x-.85,.77+game.bridgeRise12(x-.85,z),z,.11,1.48)
        B(0x32594e,x-.85,1.31+game.bridgeRise12(x-.85,z),z,.92,.57,.11)
        B(gold,x-.85,1.31+game.bridgeRise12(x-.85,z),z+.067,.48,.065,.034)
        B(ink,x-.85,1.68+game.bridgeRise12(x-.85,z),z,1.15,.12,.46)
      },x,z,7)
      game.block(x-.85,z,.33,.28)
    }
    sign(15,-27.5,'听潮埠',mooring)
    sign(23,-67,'望湖台',lookout)
    game.item('北岸漫游',14,2.1,-46,()=>game.causeway11(),()=>{},14,-46,5)
    tour.forEach(([name,x,z],i)=>sign(x,z,name,()=>visit(i)))
  }
}
