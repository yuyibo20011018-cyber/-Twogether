export function registerAngler21(game) {
  // One ledger per local world. A transfer back out of the pond never erases a discovery.
  const quotas=[1,3,6], prizes=[12,25,50]
  function quest21() {
    const raw=game.purse?.angler21
    const species=Array.isArray(raw)?[...new Set(raw.filter(i=>Number.isInteger(i)&&game.species10[i]))]:[]
    const n=species.length, step=quotas.filter(q=>n>=q).length
    const short=['给鱼塘带回第一尾鱼  0/1','鱼塘添新邻居  '+n+'/3 种','集齐六种水族  '+n+'/6 种','鱼塘图鉴  '+n+'/18 种'][step]
    return {species,step,short,reward:prizes[step]||0,target:quotas[step]||18}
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
  function spots21(){
    if(game.E13.running||game.tourCode19)return
    game.resetKeys()
    const bank=game.bank21(), q=quest21()
    game.show('金鸡湖 · 选钓位','',[])
    const body=game.dialog.querySelector('section')
    body.innerHTML='<div id="banks21"><header><strong>金鸡湖 · 选钓位</strong><small></small></header><p></p><main></main><footer></footer></div>'
    const root=body.firstChild
    root.querySelector('small').textContent=q.short+(q.reward?'  ·  奖励 '+q.reward+' 金币':'')
    root.querySelector('p').textContent=game.profile19?'点选钓位直接抛竿，也可以沿岸走到喜欢的地方再钓。':
      !q.step?'爸爸换好了池水。亲手钓一尾，送进庭院鱼塘吧。':'每处水域有 6 种鱼获。沿岸看见「在这里钓」也能停下来抛竿。'
    const add=(where,fn)=>{
      const b=document.createElement('button')
      b.onclick=()=>{if(!game.dialog.open||!root.isConnected)return;game.dialog.close();fn()}
      root.querySelector(where).append(b)
      return b
    }
    for(const b of game.banks21){
      const node=add('main',()=>firstCast21(b)), i=b.spot
      const kinds=game.species10.filter(s=>s[3]===i)
      const name=kinds[specialty[b.name]][0]
      node.className='shoal'+i
      node.innerHTML='<span>'+game.aquaticArt10(name)+'</span><b>'+b.name+'</b><small>'+['浅水 · 舒缓','水道 · 连冲','深水 · 力大'][i]+'</small><small>常见 · '+name+'</small>'
      node.title=kinds.map(s=>s[0]).join('、')
    }
    if(bank)add('footer',()=>game.castHere21(bank)).textContent='在这里钓 · '+bank.name
    add('footer',()=>game.pondView21()).textContent='庭院鱼塘'
    add('footer',()=>game.atlas10()).textContent='鱼获图鉴'
    game.dialog.scrollTop=0
  }
  Object.assign(game,{quest21,questStock21,rollFish21,firstCast21,spots21})
}
