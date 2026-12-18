const assert=require('node:assert/strict')
module.exports=g=>{
 const {data,purse,show,raining,day}=g
 const wallet=g.$('#wallet19'),oldText=wallet.textContent
 const clone=x=>JSON.parse(JSON.stringify(x))
 const load=save=>{g.data=save;g.purse=g.data.town19}
 const reload=()=>load(JSON.parse(localStorage.lionFamily8))
 let page,date='2026-08-09',rain=false
 const select=i=>page.options[i][1]()
 try{
  load(clone(data))
  delete g.data.supper15
  const initial=g.purse.cash
  const before={...g.social12().ties}
  g.show=(title,text,options,face)=>{page={title,text,options,face}}
  g.day=()=>date
  g.raining=()=>rain
  g.supper15()
  assert.match(page.title,/枇杷小馆/)
  select(2)
  assert.equal(page.face,2)
  const stale=page.options[1][1]
  select(3)
  reload()
  g.supper15()
  assert.match(page.text,/接着上次/)
  assert.equal(page.face,2)
  stale()
  assert.equal(g.purse.cash,initial)
  select(2)
  assert.equal(g.data.supper15.pending,null)
  const titles=new Set()
  for(let i=0;i<4;i++)for(let j=0;j<2;j++){
    g.supper15()
    select(i)
    assert.equal(page.face,i)
    const complete=page.options[j][1]
    complete()
    const latest=g.social12().log[0]
    assert.equal(latest.who,['爸爸','妈妈','小波','姐姐'][i])
    assert(latest.msg.includes(page.title))
    titles.add(page.title)
    complete()
    assert.equal(g.social12().log[0],latest)
    assert.equal(g.purse.cash,initial+8)
    assert.equal(g.data.supper15.pending,null)
    assert.equal(g.data.supper15.keepsakes[i*2+j],date)
  }
  assert.equal(titles.size,8)
  assert.equal(g.social12().ties['爸爸'],(before['爸爸']||0)+2)
  assert.equal(g.social12().ties['小波'],before['小波']||0)
  reload()
  rain=true
  g.supper15()
  assert.match(page.text,/棚檐/)
  assert.match(page.text,/船夫托店里/)
  assert.match(page.text,/已领/)
  const latest=g.social12().log[0]
  select(4);assert.match(page.title,/8 \/ 8/)
  select(0);assert(titles.has(page.title))
  select(1);select(2);select(0)
  assert.equal(g.social12().log[0],latest)
  assert.equal(g.purse.cash,initial+8)
  date='2026-08-10'
  g.supper15();select(2);select(0)
  assert.equal(g.purse.cash,initial+16)
  assert.equal(g.social12().ties['小波'],(before['小波']||0)+2)
  date='2026-08-09'
  reload()
  g.supper15();select(2);select(1)
  assert.equal(g.purse.cash,initial+16)
  console.log('Terrace dinner passed: 8 stories, resumed seat, album, daily gift and date rollback')
 }finally{
  Object.assign(g,{data,purse,show,raining,day})
  wallet.textContent=oldText
  g.$('section').classList.remove('dialogue7')
  g.save()
 }
}
