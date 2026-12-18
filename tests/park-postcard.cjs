const assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path')
// 「寄自风铃乐园」 postcards: purchase, stamp, message, re-view, old saves, hand-off.
// Black-box regression from the spec of game.parkCard12. Every block runs even if an earlier one fails;
// failures are collected and reported together at the end so one bug does not hide the others.
module.exports=g=>{
 const run=(sec,step=.1)=>{for(let t=0;t<sec;t+=step){g.clock+=step;for(const f of [...g.motions])f()}}
 // ── snapshot everything this file may touch, restored in the final block ──
 const had={
  cash:g.purse.cash,plog:[...(g.purse.log||[])],park9:JSON.stringify(g.data.park9??null),
  share:Object.hasOwn(g,'shareParkCard18'),shareFn:g.shareParkCard18,phase:g.data.phase,
  shop:g.shop7,level:g.level,data:g.data,show:g.show,cash19:g.cash19,create:document.createElement
 }
 const LS=globalThis.localStorage,HOMES='twogether.homes.v1',homes0=LS&&LS[HOMES],touched=[]
 const ls0={set:LS&&LS.setItem,rm:LS&&LS.removeItem}
 if(LS){LS.setItem=function(k,v){touched.push(String(k));return ls0.set.call(this,k,v)};LS.removeItem=function(k){touched.push(String(k));return ls0.rm?.call(this,k)}}
 const shows=[]
 g.show=function(t,m,o,i){shows.push({t:String(t),m:String(m),n:(o||[]).length});return had.show.call(this,t,m,o,i)}

 const fails=[],passed=[]
 const block=(name,fn)=>{try{fn();passed.push(name)}catch(e){fails.push(name+' (line '+((String(e&&e.stack).match(/park-postcard\.cjs:(\d+)/)||[])[1]||'?')+'): '+String(e&&e.message||e).replace(/\s+/g,' ').slice(0,600))}}
 const J=x=>JSON.stringify(x)
 const day=g.day()
 const BASE={stamps:['carousel','kite'],best:7,tickets11:['kite'],future99:{keep:1},
  bag12:{log:[{id:'icecream',item:'樱花草莓',day:'2026-08-01'}],owned:{hat:true},day,today:{icecream:1}}}
 const setPark=v=>{if(v===undefined)delete g.data.park9;else g.data.park9=JSON.parse(J(v))}
 const others=()=>{const p=g.data.park9||{},b=p.bag12&&typeof p.bag12==='object'?p.bag12:{}
  return J({stamps:p.stamps,best:p.best,tickets11:p.tickets11,future99:p.future99,owned:b.owned,log:b.log})}
 const fresh=(cash=50)=>{setPark(BASE);g.purse.cash=cash;P.close()}
 const loneSur=/[\ud800-\udbff](?![\udc00-\udfff])|(?<![\ud800-\udbff])[\udc00-\udfff]/
 const cps=s=>Array.from(s).length
 // fake-DOM helpers: the dialog section is one persistent stub, so diff its children around each call
 const SEC=()=>g.$('section')
 const walk=(list,out=[])=>{for(const e of list||[]){if(!e||typeof e!=='object')continue;out.push(e);if(Array.isArray(e.children))walk(e.children,out)}return out}
 const step=fn=>{const s=SEC(),n=s.children.length,k=shows.length,r=fn();const kids=s.children.slice(n);return {r,kids,all:walk(kids),shows:shows.slice(k)}}
 const btns=kids=>kids.filter(e=>e&&Object.hasOwn(e,'onclick')&&typeof e.innerHTML==='string')
 const btn=(kids,pre)=>btns(kids).find(b=>b.innerHTML.startsWith(pre))
 const labels=kids=>btns(kids).map(b=>b.innerHTML)
 // spy on charges
 let charges=[]
 // records only charges the purse accepted
 const spy=function(sum,reason){const ok=had.cash19.call(this,sum,reason);if(ok)charges.push(sum);return ok}
 g.cash19=spy

 // ── 0. module present, in the park ──
 g.shop7=null;g.arrive9('park');run(.1)
 assert.equal(g.shop7,'park','entered the park')
 assert(g.parkLife12,'park life add-on present in the park')
 const P=g.parkCard12
 assert(P&&typeof P==='object','postcard module registered')

 block('constants',()=>{
  assert.equal(J(P.SCENES),J(['tower','lake','fireworks']))
  assert.equal(J(P.NAMES),J({tower:'昼间钟塔',lake:'月牙湖晚霞',fireworks:'夜场烟花'}))
  assert.equal(P.PRICE,2);assert.equal(P.MAX,60)
  for(const k of ['store','card','list','clean','buy','stamp','write','send','art','open','preview','confirm','view','close','ui'])
   assert.equal(typeof P[k],'function','parkCard12.'+k)
 })

 // ── 1. old / damaged saves read as "no cards", never crash, never touch other park9 fields ──
 block('old saves',()=>{
  const cases=[
   ['no park9',undefined],
   ['park9 without bag12',{stamps:['a'],best:3,tickets11:['x']}],
   ['bag12 null',{...BASE,bag12:null}],
   ['bag12 without cards12',BASE],
   ...[null,[],'tower',5,true,[{tower:1}]].map(v=>['cards12 '+J(v),{...BASE,bag12:{...BASE.bag12,cards12:v}}]),
   ['entries malformed',{...BASE,bag12:{...BASE.bag12,cards12:{tower:'yes',lake:[],fireworks:null}}}],
   ['proto/constructor keys',{...BASE,bag12:{...BASE.bag12,cards12:JSON.parse('{"__proto__":{"tower":{"day":"x"}},"constructor":{"day":"x"},"castle":{"day":"x"}}')}}]
  ]
  for(const [name,v] of cases){
   setPark(v);g.purse.cash=50;charges=[]
   const before=JSON.parse(others())
   let r
   try{r={list:J(P.list()),cards:P.SCENES.map(s=>P.card(s)),store:P.store()}}catch(e){throw Error(name+' crashed: '+e.message)}
   assert.equal(r.list,'[]',name+' list')
   assert(r.cards.every(c=>c===null),name+' card() not null')
   assert(r.store&&typeof r.store==='object'&&!Array.isArray(r.store),name+' store() not an object')
   for(const bad of ['__proto__','constructor','castle','toString'])assert.equal(P.card(bad),null,name+' card('+bad+')')
   assert(P.open(),name+' open');P.close()
   const after=JSON.parse(others())
   for(const k in before)assert.equal(J(after[k]),J(before[k]),name+' changed park9 field '+k)
   assert.equal(charges.length,0,name+' charged on read')
   // still buyable after reading the damaged save
   assert.equal(P.buy('tower'),'ok',name+' buy after migration')
   assert.equal(J(P.list()),'["tower"]',name+' list after buy')
   assert.equal(Object.getPrototypeOf(P.store()),Object.prototype,name+' store prototype')
  }
 })

 // a damaged bag12 (a primitive or an array instead of an object) must read as "no cards", not crash,
 // and must not swallow a card the player has just paid for on the next save/load
 block('damaged bag12',()=>{
  const bad=[]
  for(const v of ['x',7,true]){
   setPark({...BASE,bag12:v});g.purse.cash=50;charges=[]
   try{
    const r=J(P.list())+P.card('tower')
    if(r!=='[]null')bad.push('bag12='+J(v)+' reads '+r)
    const b=P.buy('tower')
    if(b==='ok'&&!JSON.parse(J(g.data.park9))?.bag12?.cards12?.tower)bad.push('bag12='+J(v)+' paid card not saved')
   }catch(e){bad.push('bag12='+J(v)+' crashed: '+e.message.slice(0,60))}
  }
  setPark({...BASE,bag12:[]});g.purse.cash=50
  try{
   if(P.buy('lake')==='ok'){g.data.park9=JSON.parse(J(g.data.park9));if(!P.card('lake'))bad.push('bag12=[] card paid for (cash '+g.purse.cash+') vanished after save/load')}
  }catch(e){bad.push('bag12=[] crashed: '+e.message.slice(0,60))}
  assert(!bad.length,bad.join('; '))
 })

 // ── 2. buy(): exact charge, owned, broke, bad, re-entrancy ──
 block('buy',()=>{
  fresh(50);charges=[]
  for(const bad of ['__proto__','constructor','castle',undefined,null,'',0,'TOWER',' tower','tower ',{},['tower'],'toString','hasOwnProperty',new String('tower')]){
   assert.equal(P.buy(bad),'bad','buy('+(typeof bad==='string'?bad:typeof bad)+')')
  }
  assert.equal(charges.length,0,'bad scenes charged');assert.equal(g.purse.cash,50)
  assert.equal(J(P.store()),'{}','bad scenes wrote to store')
  assert.equal(Object.getPrototypeOf(P.store()),Object.prototype,'prototype pollution of cards12')
  assert.equal(({}).day,undefined,'Object.prototype polluted')
  const plog=g.purse.log.length
  assert.equal(P.buy('tower'),'ok')
  assert.equal(J(charges),'[-2]','one charge of exactly PRICE');assert.equal(g.purse.cash,48)
  assert.equal(g.purse.log.length,Math.min(30,plog+1),'one purse log line')
  const c=P.card('tower')
  assert.equal(J(c),J({day,stamp:false,text:'',kept:false}),'new card entry')
  assert.strictEqual(P.store().tower,c,'store() is the live cards12 object')
  assert.strictEqual(g.data.park9.bag12.cards12,P.store(),'cards12 lives in park9.bag12')
  assert.equal(P.buy('tower'),'owned');assert.equal(g.purse.cash,48);assert.equal(charges.length,1,'owned is free')
  // existing park9 data survives a purchase; older log entries are kept in order
  const p=g.data.park9
  assert.equal(J([p.stamps,p.best,p.tickets11,p.future99,p.bag12.owned]),J([BASE.stamps,BASE.best,BASE.tickets11,BASE.future99,BASE.bag12.owned]),'park9 fields changed by buy')
  assert.equal(J(p.bag12.log.slice(-1)),J(BASE.bag12.log),'old souvenir log entry lost')
  // broke: no charge, no card
  for(const cash of [1,0]){
   g.purse.cash=cash;charges=[]
   assert.equal(P.buy('lake'),'broke','broke at '+cash)
   assert.equal(g.purse.cash,cash);assert.equal(P.card('lake'),null);assert.equal(charges.length,0,'broke charged')
  }
  g.purse.cash=2;assert.equal(P.buy('lake'),'ok','exactly PRICE coins is enough');assert.equal(g.purse.cash,0)
  assert.equal(P.buy('lake'),'owned','owned at zero cash')
  assert.equal(J(P.list()),'["tower","lake"]')
 })

 block('buy re-entrancy',()=>{
  fresh(50);charges=[]
  const inner=[]
  g.cash19=function(sum,reason){inner.push(P.buy('fireworks'),P.buy('lake'),P.confirm('fireworks'));return spy.call(this,sum,reason)}
  let r;try{r=P.buy('fireworks')}finally{g.cash19=spy}
  assert.equal(r,'ok')
  assert.equal(J(inner.slice(0,2)),'["busy","busy"]','nested buy while paying')
  assert(['busy','stale'].includes(inner[2]),'nested confirm while paying -> '+inner[2])
  assert.equal(J(charges),'[-2]','one charge only');assert.equal(g.purse.cash,48)
  assert.equal(J(P.list()),'["fireworks"]')
  // a throwing purse must not leave the module stuck in "busy" or create a card
  g.cash19=()=>{throw Error('purse offline')}
  try{P.buy('lake')}catch{}
  g.cash19=spy
  assert.equal(P.card('lake'),null,'card created although the charge threw');assert.equal(g.purse.cash,48)
  assert.equal(P.buy('lake'),'ok','buy stuck after a throwing cash19')
  assert.equal(g.purse.cash,46)
 })

 // ── 3. UI flow: gallery → confirm → card; cancel, stale, double click, broke ──
 block('ui flow',()=>{
  fresh(20);charges=[]
  assert.equal(J(P.ui()),J({step:null,scene:null}),'closed ui')
  let s=step(()=>P.open())
  assert.equal(s.r,true);assert.equal(J(P.ui()),J({step:'gallery',scene:null}))
  const picks=s.all.filter(e=>String(e.className).startsWith('pc12-pick'))
  assert.equal(picks.length,3,'three faces in the gallery')
  assert.equal(charges.length,0,'open charged')
  // clicking a face opens the confirm step, not a purchase
  picks[1].onclick()
  assert.equal(J(P.ui()),J({step:'confirm',scene:'lake'}),'face click -> confirm');assert.equal(charges.length,0)
  // cancel with close(), then a late confirm is stale
  P.close();assert.equal(J(P.ui()),J({step:null,scene:null}))
  assert.equal(P.confirm('lake'),'stale','confirm after close');assert.equal(charges.length,0)
  // cancel with open() from the confirm step
  s=step(()=>P.preview('lake'))
  assert.equal(s.r,true);assert.equal(J(P.ui()),J({step:'confirm',scene:'lake'}))
  assert(btn(s.kids,'确认购买'),'确认购买 button; got '+J(labels(s.kids)))
  assert.equal(charges.length,0,'preview charged')
  P.open();assert.equal(P.ui().step,'gallery')
  assert.equal(P.confirm('lake'),'stale','confirm after back to gallery');assert.equal(charges.length,0)
  // confirm for a scene other than the one shown
  P.preview('lake')
  assert.equal(P.confirm('tower'),'stale','confirm of another scene');assert.equal(P.card('tower'),null)
  assert.equal(P.confirm('castle'),P.confirm('castle'),'confirm(castle) is stable')
  assert(['stale','bad'].includes(P.confirm('castle')),'confirm(castle)');assert.equal(charges.length,0)
  // ui() is a copy: editing it cannot redirect confirm
  const u=P.ui();u.scene='fireworks';u.step='confirm'
  assert.equal(P.ui().scene,'lake','ui() leaked internal state')
  assert.equal(P.confirm('fireworks'),'stale','confirm via edited ui() copy');assert.equal(charges.length,0)
  // double click of the real button charges once
  s=step(()=>P.preview('lake'))
  const b=btn(s.kids,'确认购买')
  b.onclick();b.onclick()
  assert.equal(J(charges),'[-2]','double click charged '+J(charges));assert.equal(g.purse.cash,18)
  assert.equal(J(P.ui()),J({step:'card',scene:'lake'}),'after buying -> card view')
  assert.equal(P.confirm('lake'),'owned','third confirm');assert.equal(charges.length,1)
  // preview/view of an owned card is a free card view
  assert.equal(P.preview('lake'),true);assert.equal(J(P.ui()),J({step:'card',scene:'lake'}))
  for(let i=0;i<5;i++)P.view('lake')
  assert.equal(charges.length,1,'re-view charged')
  // view of an unowned card goes to the confirm step without charging
  P.view('tower');assert.equal(J(P.ui()),J({step:'confirm',scene:'tower'}));assert.equal(charges.length,1)
  // invalid scenes
  for(const bad of ['__proto__','constructor','castle',undefined]){
   assert(!P.preview(bad),'preview('+bad+')');assert(!P.view(bad),'view('+bad+')')
  }
  assert.equal(charges.length,1)
  // broke path: a broke dialog, no charge, no card
  g.purse.cash=1;P.preview('fireworks')
  assert.equal(P.confirm('fireworks'),'broke');assert.equal(J(P.ui()),J({step:'broke',scene:'fireworks'}))
  assert.equal(g.purse.cash,1);assert.equal(P.card('fireworks'),null);assert.equal(charges.length,1)
  assert(['broke','stale'].includes(P.confirm('fireworks')),'second confirm while broke');assert.equal(P.card('fireworks'),null);assert.equal(g.purse.cash,1)
  P.close();assert.equal(J(P.ui()),J({step:null,scene:null}))
 })

 // ── 4. clean(): one line, ≤60 code points, no control/format/bidi, HTML kept as text, never throws ──
 block('clean basics',()=>{
  const C=P.clean
  assert.equal(C('hello'),'hello')
  assert.equal(C('  a \n\t b\0c\u202ed\u200be\r\nf  '),'a b c d e f')
  assert.equal(C('x'.repeat(100)),'x'.repeat(60))
  assert.equal(C('😺'.repeat(70)),'😺'.repeat(60),'emoji counted as one code point')
  assert.equal(C('a'.repeat(59)+'😺😺'),'a'.repeat(59)+'😺','cut at 60 code points')
  assert(!loneSur.test(C('a'.repeat(59)+'😺😺')),'lone surrogate after cut')
  assert.equal(C('<img src=x onerror=alert(1)>'),'<img src=x onerror=alert(1)>','HTML kept verbatim')
  assert.equal(C('&lt;b&gt;'),'&lt;b&gt;','entities kept verbatim')
  assert.equal(C(42),'42');assert.equal(C(null),'');assert.equal(C(undefined),'');assert.equal(C(''),'')
  assert.equal(C('   '),'','whitespace only')
  assert.equal(C(' '.repeat(5)+'y'.repeat(60)+'  '),'y'.repeat(60),'trim before counting')
 })
 block('clean format chars',()=>{
  // every Unicode control (Cc), format (Cf, includes bidi controls) and line/paragraph separator
  const bad=['\u0000','\u0007','\u001b','\u007f','\u0085','\u009f','\u00ad','\u061c','\u180e','\u200b','\u200c','\u200d','\u200e','\u200f',
   '\u2028','\u2029','\u202a','\u202b','\u202c','\u202d','\u202e','\u2060','\u2066','\u2067','\u2068','\u2069','\ufeff','\ufff9',
   '\u0600','\u06dd','\u070f','\u{110bd}','\u{1d173}','\u{e0001}','\u{e0041}','\u{e007f}']
  const left=[]
  for(const ch of bad){
   const out=P.clean('a'+ch+'b')
   if(out!=='a b')left.push('U+'+ch.codePointAt(0).toString(16).toUpperCase())
  }
  assert(!left.length,'format/control chars not replaced by a space: '+left.join(','))
  assert(!/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u.test(P.clean(bad.join('x'))),'Cc/Cf left in output')
 })
 block('clean never throws',()=>{
  const odd=[['{}',{}],['[1,2]',[1,2]],['Object.create(null)',Object.create(null)],['{toString(){throw}}',{toString(){throw Error('boom')}}],
   ['Symbol',Symbol('s')],['10n',10n],['function',()=>1],['NaN',NaN],['Date',new Date(0)],['{toString:null,valueOf:null}',{toString:null,valueOf:null}]]
  const bad=[]
  for(const [k,v] of odd){
   let out
   try{out=P.clean(v)}catch(e){bad.push(k+' threw '+e.constructor.name);continue}
   if(typeof out!=='string'||cps(out)>60||/[\p{Cc}\p{Cf}]/u.test(out)||out!==out.trim())bad.push(k+' bad output')
  }
  assert(!bad.length,'clean(): '+bad.join(', '))
 })
 block('clean fuzz',()=>{
  let seed=18
  const rnd=n=>(seed=Math.imul(seed,1103515245)+12345>>>0)%n
  const pool=['a','风','铃',' ','\n','\t','\u202e','\u200b','\u00a0','\u3000','😺','👩\u200d👩\u200d👧','<','>','&','"',"'",'\ufe0f','\u0301','\ud83d','\udc31']
  for(let i=0;i<400;i++){
   let s='';for(let k=rnd(140);k-->0;)s+=pool[rnd(pool.length)]
   const o=P.clean(s)
   assert.equal(typeof o,'string')
   assert(cps(o)<=60,'fuzz '+i+' too long '+cps(o))
   assert(!/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u.test(o),'fuzz '+i+' control/format left')
   assert(o===o.trim()&&!/\s\s/.test(o),'fuzz '+i+' whitespace not collapsed')
   assert.equal(P.clean(o),o,'fuzz '+i+' clean not idempotent')
  }
 })

 // ── 5. stamp / write / art ──
 block('stamp write art',()=>{
  fresh(20)
  assert.equal(P.stamp('tower'),false,'stamp unowned');assert.equal(P.write('tower','hi'),null,'write unowned')
  assert.equal(P.card('tower'),null,'stamp/write created a card');assert.equal(J(P.store()),'{}')
  for(const bad of ['__proto__','constructor','castle',undefined]){assert.equal(P.stamp(bad),false);assert.equal(P.write(bad,'x'),null)}
  P.buy('tower')
  const plain=P.art('tower',{stamp:false})
  assert.equal(P.stamp('tower'),true);assert.equal(P.card('tower').stamp,true)
  assert.equal(P.stamp('tower'),true,'stamp idempotent');assert.equal(P.card('tower').stamp,true)
  const stamped=P.art('tower',{stamp:true})
  for(const [k,a] of [['plain',plain],['stamped',stamped]]){
   assert.equal(typeof a,'string');assert(/^\s*<svg[\s>]/.test(a)&&/<\/svg>\s*$/.test(a),k+' art is one svg')
   assert(!/<script|<foreignObject|\son\w+\s*=|javascript:/i.test(a),k+' art has active content')
  }
  assert.notEqual(stamped,plain,'stamped art differs from unstamped')
  for(const s of P.SCENES)assert.equal(typeof P.art(s),'string')
  assert.notEqual(P.art('tower'),P.art('lake'));assert.notEqual(P.art('lake'),P.art('fireworks'))
  for(const bad of ['__proto__','castle',undefined,null])assert.equal(typeof P.art(bad,{stamp:true}),'string','art('+bad+')')
  // text: cleaned, stored, never inside the svg
  const html='<img src=x onerror=alert(1)> QZ\u202eX\n'
  assert.equal(P.write('tower',html),'<img src=x onerror=alert(1)> QZ X')
  assert.equal(P.card('tower').text,'<img src=x onerror=alert(1)> QZ X')
  assert.equal(P.write('tower','😺'.repeat(80)),'😺'.repeat(60))
  assert.equal(P.write('tower',html),'<img src=x onerror=alert(1)> QZ X')
  for(const s of P.SCENES)for(const st of [true,false]){const a=P.art(s,{stamp:st});assert(!a.includes('QZ')&&!a.includes('onerror'),'user text inside svg')}
  let threw='';for(const [k,v] of [['12',12],['null',null],['{}',{}],['Object.create(null)',Object.create(null)]]){try{const r=P.write('tower',v);assert.equal(typeof r,'string')}catch(e){threw+=k+' '}}
  P.write('tower',html)
  assert(!threw,'write() threw for non-string text: '+threw)
 })

 block('card view DOM',()=>{
  // card view: text via textContent only, svg via innerHTML, input limited to 60 code points
  fresh(20);P.buy('tower');P.stamp('tower')
  const html='<img src=x onerror=alert(1)> QZ'
  P.write('tower',html)
  const s=step(()=>P.view('tower'))
  assert.equal(s.r,true);assert.equal(J(P.ui()),J({step:'card',scene:'tower'}))
  const line=s.all.find(e=>String(e.className)==='pc12-line')
  assert(line,'message line element')
  assert.equal(line.textContent,html,'message shown as text')
  for(const e of s.all)if(typeof e.innerHTML==='string')assert(!e.innerHTML.includes('onerror')&&!e.innerHTML.includes('QZ'),'user text in innerHTML')
  const box=s.all.find(e=>String(e.className).startsWith('pc12-card')&&typeof e.innerHTML==='string')
  assert(box&&box.innerHTML===P.art('tower',{stamp:true}),'card view shows the stamped art')
  const input=s.all.find(e=>e.type==='text'&&Object.hasOwn(e,'oninput'))
  assert(input,'message input');assert.equal(input.value,html,'input prefilled with stored text')
  input.value='😺'.repeat(70);input.oninput()
  assert.equal(cps(input.value),60,'input trimmed to 60');assert(!loneSur.test(input.value),'input split an emoji')
  // 保存留言 writes the cleaned input
  input.value='  line1\nline2\u202e  ';btn(s.kids,'保存留言').onclick()
  assert.equal(P.card('tower').text,'line1 line2','保存留言 stores cleaned text')
  // the stamp button on an unstamped card stamps it
  P.buy('lake');const s2=step(()=>P.view('lake'))
  const sb=btn(s2.kids,'盖风铃章');assert(sb,'盖风铃章 button; got '+J(labels(s2.kids)))
  sb.onclick();assert.equal(P.card('lake').stamp,true,'stamp button')
 })

 // ── 6. send(): hand-off gets exactly {scene,text}; no mailbox means 已收藏, never 已送达 ──
 block('send',()=>{
  fresh(20);delete g.shareParkCard18
  const warn=console.warn;console.warn=()=>{}
  try{
  assert.equal(P.send('tower'),null,'send unowned')
  for(const bad of ['__proto__','castle',undefined])assert.equal(P.send(bad),null)
  P.buy('tower');P.buy('lake')
  assert.equal(P.send('tower'),'kept','no mailbox');assert.equal(P.card('tower').kept,true)
  const calls=[]
  const rec=ret=>function(...a){calls.push(a);if(ret instanceof Error)throw ret;return typeof ret==='function'?ret():ret}
  const expectArg=(scene,text)=>{
   const a=calls.at(-1)
   assert.equal(a.length,1,'shareParkCard18 got '+a.length+' args')
   const o=a[0]
   assert(o&&typeof o==='object'&&!Array.isArray(o),'arg is an object')
   assert.equal(J(Object.keys(o).sort()),'["scene","text"]','arg keys '+J(Object.keys(o)))
   assert.equal(Object.getOwnPropertySymbols(o).length,0,'symbol keys on arg')
   assert.equal(Object.getPrototypeOf(o),Object.prototype,'arg prototype')
   assert.equal(o.scene,scene);assert.equal(o.text,text)
   assert.notStrictEqual(o,P.card(scene),'arg is the live card')
   assert(!/svg|<path|day|stamp|kept|park9|lionFamily|twogether/.test(J(o).replace(text,'')),'extra data in arg '+J(o).slice(0,80))
  }
  // dirty stored text (tampered save) is cleaned on the way out
  P.card('lake').text='hi\u202e there\n'+'z'.repeat(80)
  const want=P.clean(P.card('lake').text)
  for(const [ret,res] of [[true,'handed'],[undefined,'handed'],[0,'handed'],['ok','handed'],[false,'kept'],[null,'kept'],[Error('mailbox down'),'kept']]){
   g.shareParkCard18=rec(ret)
   let r;try{r=P.send('lake')}catch(e){throw Error('send threw when share returned/threw '+String(ret))}
   assert.equal(r,res,'share returns '+String(ret))
   expectArg('lake',want)
   assert.equal(P.card('lake').kept,true)
  }
  // an async mailbox that later fails is "handed"; its rejection must be caught (no unhandled rejection).
  // A thenable that rejects synchronously keeps the check deterministic.
  let caught=0
  g.shareParkCard18=rec(()=>({then(ok,no){if(typeof no==='function'){caught++;no(Error('later'))}}}))
  assert.equal(P.send('lake'),'handed','async mailbox')
  assert.equal(caught,1,'rejection of an async mailbox not handled')
  // fresh object every time; mutating it does not touch the save
  g.shareParkCard18=rec(true);P.send('lake');P.send('lake')
  const [a1,a2]=calls.slice(-2).map(c=>c[0])
  assert.notStrictEqual(a1,a2,'arg object reused')
  a1.text='hacked';a1.scene='castle';a1.svg='<svg/>'
  assert.equal(P.card('lake').text.startsWith('hi'),true,'mutating the arg changed the card')
  assert.equal(J(P.list()),'["tower","lake"]')
  // the share function never runs for unowned cards
  const n=calls.length;P.send('fireworks');assert.equal(calls.length,n,'share called for an unowned card')
  // a non-function shareParkCard18 is treated as absent
  for(const v of [true,'yes',{},null]){g.shareParkCard18=v;assert.equal(P.send('tower'),'kept','share='+J(v))}
  }finally{console.warn=warn;delete g.shareParkCard18}
 })

 block('send UI labels',()=>{
  fresh(20);delete g.shareParkCard18
  P.buy('tower')
  let s=step(()=>P.view('tower'))
  const L=labels(s.kids)
  assert(L.some(l=>l.includes('收藏')),'收藏 button; got '+J(L))
  assert(!L.some(l=>/已送达|送达|寄出|信箱/.test(l)),'mailbox wording without a mailbox: '+J(L))
  const keep=btns(s.kids).find(b=>b.innerHTML.includes('收藏'))
  s=step(()=>keep.onclick())
  const msg=s.shows.map(x=>x.t+'|'+x.m).join(' ')
  assert(msg.includes('已收藏'),'收藏 result says 已收藏: '+msg.slice(0,80))
  assert(!/已送达|送达/.test(msg),'says 已送达 without a mailbox')
  assert.equal(P.card('tower').kept,true)
  // with a mailbox: the keep button writes the input first, then hands over {scene,text}
  const got=[];g.shareParkCard18=(...a)=>{got.push(a);return true}
  s=step(()=>P.view('tower'))
  const input=s.all.find(e=>e.type==='text'&&Object.hasOwn(e,'oninput'))
  input.value=' 下次\n一起来 <b>! ';
  const mb=btns(s.kids).find(b=>b.innerHTML.includes('收藏'))
  mb.onclick()
  assert.equal(got.length,1,'mailbox called once');assert.equal(got[0].length,1)
  assert.equal(J(got[0][0]),J({scene:'tower',text:'下次 一起来 <b>!'}),'mailbox payload')
  assert.equal(P.card('tower').text,'下次 一起来 <b>!')
  delete g.shareParkCard18
 })

 block('bundle has no 已送达',()=>{
  const html=fs.readFileSync(path.join(__dirname,'..','dist','index.html'),'utf8')
  const a=html.indexOf('function registerParkPostcard(game)')
  assert(a>=0,'postcard module in the bundle')
  let b=html.indexOf('\nfunction register',a+10);if(b<0)b=html.indexOf('const game = {}',a)
  const src=html.slice(a,b>a?b:a+40000)
  assert(src.includes('parkCard12'),'module source found')
  assert(!src.includes('已送达'),'module source says 已送达')
 })

 // ── 7. persistence: save/load round trip, leave and re-enter the park ──
 block('persistence',()=>{
  fresh(20);delete g.shareParkCard18
  P.buy('tower');P.buy('lake');P.stamp('tower');P.write('tower','你好 😺 <i>');P.send('lake')
  const snap=J(P.store())
  // every change is already in the game's own save (no explicit save call needed)
  const stored=JSON.parse(g.store19.lionFamily8)
  assert.equal(J(stored.park9.bag12.cards12),snap,'cards in the saved game')
  assert.equal(J([stored.park9.stamps,stored.park9.best,stored.park9.tickets11,stored.park9.bag12.owned]),J([BASE.stamps,BASE.best,BASE.tickets11,BASE.bag12.owned]))
  // load: a fresh data object from JSON
  const live=g.data
  try{
   g.data=JSON.parse(J(live))
   assert.equal(J(P.store()),snap,'cards after JSON round trip')
   assert.equal(J(P.list()),'["tower","lake"]')
   assert.equal(P.card('tower').stamp,true);assert.equal(P.card('tower').text,'你好 😺 <i>');assert.equal(P.card('lake').kept,true)
   charges=[]
   assert.equal(P.buy('tower'),'owned');assert.equal(P.view('tower'),true);assert.equal(charges.length,0,'re-view after load charged')
   g.data=JSON.parse(g.store19.lionFamily8)
   assert.equal(J(P.store()),snap,'cards after reload from the save string')
  }finally{g.data=live}
  // leave the park, then come back
  const cash=g.purse.cash;charges=[]
  g.return9(()=>{});run(.1)
  assert.notEqual(g.shop7,'park','left the park')
  assert.equal(P.open(),false,'open() outside the park');assert.equal(J(P.store()),snap,'cards after leaving')
  g.shop7=null;g.arrive9('park');run(.1)
  assert.equal(J(P.store()),snap,'cards after re-entering')
  const s=step(()=>P.open());assert.equal(s.r,true)
  const caps=s.all.filter(e=>e&&String(e.className).startsWith('pc12-pick')).map(b=>walk(b.children).map(x=>x.textContent).join(''))
  assert.equal(caps.filter(t=>t.includes('已收藏')).length,2,'gallery marks owned cards: '+J(caps))
  P.view('tower');P.view('lake');P.preview('tower')
  assert.equal(charges.length,0,'re-view after re-entering charged');assert.equal(g.purse.cash,cash)
  // a time-of-day rebuild keeps them too
  g.refreshTime(true);g.arrive9('park');run(.1)
  assert.equal(J(P.store()),snap,'cards after a time-of-day rebuild')
 })

 // ── 8. souvenir shop row leads to the gallery, not to an immediate charge ──
 block('souvenir shop entry',()=>{
  fresh(20);charges=[]
  assert.equal(typeof g.parkActs12?.souvenir,'function','souvenir shop action')
  const seen=[],show=g.show
  g.show=function(t,m,o,i){seen.push(o||[]);return show.call(this,t,m,o,i)}
  try{g.parkActs12.souvenir()}finally{g.show=show}
  const rows=seen[0]||[]
  const post=rows.filter(([l])=>/明信片/.test(l))
  assert.equal(post.length,1,'one postcard row: '+J(rows.map(r=>r[0])))
  assert(!/ · \d/.test(post[0][0]),'postcard row looks like a direct purchase: '+post[0][0])
  post[0][1]()
  assert.equal(charges.length,0,'postcard row charged');assert.equal(g.purse.cash,20)
  assert.equal(P.ui().step,'gallery','postcard row opens the gallery')
  P.close()
 })

 // ── 9. narrow screens: injected CSS ──
 block('narrow-screen css',()=>{
  const s=step(()=>P.open())
  const st=s.all.find(e=>typeof e.textContent==='string'&&e.textContent.includes('.pc12'))
  assert(st,'postcard stylesheet appended')
  const css=st.textContent
  const mq=[...css.matchAll(/@media[^{]*max-width\s*:\s*(\d+)px/g)].map(m=>+m[1])
  assert(mq.some(w=>w>=360&&w<=640),'narrow-screen media query, got '+J(mq))
  const fixed=[...css.matchAll(/(?<![-\w])width\s*:\s*(\d+(?:\.\d+)?)px/g)].map(m=>+m[1]).filter(w=>w>360)
  assert.equal(J(fixed),'[]','fixed px widths over 360')
  const mins=[...css.matchAll(/min-width\s*:\s*(\d+)px/g)].map(m=>+m[1]).filter(w=>w>120)
  assert.equal(J(mins),'[]','min-widths that cannot fit three faces in 390px')
  const cardRule=(css.match(/\.pc12-card\s*\{[^}]*\}/)||[''])[0]
  assert(/width\s*:\s*(100%|auto|min\(|\d+(\.\d+)?(%|vw))/.test(cardRule),'card container width is fluid: '+cardRule.slice(0,80))
  const inp=(css.match(/\.pc12-write input\s*\{[^}]*\}/)||[''])[0],fs16=+(inp.match(/font-size\s*:\s*(\d+)px/)||[0,0])[1]
  assert(fs16>=16,'message input font-size >=16px (no iOS zoom), got '+fs16)
  P.close()
 })

 // ── 10. restore, then report ──
 block('stale outside the park, guide tick',()=>{
  fresh(50);charges=[]
  g.shop7=null;g.arrive9('park')
  assert(P.preview('lake'));assert.equal(J(P.ui()),J({step:'confirm',scene:'lake'}))
  g.return9(()=>{})
  assert.equal(P.confirm('lake'),'stale','confirm after leaving the park');assert.equal(charges.length,0);assert.equal(P.card('lake'),null)
  assert.equal(P.open(),false,'gallery closed outside the park')
  g.shop7=null;g.arrive9('park')
  const day=g.day();g.data.park9.bag12={log:[],owned:{},day,today:{}}
  assert.equal(!!g.parkDone12('souvenir'),false)
  assert(P.preview('lake'));assert.equal(P.confirm('lake'),'ok');assert.equal(J(charges),'[-2]')
  assert.equal(g.parkDone12('souvenir'),true,'buying a postcard ticks the souvenir shop in the guide')
  assert.throws(()=>{'use strict';P.SCENES.push('castle')});assert.equal(P.buy('castle'),'bad')
 })
 block('restore',()=>{
  P.close()
  g.cash19=had.cash19;g.show=had.show;document.createElement=had.create
  if(g.data!==had.data)g.data=had.data
  g.purse.cash=had.cash;g.purse.log.length=0;g.purse.log.push(...had.plog)
  const p=JSON.parse(had.park9);if(p===null)delete g.data.park9;else g.data.park9=p
  if(had.share)g.shareParkCard18=had.shareFn;else delete g.shareParkCard18
  if(g.data.phase!==had.phase){g.data.phase=had.phase;g.refreshTime(true)}
  if(had.shop==='park'){g.shop7=null;g.arrive9('park')}
  if(LS){LS.setItem=ls0.set;if(ls0.rm)LS.removeItem=ls0.rm;else delete LS.removeItem}
  g.save()
  assert(!touched.includes(HOMES),'wrote '+HOMES)
  assert.equal(LS&&LS[HOMES],homes0,HOMES+' changed')
  assert.equal(JSON.stringify(g.data.park9??null),had.park9,'park9 restored')
  assert.equal(g.purse.cash,had.cash)
 })

 // smoke prints only the tail of a stack, so list the failures first
 if(fails.length)console.error('Park postcard failures:\n - '+fails.join('\n - '))
 assert(fails.length===0,'park postcard failures ('+fails.length+'): '+fails.join(' || '))
 console.log('Park postcards passed:',passed.length,'blocks,',P.SCENES.length,'faces, price',P.PRICE)
}
