export function registerFinds17(game){
  const catalog={
    ribbon:['彩带','毛边上粘了一撮白毛。可以拿去给家人做手工。'],
    shell:['湖贝','把洗净的贝壳放在桌上，刚好能盛一颗纽扣。'],
    leaf:['香樟叶','叶尖有个虫眼。沿着叶脉搓一搓，爪子上也有了香气。'],
    gear:['齿轮','爸爸在车库的抽屉上画了一张齿轮的侧脸。'],
    tire:['赛车胎','小波在胎面画了条粉笔线，看看跑完一圈还剩多少。'],
    spring:['弹簧','一头裹着红胶带。爸爸说这根留给弯道多的地方。'],
    bell:['双声铃','小禾认出了上面的牙印。去 17 幢，问问她为什么带两枚铃。'],
    ticket:['半张车票','背面是爸爸画的发车格，副驾驶的位置印着一朵小梅花。'],
    button:['月亮扣','边沿补了两针深蓝线，夜里和姐姐睡衣上的月亮一样亮。'],
    star:['水底星','水珠蒸干以后，玻璃里那串小气泡还在往上游。']
  }
  const ids=Object.keys(catalog),basic=ids.slice(0,3),parts=ids.slice(3,6),rare=ids.slice(6)
  const names={walk:'散步',fish:'钓鱼',visit:'串门',bond:'湖畔故事',family:'家庭委托',race:'赛道'}
  const count=v=>Number.isSafeInteger(v)&&v>0?Math.min(9999,v):0
  const obj=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{}
  function data(){
    const s=game.data.pockets17=obj(game.data.pockets17)
    s.stock=obj(s.stock);s.found=obj(s.found);s.houses=obj(s.houses)
    return s
  }
  game.materials17=()=>{
    const {stock}=data()
    return Object.fromEntries(ids.map(id=>[id,count(stock[id])]))
  }
  game.items17=()=>{
    const {found}=data(),stock=game.materials17()
    return ids.map((id,i)=>({id,name:catalog[id][0],desc:catalog[id][1],count:stock[id],seen:!!found[id],rare:i>=6,
      source:found[id]?'初遇 · '+names[found[id]]:i<3?'散步、串门或钓鱼':i<6?'家庭委托、散步或钓鱼':'散步、串门、钓鱼都有机会'}))
  }
  game.spend17=cost=>{
    if(!cost||typeof cost!=='object'||Array.isArray(cost))return false
    const items=Object.entries(cost),stock=game.materials17()
    if(!items.length||items.some(([k,v])=>!ids.slice(0,6).includes(k)||!Number.isSafeInteger(v)||v<=0||v>stock[k]))return false
    for(const [k,v] of items)stock[k]-=v
    data().stock=stock
    game.save()
    return true
  }
  const pick=list=>list[Math.floor(Math.random()*list.length)]
  function balanced(list,s){
    const low=Math.min(...list.map(k=>count(s.stock[k])))
    return pick(list.filter(k=>count(s.stock[k])===low))
  }
  let note='',delay=0
  function award(id,reason,s){
    s.stock[id]=Math.min(9999,count(s.stock[id])+1)
    s.found[id] ||= reason
    note=(rare.includes(id)?'稀有发现 · ':'收进手账 · ')+catalog[id][0]+(id==='bell'?'，带去 17 幢看看':'')
    delay=1.2
    game.save()
    return id
  }
  game.find17=(reason,n)=>{
    if(!Object.hasOwn(names,reason))return
    const s=data()
    if(reason==='visit'){
      if(!Number.isInteger(n)||s.houses[n]===game.day())return
      s.houses[n]=game.day()
    }
    if(reason==='family'||reason==='race')return award(balanced(parts,s),reason,s)
    s.draws=count(s.draws)+1
    const missing=rare.filter(k=>!s.found[k])
    if(missing.length&&(s.draws>=12||Math.random()<(reason==='fish'?.15:.075))){
      s.draws=0
      return award(!s.found.bell?'bell':pick(missing),reason,s)
    }
    return award(balanced(Math.random()<.22?parts:basic,s),reason,s)
  }
  let world,x,z,distance=0,goal=12
  game.scout17=()=>{
    if(game.E13.running||game.playing9)return
    game.lakeLens15(2.68,-56,-1.3,.46,.79)
    game.move(2.68,-50,()=>{
      if(game.level===4&&Math.hypot(game.cat.position.x-2.68,game.cat.position.z+50)<.9)game.find17('walk')
    })
  }
  game.trail17=dt=>{
    const p=game.cat.position
    if(dt>0&&note&&(delay-=dt)<=0&&game.clock>=game.until&&!game.playing9&&!game.E13.running&&!game.dialog.open){
      game.speak(note,3);game.ding(830);note=''
    }
    if(dt>0&&game.world===world&&game.walk&&game.level===4&&!game.playing9&&!game.E13.running&&!game.auto10&&!game.wide11&&!(game.clock<game.rideUntil12)){
      const step=Math.hypot(x-p.x,z-p.z)
      if(step<=8*dt+.08)distance+=step
      if(distance>=goal){
        distance=0;goal=24+Math.random()*25
        game.find17('walk')
      }
    }
    world=game.world;x=p.x;z=p.z
  }
}
