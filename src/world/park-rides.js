export function registerParkRides(game){
  // Windchime park add-on: coaster, rapids, pirate ship, bumper cars with family ride-along.
  // Builders run inside game.buildPark9 with the park kit (layout P, primitives b/e/d/hoop, block, lampHead,
  // night/dusk/season flags). Spot actions go in game.parkActs12[id]; save data stays under game.data.park9.rides12.
  const IDS=['coaster','rapids','pirate','bumper'],PI=Math.PI,TAU=PI*2,BOARD=1.1,ALIGHT=.9
  const sm=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
  const book=()=>{const b=game.data.park9??={stamps:[],best:0};return b.rides12??={}}
  const INFO={
    coaster:{name:'星轨过山车',coins:6,go:'坐第一排',text:'小车沿着星星铺成的轨道爬上树梢，一口气冲下来，再翻一个大圈。Lion 坐第一排，小波就在旁边。',hello:'抓紧扶手！爬到顶就要冲啦'},
    rapids:{name:'猫爪峡谷漂流',coins:6,go:'跳上皮筏',text:'圆圆的橡皮筏顺着猫爪峡谷打着转漂下去，最后从石崖上冲进水潭。全家坐一条船，可能会被溅湿哦。',hello:'皮筏出发啦，小心浪花！'},
    pirate:{name:'风帆海盗船',coins:5,go:'登船起航',text:'风帆海盗船会越荡越高，荡到最高处好像能碰到云。全家坐在船尾，最刺激的位置。',hello:'起锚！海盗船要荡起来啦'},
    bumper:{name:'碰碰猫车场',coins:5,go:'开车入场',text:'每人一辆猫耳朵碰碰车，四十秒里看谁撞得最多。方向键或 WASD 开车，手机按住左下角的圆盘。',hello:'绿灯亮了，开撞！'}
  }
  // guide ticks: a ride counts as done once it has been ridden to the end
  for(const id of IDS)(game.parkDoneBy12??={})[id]=()=>!!book()[id]?.n
  let R=null,api={},last=0,MAT=null,Q=null,pend=null
  const v=(x=0,y=0,z=0)=>new game.T.Vector3(x,y,z)
  // orient o so its local z follows f and local y leans to u (returns the side vector)
  const basis=(o,f,u)=>{
    const s=v().crossVectors(u,f).normalize(),w=v().crossVectors(f,s)
    MAT.makeBasis(s,w,f);o.quaternion.setFromRotationMatrix(MAT);return s
  }
  function rider(r,i,s,parent,x,y,z,ry=0,arms=-.9){
    if(!game.people[i])return null
    const o=game.resident15(i,s,{})
    parent.add(o);o.position.set(x,y-.5*s,z);o.rotation.set(0,ry,0)
    for(const k of ['RLeg','LLeg'])o.getObjectByName(k+i)?.rotation.set(-1.5,0,0)
    for(const k of ['Right','Left'])o.getObjectByName(k+i)?.rotation.set(arms,0,0)
    o.traverse(m=>{if(m.isMesh)m.castShadow=false})
    r.riders.push(o)
    return o
  }
  function reward(id){
    const rec=book()[id]??={n:0},a=INFO[id]
    rec.n=(rec.n||0)+1
    let msg=a.name+' · 第 '+rec.n+' 次'
    if(rec.day!==game.day()){rec.day=game.day();game.cash19(a.coins,a.name);msg+='　今日首乘 +'+a.coins+' 金币'}
    game.save()
    return msg
  }
  function begin(id){
    const a=api[id],sp=game.parkLayout12?.SPOTS.find(s=>s.id===id)
    if(!a||!sp||R||game.shop7!=='park')return false
    game.resetKeys();game.wake()
    if(game.dialog.open)game.dialog.close()
    const p=game.cat.position
    R={id,api:a,t0:game.clock,phase:'board',from:p.clone(),cam:[game.rot,game.tilt,game.zoom],riders:[],ry:game.cat.rotation.y}
    game.returnSpot=[...sp.queue];game.action='ride9';game.end=game.clock+(a.len||60)+40
    a.start(R)
    game.speak(INFO[id].hello+(id==='bumper'?'':'　点地面可提前下车'),2.6)
    game.ding(660)
    return true
  }
  function finish(done){
    const r=R;if(!r)return
    R=null
    try{r.api.stop?.(r,done)}catch(err){console.error(err)}
    for(const o of r.riders)o.removeFromParent()
    ;[game.rot,game.tilt,game.zoom]=r.cam
    game.cat.rotation.set(0,r.ry,0)
    if(game.action==='ride9')game.wake()
    if(done){
      const msg=reward(r.id)
      if(r.api.done)r.api.done(r,msg)
      else{game.speak(msg,3.4);game.ding(880)}
    }
  }
  // the park world was torn down mid-ride (go() to another scene, or a time-of-day rebuild). go() has already
  // wiped game.motions, so frame() will never call finish(). Drop the ride here, put Lion upright and leave the
  // camera alone: the next scene sets its own. A same-tick rebuild of the park gets the pre-ride view back in frame().
  function bail(){
    const r=R;if(!r)return
    R=null
    try{r.api.stop?.(r,false)}catch(err){console.error(err)}
    for(const o of r.riders)o.removeFromParent()
    game.cat.rotation.set(0,r.ry,0)
    pend={cam:r.cam,clock:game.clock}
  }
  game.rides12={begin,finish,bail,get active(){return R},api:()=>api,book}
  game.parkActs12??={}
  for(const id of IDS)game.parkActs12[id]=()=>{
    const a=INFO[id],rec=book()[id],today=rec?.day===game.day()
    if(!api[id])return
    game.show(a.name,a.text+'\n'+(rec?.n?'已乘坐 '+rec.n+' 次　':'')+(today?'今天的乘坐奖励已领取':'今天第一次乘坐 +'+a.coins+' 金币'),[[a.go,()=>begin(id)],['再逛逛',()=>{}]])
  }
  // one shared frame hook: ambient motion for every ride, then the active ride, boarding and alighting hops
  function frame(){
    const now=game.clock,dt=Math.min(.35,Math.max(0,now-last))
    last=now
    if(pend){if(game.shop7==='park')[game.rot,game.tilt,game.zoom]=pend.cam;pend=null}
    if(R&&(game.action!=='ride9'||game.shop7!=='park'))finish(false)
    for(const k in api)api[k].idle?.(dt,now)
    const r=R;if(!r)return
    const a=r.api,cat=game.cat,k=1-Math.exp(-dt*2.4)
    game.rot+=(a.cam[0]-game.rot)*k;game.tilt+=(a.cam[1]-game.tilt)*k;game.zoom+=(a.cam[2]-game.zoom)*k
    if(r.phase==='board'){
      a.hold?.(dt,r)
      const e=Math.min(1,(now-r.t0)/BOARD),seat=a.seat(r)
      cat.position.lerpVectors(r.from,seat.p,sm(e));cat.position.y+=Math.sin(PI*e)*1.2
      if(e<1)cat.rotation.set(0,Math.atan2(seat.p.x-r.from.x,seat.p.z-r.from.z),0);else cat.quaternion.copy(seat.q)
      if(e>=1){r.phase='ride';r.rt0=now}
    }else if(r.phase==='ride'){
      const over=a.tick(now-r.rt0,dt,r)===true
      const seat=a.seat(r);cat.position.copy(seat.p);cat.quaternion.copy(seat.q)
      if(over){r.phase='alight';r.at0=now;r.off=seat.p.clone()}
    }else{
      a.hold?.(dt,r)
      const e=Math.min(1,(now-r.at0)/ALIGHT),[x,z]=game.returnSpot||[r.from.x,r.from.z],to=v(x,.09,z)
      cat.position.lerpVectors(r.off,to,sm(e));cat.position.y+=Math.sin(PI*e)*1.1
      cat.rotation.set(0,Math.atan2(to.x-r.off.x,to.z-r.off.z),0)
      if(e>=1)return finish(true)
    }
    const f=a.focus?.(r);if(f)game.focus.lerp(f,.6)
  }
  ;(game.parkAddons12??=[]).push(K=>{
    if(R)bail()
    if(pend&&pend.clock!==game.clock)pend=null
    game.world.addEventListener('removed',bail)
    MAT??=new game.T.Matrix4();Q??=game.cat.quaternion.constructor
    api={};last=game.clock
    const T=game.T,G=game.geo,P=K.P,lit=K.night||K.dusk,winter=K.season===3,hash=K.hash
    const UP=v(0,1,0),GOLD=0xffbc3d,CREAM=0xfff3dc
    const geo={
      cyl:G.cyl8R12??=new T.CylinderGeometry(.5,.5,1,8),
      rod:G.rod5R12??=new T.CylinderGeometry(.5,.5,1,5,1,true),
      ball:G.ball8R12??=new T.SphereGeometry(.5,8,6),
      blob:G.blob6R12??=new T.SphereGeometry(.5,6,4),
      crag:G.crag5R12??=new T.CylinderGeometry(.3,.5,1,5,1),
      cone:G.cone6R12??=new T.ConeGeometry(.5,1,6,1),
      tube:G.torusR12??=new T.TorusGeometry(.78,.26,5,12),
      ring:G.ringR12??=new T.TorusGeometry(.5,.07,4,12),
      star:G.starR12??=(()=>{
        const s=new T.Shape()
        for(let k=0;k<10;k++){const a=PI/2+k*PI/5,r=k%2?.2:.5;k?s.lineTo(r*Math.cos(a),r*Math.sin(a)):s.moveTo(r*Math.cos(a),r*Math.sin(a))}
        const g=new T.ExtrudeGeometry(s,{depth:.12,bevelEnabled:false});g.translate(0,0,-.06);return g
      })()
    }
    const M=(g,c,x,y,z,sx=1,sy=sx,sz=sx,rz=0,ry=0)=>game.mesh(g,c,x,y,z,sx,sy,sz,rz,ry)
    const B=(c,x,y,z,w,h,d,rz=0,ry=0)=>game.mesh(game.cube,c,x,y,z,w,h,d,rz,ry)
    const bar=(g,c,a,b,r)=>{const d=v().subVectors(b,a),len=d.length()||1e-3,o=game.mesh(g,c,(a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2,r,len,r);o.quaternion.setFromUnitVectors(UP,d.divideScalar(len));return o}
    const glow=o=>{if(lit)o.material=game.glow20;return o}
    const bulb=(x,y,z,s=.14)=>glow(M(geo.ball,lit?0xfff1c4:CREAM,x,y,z,s))
    // closed Catmull-Rom path, resampled to equal steps with forward / up / side frames.
    // bank leans the up vector into turns; samples flagged 'loop' point their up at the loop centre.
    function track(C,ds0,o={}){
      const n=C.length,dense=[]
      for(let i=0;i<n;i++){
        const a=C[(i-1+n)%n],b=C[i],c=C[(i+1)%n],d=C[(i+2)%n]
        for(let k=0;k<8;k++){const t=k/8,t2=t*t,t3=t2*t,f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t2+(3*b[j]-a[j]-3*c[j]+d[j])*t3);dense.push([f(0),f(1),f(2),b[3]])}
      }
      const m=dense.length,cum=[0]
      for(let i=1;i<=m;i++){const a=dense[i-1],b=dense[i%m];cum[i]=cum[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])}
      const L=cum[m],N=Math.round(L/ds0),ds=L/N,Pp=[],flag=[]
      for(let i=0,j=0;i<N;i++){
        const s=i*ds;while(cum[j+1]<s)j++
        const a=dense[j],b=dense[(j+1)%m],t=(s-cum[j])/((cum[j+1]-cum[j])||1)
        Pp.push(v(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t));flag.push(a[3])
      }
      const nx=i=>(i%N+N)%N
      const F=Pp.map((p,i)=>v().subVectors(Pp[nx(i+1)],Pp[nx(i-1)]).normalize())
      const raw=F.map((f,i)=>{const a=v().subVectors(F[nx(i+1)],F[nx(i-1)]).divideScalar(2*ds);return v(a.x,0,a.z)})
      const U=[],S=[]
      for(let i=0;i<N;i++){
        let u
        if(o.loop&&flag[i]==='loop')u=v(o.loop[0]-Pp[i].x,o.loop[1]-Pp[i].y,0).normalize()
        else{
          const h=v();for(let k=-4;k<=4;k++)if(flag[nx(i+k)]!=='loop')h.add(raw[nx(i+k)])
          h.multiplyScalar((o.bank||0)/9)
          const l=h.length(),cap=Math.tan(o.max||.7);if(l>cap)h.multiplyScalar(cap/l)
          u=v(h.x,1,h.z)
        }
        u.addScaledVector(F[i],-u.dot(F[i])).normalize()
        const s=v().crossVectors(u,F[i]).normalize()
        U.push(v().crossVectors(F[i],s));S.push(s)
      }
      const at=s=>{s=((s%L)+L)%L;const q=s/ds,i=Math.floor(q)%N,k=nx(i+1),t=q-Math.floor(q);return {p:Pp[i].clone().lerp(Pp[k],t),f:F[i].clone().lerp(F[k],t).normalize(),u:U[i].clone().lerp(U[k],t).normalize(),i}}
      return {P:Pp,F,U,S,N,ds,L,flag,at,nx}
    }
    const pathKit=C=>({
      line:(x0,z0,y0,x1,z1,y1,f='',ease=t=>t)=>{const n=Math.max(1,Math.round(Math.hypot(x1-x0,z1-z0,y1-y0)/.9));for(let k=0;k<n;k++){const t=k/n;C.push([x0+(x1-x0)*t,y0+(y1-y0)*ease(t),z0+(z1-z0)*t,f])}},
      arc:(cx,cz,r,a0,a1,y0,y1,f='',ease=t=>t)=>{const n=Math.max(2,Math.round(Math.abs(a1-a0)*r/.9));for(let k=0;k<n;k++){const t=k/n,a=a0+(a1-a0)*t;C.push([cx+r*Math.cos(a),y0+(y1-y0)*ease(t),cz+r*Math.sin(a),f])}}
    })
    const seatPose=(obj,local,ry)=>{
      obj.updateMatrixWorld(true)
      return {p:obj.localToWorld(local.clone()),q:obj.getWorldQuaternion(new Q()).multiply(new Q().setFromAxisAngle(UP,ry))}
    }
    const target=(obj,id)=>{const sp=P.SPOTS.find(s=>s.id===id);game.targets.push([obj,...sp.queue,()=>game.parkActs12[id]?.(sp)])}

    // ── 1 · 星轨过山车: station by the north-east trail, chain lift, banked drop, camel hump, loop, bunny hop ──
    function coaster(){
      const C=[],{line,arc}=pathKit(C),PURP=0x5b5fc7
      line(35,-30.2,.6,31.4,-30.2,.6,'st')
      arc(31.4,-31.8,1.6,PI/2,PI,.6,.8)
      line(29.8,-31.8,.8,29.8,-38.4,7.0,'lift')
      arc(31.2,-38.4,1.4,PI,1.5*PI,7.0,7.3,'lift')
      line(31.2,-39.8,7.3,33.4,-39.8,6.9)
      arc(33.4,-36.6,3.2,-PI/2,0,6.9,1.2,'',sm)
      for(let k=0,n=14;k<n;k++){const t=k/n;C.push([36.6,t<.525?1.2+2.2*sm(t/.525):.9+2.5*sm((1-t)/.475),-36.6+12.2*t,''])}
      arc(34.8,-24.4,1.8,0,PI/2,.9,.9)
      line(34.8,-22.6,.9,32.6,-22.6,.9)
      for(let k=0,n=16;k<n;k++){const a=k/n*TAU;C.push([32.6-2*Math.sin(a),2.9-2*Math.cos(a),-22.6+1.4*sm(k/n),'loop'])}
      line(32.6,-21.2,.9,31.6,-21.2,.9)
      arc(31.6,-19.4,1.8,-PI/2,-1.5*PI,.9,.9)
      for(let k=0,n=6;k<n;k++){const t=k/n;C.push([31.6+4.8*t,.9+1.1*Math.sin(PI*t),-17.6,''])}
      arc(36.4,-19.2,1.6,PI/2,0,.9,.9)
      line(38,-19.2,.9,38,-28.6,.7)
      arc(36.4,-28.6,1.6,0,-PI/2,.7,.6)
      line(36.4,-30.2,.6,35,-30.2,.6,'st')
      const TR=track(C,.5,{bank:1.25,max:.8,loop:[32.6,2.9]}),{P:Pt,F,U,S,N,flag}=TR
      // rails, spine, sleepers, chain
      for(let i=0;i<N;i++){
        const j=(i+1)%N
        for(const w of [-.3,.3])bar(geo.rod,GOLD,Pt[i].clone().addScaledVector(S[i],w),Pt[j].clone().addScaledVector(S[j],w),.085)
        bar(geo.rod,PURP,Pt[i].clone().addScaledVector(U[i],-.2),Pt[j].clone().addScaledVector(U[j],-.2),.17)
        if(i%2===0){const o=B(0x3f4380,0,0,0,.74,.07,.12);o.position.copy(Pt[i]).addScaledVector(U[i],-.1);basis(o,F[i],U[i])}
        if(flag[i]==='lift'){const o=B(0x2b2b3a,0,0,0,.14,.05,.42);o.position.copy(Pt[i]).addScaledVector(U[i],-.03);basis(o,F[i],U[i])}
        if(lit&&flag[i]==='loop'&&i%2===0)bulb(...Pt[i].clone().addScaledVector(U[i],-.36).toArray(),.11)
      }
      // supports, skipped where a lower stretch of track runs underneath
      for(let i=0;i<N;i+=4){
        const p=Pt[i],u=U[i]
        if(flag[i]==='loop'||flag[i]==='st'||u.y<.55)continue
        const top=p.clone().addScaledVector(u,-.32)
        if(top.y<.2)continue
        if(Pt.some((q,j)=>Math.min(Math.abs(j-i),N-Math.abs(j-i))>6&&q.y<p.y-.6&&Math.hypot(q.x-p.x,q.z-p.z)<1.15))continue
        if(top.y<1.3){B(0x8d90c4,top.x,top.y/2,top.z,.16,top.y,.16);continue}
        M(geo.cyl,CREAM,top.x,top.y/2,top.z,.22,top.y,.22)
        M(geo.cyl,0xb9b09a,top.x,.07,top.z,.46,.14,.46)
        const o=B(PURP,0,0,0,.56,.12,.22);o.position.copy(top);basis(o,F[i],u)
        if(top.y>3.4)B(PURP,top.x,top.y*.5,top.z,.3,.12,.3)
      }
      // the loop stands on two splayed legs; a star turns at its heart
      for(const [a,b,z] of [[29.3,30.5,-22.38],[35.9,34.7,-21.42]]){
        bar(geo.cyl,CREAM,v(a,0,z),v(b,2.9,z),.22);M(geo.cyl,0xb9b09a,a,.07,z,.5,.14,.5)
        bar(geo.rod,PURP,v((a+b)/2,1.45,z),v(32.6,.9,z+(z<-22?.1:-.1)),.1)
      }
      const heart=M(geo.star,lit?0xfff1c4:GOLD,32.6,2.9,-21.9,1.3,1.3,1.6);heart.userData.dynamic=true;glow(heart)
      // station: boarding deck, chime-cap roof with a star, bells along the eave
      B(0xd8c9a8,33.3,.25,-29.2,4.2,.5,.9);B(0xb9a37f,33.3,.02,-29.2,4.4,.04,1.1)
      B(0xcdb994,31.0,.12,-29.2,.4,.24,.8)
      for(let x=31.6;x<=35.1;x+=.7)B(0x4a4f8f,x,.72,-28.8,.06,.44,.06)
      B(GOLD,33.4,.95,-28.8,3.6,.06,.06)
      for(const x of [31.3,35.2])for(const z of [-28.85,-31.1])M(geo.cyl,0x4a4f8f,x,1.5,z,.16,3,.16)
      B(PURP,33.25,3.05,-29.95,4.5,.16,2.7);B(CREAM,33.25,3.22,-29.95,4.1,.14,2.3);B(PURP,33.25,3.4,-29.95,3.2,.2,1.5)
      for(let k=0;k<9;k++)B(k%2?CREAM:GOLD,31.25+k*.5,2.88,-28.62,.46,.22,.05)
      for(let x=31.6;x<=35;x+=.85){M(geo.cone,GOLD,x,2.68,-28.75,.16,.2,.16);M(geo.ball,GOLD,x,2.55,-28.75,.06)}
      glow(M(geo.star,lit?0xfff1c4:GOLD,33.25,4.0,-29.95,1.1,1.1,1))
      for(const x of [31.3,35.2])bulb(x,2.75,-28.7,.16)
      K.block(33.4,-29.2,3.9,.9)
      // train: three cars, front car with a star nose and headlamps
      const tones=[[PURP,GOLD],[0x2f8f9d,CREAM],[0xe2574c,GOLD]]
      const cars=tones.map(([c,t],k)=>{
        const g=game.makeObj13(()=>{
          B(0x34385e,0,.14,0,.82,.12,1.06)
          for(const sx of [-.36,.36])for(const sz of [-.34,.34])B(0x22232e,sx,.06,sz,.12,.16,.2)
          B(c,0,.4,0,.9,.4,1.0);B(t,0,.5,0,.94,.06,1.04)
          B(0x262a4d,0,.62,.02,.74,.05,.72)
          B(c,0,.84,-.38,.86,.44,.1);B(t,0,1.06,-.38,.86,.05,.12)
          B(GOLD,0,.86,.2,.76,.05,.05);for(const sx of [-.38,.38])B(GOLD,sx,.74,.2,.04,.2,.04)
          if(!k){
            M(geo.ball,c,0,.38,.52,.9,.42,.5);M(geo.star,t,0,.5,.79,.34,.34,.4)
            for(const sx of [-.28,.28])bulb(sx,.34,.74,.12)
          }
        })
        game.batch(g);return g
      })
      target(cars[0],'coaster')
      const S0=3.2,st={s:S0,v:0,run:false,goal:S0,wait:8,done:false}
      const place=()=>cars.forEach((g,k)=>{const a=TR.at(st.s-k*1.3);g.position.copy(a.p).addScaledVector(a.u,.07);basis(g,a.f,a.u)})
      const advance=dt=>{
        const n=Math.ceil(dt/.02),h=dt/n
        for(let q=0;q<n;q++){
          const a=TR.at(st.s-1.3),fl=flag[a.i],rem=st.goal-st.s
          if(fl==='lift')st.v+=(1.6-st.v)*Math.min(1,h*4)
          else st.v+=(-5.4*a.f.y-.06-.002*st.v*st.v)*h
          if(rem<7)st.v=Math.min(st.v,Math.max(.45,Math.sqrt(4.4*Math.max(0,rem))))
          else st.v=Math.max(st.v,1.2)
          st.s+=st.v*h;st.top=Math.max(st.top||0,TR.at(st.s).p.y)
          if(st.s>=st.goal){st.s=S0;st.v=0;st.run=false;return true}
        }
        return false
      }
      place()
      let spin=0
      api.coaster={...INFO.coaster,len:40,cam:[-.2,.55,1.2],TR,st,
        idle(dt){
          spin+=dt;heart.rotation.y=spin*1.4
          if(R?.id==='coaster')return
          if(!st.run){st.wait-=dt;if(st.wait<=0){st.run=true;st.goal=S0+TR.L}}
          else if(advance(dt))st.wait=16
          place()
        },
        start(r){
          st.s=S0;st.v=0;st.run=false;st.top=0;place()
          rider(r,2,.34,cars[0],-.21,.66,-.04,0,-1.1);rider(r,0,.34,cars[1],-.21,.66,-.04,0,-1.1);rider(r,1,.34,cars[1],.21,.66,-.04,0,-1.1);rider(r,3,.34,cars[2],.21,.66,-.04,0,-1.1)
        },
        tick(t,dt){
          if(!st.run){st.run=true;st.goal=S0+TR.L}
          const over=advance(dt);place()
          return over
        },
        stop(){st.wait=16},
        seat:()=>seatPose(cars[0],v(.21,.62,-.04),0),
        focus:()=>{const p=game.cat.position;return v(p.x*.92,1.05+p.y*.6,p.z-1.5)}
      }
    }

    // ── 2 · 猫爪峡谷漂流: red-rock canyon river, rafts that spin, a lift up the mesa and a waterfall drop ──
    function rapids(){
      const C=[],{line,arc}=pathKit(C)
      line(-30.6,-14.4,0,-33.8,-14.4,0,'st')
      arc(-33.8,-16.2,1.8,PI/2,PI,0,0)
      for(let k=0,n=18;k<n;k++){const t=k/n;C.push([-35.6+.55*Math.sin(t*PI*3)*Math.sin(t*PI),0,-16.2-17.2*t,t>.12&&t<.88?'rap':''])}
      arc(-33.6,-33.4,2,PI,1.5*PI,0,0)
      line(-33.6,-35.4,0,-30.6,-35.4,3,'lift')
      arc(-30.6,-33.6,1.8,-PI/2,0,3,3,'top')
      for(let k=0,n=5;k<n;k++){const t=k/n;C.push([-28.8,3*(1-Math.pow(t,1.5)),-33.6+4*t,'drop'])}
      for(let k=0,n=15;k<n;k++){const t=k/n;C.push([-28.8-.45*Math.sin(t*PI*2.5)*Math.sin(t*PI),0,-29.6+13.4*t,t<.16?'pool':t<.8?'rap':''])}
      arc(-30.6,-16.2,1.8,0,PI/2,0,0)
      const TR=track(C,.5),{P:Pt,F,U,S,N,flag,ds}=TR
      // speed along the river: slow at the dock and on the lift, quick in the rapids, very fast down the chute
      const speed=Pt.map((p,i)=>flag[i]==='drop'?1.4+Math.sqrt(14*Math.max(0,3-p.y)):({st:.85,lift:.95,top:1.2,rap:2.3,pool:2.6}[flag[i]]??1.7))
      const vv=speed.map((s,i)=>{if(flag[i]==='drop'||flag[i]==='top')return s;let a=0,n=0;for(let k=-3;k<=3;k++){const j=TR.nx(i+k);if(flag[j]!=='drop'){a+=speed[j];n++}}return a/n})
      const tt=[0];for(let i=0;i<N;i++)tt.push(tt[i]+ds/vv[i])
      const PER=tt[N]
      const sAt=tau=>{tau=((tau%PER)+PER)%PER;let lo=0,hi=N;while(hi-lo>1){const m=(lo+hi)>>1;if(tt[m]<=tau)lo=m;else hi=m}return (lo+(tau-tt[lo])/(tt[lo+1]-tt[lo]))*ds}
      const iSplash=Math.max(0,flag.findIndex((f,i)=>f==='pool'&&flag[TR.nx(i-1)]==='drop')),sSplash=iSplash*ds
      const iBoard=Math.round(1.6/ds)
      const cen=v(-32.2,0,-25)
      const rock=[0xc98d5f,0xb9774e,0xd8a374,0xa9694a],moss=winter?0xf2f6f8:0x7aa860
      const crag=(x,z,w,h,r)=>{
        M(geo.crag,rock[Math.floor(r*4)%4],x,h*.45,z,w,h*.92,w*.82,(r-.5)*.25,r*7)
        M(geo.crag,rock[Math.floor(r*9)%4],x+w*.28,h*.25,z+w*.2,w*.7,h*.5,w*.6,.2,r*11)
        if(r>.45)M(geo.blob,moss,x,h*.9,z,w*.55,.22,w*.45)
      }
      // water, a sandy bed, flume walls on the lift and chute, conveyor slats
      const water=lit?0x2d6a88:0x56b8cc,deep=lit?0x21506e:0x3d98b8
      for(let i=0;i<N;i++){
        const p=Pt[i],f=F[i],u=U[i],len=ds*1.3
        const w=B(water,0,0,0,2.3,.06,len);w.position.copy(p).addScaledVector(u,.06);basis(w,f,u)
        const c=B(deep,0,0,0,1.1,.06,len);c.position.copy(p).addScaledVector(u,.075);basis(c,f,u)
        if(p.y<.15){const bed=B(0xc8ad83,0,0,0,2.9,.05,len);bed.position.copy(p).addScaledVector(u,.02);basis(bed,f,u)}
        else{
          for(const sd of [-1.22,1.22]){const o=B(0x8b5a3c,0,0,0,.14,.55,len);o.position.copy(p).addScaledVector(S[i],sd).addScaledVector(u,.22);basis(o,f,u)}
          const o=B(0x6e4a34,0,0,0,2.5,.12,len);o.position.copy(p).addScaledVector(u,-.04);basis(o,f,u)
          if(i%3===0)for(const sd of [-1,1]){const q=p.clone().addScaledVector(S[i],sd*1.05);if(q.y>.5)M(geo.cyl,0x7a4b34,q.x,q.y/2,q.z,.18,q.y,.18)}
        }
        if(flag[i]==='lift'){const o=B(0x3a3a44,0,0,0,1.9,.04,.14);o.position.copy(p).addScaledVector(u,.1);basis(o,f,u)}
      }
      // canyon walls: tall red rock on the outer banks, low stones on the island side and at the dock
      for(let i=0;i<N;i+=2){
        const p=Pt[i];if(p.y>.15||flag[i]==='st'||flag[i]==='drop')continue
        for(const sd of [-1,1]){
          const dir=S[i].clone().multiplyScalar(sd),outer=dir.dot(v(p.x-cen.x,0,p.z-cen.z))>0,r=hash(p.x*3+sd,p.z*5)
          const q=p.clone().addScaledVector(dir,1.55+r*.35)
          if(q.z>-16.4&&(!outer||q.x>-30.5))continue
          if(Math.hypot(q.x+27.2,q.z+11)<3.3)continue
          const west=p.x<-34.4&&p.z<-16,east=p.x>-30,north=p.z<-33
          const h=outer?(west?1.8+r*1.4:north?1.5+r*1.1:east?.9+r*.9:.7+r*.5):(north?.45+r*.3:.6+r*.6)
          crag(q.x,q.z,.9+r*.5,h,r)
          if(outer&&west&&i%4===0){const q2=q.clone().addScaledVector(dir,.9);crag(q2.x,q2.z,1.2+r*.5,h+.9,1-r)}
        }
      }
      // the mesa that carries the flume, and a cascade on its eastern face into a side pool
      for(const [x,z,w,h] of [[-31.6,-37.2,2,3.1],[-29.4,-37.4,2.2,3.4],[-27.2,-36.4,2,3.2],[-26.4,-34.4,2,3.3],[-26.7,-33.1,1.5,3.1],[-31.4,-32.4,1.4,2.2],[-27.6,-32.2,.9,1.3],[-25.8,-32.3,1,1.7]])crag(x,z,w,h,hash(x,z))
      M(geo.cyl,water,-27.2,.03,-30.9,2.2,.05,1.8)
      B(0x9fdcec,-26.75,1.55,-32.25,1.5,3.1,.08);B(0xd6f2f8,-26.75,1.55,-32.19,.7,3.1,.04);B(0xa9694a,-26.75,3.12,-32.3,1.9,.22,.5)
      const streaks=game.makeObj13(()=>{for(let c=0;c<6;c++){const dx=-.5+c*.2+hash(c,4)*.06,ph=hash(c,9)*.6;for(let m=0;m<5;m++)if(.35+ph+m*.6<2.8)B(0xffffff,-26.75+dx*.95,.35+ph+m*.6,-32.15,.05,.22+hash(c,m)*.18,.04)}})
      game.batch(streaks)
      for(let k=0;k<5;k++)M(geo.blob,0xf6fcff,-27.4+k*.3,.08,-31.5+(k%2)*.3,.4,.16,.3)
      // the island: a paw-print of flat stones, pines and shrubs
      const px=-32.2,pz=-23.4
      M(geo.cyl,0xd9c7a2,px,.1,pz,1.6,.2,1.3)
      for(const [dx,dz] of [[-.95,-.95],[-.35,-1.35],[.35,-1.35],[.95,-.95]])M(geo.cyl,0xd9c7a2,px+dx,.1,pz+dz,.62,.2,.7)
      for(const [x,z,h] of [[-32.4,-28.6,3.4],[-31.6,-19.4,3],[-33,-17.6,2.6],[-31.4,-30.6,2.8],[-33.2,-26.6,2.4]]){
        M(geo.cyl,0x6a4330,x,h*.16,z,.2,h*.32,.2)
        for(let q=0;q<3;q++)M(geo.cone,q?0x3e7d5a:0x2f6a4f,x,h*(.42+q*.17),z,(1.5-q*.4)*.9,h*.36,(1.5-q*.4)*.9)
        if(winter)M(geo.cone,0xf2f6f8,x,h*.9,z,.4,h*.14,.4)
      }
      for(const [x,z] of [[-31.2,-24.8],[-33.3,-21.6],[-31.3,-21.4],[-33.1,-29.6]])M(geo.blob,winter?0x7c9f8c:0x6a9d58,x,.3,z,1.1,.6,.9)
      // foam: two batched sets of crests that take turns, so the rapids flicker without per-blob updates
      const foam=[0,1].map(set=>{
        const g=game.makeObj13(()=>{
          for(let i=set;i<N;i+=2){
            if(flag[i]!=='rap'&&flag[i]!=='pool')continue
            const r=hash(i*1.7,set+3),p=Pt[i].clone().addScaledVector(S[i],(r-.5)*1.6)
            M(geo.blob,0xf6fcff,p.x,.1,p.z,.34+r*.3,.1,.26+r*.2,0,r*6)
          }
        })
        game.batch(g);return g
      })
      // dock and boathouse: a paw sign above the loading stage
      B(0xa8794e,-31.9,.18,-12.8,4.4,.16,.8);B(0x8b5a3c,-31.9,.08,-12.8,4.5,.06,.9)
      for(let x=-33.9;x<=-29.9;x+=1)M(geo.cyl,0x6e4a34,x,.1,-12.42,.12,.4,.12)
      for(const x of [-34.1,-29.6])for(const z of [-12.5,-15.9]){M(geo.cyl,0x7a4b34,x,1.3,z,.18,2.6,.18)}
      B(0x2f8f9d,-31.85,2.68,-14.2,5,.16,4.1);B(CREAM,-31.85,2.84,-14.2,4.4,.14,3.4);B(0x2f8f9d,-31.85,3.0,-14.2,3.4,.18,2.2)
      for(let k=0;k<10;k++)B(k%2?CREAM:0xe2574c,-34.1+k*.5,2.5,-12.12,.46,.22,.05)
      B(CREAM,-31.85,3.6,-13.6,1.6,1.1,.1)
      M(geo.cyl,0xe2574c,-31.85,3.48,-13.53,.5,.04,.42).rotation.x=PI/2
      for(const [dx,dy] of [[-.32,.3],[-.11,.42],[.11,.42],[.32,.3]])M(geo.cyl,0xe2574c,-31.85+dx,3.48+dy,-13.53,.18,.04,.2).rotation.x=PI/2
      for(const x of [-34.1,-29.6])bulb(x,2.4,-12.4,.16)
      K.block(-31.9,-12.8,4.4,.8)
      // rafts: rubber ring, six seats round a centre wheel; the carrier follows the river, the inner group spins
      const tones=[0xf18b3a,0xe2574c,0x9974bb]
      const rafts=tones.map((c,k)=>{
        const carrier=game.group(),spin=game.makeObj13(()=>{
          const ring=M(geo.tube,c,0,.22,0);ring.rotation.x=PI/2
          M(geo.cyl,0x3b4a5a,0,.1,0,1.5,.12,1.5)
          for(let j=0;j<6;j++){const a=(j+.5)*PI/3;B(0xfff3dc,.78*Math.sin(a),.48,.78*Math.cos(a),.12,.06,.5,0,a)}
          for(let j=0;j<6;j++){const a=j*PI/3;B([0x2f8f9d,GOLD][j%2],.42*Math.sin(a),.24,.42*Math.cos(a),.36,.12,.3,0,a)}
          M(geo.cyl,0x3b4a5a,0,.42,0,.18,.5,.18);const h=M(geo.ring,GOLD,0,.66,0,.5);h.rotation.x=PI/2
        },carrier)
        game.batch(spin);target(carrier,'rapids')
        return {carrier,spin,a:k*2,s:0}
      })
      const splash=game.makeObj13(()=>{for(let k=0;k<10;k++){const a=k*TAU/10;M(geo.blob,0xffffff,.0,0,0,.45,.45,.45).userData.dir=[Math.cos(a)*(1.2+(k%3)*.4),2.6+(k%4)*.6,Math.sin(a)*(1.2+(k%3)*.4)]}})
      splash.visible=false;let splashT=9
      const P0=Pt[iSplash].clone()
      const st={T:0}
      const pose=(k,dt,now)=>{
        const raft=rafts[k],s=sAt(st.T+k*PER/3),a=TR.at(s),fl=flag[a.i]
        if(raft.s<sSplash&&s>=sSplash&&s-raft.s<5){splashT=0;if(R?.id==='rapids'&&k===0){game.ding(240);game.speak('哗——！',1.2)}}
        raft.s=s
        raft.a+=dt*(fl==='rap'?1.5:fl==='pool'?2.6:fl==='drop'?0:.35)*(k%2?-1:1)
        raft.carrier.position.copy(a.p).addScaledVector(a.u,.08+(fl==='drop'||fl==='lift'||fl==='top'?.06:.05*Math.sin(now*3.1+k*2)))
        basis(raft.carrier,a.f,a.u)
        const rough=fl==='rap'||fl==='pool'?.09:.03
        raft.spin.rotation.set(rough*Math.sin(now*2.7+k),raft.a,rough*Math.cos(now*2.2+k*3))
      }
      for(let k=0;k<3;k++)pose(k,0,game.clock)
      api.rapids={...INFO.rapids,len:PER+6,cam:[0,.8,1.15],TR,PER,st,rafts,tt,iSplash,
        idle(dt,now){
          st.T+=dt
          for(let k=0;k<3;k++)pose(k,dt,now)
          const flick=Math.floor(now*3)%2;foam[0].visible=!!flick;foam[1].visible=!flick
          streaks.position.y=-(now*1.5%.6)
          splashT+=dt;splash.visible=splashT<1.1
          if(splash.visible){
            splash.position.copy(P0)
            for(const o of splash.children){const [x,y,z]=o.userData.dir||[0,0,0],t=splashT;o.position.set(x*t,y*t-4.9*t*t,z*t);o.scale.setScalar(.5*(1-t/1.2)+.08)}
          }
        },
        start(r){
          // shift the whole river so raft 0 is at the dock now
          st.T=tt[iBoard];rafts[0].s=iBoard*ds;rafts[0].a=0;pose(0,0,game.clock)
          const seats=[[2,1],[0,2],[1,4],[3,5],[4,3]]
          for(const [i,j] of seats){const a=j*PI/3;rider(r,i,.36,rafts[0].spin,.5*Math.sin(a),.3,.5*Math.cos(a),a+PI,-.5)}
        },
        tick:t=>t>=PER-BOARD-.4,
        seat:()=>seatPose(rafts[0].spin,v(0,.32,.5),PI),
        focus:()=>{const p=game.cat.position;return v(p.x*.92,1.05+p.y*.5,p.z-1.5)}
      }
    }

    // ── 3 · 风帆海盗船: A-frames, a hull with cat-paw sails, pendulum that builds and settles ──
    function pirate(){
      const X=33.4,Y=5.6,Z=-7.6,WOOD=0xa0523a,TEAL=0x267877
      B(0xb48a5e,X,.06,Z,6,.12,3.9);B(0x8b5a3c,X,.02,Z,6.2,.04,4.1)
      for(let x=X-2.9;x<=X+2.9;x+=.58)for(const z of [Z-1.95,Z+1.95])B(0x6e4a34,x,.3,z,.06,.48,.06)
      for(const z of [Z-1.95,Z+1.95])B(GOLD,X,.52,z,5.9,.06,.06)
      for(const dz of [-1.5,1.5]){
        const z=Z+dz
        for(const sx of [-1,1]){bar(geo.cyl,TEAL,v(X+sx*2.7,0,z),v(X,Y,z),.28);M(geo.cyl,0x2f4544,X+sx*2.7,.1,z,.56,.2,.56)}
        B(TEAL,X,2.3,z,3.4,.18,.18)
        bar(geo.rod,GOLD,v(X-1.55,2.3,z),v(X,Y-.3,z),.08);bar(geo.rod,GOLD,v(X+1.55,2.3,z),v(X,Y-.3,z),.08)
      }
      const axle=M(geo.cyl,GOLD,X,Y,Z,.24,3.4,.24);axle.rotation.x=PI/2
      for(const dz of [-1.75,1.75])M(geo.ball,GOLD,X,Y,Z+dz,.42)
      // boarding stage on the south side, steps from the bay walk
      B(0xd8c9a8,X,.2,Z+2.45,4.4,.4,.7);B(0xcdb994,X-2.4,.1,Z+2.45,.4,.2,.6)
      K.block(X,Z+2.45,4.2,.7)
      const pivot=game.group();pivot.position.set(X,Y,Z)
      const hullGeo=G.hullR12??=(()=>{
        const s=new T.Shape()
        s.moveTo(-2.7,1.0);s.quadraticCurveTo(-2.55,-.2,-1.4,-.6);s.lineTo(1.4,-.6);s.quadraticCurveTo(2.65,-.3,3.05,1.15);s.lineTo(2.45,.45);s.lineTo(-2.2,.45);s.lineTo(-2.7,1.0)
        const g=new T.ExtrudeGeometry(s,{depth:1.7,bevelEnabled:false,curveSegments:4});g.translate(0,0,-.85);return g
      })()
      const sailGeo=(key,pts)=>G[key]??=(()=>{const s=new T.Shape();pts.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));return new T.ExtrudeGeometry(s,{depth:.04,bevelEnabled:false})})()
      const D=-4.0
      const ship=game.makeObj13(()=>{
        M(hullGeo,WOOD,0,D-.45,0)
        B(GOLD,.2,D-.2,0,4.7,.1,1.74);B(0x7a3a2a,.2,D+.02,0,4.5,.06,1.6)
        for(const sz of [-.82,.82]){B(WOOD,.15,D+.2,sz,4.7,.38,.1);B(TEAL,.15,D+.42,sz,4.8,.07,.16)}
        for(const sx of [-2.25,2.55])B(WOOD,sx,D+.2,0,.1,.38,1.6)
        for(const bx of [-1.9,-1,1,1.9]){B(0x6e3b2a,bx,D+.25,0,.36,.1,1.5);B(0x6e3b2a,bx+(bx>0?.19:-.19),D+.48,0,.07,.46,1.5)}
        for(const sx of [-1.4,0,1.4])for(const sz of [-.88,.88]){
          const o=M(geo.cyl,[0xe2574c,GOLD,0x599bbe][(sx+1.4)/1.4|0],sx,D-.05,sz,.5,.06,.5);o.rotation.x=PI/2
          const p=M(geo.cyl,CREAM,sx,D-.05,sz*1.04,.2,.04,.2);p.rotation.x=PI/2
        }
        M(geo.cyl,0x7a4b34,0,D+1.6,0,.16,3.2,.16);M(geo.ball,GOLD,0,D+3.25,0,.2)
        M(sailGeo('sailAR12',[[.12,D+3.0],[1.95,D+.75],[.12,D+.65]]),CREAM,0,0,-.02)
        M(sailGeo('sailBR12',[[-.12,D+2.8],[-.12,D+.7],[-1.7,D+.85]]),0xf6e0b5,0,0,-.02)
        for(const sz of [.04,-.08]){
          M(geo.ball,0xe2574c,.7,D+1.25,sz,.42,.34,.04)
          for(const [dx,dy] of [[-.25,.28],[-.08,.4],[.12,.4],[.29,.28]])M(geo.ball,0xe2574c,.7+dx,D+1.25+dy,sz,.15,.18,.04)
          M(geo.cone,TEAL,-.7,D+1.55,sz,.42,.46,.04);M(geo.ball,TEAL,-.7,D+1.26,sz,.1,.1,.04);B(GOLD,-.7,D+1.06,sz,.04,.26,.03)
        }
        B(0xe2574c,.3,D+3.15,0,.5,.26,.03)
        M(geo.ball,GOLD,3.0,D+1.15,0,.46,.42,.42)
        for(const sz of [-.14,.14])M(geo.cone,GOLD,3.05,D+1.42,sz,.14,.22,.12)
        for(const sz of [-.1,.1])M(geo.ball,0x3a2a24,3.2,D+1.2,sz,.06)
        for(const sx of [-2.5,2.65])bulb(sx,D+.75,0,.18)
        if(lit)for(let x=-2;x<=2.2;x+=.6)for(const sz of [-.84,.84])bulb(x,D+.5,sz,.08)
        for(const sz of [-.75,.75])for(const sx of [-1.6,1.6])bar(geo.rod,GOLD,v(0,0,sz),v(sx,D+.4,sz),.09)
      },pivot)
      game.batch(ship);target(pivot,'pirate')
      const st={a:0,t:0,mode:'rest'}
      const A=t=>1.0*sm(t/11)*sm((28-t)/9)
      const W=TAU/4.4
      api.pirate={...INFO.pirate,len:32,cam:[-.12,.56,1.0],st,pivot,
        idle(dt){
          if(R?.id==='pirate')return
          st.t+=dt
          if(st.mode==='rest'&&st.t>14){st.mode='swing';st.t=0}
          if(st.mode==='swing'){st.a=.7*sm(st.t/6)*sm((18-st.t)/6)*Math.sin(W*st.t);if(st.t>18){st.mode='rest';st.t=0;st.a=0}}
          pivot.rotation.z=st.a
        },
        start(r){
          st.mode='rest';st.t=0
          rider(r,0,.4,ship,1.85,D+.32,-.36,-PI/2);rider(r,1,.4,ship,1.0,D+.32,.36,-PI/2);rider(r,2,.4,ship,1.0,D+.32,-.36,-PI/2);rider(r,3,.4,ship,-1.0,D+.32,.36,PI/2)
        },
        hold(dt){st.a*=Math.exp(-dt*3);pivot.rotation.z=st.a},
        tick(t){st.a=A(t)*Math.sin(W*t);pivot.rotation.z=st.a;st.peak=Math.max(st.peak||0,Math.abs(st.a));return t>=29},
        seat:()=>seatPose(ship,v(1.82,D+.3,.36),-PI/2),
        focus:()=>v(X,2.6+.35*(game.cat.position.y-1.6),Z-1.2)
      }
    }

    // ── 4 · 碰碰猫车场: open pavilion, six cat-ear cars; Lion drives, the family chases ──
    function bumper(){
      const X0=-33.2,X1=-27.4,Z0=-5.2,Z1=.6,CX=(X0+X1)/2,CZ=(Z0+Z1)/2,RAD=.6,DUR=40
      B(0x3c4250,CX,.07,CZ,X1-X0+.6,.14,Z1-Z0+.6)
      B(0x59607a,CX,.15,CZ,X1-X0,.01,Z1-Z0)
      for(let k=0;k<12;k++){const x=X0+.5+hash(k,7)*(X1-X0-1),z=Z0+.5+hash(7,k)*(Z1-Z0-1);M(geo.star,lit?0xfff1c4:0x8f96b8,x,.16,z,.4,.4,.2).rotation.x=-PI/2}
      // rubber rim with an entrance gap facing the midway
      const rim=(x,z,w,d)=>{B(0x2b2b33,x,.32,z,w,.3,d);B(GOLD,x,.5,z,w,.06,d+.02)}
      rim(CX,Z0-.15,X1-X0+.5,.24);rim(CX,Z1+.15,X1-X0+.5,.24);rim(X0-.15,CZ,.24,Z1-Z0+.5)
      rim(X1+.15,(Z0+(-1.7))/2,.24,-1.7-Z0+.2);rim(X1+.15,(Z1+(-.3))/2,.24,Z1+.3+.2)
      B(0xf0c27a,X1+.5,.03,-1,.7,.04,1.3);for(const z of [-1.35,-.65])M(geo.star,0xe2574c,X1+.5,.06,z,.36,.36,.2).rotation.x=-PI/2
      for(const [x,z] of [[X0-.15,Z0-.15],[X1+.15,Z0-.15],[X0-.15,Z1+.15],[X1+.15,Z1+.15],[CX,Z0-.15],[CX,Z1+.15]]){M(geo.cyl,0xe2574c,x,1.65,z,.2,3.3,.2);M(geo.cyl,GOLD,x,.4,z,.3,.12,.3)}
      const pyr=G.pyrR12??=new T.ConeGeometry(1,1,4,1).rotateY(PI/4)
      const roof=game.makeObj13(()=>{
        B(0xe2574c,CX,3.4,CZ,X1-X0+1.2,.18,Z1-Z0+1.2)
        // striped big-top: a red pyramid with cream ribs to every corner and edge midpoint
        const hx=(X1-X0+1.1)/2,hz=(Z1-Z0+1.1)/2,top=v(CX,5.95,CZ)
        M(pyr,0xe2574c,CX,4.72,CZ,hx*1.414,2.45,hz*1.414)
        for(const [sx,sz] of [[-1,-1],[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0]])bar(geo.rod,CREAM,v(CX+sx*hx,3.5,CZ+sz*hz),top,sx&&sz?.16:.2)
        M(geo.ball,GOLD,CX,6.05,CZ,.34);M(geo.cone,GOLD,CX,6.42,CZ,.12,.5,.12)
        for(const [x,z] of [[X0-.6,Z0-.6],[X1+.6,Z0-.6],[X0-.6,Z1+.6],[X1+.6,Z1+.6]]){M(geo.cone,GOLD,x,3.18,z,.2,.24,.2);M(geo.ball,GOLD,x,3.02,z,.08)}
        for(let k=0;k<14;k++){const x=X0-.5+k*(X1-X0+1)/13;for(const z of [Z0-.6,Z1+.6])B(k%2?CREAM:GOLD,x,3.22,z,.44,.24,.05)}
        for(let k=0;k<6;k++)B(0x8a8f9a,X0+.4+k*(X1-X0-.8)/5,3.25,CZ,.04,.04,Z1-Z0)
        for(let k=0;k<6;k++)B(0x8a8f9a,CX,3.25,Z0+.4+k*(Z1-Z0-.8)/5,X1-X0,.04,.04)
        for(const sx of [-1,1]){M(geo.cone,0xe2574c,CX+sx*.5,5.55,CZ+.45,.42,.6,.28);M(geo.cone,0xf6b0b8,CX+sx*.5,5.53,CZ+.53,.22,.36,.1)}
        if(lit)for(let k=0;k<8;k++)bulb(X0-.5+k*(X1-X0+1)/7,3.05,Z1+.62,.12)
      })
      game.batch(roof)
      K.block(CX,CZ,X1-X0+.6,Z1-Z0+.6)
      const tones=[0xe2574c,0x599bbe,GOLD,0x9974bb,0x2f8f9d,0xf18b79]
      const cars=tones.map((c,k)=>{
        const g=game.makeObj13(()=>{
          M(geo.cyl,0x2b2b33,0,.18,0,1.15,.18,1.3)
          B(c,0,.34,-.02,.86,.24,1.02);B(c,0,.56,-.34,.84,.34,.3);M(geo.ball,c,0,.37,.4,.84,.3,.42)
          for(const sx of [-.26,.26]){M(geo.cone,c,sx,.62,.48,.22,.28,.12);M(geo.cone,0xf6b0b8,sx,.6,.53,.11,.16,.04)}
          B(0x2b2b33,0,.48,-.06,.6,.06,.46)
          const wheel=M(geo.cyl,0x2b2b33,0,.62,.18,.28,.04,.28);wheel.rotation.x=-.9
          M(geo.cyl,0x8a8f9a,0,1.75,-.46,.05,2.4,.05);glow(M(geo.ball,lit?0xfff1c4:GOLD,0,2.95,-.46,.1))
          for(const sx of [-.3,.3])bulb(sx,.38,-.53,.08)
        })
        game.batch(g)
        return {g,c,x:0,z:0,vx:0,vz:0,h:PI,w:0,t:0,tx:0,tz:0,hits:0,rams:0,who:k}
      })
      target(cars[0].g,'bumper')
      const park=()=>cars.forEach((c,k)=>{c.x=X0+.6+k*.92;c.z=Z0+.8;c.vx=c.vz=0;c.h=0;c.w=0;c.g.position.set(c.x,.02,c.z);c.g.rotation.set(0,c.h,0)})
      park()
      const spark=M(geo.star,0xfff1c4,0,0,0,.7,.7,.4);spark.material=game.glow20;spark.userData.dynamic=true;spark.visible=false
      let sparkT=9,hud=null,keys={},pad=null,bumps=0,rammed=0,cool={}
      // a watchdog outside the frame hook: if the park is torn down mid-ride, take the pad and key traps away
      const watch=()=>{if(!hud)return;if(R?.id!=='bumper'||game.shop7!=='park'){cleanHud();return}requestAnimationFrame(watch)}
      const cleanHud=()=>{
        if(!hud)return
        window.removeEventListener?.('keydown',hud.key,true);window.removeEventListener?.('keyup',hud.key,true);window.removeEventListener?.('blur',hud.blur)
        hud.el.remove();hud=null;keys={};pad=null;game.resetKeys()
      }
      function makeHud(){
        const el=document.createElement('div')
        el.id='bump12'
        el.innerHTML='<style>#bump12{position:fixed;inset:0;z-index:25;touch-action:none;user-select:none;-webkit-user-select:none}#bump12 .bar{position:absolute;top:max(14px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);background:#7a2f2ae8;color:#fff6dc;padding:8px 16px;border-radius:20px;font:600 clamp(13px,3.7vw,17px) system-ui,sans-serif;white-space:nowrap;box-shadow:0 3px 0 #4a1d1a}#bump12 .pad{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:112px;width:128px;height:128px;border-radius:50%;background:#fff6dc4d;border:3px solid #fff6dcb3;box-shadow:0 4px 12px #0003}#bump12 .knob{position:absolute;left:50%;top:50%;width:54px;height:54px;margin:-27px;border-radius:50%;background:#e2574c;box-shadow:0 3px 0 #7a2f2a}#bump12 .quit{position:absolute;right:max(16px,env(safe-area-inset-right));bottom:112px;padding:10px 16px;border-radius:18px;border:none;background:#fff6dc;color:#7a2f2a;font:600 15px system-ui,sans-serif;box-shadow:0 3px 0 #b88c5c}@media (max-width:640px){#bump12 .bar{top:60px;padding:7px 13px}}#bump12 .tip{position:absolute;bottom:250px;left:max(18px,env(safe-area-inset-left));color:#fff6dc;font:500 12px system-ui,sans-serif;text-shadow:0 1px 2px #000a}</style><div class="bar"></div><div class="tip">按住圆盘或屏幕开车 · 方向键 / WASD</div><div class="pad"><div class="knob"></div></div><button class="quit">下车</button>'
        document.body.append(el)
        const bar=el.querySelector('.bar'),padEl=el.querySelector('.pad'),knob=el.querySelector('.knob'),quit=el.querySelector('.quit')
        quit.onclick=e=>{e.stopPropagation?.();game.wake()}
        const point=e=>{
          if(!hud||e.pointerId!==hud.id)return
          const r=padEl.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2
          let dx,dy
          if(hud.onPad){dx=(e.clientX-cx)/(r.width/2);dy=(e.clientY-cy)/(r.height/2)}
          else{
            // drag anywhere: steer from Lion's car toward the finger
            const s=game.cat.position.clone().project(game.cam)
            dx=e.clientX-(s.x+1)/2*innerWidth;dy=e.clientY-(1-s.y)/2*innerHeight
            const l=Math.hypot(dx,dy);if(l<24){dx=dy=0}else{dx/=l;dy/=l}
          }
          const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}
          pad=[dx,dy];if(hud.onPad)knob.style.transform='translate('+dx*36+'px,'+dy*36+'px)'
        }
        el.onpointerdown=e=>{
          if(e.target===quit||!e.isPrimary)return
          e.preventDefault?.()
          hud.id=e.pointerId;hud.onPad=padEl.contains?.(e.target)??false
          el.setPointerCapture?.(e.pointerId);point(e)
        }
        el.onpointermove=point
        el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>{if(hud&&e.pointerId===hud.id){hud.id=null;pad=null;knob.style.transform=''}}
        const key=e=>{
          if(e.ctrlKey||e.metaKey||e.altKey)return
          const k=game.pcKey?.(e)??String(e.key).toLowerCase()
          if(k==='escape'){e.stopImmediatePropagation();return game.wake()}
          if(['w','a','s','d','arrowleft','arrowright','arrowup','arrowdown'].includes(k)){e.preventDefault();e.stopImmediatePropagation();keys[k]=e.type==='keydown'}
        }
        const blur=()=>{keys={};pad=null}
        window.addEventListener?.('keydown',key,true);window.addEventListener?.('keyup',key,true);window.addEventListener?.('blur',blur)
        hud={el,bar,key,blur,id:null,onPad:false}
        requestAnimationFrame(watch)
      }
      const names=()=>game.names||['爸爸','妈妈','小波','姐姐','霖霖']
      const step=(t,h)=>{
        const me=cars[0]
        let ix=+(keys.d||keys.arrowright||0)-(keys.a||keys.arrowleft||0),iz=+(keys.s||keys.arrowdown||0)-(keys.w||keys.arrowup||0)
        if(pad){ix=pad[0];iz=pad[1]}
        const il=Math.hypot(ix,iz);if(il>1){ix/=il;iz/=il}
        for(const c of cars){
          let ax,az,top
          if(c===me){ax=ix*8;az=iz*8;top=3.8}
          else{
            if(t>c.t){
              const chase=hash(c.who*3.1,Math.floor(t))<.3
              c.tx=chase?me.x:X0+1+hash(c.who,t*7)*(X1-X0-2);c.tz=chase?me.z:Z0+1+hash(t*5,c.who)*(Z1-Z0-2)
              c.t=t+1.1+hash(t,c.who*2)*1.6
            }
            const dx=c.tx-c.x,dz=c.tz-c.z,l=Math.hypot(dx,dz)||1;ax=dx/l*4.8;az=dz/l*4.8;top=2.6
          }
          c.vx+=ax*h;c.vz+=az*h
          const drag=Math.exp(-(c===me&&!il?2.6:1.3)*h);c.vx*=drag;c.vz*=drag
          const sp=Math.hypot(c.vx,c.vz);if(sp>top){c.vx*=top/sp;c.vz*=top/sp}
          c.x+=c.vx*h;c.z+=c.vz*h
          if(c.x<X0+RAD){c.x=X0+RAD;c.vx=Math.abs(c.vx)*.6}
          if(c.x>X1-RAD){c.x=X1-RAD;c.vx=-Math.abs(c.vx)*.6}
          if(c.z<Z0+RAD){c.z=Z0+RAD;c.vz=Math.abs(c.vz)*.6}
          if(c.z>Z1-RAD){c.z=Z1-RAD;c.vz=-Math.abs(c.vz)*.6}
        }
        for(let i=0;i<cars.length;i++)for(let j=i+1;j<cars.length;j++){
          const a=cars[i],b=cars[j],dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz)
          if(d>=RAD*2||d<1e-4)continue
          const nx=dx/d,nz=dz/d,push=(RAD*2-d)/2
          a.x-=nx*push;a.z-=nz*push;b.x+=nx*push;b.z+=nz*push
          const rel=(b.vx-a.vx)*nx+(b.vz-a.vz)*nz
          if(rel<0){
            const imp=-rel*.95,key=i*8+j,drive=a.vx*nx+a.vz*nz,shove=-(b.vx*nx+b.vz*nz)
            a.vx-=nx*imp;a.vz-=nz*imp;b.vx+=nx*imp;b.vz+=nz*imp
            if(-rel>.7&&t-(cool[key]??-9)>.8){
              cool[key]=t
              a.w=b.w=.4;sparkT=0;spark.position.set(a.x+nx*RAD,.75,a.z+nz*RAD)
              game.ding(520+Math.min(500,-rel*140))
              // Lion scores when its own car drives into the other one; being rammed counts separately
              if(i===0){if(drive>=shove){bumps++;b.hits++}else{rammed++;b.rams++}}
            }
          }
        }
        for(const c of cars){c.x=Math.min(X1-RAD,Math.max(X0+RAD,c.x));c.z=Math.min(Z1-RAD,Math.max(Z0+RAD,c.z))}
      }
      const show=dt=>{
        for(const c of cars){
          const sp=Math.hypot(c.vx,c.vz)
          if(sp>.3){const want=Math.atan2(c.vx,c.vz),d=Math.atan2(Math.sin(want-c.h),Math.cos(want-c.h));c.h+=d*Math.min(1,dt*7)}
          c.w*=Math.exp(-dt*5)
          c.g.position.set(c.x,.02,c.z);c.g.rotation.set(0,c.h+c.w*Math.sin(game.clock*30),c.w*.25*Math.sin(game.clock*24))
        }
        sparkT+=dt;spark.visible=sparkT<.28;if(spark.visible){spark.scale.setScalar(.4+sparkT*3);spark.rotation.y+=dt*9;spark.lookAt?.(game.cam.position)}
      }
      api.bumper={...INFO.bumper,len:DUR+4,cam:[0,1.2,.8],cars,DUR,
        get bumps(){return bumps},get rammed(){return rammed},
        input:(x,z)=>{pad=x||z?[x,z]:null},
        idle(dt){roof.visible=R?.id!=='bumper';if(R?.id!=='bumper')show(dt)},
        start(r){
          park();bumps=rammed=0;cool={}
          const grid=[[CX,CZ+1.3],[X0+.9,Z0+.9],[X1-.9,Z0+.9],[X0+.9,Z1-.9],[X1-.9,Z1-.9],[CX,Z0+.9]]
          cars.forEach((c,k)=>{[c.x,c.z]=grid[k];c.h=Math.atan2(CX-c.x,CZ-c.z);c.hits=c.rams=0;c.t=0;c.g.position.set(c.x,.02,c.z);c.g.rotation.set(0,c.h,0)})
          for(let k=1;k<6;k++)rider(r,k-1,.38,cars[k].g,0,.5,-.08,0,-1.2)
          makeHud()
        },
        tick(t,dt){
          const n=Math.ceil(dt/.02);for(let q=0;q<n;q++)step(t,dt/n)
          show(dt)
          if(hud)hud.bar.textContent='剩 '+Math.max(0,Math.ceil(DUR-t))+' 秒 · 撞到 '+bumps+' · 被撞 '+rammed
          return t>=DUR
        },
        hold(dt){for(const c of cars){c.vx*=.9;c.vz*=.9}show(dt)},
        stop(r,done){
          cleanHud()
          if(!done)park()
        },
        done(r,msg){
          const who=cars.slice(1).filter(c=>c.hits).map(c=>names()[c.who-1]+' '+c.hits+' 次').join('、')
          const foe=cars.slice(1).sort((a,b)=>b.rams-a.rams)[0]
          const best=book().bumper
          best.best=Math.max(best.best||0,bumps)
          game.save()
          park()
          game.show('碰碰猫车 · 撞到 '+bumps+' 次',(who?'被你撞到的：'+who+'\n':'大家都躲得好快，下次追着开！\n')+(foe?.rams?'最爱追着你撞的是'+names()[foe.who-1]+'（'+foe.rams+' 次）\n':'')+'最高纪录 '+best.best+' 次\n'+msg,[['再来一局',()=>begin('bumper')],['继续逛',()=>{}]])
        },
        seat:()=>{const c=cars[0];return {p:v(c.x,.5,c.z-.06*Math.cos(c.h)),q:new Q().setFromAxisAngle(UP,c.h)}},
        focus:()=>v(CX,.6,CZ-.4)
      }
    }
    for(const f of [coaster,rapids,pirate,bumper])try{f()}catch(err){console.error('park ride failed',f.name,err)}
    game.motions.push(frame)
  })
}
