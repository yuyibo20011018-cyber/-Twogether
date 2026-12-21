export function registerShore21(game){
  // Drag across the skyline, or hold the right mouse button to look around.
  // Release to return to the same sightline without steering or casting.
  game.scanShore22=(p,water)=>{
    let gesture
    const stop=e=>{
      if(!gesture || (e?.pointerId!=null&&e.pointerId!==gesture.id))return false
      p.look22=gesture=null
      return true
    }
    const down=e=>{
      if(e.currentTarget!==water||!e.isPrimary||p.stage!=='aim'||game.E13.paused||
        p.chargeAt!=null||document.hidden||!(e.button===2||e.button===0&&e.clientY<innerHeight*.29))return false
      e.preventDefault()
      gesture={x:e.clientX,y:e.clientY,id:e.pointerId}
      water.setPointerCapture?.(gesture.id)
      return true
    }
    const move=e=>{
      if(!gesture||e.pointerId!==gesture.id)return false
      const clamp=(v,min,max)=>Math.max(min,Math.min(v,max))
      p.look22={turn:clamp((e.clientX-gesture.x)/innerWidth*2.5,-1.29,1.29),
        tilt:clamp((gesture.y-e.clientY)/innerHeight*1.52,-.86,.75)}
      return true
    }
    water.oncontextmenu=e=>e.preventDefault()
    return {stop,down,move}
  }
}
