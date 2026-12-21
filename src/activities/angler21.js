export function registerAngler21(game) {
  // One ledger per local world. A transfer back out of the pond never erases a discovery.
  const quotas=[1,3,6], prizes=[12,25,50]
  function quest21() {
    const raw=game.purse?.angler21
    const species=Array.isArray(raw)?[...new Set(raw.filter(i=>Number.isInteger(i)&&game.species10[i]))]:[]
    const n=species.length, step=quotas.filter(q=>n>=q).length
    const total=game.species10.length
    const short=['给鱼塘带回第一尾鱼  0/1','鱼塘添新邻居  '+n+'/3 种','集齐六种水族  '+n+'/6 种','鱼塘图鉴  '+n+'/'+total+' 种'][step]
    return {species,step,short,reward:prizes[step]||0,target:quotas[step]||total}
  }
  function questStock21(fish) {
    if(!fish?.manual||game.tourCode19)return ''
    const resident=game.yardFish21().find(f=>f.id===fish.id && f.manual)
    const q=quest21()
    if(!resident||q.species.includes(resident.kind))return ''
    const angler21=[...q.species,resident.kind]
    const bonus=angler21.length===q.target?q.reward:0
    const add={angler21}
    if(bonus) {
      add.cash=game.purse.cash+bonus
      add.log=[game.hm(game.nowMin())+'  庭院鱼塘 · '+angler21.length+' 种  +'+bonus,...(game.purse.log||[])].slice(0,30)
    }
    if(!game.commitCatch21(add))return '任务未能保存，移回鱼篓后可重试。'
    if(bonus)game.$('#wallet19').textContent='● '+add.cash+'  ·  小镇'
    return bonus?['爸爸把第一张鱼牌挂在塘边。','妈妈给塘边添了一盆新荷。','小波在塘边支起了画板。'][q.step]+' +'+bonus+' 金币':quest21().short
  }
  const specialty={'柳堤浅湾':0,'湖边栈道':1,'石拱桥':2,'李公堤':1,'湖心亭':1,'听潮埠':3,'南岸步道':2,'望湖角':0}
  function rollFish21(p) {
    if(!p.manual||!p.bank21)return
    if(game.rollFish23)return game.rollFish23(p)
    const candidates=[0,3,6,9,12,15].map(i=>i+p.spot)
    // Well-placed casts favour open-water fish. Every named stretch has a local favourite.
    const weights=p.error<.26?[5,6,6,3,1,1]:[4,3,2,3,3,3]
    const seen=quest21().species
    if(!seen.length&&!p.caught&&p.spot===0)weights.splice(0,6,4,3,3,0,0,0)
    const local=specialty[p.bank21.name]
    if(Number.isInteger(local))weights[local]*=2
    const mix=candidates.map((kind,i)=>weights[i]*(seen.includes(kind)?1:2))
    let roll=Math.random()*mix.reduce((a,b)=>a+b)
    return candidates.find((k,i)=>(roll-=mix[i])<0)??candidates[0]
  }
  function firstCast21(b=game.banks21[0]) {
    if(game.E13.running||game.playing9||game.tourCode19||game.mischiefActive20)return
    if(game.dialog.open)game.dialog.close()
    game.resetKeys()
    if(game.level!==4||game.cat.position.x!==b.x||game.cat.position.z!==b.z) {
      game.shop7=game.keeper7=null;game.arm7=false
      game.go(4,b.x,b.z)
    }
    return game.castHere21(b)
  }
  function spots21(){return game.waterMap23()}
  Object.assign(game,{quest21,questStock21,rollFish21,firstCast21,spots21})
}
