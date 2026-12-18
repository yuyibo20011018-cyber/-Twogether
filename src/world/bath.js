export function registerBath(game){
  const mixes=[[30,38],[33,39],[29,37],[32,40],[35,39]]
  game.tub9=()=>{
    let [temp,goal]=mixes[(game.data.springs9||0)%mixes.length],left=6
    function refresh(){
      const win=temp===goal
      const trial=delta=>()=>{temp+=delta;left--;refresh()}
      if(win){
        game.data.springs9=(game.data.springs9||0)+1
        const fresh=game.data.spaDay9!==game.day()
        if(fresh){game.data.spaDay9=game.day();game.cash19(6,'澡堂小帮手');game.memory12('苏姨','一起给泡脚池调了温度。',2)}
        game.save()
        game.show('热汤刚刚好','苏姨抖开一条小毛巾，搭在 Lion 头上。“这位客人只泡爪子。”'+(fresh?' 今天的谢礼是 6 金币，好感 +2。':''),[['再调一池',game.tub9],['去喝茶',()=>game.move(3,1.3,game.tea9)]])
        return
      }
      game.show('松风澡堂 · 调汤温','目标 '+goal+' ℃　　当前 '+temp+' ℃　　余 '+left+' 次\n'+(left?'热泉升 3 度，山泉降 2 度。试试混出今天的温度。':'苏姨帮你把水舀走了一点，再试一次？'),left?[['添热泉 ＋3',trial(3)],['添山泉 −2',trial(-2)],['稍后再试',()=>{}]]:[['再来一次',game.tub9],['休息一下',()=>{}]])
    }
    refresh()
  }
  game.tea9=()=>game.show('松风茶座','“那列西去的车，每次穿过山谷，风铃就会响。你去听过吗？”苏姨倒了杯麦茶，给 Lion 放了碗清水。',[['喝水',()=>{game.effect('咕噜咕噜，喝饱啦！','water',12);game.save()}],['坐车去风铃乐园',()=>game.jumpTo('park')],['听听回声',()=>{game.ding(440);setTimeout(()=>game.ding(330),260);game.speak('喵……喵……')} ]])
  game.buildBath9=()=>{
    const {box:b,cyl:d,egg:e,block}=game,wood=0x994c31,cream=0xffedc7,jade=0x36796f
    for(let i=0;i<18;i++)b([0xddab75,0xebb883,0xe6ae74][i%3],0,-.08,-4.25+.5*i,12,.16,.49)
    b(wood,0,2.1,-4.66,12,4.4,.22)
    b(0xffca86,0,2.6,-4.51,11.7,2.91,.08)
    e(0xff7950,2.9,3.12,-4.43,1.61,1.61,.06)
    for(let j=-4;j<=4;j++)e(j%2?0x428882:0x63978b,j*1.34,1.42,-4.35,3,1.84+Math.cos(j*2),.052)
    for(let j=-11;j<=11;j++)for(let k=0;k<3;k++)b([0x9ad7c9,0xb3e0d7,0x74bdc4][(j+12+k)%3],j*.5,.25+k*.49,-4.25,.48,.47,.14)
    for(const s of [-1,1]){
      b(wood,5.92*s,1.33,0,.17,2.72,9)
      for(let j=0;j<15;j++)b(0xe6b176,5.79*s,1.35,-4+j*.56,.11,2.51,.52)
      for(const z of [-3,1.4]){
        d(wood,s*5.42,1.8,z,.2,3.6)
        e(0xe36139,s*5.42,3.01,z,.81,1.17,.78)
        for(let j=-1;j<=1;j++)d(cream,s*5.42,3.01+j*.21,z,.824-.058*Math.abs(j),.044)
      }
    }
    b(jade,-1.61,.34,-1.47,7.11,.67,4.64,.19)
    b(0x73dece,-1.61,.72,-1.47,6.81,.1,4.32)
    block(-1.61,-1.47,7.15,4.69)
    for(let s of [-1,1]){
      b(wood,-1.61,.79,-1.47+2.24*s,7.28,.18,.28,.04)
      b(wood,-1.61+s*3.48,.79,-1.47,.29,.18,4.5,.04)
    }
    const mist=[]
    for(let j=0;j<16;j++){
      const ring=game.hoop(cream,-4.42+(j%5)*1.34,.79,-3.14+Math.floor(j/5)*1.02,.2,.014)
      ring.userData.dynamic=true;mist.push(ring)
    }
    game.motions.push(()=>mist.forEach((o,j)=>{const a=game.clock*1.9+j;o.scale.setScalar(1+.56*Math.sin(a));o.position.x=-4.42+(j%5)*1.34+.06*Math.sin(a)}))
    for(let j=0;j<4;j++){
      b(wood,4.1,.78,-3.64+j*.72,2,1.58,.68)
      b(cream,4.1,1.63,-3.64+j*.72,2,.095,.64)
      b(j%2?jade:0xe68c57,3.88,1.83,-3.64+j*.72,1.15,.34,.51,.09)
    }
    block(4.1,-2.56,2,2.9)
    d(wood,4,.51,1.31,1.54,1.01);block(4,1.31,1.52,1.52)
    d(cream,4,1.04,1.31,1.61,.1);d(jade,3.77,1.25,1.31,.39,.35)
    const aunt=game.resident15(1,.89,{'ef9266':jade})
    aunt.position.set(4.14,.08,.03);block(4.14,.03,.72,.72)
    b(jade,0,.045,4,1.47,.07,.79)
    game.mark('苏姨 · 茶座',4.14,2.81,.03,game.tea9,11)
    game.targets.push([aunt,2.9,1.31,game.tea9])
    game.mark('足汤 · 调水温',-1.6,1.34,-1.3,game.tub9,12)
  }
}
