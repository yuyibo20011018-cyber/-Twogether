export function registerArcadeMall(game){
  const stock=[['bookmark','card'],[],['ribbon'],['card','ribbon'],['apple','orange'],[],['toast','roll'],['tea']]
  function victory(i){
    const daily=game.data.mallWins??={}
    const first=daily[i]!==game.day()
    if(first){daily[i]=game.day();game.cash19(5,game.mallStops[i][0]+' 挑战')}
    game.effect('挑战成功！','mood',4)
    game.save()
    game.show('挑战成功',first?'今日首次完成，获得 5 金币。':'今天的奖励已经领过啦。',[['再来一局',()=>challenge(i)],['一层导览',game.mallPlan]])
  }
  function challenge(i){
    if(i===1){
      game.show('山野运动 · 起跳练习','光点进入绿色区间时按下起跳，连续成功三次。每日首次通关得 5 金币。',[])
      const bar=document.createElement('div'),dot=document.createElement('i')
      bar.id='jumpBar';bar.append(dot);game.$('section').append(bar)
      let score=0,origin=performance.now()
      const press=game.btn('section','起跳　0 / 3',()=>{
        const t=((performance.now()-origin)/(1600-score*170))%1,x=1-Math.abs(2*t-1)
        score=x>=.36&&x<=.64?score+1:0
        if(score===3){game.dialog.close();return victory(i)}
        press.textContent=(score?'漂亮！继续起跳　':'再试一次　')+score+' / 3'
        origin=performance.now()
      })
      const tick=()=>{
        if(!bar.isConnected||!game.dialog.open)return
        const t=((performance.now()-origin)/(1600-score*170))%1
        dot.style.left=(100-Math.abs(200*t-100))+'%'
        requestAnimationFrame(tick)
      }
      tick();return
    }
    game.show('星星玩具 · 翻翻乐','翻开两块相同的图案，找齐四组。每天首次完成可得 5 金币。',[])
    const grid=document.createElement('div');grid.id='pairGrid';game.$('section').append(grid)
    const pile=['🍎','🐟','🌼','🍉','🍎','🐟','🌼','🍉']
    let first=null,busy=false,count=0
    for(let n=7;n>0;n--){const a=Math.floor(Math.random()*(n+1));[pile[n],pile[a]]=[pile[a],pile[n]]}
    for(const sym of pile){
      const b=document.createElement('button');grid.append(b);b.textContent='?'
      b.onclick=()=>{
        if(busy||first===b||b.disabled)return
        b.textContent=sym
        if(!first){first=b;return}
        if(first.textContent===sym){
          b.disabled=first.disabled=true;first=null
          if(++count===4){game.dialog.close();victory(i)}
        }else{
          busy=true
          setTimeout(()=>{first.textContent=b.textContent='?';first=null;busy=false},640)
        }
      }
    }
  }
  game.browseMall=(i,description)=>{
    const shop=game.shopping
    const rows=stock[i].map(id=>{
      const p=shop.catalog.find(a=>a.id===id)
      return [p.name+' · '+p.price+' 金币　加入购物车',()=>{const r=shop.addToCart(id);game.browseMall(i,r.ok?'已选 '+p.name+'，结账后可送给'+p.friend+'。':r.message)}]
    })
    if(i===1||i===2)rows.push([i===1?'起跳练习':'翻翻乐',()=>challenge(i)])
    if(i===5)rows.push(['选购与换装',()=>game.closet19(true)])
    if(i===3||i===0)rows.push(['做手工或送礼',()=>game.openGifts()])
    if(shop.total())rows.push(['查看购物车 · '+shop.total()+' 金币',()=>game.mallCart()])
    rows.push(['一层导览',game.mallPlan],['继续逛',()=>{}])
    game.show(game.mallStops[i][0],description+'　集章 '+(game.data.mallStamps?.length||0)+' / 8',rows)
  }
}
