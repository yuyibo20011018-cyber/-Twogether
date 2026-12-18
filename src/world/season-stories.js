export function registerStories(game){
  const stories={
    rain:['纸袋里的雨声','小波','花径','小波把球塞进外套。“今天不打球了。去买姐姐最喜欢的面包吧，她还在等公交。”',6,'麦叔把纸袋套了两层。“外面雨大，把热面包藏在伞下面。”','姐姐抖掉伞上的雨水。她掰开面包，里面还冒着热气。“一路上，是谁替我捂着的呀？”'],
    snow:['梅树下的脚印','妈妈','庭院','妈妈在梅树下蹲了下来。“一串小脚印，走了两步又折回来。Lion，你在等我呀？”',0,'阿禾递来一张蓝纸，在上面印了四朵白梅。“这张书签，给妈妈夹在相册里。”','妈妈把书签放进相册。白梅旁边，她添了一行小字，“今年第一场雪，我们走得很慢。”'],
    mist:['雾里的铃铛','爸爸','湖畔','爸爸收起鱼竿。“今天看不清浮漂，咱们去给霖霖找个会响的小玩具。”',2,'星星摇了摇布球。“听，隔着雾也能找到同伴的声音。”','爸爸把小铃铛缝进布球。门外响起两声汪汪，霖霖已经认出了它。'],
    sun:['把午后装进口袋','姐姐','湖畔','姐姐指着湖面。“看那片亮晶晶的水，像不像爸爸茶杯里浮着的花？”',7,'阿澄包好两朵茉莉。“带回去用玻璃杯泡，花瓣会慢慢打开。”','爸爸把杯子放到窗边。姐姐笑了，“原来湖面也能跟我们一起回家。”'],
    cloud:['风把丝带吹走了','小波','花径','小波望着树梢。“给妈妈包礼物的丝带飞走了。Lion，陪我再选一条吧。”',3,'佳佳找出一段草绿色的缎带。“把尾巴留长一点，打个蝴蝶结。”','妈妈打开纸盒，里面是一张全家福。Lion 扑向那条摇摇晃晃的绿尾巴。']
  }
  const key=()=>({'雪':'snow','雨':'rain','雷雨':'rain','雾':'mist','多云':'cloud'}[game.weatherKind()]||'sun')
  const task=()=>game.data.skyTrip
  const entry=()=>stories[task()?.id]||stories[key()]
  const startZone=s=>s[2]==='庭院'?[0,9.9,-6.6]:s[2]==='花径'?[4,-62,-8.9]:[4,2,-9]
  function target(){
    const s=entry(),stage=task()?.stage||0
    if(!stage)return startZone(s)
    const [,x,z]=game.mallStops[s[4]]
    return stage===1?[7,x,z+2]:[1,-5.34,-2.43]
  }
  function moveTo(){
    if(game.auto10)game.halt11()
    const [level,x,z]=target()
    game.resetKeys();game.wake()
    if(level===7){
      if(game.level!==7||game.shop7!=='mall')game.jumpTo('mall')
      game.move(x,z,()=>{if(game.level===7&&Math.hypot(game.cat.position.x-x,game.cat.position.z-z)<.65)open()})
    }else{
      game.shop7=game.keeper7=null
      game.go(level,x,z)
      if(level===4){game.rot=.08;game.tilt=.6}
      game.speak('到了，点右侧「故事」继续',2.5)
    }
  }
  function open(){
    if(game.E13.running||game.playing9||game.dialog.open)return
    const s=entry(),stage=task()?.stage||0,[l,x,z]=target(),id=task()?.id||key()
    const place=[s[2],game.mallStops[s[4]][0],'客厅'][stage]
    const reached=l===game.level&&(l!==7||game.shop7==='mall')&&Math.hypot(game.cat.position.x-x,game.cat.position.z-z)<2.3
    const done=game.data.skyPages?.[id]===game.day()
    const rows=[]
    if(!reached)rows.push(['去'+place,moveTo])
    else if(stage<2)rows.push([stage?'带回家':'陪'+s[1]+'去'+game.mallStops[s[4]][0],()=>{
      game.data.skyTrip={id,stage:stage+1}
      game.save();moveTo()
    }])
    else rows.push([done?'合上手记':'写入手记',()=>{
      game.data.skyPages??={}
      if(!done){game.data.skyPages[id]=game.day();game.memory12(s[1],s[0]+' · '+s[6]);game.effect('收好今天的回忆','mood',6)}
      delete game.data.skyTrip;game.save()
    }])
    if(stage)rows.push(['稍后继续',()=>{}])
    else rows.push(['再逛一会儿',()=>{}])
    game.show(s[0]+' · '+(stage+1)+'/3',reached?s[[3,5,6][stage]]:s[1]+'的故事，下一站是'+place+'。',rows)
  }
  game.storyOpen=open
  game.storyStore=i=>task()?.stage===1&&entry()[4]===i
  game.storyButton=()=>{
    const b=game.$('#story5'),out=game.level===4||game.level===0
    b.hidden=!!(!game.opts.story||game.mini10||game.E13.running||game.playing9||game.wide11||(!out&&!task()))
    if(b.hidden)return
    b.onclick=open
    const s=entry(),title='故事 · '+([s[2],game.mallStops[s[4]][0],'回家'][task()?.stage||0])
    if(b.textContent!==title)b.textContent=title
  }
  let world,mode,patches=[],tracks=[],lastStep,step=0,began=0
  const originals=new WeakMap()
  function tint(o,m){
    if(!o.isInstancedMesh||!o.instanceColor||o.parent!==game.world)return
    let base=originals.get(o)
    if(!base&&m==='dry')return
    if(!base){base=o.instanceColor.array.slice();originals.set(o,base)}
    const color=o.instanceColor.array,mat=o.instanceMatrix.array
    for(let i=0;i<o.count;i++){
      const j=i*16
      if(mat[j+13]>.081||mat[j+13]<-.31||mat[j+5]>.58||mat[j+12]>22)continue
      for(let k=0;k<3;k++){
        const v=base[i*3+k]
        color[i*3+k]=m==='snow'?v*.17+[.62,.74,.83][k]:m==='rain'?v*.48+[.025,.055,.078][k]:v
      }
    }
    o.instanceColor.needsUpdate=true
  }
  let guest,guestKey
  function showGuest(){
    const id=key(),[l,x,z]=startZone(stories[id]),p=game.cat.position
    if(guest&&(guest.parent!==game.world||guestKey!==id)){
      guest.removeFromParent();guest=null
    }
    const near=l===game.level&&!task()&&!game.wide11&&!game.E13.running&&Math.hypot(p.x-x,p.z-z)<8
    if(near&&!guest){
      const spot=[[1.5,-.45],[-1.6,-.36],[0,-1.7],[1.55,.4],[-1.55,.4]].find(([a,b])=>game.free(x+a,z+b))
      if(!spot)return
      guestKey=id
      guest=game.inkPerson(({sun:3,rain:1,snow:4,mist:7,cloud:1})[id],true)
      guest.position.set(x+spot[0],.09,z+spot[1])
      if(id==='rain'){
        game.makeObj13(()=>{
          game.cyl(0x523b37,.44,1.78,.41,.042,1.91)
          game.egg(0xf29a22,.44,2.58,.41,2.14,.54,2.14)
          game.egg(0xffdc70,.44,2.84,.41,.14,.16,.14)
        },guest)
        guest.getObjectByName('Wave').rotation.x=-1.54
      }
    }
    if(guest){
      const q=guest.position
      guest.visible=near&&Math.hypot(p.x-q.x,p.z-q.z)>.78
      guest.rotation.y=Math.atan2(p.x-q.x,p.z-q.z)*.72
      guest.getObjectByName('Rest').rotation.z=-.33-.17*Math.sin(game.clock*3)
    }
  }
  let revision=-1
  game.groundWeather=()=>{
    if(game.level!==4&&game.level!==0){guest=null;world=null;tracks=[];patches=[];return}
    showGuest()
    const m=['snow','rain'].includes(key())?key():'dry'
    if(world!==game.world||mode!==m){
      if(world===game.world)for(const o of [...tracks,...patches.map(p=>p.root)])o.removeFromParent()
      world=game.world;mode=m;began=game.clock;lastStep=null;step=0;patches=[];tracks=[];revision=-1
      game.regionRevision=(game.regionRevision||0)+1
      if(m!=='dry'){
        const spots=game.level===0?[[9.9,-6.6],[8,-6.65],[5,-6.54],[1,-6.7],[-3.9,-6.6],[9.8,-3],[9.75,.6],[10.06,4.3],[9.73,8],[9.6,12.7],[10.2,14.4]]:[[-60,-9.82],[-63.7,-7.42],[-66,-6.32],[-69.1,-6.15],[-55,-10.3],[-62,-8.83],[-22,16],[-18.8,16],[-13,15],[-13,1],[-13,-12],[1.5,-9.5],[3.24,-7.7],[-76,28.4],[-79,28.4],[-35,28.5]]
        if(game.level===4)for(const [x,z,X,Z] of game.streets16){
          const d=Math.hypot(X-x,Z-z)
          for(let i=4;i<d;i+=8)spots.push([x+(X-x)*i/d,z+(Z-z)*i/d])
        }
        for(const [x,z] of spots){
          if(!game.free(x,z))continue
          const root=game.group(game.world),y=game.level===0?.057:z>26?.092:.082
          root.position.set(x,y,z)
          patches.push({root,x,z,rain:m==='rain'})
        }
        for(let j=0;j<16;j++){
          const paw=game.makeObj13(()=>{
            const color=m==='snow'?0x839fb8:0x40596a
            game.egg(color,0,0,0,.125,.008,.1)
            for(const k of [-1,0,1])game.egg(color,k*.052,.002,.073,.039,.008,.044)
          })
          paw.visible=false;tracks.push(paw)
        }
      }
    }
    if(revision!==game.regionRevision){
      for(const o of world.children)tint(o,m)
      revision=game.regionRevision
    }
    if(m==='dry')return
    const p=game.cat.position,age=game.clock-began
    for(const patch of patches){
      const {x,z,root,rain}=patch
      root.visible=!game.atLin()&&!game.wide11&&Math.hypot(p.x-x,p.z-z)<15
      if(!root.visible)continue
      if(!root.children.length)game.makeObj13(()=>{
        if(rain){
          game.egg(0x537688,0,0,0,1.65,.014,.81)
          game.egg(0x779cac,.09,.005,.02,1.43,.013,.69)
          game.egg(0x779cac,-.51,.006,.18,.64,.013,.52)
          for(let j=0;j<3;j++)game.egg(0xc6e0e3,-.44+j*.31,.014,j*.13-.16,.33,.005,.036)
          patch.wave=game.hoop(0xe6faff,.17,.021,.04,.21,.012)
        }else for(let j=-1;j<=1;j++)game.egg(j?0xe6f2ff:0xffffff,j*.48,.01,Math.sin(j+x)*.18,1.09,.139,.84)
      },root)
      const growth=Math.min(1,.48+age*.036)
      root.scale.set(growth,rain?1:growth,growth)
      if(patch.wave)patch.wave.scale.setScalar(.07+((game.clock*1.2+Math.abs(x))%1))
    }
    if(game.walk&&(!lastStep||p.distanceTo(lastStep)>.47)){
      const foot=tracks[step++%tracks.length],r=game.cat.rotation.y
      foot.position.set(p.x+Math.cos(r)*(step%2?.107:-.107),game.level===0?.078:.108,p.z)
      foot.rotation.y=r;foot.visible=true;foot.userData.at=game.clock;lastStep=p.clone()
    }
    for(const foot of tracks)if(game.clock-foot.userData.at>7)foot.visible=false
  }
}
