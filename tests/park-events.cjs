const assert=require('node:assert/strict')
// Park events: every event can be forced, every choice branch runs to its ending, props are cleaned up,
// coins are paid once per event per day, endings are remembered, and the random scheduler keeps its pacing.
module.exports=g=>{
 g.clock+=10
 g.arrive9('park')
 const E=g.parkEvents12,L=g.parkLayout12
 assert(E&&typeof g.parkEvent12==='function','park events add-on registered')
 const ids=g.parkEventList12
 assert(Array.isArray(ids)&&ids.length>=15,'at least 15 events, got '+ids?.length)
 for(const t of ['kitten','duckling','rabbit','balloon','key','hat','chimes','sign','lostkid','photo','riddle','sister'])assert(ids.includes(t),'event '+t)
 const root=()=>g.world.children.find(o=>o.name==='events12')
 assert(root(),'event props group in the park')
 const inside=(x,z)=>g.parkInside12(x,z)&&g.free(x,z)
 for(const id of ids){const [x,z]=E.defs[id].at;assert(inside(x,z),'meeting point reachable '+id+' '+[x,z])}
 // drive dialogs ourselves
 const show0=g.show,mem0=g.memory12
 let dlg=null,mems=[]
 g.show=(title,text,rows)=>{dlg={title,text,rows}}
 g.memory12=(...a)=>{mems.push(a)}
 const store=()=>g.data.park9.events12
 const tick=(sec=.2)=>{for(let t=0;t<sec;t+=.1){g.clock+=.1;E.tick()}}
 const pins0=g.pins.length,targets0=g.targets.length
 const at=(x,z)=>{g.moving=[];g.done=null;g.action='';g.cat.position.set(x,.08,z)}
 let maxTris=0
 const endings={},paid={}
 function run(id,prefix){
  dlg=null
  assert(g.parkEvent12(id),'force '+id)
  const c=E.cur(),choices=[],asks=[]
  assert.equal(c.id,id)
  for(let step=0;step<400&&E.cur()===c;step++){
   maxTris=Math.max(maxTris,E.tris())
   if(dlg){
    const d=dlg;dlg=null
    if(c.closing){d.rows[0][1]();continue}
    const k=choices.length<prefix.length?prefix[choices.length]:0
    asks.push(d.rows.length);choices.push(k)
    assert(d.rows.length>=1&&d.text.length>4,'dialog text '+id)
    d.rows[k][1]()
    continue
   }
   if(c.walk){
    const {x,z,label}=c.walk
    assert(inside(x,z),'walk target reachable '+id+' '+label+' '+[x,z])
    at(x,z)
    tick(.2)
    // carried and trailing props stay with Lion
    for(const f of c.follow)assert(Math.hypot(f.o.position.x-x,f.o.position.z-z)<2.5,'follower near Lion '+id)
    continue
   }
   tick(.3)
  }
  assert(c.closing||!c.alive,'event finished '+id+' path '+choices)
  tick(3.2)
  assert.equal(E.cur(),null,'event cleared '+id)
  assert.equal(root().children.length,0,'props removed '+id+' '+choices)
  assert.equal(g.pins.length,pins0,'pins removed '+id)
  assert.equal(g.targets.length,targets0,'targets removed '+id)
  return {choices,asks,end:c.ending}
 }
 function explore(id,prefix=[]){
  const cash=g.purse.cash,r=run(id,prefix)
  const gain=g.purse.cash-cash
  ;(endings[id]??=new Set()).add(r.end)
  if(gain){assert(!paid[id],'paid twice in one day '+id);paid[id]=gain;assert.equal(store().paid[id],g.day())}
  if(r.end!=='skip'&&r.end!=='timeout')assert.equal(store().end[id],r.end,'ending remembered '+id)
  for(let d=prefix.length;d<r.asks.length;d++)for(let k=1;k<r.asks[d];k++)explore(id,[...r.choices.slice(0,d),k])
 }
 // follow-ups need earlier endings; sister needs two finished events. Run them last.
 const order=[...ids.filter(i=>!['thanks','ducks','sister'].includes(i)),'thanks','ducks','sister']
 for(const id of order){
  if(id==='thanks')assert(E.defs.thanks.need(store()),'kitten ending unlocks the thank-you')
  explore(id)
 }
 let branching=0
 for(const id of ids){
  const real=[...endings[id]].filter(k=>k!=='skip'&&k!=='timeout')
  assert(real.length>=1,'event has an ending '+id)
  if(real.length>=2)branching++
 }
 assert(branching>=5,'branching events '+branching)
 for(const id of ['kitten','duckling','key','chimes','lostkid'])assert(paid[id]>0,'help reward '+id)
 assert(maxTris<=10000,'event triangle budget '+maxTris)
 // follow-up text depends on the earlier ending
 g.parkEvent12('thanks');at(...E.defs.thanks.at);tick(.3)
 assert(/花坛|纪念品店/.test(dlg.text),'thank-you references the kitten ending');dlg.rows[0][1]();tick(3.2)
 // special endings write memories; 姐姐 is the family's fourth member
 assert(mems.some(m=>m[0]===g.names[3]&&/铃铛/.test(m[1])),'sister memory')
 assert(mems.some(m=>/全家福/.test(m[1])),'photo memory')
 // a second day pays again
 const day0=g.day,cash=g.purse.cash
 g.day=()=>'2099-01-01'
 run('key',[0])
 assert.equal(g.purse.cash,cash+4,'new day pays again')
 g.day=day0
 // save shape
 const s=store()
 for(const k of ['seen','done','end','paid','log','recent'])assert(k in s,'events12.'+k)
 assert(s.log.length>0&&s.log.length<=24&&s.log.every(e=>ids.includes(e.id)&&typeof e.end==='string'&&e.day),'log entries')
 assert(JSON.parse(JSON.stringify(s)),'serialisable')
 // walking away from the meeting point times the event out quietly
 g.parkEvent12('sign');at(0,2);tick(80);assert(E.cur()===null||E.cur().closing,'meeting times out');tick(3.2);assert.equal(E.cur(),null)
 assert.equal(root().children.length,0)
 // a rebuild (scene change) drops the running event without leaking
 g.parkEvent12('balloon');g.clock+=10;g.arrive9('park');assert.equal(E.cur(),null,'rebuild clears the event')
 // closing a choice dialog with the x puts the meeting pin back; stepping away and back reopens the choice
 {
  const dlg0=g.dialog,fake={open:false,close(){this.open=false}}
  g.dialog=fake
  g.show=(title,text,rows)=>{dlg={title,text,rows};fake.open=true}
  dlg=null
  g.clock+=10;g.arrive9('park');g.dialog=fake
  E.visit().n=99 // no random event may start while this one is paused
  assert(g.parkEvent12('kitten'))
  const c=E.cur(),[x,z]=[c.walk.x,c.walk.z]
  at(x,z);tick(.2)
  assert(dlg&&c.phase==='ask','kitten asks')
  tick(.2);dlg=null;fake.close();tick(.3)
  assert(c.walk&&c.phase==='walk'&&!c.closing,'pin back after closing the dialog')
  assert(!dlg,'no instant reopen while Lion still stands on the pin')
  tick(25);assert(!c.closing,'no timeout while the pin waits')
  at(x+2,z);tick(.2);at(x,z);tick(.2)
  assert(dlg&&c.phase==='ask','walking back reopens the choice')
  // followers hide while Lion rides (his position is then a ride seat) and come back after
  fake.close();const d=dlg;dlg=null;d.rows[0][1]()
  assert(c.follow.length>0,'kitten trails Lion')
  g.action='ride9';g.cat.position.set(30,4,-29);tick(.2)
  assert(c.follow.every(f=>!f.o.visible),'followers hidden during a ride')
  at(x,z);tick(.2)
  assert(c.follow.every(f=>f.o.visible),'followers back after the ride')
  c.closing=g.clock;tick(3.2)
  assert(E.cur()===null,'paused event cleared')
  g.dialog=dlg0;dlg=null
  g.show=(title,text,rows)=>{dlg={title,text,rows}}
 }
 // random scheduler: nothing in the first 25 s, then at most five per visit, 45 s apart, never while busy
 g.show=show0
 g.clock+=10;g.arrive9('park')
 const opened=[]
 g.show=(title,text,rows)=>{opened.push(title);setTimeout0(rows)}
 const setTimeout0=rows=>{dlg=rows}
 at(0,-14+5.6)
 const starts=[]
 let last=null
 for(let t=0;t<900;t+=.5){
  g.clock+=.5;g.action='';g.done=null;g.moving=[]
  if(dlg){const r=dlg;dlg=null;r.at(-1)[1]()}
  E.tick()
  const c=E.cur()
  if(c&&c!==last){starts.push(g.clock-E.visit().t0);last=c}
 }
 assert(starts.length>=2&&starts.length<=5,'random events per visit '+starts.length)
 assert(starts[0]>=25,'first event after 25 s, got '+starts[0])
 for(let i=1;i<starts.length;i++)assert(starts[i]-starts[i-1]>=45,'cooldown '+starts)
 if(E.cur())E.cur().closing=g.clock;tick(.3)
 // busy: rides, dialogs, mini-games block a start
 g.clock+=10;g.arrive9('park');at(0,-8.4)
 g.action='ride9'
 for(let t=0;t<200;t+=.5){g.clock+=.5;E.tick()}
 assert.equal(E.cur(),null,'no event during a ride')
 g.action='';g.playing9={}
 for(let t=0;t<120;t+=.5){g.clock+=.5;E.tick()}
 assert.equal(E.cur(),null,'no event during a mini-game')
 g.playing9=null
 g.show=show0;g.memory12=mem0
 g.clock+=10;g.arrive9('park')
 console.log('Park events: '+ids.length+' events, '+branching+' branching, all choice paths, cleanup, rewards, memories, pacing passed (max '+maxTris+' tris)')
}
