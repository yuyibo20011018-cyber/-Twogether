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
    // The north pier ends at x=11.5. Follow the outside of the A-frame to the open cabin door.
    const {x,z}=pivot.position
    for(let j=0;j<17;j++){
      game.box(j%2?0xdcb686:0xd4a874,x-8.25+j*.5,-.016,z,.49,.142,7.8)
    }
    for(let side of [-1,1]){
      game.box(0x876248,x,.83,z+side*3.84,16.6,.09,.105)
      for(let j=0;j<9;j++){
        game.cyl(0x785037,x-8+j*2,.46,z+side*3.84,.13,.9)
        game.egg(0xffdf89,x-8+j*2,.97,z+side*3.84,.21,.24,.21)
      }
    }
    for(let j=0;j<5;j++){
      const h=.129*(j+1)
      game.box(0xbf8b63,x,.055+h/2,z+3.02-j*.42,2.44,h,.42)
      game.box(0xffdb99,x,.052+h,z+3.20-j*.42,2.44,.018,.06)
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
    view.textContent='望李公堤'
    view.onclick=()=>{
      p.wide=!p.wide
      view.textContent=p.wide?'看 Lion':'望李公堤'
      const pos=game.cat.position
      if(p.wide)game.focus.set(20,10,-61)
      else game.focus.set(pos.x,pos.y+.6,pos.z)
    }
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
    const center=w.pivot.position
    const route=[[x,z],[center.x-7.65,center.z],[center.x-7.65,center.z+3.05],[center.x,center.z+3.05],[center.x,center.z]]
    let length=0
    const legs=route.slice(1).map(([X,Z],i)=>{
      const [A,B]=route[i], dx=X-A,dz=Z-B
      const distance=Math.hypot(dx,dz), from=length
      length+=distance
      return {A,B,dx,dz,from,distance}
    })
    p.play=t=>{
      const u=p.u=clamp(t/q.seconds), walk=clamp(Math.min(u,1-u)/.18)

      const angle=dock+tau*smooth(clamp((u-.18)/.64))
      w.place(u<.15?start+(dock-start)*smooth(u/.15):angle)
      p.riding=u>=.18&&u<=.82
      if(p.riding){
        cabin.updateWorldMatrix(true,false)
        game.cat.position.copy(cabin.localToWorld(game.v(0,-1.91,0)))
        game.cat.rotation.y=.16+Math.sin(t)*.24
        game.head.rotation.x=-.15+.36*Math.sin(Math.PI*(u-.18)/.64)
      }else{
        const at=walk*length
        const leg=legs.find(l=>at<=l.from+l.distance)||legs.at(-1)
        const f=clamp((at-leg.from)/leg.distance)
        const X=leg.A+leg.dx*f,Z=leg.B+leg.dz*f
        const rise=.645*clamp((3.23-(Z-center.z))/2.1)*clamp(X-center.x+1)
        game.cat.position.set(X,.145+rise+.035*Math.abs(Math.sin(16*t)),Z)
        game.cat.rotation.y=Math.atan2(leg.dx,leg.dz)+(u>.5?Math.PI:0)
        game.feet.forEach((f,i)=>f.position.y=.22+.094*Math.max(0,Math.sin(t*16+(i%2)*Math.PI)))
      }
      game.E13.summary=u<.18?'沿栈桥登舱':u>.82?'走下吊舱，回到湖畔':u<.46?'缓缓升空':u<.54?'到最高点啦，拍张照片吧':'从高处望向李公堤'
    }
    p.play(0)
  }
  Object.assign(game,{wheelMotion,rideWheel})
}
