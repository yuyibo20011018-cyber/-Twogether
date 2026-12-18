import assert from 'node:assert/strict'
import { registerSmart } from '../src/state/smart.js'

function household(saved, clock = () => 720) {
  const game = {
    data: {food: 82, water: 75},
    season: 1, phase: 1, weatherKind: () => '晴',
    nowMin: clock,
    save() { return true }
  }
  registerSmart(game)
  const api = game.smart16
  game.data.smart16 = api.state
  api.restore(saved)
  assert.equal(game.data.smart16, api.state, 'restore must preserve the live save reference')
  return api
}

const a = household()
const state = a.state
for (const [id, targets] of Object.entries({
  morning: {curtain: true},
  away: {light: false, hall: false, dining: false, tv: false, ac: false},
  home: {hall: true, light: true},
  movie: {curtain: false, tv: true, light: false},
  dinner: {dining: true, tv: false},
  sleep: {light: false, hall: false, dining: false, tv: false, curtain: false}
})) {
  for (const [key, value] of Object.entries(targets)) a.apply(key, !value)
  assert.equal(a.scene(id), true, id)
  for (const [key, value] of Object.entries(targets)) assert.equal(state[key], value, id + '/' + key)
}
assert.equal(a.scene('unknown'), false)
assert.equal(a.apply('history', true), false)
assert.equal(a.apply('__proto__', true), false)
for (const [key, lo, hi] of [['temp',16,30], ['food',0,5]]) {
  a.apply(key, -2)
  assert.equal(state[key], lo)
  a.apply(key, 100)
  assert.equal(state[key], hi)
}
a.apply('hall', false)
a.event('arrival')
assert.equal(state.hall, true)
state.rules = [{when: 'arrival', key: 'tv', value: true}]
a.apply('tv', false)
a.apply('hall', false)
const restored = household(JSON.parse(JSON.stringify(state)))
restored.event('arrival')
assert.equal(restored.state.tv, true)
assert.equal(restored.state.hall, false, 'custom rules replace the arrival preset')
assert.equal(state.tv, false, 'separate households must not share devices')

const bad = household({tv: 'yes', rules: [null, {when:'arrival', key:'history', value:true}],
  history: [null, {day:-1}], room: NaN, kwh: Infinity})
assert.equal(bad.state.tv, false)
assert.deepEqual(bad.state.history, [])
assert.deepEqual(bad.state.rules, [])
assert(Number.isFinite(bad.metrics().temp))
assert.equal(bad.metrics().kwh, 0)

let minute = 299
const timed = household({curtain:false, rules:[
  {when:'morning', key:'curtain', value:true},
  {when:'evening', key:'dining', value:true},
  {when:'hot', key:'ac', value:true}
]}, () => minute)
timed.tick(.1)
const dark = timed.metrics().lux
minute = 300
timed.tick(.1)
assert(timed.metrics().lux > dark)
timed.apply('curtain', false)
minute = 305
timed.tick(.1)
assert.equal(timed.state.curtain, false, 'morning rule should not undo manual changes')
minute = 1020
timed.tick(.1)
assert.equal(timed.state.dining, true)
timed.apply('curtain', true)
timed.tick(42)
assert.equal(timed.state.ac, true)
timed.apply('temp', 16)
timed.tick(40)
assert(timed.metrics().temp <= 20)
assert.equal(timed.state.history.length, 0, 'changing the schedule cannot create a day of bills')

const meter = household()
meter.apply('ac', true)
meter.apply('light', true)
const initial = meter.metrics()
meter.tick(0)
assert.deepEqual(meter.metrics(), initial)
function advance(seconds) {
  for (let i = 0; i < seconds * 5; i++) meter.tick(.2)
}
advance(60)
const sample = meter.metrics()
for (const key of ['temp','humidity','aqi','lux','kwh','water','cost']) {
  assert(Number.isFinite(sample[key]), key)
}
assert(sample.kwh > initial.kwh)
assert(sample.cost > initial.cost)
advance(288 * 8)
assert.equal(meter.state.history.length, 7)
assert.equal(new Set(meter.state.history.map(row => row.day)).size, 7)
for (const row of meter.state.history) {
  for (const key of ['kwh','water','cost']) assert(Number.isFinite(row[key]) && row[key] >= 0)
}
const reload = household(JSON.parse(JSON.stringify(meter.state)))
assert.deepEqual(reload.state.history, meter.state.history)
console.log('Smart home: six scenes, controls, automation, save isolation and seven-day metering passed')
