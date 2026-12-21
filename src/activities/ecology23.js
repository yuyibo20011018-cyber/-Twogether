export function registerEcology23(game) {
  // Relative encounter rates, not real-world catch statistics. Keep the water
  // columns separate from species10[3], the legacy fight and record category.
  const waters=['lake','river','bay','sea','pit']
  //                         lake river bay sea pit    food, alternate, feeding pattern, chum multiplier
  const fish={
    白鲢:   [[8,3,5,0,0], 'paste','corn',  'shoal',1.7],
    鲫鱼:   [[7,5,9,0,4], 'worm','paste',  'carp',1.3],
    餐条:   [[5,6,4,0,0], 'worm','paste',  'shoal',1],
    翘嘴:   [[6,6,4,0,0], 'lure','worm',   'chase',1.25],
    鲤鱼:   [[6,5,8,0,6], 'corn','paste',  'carp',1.7],
    草鱼:   [[5,2,6,0,6], 'corn','paste',  'graze',1.8],
    鳜鱼:   [[5,3,5,0,0], 'shrimp','lure', 'ambush',1.3],
    鲈鱼:   [[4,6,5,0,0], 'shrimp','lure', 'ambush',1.4],
    青鱼:   [[3,4,2,0,6], 'shrimp','corn', 'carp',2.5],
    黄颡鱼: [[4,5,6,0,0], 'worm','shrimp', 'bottom',1.1],
    黑鱼:   [[3,2,5,0,0], 'lure','shrimp', 'ambush',1.4],
    鳊鱼:   [[6,4,5,0,0], 'paste','corn',  'graze',1.4],
    河虾:   [[3,4,7,0,0], 'worm','paste',  'bottom',1],
    小龙虾: [[3,0,6,0,0], 'shrimp','worm', 'bottom',1],
    河蟹:   [[2,4,4,0,0], 'shrimp','worm', 'bottom',1],
    泥鳅:   [[3,3,5,0,0], 'worm','paste',  'bottom',1],
    鳗鲡:   [[2,4,3,0,0], 'shrimp','worm', 'bottom',1.7],
    银鱼:   [[4,0,2,0,0], 'paste','worm',  'shoal',1.4],
    马口鱼: [[0,9,0,0,0], 'lure','worm',   'chase',1.2],
    江团:   [[0,5,0,0,0], 'worm','shrimp', 'bottom',2.6],
    赤眼鳟: [[0,8,0,0,0], 'corn','lure',   'shoal',1.5],
    罗非鱼: [[0,0,0,0,8], 'paste','worm',  'graze',1.3],
    镜鲤:   [[0,0,0,0,9], 'corn','paste',  'carp',2.7],
    加州鲈: [[0,0,0,0,7], 'lure','shrimp', 'ambush',1.5],
    黑鲷:   [[0,0,0,8,0], 'shrimp','corn', 'carp',1.1],
    真鲷:   [[0,0,0,6,0], 'shrimp','paste','ambush',1.7],
    鲐鱼:   [[0,0,0,9,0], 'lure','paste',  'shoal',1.5],
    鲅鱼:   [[0,0,0,6,0], 'lure','shrimp', 'chase',1.9],
    黄姑鱼: [[0,0,0,6,0], 'worm','shrimp', 'bottom',1.2],
    石斑鱼: [[0,0,0,4,0], 'shrimp','lure', 'ambush',2.6],
    鳙鱼:   [[7,0,0,0,0], 'paste','corn',  'shoal',2],
    湖鲚:   [[7,0,0,0,0], 'lure','shrimp', 'chase',1.4],
    团头鲂: [[6,0,0,0,0], 'corn','paste',  'graze',1.5]
  }
  const weather=['晴','多云','雾','雨','雷雨','雪']
  const phases=['清晨','白天','黄昏','夜间']
  // Each feeding pattern has four light levels and six weather responses.
  const activity={
    shoal:  [[1.4,1.25,1,.55],[1.3,1.1,.9,.83,.64,.7]],
    carp:   [[1.2,1,1.3,.85],[1,1.2,1.1,1.3,.94,1.6]],
    graze:  [[1.1,1.6,.9,.6],[1.45,1.05,.83,.72,.55,.5]],
    chase:  [[1.9,1,1.5,.6],[1.15,1.2,1,1.05,.75,.8]],
    ambush: [[1.2,.85,1.85,1],[.87,1.13,1.4,1.24,.92,.9]],
    bottom: [[.9,.65,1.2,1.85],[.72,1,1.2,1.7,1.5,1.15]]
  }
  const local={'柳堤浅湾':'白鲢','湖边栈道':'翘嘴','石拱桥':'江团','李公堤':'鲤鱼',
    '湖心亭':'草鱼','听潮埠':'黑鱼','南岸步道':'镜鲤','望湖角':'黑鲷'}
  const starter=['白鲢','翘嘴','鳜鱼']
  const phase=()=>phases[game.fishPhase23]?game.fishPhase23:phases[game.phase]?game.phase:1
  const sky=()=>Math.max(0,weather.indexOf(game.weatherKind?.()))
  const fishClock23=()=>weather[sky()]+' · '+phases[phase()]
  function habitats23(kind) {
    const row=fish[game.species10[kind]?.[0]]
    return row?waters.filter((_,i)=>row[0][i]>0):[]
  }

  // The forecast and the draw share *all* the modifiers. An uncast rod
  // previews an ordinary cast. After release, aim is known until the bite.
  function distribution(bank,p) {
    if(!bank)return []
    const type=game.waterType23?.(bank)??'lake', water=waters.indexOf(type)
    const bait=game.bait23?.()??'worm', chum=game.chumActive23?.(bank)
    const seen=game.quest21?.().species??[]
    const first=type==='lake'&&bank.name==='柳堤浅湾'&&!seen.length&&!p?.caught
    const accurate=p?.stage!=='aim'&&p?.error<.26
    const t=phase(), w=sky(), rows=[]
    let total=0
    for(const [kind,[name,,,spot]] of game.species10.entries()){
      const rule=fish[name]
      if(!rule?.[0][water]||(first&&!starter.includes(name)))continue
      const [base,food,other,pattern,groundbait]=rule
      const [byTime,bySky]=activity[pattern]
      let weight=(first?(name==='白鲢'?4:3):base[water])*byTime[t]*bySky[w]
      weight*=bait===food?2.75:bait===other?1.55:1
      if(chum)weight*=groundbait
      if(local[bank.name]===name)weight*=2
      if(spot===bank.spot)weight*=1.35
      if(seen.includes(kind))weight*=.5
      if(accurate)weight*=pattern==='bottom'?.68:groundbait>1.6?1.6:1.26
      total+=weight
      rows.push({name,kind,prob:weight})
    }
    for(const row of rows)row.prob/=total
    return rows.sort((a,b)=>b.prob-a.prob)
  }
  function forecast23(bank) {
    const p=game.E13?.props, here=p?.bank21
    bank??=here??game.banks21?.[0]
    const current=here&&bank&&here.name===bank.name&&here.x===bank.x&&here.z===bank.z
    return distribution(bank,current?p:null).map(({name,prob})=>({name,prob}))
  }
  // attempts increments once on entering 'bite'. A repeated handler must
  // neither reroll the same strike nor spend the last portion a second time.
  const strikes=new WeakMap()
  function rollFish23(p) {
    if(!p?.manual||!p.bank21)return
    const active=game.E13?.props===p&&game.E13.running&&!game.E13.paused&&
      p.stage==='bite'&&p.hooked===true&&!game.tourCode19
    const old=strikes.get(p)
    if(active&&old&&old.attempt===p.attempts)return old.kind
    const rows=distribution(p.bank21,p)
    if(!rows.length)return
    let dart=Math.random()
    const kind=(rows.find(row=>(dart-=row.prob)<0)??rows.at(-1)).kind
    if(active){
      strikes.set(p,{attempt:p.attempts,kind})
      game.consumeBait23?.()
      game.tickChum23?.(p.bank21)
    }
    return kind
  }
  Object.assign(game,{forecast23,fishClock23,rollFish23,habitats23})
}
