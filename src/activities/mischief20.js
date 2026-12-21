export function registerMischief20(game) {
  // Temporary props belong only to this round. The house mesh, floor plan and
  // navigation blocks remain unchanged, including on interruption.
  let round=null
  const limit=45, goal=10, clamp=(n,a,b)=>Math.min(b,Math.max(a,n))
  const spots=[
    [-1.52,.14],[-1.52,-.44],[-1.52,-1.02],[-1.52,-1.60],
    [-2.16,-1.69],[-2.78,-1.69],[-3.4,-1.69],
    [-4.44,-1.15],[-4.44,-.56],[-4.44,.03],[-4.44,.62],[-4.44,1.21],
    [-3.25,2.04],[-2.64,2.04],[-2.03,2.04],
    [-.71,.93],[-.71,.34],[-.71,-.25]
  ]
  function props(s){
    const before=game.holder
    s.items=spots.map(([x,z],i)=>{
      const o=game.holder=game.group(s.group)
      const cream=0xfff2ca,color=[0xe8633e,0x24ac9e,0xf8a421,0x717ac0][i%4]
      if(i%3===0){
        game.cyl(color,0,.27,0,.37,.49)
        game.cyl(cream,0,.48,0,.4,.06)
        game.cyl(0x74382a,0,.515,0,.31,.02)
        game.cyl(cream,0,.18,0,.374,.08)
      }else if(i%3===1){
        game.box(color,0,.235,0,.41,.4,.41,.04)
        game.box(cream,0,.24,0,.43,.42,.087)
        game.box(cream,0,.24,0,.087,.42,.43)
      }else{
        game.egg(color,0,.24,0,.44,.44,.44)
        game.cyl(cream,0,.24,0,.446,.08)
      }
      // A low-poly target rim keeps the mobile cost independent of HD decor.
      const rim=game.geo.mischiefRing20??=new game.T.TorusGeometry(.26,.024,4,18)
      // Coordinates are relative to the toy, which already carries x and z.
      const ring=game.mesh(rim,0xffdf5b,0,.075,0,1,1,1)
      ring.rotation.x=Math.PI/2
      ring.castShadow=ring.receiveShadow=false
      o.position.set(x,.08,z)
      return {o,ring,x,z,vx:0,vz:0,h:0,vy:0,hit:false,i}
    })
    game.holder=before
  }
  function touch(s){
    const el=s.ui=document.createElement('div')
    el.id='claws20'
    el.innerHTML=`<style>
    body.swat20>:not(canvas,dialog,#claws20){display:none!important}
    #claws20{position:fixed;inset:0;z-index:250;touch-action:none;user-select:none;overflow:hidden;color:#543323;font:bold 15px/1.45 system-ui}
    #claws20 .score,#claws20 button{border:2px solid #fff9e3;background:#fff2d7;border-radius:24px;box-shadow:0 3px 0 #986037,0 6px 12px #47200938}
    #claws20 .top{display:flex;align-items:center;justify-content:center;gap:8px;margin:max(12px,env(safe-area-inset-top)) 6px 8px}
    #claws20 .score{padding:8px 18px;display:flex;align-items:center;gap:18px}
    #claws20 .score strong{color:#b8471e}
    #claws20 .meter{width:85px;background:#e6d3b3;border-radius:10px;height:8px;overflow:hidden}
    #claws20 .meter div{height:100%;transition:width .09s;background:#e65c3b}
    #claws20 button{padding:10px 13px;min-height:42px;touch-action:none}
    #claws20 .cue{padding:5px 13px;color:white;border-radius:22px;background:#44271ed9;margin:0 auto;width:fit-content;max-width:94%;text-align:center}
    #claws20 .hands{position:absolute;bottom:max(28px,env(safe-area-inset-bottom));right:4vw;display:flex;gap:10px;align-items:end}
    #claws20 .hands button{width:75px;height:75px;line-height:1.3;border-radius:50%}
    #claws20 .hands button:last-child{width:88px;height:88px;background:#ed7338;color:white;font-size:18px}
    #claws20 .hands small{display:block;font-size:12px;opacity:.9}
    #claws20 .pad{position:absolute;left:5vw;bottom:max(24px,env(safe-area-inset-bottom));border:3px solid #fff7dbb0;border-radius:50%;width:106px;height:106px;background:#70463762;display:grid;place-items:center}
    #claws20 .pad div{width:46px;height:46px;border:3px solid #fff9e3;border-radius:50%;background:#efae50;pointer-events:none}
    @media(max-width:540px),(max-height:460px){#claws20{font-size:12px}#claws20 .score{gap:9px;padding:7px 10px}#claws20 .meter{width:55px}#claws20 .hands button{width:62px;height:62px}#claws20 .hands button:last-child{width:72px;height:72px;font-size:16px}#claws20 .pad{width:90px;height:90px}}
    </style><div class="top"><div class="score"><span class="left20"></span><strong class="points20"></strong><div>怀疑 <span class="risk20"></span><div class="meter"><div></div></div></div></div><button class="exit20">退出</button></div>
      <div class="cue"></div><div class="pad" aria-label="移动摇杆"><div></div></div><div class="hands"><button class="quiet20">装乖<small>按住 Q</small></button><button class="swat20">挥爪<small>空格</small></button></div>`
    document.body.append(el)
    document.body.classList.add('swat20')
    const q=sel=>el.querySelector(sel)
    const pad=q('.pad'),knob=q('.pad div')
    let stick=null,quiet=null
    s.screen={left:q('.left20'),score:q('.points20'),cue:q('.cue'),bar:q('.meter div'),risk:q('.risk20')}
    s.screen.exit=q('.exit20')
    s.screen.exit.onclick=()=>finish(s.count>=goal?'bank':'quit')
    q('.swat20').onclick=swat
    const hold=q('.quiet20')
    hold.onpointerdown=e=>{hold.setPointerCapture(e.pointerId);quiet=e.pointerId;s.hold=true}
    hold.onpointerup=hold.onpointercancel=hold.onlostpointercapture=e=>{
      if(e.pointerId===quiet){quiet=null;s.hold=false}
    }
    function steer(e){
      if(e.pointerId!==stick)return
      const r=pad.getBoundingClientRect()
      let x=e.clientX-r.left-r.width/2,z=e.clientY-r.top-r.height/2
      const len=Math.hypot(x,z),scale=Math.min(1,29/(len||1))
      knob.style.transform='translate('+x*scale+'px,'+z*scale+'px)'
      s.x=len<6?0:x*scale/29;s.z=len<6?0:z*scale/29
    }
    pad.onpointerdown=e=>{if(stick!==null)return;stick=e.pointerId;pad.setPointerCapture(stick);steer(e)}
    pad.onpointermove=steer
    function resetStick(){s.x=s.z=0;stick=null;knob.style.transform=''}
    pad.onpointerup=pad.onpointercancel=pad.onlostpointercapture=e=>{if(e.pointerId===stick)resetStick()}
    const clear=()=>{resetStick();s.keys={};s.hold=false;quiet=null}
    function key(e){
      if(e.ctrlKey||e.altKey||e.metaKey||e.isComposing||game.dialog.open)return
      const k=e.code,down=e.type==='keydown'
      if(k==='Tab')return
      e.stopImmediatePropagation()
      if(!['KeyW','KeyS','KeyA','KeyD','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space','KeyQ','Escape'].includes(k))return
      e.preventDefault()
      s.keys[k]=down
      if(down&&!e.repeat&&k==='Space')swat()
      if(down&&k==='Escape')finish('quit')
    }
    const hooks=[[window,'keydown',key],[window,'keyup',key],[window,'blur',clear],[document,'visibilitychange',clear]]
    for(const [obj,type,fn] of hooks)obj.addEventListener(type,fn,true)
    s.dispose=()=>{
      for(const [obj,type,fn] of hooks)obj.removeEventListener?.(type,fn,true)
      document.body.classList.remove('swat20')
      el.remove()
    }
  }
  function start(){
    if(round)return false
    if(game.profile19||game.E13.running||game.playing9||game.dining10||game.mini10){
      game.speak('请先结束当前活动，再从 Lion 的家开始拆家。');return false
    }
    if(game.auto10)game.halt11()
    game.resetKeys()
    game.wake()
    if(game.level!==1)game.go(1)
    const s=round={
      world:game.world,group:game.group(),left:limit,score:0,count:0,combo:0,max:0,
      x:0,z:0,hold:false,stride:0,keys:{},noise:0,cool:0,chain:0,flash:0,
      view:{zoom:game.zoom,rot:game.rot,tilt:game.tilt,manualView:game.manualView,hideLabels:game.hideLabels},
      pos:game.cat.position.clone(),yaw:game.cat.rotation.y
    }
    game.mischiefActive20=true
    Object.assign(game,{zoom:.76,rot:0,tilt:1.06,manualView:true,hideLabels:true})
    game.cat.position.set(-1.55,.09,.78)
    game.cat.rotation.y=Math.PI
    game.focus.set(-1.55,.74,.55)
    props(s);touch(s);draw(s)
    return true
  }
  function finish(reason){
    const s=round
    if(!s)return
    round=null;game.mischiefActive20=false
    s.dispose();s.group.removeFromParent();game.resetKeys()
    if(game.world!==s.world)return
    Object.assign(game,s.view)
    game.cat.position.copy(s.pos);game.cat.rotation.y=s.yaw
    game.cat.scale.y=game.size
    game.feet.forEach(o=>o.position.y=.22)
    game.idle=game.clock
    if(reason==='quit')return
    const won=s.count>=goal&&reason!=='caught'
    const prev=game.data.mischief20
    const best=Number.isSafeInteger(prev?.best)?prev.best:0
    const first=won&&prev?.date!==game.day()
    game.data.mischief20={best:Math.max(best,s.score),date:first?game.day():prev?.date||''}
    if(first)game.cash19(12,'客厅拆家 · 今日首胜')
    else game.save()
    game.show(reason==='caught'?'被发现啦！':won?'客厅小霸王':'再试一次吧',
      '打翻 '+s.count+' 件 · 最高 '+s.max+' 连击\n本局 '+s.score+' 分 · 最佳 '+game.data.mischief20.best+' 分\n'+
      (first?'今日首胜 +12 金币':won?'今天的奖励已经领过了。':reason==='caught'?'怀疑满了。按住 Q 装乖，等脚步声远一点。':'靠近带金圈的玩具再挥爪，碰倒 10 件就算过关。'),
      [['再来一局',start],['收拾好了，回家',()=>{}]])
  }
  function hit(s,o,x,z,force){
    const length=Math.hypot(x,z)||1
    o.vx=x/length*force;o.vz=z/length*force;o.vy=force*.43
    if(o.hit)return
    o.hit=true;o.ring.visible=false
    s.count++;s.combo=s.chain>0?s.combo+1:1;s.chain=1.65
    s.max=Math.max(s.max,s.combo);s.score+=10*Math.min(5,s.combo)
    s.noise=Math.min(100,s.noise+[11,9,7][o.i%3])
    s.flash=.75
    game.ding(385+Math.min(9,s.combo)*70)
  }
  function swat(){
    const s=round
    if(!s||s.cool>0||s.hold||s.keys.KeyQ||game.dialog.open)return
    const p=game.cat.position
    const distance=o=>Math.hypot(o.x-p.x,o.z-p.z)
    const near=s.items.filter(o=>distance(o)<1.32).sort((a,b)=>Number(a.hit)-Number(b.hit)||distance(a)-distance(b))
    s.cool=.32
    if(!near.length){s.flash=-.55;return}
    const o=near[0],dx=o.x-p.x,dz=o.z-p.z
    game.cat.rotation.y=Math.atan2(dx,dz)
    hit(s,o,dx,dz,5.6)
  }
  const inside=(x,z)=>x>=-4.98&&x<=-.4&&z>=-2.10&&z<=2.92&&game.free(x,z)
  function move(s,dt,calm){
    const k=s.keys,p=game.cat.position
    const x=s.x+Number(!!(k.KeyD||k.ArrowRight))-Number(!!(k.KeyA||k.ArrowLeft))
    const z=s.z+Number(!!(k.KeyS||k.ArrowDown))-Number(!!(k.KeyW||k.ArrowUp))
    const d=Math.hypot(x,z),step=3.15*dt/Math.max(1,d)
    if(!calm&&d>.01){
      if(inside(p.x+x*step,p.z))p.x+=x*step
      if(inside(p.x,p.z+z*step))p.z+=z*step
      if(s.cool<.15)game.cat.rotation.y=Math.atan2(x,z)
      s.stride+=dt*16
      game.feet.forEach((o,i)=>o.position.y=.22+.13*Math.max(0,Math.sin(s.stride+(i===0||i===3?0:Math.PI))))
    }
    for(const o of s.items){
      let dx=o.x-p.x,dz=o.z-p.z
      if(!calm&&d>.01&&dx*dx+dz*dz<.39&&dx*x+dz*z>0&&Math.hypot(o.vx,o.vz)<2)
        hit(s,o,dx,dz,3.1)
      o.vy-=12*dt;o.h+=o.vy*dt
      if(o.h<=0){o.h=0;o.vy=o.vy<-.65?-o.vy*.32:0}
      if(inside(o.x+o.vx*dt,o.z))o.x+=o.vx*dt;else o.vx*=-.52
      if(inside(o.x,o.z+o.vz*dt))o.z+=o.vz*dt;else o.vz*=-.52
      const drag=Math.exp(-dt*(o.h>0?.8:3.8))
      o.vx*=drag;o.vz*=drag
      const v=Math.hypot(o.vx,o.vz)
      if(v>1.15)for(const other of s.items){
        if(other===o)continue
        dx=other.x-o.x;dz=other.z-o.z
        if(dx*dx+dz*dz>.431**2||dx*o.vx+dz*o.vz<=0||Math.abs(o.h-other.h)>.45)continue
        hit(s,other,dx,dz,v*.82);o.vx*=-.22;o.vz*=-.22;break
      }
      if(o.hit){
        const fall=1-Math.exp(-dt*12)
        o.o.rotation.x+=((o.i%3===2?0:1.51)-o.o.rotation.x)*fall+o.vz*dt
        o.o.rotation.z-=o.vx*dt
        o.o.position.set(o.x,.08+o.h+(o.i%3===2?0:.2*Math.abs(Math.sin(o.o.rotation.x))),o.z)
      }
    }
  }
  function draw(s){
    const ui=s.screen
    ui.left.textContent=Math.ceil(s.left)+' 秒 · '+s.count+'/'+(s.count>=goal?s.items.length:goal)+' 件'
    ui.exit.textContent=s.count>=goal?'收手':'退出'
    ui.score.textContent=s.score+' 分'+(s.chain>0?' ×'+s.combo:'')
    ui.risk.textContent=Math.ceil(s.noise)
    ui.bar.style.width=s.noise+'%'
    ui.cue.textContent=s.hold||s.keys.KeyQ?'嘘……趴好，安静一点':s.noise>68?'家人听见了！按住装乖降低怀疑':s.flash<0?'再靠近一点！':s.flash>0?'啪！'+s.combo+' 连击 · +'+10*Math.min(5,s.combo):s.count>=goal?'可以收手领奖，或挑战全部打翻！':'WASD 或摇杆移动，撞倒金圈玩具 · 空格挥爪'
  }
  function tick(dt){
    const s=round
    if(!s)return
    if(game.world!==s.world||game.level!==1||game.E13.running||game.playing9)return finish('quit')
    if(!(dt>0)||game.dialog.open||document.hidden)return
    game.idle=game.clock
    dt=Math.min(.33,dt)
    const calm=s.hold||s.keys.KeyQ
    s.cool=Math.max(0,s.cool-dt);s.chain=Math.max(0,s.chain-dt)
    s.flash=Math.sign(s.flash)*Math.max(0,Math.abs(s.flash)-dt)
    if(s.noise<100)s.noise=Math.max(0,s.noise-(calm?28:1.1)*dt)
    for(let remaining=dt;remaining>0;remaining-=1/60)move(s,Math.min(remaining,1/60),calm)
    if(calm){game.cat.scale.y=game.size*.58;game.head.rotation.x=.4}
    else if(s.cool>0){
      const paw=game.feet.find(o=>o.position.z>0)
      if(paw)paw.position.y=.22+.53*Math.sin(Math.PI*s.cool/.32)
      game.head.rotation.x=.13
    }
    s.left-=dt
    if(s.noise>=100)return finish('caught')
    if(s.left<=0||s.count===s.items.length)return finish('time')
    draw(s)
  }
  Object.assign(game,{mischiefActive20:false,mischief20:start,tickMischief20:tick,stopMischief20:()=>finish('quit'),swat20:swat})
}
