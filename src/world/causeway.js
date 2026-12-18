export function registerCauseway(game) {
  const plaques=new Map()
  let plaquePlane
  // Exact land rectangles, shared by the district map and the route raster.
  const terraces=[
    [21,41,-39,-54],[41,62,-43,-49],[62,82,-39,-55],
    [76,82,-28,-39],[71,115,-5,-28],[115,123,-5,-24],
    [123,130,-5,-20],[130,138,-7,-17],[138,145,-9,-14],
    [5,130,2,-5],[103,109,-28,-37],[88,122,-37,-66]
  ]
  const strips=game.quays12=[...terraces,[5,21,-43,-49],[48.5,51.5,-49,-60],[45,55,-60,-68]]
  game.spans12=[[-46,21]]
  game.bridgeRise12=(x,z)=>Math.abs(z+46)<=3&&x>5&&x<21?2.12*Math.sin(Math.PI*(x-5)/16):0
  // Test the perimeter against the union, leaving no seam across a land join.
  function land(x,z){
    if(x>=0&&x<=5&&z>=-86&&z<=-38)return true
    if(x>=0&&x<=5&&z>=-5&&z<=2)return true
    for(let i=0;i<strips.length;i++){
      const [l,r,a,b]=strips[i]
      if(x>=l&&x<=r&&z>=b&&z<=a)return true
    }
    return false
  }
  game.onCauseway11=(x,z)=>{
    if(x<0||x>145||z>2||z< -86)return false
    if(x<=4.66&&z<=-38)return true
    if(x<4.66)return false
    return land(x-.34,z)&&land(x+.34,z)&&land(x,z-.34)&&land(x,z+.34)
  }
  const tour = [
    ['双桥听水',13,-46,'小波用指节敲了两下石栏。桥洞底下，水声竟像第三下敲门声。','趴下来听','水底冒出三个小泡泡。小波偷偷回答，“在家呢！”','用爪子敲回去','小波敲两下，Lion 敲一下。你们编出了过桥的暗号。'],
    ['月门借景',31,-43,'霖霖举起速写本，“这个圆，刚好能把桥和天装进一张画。还缺一点什么？”','让尾巴入镜','画上多了一条毛茸茸的船。霖霖把它取名叫「小狮子号」。','给来喜留个位子','速写本上有了两枚爪印。来喜那枚总算没盖住桥。'],
    ['水榭品茗',71,-44,'茶娘捧来一小碟桂花，还有一杯留给 Lion 的清水。风吹在杯沿，花香就跑出来了。','闻闻新摘的花','Lion 打了个喷嚏。茶娘笑着把花装进布包，留给小波带回家。','等一朵花落下','一朵金色的小花轻轻落在小波手心。他把它夹进了北岸的游览册。'],
    ['荷塘看鱼',80,-42,'莲叶摇了两下。一尾红鲤从叶子底下游出来，在岸边拐了个弯。','跟着鱼影数圈','数到第三圈，小波也跟着转了半圈。原来是两条鱼在轮流领路。','安静守候','水面慢慢变平。一只蜻蜓把 Lion 的胡须当成了芦苇。']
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
        ['下一站',()=>goTo((i+1)%tour.length)],['翻开游览册',guide],['俯瞰整条堤',game.aerial14],['自由散步',()=>{}]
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
    game.zoom>2.1&&game.tilt<.4&&Math.abs(game.rot)<.15&&game.cat.position.x>3&&
    game.onCauseway11(game.cat.position.x,game.cat.position.z)
  game.northView12=()=>{
    if(game.cat.position.x<=3)game.go(4,50,-46)
    game.rot=0;game.tilt=.18;game.zoom=2.88;game.manualView=true
    game.focus.set(game.cat.position.x,10,game.cat.position.z-19)
  }
  game.aerial14=()=>{
    game.rot=0;game.tilt=1.21;game.zoom=7;game.manualView=true
    game.focus.set(68,1,-35)
  }
  function walkTo(x,z,done){
    game.rot=-.42;game.tilt=.74;game.zoom=1.22
    game.move(x,z,done)
  }
  function mooring(){
    game.show('听潮埠 · 船夫的暗号','船夫收起竹篙。小波蹲在石阶上，指了指乌篷船。“还记得桥洞下那三声吗？”',[
      ['用爪子敲三下',()=>game.show('一长两短','船里传来三声回应。一只花猫从竹帘后探出头，原来它才是船长。',[['去水上码头划船',()=>game.jumpTo('marina')],['继续沿堤走',guide]])],
      ['沿堤往北',()=>walkTo(65,-53,lookout)],['去码头钓鱼或划船',()=>game.jumpTo('marina')]
    ])
  }
  function lookout(){
    game.show('望湖台 · 两座塔','姐姐把相机递给你。“左边那座像一支铅笔，右边那座呢？”',[
      ['把两座塔框成猫耳朵',()=>{game.northView12();game.speak('姐姐笑着按下快门。整座城市都变成了猫。',4)}],
      ['回石拱桥',()=>walkTo(23,-46,guide)]
    ])
  }
  function guide(){
    const book=album()
    game.show('李公堤 · 北岸漫游','从石拱桥上堤，穿过村口的月门，沿柳堤往东去茶楼。茶楼南面是通往听潮埠的长堤。每处留下一个选择，集满四枚游印得 18 金币。',[
      ['逛六间小店',game.quayIndex13],['相册里少了谁',game.lakeStory13],
      ...tour.map(([name],i)=>[(book[i]?'✓ ':'')+name,()=>goTo(i)]),
      ['远眺湖城',game.northView12],['沿街近景',()=>{game.rot=-.36;game.tilt=.71;game.zoom=1.08}],
      ['南堤 · 听潮埠',()=>walkTo(78,-29,mooring)],
      ['北堤 · 望湖台',()=>walkTo(65,-53,lookout)],
      ['湖心亭',()=>walkTo(50,-64,()=>game.speak('坐下来听听风吧。'))],
      ['望湖角摩天轮',()=>walkTo(91,-58,()=>game.speak('到望湖角了，抬头看摩天轮吧。'))],
      ['俯瞰整条堤',game.aerial14],['自由散步',()=>{}]
    ])
  }
  game.causeway11=()=>{
    if(game.E13.running||game.playing9)return game.speak('请先结束当前活动')
    if(game.auto10)game.halt11()
    game.resetKeys();game.wake()
    game.$('#district').classList.remove('large')
    if(game.level!==4||!game.onCauseway11(game.cat.position.x,game.cat.position.z))game.go(4,23,-46)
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
    // Reedy margins lie outside the walkable stone edge. Keep both bridge mouths open.
    const lawn=[0x93bf72,0x79ab58,0xb5af5a,0xd3dbc3][game.season]
    for(const [x,z,w,d] of [[96,-64,17,12],[107,-65,24,14],[118,-62,15,14],[122,-54,14,20],[122,-43,10,15],[115,-38,13,8],[95,-38,13,6],[89,-51,7,19],[29,-54,17,5],[75,-54,14,7],[72,-15,8,18],[118,-22,16,9],[130,-17,14,9],[139,-13,14,7]]){
      E(lawn,x,-.24,z,w,.68,d)
      for(let j=0;j<13;j++){
        const a=j*2.4,u=x+Math.cos(a)*w*.42,v=z+Math.sin(a)*d*.42
        if(land(u,v)||land(u-1,v)||land(u+1,v)||land(u,v+1)||land(u,v-1))continue
        E(j%2?0x658f58:0x83a94e,u,.03,v,1.86,.84,1.57)
        if(j%3===0){C(beam,u,.79,v,.19,1.68);E(j%2?0x568a53:0x75a456,u,1.98,v,2.4,2.84,2.23)}
      }
    }
    for(const [x,z,w,d] of [[105,-64,27,3],[120,-52,3,20],[90,-47,3,14],[97,-39,11,3],[115,-39,11,3]]){
      B(lawn,x,.063,z,w,.022,d)
    }
    // The western boardwalk meets the raised stone arch at its level abutment.
    B(0x815943,2.5,-.14,-62.9,5,.28,47.2)
    for(let i=0;i<94;i++)
      B([0xb99472,0xcfa979,0xd4b28a][i%3],2.5,.025,-39.5-i*.5,4.99,.06,.487)
    for(let z=-40;z>=-86;z--){
      if(Math.abs(z+46)<=3)continue
      B(0x895144,4.97,.51,z,.15,1.06,.15)
      B(stone,4.97,1.08,z,.23,.11,.23)
      for(const h of [.43,.87])B(beam,4.97,h,z,.09,.082,1.01)
    }
    for(let i=0;i<32;i++){
      const x=5+i*.5,m=x+.25,y=game.bridgeRise12(x,-46),end=game.bridgeRise12(x+.5,-46)
      const h=(y+end)/2,slope=Math.atan2(end-y,.5)
      B(i%2?0xe7e0d2:0xe1d9c9,m,h-.039,-46,.511/Math.cos(slope),.19,6,0,slope)
      const span=Math.min(1,Math.abs(m-13)/6.75)
      const base=1.76*Math.sqrt(1-span*span)-.37
      B(0x938f81,m,(base+h-.1)/2,-46,.51,h-.1-base,5.91)
      for(const s of [-1,1]){
        const z=-46+2.85*s
        B(0xbeb9a6,m,h-.14,z,.55,.27,.36,0,slope)
        B(0xe0dacc,m,base+.14,z,.5,.28,.36)
        for(const rise of [.29,.82])B(stone,m,h+rise,z,.53/Math.cos(slope),.115,.17,0,slope)
        if(i%3===0){
          B(0xc4bfae,x,y+.52,z,.22,1.12,.22)
          B(rice,x,y+1.07,z,.28,.085,.28)
          E(stone,x,y+1.2,z,.23,.23,.23)
        }
      }
    }
    // Keep the grass slightly below stone paving. Never tile across water.
    for(const [l,r,a,b] of terraces){
      const x=(l+r)/2,z=(a+b)/2,w=r-l,d=a-b
      B(0x858776,x,-.21,z,w,.45,d)
      B(l===88?0xe0dbcc:[0x99be74,0x8eb85d,0xbaac60,0xc9d6b3][game.season],x,.032,z,w,.046,d)
      if(l===88)continue
      for(let j=l+.5;j<r;j++)for(const s of [-1,1]){
        const v=s<0?b:a
        if(land(j,v+s*.1))continue
        B(stone,j,.072,v-s*.105,.987,.09,.22)
        if((j+.5)%3===0){
          E(0x919383,j,-.1,v+s*.18,1.65,.51,.77)
          E(0x527c4a,j,.16,v+s*.12,1.19,.58,.67)
          if(j%2<1)game.flower(j,.49,v,1,3)
        }
      }
    }
    function path(l,r,b,a,vertical=false){
      const n=Math.ceil(vertical?a-b:r-l),step=(vertical?a-b:r-l)/n
      for(let j=0;j<n;j++){
        const q=step*(j+.5),x=vertical?(l+r)/2:l+q,z=vertical?b+q:(a+b)/2
        B(j%2?0xe3d9c4:0xe8e0cd,x,.061,z,vertical?r-l:step-.015,.012,vertical?step-.015:a-b)
      }
    }
    path(21,82,-48.35,-43.65)
    path(77,81,-43.65,-16,true)
    path(73,114,-20.25,-16)
    path(104,108,-37,-20.25,true)
    path(104,108,-16,-3.5,true)
    path(77,81,-16,-3.5,true)
    path(5,129,-3.5,.5)
    path(28,34,-43.65,-39.5,true)
    path(63,67,-54.5,-48.35,true)
    path(114,128,-15,-11)
    path(128,144,-13.5,-10.5)
    path(124,128,-11,-3.5,true)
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
    for(const [x,z] of [[22,-40.5],[39,-41],[31,-52],[63.5,-40.5],[79.4,-53],[82.6,-25.8],[90,-23.5],[100.5,-23.5],[113,-12],[73,-9],[87,-7],[96,-9],[119,-8],[126,-17],[134,-9],[140,-12]])
      willow(x,z)
    for(let x=43;x<62;x+=4){
      if(x!==51)willow(x,-48.15)
      willow(x+1,-43.85)
    }
    for(let x=9;x<128;x+=7){
      if(Math.abs(x-79)<3||Math.abs(x-106)<3||x>122)continue
      willow(x,1.04)
      B(beam,x,-.02,-4.39,1.9,.27,.61)
      C(ink,x,.92,-4.39,.095,1.77)
      B(ink,x+.24,1.88,-4.39,.6,.082,.073)
      lantern(x+.45,1.37,-4.39)
      game.block(x,-4.39,.14,.14)
    }
    for(const [x,z] of [[25,-41],[36,-41],[71,-41],[90,-14],[99,-14],[115,-13],[79,-7.4],[119,-10.4]]){
      for(let i=-1;i<=1;i++)B(0x976444,x,.51,z+.18*i,2.23,.11,.154)
      for(const s of [-1,1])B(ink,x+s*.87,.26,z,.12,.5,.46)
      B(beam,x,.88,z-.26,2.2,.44,.097)
      game.block(x,z,2.23,.62)
    }
    // Local +Z points toward the customer. Only the artwork turns, so the
    // historical street, collision rectangles and existing tour remain fixed.
    const shops=[
      ['桂香茶楼',0,0x335e51,1.61],
      ['绣坊',0,0x963f5d,0],
      ['船点铺',0,0xc26433,0],
      ['花窗书屋',0,0x456575,.33],
      ['评弹馆',0,0x9d3029,1.43],
      ['湖光照相馆',0,0x2d5965,.13]
    ]
    function hall(id,x,z,width,depth,height){
      game.block(x,z,width+.25,depth+.72)
      const [name,turn,color,upper]=shops[id],w=turn?depth:width,d=turn?width:depth
      const f=d/2,h=height+upper,wood=id===5?0x493e3a:0x60392e,plaster=id%2?0xf6f1e3:0xfff9e9
      const glass=game.night?0xffc66e:[0x548781,0xbf8a7a,0xb0865e,0x769393,0xa7735a,0x446675][id]
      const shop=game.makeObj13(g=>{
        B(plaster,0,h/2,0,w,h,d)
        B(ink,0,.22,0,w+.08,.37,d+.08)
        B(wood,0,1.32,f+.035,w-.1,2.41,.07)
        const door=Math.min(1.28,w*.39),bay=(w-door)*.5-.16,u=(door+bay)*.5
        // A recessed pair of folding doors, brass bosses and two lit display bays.
        B(0x382523,0,1.19,f+.075,door,2.28,.05)
        B(stone,0,.115,f+.132,door+.12,.12,.24)
        for(const s of [-1,1]){
          const a=s*door*.25
          B(0x845337,a,1.17,f+.109,door*.46,2.03,.04)
          B(glass,a,1.51,f+.136,door*.37,1.19,.028)
          for(let i=-1;i<2;i++)B(wood,a,1.55+i*.32,f+.16,door*.39,.033,.025)
          E(gold,s*.081,.99,f+.18,.068,.068,.055)
          B(glass,s*u,1.42,f+.077,bay*.91,1.53,.07)
          for(let j=-1;j<2;j++)B(wood,s*u+bay*j*.28,1.89,f+.129,.032,.56,.04)
          for(const y of [.64,1.63,2.16])B(wood,s*u,y,f+.138,bay,.056,.048)
          B(0xa37350,s*u,.66,f+.14,bay,.09,.21)
          B(wood,s*(w*.5-.09),height/2,f+.12,.13,height,.16)
          // Side windows and cut stone plinths are visible from both bridges.
          const edge=s*(w*.5+.035)
          B(wood,edge,1.55,0,.076,1.69,d*.7)
          B(glass,edge+s*.054,1.55,0,.04,1.49,d*.64)
          for(let i=-3;i<=3;i++)B(wood,edge+s*.09,1.55,i*d*.094,.04,1.54,.045)
          for(const y of [1.05,2.04])B(wood,edge+s*.09,y,0,.05,.043,d*.67)
          // Merchandise sits inside the original collision envelope.
          if(id===0){
            E(0xb96938,s*u,.96,f+.18,.65,.41,.26)
            C(wood,s*u,1.18,f+.18,.25,.074)
            B(0xba6331,s*u+.33,1.05,f+.19,.28,.087,.074,0,.62)
            for(let i=-1;i<2;i++)E(0x3d826b,s*u+i*.23,.76,f+.211,.18,.13,.13)
          }else if(id===1){
            for(let i=-1;i<2;i++)B([0xebb957,0xd78493,0x659e99][i+1],s*u+i*bay*.24,1.27,f+.19,bay*.21,.72-i*.13,.06)
          }else if(id===2){
            for(let j=0;j<3;j++){
              C(0xdd9b53,s*u,.79+.16*j,f+.117,.43,.13)
              C(0x926240,s*u,.86+.16*j,f+.117,.44,.028)
            }
            for(let i=-1;i<=1;i++)E(rice,s*u+i*.135,1.25,f+.13,.15,.16,.14)
          }else if(id===3){
            for(let j=0;j<2;j++){
              B(wood,s*u,1.1+j*.43,f+.147,bay,.069,.13)
              for(let i=-2;i<=2;i++)B([0xe4bb71,0x965643,0x5b7965,0x94a2aa,0xf2dec9][i+2],s*u+i*bay*.16,.89+.43*j,f+.16,bay*.136,.29+.04*Math.cos(i*7),.098)
            }
          }else if(id===4){
            E(gold,s*u,.92,f+.166,.3,.39,.089)
            B(0xe3a252,s*u,1.26,f+.17,.055,.54,.07)
            for(let i=-1;i<=1;i++)B(wood,s*u+.031*i,1.09,f+.218,.013,.54,.02)
          }else{
            B(0x302e33,s*u,1,f+.154,.69,.42,.105)
            B(0xaca789,s*u,1.21,f+.153,.58,.088,.102)
            E(0xcab49a,s*u,1,f+.205,.35,.35,.06)
            E(ink,s*u,1,f+.232,.26,.26,.062)
            E(rice,s*u-.046,1.06,f+.259,.051,.051,.028)
          }
          // Shutters and a continuous balustrade on the taller halls.
          if(upper>1){
            const y=h-.9
            if(s<0)B(wood,0,y,f+.04,w-.1,1.48,.1)
            B(game.night?gold:glass,s*w*.238,y,f+.109,w*.438,1.23,.065)
            for(let j=0;j<6;j++)B(wood,s*w*(.049+.077*j),y,f+.162,.041,1.26,.047)
            B(wood,s*(w*.5-.1),y,f+.24,.14,1.96,.135)
          }
          const r=f+.41,rise=id===4?1.43:id===2?.75:1.09,pitch=Math.atan2(rise,r)
          B(tile,0,h+rise/2,s*r/2,w+.33,.19,Math.hypot(r,rise)).rotation.x=s*pitch
          const n=Math.ceil(w/.225)
          for(let i=0;i<=n;i++)
            B(ink,(i/n-.5)*w,h+rise/2+.12,s*r/2,.067,.073,Math.hypot(r,rise)).rotation.x=s*pitch
          // Limewashed fire walls step back toward the black-tiled ridge.
          for(let j=0;j<3;j++){
            const y=h+.12+j*rise*.35,len=d*(1-j*.32)
            B(plaster,s*w/2,y,0,.16,.61,len+.25)
            B(ink,s*w/2,y+.33,0,.26,.113,len+.36)
          }
          B(ink,s*(w/2+.13),h+rise+.23,0,.78,.14,.19,0,s*.49)
          if(s<0||w>3)lantern(s*(w*.5-.29),2.11,f+.373)
        }
        B(ink,0,h+(id===4?1.56:id===2?.88:1.22),0,w+.43,.23,.26)
        if(upper>1){
          B(wood,0,h-1.66,f+.21,w+.23,.13,.49)
          B(wood,0,h-1.16,f+.43,w+.18,.08,.088)
          for(let j=-8;j<=8;j++)B(wood,j*w/16,h-1.41,f+.43,.05,.54,.05)
        }
        B(ink,0,2.85,f+.25,w+.21,.114,.71).rotation.x=.25
        for(let j=-4;j<=4;j++)B(color,j*w/9,2.60,f+.34,w/9-.009,.235,.04)
        const length=Math.min(w*.71,name.length*.406+.19)
        B(wood,0,2.465,f+.39,length+.076,.497,.11)
        B(color,0,2.465,f+.453,length,.439,.03)
        if(game.r.isWebGLRenderer){
          if(!plaques.has(name)){
            const sheet=document.createElement('canvas')
            sheet.width=512;sheet.height=128
            const ctx=sheet.getContext('2d')
            if(ctx?.fillText){
              ctx.strokeStyle=ctx.fillStyle='#ffdf98';ctx.lineWidth=4
              ctx.strokeRect(6,6,500,116)
              ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 90px "STKaiti","KaiTi",serif'
              ctx.fillText(name,256,68,481)
              const t=new game.T.Texture(sheet);t.colorSpace='srgb';t.needsUpdate=true
              plaques.set(name,new game.T.MeshBasicMaterial({map:t,alphaTest:.34}))
            }
          }
          if(plaques.has(name)){
            plaquePlane??=new game.T.PlaneGeometry()
            const text=new game.T.Mesh(plaquePlane,plaques.get(name))
            text.scale.set(length,.431,1);text.position.set(0,2.465,f+.471)
            text.userData.dynamic=true;g.add(text)
          }
        }
      })
      shop.position.set(x,0,z);shop.rotation.y=turn*Math.PI/2
      game.batch(shop)
      game.towers16.push({g:shop,x,z,h:h+1.8})
    }
    hall(0,71,-51,7.9,4.3,3.82)
    hall(1,36,-50.5,5.6,4,3.12)
    hall(2,26,-50.5,5.9,4,3.23)
    hall(3,83,-23,6.1,5,2.96)
    hall(4,96,-23,7.2,5,3.05)
    hall(5,111,-23,6.2,5,3.17)
    game.buildJinji13()
    // Circular passage opens onto the north teahouse.
    for(const s of [-1,1]){
      const x=31+s*2.17
      B(rice,x,1.43,-41.5,1.36,2.86,.31)
      B(tile,x,2.91,-41.5,1.5,.16,.53)
      game.block(x,-41.5,1.55,.4)
    }
    game.hoop(ink,31,1.37,-41.5,1.52,.16).rotation.x=0
    for(let i=0;i<78;i++){
      const x=5.6+(i*7.37)%24,z=-40-(i*5.29)%45
      if(land(x,z))continue
      B(game.night?0x64909e:0xbce2da,x,-.249,z,.47+i%6*.24,.014,.045).castShadow=false
    }
    for(let i=0;i<19;i++){
      const x=82.51+(i%3)*.55,z=-39-i*.44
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
      carp.position.set(82.48+.4*Math.cos(t),-.22,-42+1.1*Math.sin(t))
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
    sign(78,-29,'听潮埠',mooring)
    sign(65,-53,'望湖台',lookout)
    game.item('北岸漫游',14,2.1,-46,()=>game.causeway11(),()=>{},23,-46,5)
    tour.forEach(([name,x,z],i)=>sign(x,z,name,()=>visit(i)))
  }
}
