export function registerLakeStory(game) {
  // Each stamp is an actual world event. Reading a page never creates a stamp.
  const stops = [
    ['桂香茶楼','冲好三盏茶'],
    ['绣坊','穿好三根针'],
    ['船点铺','做一份船点'],
    ['花窗书屋','补齐湖边小诗'],
    ['评弹馆','弹完《小桥流水》'],
    ['湖光照相馆','完成三分构图拍摄'],
    ['回家','陪家人吃完晚餐']
  ]
  const opening = [3,'书页里掉出的夏天',3,
    '姐姐在旧相册的封底摸到一张照片。爸爸、小波、姐姐，还有一团刚学会洗脸的 Lion。背面写着「全家都在」。小波数了三遍。“那妈妈在哪儿？”',
    '姐姐把照片夹回那本书。窗边的光照透相纸，桌上有一只亮亮的茶杯，桌下露出半朵蓝花。霖霖说：“放大看看？来喜，别舔，照片上那块糕吃不到！”']
  const paths = [
    {
      name:'听听茶杯', title:'三下半',
      scenes:[
        [0,'茶盖敲了几下',2,
          '小波翻出同一天的旧录像。镜头对着屋顶，只有声音。叮、叮、叮，最后半声像有人打了个嗝。“茶楼还用这种杯子吗？”',
          '茶盖碰了三下，来喜立刻坐好。霖霖笑得茶都洒了。“它以为开饭了。”小波摇摇头，把最后那半声又放了一遍。Lion 的耳朵竖了起来。'],
        [4,'漏了半拍',0,
          '爸爸说：“妈妈从前听评弹，总在同一个地方敲茶杯。你去跟一段，听听是哪一句。”',
          '弦一停，小波学着叩了三下。Lion 刚好叫了半声。爸爸发来语音：“对啦！小时候给你拍照，妈妈得这样喊你回头。”']
      ],
      reveal:'放大茶杯，杯肚里弯着一个举相机的人。妈妈正拿小指头敲杯盖。小波把耳朵贴到相纸上，像是还想再听一遍。',
      ending:'饭后，妈妈举起茶杯。叮、叮、叮。小波抢在 Lion 前面喵了一声。妈妈笑得趴在桌上，姐姐正好按下快门。后来，每次翻到这一页，Lion 都要等那半声。'
    },
    {
      name:'追那朵蓝花', title:'一块会跑的桌布',
      scenes:[
        [1,'一针歪出去',3,
          '姐姐说家里从没用过绣花桌布。霖霖从口袋里摸出一小截线，比了比照片。“这花绣反了，叶尖朝着根呢。咱们也试试？”',
          '针脚一收，霖霖把绣片搭在膝盖上。来喜一下钻到底下，只露出个摇得飞快的尾巴。小波忽然想起来：“那天也是这样，桌布跑了！”'],
        [2,'有尾巴的小船',2,
          '小波记得照片里有一盘船点，一只小船的尾巴特别长。“我小时候非要师傅捏成猫，不然不肯回家。”',
          '师傅捏起一条翘尾巴。“还记得呀？那天你妈来学，围裙上绣着朵蓝花。你们拍照，她刚蹲下来，那只小白猫就扑到她脚上了。”']
      ],
      reveal:'照片的下沿多洗出一小截。蓝花旁边，两只白爪紧紧抱住围裙。姐姐把照片转了半圈。“原来妈妈一直都在 Lion 这边。”',
      ending:'饭后，妈妈正解围裙，Lion 又抱住了那朵蓝花。这回小波趴在地板上，从下往上拍。相册里终于多了一张妈妈的正脸，旁边还有两只好大的猫鼻孔。'
    }
  ]
  const book = () => game.data.lakeStory13 ??= {stamps:{}, route:null, page:0, ends:[]}
  game.lakeEvent13 = id => {
    if (!Number.isInteger(id) || !stops[id]) return false
    const b=book()
    if (b.stamps[id]) return false
    b.stamps[id]=game.day()
    game.save()
    return true
  }

  function show(title, words, actions, who) {
    if (game.dialog.open) game.dialog.close()
    game.show(title, words, actions, who)
  }
  function journal(b) {
    const options=[]
    if (b.ends.length<2) options.push(['继续读',game.lakeStory13])
    for (const i of b.ends) {
      const path=paths[i]
      options.push(['重读《'+path.title+'》',()=>show(path.title,path.ending,[['回到相册',()=>journal(b)]],1)])
    }
    const list=stops.map(([name],id)=> (b.stamps[id]?'✓ ':'○ ')+name).join('　')
    show('湖畔相册 · '+b.ends.length+' / 2',list+'。已完成的活动会一直保留，可以分几天慢慢玩。',options)
  }
  function choose(b) {
    const options=[]
    paths.forEach((path,i)=>{
      if(b.ends.includes(i)) return
      options.push([path.name,()=>{
        if(b.route!==null || b.ends.includes(i))return
        b.route=i
        b.page=1
        game.save()
        game.lakeStory13()
      }])
    })
    options.push(['查看相册',()=>journal(b)])
    show('相册里少了谁 · 选线索',opening[4],options,3)
  }
  function collect(b,i) {
    if(!paths[i] || b.ends.includes(i) || b.route!==i || b.page!==4 || !b.stamps[6])return
    b.ends.push(i)
    b.route=null
    b.page=0
    // cash19 persists the wallet and the collection marker in one save.
    game.cash19(12,'湖畔相册 · '+paths[i].title)
    const options=b.ends.length===1?[['再找另一条线索',()=>choose(b)]]:[]
    options.push(['翻开相册',()=>journal(b)])
    show('终章 · '+paths[i].title,paths[i].ending+'　照片已收好，获得 12 金币。',options,1)
  }
  game.lakeStory13 = () => {
    const b=book()
    if (b.ends.length===2) return journal(b)
    if (b.ends.length===1 && b.route===null) return choose(b)
    const path=paths[b.route], page=b.page
    const scene = page===0 ? opening : page<3 ? path.scenes[page-1] : page===3 ?
      [5,'再洗一张',3,'姐姐把底片交给照相馆。“这回别裁边。小波，站到我旁边来，我们也留一张。”',path.reveal] :
      [6,'给妈妈留个位子',2,'小波给家里发消息：“晚上谁也不许站在相机后面。爸爸，你那个定时拍照的按钮还好使吗？”','饭桌边，小波把旧照片翻到背面，在「全家都在」下面补了一行小字。妈妈凑近一看，上面写着「这次不用找」。']
    const [id,title,who,before,after]=scene
    const [place,action]=stops[id]
    const done=!!b.stamps[id]
    const options=[]
    if (!done) {
      options.push([id===6?'一起吃晚餐':'去'+place,()=>id===6?game.dinner10():game.visitQuay13(id)])
    } else if (page===0) {
      options.push(['把照片迎着光举起',()=>choose(b)])
    } else if (page===4) {
      options.push(['收好照片 · 12 金币',()=>collect(b,b.route)])
    } else {
      options.push([page===3?'翻到晚餐那一页':'翻到下一页',()=>{
        if (b.page!==page) return
        b.page++
        game.save()
        game.lakeStory13()
      }])
    }
    options.push(['查看相册',()=>journal(b)])
    const words=done ? (page===0?before:after) : before+'　下一步，到'+(id===6?'家里':place)+action+'，再点「翻开故事」续读。'
    show((page+1)+' / 5 · '+title,words,options,who)
  }
}
