const assert = require('node:assert/strict')
module.exports = game => {
  const shop = game.shopping
  for (const p of shop.catalog) assert(game.job13(p.task),p.task)
  const {level,blocks,show,quick13,day,save} = game
  game.level=7
  game.blocks=[]
  for (const z of [-10,-4.62,-4.05,5.4]) assert(!game.free(0,z))
  for (const z of [0,4.09,4.1,4.8,5.39]) assert(game.free(0,z))
  assert(!game.free(.8,4.8))
  game.blocks=[[0,0,.4,.4]]
  assert(!game.free(0,0))
  Object.assign(game,{level,blocks})

  let choices, launched
  game.show = (_,msg,rows)=>{choices=rows}
  function tap(name) {
    const row=choices.find(([label])=>label.startsWith(name))
    assert(row,'Missing '+name)
    row[1]()
  }
  assert(!game.cash19(-game.purse.cash-1,'test'))
  game.keep19('鲫鱼',20)
  const initial=game.purse.cash, sale=game.fishVal19()
  assert.equal(game.gate19('sell19'),undefined)
  game.settle19('sell19')
  assert.equal(game.purse.cash,initial+sale)
  assert(game.gate19('sell19'))
  game.settle19('sell19')
  assert.equal(game.purse.cash,initial+sale)
  const start = game.purse.cash
  const saved=()=>JSON.parse(localStorage.lionFamily8)
  assert(!game.data.marketV1)
  for (const n of [0,-1,1.5,Infinity,NaN,'2',6]) assert(!shop.addToCart('orange',n).ok)
  assert(!shop.addToCart('__proto__').ok)
  game.town19()
  tap('街坊小铺')
  tap('橙子')
  tap('橙子')
  tap('购物车')
  tap('减一份')
  assert.equal(shop.total(),4)
  game.save=()=>false
  assert(!shop.checkout().ok)
  assert.equal(game.purse.cash,start)
  assert.equal(shop.count('orange'),0)
  assert.equal(shop.total(),4)
  game.save=save
  tap('结账')
  assert.equal(saved().town19.cash,start-4)
  assert.equal(saved().marketV1.bag.orange,1)
  assert.equal(shop.left('orange'),4)
  assert(!shop.checkout().ok)
  game.bag()
  tap('礼物袋与邀约')
  tap('橙子')
  tap('送给霖霖')
  assert.equal(saved().social12.ties['霖霖'],3)
  assert.equal(shop.count('orange'),0)
  assert(shop.addToCart('orange',4).ok)
  assert(!shop.addToCart('orange').ok)
  const balance=game.purse.cash
  game.purse.cash=0
  assert(!shop.checkout().ok)
  game.purse.cash=balance
  game.E13.running=true
  assert(!shop.checkout().ok)
  game.E13.running=false
  assert(shop.checkout().ok)
  assert(!shop.give('orange','霖霖').ok)
  assert.equal(shop.count('orange'),4)
  assert.equal(shop.left('orange'),0)
  game.day=()=> '2026-08-12'
  assert.equal(shop.left('orange'),5)
  game.save=()=>false
  assert(!shop.give('orange','霖霖').ok)
  assert.equal(game.social12().ties['霖霖'],3)
  assert.equal(shop.count('orange'),4)
  game.save=save
  assert(shop.give('orange','霖霖').ok)
  assert.equal(shop.invitations().length,1)
  game.quick13=id=>{launched=id}
  assert(shop.accept('霖霖').ok)
  assert.equal(launched,'lin')
  assert(!shop.accept('霖霖').ok)
  assert(!shop.use('orange').ok)
  shop.addToCart('card')
  assert(shop.checkout().ok)
  game.data.mood=98
  assert(shop.use('card').ok)
  assert.equal(saved().mood,100)
  assert.equal(shop.count('card'),0)
  assert.equal(saved().town19.cash,start-24)
  assert.equal(saved().name,'Lion')
  Object.assign(game,{show,quick13,day})
  console.log('Shop boundary, menu, cart, rollback, inventory, gifts and invitations passed')
}
