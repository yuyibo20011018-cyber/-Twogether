export function registerTrophy21(game) {
  // Photograph the fish just landed. Its true size, rig and hook transform
  // stay untouched in the simulation, including while inspecting it from behind.
  let state
  function renderTrophy21(p,room,cam,aspect) {
    if(!state||state.p!==p||!p.fish)return false
    const o=p.fish, home=o.parent
    const time=(performance.now()-state.start)/1000
    const motion=state.still?1:Math.min(1,time*1.9)
    const scale=1-Math.pow(1-motion,3)
    const bounds=state.size
    // Fit the longer axis even when a crab turns its outstretched legs
    // broadside or a fish faces the camera while the player tilts it.
    const pitch=state.pitch, yaw=state.yaw
    const span=Math.hypot(bounds.x,bounds.z)
    const rise=Math.abs(Math.sin(pitch))*Math.hypot(Math.sin(yaw)*bounds.x,Math.cos(yaw)*bounds.z)
    const h=Math.max(bounds.y*2.54,bounds.x*1.32,span*1.26/aspect,2.22*(rise+Math.cos(pitch)*bounds.y))
    const w=h*aspect
    Object.assign(cam,{left:-w/2,right:w/2,top:h/2,bottom:-h/2})
    cam.position.set(0,0,8);cam.lookAt(0,0,0);cam.updateProjectionMatrix()
    const restore=state.restore
    restore.position.copy(o.position);restore.quaternion.copy(o.quaternion);restore.scale.copy(o.scale)
    try {
      o.scale.setScalar(.52+.48*scale)
      const wave=state.still?0:Math.sin(time*2.1)
      o.rotation.set(pitch+wave*.04,yaw+wave*.13,.064+.40*(1-scale))
      o.position.copy(state.center).multiplyScalar(-o.scale.x).applyQuaternion(o.quaternion)
      o.position.y+=h*((aspect<.82?.055:.075)+wave*.009-.12*(1-scale))
      if(!state.still)o.userData.swim21?.(time*.7,.43)
      room.add(o)
      game.r.render(room,cam)
    }finally{
      home.add(o)
      o.position.copy(restore.position);o.quaternion.copy(restore.quaternion);o.scale.copy(restore.scale)
    }
    return true
  }
  function closeTrophy21(p){
    if(!state||p!==state.p)return
    window.removeEventListener('keydown',state.key,true)
    state.panel.remove()
    state=null
    p.trophyOpen21=game.trophyOpen21=false
    document.body.classList.remove('trophy21')
    game.canvas.classList.remove('prizeLake21')
    delete game.canvas.dataset.grade21
    game.resetKeys()
  }
  function trophy21(p,record){
    if(state||!p.fish||!game.E13.queue[game.E13.index]?.instant10)return
    p.gesture21?.cancel()
    const o=p.fish, restore=new game.T.Group()
    restore.position.copy(o.position); restore.quaternion.copy(o.quaternion); restore.scale.copy(o.scale)
    o.position.set(0,0,0);o.rotation.set(0,0,0);o.scale.setScalar(1)
    // The bundled Three build only exposes a small subset of constructors.
    let bounds
    o.updateMatrixWorld(true)
    o.traverse(mesh=>{
      if(!mesh.isMesh)return
      if(!mesh.geometry.boundingBox)mesh.geometry.computeBoundingBox()
      const box=mesh.geometry.boundingBox.clone().applyMatrix4(mesh.matrixWorld)
      bounds=bounds?bounds.union(box):box
    })
    o.position.copy(restore.position);o.quaternion.copy(restore.quaternion);o.scale.copy(restore.scale)
    const {name,kind,grams,cm,id}=record
    const species=game.species10[kind]
    const fraction=(cm-species[1])/(species[2]-species[1])
    const level=fraction>=.89?2:fraction>=.6?1:0
    const title=p.trophy.split(' · ')[0]
    const panel=document.createElement('div')
    panel.id='trophy21'
    panel.setAttribute('role','dialog');panel.setAttribute('aria-label','上岸的鱼获')
    panel.innerHTML='<header><small></small><h2></h2></header><div class="turn21" aria-label="拖动旋转鱼获"></div><footer><div class="story21"></div><span></span><p role="status"></p><nav><button>送进鱼塘</button><button>下一竿</button><button>比鱼</button><button>收竿</button></nav></footer>'
    panel.querySelector('small').textContent=(p.bank21?.name||game.fishSpots10[p.spot])+'   ✦   '+title+(p.perfect21?'   ✦   完美提竿':'')
    panel.querySelector('h2').textContent=name
    panel.querySelector('span').textContent=cm.toFixed(1)+' cm　·　'+(grams>=1000?(grams/1000).toFixed(3)+' kg':grams+' g')
    const action=[p.pitNote23||'',p.error<.26?'正中鱼群':'',p.counters21?'卸力成功 × '+p.counters21:'',game.quest21().species.includes(kind)?'':'鱼塘未收集'].filter(Boolean)
    panel.querySelector('.story21').textContent=action.join('　·　')
    const msg=panel.querySelector('p')
    msg.textContent=['已收入鱼篓','大鱼！已收入鱼篓','巨物！已收入鱼篓'][level]+'　/　拖动查看细节'
    const [stock,more,duel,exit]=panel.querySelectorAll('button')
    const leave=fn=>{
      if(state?.panel!==panel)return
      p.skipReceipt21=true
      game.stop13()
      fn?.()
    }
    stock.onclick=()=>{
      if(state?.panel!==panel)return
      const message=game.stock21(id)
      msg.textContent=message
      if(game.yardFish21().some(x=>x.id===id)){
        panel.querySelector('.story21').textContent='已入塘　·　'+game.yardFish21().length+' / 24 尾'
        game.ding?.(1120)
        stock.textContent='去看鱼塘'
        stock.onclick=()=>leave(()=>game.pondView21(id))
      }else{
        stock.textContent='整理鱼塘'
        stock.onclick=()=>leave(()=>game.pondView21(id))
      }
    }
    duel.onclick=()=>leave(()=>game.compare20('',id))
    more.onclick=()=>{
      if(state?.panel!==panel)return
      closeTrophy21(p)
      game.E13.elapsed=0
      p.stage='release';p.next=game.clock;p.t=game.clock-1
    }
    exit.onclick=()=>leave()
    const turn=panel.querySelector('.turn21')
    let drag
    const tilt=delta=>{state.pitch=Math.max(-1.44,Math.min(1.44,state.pitch+delta))}
    turn.onpointerdown=e=>{
      if(!e.isPrimary)return
      drag=[e.clientX,e.clientY??0];turn.setPointerCapture(e.pointerId)
    }
    turn.onpointermove=e=>{
      if(drag==null||!e.isPrimary||!state)return
      state.yaw+=(e.clientX-drag[0])*6/Math.min(650,innerWidth)
      tilt(((e.clientY??0)-drag[1])*3.4/Math.min(640,innerHeight))
      drag=[e.clientX,e.clientY??0]
    }
    turn.onlostpointercapture=turn.onpointerup=turn.onpointercancel=()=>{drag=null}
    function key(e){
      if(e.ctrlKey||e.metaKey||e.altKey||e.key==='Tab')return
      if(e.code==='Enter'&&panel.contains(e.target))return
      e.preventDefault();e.stopImmediatePropagation()
      if(e.code==='ArrowLeft')state.yaw-=.15
      if(e.code==='ArrowRight')state.yaw+=.15
      if(e.code==='ArrowUp')tilt(-.11)
      if(e.code==='ArrowDown')tilt(.11)
      if(!e.repeat&&e.code==='Space')more.click()
      if(!e.repeat&&e.key==='Escape')exit.click()
    }
    p.trophyOpen21=game.trophyOpen21=true
    state={p,panel,key,start:performance.now(),yaw:kind===14?-1.26:-.16,pitch:kind===14?.78:.14,restore,still:!!matchMedia('(prefers-reduced-motion: reduce)').matches,
      size:bounds.getSize(game.v(0,0,0)),center:bounds.getCenter(game.v(0,0,0))}
    document.body.classList.add('trophy21')
    game.canvas.classList.add('prizeLake21')
    game.canvas.dataset.grade21=level
    window.addEventListener('keydown',key,true)
    document.body.append(panel)
    stock.focus({preventScroll:true})
  }
  Object.assign(game,{trophy21,closeTrophy21,renderTrophy21})
}
