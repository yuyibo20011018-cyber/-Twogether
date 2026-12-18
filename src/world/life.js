export function registerLife(game){
  const routes=new WeakMap()
  let planned=-1,spoken=-10
  function walk(o,i,s){
    const t=game.clock*(s>.43?10:6)
    if(i<0){for(let k=0;k<4;k++){const leg=o.getObjectByName('Shin'+k);if(leg)leg.rotation.x=s*Math.sin(t+k*3)}return}
    game.stride14(o,i,t,s)
    o.getObjectByName('Right'+i).rotation.x=-.14+s*Math.sin(t)
    o.getObjectByName('Left'+i).rotation.x=-.14-s*Math.sin(t)
  }
  game.greet8=(o,line)=>{
    if(!o.visible||o.position.distanceToSquared(game.cat.position)>18||game.clock-spoken<4)return
    spoken=game.clock
    let el=game.signs17.hello8
    if(!el){
      el=game.signs17.hello8=document.createElement('span')
      el.style.cssText='position:fixed;pointer-events:none;z-index:4;background:#fff9e5;color:#284d44;border-radius:18px 18px 18px 2px;padding:8px 14px;font:bold 14px sans-serif;transform:translate(-50%,-100%)'
      document.body.append(el)
    }
    el.textContent=line
    game.greeting8={o,el}
  }
  function step(o,path,speed,dt){
    const p=o.position
    let left=speed*dt
    while(path.length&&left>0){
      const [x,z]=path[0],dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz)
      if(d>.001)o.rotation.y=Math.atan2(dx,dz)
      if(d>left){p.x+=dx*left/d;p.z+=dz*left/d;break}
      p.x=x;p.z=z;left-=d;path.shift()
    }
  }
  game.homeward8=(o,i,n,target)=>{
    const wet=game.raining(),p=o.position
    let r=routes.get(o)
    if(game.buddy8?.n===n&&target&&(target.resume||n===24)){o.visible=false;return true}
    if(!wet&&!r)return false
    if(r?.blocked){if(!wet)routes.delete(o);return wet}
    if(!r){
      if(planned===game.clock)return true
      planned=game.clock
      const [,x,z]=game.homes16.find(h=>h[0]===n)
      const path=game.route16(x,z+4.98,p.x,p.z)
      if(!path.length){routes.set(o,{blocked:true,wet:true});return true}
      r={path,back:[[p.x,p.z],...path].reverse(),size:o.scale.x,wet:true,door:path.at(-1)}
      routes.set(o,r)
    }
    if(wet!==r.wet){
      r.path=(wet?r.back.slice().reverse():r.back).slice(r.path.length)
      r.wet=wet
    }
    step(o,r.path,wet?3.65:2.1,game.dt8||.016)
    walk(o,i,wet?.52:.31)
    if(target){target[1]=p.x;target[2]=p.z+.65}
    const distance=Math.hypot(p.x-r.door[0],p.z-r.door[1])
    o.scale.setScalar(r.size*Math.min(1,distance/.68))
    o.visible=distance>.01
    if(wet&&i>=0)game.greet8(o,'下雨啦，我先回 '+n+' 幢！')
    if(!wet&&!r.path.length){
      if(target?.resume){const [x,z]=target.resume();if(Math.hypot(x-p.x,z-p.z)>.42){r.path=[[x,z]];return true}}
      routes.delete(o);o.scale.setScalar(r.size);o.visible=true
    }
    return true
  }
  function stop(){game.buddy8?.ball?.removeFromParent();game.buddy8?.o.removeFromParent();if(game.buddy8&&!game.buddy8.n&&game.people[game.buddy8.i].parent===game.world)game.people[game.buddy8.i].visible=true
    game.buddy8=null;game.hud10()}
  game.join8=(name,i,n)=>{
    if(game.E13.running||game.playing9)return game.speak('先完成手头的活动吧')
    if(game.level===7)game.leave7()
    if(game.level!==4)game.go(4,-76,14)
    if(game.buddy8)stop()
    const o=game.resident15(i,.88,{})
    if(n)game.vary7(o,i,name.charCodeAt(1))
    if(!n&&game.people[i].parent===game.world)game.people[i].visible=false
    const p=game.cat.position
    o.position.set(p.x,.09,p.z)
    for(const [dx,dz] of [[1,0],[-1,0],[0,-1],[0,1]])if(game.free(p.x+dx,p.z+dz)){o.position.set(p.x+dx,.09,p.z+dz);break}
    game.buddy8={name,i,n,o,path:[[p.x,p.z]],last:[p.x,p.z],total:0}
    game.hud10();game.speak(name+'来啦！一起走一段路吧。')
  }
  game.invite8=()=>{
    const b=game.buddy8
    if(b)return game.show('和'+b.name+'同行','走过 '+Math.floor(b.total)+' 米 · 一起走满 30 米增加好感',[
      ['击掌',()=>{b.wave=game.clock+2;game.speak(b.name+'伸出了手，啪！')}],
      ['一起玩球',()=>{
        b.ball??=game.makeObj13(()=>{game.egg(0xff8152,0,0,0,.38,.38,.38);game.hoop(0xffefbe,0,0,0,.188,.023)})
        b.start=game.clock;b.ball.visible=true
        game.speak('接住！')
      }],['告别',stop],['继续走',()=>{}]])
    game.show('约谁出门？','在小区里，伙伴会沿着 Lion 走过的路跟上来。',[
      ...[2,0,1,3].map(i=>[game.names[i],()=>game.join8(game.names[i],i)]),['邀请邻居',()=>game.directory()],['街坊好感',game.friends19]])
  }
  game.follow8=dt=>{
    if(game.greeting8){
      const {o,el}=game.greeting8
      el.hidden=game.level!==4||!o.visible||game.clock-spoken>2.4||!o.parent
      if(!el.hidden){
        const p=o.position.clone();p.y+=2.47;p.project(game.cam)
        el.style.left=(1+p.x)*50+'%';el.style.top=(1-p.y)*50+'%'
      }else game.greeting8=null
    }
    const b=game.buddy8
    if(!b)return
    if(game.level!==4||b.o.parent!==game.world||game.E13.running||game.playing9)return stop()
    const {o,i,path,last,name}=b,p=game.cat.position,d=Math.hypot(p.x-last[0],p.z-last[1])
    if(d>5)return stop()
    if(d>.19){b.last=[p.x,p.z];path.push(b.last);b.total+=d}
    if(b.total>=30&&!b.done){
      b.done=true;game.event9?.('walk')
      const days=game.data.walkDays8??={}
      if(days[name]!==game.day()){days[name]=game.day();game.memory12(name,'沿着小区的小路散步',2);game.save();game.speak(name+' · 好感 +2')}
    }
    const dist=o.position.distanceTo(p),move=dist>1.24||path.length>9,fast=dist>2.25||path.length>10
    if(move)step(o,path,fast?9.4:3.1,Math.min(dt,.15))
    walk(o,i,move?(fast?.55:.32):0)
    o.position.y=.09+(move?.06*Math.abs(Math.sin(game.clock*9)):0)
    if(!move)o.rotation.y=Math.atan2(p.x-o.position.x,p.z-o.position.z)
    if(b.ball?.visible){
      const time=game.clock-b.start,progress=Math.abs(Math.sin(time*Math.PI/1.7))
      b.ball.visible=time<5.1&&dist<3.8
      b.ball.position.copy(o.position).lerp(p,progress)
      b.ball.position.y=1.15-.86*progress+Math.sin(progress*Math.PI)*1.15
      b.ball.rotation.z=time*5
      o.getObjectByName('Right'+i).rotation.x=-.58-1.18*progress
    }
    if(b.wave>game.clock)o.getObjectByName('Right'+i).rotation.x=-2.45+.32*Math.sin(game.clock*12)
  }
  game.inCare8=()=>game.level===7&&['clinic','spa'].includes(game.shop7)
  game.openCare8=id=>{
    if(game.E13.running||game.playing9)return
    game.back7=[id==='spa'?-66:-85,-90.1,0,.65,1,false]
    game.shop7=id;game.keeper7=null;game.resetKeys();game.wake();game.go(7,0,3.36)
    game.rot=0;game.tilt=.73;game.zoom=1;game.focus.set(0,.65,0)
    game.$('#where').textContent=id==='spa'?'泡泡宠物美容':'北岸宠物医院'
    game.$('#hint').textContent='点接待员选择服务'
    game.hideLabels=false
    if(id==='clinic')game.event9?.('clinic')
  }
  game.buildCare8=()=>{
    const spa=game.shop7==='spa',c=spa?0xba7393:0x2d918d,f=0xfff6de,{box:b,egg:e,cyl:d,block}=game
    for(let j=0;j<12;j++)for(let k=0;k<9;k++)b((j+k)%2?f:spa?0xf4dccf:0xd5ece5,j-5.5,-.08,k,.98,.16,.98)
    b(f,0,1.8,-4.5,12,3.6,.18);b(c,0,1,-4.36,12,2,.14)
    for(const s of [-1,1])b(f,5.96*s,1.4,0,.16,2.8,9)
    b(c,2,.6,-.8,3.8,1.2,1);b(f,2,1.24,-.8,4,.14,1.14);block(2,-.8,4,1.14)
    b(0x3c4143,3,1.73,-.8,1.04,.82,.16)
    const host=game.resident15(spa?3:1,.93,{})
    host.position.set(1.25,.08,-2);block(1.25,-2,.8,.8)
    for(let j=0;j<3;j++){
      b(0xa26443,3.64,.85+j,-3.94,3.5,.13,.69)
      for(let t=0;t<6;t++){d([c,0xf8ae52,f][t%3],2.27+t*.54,1.19+j,-3.94,.35,.56);d(0x50504a,2.27+t*.54,1.52+j,-3.94,.19,.12)}
    }
    block(3.64,-3.94,3.5,.76)
    b(c,-3,.51,-1.3,3.7,1,2.1,.13);block(-3,-1.3,3.7,2.1)
    b(f,-3,1.06,-1.3,3.85,.2,2.2,.1)
    if(spa){
      b(0x7ad7df,-3,1.18,-1.3,3.45,.08,1.87)
      for(let j=0;j<20;j++)e(f,-4.4+j%7*.45,1.25+Math.sin(j)*.08,-1.94+Math.floor(j/7)*.56,.4,.34,.4)
      for(let j=0;j<3;j++)e(c,-3+j*.7,2.65,-4.24,.61,.64,.12)
    }else{
      b(c,-3,2.63,-4.23,1.67,.5,.14);b(c,-3,2.63,-4.22,.5,1.66,.14)
      b(0x375e68,-4.3,1.62,-1.94,.87,.87,.17);b(0x91edbf,-4.3,1.6,-1.84,.66,.11,.04)
    }
    b(c,-4,.47,2.55,3.1,.87,1.3,.17);block(-4,2.55,3.1,1.3)
    b(c,0,.04,4,1.68,.07,.81)
    const fn=()=>game.show(spa?'小米 · 洗护预约':'夏医生 · 健康检查',spa?'今天想给谁洗个泡泡浴？':'体检卡我收好了。今天是谁来称体重？',
      ['','dog'].map(prefix=>{const id=prefix+(spa?'bath19':'vet19');return [game.special19[id][0]+' · '+game.charges19[id]+' 金币',()=>game.leave7(()=>game.quick13(id))]}))
    game.targets.push([host,1.25,.34,fn]);game.mark(spa?'小米 · 洗护':'夏医生 · 体检',1.25,2.82,-2,fn,12)
  }
}
