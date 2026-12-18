export function registerSmart(game) {
  const devices = {light:false, hall:false, dining:false, tv:false, ac:false, curtain:true, temp:25, food:5}
  const scenes = {
    morning:{curtain:true, light:false, hall:false, dining:true, tv:false},
    away:{curtain:false, light:false, hall:false, dining:false, tv:false, ac:false},
    home:{curtain:true, light:true, hall:true, dining:false, tv:false},
    movie:{curtain:false, light:false, hall:false, dining:false, tv:true},
    dinner:{dining:true, hall:true, light:false, tv:false},
    sleep:{curtain:false, light:false, hall:false, dining:false, tv:false}
  }
  const state = {}
  const triggers = ['morning','evening','hot','arrival']
  const clamp = (n,min,max) => Math.max(min,Math.min(n,max))
  const valid = (n,min,max,fallback) => Number.isFinite(n) ? clamp(n,min,max) : fallback
  const round = n => Math.round(n*100)/100
  function normalized(key,value) {
    if (typeof key !== 'string' || !Object.hasOwn(devices,key)) return
    if (typeof devices[key] === 'boolean') return typeof value === 'boolean' ? value : undefined
    if (Number.isFinite(value)) return Math.round(key === 'food' ? clamp(value,0,5) : clamp(value,16,30))
  }
  function bill(day,kwh,water) {
    return {day, kwh:round(kwh), water:round(water), cost:round(.6*kwh+.004*water)}
  }
  function restore(data) {
    const raw = data && typeof data === 'object' ? data : {}
    for (const key of Object.keys(devices)) state[key] = normalized(key,raw[key]) ?? devices[key]
    state.rules = Array.isArray(raw.rules) ? raw.rules.slice(0,24).flatMap(rule => {
      if (!triggers.includes(rule?.when)) return []
      const value = normalized(rule.key,rule.value)
      return value === undefined ? [] : [{when:rule.when,key:rule.key,value}]
    }) : [{when:'arrival',key:'hall',value:true}]
    state.history = Array.isArray(raw.history) ? raw.history.slice(-7).filter(row =>
      Number.isSafeInteger(row?.day) && row.day>0 && Number.isFinite(row.kwh) && Number.isFinite(row.water)
    ).map(row=>bill(row.day,clamp(row.kwh,0,500),clamp(row.water,0,5000))) : []
    state.day = Math.floor(valid(raw.day,1,1e9,1))
    state.elapsed = valid(raw.elapsed,0,287.999999,0)
    state.kwh = valid(raw.kwh,0,500,0)
    state.water = valid(raw.water,0,5000,0)
    state.room = valid(raw.room,10,42,25)
    state.hot = state.room>=28 || (state.room>27 && raw.hot===true)
    state.minute = valid(raw.minute,0,1439,null)
    return state
  }
  function apply(key,value) {
    const next = normalized(key,value)
    if (next === undefined) return false
    state[key] = next
    game.save?.()
    return true
  }
  function scene(id) {
    if (typeof id !== 'string' || !Object.hasOwn(scenes,id)) return false
    Object.assign(state,scenes[id])
    game.save?.()
    return true
  }
  function event(when) {
    if (!triggers.includes(when)) return false
    let matched = false
    for (const rule of state.rules) {
      if (rule?.when !== when) continue
      const value = normalized(rule.key,rule.value)
      if (value === undefined) continue
      state[rule.key] = value
      matched = true
    }
    if (matched) game.save?.()
    return matched
  }
  function daylight() {
    const sky = game.weatherKind?.() ?? '晴'
    return ([.42,1,.26,0][game.phase] ?? 1) * (sky==='晴'?1:sky==='多云'?.64:.29)
  }
  function metrics() {
    const sun = daylight()
    const wet = /雨|雪|雾/.test(game.weatherKind?.())
    return {
      temp:Math.round(state.room*10)/10,
      humidity:Math.round(53 + (wet?18:0) - (state.ac?9:0) - sun*5),
      aqi:Math.round((wet?42:31) + (state.dining?5:0) + (state.ac?3:0)),
      lux:Math.round(sun*(state.curtain?730:42)+state.light*240+state.hall*35+state.tv*22+state.dining*58+3),
      ...bill(state.day,state.kwh,state.water)
    }
  }
  // A utility day counts 288 active seconds, matching the accelerated family clock.
  // Moving the schedule by hand can trigger rules but cannot generate extra bills.
  function tick(dt) {
    if (!Number.isFinite(dt) || dt<=0) return
    const minute = game.nowMin?.()
    if (Number.isFinite(minute) && minute !== state.minute) {
      const previous = state.minute
      state.minute = minute
      if (previous != null) {
        if (minute>=300 && minute<1020 && (previous<300 || previous>=1020)) event('morning')
        if (minute>=1020 && previous<1020) event('evening')
      }
    }
    let left = Math.min(dt,288*8)
    const ambient = ([21,28,22,15][game.season] ?? 23) + daylight()*(state.curtain?4:1)
    while (left>0) {
      const step = Math.min(left,288-state.elapsed,5)
      const demand = state.ac ? clamp(Math.abs(state.temp-state.room)/5,0,1) : 0
      const watts = 75+state.light*32+state.hall*9+state.dining*22+state.tv*110+state.ac*(180+980*demand)
      state.kwh += watts*step/12000
      state.water += step*240/288
      state.room += ((state.ac?state.temp:ambient)-state.room) * -Math.expm1(-step/(state.ac?12:55))
      state.elapsed += step
      left -= step
      if (state.elapsed>=288) {
        state.history.push(bill(state.day++,state.kwh,state.water))
        if (state.history.length>7) state.history.shift()
        state.elapsed = state.kwh = state.water = 0
        game.save?.()
      }
      if (state.room>=28 && !state.hot) {
        state.hot = true
        event('hot')
      } else if (state.room<=27) state.hot = false
    }
  }
  function drink() {
    state.water += .05
    game.save?.()
  }
  restore()
  game.smart16 = {state,apply,scene,event,metrics,restore,tick,drink}
}
