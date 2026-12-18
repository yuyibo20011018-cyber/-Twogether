export function registerWheel(game) {
  const tau = Math.PI*2
  function wheelMotion(pivot,cabins) {
    const wheel = game.world19.wheel = {angle:0,last:game.clock,pivot,cabins}
    const lamps = game.wheelLamps ??= new game.T.MeshStandardMaterial({color:0xffecaa,emissive:0xffad4b})
    game.makeObj13(()=>{
      for(let i=0;i<48;i++){
        const a=i*tau/48
        const lamp=game.egg(0xffecaa,11.3*Math.cos(a),11.3*Math.sin(a),.28,.22,.22,.22)
        lamp.material=lamps
      }
    },pivot)
    // A rising boardwalk from the existing pier, then a level boarding platform.
    game.box(0xb38560,13.5,.29,-19,13.3,.16,2.2,0,.051)
    game.box(0xb38560,20,.62,-22.1,2.2,.16,5.9)
    for(let i=0;i<6;i++){
      for(let side of [-1,1]){
        game.cyl(0x75503a,8+i*2.1,.32+i*.107,-19+side,.11,1.24)
        game.egg(0xffdf89,8+i*2.1,.98+i*.107,-19+side,.22,.22,.22)
      }
    }
    wheel.place=angle=>{
      wheel.angle=angle
      pivot.rotation.z=angle
      for(const g of cabins)g.rotation.z=-angle
    }
    game.motions.push(()=>{
      if(!wheel.locked)wheel.place(wheel.angle+.075*(game.clock-wheel.last))
      wheel.last=game.clock
      lamps.emissiveIntensity=game.night ? 1.6+.55*Math.sin(game.clock*3):.15
    })
  }
  function rideWheel(p,x,z) {
    const w=game.world19.wheel, start=w.angle
    const pitch=tau/16, dock=Math.ceil(start/pitch)*pitch
    const cabin=w.cabins[(12-Math.round(dock/pitch)%16+16)%16]
    const controls=game.$('#wheelControls'), view=game.$('#wheelView')
    const smooth=t=>t*t*(3-2*t)
    const clamp=t=>Math.min(1,Math.max(0,t))
    const q=game.E13.queue[0]
    q.seconds=Math.max(24,q.seconds)
    w.locked=true
    controls.hidden=false
    view.textContent='看全景'
    view.onclick=()=>{p.wide=!p.wide;view.textContent=p.wide?'看 Lion':'看全景'}
    game.$('#wheelPhoto').onclick=()=>{
      if(!p.riding)return game.speak('上舱后就能拍照啦')
      try{
        game.r.render(game.scene,game.cam)
        const a=document.createElement('a')
        a.download='Lion-'+game.day()+'-'+Date.now()+'.png'
        a.href=game.canvas.toDataURL('image/png')
        a.click()
      }catch{game.speak('请用设备截图保存这一刻')}
    }
    p.reset=()=>{
      w.locked=false
      controls.hidden=true
      view.onclick=game.$('#wheelPhoto').onclick=null
      game.cat.position.set(x,.09,z)
      game.cat.rotation.set(0,.34,0)
      game.focus.set(x,.7,z)
      game.rot=.19; game.tilt=.68; game.zoom=1
    }
    p.play=t=>{
      const u=p.u=clamp(t/q.seconds), walk=clamp(Math.min(u,1-u)/.18)
      const a=clamp(walk/.7), b=clamp((walk-.7)/.3)
      const angle=dock+tau*smooth(clamp((u-.18)/.64))
      w.place(u<.15?start+(dock-start)*smooth(u/.15):angle)
      p.riding=u>=.18&&u<=.82
      if(p.riding){
        cabin.updateWorldMatrix(true,false)
        game.cat.position.copy(cabin.localToWorld(game.v(0,-1.91,0)))
        game.cat.rotation.y=.16+Math.sin(t)*.24
        game.head.rotation.x=-.15+.36*Math.sin(Math.PI*(u-.18)/.64)
      }else{
        const X=x+(20-x)*a
        game.cat.position.set(X,.16+.63*clamp((X-7)/13)+.035*Math.abs(Math.sin(16*t)),z+(-26-z)*b)
        game.cat.rotation.y=(b>0?Math.PI:Math.PI/2)+(u>.5?Math.PI:0)
        game.feet.forEach((f,i)=>f.position.y=.22+.094*Math.max(0,Math.sin(t*16+(i%2)*Math.PI)))
      }
      game.E13.summary=u<.18?'沿栈桥登舱':u>.82?'走下吊舱，回到湖畔':u<.46?'缓缓升空':u<.54?'到最高点啦，拍张照片吧':'从高处望向家'
    }
    p.play(0)
  }
  Object.assign(game,{wheelMotion,rideWheel})
}
