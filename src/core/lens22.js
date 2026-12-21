export function registerLens22(game) {
  // Keep the projection for maps and scripted shots independent of the lens
  // used for actual walking. All three paths use the same scene and collisions.
  let lens, button, previousBridge=false, manual, pitch=.13, yaw, previousWorld
  const free=()=>!game.E13.running&&!game.mini10&&!game.playing9&&!game.dining10&&!game.wide11&&
    !game.mischiefActive20&&!game.walk10&&!game.auto10&&!document.body.classList.contains("inShot9")&&game.zoom<2.06&&
    (game.level<=4||game.level===7&&game.shop7!=='drive')
  const onBridge=()=>game.level===4 && game.bridgeRise12(game.cat.position.x,game.cat.position.z)>.02
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
  let focal=1
  function focusEye22(f){
    if(Number.isFinite(f))focal=clamp(f,.18,1.12)
    return focal
  }
  function eye22(v,angle,tilt=.14,scale=1) {
    manual=!!v
    yaw=angle??game.rot
    pitch=tilt
    focusEye22(scale)
    game.heldHeading=null
    game.drag=null
    if(!v){game.focus.copy(game.cat.position);game.focus.y+=.5}
  }
  function toggleEye22(){
    if(free())eye22(!game.walkEye22)
  }
  function mode(){
    const ok=free(),bridge=onBridge()
    if(previousWorld!==game.world){
      previousWorld=game.world
      if(!manual)manual=undefined
      previousBridge=false
    }
    if(!bridge&&previousBridge&&manual===false)manual=undefined
    if(ok&&bridge&&!previousBridge&&manual==null) {
      yaw=game.walk ? game.cat.rotation.y-Math.PI : -Math.PI/2
      pitch=.12
      focusEye22(1)
    }
    if(ok) previousBridge=bridge
    const approach=bridge && game.E13.running && game.E13.stage==='travel' &&
      game.E13.queue[game.E13.index??0]?.id==='fish'
    game.walkEye22=(ok||approach) && (manual??bridge)
    if(document.body?.nodeType===1) {
      if(!button){
        button=document.createElement('button')
        button.id='eyes22'
        button.title='切换行走视角 (C) · 拖动环顾，滚轮或双指缩放'
        button.onclick=toggleEye22
        document.body.append(button)
      }
      const hide=!ok||game.dialog.open||!game.$('#planner13').hidden||game.$('#district').classList.contains('large')||game.$('#bench').open
      if(button.hidden!==hide)button.hidden=hide
      const label=game.walkEye22?'跟随视角':'第一人称'
      if(button.textContent!==label)button.textContent=label
    }
    return ok
  }
  function gaze22(dx,dy,origin) {
    if(!origin)return [yaw??game.rot,pitch]
    yaw=origin[0]-dx*.005*focal*game.opts.drag
    pitch=clamp(origin[1]-dy*.004*focal*game.opts.drag*(game.opts.invert?-1:1),-1.13,1.28)
  }
  function heading22(){
    return game.walkEye22?(yaw??game.rot):game.rot
  }
  function projection(ratio,fov,near=.025){
    lens??=new game.T.PerspectiveCamera(fov,ratio,near,420)
    if(lens.aspect!==ratio||lens.fov!==fov||lens.near!==near) {
      Object.assign(lens,{aspect:ratio,fov,near})
      lens.updateProjectionMatrix()
    }
    return lens
  }
  function fishCamera22(p,ratio,dt){
    const b=p.bank21||{x:game.cat.position.x,z:game.cat.position.z,dx:1,dz:0,rise:0,angle:0}
    const {x,z,dx,dz,angle,rise}=b
    // Lean up to the near edge of the actual railing, without moving the cat.
    const wall=dx>0&&x<=5?(5.16-x)/dx:rise>0?(3.04-Math.abs(z+46))/Math.abs(dz||1):
      b.name==='湖心亭'?(Math.abs(dx)>.8?(5.12-Math.abs(x-50)):(4.12-Math.abs(z+64))):.34
    const forward=clamp(wall,.18,1.98)
    const height=rise+1.28
    const f=p.fight
    const point=p.hook?.position
    const landed=p.stage==='lift'||p.stage==='land'
    const inWater=point&&['fight','wait','bite','lift','land'].includes(p.stage)
    // Keep the angler steady while the float drifts and bobs in the current.
    const waiting=(p.stage==='wait'||p.stage==='bite')&&p.manual
    const reach=waiting?p.reach22+p.castX:inWater?point.x-x:3.08+p.reach22
    const range=Math.max(.25,reach-forward)
    const offset=waiting?p.castOffset:inWater?point.z-z:p.lane*.93||0
    const down=Math.atan2(height-(landed?point.y:-.20),range)
    const portrait=ratio<.87
    const target=(p.look22?.tilt||0)+clamp(down-(p.near?.02:landed?.035:portrait?.12:.103),-.45,1.18)
    const aim=(p.look22?.turn||0)+Math.atan2(offset,range)*(p.near||portrait?.91:f?.63:.31)
    const view=p.view22??={turn:aim,tilt:target,zoom:0}
    const k=1-Math.exp(-Math.min(.33,Math.max(0,dt))*(landed?13:7.5))
    const blend=(value,to)=>Math.abs(to-value)<.0008?to:value+(to-value)*k
    view.turn=blend(view.turn,aim)
    view.tilt=blend(view.tilt,target)
    view.zoom=blend(view.zoom,p.near?1:0)
    const cam=projection(ratio,(portrait?78:60)-view.zoom*(portrait?22:25))
    cam.position.set(x+forward*dx,height,z+forward*dz)
    cam.rotation.set(-view.tilt,-Math.PI/2-angle-view.turn,0,'YXZ')
    cam.updateMatrixWorld()
    return cam
  }
  function renderLens22(stage,ratio,dt,time){
    const old=game.cam, fish=stage?.type==='fish'
    const ok=mode()
    let cam=old
    if(fish)cam=fishCamera22(stage,ratio,dt)
    else if(game.walkEye22){
      cam=projection(ratio,ratio<.8?Math.min(88,86*focal+19*(1-focal)):70*focal,.047)
      const pt=game.cat.position
      cam.position.set(pt.x,1.12+(onBridge()?game.bridgeRise12(pt.x,pt.z):0),pt.z)
      cam.rotation.set(-pitch,yaw??game.rot,0,'YXZ')
    }else if(ok&&game.zoom<1.7){
      // A restrained perspective preserves the familiar room framing and makes
      // nearby objects move faster than distant buildings on a tracking shot.
      const fov=game.level===4?36:27
      cam=projection(ratio,fov,.10)
      cam.quaternion.copy(old.quaternion)
      cam.position.set(0,0,old.top/Math.tan(fov*Math.PI/360)).applyQuaternion(cam.quaternion).add(game.focus)
    }
    cam.updateMatrixWorld()
    game.cam=game.viewCam22=cam
    const hidden=[]
    let restore,restoreRod
    try {
      if(fish)restore=game.bankView21(stage)
      if(fish||game.walkEye22) {
        for(const o of [game.cat,game.petObj10]) if(o?.visible){o.visible=false;hidden.push(o)}
      }
      game.cull16()
      if(game.level===4){game.updateRegions();game.inkFrame();game.lotusFrame22(cam)
        game.anglerFrame23(time);game.fisheryFrame23(time);game.coastFrame23(time);game.channelFrame23(time)}
      game.groundWeather()
      game.waterFrame22(cam)
      if(fish)restoreRod=game.rod22(stage,cam,dt)
      game.renderHomeHD(time)
    } finally {
      restoreRod?.()
      restore?.()
      for(const o of hidden)o.visible=true
      game.cam=old
    }
  }
  Object.assign(game,{eye22,focusEye22,gaze22,toggleEye22,heading22,renderLens22,fishCamera22})
}
