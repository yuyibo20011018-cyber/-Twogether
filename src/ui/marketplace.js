export function registerMarketMenu(game) {
  const shop = () => game.shopping
  function open(message='') {
    const s = shop()
    if (game.E13.running) return game.speak('等当前活动结束再逛逛吧')
    const rows = s.catalog.map(p => {
      const n = s.lines().find(line=>line.id===p.id)?.n || 0
      return [p.name+' · '+p.price+' 币 · 余 '+(s.left(p.id)-n)+(n?' · 已选 '+n:''),
        ()=>open(s.addToCart(p.id).message)]
    })
    game.show('街坊小铺 · '+game.purse.cash+' 金币', message || '点商品放入购物车。每天补货，离开游戏前记得结账。', [
      ['购物车 · '+s.total()+' 金币',()=>cart()],['礼物袋与邀约',()=>bag()],...rows])
  }
  function cart(message='') {
    const s = shop(), lines = s.lines()
    const rows = lines.map(p=>['减一份 · '+p.name+' × '+p.n+' · '+p.n*p.price+' 币',
      ()=>cart(s.addToCart(p.id,-1).message)])
    if (lines.length) rows.unshift(['结账 · '+s.total()+' 金币',()=>{
      const result = s.checkout()
      if (!result.ok) return cart(result.message)
      bag('已结账，礼物已收好。')
    }],['清空购物车',()=>{s.clear();open()}])
    game.show('购物车 · 余额 '+game.purse.cash+' 币',message || (lines.length?'点商品可减少数量。':'购物车还是空的。'),
      [...rows,['继续选购',()=>open()]])
  }
  function bag(message='') {
    const s = shop()
    const rows = s.invitations().map(({who,label})=>[who+' 邀你'+label,()=>{
      const result = s.accept(who)
      if (!result.ok) bag(result.message)
    }])
    for (const p of s.catalog) if (s.count(p.id)) rows.push([p.name+' × '+s.count(p.id)+' · '+p.friend+' 喜欢',()=>{
      const choices = s.people.map(who=>['送给'+who,()=>bag(s.give(p.id,who).message)])
      if (s.craft(p.id))
        choices.push(['陪 Lion 做手工 · 心情 +5',()=>bag(s.use(p.id).message || '一起做好了一件小手工！')])
      game.show(p.name,'每人每天可以收一份。送出喜欢的礼物，亲密度达到 5 就能收到邀约。',[...choices,['放回礼物袋',()=>bag()]])
    }])
    game.show('礼物袋与邀约',message || (rows.length?'点礼物选择送给谁，点邀约立即出发。':'还没有礼物或邀约。'),
      [...rows,['去街坊小铺',()=>open()],['查看亲密度',game.friends19]])
  }
  game.openMarket = open
  game.mallCart = cart
  game.openGifts = bag
}
