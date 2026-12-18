export function registerMarketplace(game) {
  const catalog = [
    ['apple','苹果','水果',3,6,'妈妈','mom','一起玩耍'],
    ['orange','橙子','水果',4,5,'霖霖','lin','一起散步'],
    ['toast','吐司','面包',5,4,'小波','tennis','去打网球'],
    ['roll','肉桂卷','面包',6,3,'姐姐','ball','一起玩球'],
    ['tea','花茶','茶饮',7,3,'爸爸','dad','一起玩逗猫棒'],
    ['card','手绘卡片','文具',4,4,'霖霖','visit19','去霖霖家做客'],
    ['ribbon','缎带','手作',3,5,'姐姐','ball','一起玩球'],
    ['bookmark','书签','文具',4,4,'爸爸','dad','一起玩逗猫棒']
  ].map(([id,name,category,price,stock,friend,task,invite]) =>
    Object.freeze({id,name,category,price,stock,friend,task,invite}))
  const goods = new Map(catalog.map(p => [p.id,p]))
  const people = [...new Set(catalog.map(p => p.friend))]
  const cart = new Map()
  const state = () => game.data.marketV1 || {}
  const qty = n => Number.isSafeInteger(n) && n >= 0 ? n : 0
  const count = id => goods.has(id) ? qty(state().bag?.[id]) : 0
  const left = id => goods.has(id) ? Math.max(0, goods.get(id).stock -
    (state().date === game.day() ? qty(state().sold?.[id]) : 0)) : 0
  const lines = () => [...cart].map(([id,n]) => ({...goods.get(id),n}))
  const total = () => lines().reduce((sum,p) => sum + p.price*p.n,0)
  const fail = message => ({ok:false,message})
  const busy = () => game.E13.running
  function change(id,delta=1) {
    if (!Number.isSafeInteger(delta)) return fail('数量无效')
    const n = (cart.get(id)||0) + delta
    if (busy() || !goods.has(id) || !delta || n < 0)
      return fail('暂时无法更改数量')
    if (n > left(id)) return fail('今天的库存不够了')
    if (n) cart.set(id,n)
    else cart.delete(id)
    return {ok:true}
  }
  // Save the whole change once. Keep the original purse and social object identities.
  function commit(next, wallet={}, social=null, mood=game.data.mood) {
    const data = game.data, before = data.marketV1, oldMood = data.mood
    const oldWallet = {...game.purse}, ties = social && game.social12()
    const oldSocial = ties && {...ties}
    data.marketV1 = next
    data.mood = mood
    Object.assign(game.purse,wallet)
    if (social) Object.assign(ties,social)
    if (!game.save()) {
      if (before === undefined) delete data.marketV1
      else data.marketV1 = before
      data.mood = oldMood
      Object.assign(game.purse,oldWallet)
      if (social) Object.assign(ties,oldSocial)
      return fail('保存失败，操作已撤销。请检查浏览器存储空间。')
    }
    game.$('#wallet19').textContent = '● ' + game.purse.cash + '  ·  小镇'
    return {ok:true}
  }
  function checkout() {
    if (busy() || !cart.size) return fail('请先结束活动并选购商品')
    const cost = total(), purse = game.purse
    if (!Number.isSafeInteger(purse.cash) || purse.cash < cost) return fail('金币不足，请减少商品数量')
    const s = state(), date = game.day(), bag = {...s.bag}
    const sold = date === s.date ? {...s.sold} : {}
    for (const [id,n] of cart) {
      if (n > left(id) || count(id)+n > 99) return fail('请检查库存，背包每种商品最多放 99 件')
      sold[id] = qty(sold[id])+n
      bag[id] = count(id)+n
    }
    const label = lines().map(p => p.name+'×'+p.n).join('、')
    const log = [game.hm(game.nowMin())+'  '+label+'  -'+cost,...purse.log].slice(0,30)
    const result = commit({...s,date,bag,sold},{cash:purse.cash-cost,log})
    if (result.ok) cart.clear()
    return result
  }
  function give(id,who) {
    const p = goods.get(id), s = state(), date = game.day()
    if (busy() || !p || !people.includes(who) || !count(id)) return fail('暂时无法送出')
    if (s.given?.[who] === date) return fail(who+' 今天已经收过礼物啦')
    const liked = p.friend === who, gain = liked ? 3 : 1
    const social = game.social12(), points = qty(social.ties[who])+gain
    const msg = '收到'+p.name+(liked ? '，正是我喜欢的！' : '，谢谢你！')
    const log = [{who,msg,date,time:game.hm(game.nowMin())},...social.log].slice(0,80)
    const invites = {...s.invites}
    if (liked && points >= 5) invites[who] = id
    const result = commit({...s,invites,bag:{...s.bag,[id]:count(id)-1},given:{...s.given,[who]:date}},
      {}, {ties:{...social.ties,[who]:points},log})
    if (result.ok) result.message = who+' '+msg+'  ♥ +'+gain
    return result
  }
  function accept(who) {
    const s = state(), p = goods.get(s.invites?.[who])
    if (busy() || !p || p.friend !== who || !game.job13(p.task)) return fail('暂时无法出发')
    const invites = {...s.invites}
    delete invites[who]
    const result = commit({...s,invites})
    if (result.ok) game.quick13(p.task)
    return result
  }
  const craft = id => ['card','ribbon','bookmark'].includes(id)
  function use(id) {
    if (busy() || !craft(id) || !count(id)) return fail('请选择手作用品')
    if (game.data.mood >= 100) return fail('Lion 已经很开心啦，留到下次吧')
    const result = commit({...state(),bag:{...state().bag,[id]:count(id)-1}}, {}, null,
      Math.min(100,game.data.mood+5))
    if (result.ok) game.stats()
    return result
  }
  game.shopping = {catalog:Object.freeze(catalog),people:Object.freeze(people),count,left,lines,total,
    addToCart:change,clear:()=>cart.clear(),checkout,give,use,craft,accept,
    invitations:()=>people.flatMap(who=>{
      const p = goods.get(state().invites?.[who])
      return p?.friend === who ? [{who,label:p.invite}] : []
    })}
}
