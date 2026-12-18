export function registerSupper(game){
  // Stable order matches the four family portraits. Only dish and ending IDs go into the save.
  const dishes=[
    {
      who:'爸爸',name:'虾仁两面黄',
      prompt:'爸爸掰下一小角脆面，指指湖上那条亮线。“我小时候坐末班船，听到这个咔嚓声，就知道你奶奶来接我了。猜猜她带了什么？”',
      endings:[
        ['碰碰纸包','一张油纸','Lion 把爪子搭到纸包上。“对喽！她怕我饿，拿油纸裹了半张葱油饼。”爸爸把菜单折成一只小船，船舱里也藏了半个纸饼。','爸爸带来第二只纸船。这只更宽，船头歪歪扭扭写着“接奶奶”。'],
        ['听听杯子里的声响','兜里的船票','杯子一碰，爸爸笑了。“也算你猜中一半。”他掏出钱包，里面夹着两张打了孔的船票。“这一张是她来接我的。”','爸爸把老船票放进透明卡套，还给 Lion 留了个小口袋，装今天的餐笺。']
      ]
    },
    {
      who:'妈妈',name:'桂花糖藕',
      prompt:'妈妈翻开随身的小本子。那页只写着“糖藕，糯米适量，等一首歌”。她拿筷子轻轻敲了两下碗沿。“糟了，我忘了是哪首歌。”',
      endings:[
        ['跟着敲两拍','少一拍的歌','Lion 敲了两下，第三下缩回了爪子。妈妈接着哼下去，唱到最后果真空了一拍。“这里原来要等外婆喊，开饭！”','这次唱到空出来的那一拍，全桌都抢着喊“开饭”。隔壁桌也跟着喊了一声。'],
        ['把本子翻一页','藕孔里的谱','纸背上有一排圆圈，七个一组。妈妈拿藕片一比，刚好重合。她照着深浅哼了一段，Lion 从头到尾都在打呼噜。','妈妈用描图纸誊好了曲子。末尾画着小小的波浪线，旁边写着“猫声伴奏”。']
      ]
    },
    {
      who:'小波',name:'鸡头米甜汤',
      prompt:'小波把勺子当成话筒。“欢迎收听湖面电台！今天请到一位从没说过话的嘉宾。”他把勺子伸到 Lion 面前，自己先笑出了声。',
      endings:[
        ['对着勺子喵一声','晚风点歌台','“听众朋友，这首歌只有一个字。”小波郑重地报了三遍幕。第三遍，岸边一只花猫隔着栏杆接了下半句。','小波把第二把勺子摆在栏杆边。“留给上次那位和声老师的。”'],
        ['用尾巴扫过话筒','今晚有风','录音里全是沙沙声。小波听了好几遍，给它取名《今晚有风》。回去的路上，他偷偷把这段设成了起床铃。','小波打了个哈欠。“你的起床铃太管用啦。一响，我就梦见自己又来湖边睡午觉了。”']
      ]
    },
    {
      who:'姐姐',name:'枇杷冰酪',
      prompt:'冰酪上有两瓣金黄的枇杷。姐姐举起相机，又放下。“每次合影我都在镜头后面。今天，谁来替我按快门？”',
      endings:[
        ['拍下定时键','第五张脸','倒数到一，Lion 凑去闻镜头。相片里四个人挤在一角，正中间是一枚粉鼻头。姐姐把它洗了五张，给猫窝也夹了一张。','姐姐递来一张小小的证件照。是从合影里裁出的粉鼻头，背面写着“摄影师本人”。'],
        ['指指玻璃窗','两桌人家','姐姐转向玻璃。窗里映出一家人，窗外一条小船刚好漂到桌边。船夫看见镜头，笑着朝你们比了个耶。','玻璃窗上多了一张小照片。船夫托店里捎来的，拍的是岸上举着相机的姐姐。']
      ]
    }
  ]
  function page(title,body,options,face){
    game.show(title,body,options,face)
    game.$('section').classList.add('dialogue7')
  }
  game.supper15=()=>{
    const book=game.data.supper15??={keepsakes:{},pending:null,last:null,paid:''}
    const cards=book.keepsakes
    const detail=key=>dishes[key>>1].endings[key%2]
    const hasReward=()=>game.day()>book.paid
    const reward='今日首席赠 8 金币，与同桌家人好感 +2。'
    const leave=['离席走走',()=>{}]
    function menu(){
      const weather=game.raining()?'雨滴沿着棚檐落成一道帘子。':game.night?'摩天轮的灯映在玻璃杯里。':'湖风翻动了桌上的点菜单。'
      const greeting=book.last==null?'店主给 Lion 添了一碟清水。“今天谁来点第一道？”':detail(book.last)[3]
      page('枇杷小馆 · 湖畔露台',weather+'\n'+greeting+'\n\n'+(hasReward()?reward:'今天的赠礼已领，可以继续收集餐笺。'),[
        ...dishes.map(({name,who},i)=>[who+' · '+name,()=>order(i)]),
        ['翻餐笺 · '+Object.keys(cards).length+' / 8',album],leave
      ])
    }
    function album(){
      const ids=Object.keys(cards).map(Number)
      page('桌边餐笺 · '+ids.length+' / 8',ids.length?'每一道菜背后，都藏着两段不同的故事。':'挑一道菜，和家人说说话。结席时店主会送来第一张餐笺。',[
        ...ids.map(key=>{
          const i=key>>1,[,title,text]=detail(key)
          return [title,()=>page(title,cards[key]+' · '+dishes[i].name+'\n'+text,[['翻其他餐笺',album],['看菜单',menu]],i)]
        }),['看菜单',menu]
      ])
    }
    function order(i,resume=false){
      const pending=book.pending={dish:i}
      game.save()
      const {name,who,prompt,endings}=dishes[i]
      page(name+' · '+who,(resume?'你的座位还留着，接着上次聊吧。\n':'')+prompt,[
        ...endings.map(([label],j)=>[(cards[i*2+j]?'✓ ':'')+label,()=>settle(pending,i*2+j)]),
        ['换一道菜',()=>{if(book.pending===pending){book.pending=null;game.save();menu()}}],
        ['先留座',()=>{}]
      ],i)
    }
    function settle(pending,key){
      if(book.pending!==pending||game.data.supper15!==book)return
      const i=pending.dish,{who}=dishes[i],[,title,text]=detail(key)
      const today=game.day(),pay=today>book.paid,fresh=!cards[key]
      // Mark completion before cash19 or memory12 can trigger a save.
      book.pending=null
      book.last=key
      if(fresh)cards[key]=today
      if(pay){
        book.paid=today
        game.cash19(8,'枇杷小馆 · 今日首席')
      }
      if(fresh||pay)game.memory12(who,'枇杷小馆 · '+title+'\n'+text,pay?2:0)
      game.save()
      page(title,text+'\n\n'+(fresh?'新餐笺':'重温餐笺')+' · '+Object.keys(cards).length+' / 8'+(pay?'　金币 +8，'+who+'好感 +2':''),[
        ['再点一道',menu],['翻餐笺',album],leave
      ],i)
    }
    if(dishes[book.pending?.dish])order(book.pending.dish,true)
    else menu()
  }
}
