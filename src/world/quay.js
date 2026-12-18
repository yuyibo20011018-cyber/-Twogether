export function registerQuay(game){
  // Positions are on the public side of each shop threshold.
  const shops=game.quayShops13=[
    ['桂香茶楼',22,-57.75,'候汤冲茶','桂花茶签','第一泡，先听水。你瞧，Lion 的耳朵已经竖起来了。','茶'],
    ['绣坊',23.25,-64.75,'穿针引线','绣线花结','这根线怎么动个不停？哦，另一头被一只小爪子按住啦。','绣'],
    ['船点铺',17.75,-31.25,'捏一笼船点','米糕纸模','船点是能吃的小摆件。今天这笼，请你做师傅。','点'],
    ['花窗书屋',16.75,-35,'拼一首诗','花窗书签','风把诗稿吹乱了。幸好有只猫压住了最后一页。','书'],
    ['评弹馆',18,-43.5,'试奏一曲','弦音小谱','掌声等一等，先听木头里的回声。','曲'],
    ['湖光照相馆',17.75,-50.25,'给 Lion 拍照','湖光相纸','想拍一张不眨眼的？等我数到二，你就按。','影']
  ]
  const ink=['#346758','#a04752','#bb632a','#4f7392','#765181','#256679']
  const current=()=>game.level===7&&/^quay[0-5]$/.test(game.shop7)?Number(game.shop7.slice(-1)):-1
  game.inQuay13=()=>current()>=0
  const collection=()=>game.data.quay13??={}
  game.quayCount13=()=>shops.filter((_,i)=>collection()[i]).length
  game.quayIndex13=()=>{
    game.show('李公堤 · 六间小店','沿街收集手作纪念品　'+game.quayCount13()+' / 6',[])
    const grid=document.createElement('div')
    grid.style.cssText='display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin:12px 0;text-align:left'
    game.$('section').append(grid)
    for(const i of [2,3,4,5,0,1]){
      const [name,,,act,memento,,seal]=shops[i],owned=collection()[i]
      const b=document.createElement('button')
      b.style.cssText='width:100%;min-width:0;padding:10px 6px 13px;margin:0;white-space:normal;line-height:1.6;border-radius:13px;color:'+ink[i]+';background:linear-gradient(145deg,#fffcf1,'+ink[i]+'22);border:1px solid '+ink[i]+'40'
      b.innerHTML='<span style="display:block;margin:0 auto 6px;width:31px;height:31px;font:700 21px/31px serif;color:white;background:'+ink[i]+';border:2px double white;border-radius:9px;transform:rotate(-6deg)">'+seal+'</span><b>'+name+'</b><small style="display:block;font-size:12px">'+(owned?'✓ '+memento:act)+'</small>'
      b.onclick=()=>{game.dialog.close();game.visitQuay13(i)}
      grid.append(b)
    }
    game.btn('section','相册里少了谁 · 继续故事',game.lakeStory13,'action')
  }
  function enter(i){
    if(!shops[i])return
    game.shop7='quay'+i
    game.keeper7=null
    game.go(7,0,3.36)
    game.hideLabels=false
    game.cat.rotation.y=Math.PI
    if(!game.opts.view){game.rot=0;game.tilt=.76;game.zoom=1.06}
    game.focus.set(0,.72,.68)
    game.$('#where').textContent='李公堤 · '+shops[i][0]
    game.speak('点柜台体验「'+shops[i][3]+'」',3)
  }
  game.visitQuay13=i=>{
    if(!shops[i]||game.playing9||game.E13.running||game.dining10)return game.speak('请先结束当前活动')
    if(game.dialog.open)game.dialog.close()
    if(game.auto10)game.halt11()
    game.resetKeys();game.wake()
    game.$('#district').classList.remove('large')
    if(current()===i)return game.move(...game.quaySeats13[i],()=>game.quayCounter13(i))
    if(current()>=0)game.leaveQuay13()
    const [name,x,z]=shops[i],p=game.cat.position
    if(game.level!==4||!game.onCauseway11(p.x,p.z)){
      game.shop7=game.keeper7=null
      game.go(4,14,-46)
    }
    if(game.wide11)game.overview11()
    game.rot=-.36;game.tilt=.77;game.zoom=1.2
    game.speak('沿堤走去'+name,2)
    game.move(x,z,()=>{
      if(game.level!==4)return
      if(Math.hypot(game.cat.position.x-x,game.cat.position.z-z)>.58)return game.speak('走到店门前再试试。')
      enter(i)
    })
  }
  game.leaveQuay13=then=>{
    const i=current()
    if(i<0)return
    const [,x,z]=shops[i]
    game.shop7=game.keeper7=null
    game.go(4,x,z)
    game.hideLabels=false
    if(!game.opts.view){game.rot=-.36;game.tilt=.77;game.zoom=1.2}
    if(typeof then==='function')then()
  }
  game.quayNearby13=button=>{
    const {x,z}=game.cat.position
    if(!game.onCauseway11(x,z)||game.E13.running||game.moving.length)return
    const i=shops.findIndex(([,u,v])=>Math.hypot(x-u,z-v)<1.66)
    button.hidden=false
    button.textContent=i>=0?'进'+shops[i][0]:'逛六间小店'
    button.onclick=i>=0?()=>game.visitQuay13(i):game.quayIndex13
  }
  game.quayCounter13=i=>{
    if(current()!==i)return
    const [name,,,act,gift,line]=shops[i]
    const play=()=>{
      let paid=false
      const finish=()=>{
        if(paid||current()!==i)return
        paid=true
        const records=collection(),today=game.day(),newItem=!records[i],first=records[i]?.day!==today
        records[i]={day:today,count:(records[i]?.count||0)+1}
        game.lakeEvent13(i)
        if(first)game.cash19(6,name+' · '+act)
        game.save()
        if(game.dialog.open)game.dialog.close()
        game.show(name+' · '+gift,(newItem?'已放入背包的北岸手作册。':'这是你第 '+records[i].count+' 次完成。')+(first?' 今天首次完成，获得 6 金币。':''),[
          ['翻开故事',game.lakeStory13],['逛下一家',game.quayIndex13],['再玩一次',play],['回到堤上',()=>game.leaveQuay13()]
        ])
      }
      if(i<3)game.quayGame13(i,finish)
      else game.quayCulture13(i,finish)
    }
    game.show(name,line,[[act,play],['翻开故事',game.lakeStory13],['店里转转',()=>{}]])
  }
  game.openQuayDemo13=enter
}
