const assert=require('node:assert/strict')
async function run(){
  const {registerCompare20}=await import('../src/activities/compare20.js')
  const {registerCatch20}=await import('../src/state/catch20.js')
  const {registerActivitiesFishing}=await import('../src/activities/fishing.js')
  function player(data={}){
    const g={data,purse:{fish:[]},save:()=>true}
    registerActivitiesFishing(g);registerCatch20(g);registerCompare20(g)
    g.add=(kind,cm,manual=true)=>{
      const [name,,,spot]=g.species10[kind]
      g.purse.fish.push({name,len:cm})
      return g.recordCatch20({name,kind,spot,cm,manual}).id
    }
    return g
  }
  const a=player(), b=player(), c=player()
  const x=a.match20,y=b.match20,z=c.match20
  const fish=a.add(4,55.2)
  const code=x.share(fish,'芋泥波波')
  assert.equal(y.decode('https://test.invalid/#fish20-'+code).alias,'芋泥波波')
  assert.equal(y.decode('#fish20-'+code).grams,a.weigh20(4,55.2))
  assert.equal(y.peers().length,0)
  assert.throws(()=>x.accept(code))
  y.accept(code); y.accept(code)
  assert.equal(y.peers().length,1)
  assert.equal(y.board(4,'grams').length,1)
  b.add(4,45);b.add(8,79,false)
  assert.equal(y.board(null,'grams').length,2)
  assert.equal(y.board(null,'grams')[0].alias,'芋泥波波')
  y.accept(x.share(a.add(4,31.1),'芋泥波波'))
  assert.equal(y.peers()[0].cm,55.2)
  y.accept(x.share(a.add(4,57.8),'芋泥'))
  y.accept(x.share(a.add(8,79),'芋泥'))
  assert.equal(y.peers().length,2)
  assert.equal(y.board(null,'cm')[0].cm,79)
  assert.equal(y.board(4,'cm')[0].cm,57.8)
  const second=player(JSON.parse(JSON.stringify(b.data)))
  assert.equal(second.match20.peers().length,2)
  assert.throws(()=>x.share(a.add(8,62,false),'A'))
  assert.throws(()=>x.share(fish,'<img>'))
  assert.throws(()=>x.share(fish,'a'.repeat(13)))
  const mutate=(index,value)=>{
    const parsed=JSON.parse(Buffer.from(code.slice(4),'base64url'))
    parsed[index]=value
    return 'F20_'+Buffer.from(JSON.stringify(parsed)).toString('base64url')
  }
  for(const invalid of [null,[],{},'','BAD',code.slice(0,-4),code.repeat(50),mutate(5,19999),mutate(3,99),mutate(1,'<img>'),mutate(0,'abc'),mutate(7,-1)]){
    assert.throws(()=>y.accept(invalid))
    assert.equal(y.peers().length,2)
  }
  const a23=player(), b23=player()
  for(const [kind,[name,,max,spot]] of a23.species10.entries()){
    const raw=a23.match20.share(a23.add(kind,max),'小波')
    const f=b23.match20.decode(raw)
    assert.equal(f.name,name)
    assert.equal(f.spot,spot)
    assert.equal(f.grams,a23.weigh20(kind,max))
    b23.match20.accept(raw)
  }
  assert.equal(b23.match20.peers().length,a23.species10.length)
  c.save=()=>false
  assert.throws(()=>z.accept(code))
  assert.equal(z.peers().length,0)
  console.log('Fish match: links, friendly scoring, save isolation, duplicate and malformed codes passed')
}
run().catch(e=>{ console.error(e);process.exitCode=1 })
