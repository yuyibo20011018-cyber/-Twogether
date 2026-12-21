export function registerCatch20(game) {
  // The creel and tank hold the actual items. Records are historical snapshots only.
  // Selling or trading from purse.fish can never sell a fish in the tank.
  const legacy = new WeakMap()
  let sequence = 0
  const newId = () => Date.now().toString(36) + (++sequence).toString(36) +
    (globalThis.crypto?.getRandomValues?.(new Uint32Array(1))[0] ?? 0).toString(36)
  const validId = id => typeof id === 'string' && /^[a-z0-9]{1,32}$/.test(id)
  const array = list => Array.isArray(list) ? list : []
  const time = n => Number.isSafeInteger(n) && n > 0 && n < 8640000000000000 ? n : 0
  const count = n => Number.isInteger(n) ? Math.max(0,Math.min(6,n)) : 0
  const nickname = text => typeof text === 'string' ?
    [...text.replace(/[\p{Cc}\p{Cf}<>]/gu,'').trim()].slice(0,12).join('') : ''

  // Game balance curve, indexed by species10. Weigh only at capture.
  const build = [14,19,7,10,17,14,19,16,15,13,11,20,8,23,130,5,2.8,4]
  function weigh20(kind,cm) {
    return Math.max(1,Math.round(cm ** 3 * (build[kind] ?? game.fishTraits23?.[kind-18]?.[4] ?? 12) / 1000))
  }
  function grown20(fish) {
    return fish.grams + Math.max(1,Math.round(fish.grams * .04)) * count(fish.feeds)
  }
  const waterFields=row=>['lake','river','bay','sea','pit'].includes(row.water23)?{water23:row.water23}:{}
  function inspect(row) {
    if (!row || typeof row !== 'object' || Array.isArray(row)) return
    const kind = game.species10.findIndex(s=>s[0]===row.name)
    const cm = row.len ?? row.cm
    if (kind<0 || !Number.isFinite(cm) || cm<=0 || cm>200) return
    // Old saves and practice fish have no timestamp or ranked fishing session.
    // Do not write to a legacy save when only looking at the tank.
    if (!validId(row.id) && !legacy.has(row)) legacy.set(row,newId())
    const id = validId(row.id) ? row.id : legacy.get(row)
    const at = time(row.at)
    const spot = at && game.species10[kind][3]===row.spot ? row.spot : -1
    const grams = Number.isSafeInteger(row.grams) && row.grams>0 && row.grams<=20000 ?
      row.grams : weigh20(kind,cm)
    return {id,name:row.name,kind,cm,grams,spot,...waterFields(row),manual:spot>=0 && row.manual===true,at,
      nickname:nickname(row.nickname),feeds:count(row.feeds),fedAt:time(row.fedAt)}
  }
  function pond20() {
    const purse = game.purse || {}
    const items = new Set()
    const collect = rows => array(rows).map(inspect).filter(f=>{
      if (!f || items.has(f.id)) return false
      items.add(f.id)
      return true
    })
    const tank = collect(purse.tank20)
    const bag = collect(purse.fish).reverse()
    items.clear()
    const records = collect(purse.catches20).filter(f=>f.at && f.spot>=0)
    return {bag,tank,records}
  }
  function commit(changes) {
    const purse = game.purse
    const old = new Map(Object.keys(changes).map(k=>[k,purse[k]]))
    Object.assign(purse,changes)
    try { if (game.save() !== false) return true } catch {}
    for(const [k,v] of old) {
      if(v===undefined)delete purse[k]
      else purse[k]=v
    }
    return false
  }
  function recordCatch20({name,cm,spot,kind,manual,water23}) {
    const bag = array(game.purse?.fish), last = bag.at(-1), species = game.species10[kind]
    if(!species || species[0]!==name || species[3]!==spot || !Number.isFinite(cm) ||
      cm<species[1] || cm>species[2] || last?.name!==name || last.len!==cm || last.id) return
    const record = {id:newId(),name,kind,cm,grams:weigh20(kind,cm),spot,...waterFields({water23}),manual:manual===true,
      at:Date.now(),nickname:'',feeds:0,fedAt:0}
    // Retain recent catches and all-time heaviest hand-caught fish per species.
    const history = [record,...array(game.purse.catches20)]
    const best = new Map()
    for(const fish of history) {
      if(fish?.manual===true && game.species10[fish.kind]?.[0]===fish.name &&
          fish.grams > (best.get(fish.kind)?.grams || 0)) best.set(fish.kind,fish)
    }
    const catches20 = history.filter((f,i)=>i<100 || (f && best.get(f.kind)===f))
    const fish = [...bag.slice(0,-1),{...last,...record}]
    if(commit({fish,catches20})) return {...record}
  }
  const failed = '保存失败，鱼仍在原处。请检查本机存储空间。'
  function change(id,mode,text) {
    const bag = array(game.purse?.fish), tank = array(game.purse?.tank20)
    const match = row => inspect(row)?.id===id
    if(!validId(id) || bag.filter(match).length + tank.filter(match).length !== 1)
      return '鱼获已变化，请重新选择。'
    const inTank = tank.some(match), source = inTank ? tank : bag
    const index = source.findIndex(match), raw = source[index]
    const fish = {...raw,...inspect(raw),len:raw.len ?? raw.cm}
    if(mode==='move'){
      if(!inTank && tank.length>=6) return '缸里已有六位伙伴，先把一尾移回鱼篓吧。'
      const rest = source.filter((_,i)=>i!==index)
      const changes = inTank ? {tank20:rest,fish:[...bag,fish]} : {tank20:[...tank,fish],fish:rest}
      if(!commit(changes)) return failed
      return (fish.nickname || fish.name)+(inTank?'回到了鱼篓。':'游进了鱼缸。')
    }
    if(!inTank) return '先把它放进鱼缸吧。'
    let message
    if(mode==='feed'){
      const now = Date.now()
      if(fish.feeds>=6) return '已经长大啦！'
      const remaining = Math.ceil((fish.fedAt+60000-now)/1000)
      if(fish.fedAt && remaining>0) return '还没吃完，'+remaining+' 秒后再喂吧。'
      const before = grown20(fish)
      fish.feeds++
      fish.fedAt=now
      message=(fish.nickname || fish.name)+'长了 '+(grown20(fish)-before)+' 克！'
    }else{
      fish.nickname=nickname(text)
      if(!fish.nickname) return '取个 1 至 12 字的小名吧。'
      message='以后就叫你「'+fish.nickname+'」啦。'
    }
    const next = tank.slice()
    next[index]=fish
    return commit({tank20:next}) ? message : failed
  }
  Object.assign(game,{pond20,recordCatch20,grown20,weigh20,inspectCatch21:inspect,commitCatch21:commit,cleanName21:nickname,
    moveFish20:id=>change(id,'move'), feedFish20:id=>change(id,'feed'),
    nameFish20:(id,text)=>change(id,'name',text)})
}
