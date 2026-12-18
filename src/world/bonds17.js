export function registerBonds17(game){
  // The first and last pages belong to a resident. The middle page is an object in the world.
  const stories=[
    {
      who:'阿桥伯和阿年',title:'绕远的那条路',place:'西岸',start:[2.68,-56],spot:[2.68,-50],item:'红布条',
      hints:['问问阿桥伯，近在眼前的石阶怎么不走。','沿西岸往南，找低处的红布条。','回去告诉阿桥伯，路标还在。'],
      first:'阿桥伯把钓箱往旁边挪了挪。“这儿留个车位。”石阶到水边才七步，他却在地图上画了好大一个弯。',
      actions:['沿着弯线划一圈','踩踩空位'],
      reply:['“对，顺着红布条走。连一道坎都没有。”','“小了点儿。得放下四个轮子呢。你看南边那截红布。”'],
      clue:'红布系得很低，下面是两道细细的车辙。布角绣着一只歪歪扭扭的狗爪。翻过来，写着“阿年，最后一个弯”。',
      bring:'记住车辙的方向',
      return:['“我头一回画的路，还少算了一处台阶。”','“车位给阿年留的。它有点胖，车得横着停。”'],
      last:'“它病过一场，后腿没什么力气了。早上我先空推一趟，哪儿修路我就换个走法。它可不管这些，到了水边才肯下车。”',
      finish:['守着车位','用爪子在地图上盖章'],
      after:['钓箱旁边多出一小块阴凉。“今天你看车，我看漂。”','阿桥伯把地图折进衬衣口袋。“这条线，有猫验过了。”'],
      later:['“今天阿年坐了你的位子。来，咱们往旁边挪挪。”','“桥头修路。小领队，明早再来盖个章？”']
    },{
      who:'阿绫和小满',title:'没擦干净的蓝',place:'月门',start:[36.34,-43.24],spot:[31.34,-44.24],item:'蓝脚印画页',
      hints:['看看阿绫为什么总把画纸的一角空着。','往月门西边找一张印着蓝点的画纸。','把风吹走的画页带回画架边。'],
      first:'画摊前挂着一排画，右下角都有四粒小蓝点。阿绫蘸了笔，又放下。“怎么画都太圆了。”风掀开画夹，一张旧画飘走了。',
      actions:['把爪垫给她看','替她按住画夹'],
      reply:['“你这双也是梅花脚。”她用笔杆轻轻比了比。','“谢谢你呀。最旧那张飘到西边去了。”'],
      clue:'蓝点底下还有一小块肉垫印，背面密密写了十几行日期。每行都是同一句批语。“小满又踩了，重画。”',
      bring:'叼住没有颜料的纸角',
      return:['“你刚才伸爪子，我差点儿拿笔去挡。习惯了。”','“幸好有你。每张我说要重画的，后来都夹在这儿了。”'],
      last:'“小满走的那年，我把它踩过的画全拆出来，挨张裱了。装裱店老板问我，怎么每张都得把脏边留着。”阿绫笑了笑，“你说我该怎么跟他讲？”',
      finish:['摸摸小满的签名','把新纸推近一点'],
      after:['阿绫在右下角写上“小满，合画”。','她摊开一张新纸。“今天你坐好就行，颜料我来碰。”'],
      later:['画架边的价签换了。“两位画家合作，原稿留在家里。”','“今天还当模特吗？上回你睡着了，我倒画了个够。”']
    },{
      who:'晴子和麦芽',title:'球要滚两回',place:'南堤',start:[53,-1.63],spot:[47,-1.63],item:'带铃布球',
      hints:['找南堤的麦芽，它正等谁来接球？','往西找那颗带铃的布球。','带球回到麦芽身边，试试它的规矩。'],
      first:'麦芽把布球拱到你面前，刚一伸爪，它又把球推远了。晴子跑得上气不接下气。“别追！它还没发完球呢。”',
      actions:['坐下来等','小声叫一下'],
      reply:['麦芽也坐下了。两双眼睛盯着越滚越远的球。','麦芽偏头听了听，尾巴在地上扫了两下。'],
      clue:'铃声停了。布球一边全是浅浅的牙印，另一边缝着一圈毛线小环，刚好能勾住一只猫爪。',
      bring:'用爪子勾住毛线环',
      return:['“你和豆皮一个样，能坐着就不跑。”','“豆皮也这么叫。它一出声，麦芽就知道往哪儿推。”'],
      last:'“我家猫豆皮看不见，麦芽就把球往它爪边送两回。头一回给它听，第二回才是传球。这种布球我缝了六个。”晴子数了数，“还有五个在沙发底下。”',
      finish:['把球拨回去','勾住球不松爪'],
      after:['第一回，叮。第二回，球稳稳停在你面前。','麦芽低下头，和你一猫一狗，一起拖着球走。'],
      later:['麦芽已经把球推了第一回。晴子提醒你，“听，第二回来了。”','“今天豆皮也学会拔河了。你俩商量好的吧？”']
    }
  ]
  function read(i){
    const a=game.data.bonds17?.[i]??null
    if(!Array.isArray(a))return []
    const out=[]
    for(const n of a.slice(0,3)){
      if(n!==0&&n!==1)break
      out.push(n)
    }
    return out
  }
  const occupied=()=>game.E13.running||game.playing9||game.dining10||game.mini10
  function stage(i){
    const s=stories[i], a=read(i), n=a.length
    const actor=game.targets.find(t=>t.bondActor===i)
    const target=n===1?game.targets.find(t=>t.bondClue===i):actor
    if(game.level!==4||occupied()||!target||game.dialog.open)return
    const p=game.cat.position
    if(Math.hypot(p.x-target[1],p.z-target[2])>.85)return travel(i)
    const subject=target[0].position
    game.cat.rotation.y=Math.atan2(subject.x-p.x,subject.z-p.z)
    const leave=['待会儿再来',()=>{}]
    const answer=k=>()=>{
      if(read(i).length!==n||game.level!==4||!game.targets.includes(target))return
      if(!Array.isArray(game.data.bonds17))game.data.bonds17=[]
      game.data.bonds17[i]=[...a,k]
      game.save()
      game.find17?.('bond')
      const line=n===0?s.reply[k]:n===1?s.clue:s.after[k]
      const buttons=n===2?[['再待一会儿',()=>actor.bondReact(k)]]:[
        [n===0?'去找'+s.item:'回去找'+s.who.split('和')[0],()=>travel(i)],['先记在手账里',()=>{}]
      ]
      game.show(n===1?s.item:s.who,line,buttons)
    }
    if(n===3){
      game.show(s.who,s.later[a[2]],[['陪伴片刻',()=>actor.bondReact(a[2])],['下次见',()=>{}]])
    }else if(n===1){
      game.show(s.item,['坡边的布角被风吹得翻了个面。','有张纸贴着路面打转。','布球停在脚边，轻轻一碰就响。'][i],[[s.bring,answer(0)],leave])
    }else{
      const options=(n===0?s.actions:s.finish).map((label,k)=>[label,answer(k)])
      game.show(s.title+' · '+s.who,n===0?s.first:(s.return[a[0]]+s.last).replace("”“",""),[...options,leave])
    }
  }
  function travel(i){
    if(occupied())return game.speak('结束当前活动再去找朋友吧')
    if(game.dialog.open)game.dialog.close()
    if(game.auto10)game.halt11()
    game.resetKeys()
    const s=stories[i],clue=read(i).length===1
    const [x,z]=s.start
    if(game.level!==4||Math.hypot(game.cat.position.x-x,game.cat.position.z-z)>20)
      game.lakeLens15(x,z,i===0?-1.3:i===1?-.19:.12,.46,.79)
    const t=game.targets.find(t=>clue?t.bondClue===i:t.bondActor===i)
    if(!t)return
    const done=()=>{if(game.level===4&&game.targets.includes(t)){
      if(Math.hypot(game.cat.position.x-t[1],game.cat.position.z-t[2])>.85)return game.speak('路口有点挤，靠近些再试试')
      stage(i)
    }}
    done.follow17=t
    game.move(t[1],t[2],done)
  }
  game.bonds17=()=>stories.map((s,i)=>{
    const a=read(i),done=a.length===3
    return {title:s.title,who:s.who,hint:s.place+' · '+(done?s.later[a[2]]:s.hints[a.length]),done,go:()=>travel(i)}
  })
  game.bondOption17=i=>[stories[i].title+' · '+(['初遇','找线索','再见面','旧友'][read(i).length]),()=>travel(i)]
  game.bondProp17=(i,actor,react)=>{
    actor.bondActor=i
    actor.bondReact=react
    const {box:b,egg:e}=game
    const [x,z]=stories[i].spot
    const o=game.makeObj13(()=>{
      if(i===0){
        b(0x835135,0,.28,0,.065,.56,.065)
        b(0xe9563c,.15,.42,0,.4,.19,.054,.025)
        e(0xffe1b7,.18,.42,.034,.08,.08,.02)
      }else if(i===1){
        b(0xfff3c8,0,.04,0,.68,.035,.48,.012)
        e(0x3077b8,0,.064,.045,.18,.017,.13)
        for(let j=0;j<4;j++)e(0x3077b8,(j-1.5)*.073,.064,-.097+j*(j-3)*.013,.06,.017,.07)
      }else{
        e(0xf18b45,0,.19,0,.38,.38,.38)
        e(0xffdf79,0,.19,0,.393,.139,.393)
        e(0x417f8c,0,.39,0,.11,.11,.11)
      }
    })
    game.batch(o)
    o.position.set(x+.42,.09,z)
    const target=[o,x,z,()=>{if(read(i).length===1)stage(i)}]
    target.bondClue=i
    game.targets.push(target)
    let last
    const refresh=()=>{
      const a=game.data.bonds17?.[i]??null
      if(last!==a){o.visible=read(i).length===1;last=a??null}
      if(o.visible)o.position.y=.12+.03*Math.sin(game.clock*3)
    }
    refresh()
    game.motions.push(refresh)
  }
}
