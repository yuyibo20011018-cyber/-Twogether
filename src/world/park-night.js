export function registerParkNight(game){
  // Windchime park add-on: night lighting, float parade, music fountain, fireworks, festival decorations.
  // Builders run inside game.buildPark9 with the park kit (layout P, primitives b/e/d/hoop, block, lampHead,
  // night/dusk/season flags). Spot actions go in game.parkActs12[id]; save data stays under game.data.park9.
  // Everything here is decoration: no blocks, no spot actions, one motion callback per build.
  let S=null
  const live=()=>S&&game.shop7==='park'&&S.world===game.world?S:null
  game.parkShow12={
    state:()=>live(),
    // launch a volley right now (n rockets) and report the pool
    fireworks:n=>{const s=live();if(!s||!s.fw)return null;s.fw.volley(n);return s.fw.info()},
    fountain:()=>{const s=live();return s&&s.fountain?s.fountain.info():null},
    parade:()=>{const s=live();return s&&s.parade?s.parade.info():null}
  }
  ;(game.parkAddons12??=[]).push(kit=>{S=null;S=build(kit)})

  function build(K){
    const {P,hash,tau,cream,red,teal,gold,inPoly}=K
    const T=game.T,G=game.geo,phase=game.phase|0,lit=phase>=2,full=!!game.night,season=K.season|0,v=K.v
    const st={world:game.world,phase,lit,full,season,tris:{},counts:{},cuts:[],blocks:0}
    const blocks0=game.blocks.length
    // ── shared low-poly geometry (keys end in Nt12) and two unlit materials ──
    const oct=G.octNt12??=new T.SphereGeometry(.5,4,2)
    const ball=G.ballNt12??=new T.SphereGeometry(.5,8,6)
    const bead=G.beadNt12??=new T.SphereGeometry(.5,6,3)
    const rod=G.rodNt12??=new T.CylinderGeometry(.5,.5,1,6)
    const tube=G.tubeNt12??=new T.CylinderGeometry(.5,.5,1,8)
    const cone=G.coneNt12??=new T.ConeGeometry(.5,1,8)
    const pyr=G.pyrNt12??=new T.ConeGeometry(.5,1,4)
    const beamG=G.beamNt12??=new T.CylinderGeometry(.5,.12,1,8,1,true)
    const jetG=G.jetNt12??=new T.CylinderGeometry(.035,.1,1,6,1,true).translate(0,.5,0)
    const torus=G.ringNt12??=new T.TorusGeometry(1.3,.11,4,20)
    const wedge=G.wedgeNt12??=new T.ConeGeometry(1,1,8,1,true).rotateZ(-Math.PI/2).translate(-.5,0,0)
    const cube=game.cube,UP=v(0,1,0)
    const bulbMat=game.cache.bulbNt12??=new T.MeshBasicMaterial({color:0xffffff})
    const addMat=game.cache.addNt12??=new T.MeshBasicMaterial({color:0xffffff,transparent:true,blending:2,depthWrite:false,fog:false})
    const M=(g,c,x,y,z,sx,sy=sx,sz=sx,rz=0,ry=0,rx=0)=>{const o=game.mesh(g,c,x,y,z,sx,sy,sz,rz,ry);if(rx)o.rotation.x=rx;if(sx<.3&&sz<.3)o.castShadow=false;return o}
    const bar=(c,a,q,w=.025)=>{const o=game.mesh(cube,c,(a.x+q.x)/2,(a.y+q.y)/2,(a.z+q.z)/2,w,a.distanceTo(q)+.01,w);o.quaternion.setFromUnitVectors(UP,q.clone().sub(a).normalize());o.castShadow=false;return o}
    const glowM=o=>{o.material=game.glow20;o.castShadow=false;return o}
    const mistM=o=>{o.material=game.mist20;o.castShadow=o.receiveShadow=false;return o}
    // instanced helper: list items [x,y,z,sx,sy,sz,color,rx,ry,rz]
    const Qc=new T.Group().quaternion.constructor,Ec=new T.Group().rotation.constructor
    const _m=new T.Matrix4(),_q=new Qc(),_e=new Ec(),_p=new T.Vector3(),_s=new T.Vector3(),_c=new T.Color()
    const put=(m,i,[x,y,z,sx,sy,sz,c,rx=0,ry=0,rz=0])=>{
      _q.setFromEuler(_e.set(rx,ry,rz));m.setMatrixAt(i,_m.compose(_p.set(x,y,z),_q,_s.set(sx,sy,sz)))
      if(c!=null)m.setColorAt(i,_c.set(c))
    }
    const inst=(parent,geo,mat,list,cap=list.length)=>{
      const m=new T.InstancedMesh(geo,mat,Math.max(1,cap))
      m.setColorAt(0,_c.set(0xffffff))
      list.forEach((it,i)=>put(m,i,it))
      m.count=list.length;m.castShadow=m.receiveShadow=false;m.userData.dynamic=true
      m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true
      parent.add(m);return m
    }
    const triOf=g=>(g.index?g.index.count:g.attributes.position.count)/3
    const tris=root=>{let n=0;root.traverse(o=>{if(o.isInstancedMesh)n+=triOf(o.geometry)*o.instanceMatrix.count;else if(o.isMesh)n+=triOf(o.geometry)});return n}
    // ── free ground: on the park, off the walk, out of plots, buildings and tree crowns ──
    const plots=P.SPOTS.filter(s=>s.plot).map(s=>s.plot)
    const inPlot=(x,z,m=0)=>plots.some(([a,c,f,g])=>x>a-m&&x<c+m&&z>f-m&&z<g+m)
    const solid=(x,z,m=0)=>game.blocks.some(([bx,bz,hw,hd])=>Math.abs(x-bx)<hw+m&&Math.abs(z-bz)<hd+m)
    const trees=game.parkTrees12||[]
    const treeAt=(x,z,m=0)=>trees.some(([tx,tz,r])=>Math.hypot(x-tx,z-tz)<r*.75+m)
    const walkNear=(x,z,r)=>{
      if(P.onWalk(x,z)||P.onBridge(x,z))return true
      for(let a=0;a<8;a++){const u=x+r*Math.cos(a*tau/8),w=z+r*Math.sin(a*tau/8);if(P.onWalk(u,w)||P.onBridge(u,w))return true}
      return false
    }
    const clear=(x,z,r)=>inPoly(x,z,P.OUTLINE)&&!walkNear(x,z,r)&&!P.onWater(x,z)&&!inPlot(x,z,r)&&!solid(x,z,r*.4)&&!treeAt(x,z,r)
    // cut-away test: would something h tall and w wide at (x,z) stand between the south camera and Lion?
    const covers=(x,z,w,h)=>{
      const p=game.cat.position,dx=x-p.x,dz=z-p.z,r=game.rot||0
      const along=dx*Math.sin(r)+dz*Math.cos(r),across=dx*Math.cos(r)-dz*Math.sin(r)
      return along>-w&&h>.6+.76*Math.max(0,along-w)&&Math.abs(across)<w+.45
    }
    // sideways offset that keeps a float deck (path point [x,z,yaw]) clear of Lion: 0 when he is not in its way,
    // null when neither side of him leaves the float centre on (or just beside) the walk
    const dodge=([x,z,yaw],p,clr=1.05)=>{
      const dx=p.x-x,dz=p.z-z,ahead=dx*Math.sin(yaw)+dz*Math.cos(yaw),lat=dx*Math.cos(yaw)-dz*Math.sin(yaw)
      if(ahead<-1.7||ahead>3.2||Math.abs(lat)>=clr)return 0
      const near=(u,w)=>[[0,0],[.4,0],[-.4,0],[0,.4],[0,-.4]].some(([a,c])=>P.onWalk(u+a,w+c))
      const ds=[lat-clr,lat+clr].filter(d=>Math.abs(d)<=1.6).sort((a,b)=>Math.abs(a)-Math.abs(b)),ux=Math.cos(yaw),uz=-Math.sin(yaw)
        // prefer a side where the whole deck stays on the walk, else one where its centre is at least beside it
        for(const d of ds)if([-.3,0,.3].every(e=>P.onWalk(x+ux*(d+e),z+uz*(d+e))))return d
        for(const d of ds)if(near(x+ux*d,z+uz*d))return d
      return null
    }
    const dyn=game.group();dyn.userData.dynamic=true
    const stat=game.group(),H0=game.holder
    game.holder=stat
    const pinwheels=[]   // [x,y,z,ry,size,colorOffset] spun by the motion
    const PAL=[0xffd36a,0xff8fa3,0x8fe3ff,0xb9f28f,0xc79bf0,0xff9e6b]

    // ══ 1. festival decorations (every phase, subtle by day; lanterns glow after dusk) ══
    const deco={season,site:null,garland:0,toppers:0}
    const decoGlow=[]   // instanced glowing lantern bodies after dusk
    const lantern=(c,x,y,z,s=1)=>{
      M(cube,gold,x,y+.15*s,z,.13*s,.04*s,.13*s);M(cube,gold,x,y-.15*s,z,.09*s,.03*s,.09*s)
      if(lit)decoGlow.push([x,y,z,.22*s,.27*s,.22*s,c]);else M(bead,c,x,y,z,.22*s,.27*s,.22*s)
    }
    const flake=(x,y,z,s=1,ry=0)=>{
      // snowflake lantern: three crossed slats and a bright centre bead
      for(let k=0;k<3;k++){const o=M(cube,0xf4fbff,x,y,z,.04*s,.42*s,.03*s,k*tau/6,ry);o.castShadow=false}
      if(lit)decoGlow.push([x,y,z,.12*s,.12*s,.12*s,0xe8f6ff]);else M(oct,0xdff2ff,x,y,z,.12*s)
    }
    const flower=(x,y,z,s=1,c=0xff9db8)=>{
      for(let k=0;k<5;k++)M(oct,c,x+.09*s*Math.cos(k*tau/5),y+.09*s*Math.sin(k*tau/5),z,.11*s,.11*s,.06*s)
      M(oct,0xfff1a0,x,y,z+.02,.07*s)
    }
    const topper=(x,y,z,k)=>{
      deco.toppers++
      if(season===3)flake(x,y+.24,z,1)
      else if(season===0)flower(x,y+.14,z,1.2,k%2?0xff9db8:0xfff0f4)
      else if(season===1)pinwheels.push([x,y+.3,z,0,.5,k])
      else lantern(k%2?0xf08a3c:0xe8b93a,x,y-.18,z,.8)
    }
    // midway avenue: a line of posts on the south kerb with a seasonal garland high above the walk
    {
      const posts=[]
      for(let x=-10.2;x>=-24.4;x-=3.5)for(const z of [.62,.9,1.2])if(clear(x,z,.2)){posts.push([x,z]);break}
      for(const [i,[x,z]] of posts.entries()){
        M(rod,0x37504f,x,1.8,z,.07,3.6);M(oct,gold,x,3.64,z,.12)
        topper(x,3.64,z,i)
      }
      for(let i=1;i<posts.length;i++){
        const [x0,z0]=posts[i-1],[x1,z1]=posts[i]
        if(Math.hypot(x1-x0,z1-z0)>4.6)continue
        const a=v(x0,3.5,z0),q=v(x1,3.5,z1),n=6,pts=[]
        for(let j=0;j<=n;j++){const t=j/n;pts.push(a.clone().lerp(q,t).add(v(0,-.34*4*t*(1-t),0)))}
        for(let j=2;j<=n;j+=2)bar(0x3a3030,pts[j-2],pts[j],.02)
        for(let j=1;j<n;j++){
          const p=pts[j],k=i*7+j
          if(season===3){if(j%2)lantern(red,p.x,p.y-.26,p.z,.9);else flake(p.x,p.y-.24,p.z,.8)}
          else if(season===0)flower(p.x,p.y-.14,p.z,1,[0xff9db8,0xffffff,0xffd56a][k%3])
          else if(season===1){const o=M(pyr,PAL[k%6],p.x,p.y-.16,p.z,.26,.28,.04,Math.PI);o.castShadow=false}
          else if(j%2)lantern([0xf08a3c,0xe8b93a,0xd9612f][k%3],p.x,p.y-.26,p.z,.85)
          else{const o=M(pyr,[0xd9612f,0xb8432f,0xe98a3c][k%3],p.x,p.y-.16,p.z,.26,.28,.04,Math.PI);o.castShadow=false}
        }
        deco.garland++
      }
    }
    // night market posts (from the market zone) wear a seasonal topper
    for(const x of [-10.8,-7.2,-.5,3.3,6.9])for(const z of [-27.05,-30.62])topper(x,3.62,z,Math.round(x))
    // centrepiece on free ground at the plaza's north corners or beside the north spoke
    {
      // keep clear of the tower garden's ring of lamp posts too
      const lamps=[0,1,2,3,4,5,6,7].map(q=>[P.HUB[0]+7.35*Math.cos(q*tau/8+tau/16),P.HUB[1]+7.35*Math.sin(q*tau/8+tau/16)])
      const site=[[-7.9,-10.4],[7.9,-10.4],[3.9,-22.7],[-3.9,-22.7],[4.4,-23.4],[3.3,-22]].find(([x,z])=>clear(x,z,1.1)&&!lamps.some(([a,c])=>Math.hypot(a-x,c-z)<1.9))
      if(site){
        const [x,z]=site;deco.site=site
        if(season===3){
          // winter festival tree: three snowy tiers, baubles, a chime star and wrapped gifts
          M(tube,0x6a4a33,x,.35,z,.26,.7);M(tube,0xb8432f,x,.12,z,1.3,.24);M(tube,gold,x,.25,z,1.32,.04)
          M(cone,0x2f6f4f,x,1.05,z,2.0,1.3);M(cone,0xf2f6f8,x,1.36,z,1.15,.5)
          const top=game.makeObj13(()=>{
            M(cone,0x357a55,x,1.8,z,1.55,1.15);M(cone,0xf2f6f8,x,2.08,z,.85,.45)
            M(cone,0x3f8a5f,x,2.55,z,1.05,1.0);M(cone,0xf2f6f8,x,2.86,z,.42,.3)
            for(let k=0;k<5;k++){const o=M(cube,gold,x,3.22,z,.08,.36,.05,k*tau/5);o.castShadow=false;if(lit)glowM(o)}
            if(lit)glowM(M(oct,0xfff1c4,x,3.22,z,.14));else M(oct,gold,x,3.22,z,.14)
          },stat)
          st.cuts.push([top,x,z,1,3.3])
          for(let k=0;k<16;k++){
            const tier=k%3,y=[.75,1.55,2.3][tier],r=[.82,.62,.42][tier],a=k*2.39,c=[red,gold,teal,0xf2f6f8][k%4]
            const u=x+r*Math.cos(a),w=z+r*Math.sin(a)
            if(lit)decoGlow.push([u,y,w,.14,.14,.14,c===teal?0x8fe3ff:c]);else M(oct,c,u,y,w,.15)
          }
          for(const [dx,dz,c,s] of [[.75,.55,red,.32],[-.7,.62,teal,.28],[.2,.85,gold,.24]]){M(cube,c,x+dx,s/2,z+dz,s,s,s);M(cube,cream,x+dx,s/2,z+dz,s+.01,s+.01,.05);M(cube,cream,x+dx,s/2,z+dz,.05,s+.01,s+.01)}
        }else{
          // round planter with the season's centrepiece
          M(tube,0xc9774f,x,.25,z,1.6,.5);M(tube,0x7a5a3e,x,.52,z,1.44,.06)
          if(season===0){
            for(let k=0;k<14;k++){const a=k*2.39,r=.2+(k%4)*.15;M(bead,[0xff9db8,0xffffff,0xffd56a,0xf7a8c0][k%4],x+r*Math.cos(a),.66+(k%3)*.1,z+r*Math.sin(a),.26)}
            M(rod,0x6c9f57,x,1.1,z,.05,1.1);flower(x,1.72,z+.04,2.2,0xff9db8)
          }else if(season===1){
            for(let k=0;k<8;k++)M(bead,k%2?0x6fae5e:0x5a9654,x+.45*Math.cos(k*tau/8),.62,z+.45*Math.sin(k*tau/8),.36,.26,.36)
            for(let k=0;k<5;k++){const a=k*tau/5,u=x+.32*Math.cos(a),w=z+.32*Math.sin(a),h=1.2+(k%3)*.3;M(rod,cream,u,h/2+.5,w,.035,h);pinwheels.push([u,h+.5,w,0,.4,k+2])}
          }else{
            M(cube,0xd9b45a,x,.72,z,.9,.4,.6);for(let k=0;k<3;k++)M(ball,[0xf08a3c,0xe8763a,0xd9a23a][k],x-.35+k*.35,1.05+(k%2)*.05,z+.1,.34,.3,.34)
            M(rod,0x6a4a33,x+.55,1.2,z-.2,.05,1.4)
            for(let k=0;k<3;k++)lantern([0xf08a3c,0xe8b93a,0xd9612f][k],x+.55,1.75-k*.42,z-.2,1)
          }
        }
      }
    }
    st.decor=deco
    const pinBlades=inst(dyn,cube,lit?bulbMat:(game.cache.pinNt12??=new T.MeshStandardMaterial({color:0xffffff,roughness:.7})),[],pinwheels.length*4)
    if(decoGlow.length)inst(dyn,bead,bulbMat,decoGlow)
    st.tris.decor=tris(dyn)+tris(stat)

    // ══ 2. night lighting: string lights, hub ring lights, window pools, landmark uplights, lake shimmer ══
    const L={bulbs:null,base:[],poles:0,strings:0,ring:0,uplights:0,streaks:0}
    let towerGlow=null,beamSweep=null,streaks=null,streakBase=[]
    if(lit){
      const BC=[0xfff1c4,0xffd27a,0xff9b7a,0xfff1c4,0x9fe3ff,0xffc4e0],bl=[]
      const poles=[]
      const dry=(x,z,r)=>{for(let k=0;k<6;k++)if(P.onWater(x+r*Math.cos(k*tau/6),z+r*Math.sin(k*tau/6)))return false;return !P.onWater(x,z)}
      const trunk=(x,z)=>trees.some(([tx,tz,r])=>Math.hypot(x-tx,z-tz)<r*.4+.25)
      const okPole=(x,z)=>inPoly(x,z,P.OUTLINE)&&!walkNear(x,z,.3)&&!inPlot(x,z,.3)&&!solid(x,z,.12)&&!trunk(x,z)&&dry(x,z,.45)&&!(game.parkFixtures12||[]).some(([u,q])=>Math.hypot(u-x,q-z)<.9)&&!poles.some(p=>Math.hypot(p[0]-x,p[1]-z)<2.8)
      const freeLine=(a,q)=>{for(const t of [.2,.4,.6,.8]){const x=a[0]+(q[0]-a[0])*t,z=a[1]+(q[1]-a[1])*t;if(P.onWalk(x,z)||P.onWater(x,z)||inPlot(x,z)||solid(x,z)||trunk(x,z))return false}return true}
      // posts along one kerb of each loop path (whichever side carries more of the string); the string hangs
      // above 3 m so it passes over Lion's head even on the camera side
      const plan=(pts,w,sd)=>{
        const ps=[],ss=[];let prev=null,since=9
        for(let i=1;i<pts.length;i++){
          const [a,c]=pts[i-1],[x,z]=pts[i],len=Math.hypot(x-a,z-c),ux=(x-a)/len,uz=(z-c)/len,nx=uz*sd,nz=-ux*sd
          for(let t=0;t<len;t+=.5){
            since+=.5
            if(since<4.2)continue
            const u=a+ux*t+nx*(w/2+.42),q=c+uz*t+nz*(w/2+.42)
            if(!okPole(u,q)||ps.some(p=>Math.hypot(p[0]-u,p[1]-q)<2.8))continue
            const at=[u,q];ps.push(at);since=0
            if(prev&&Math.hypot(prev[0]-u,prev[1]-q)<7&&freeLine(prev,at))ss.push([prev,at])
            prev=at
          }
        }
        return {ps,ss,score:ss.length*2+ps.length*.1-(sd>0?0:.01)}
      }
      for(const s of P.WALK){
        if(s.k!=='s'||!['loop','shore','trail'].includes(s.t))continue
        const [pts,w]=s.v,A=plan(pts,w,1),B=plan(pts,w,-1),best=A.score>=B.score?A:B
        for(const [u,q] of best.ps){poles.push([u,q]);M(cube,0x37504f,u,1.75,q,.07,3.5,.07);M(oct,gold,u,3.55,q,.12)}
        for(const [p0,p1] of best.ss){
          const A0=v(p0[0],3.4,p0[1]),Q=v(p1[0],3.4,p1[1]),cat=[]
          for(let j=0;j<=6;j++){const f=j/6;cat.push(A0.clone().lerp(Q,f).add(v(0,-.3*4*f*(1-f),0)))}
          bar(0x3a3030,cat[0],cat[3],.018);bar(0x3a3030,cat[3],cat[6],.018)
          for(let j=1;j<6;j++)bl.push([cat[j].x,cat[j].y-.07,cat[j].z,.11,.13,.11,BC[(j+L.strings)%6]])
          L.strings++
        }
      }
      L.poles=poles.length
      // hub ring: little chime stakes glowing along the outer kerb of the roundabout
      const [hx,hz]=P.HUB
      for(let k=0;k<30;k++){
        const a=k*tau/30,x=hx+7.2*Math.cos(a),z=hz+7.2*Math.sin(a)
        if(walkNear(x,z,.15)||solid(x,z)||treeAt(x,z,-.3))continue
        M(cube,0x37504f,x,.13,z,.07,.26,.07);bl.push([x,.32,z,.15,.17,.15,k%3?0xfff1c4:0xffc46b]);L.ring++
      }
      L.bulbs=inst(dyn,oct,bulbMat,bl);L.base=bl.map(it=>it[6])
      // night market: a row of coloured paper lanterns along the stall-side posts, north of the street
      const ml=[],xs=[-10.8,-7.2,-.5,3.3,6.9],zn=-30.62
      for(let i=1;i<xs.length;i++)for(let j=1;j<=3;j++){const f=j/4,x=xs[i-1]+(xs[i]-xs[i-1])*f;ml.push([x,3.62-.3*4*f*(1-f)-.22,zn-.04,.24,.3,.24,PAL[(i+j)%6]])}
      for(let i=1;i<xs.length;i++)bar(0x3a3030,v(xs[i-1],3.6,zn-.04),v(xs[i],3.6,zn-.04),.015)
      inst(dyn,bead,bulbMat,ml)
      // warm window light spilling onto the shop street
      for(const sx of [-1,1])for(const z of [-4.25,-2.2,-.15])mistM(M(tube,cream,sx*1.7,.035,z,1.25,.01,1.0))
      // landmark uplights: ground fixtures with a soft beam climbing the facade
      const dr=P.STATIONS[4].at,th=Math.atan2(12.8-dr[0],-25.4-dr[1]),cs=Math.cos(th),sn=Math.sin(th)
      const DW=(lx,lz)=>[dr[0]+lx*cs+lz*sn,dr[1]-lx*sn+lz*cs]
      const ups=[
        ...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([sx,sz])=>[hx+sx*1.95,0,hz+sz*1.95,9.4,0x15120e,1]),
        [-3.8,0,-33.3,5.4,0x2a1028,0],[2.6,0,-33.3,5.4,0x2a1028,0],
        ...[-1.9,1.9].map(lx=>{const [x,z]=DW(lx,1.5);return [x,0,z,5,0x3e170c,0]}),
        [-22.7,2.37,-29.6,6.4,0x3e2c0c,0],[-20.9,2.37,-29.6,6.4,0x3e2c0c,0],
        [26.9,.5,-10.25,4.4,0x061820,0],[28.3,.5,-10.25,4.4,0x061820,0]
      ]
      const beams=[],tb=[]
      for(const [x,y,z,h,c,tw] of ups){
        M(cube,0x2f3a3a,x,y+.08,z,.22,.16,.22);glowM(M(cube,0xfff1c4,x,y+.17,z,.15,.03,.15))
        ;(tw?tb:beams).push([x,y+h/2+.15,z,.7,h,.7,full?c:((c>>17&127)<<16|(c>>9&127)<<8|(c>>1&127))])
        L.uplights++
      }
      for(const [x,y,z,s] of [[-.6,5.9,-34.2,1.6],[15.6,5.4,-29.8,1.6],[-21.8,8.7,-30.4,1.5],[27.6,4.3,-11,1.4]])mistM(M(bead,cream,x,y,z,s))
      inst(dyn,beamG,addMat,beams)
      // the clock tower's beams and halo fade with the upper tower when Lion walks behind it
      towerGlow=game.group(dyn);inst(towerGlow,beamG,addMat,tb)
      const th2=mistM(game.mesh(bead,cream,hx,12,hz,2.2,2.2,2.2));towerGlow.add(th2)
      // the lighthouse sweeps a faint beam over the lake
      beamSweep=game.group(dyn);beamSweep.position.set(27.6,4.3,-11)
      inst(beamSweep,wedge,addMat,[[0,0,0,9,1,1,full?0x1c1810:0x100d08,0,0,.1]])
      // shimmering light streaks on the water
      const sl=[]
      for(let k=0;k<60&&sl.length<24;k++){
        const x=18.8+hash(k,7.1)*7.4,z=-23.6+hash(k,3.3)*17.4
        const ok=[[0,0],[.9,0],[-.9,0],[0,.45],[0,-.45]].every(([dx,dz])=>P.onWater(x+dx,z+dz))
        if(!ok||P.onBridge(x,z)||Math.hypot(x-22,z+14.6)<2.4||Math.hypot(x-22.5,z+9.3)<1.9)continue
        const warm=hash(k,9)>.4
        const sc=warm?0x4a3414:0x14283c,sn=.35+hash(k,5)*.6;sl.push([x,.08,z,sn,.01,.045,sc]);streakBase.push([sc,hash(k,2)*tau,sn,x,z])
      }
      streaks=inst(dyn,cube,addMat,sl);L.streaks=sl.length
    }
    st.lights=L;st.towerGlow=towerGlow

    // ══ 3. music fountain in the lake's south bay (dusk and night) ══
    let fountain=null
    if(lit){
      const FX=22.5,FZ=-9.3,n=8
      M(torus,0xd9c7a6,FX,.07,FZ,1,1,1,0,0,Math.PI/2);M(bead,0xc9b28c,FX,.1,FZ,.3,.12,.3)
      for(let k=0;k<n;k++)M(oct,0xc9b28c,FX+1.3*Math.cos(k*tau/n),.14,FZ+1.3*Math.sin(k*tau/n),.14)
      const jets=inst(dyn,jetG,addMat,[],n+1),drops=inst(dyn,oct,addMat,[],(n+1)*3)
      const pool=inst(dyn,tube,addMat,[[FX,.085,FZ,2.4,.01,2.4,0x1a2a3a]])
      const [hx,hz]=P.HUB
      const petals=inst(dyn,tube,addMat,[0,1,2,3].map(q=>{const a=q*tau/4+tau/8;return [hx+3.05*Math.cos(a),.385,hz+3.05*Math.sin(a),.6,.01,.6,0x203040]}))
      fountain={x:FX,z:FZ,n,jets,drops,pool,petals,songs:0,notes:0,last:-99,pulse:new Float32Array(n+1),hue:0,
        info(){return {x:FX,z:FZ,jets:n+1,songs:this.songs,notes:this.notes,near:Math.hypot(game.cat.position.x-FX,game.cat.position.z-FZ)<8,height:this.h||0}}}
    }
    st.fountain=fountain

    // ══ 4. night float parade (dusk and night; the daytime float in park-life stops at dusk) ══
    let parade=null
    if(lit){
      const R=P.PARADE,segs=[];let total=0
      for(let i=1;i<R.length;i++){const [a,c]=R[i-1],[x,z]=R[i],l=Math.hypot(x-a,z-c);if(l>1e-6){segs.push([a,c,x,z,l,total]);total+=l}}
      // keep right: floats going opposite ways on a shared stretch pass side by side
      const at=(s,off=0)=>{
        s=((s%total)+total)%total
        for(const [a,c,x,z,l,o] of segs)if(s<=o+l+1e-9){const f=(s-o)/l,ux=(x-a)/l,uz=(z-c)/l;return [a+(x-a)*f-uz*off,c+(z-c)*f+ux*off,Math.atan2(ux,uz)]}
        return [R[0][0],R[0][1],0]
      }
      const kinds=['chime','paw','kite','fish','star'],floats=[],dancers=[]
      for(const [i,kind] of kinds.entries())floats.push(makeFloat(kind,i))
      for(const k of [0,2,4])for(const d of [-1,1])dancers.push(makeDancer(k,d,dancers.length))
      const gap=total/kinds.length
      parade={total,gap,s:hash(phase,season+game.day().length)*total,wait:0,speed:.5,floats,dancers,at,announced:false,
        info(){return {s:this.s,total,wait:this.wait,floats:floats.map(f=>({kind:f.kind,name:f.name,x:f.g.position.x,z:f.g.position.z,top:f.top.visible})),dancers:dancers.length}}}
      for(const [k,f] of floats.entries()){const [x,z,yaw]=at(parade.s-k*gap,.45);f.g.position.set(x,0,z);f.g.rotation.y=f.yaw=yaw
        const want=f.face==='side'?(Math.sin(yaw)>=0?Math.PI/2:-Math.PI/2):(game.rot||0);f.ty=Math.atan2(Math.sin(want-yaw),Math.cos(want-yaw));f.top.rotation.y=f.ty}
      for(const dn of dancers){const [x,z,yaw]=at(parade.s-dn.k*gap+dn.d*.9,-.95);dn.g.position.set(x,0,z);dn.g.rotation.y=yaw}
    }
    st.parade=parade
    function makeFloat(kind,i){
      const g=game.group(dyn),bulbB=[],bulbT=[]
      const name={chime:'风铃花车',paw:'猫爪花车',kite:'纸鸢花车',fish:'灯笼鱼花车',star:'星星马车'}[kind]
      const deck=[teal,0xe2574c,0xe9a23a,0x2f6fa8,0x7a52b8][i],trim=[cream,0xfff1e0,cream,0x9fd3e6,gold][i]
      const BC=[[0xfff1c4,0x9fe3ff],[0xffc4e0,0xfff1c4],[0xffd36a,0xb9f28f],[0x8fe3ff,0xfff1c4],[0xffd36a,0xc79bf0]][i]
      const base=game.makeObj13(()=>{
        M(cube,deck,0,.42,0,1.3,.3,2.3);M(cube,gold,0,.29,0,1.34,.05,2.34)
        for(const s of [-1,1]){M(cube,trim,s*.64,.6,0,.07,.07,2.34);M(cube,trim,0,.6,s*1.14,1.34,.07,.07)}
        for(const s of [-1,1])for(const f of [-.78,.78]){M(rod,0x3d3532,s*.6,.2,f,.4,.08,.4,Math.PI/2);M(oct,gold,s*.65,.2,f,.1)}
      },g)
      for(const s of [-1,1])for(let k=0;k<7;k++)bulbB.push([s*.69,.45,-1.02+k*.34,.09,.09,.09,BC[k%2]])
      for(const s of [-1,1])for(let k=0;k<3;k++)bulbB.push([-.4+k*.4,.45,s*1.18,.09,.09,.09,BC[(k+1)%2]])
      game.batch(base);inst(base,oct,bulbMat,bulbB)
      const anims=[]
      const top=game.makeObj13(()=>{
        if(kind==='chime'){
          for(const s of [-1,1]){M(tube,cream,s*.52,1.38,-.2,.09,1.56);for(let k=0;k<5;k++)bulbT.push([s*.52,.75+k*.3,-.12,.08,.08,.08,BC[k%2]])}
          M(cube,teal,0,2.18,-.2,1.3,.12,.18);M(pyr,0x2f6f69,0,2.46,-.2,.7,.42,.4,0,Math.PI/4);M(oct,gold,0,2.74,-.2,.14)
          for(let k=0;k<5;k++)bulbT.push([-.48+k*.24,2.26,-.09,.08,.08,.08,BC[k%2]])
          const sw=game.makeObj13(()=>{for(let k=0;k<5;k++){const len=.35+.12*(2-Math.abs(k-2));M(rod,0xd9e9ee,-.42+k*.21,-len/2-.04,0,.06,len);M(oct,gold,-.42+k*.21,-len-.08,0,.06)}},game.holder)
          sw.position.set(0,2.1,-.2);anims.push(['swing',sw])
          M(cone,gold,0,1.38,-.2,.66,.52);M(tube,0xd9a441,0,1.12,-.2,.7,.04);bulbT.push([0,1.12,-.2,.2,.14,.2,0xfff1c4])
          M(ball,cream,0,.92,.82,.5,.44,.4);for(const s of [-1,1])M(pyr,cream,s*.16,1.16,.82,.14,.2,.08)
          bulbT.push([-.1,.95,1.03,.05,.07,.03,0x2a2030],[.1,.95,1.03,.05,.07,.03,0x2a2030])
        }else if(kind==='paw'){
          M(tube,cream,0,1.0,-.15,.36,.9);for(let k=0;k<8;k++)M(bead,0xfff6ea,.2*Math.cos(k*tau/8),1.42,-.15+.2*Math.sin(k*tau/8),.2)
          const paw=game.makeObj13(()=>{
            M(ball,cream,0,.55,0,1.1,1.2,.72);M(ball,0xfff6ea,0,.42,.2,.8,.7,.4)
            for(let k=0;k<7;k++){const a=k*.9;M(oct,0xffffff,.5*Math.cos(a),.55+.55*Math.sin(a),-.15,.14)}
          },game.holder)
          paw.position.set(0,1.42,-.15)
          const beans=[[0,.42,.4,.56,.46,.16],[-.33,.88,.35,.22,.27,.13],[-.12,1.02,.38,.22,.28,.13],[.12,1.02,.38,.22,.28,.13],[.33,.88,.35,.22,.27,.13]].map(([x,y,z,a,b2,c])=>[x,y,z,a,b2,c,0xff8fb8])
          inst(paw,ball,bulbMat,beans);anims.push(['wave',paw])
          for(const s of [-1,1])M(bead,0xff9db8,s*.45,.78,.7,.32);bulbT.push([-.45,.95,.7,.1,.1,.1,0xffc4e0],[.45,.95,.7,.1,.1,.1,0xffc4e0])
        }else if(kind==='kite'){
          for(let k=0;k<3;k++)M(ball,0xfff6ea,-.35+k*.35,.72,.55-k*.1,.5,.3,.42)
          for(const [k,[x,h,z]] of [[-.4,1.75,-.4],[0,2.45,-.7],[.42,1.95,-.1]].entries()){
            M(rod,0x6a4a33,x,.6+(h-.6)/2,z,.04,h-.6)
            const kt=game.makeObj13(()=>{
              const c=PAL[(k*2)%6],c2=PAL[(k*2+3)%6]
              M(cube,c,0,0,0,.6,.6,.035,Math.PI/4);M(cube,c2,0,0,.02,.3,.3,.03,Math.PI/4)
              M(cube,0x5a3a2a,0,0,.04,.02,.84,.02);M(cube,0x5a3a2a,0,.08,.04,.84,.02,.02)
              for(let j=0;j<3;j++)M(cube,PAL[(k+j+1)%6],.04*j,-.55-j*.2,0,.14,.06,.02,.4*(j%2?1:-1))
            },game.holder)
            kt.position.set(x,h,z);anims.push(['sway',kt,k])
            for(const [dx,dy] of [[0,.42],[.42,0],[0,-.42],[-.42,0]])bulbT.push([x+dx,h+dy,z+.03,.07,.07,.07,BC[(k+dx>0)%2]])
          }
        }else if(kind==='fish'){
          M(ball,0x3f86c6,0,1.15,0,1.1,.95,1.7);M(ball,0xbfe8f2,0,1.0,.12,.86,.6,1.36)
          for(const s of [-1,1]){M(ball,0xffffff,s*.36,1.36,.55,.24,.26,.2);M(oct,0x1a1a2a,s*.41,1.37,.62,.1);M(pyr,0x3a7fb5,s*.56,1.0,.05,.1,.5,.36,-s*.9)}
          M(cube,0x1a2030,0,1.08,.84,.36,.05,.06);M(pyr,0x3a7fb5,0,1.74,-.15,.1,.55,.7)
          bar(0x6a4a33,v(0,1.55,.5),v(0,2.15,.78),.04);bar(0x6a4a33,v(0,2.15,.78),v(0,2.12,1.12),.035)
          bulbT.push([0,2.02,1.16,.26,.28,.26,0xfff07a])
          mistM(M(bead,cream,0,2.02,1.16,.8))
          for(let k=0;k<8;k++){const a=k*.8,s=k%2?1:-1;bulbT.push([s*(.5+.04*(k%3)),1.15+.3*Math.sin(a),-.5+k*.13,.08,.08,.08,0x8fe3ff])}
          const tail=game.makeObj13(()=>{M(pyr,0x3a7fb5,0,.22,-.3,.08,.7,.5,.6);M(pyr,0x3a7fb5,0,-.22,-.3,.08,.7,.5,-.6+Math.PI)},game.holder)
          tail.position.set(0,1.15,-.82);anims.push(['wag',tail])
        }else{
          M(ball,0x6b4a9e,0,1.2,-.1,1.15,1.1,1.3);M(tube,gold,0,1.2,-.1,1.2,.07,1.35);M(ball,0x8a6ac0,0,1.72,-.1,.66,.36,.66)
          for(const s of [-1,1]){M(cube,0xf6e6c8,s*.56,1.12,-.1,.04,.52,.38);bulbT.push([s*.6,1.2,-.1,.03,.26,.22,0xfff1c4])}
          for(let k=0;k<10;k++){const a=k*tau/10;bulbT.push([.6*Math.cos(a),1.2,-.1+.68*Math.sin(a),.08,.08,.08,BC[k%2]])}
          for(const s of [-1,1])M(tube,gold,s*.68,.36,-.78,.62,.07,.62,Math.PI/2)
          const star=game.makeObj13(()=>{},game.holder)
          inst(star,cube,bulbMat,[0,1,2,3,4].map(k=>{const a=k*tau/5;return [-.2*Math.sin(a),.2*Math.cos(a),0,.12,.42,.08,0xffd36a,0,0,a]}).concat([[0,0,0,.2,.2,.12,0xfff1c4]]))
          star.position.set(0,2.24,-.1);anims.push(['spin',star])
          M(rod,gold,0,1.98,-.1,.04,.3)
        }
      },g)
      game.batch(top);if(bulbT.length)inst(top,oct,bulbMat,bulbT)
      for(const [,o] of anims)game.batch(o)
      // floats are lit from inside: lift their colours with a warm emissive so they read against the night
      const warm=game.cache.floatNt12??=new T.MeshStandardMaterial({color:0xffffff,roughness:.7,emissive:0x24190f})
      g.traverse(o=>{if(o.isInstancedMesh&&o.material!==bulbMat&&o.material!==game.glow20&&o.material!==game.mist20)o.material=warm})
      g.scale.setScalar(1.3)
      return {g,top,anims,kind,name,x:0,z:0,yaw:0,ty:0,face:kind==='fish'?'side':'cam'}
    }
    function makeDancer(k,d,i){
      const c=[0xff8fa3,0x8fe3ff,0xffd36a,0xc79bf0,0xb9f28f,0xff9e6b][i]
      const g=game.makeObj13(()=>{
        for(const s of [-1,1])M(cube,0x3d3532,s*.07,.2,0,.07,.4,.07)
        M(cone,c,0,.55,0,.5,.42,.5);M(rod,cream,0,.86,0,.24,.34,.2);M(bead,0xf6d2b0,0,1.14,0,.26,.26,.24)
        M(cube,0x3d3532,0,1.27,0,.26,.03,.06);for(const s of [-1,1])M(pyr,c,s*.09,1.33,0,.08,.12,.05)
      },dyn)
      const arms=[-1,1].map(s=>{const a=game.makeObj13(()=>{M(cube,cream,0,-.16,0,.06,.32,.06)},g);a.position.set(s*.15,.98,0);return a})
      const wand=game.makeObj13(()=>{M(rod,gold,0,-.3,0,.025,.3)},arms[1])
      inst(wand,oct,bulbMat,[[0,-.48,0,.13,.13,.13,c]])
      return {g,arms,k,d,ph:i*1.3}
    }

    // ══ 5. fireworks over the north (full night only): pooled sparks with rockets and trails ══
    let fw=null
    if(full){
      const N=150,px=new Float32Array(N),py=new Float32Array(N),pz=new Float32Array(N),vx=new Float32Array(N),vy=new Float32Array(N),vz=new Float32Array(N)
      const age=new Float32Array(N),life=new Float32Array(N),size=new Float32Array(N),col=new Float32Array(N*3),drag=new Float32Array(N),grav=new Float32Array(N),glit=new Uint8Array(N)
      const spark=game.cache.sparkNt12??=new T.MeshBasicMaterial({color:0xffffff,transparent:true,blending:2,depthWrite:false,depthTest:false,fog:false})
      const mesh=inst(dyn,oct,spark,[],N);mesh.frustumCulled=false;mesh.renderOrder=5
      let cur=0,alive=0
      const spawn=(x,y,z,ux,uy,uz,lf,sz,c,dg=2.2,gr=1.6,gl=0)=>{
        for(let n=0;n<N;n++){
          const i=(cur+n)%N
          if(age[i]<life[i])continue
          px[i]=x;py[i]=y;pz[i]=z;vx[i]=ux;vy[i]=uy;vz[i]=uz;age[i]=0;life[i]=lf;size[i]=sz;drag[i]=dg;grav[i]=gr;glit[i]=gl
          _c.set(c);col[i*3]=_c.r;col[i*3+1]=_c.g;col[i*3+2]=_c.b;cur=(i+1)%N;return i
        }
        return -1
      }
      const SHAPES=['peony','ring','paw','willow','peony','paw']
      fw={N,mesh,rockets:[],queue:[],bursts:0,launched:0,volleys:0,next:game.clock+3+hash(season,phase)*2,lastPop:-9,flash:0,flashC:new T.Color(),said:false,
        info(){return {pool:N,alive,rockets:this.rockets.length,queued:this.queue.length,bursts:this.bursts,launched:this.launched,volleys:this.volleys,next:this.next}},
        volley(n){
          n=n||3+Math.floor(Math.random()*3)
          for(let k=0;k<n;k++)this.queue.push({at:game.clock+k*.6,shape:SHAPES[(this.volleys+k)%SHAPES.length],c:PAL[(this.volleys*2+k)%6]})
          this.volleys++
        },
        // burst point: a spot in the upper part of the current view, on a plane 7-9.5 m above the ground
        aim(){
          const r=game.rot||0,p=game.tilt||.65,f=game.focus||game.cat.position
          const right=v(Math.cos(r),0,-Math.sin(r)),up=v(-Math.sin(r)*Math.sin(p),Math.cos(p),-Math.cos(r)*Math.sin(p)),fwd=v(-Math.sin(r)*Math.cos(p),-Math.sin(p),-Math.cos(r)*Math.cos(p))
          const W=Math.abs(game.cam?.right)||10,Hh=Math.abs(game.cam?.top)||8
          const Y=7+Math.random()*2.5,q=f.clone().addScaledVector(right,(Math.random()*1.3-.65)*W).addScaledVector(up,(.4+Math.random()*.38)*Hh)
          const t=(Y-q.y)/fwd.y,o=q.addScaledVector(fwd,t)
          if(!isFinite(o.x)||!isFinite(o.z))return v(-4+Math.random()*8,Y,-36)
          return o
        },
        launch(shape,c){
          const o=this.aim(),y0=Math.max(.6,o.y-6.5)
          this.rockets.push({x:o.x,y:y0,z:o.z,ty:o.y,vy:(o.y-y0)/1.15,shape,c,trail:0});this.launched++
        },
        burst(rk){
          const {x,y,z,shape,c}=rk,r=game.rot||0,p=game.tilt||.65
          const rx=Math.cos(r),rz=-Math.sin(r),ux=-Math.sin(r)*Math.sin(p),uy=Math.cos(p),uz=-Math.cos(r)*Math.sin(p)
          const c2=PAL[(PAL.indexOf(c)+3)%6]
          if(shape==='ring'){
            for(let k=0;k<26;k++){const a=k*tau/26,sp=7.2;spawn(x,y,z,(rx*Math.cos(a)+ux*Math.sin(a))*sp,(uy*Math.sin(a))*sp,(rz*Math.cos(a)+uz*Math.sin(a))*sp,1.5,.24,k%2?c:c2)}
            for(let k=0;k<6;k++)spawn(x,y,z,(Math.random()-.5),(Math.random()-.5),(Math.random()-.5),1,.2,0xfff1c4,1.5,.6,1)
          }else if(shape==='paw'){
            // a cat-paw print opening in the sky: one pad and four toes, drawn in the camera plane
            for(const [cx,cy,n,rr] of [[0,-.45,12,.5],[-.62,.28,5,.2],[-.22,.62,5,.2],[.22,.62,5,.2],[.62,.28,5,.2]])for(let k=0;k<n;k++){
              const a=k*tau/n,ox=cx+rr*Math.cos(a),oy=cy+rr*Math.sin(a)*.85,sp=6.6
              spawn(x,y,z,(rx*ox+ux*oy)*sp,(uy*oy)*sp,(rz*ox+uz*oy)*sp,1.7,.24,cy<0?c:0xffc4e0,2.4,.7)
            }
          }else if(shape==='willow'){
            for(let k=0;k<30;k++){const a=Math.random()*tau,u=Math.random()*2-1,s=Math.sqrt(1-u*u),sp=4.4+Math.random();spawn(x,y,z,s*Math.cos(a)*sp,u*sp+1,s*Math.sin(a)*sp,2.4,.2,0xffd36a,1.6,2.4,1)}
          }else{
            for(let k=0;k<34;k++){const a=Math.random()*tau,u=Math.random()*2-1,s=Math.sqrt(1-u*u),sp=6.8+Math.random()*1.2;spawn(x,y,z,s*Math.cos(a)*sp,u*sp,s*Math.sin(a)*sp,1.6,.24,k%3?c:c2)}
          }
          spawn(x,y,z,0,0,0,.35,1.3,c,0,0);spawn(x,y,z,0,0,0,.22,.7,0xfff1c4,0,0)
          this.bursts++;this.flash=1;this.flashC.set(c)
          if(game.clock-this.lastPop>.3){this.lastPop=game.clock;game.ding(150+Math.random()*80)}
          if(!this.said&&!game.dialog?.open){this.said=true;game.speak('夜空绽开了风铃烟火！',2.2)}
        },
        step(dt){
          const t=game.clock
          if(t>=this.next){this.volley();this.next=t+20+Math.random()*10}
          for(let i=this.queue.length-1;i>=0;i--)if(t>=this.queue[i].at){const q=this.queue.splice(i,1)[0];this.launch(q.shape,q.c)}
          for(let i=this.rockets.length-1;i>=0;i--){
            const rk=this.rockets[i];rk.y+=rk.vy*dt;rk.trail+=dt
            while(rk.trail>.045){rk.trail-=.045;spawn(rk.x+(Math.random()-.5)*.05,rk.y-.1,rk.z,(Math.random()-.5)*.2,-.4,(Math.random()-.5)*.2,.5,.13,0xffd9a0,3,.5)}
            if(rk.y>=rk.ty){this.rockets.splice(i,1);this.burst(rk)}
          }
          let n=0
          for(let i=0;i<N;i++){
            if(age[i]>=life[i])continue
            age[i]+=dt
            if(age[i]>=life[i])continue
            const k=Math.exp(-drag[i]*dt);vx[i]*=k;vy[i]=vy[i]*k-grav[i]*dt;vz[i]*=k
            px[i]+=vx[i]*dt;py[i]+=vy[i]*dt;pz[i]+=vz[i]*dt
            let f=Math.pow(1-age[i]/life[i],1.3);if(glit[i])f*=.5+.5*Math.sin(t*40+i*7)
            const s=size[i]*(1-.35*age[i]/life[i])
            put(mesh,n,[px[i],py[i],pz[i],s,s,s,null]);mesh.setColorAt(n,_c.setRGB(col[i*3]*f,col[i*3+1]*f,col[i*3+2]*f));n++
          }
          for(const rk of this.rockets){put(mesh,n,[rk.x,rk.y,rk.z,.16,.22,.16,null]);mesh.setColorAt(n,_c.set(0xfff1c4));n++}
          alive=n;mesh.count=n;mesh.visible=n>0
          if(n){mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true}
          this.flash=Math.max(0,this.flash-dt*.8)
        }
      }
    }
    st.fw=fw

    // ── hand the static pieces to the park's spatial batching, count triangles ──
    game.holder=H0
    st.tris.static=tris(stat)
    st.tris.dynamic=tris(dyn)
    st.tris.total=st.tris.static+st.tris.dynamic
    for(const o of [...stat.children]){game.world.add(o);if(!o.isMesh)game.batch(o)}
    stat.removeFromParent()
    st.blocks=game.blocks.length-blocks0
    st.counts={poles:L.poles,strings:L.strings,bulbs:L.bulbs?L.bulbs.count:0,ring:L.ring,uplights:L.uplights,streaks:L.streaks,
      floats:parade?parade.floats.length:0,dancers:parade?parade.dancers.length:0,pool:fw?fw.N:0,pinwheels:pinwheels.length,garlands:deco.garland,toppers:deco.toppers}

    // ══ one motion callback for the whole show ══
    let last=game.clock,tick=0
    const hsl=new T.Color()
    game.motions.push(()=>{
      const t=game.clock,dt=Math.min(.25,Math.max(0,t-last));last=t
      const cat=game.cat.position,fo=game.focus||cat
      for(const [o,x,z,w,h] of st.cuts)o.visible=!covers(x,z,w,h)
      // pinwheels spin all day
      if(pinwheels.length){
        pinwheels.forEach(([x,y,z,,s,k],i)=>{
          const a=t*2.4+k
          for(let j=0;j<4;j++){
            const b2=a+j*tau/4
            put(pinBlades,i*4+j,[x+Math.cos(b2)*s*.28,y+Math.sin(b2)*s*.28,z+.04,s*.5,s*.2,.02,PAL[(k+j)%6],0,0,b2])
          }
        })
        pinBlades.count=pinwheels.length*4;pinBlades.instanceMatrix.needsUpdate=true;pinBlades.instanceColor.needsUpdate=true
      }
      if(!lit)return
      // twinkling string lights (8 Hz is plenty)
      tick+=dt
      if(tick>.12&&L.bulbs){
        tick=0
        const m=L.bulbs
        for(let i=0;i<m.count;i++){const f=full?.72+.28*Math.sin(t*2.6+i*1.7):.85;m.setColorAt(i,_c.set(L.base[i]).multiplyScalar(f))}
        m.instanceColor.needsUpdate=true
      }
      if(towerGlow){
        const [hx,hz]=P.HUB,dx=hx-cat.x,dz=hz-cat.z,r=game.rot||0
        const along=dx*Math.sin(r)+dz*Math.cos(r),across=dx*Math.cos(r)-dz*Math.sin(r)
        towerGlow.visible=!(along>0&&along*Math.tan(game.tilt||.65)<14.6&&Math.abs(across)<2.8)
      }
      if(beamSweep)beamSweep.rotation.y=t*.55
      // the lake's light streaks shimmer, and blush with each firework burst
      const lakeNear=Math.hypot(fo.x-22,fo.z+14)<30
      if(streaks&&lakeNear){
        const fl=fw?fw.flash:0
        streakBase.forEach(([c,ph,len,x,z],i)=>{
          const s=.6+.4*Math.sin(t*1.3+ph)
          _c.set(c).multiplyScalar(.6+.5*Math.sin(t*3.1+ph*2)**2)
          if(fl)_c.lerp(fw.flashC,fl*.5)
          put(streaks,i,[x+.12*Math.sin(t*.4+ph),.08,z+.03*Math.sin(t*.7+ph),len*s,.01,.045,null]);streaks.setColorAt(i,_c)
        })
        streaks.instanceMatrix.needsUpdate=true;streaks.instanceColor.needsUpdate=true
      }
      // music fountain: dancing jets, colour cycle, spray, and a short tune when Lion is close
      if(fountain&&(lakeNear||Math.hypot(fo.x,fo.z+14)<20)){
        const F=fountain,n=F.n
        F.hue=(t*.07)%1
        for(let i=0;i<=n;i++){
          F.pulse[i]=Math.max(0,F.pulse[i]-dt*1.6)
          const centre=i===n,a=i*tau/n
          const h=centre?1.4+1.1*(.5+.5*Math.sin(t*1.1))+F.pulse[i]*1.4:.5+1.1*(.5+.5*Math.sin(t*1.7+a*2))+F.pulse[i]
          const x=centre?F.x:F.x+1.3*Math.cos(a),z=centre?F.z:F.z+1.3*Math.sin(a)
          hsl.setHSL((F.hue+i/(n+1))%1,.85,full?.55:.42)
          put(F.jets,i,[x,.08,z,centre?1.4:1,h,centre?1.4:1,null]);F.jets.setColorAt(i,hsl)
          for(let j=0;j<3;j++){
            const q=(t*1.2+j/3+i*.13)%1,out=centre?.5:.35,ox=centre?Math.cos(j*2.1+t):Math.cos(a),oz=centre?Math.sin(j*2.1+t):Math.sin(a)
            const y=.08+h+.5*q-1.6*q*q
            put(F.drops,i*3+j,[x+ox*out*q,Math.max(-1,y),z+oz*out*q,y>.08?.09:0,y>.08?.12:0,y>.08?.09:0,null]);F.drops.setColorAt(i*3+j,_c.copy(hsl).multiplyScalar(1-q*.6))
          }
          if(centre)F.h=h
        }
        F.jets.count=n+1;F.drops.count=(n+1)*3
        for(const m of [F.jets,F.drops]){m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true}
        hsl.setHSL(F.hue,.7,.16);F.pool.setColorAt(0,hsl);F.pool.instanceColor.needsUpdate=true
        for(let q=0;q<4;q++){hsl.setHSL((F.hue+q*.25)%1,.8,.22);F.petals.setColorAt(q,hsl)}
        F.petals.instanceColor.needsUpdate=true
        if(Math.hypot(cat.x-F.x,cat.z-F.z)<8&&t-F.last>16&&!game.dialog?.open){
          F.last=t;F.songs++
          const tune=[[659,784,880,784,659,523],[523,659,784,1047,784],[880,784,659,587,523,587],[587,659,784,659,880,1047]][F.songs%4]
          tune.forEach((f,k)=>{F.notes++;setTimeout(()=>{if(S!==st)return;game.ding(f);F.pulse[(k*3)%n]=1.2;F.pulse[n]=Math.max(F.pulse[n],.8)},260*k)})
        }
      }
      // parade: floats keep their spacing, wait for Lion in front, and lift away while they would hide him
      if(parade){
        const Pd=parade
        let blocked=false
        for(const f of Pd.floats){
          const dx=cat.x-f.g.position.x,dz=cat.z-f.g.position.z,ahead=dx*Math.sin(f.yaw)+dz*Math.cos(f.yaw),side=Math.abs(dx*Math.cos(f.yaw)-dz*Math.sin(f.yaw))
          if(ahead>.6&&ahead<4.6&&side<1.2)blocked=true
        }
        // after a polite wait the parade rolls on, but a float never runs Lion over: it steers round him on the walk,
        // and where the walk is too narrow to pass the whole parade keeps waiting
        Pd.held=blocked&&Pd.wait<6
        if(Pd.held)Pd.wait+=dt
        else{
          if(!blocked)Pd.wait=0
          let stuck=false
          Pd.floats.forEach((f,i)=>{const w=dodge(Pd.at(Pd.s+dt*Pd.speed-i*Pd.gap,.45),cat);if(w===null)stuck=true;else f.want=w})
          if(!stuck)Pd.s+=dt*Pd.speed
        }
        if(!Pd.announced&&Pd.floats.some(f=>Math.hypot(cat.x-f.g.position.x,cat.z-f.g.position.z)<6)&&!game.dialog?.open){Pd.announced=true;game.speak('星光巡游的花车开过来啦。',2.2)}
        const k=Math.min(1,dt*3)
        Pd.floats.forEach((f,i)=>{
          let [x,z,yaw]=Pd.at(Pd.s-i*Pd.gap,.45),g=f.g
          if(Pd.held)f.want=0
          f.dodge=(f.dodge||0)+((f.want||0)-(f.dodge||0))*Math.min(1,dt*3);x+=Math.cos(yaw)*f.dodge;z-=Math.sin(yaw)*f.dodge
          g.position.x+=(x-g.position.x)*k;g.position.z+=(z-g.position.z)*k
          let d=yaw-f.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));f.yaw+=d*Math.min(1,dt*2.5);g.rotation.y=f.yaw
          g.position.y=.02*Math.abs(Math.sin(t*3+i))
          f.top.visible=!covers(g.position.x,g.position.z,1.3,3.4)
          // last resort: Lion inside the deck (walked into a standing float) never gets swallowed by it
          {const dx=cat.x-g.position.x,dz=cat.z-g.position.z;g.visible=!(Math.abs(dx*Math.sin(f.yaw)+dz*Math.cos(f.yaw))<1.35&&Math.abs(dx*Math.cos(f.yaw)-dz*Math.sin(f.yaw))<.85)}
          // the show piece turns to the crowd: faces the camera, the fish swims across in profile
          const want=f.face==='side'?(Math.sin(f.yaw)>=0?Math.PI/2:-Math.PI/2):(game.rot||0)
          let dl=want-f.yaw-f.ty;dl=Math.atan2(Math.sin(dl),Math.cos(dl));f.ty+=dl*Math.min(1,dt*2);f.top.rotation.y=f.ty
          for(const [kind,o,j] of f.anims){
            if(kind==='swing')o.rotation.z=.12*Math.sin(t*2.2+i)
            else if(kind==='wave')o.rotation.z=.32*Math.sin(t*2.4)
            else if(kind==='sway'){o.rotation.z=.18*Math.sin(t*1.3+j*1.7);o.rotation.x=.1*Math.sin(t*.9+j)}
            else if(kind==='wag')o.rotation.y=.4*Math.sin(t*3.2)
            else o.rotation.y=t*1.4
          }
        })
        for(const dn of Pd.dancers){
          const [x,z,yaw]=Pd.at(Pd.s-dn.k*Pd.gap+dn.d*.9,-.95),g=dn.g
          g.position.x+=(x-g.position.x)*k;g.position.z+=(z-g.position.z)*k
          const spin=(t+dn.ph)%7<1?((t+dn.ph)%7)*tau:0
          g.rotation.y=yaw+spin;g.position.y=Math.abs(Math.sin(t*4+dn.ph))*.06
          dn.arms[0].rotation.z=-.4-.5*Math.abs(Math.sin(t*2+dn.ph));dn.arms[1].rotation.z=2.4+.4*Math.sin(t*3+dn.ph)
          g.visible=!covers(g.position.x,g.position.z,.35,1.35)
        }
      }
      if(fw)fw.step(dt)
    })
    return st
  }
}
