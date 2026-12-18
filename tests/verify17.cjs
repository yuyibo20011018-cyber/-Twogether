const assert = require('node:assert/strict')

module.exports = (g, step) => {
  const {data, purse, show, move} = g
  const load = d => {g.data = d; g.purse = d.town19}
  const clone = x => JSON.parse(JSON.stringify(x))
  const parts = ['gear','tire','spring']
  const count = id => g.materials17()[id] || 0
  const total = () => parts.reduce((n,id)=>n+count(id),0)
  try {
    g.go(1)
    if(step)step()
    const old = clone(g.data)
    for(const key of ['pockets17','family17','affection17','bonds17','race17','doorsteps17','duet17'])delete old[key]
    load(clone(old))
    const jobs = g.jobs17(), bonds = g.bonds17(), items = g.items17()
    assert.equal(jobs.length,4)
    assert(bonds.length>=3)
    assert.deepEqual(jobs.map(j=>j.who),['爸爸','妈妈','小波','姐姐'])
    for(const j of jobs.concat(bonds)){
      assert(j.title && j.hint && j.who && !j.done)
      assert.equal(typeof j.go,'function')
    }
    for(const j of jobs){
      assert(j.needs.length)
      for(const n of j.needs)assert(n.have===0 && n.need>0 && items.some(i=>i.name===n.name))
    }
    assert(items.some(i=>i.rare))
    assert.equal(new Set(items.map(i=>i.id)).size,items.length)
    assert(items.every(i=>i.count===0 && !i.seen))
    g.find17('family')
    assert.equal(total(),1)
    const first = parts.find(count), other = parts.find(k=>k!==first)
    const before = g.materials17()
    for(const cost of [{[first]:1,[other]:1},{[first]:-1},{invalid:1}]){
      assert.equal(g.spend17(cost),false)
      assert.deepEqual(g.materials17(),before)
    }
    assert.equal(g.spend17({[first]:1}),true)
    assert.equal(total(),0)
    assert.equal(g.spend17({[first]:1}),false)
    assert(g.items17().find(x=>x.id===first).seen,'spent item should remain discovered')
    g.find17('family')
    assert.equal(total(),1)
    const next = parts.find(count)
    g.save()
    load(JSON.parse(localStorage.lionFamily8))
    assert.equal(count(next),1)
    for(const key of ['name','gifts','supper15','smart16','town19'])assert.deepEqual(g.data[key],old[key],key)
    let page
    g.show=(title,text,options)=>{page={title,text,options}}
    g.book17()
    const root = g.$('section').children.findLast(c=>c.id==='journal17')
    assert(root)
    const [,header,body,footer] = root.children
    assert.equal(body.children[0].children.length,jobs.length+bonds.length)
    assert(body.children[1].children.some(c=>c.className==='go'))
    header.children[2].onclick()
    assert(body.children.at(-2).children.at(-1).children.length===items.length)
    header.children[3].onclick()
    assert(body.children.at(-1).children.length>=4)
    footer.children.find(c=>c.textContent.includes('车库')).onclick()
    assert.match(page.title,/车库/)
    const install = page.options[parts.indexOf(next)+1][1]
    install()
    assert.equal(total(),0)
    assert.equal(g.data.race17[next+'s'],true)
    assert.equal(JSON.parse(localStorage.lionFamily8).race17[next+'s'],true)
    install()
    assert.equal(total(),0)
    const totalItems = () => g.items17().reduce((sum,i)=>sum+i.count,0)
    const gifts = totalItems()
    g.find17('visit',17)
    g.find17('visit',17)
    assert.equal(totalItems(),gifts+1,'one discovery per home per day')
    for(let k=0;k<48;k++)g.find17(k%2?'fish':'walk')
    assert(g.items17().filter(x=>x.rare).every(x=>x.seen),'rare item fallback')
    assert.equal(g.spend17({bell:1}),false,'souvenirs cannot be spent')
    const allPages = new Set()
    for(const [n] of g.homes16){
      const stages = new Set()
      for(let i=1;i<=3;i++){
        g.knock17(n)
        g.listen17(n,'邻居','伙伴')
        stages.add(page.text)
        allPages.add(page.text)
        g.listen17(n,'邻居','伙伴')
        assert.equal(g.data.doorsteps17[n],i,'advance only once per visit')
        if(n===17 && i===2){
          const ring = page.options.find(([label])=>label.includes('双声铃'))[1]
          const start=total()
          ring()
          ring()
          assert.equal(total(),start+1,'duet reward is unique')
          assert.equal(JSON.parse(localStorage.lionFamily8).duet17,true)
        }
      }
      assert.equal(stages.size,3)
    }
    assert.equal(allPages.size,75)
    g.move=(x,z,end)=>{
      const p=g.cat.position
      const [u,v]=g.route16(x,z,p.x,p.z).at(-1)||[p.x,p.z]
      assert(Math.hypot(x-u,z-v)<.85,'unreachable story stop '+[x,z])
      p.x=u;p.z=v
      end()
    }
    for(let i=0;i<bonds.length;i++){
      for(let n=0;n<3;n++){
        page=null
        g.bonds17()[i].go()
        assert(page,'story '+i+' stage '+n)
        const choose=page.options[0][1]
        const start=totalItems()
        choose()
        choose()
        assert.equal(totalItems(),start+1,'no duplicate rewards on repeated clicks')
        load(JSON.parse(localStorage.lionFamily8))
        assert.equal(g.bonds17()[i].done,n===2)
      }
      const start=totalItems()
      g.bonds17()[i].go()
      assert(g.bonds17()[i].hint.includes(page.text))
      assert.equal(totalItems(),start)
    }
    console.log('Handbook, family requests, story links, material transactions, garage upgrades and old save passed')
  } finally {
    Object.assign(g,{data,purse,show,move})
    g.save()
  }
}
