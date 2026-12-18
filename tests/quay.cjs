const assert=require('node:assert/strict')
module.exports=g=>{
 const show=g.show,tea=g.quayGame13,poetry=g.quayCulture13
 let actions
 g.show=(title,msg,options)=>actions=options
 const original=g.purse.cash
 assert.equal(g.quayShops13.length,6)
 assert.equal(new Set(g.quayShops13.map(row=>row.slice(1,3).join(','))).size,6)
 for(let i=0;i<6;i++){
  const [,x,z]=g.quayShops13[i]
  const [left,right,north,south]=i===0?[62,82,-55,-39]:i<3?[21,41,-54,-39]:[71,115,-28,-5]
  assert(x>=left&&x<=right&&z>=north&&z<=south,'wrong shop district '+i)
  assert(g.onCauseway11(x,z)&&g.free(x,z),'blocked shop threshold '+i)
  g.visitQuay13(i)
  assert(g.moving.every(([a,b])=>g.free(a,b)),'blocked approach '+i)
  const end=g.moving.at(-1)
  assert(end&&Math.hypot(end[0]-x,end[1]-z)<.45)
  g.cat.position.set(x,.09,z)
  g.done()
  assert(g.inQuay13()&&g.shop7==='quay'+i)
  const [a,b]=g.quaySeats13[i]
  for(const [dest,from] of [[[a,b],[0,3.36]],[[0,4.84],[a,b]]]){
   const path=g.route(...dest,...from),[u,v]=path.at(-1)
   assert(Math.hypot(u-dest[0],v-dest[1])<.35&&path.every(pt=>g.free(...pt)))
  }
  const play=(id,done)=>{assert.equal(id,i);done();done()}
  if(i<3)g.quayGame13=play
  else g.quayCulture13=play
  for(let j=0;j<2;j++){
   g.quayCounter13(i)
   actions[0][1]()
   assert(g.data.lakeStory13.stamps[i])
   assert.equal(g.purse.cash,original+(i+1)*6)
  }
  g.leave7()
  assert(g.level===4&&g.cat.position.x===x&&g.cat.position.z===z&&g.free(x,z))
 }
 g.show=show;g.quayGame13=tea;g.quayCulture13=poetry
 assert.equal(g.quayCount13(),6)
 console.log('Six shops, counters, return positions and daily rewards passed')
}
