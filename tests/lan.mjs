import {host} from '../lan.mjs'
import assert from 'node:assert/strict'
const {server,room}=host('<title>test</title>')
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const origin='http://127.0.0.1:'+server.address().port
const url=origin+room
const send=(ch,scene='1')=>fetch(url+'pose',{method:'POST',headers:{origin,'Content-Type':'application/json'},body:JSON.stringify({id:ch.repeat(32),scene,pose:[1,2,3,4],wave:true})})
try{
  assert.equal((await fetch(origin)).status,404)
  assert.match(await (await fetch(url)).text(),/twogether-local/)
  assert.equal(await (await send('a')).json(),null)
  const other=await(await send('b')).json()
  assert.deepEqual(other.pose,[1,2,3,4])
  assert(other.wave && !other.id)
  assert.equal((await send('c')).status,409)
  assert.equal((await send('a','bad')).status,400)
  assert.equal((await send('b','7:fruit')).status,200)
  console.log('LAN room two-client exchange and limits passed')
}finally{server.close()}
