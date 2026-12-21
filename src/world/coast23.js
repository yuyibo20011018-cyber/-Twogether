export function registerCoast23(game){
  const {sin,cos,PI,abs}=Math, tau=PI*2
  // Shoal centres and radii are shared with both water renderers.
  game.reefs23=[[113.55,-69.18,1.21],[121.32,-70.7,1.6],[105,-91,6.2],[127,-58,1.72],[134,-77,4.3]]
  let coast
  function makeCoast(){
    const {T}=game
    const root=new T.Group()
    const paint=new T.MeshStandardMaterial({vertexColors:true,roughness:.83,side:2})
    if(game.r?.isWebGLRenderer && game.surface22){
      game.surface22(paint)
      const surface=paint.onBeforeCompile
      // The moving hulls use local geometry near zero. Only low, fixed
      // shoreline rock receives the extra strata and tidal wetness.
      paint.onBeforeCompile=shader=>{
        surface(shader)
        shader.fragmentShader=shader.fragmentShader.replace('float bump22=marks22;', `
          float stone23=(1.-smoothstep(1.1,2.5,elevation22))*smoothstep(12.,35.,abs(metric22.z));
          float fold23=dot(metric22,vec3(.91,6.55,.54))+noise22.r*.51;
          float seam23=(1.-smoothstep(.018,.072,abs(fract(fold23)-.5)))*(1.-smoothstep(.04,.35,fwidth(fold23)));
          float wet23=1.-smoothstep(.0,.38,elevation22+noise22.g*.28);
          marks22+=stone23*(.41*noise22.g+.58*noise22.b+.17*noise22.r-.24*seam23-.32*wet23);
          roughnessFactor-=stone23*.31*wet23;
          float bump22=marks22;`)
      }
    }
    const col=new T.Color()
    const sea=0x284653,red=0xbf4738,white=0xf7ebcb, iron=0x253949, gold=0xdda04c
    let seed=1325
    const roll=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
    let pos=[],rgb=[],ix=[]
    // Each moving object gets a single indexed mesh. Static rocks and the
    // tower share one draw, irrespective of the number of ledges and railings.
    function finish(x=0,y=0,z=0){
      const Geo=game.BG7||Object.getPrototypeOf(T.BoxGeometry.prototype).constructor
      const Attr=game.FA7||game.cube.attributes.position.constructor
      const g=new Geo()
      g.setAttribute('position',new Attr(pos,3))
      g.setAttribute('color',new Attr(rgb,3))
      g.setIndex(ix); g.computeVertexNormals()
      const o=new T.Mesh(g,paint)
      o.position.set(x,y,z)
      root.add(o)
      pos=[];rgb=[];ix=[]
      return o
    }
    function grid(n,h,fn){
      for(let j=0;j<=h;j++)for(let i=0;i<=n;i++){
        const [x,y,z,c,s=1]=fn(i/n,j/h,i,j)
        const k=pos.length/3
        pos.push(x,y,z)
        col.setHex(c)
        rgb.push(col.r*s,col.g*s,col.b*s)
        if(i&&j)ix.push(k-n-2,k-1,k-n-1,k-1,k,k-n-1)
      }
    }
    function cone(x,y,z,r,b,h,c,n=12){
      grid(n,1,(u,t)=>[x+cos(tau*u)*(r+(b-r)*t),y+t*h,z+sin(tau*u)*(r+(b-r)*t),c])
      grid(n,1,(u,t)=>[x+cos(tau*u)*b*(1-t),y+h,z+sin(tau*u)*b*(1-t),c])
    }
    function box(x,y,z,w,h,d,c){
      for(const k of [-1,1]){
        grid(1,1,(u,v)=>[x+k*w/2,y+(v-.5)*h,z+k*(u-.5)*d,c])
        grid(1,1,(u,v)=>[x+k*(u-.5)*w,y+k*h/2,z+(v-.5)*d,c])
        grid(1,1,(u,v)=>[x-k*(u-.5)*w,y+(v-.5)*h,z+k*d/2,c])
      }
    }
    function rock(x,z,r,h,y=-.29,grass=false,n=9){
      const a=roll()*tau,b=.57+roll()*.34
      const shear=roll()*.56-.28
      const base=[0x757570,0x5b6065,0x928779,0x62696a][Math.floor(roll()*4)]
      grid(n,5,(u,t,i,j)=>{
        const f=u*tau+a, k=1+.13*cos(5*f)+.1*sin(3*f+a)+.051*cos(9*f+t)
        const w=k*r*[1.15,1.02,.89,.85,.55,0][j]
        const top=grass&&j>2
        return [x+cos(f)*w+shear*r*t,y+h*(t+(1-t)*.19*sin(f*4+a)+.34*t*cos(f*2)*(1-t)+.21*cos(7*f+a)*sin(t*PI)+.17*sin(3*f-a)*t*(1-t))-(1-t)**8*.51,
          z+sin(f)*b*w,top?(j===3?0x57684a:0x61754a):base,
          (.72+roll()*.43)*(j<=1?.38:j===2?.72:1)]
      })
    }
    function reef(x,z,r,h){
      rock(x,z,r*.92,h)
      for(let j=0;j<13;j++){
        const a=j*2.4,d=r*(.47+roll()*.52),size=.11+.34*roll()
        rock(x+cos(a)*d,z+sin(a)*d*.78,r*size,h*(size+.22*roll()))
      }
    }
    for(const [i,[x,z,r]] of game.reefs23.entries())reef(x,z,r,[.93,1.48,2.81,1.1,2.45][i])
    const oldSeed=seed
    for(const [x,z,r] of game.reefs23.slice(0,2))for(let i=0;i<30;i++){
      const a=i*2.4
      rock(x+.86*r*cos(a),z+.7*r*sin(a),r*(.07+roll()*.145),.1+roll()*.22,-.27,false,7)
    }
    seed=oldSeed
    for(const [x,z,r,h] of [[82,-128,23,10],[146,-155,15,8],[159,-150,18,6],[181,-98,13,5],[175,-105,12,8],[191,-23,28,13],[135,-79,3,3]]){
      rock(x,z,r,h,-.25,true,25)
      for(let j=0;j<8;j++)rock(x+r*(roll()-.5)*2,z+r*(roll()-.5),r*(.21+roll()*.46),h*(.21+.81*roll()),-.31,true)
    }
    // Wind-swept pine lines break the far cape silhouettes. The fishing
    // cottages sit over a small dry shelf clear of the incoming breakers.
    for(const [u,v,w,h] of [[82,-128,23,10],[146,-155,15,8],[181,-98,13,5],[191,-23,28,13]]){
      for(let j=0;j<42;j++){
        const a=roll()*1.65-.825,b=(roll()-.5)*.68
        const y=h*(1-Math.hypot(a,b))-.51
        const size=1.16+1.5*roll()
        cone(u+w*a,y,v+w*b,size*.49,.037,size,j%2?0x455c4e:0x374f44,5)
      }
    }
    for(let j=0;j<6;j++){
      const a=79+3*j,b=-110+sin(j)*1.09,h=1.28+.65*roll()
      rock(a,b,3.56,1.12)
      box(a,h*.5+.38,b,2.5,h,1.93,white)
      box(a,h+.45,b,2.86,.24,2.21,j%3?red:iron)
      for(const sign of [-1,1])box(a+sign*.64,h+.03,b+.98,.36,.48,.09,sea)
    }
    // A masonry daymark with stepped cornice, balcony, mullions and copper cap.
    const x=105,z=-91
    cone(x,1.42,z,1.62,1.5,1.12,0xb0a99a,20)
    for(let j=0;j<5;j++){
      cone(x,2.5+j*1.06,z,1.19-j*.085,1.105-j*.085,1.06,j%2?red:white,22)
      box(x,3.02+j*1.06,z+1.14-j*.085,.212,.48,.1,iron)
    }
    cone(x,7.79,z,.78,1.14,.22,iron,22)
    cone(x,8,z,1.14,1.14,.12,white,22)
    for(let j=0;j<14;j++){
      const a=j*tau/14
      cone(x+cos(a)*1.07,8.1,z+sin(a)*1.07,.021,.021,.54,iron,4)
      if(!(j%2))cone(x+cos(a)*.64,8.1,z+sin(a)*.64,.043,.043,1.05,iron,4)
    }
    grid(28,1,(u,t)=>[x+cos(u*tau)*1.07,8.6+.055*t,z+sin(u*tau)*1.07,iron])
    cone(x,9.13,z,.89,.19,.55,red,22)
    cone(x,9.66,z,.069,.027,.68,iron,7)
    box(x+2.03,1.62,z,2.11,1.56,1.73,white)
    box(x+2.03,2.46,z,2.35,.22,1.96,red)
    box(x+2.23,1.78,z+.87,.45,.56,.041,iron)
    finish()
    cone(x,8.13,z,.55,.55,.98,0xffce7a,12)
    const lamp=finish()
    lamp.material=new T.MeshBasicMaterial({color:0xffdf94})
    // The chine, broad stern and flared bow share the same station lines.
    for(let j=0;j<4;j++){
      grid(7,1,(u,t)=>{
        const a=tau*u,k=j+t
        const w=[.63,.84,.96,1,1.046][k]
        return [sin(a)*w*(.88-cos(a)*.17),[-.37,-.06,.29,.5,.57][k]+.23*Math.max(0,cos(a))**3,cos(a)*2.55*w,[red,sea,0x388d94,white][j]]
      })
    }
    box(0,.74,-.29,1.32,.63,1.86,white)
    box(0,1.25,-.29,1.18,.44,1.49,sea)
    box(0,1.52,-.29,1.5,.12,1.88,white)
    for(let s=-1;s<=1;s++)box(0,1.27,-.29+.55*s,1.234,.45,.065,white)
    cone(0,1.56,-.47,.044,.03,1.37,iron,5)
    box(0,2.37,-.47,.09,.077,1.15,iron)
    box(0,2.79,-.71,.05,.22,.44,red)
    cone(0,1.56,-.96,.13,.11,.46,red,7)
    for(const s of [-1,1])for(let j=0;j<4;j++)cone(.74*s,.16,-1.36+j*.82,.107,.098,.45,iron,7)
    const boat=finish()
    cone(0,-.13,0,.38,.32,.34,red)
    cone(0,.21,0,.32,.167,.22,white)
    cone(0,.43,0,.133,.091,.59,red)
    cone(0,1.02,0,.148,.135,.11,gold)
    const buoy=finish(114.53,-.24,-77.9)
    for(let j=0;j<5;j++){
      const a=j*1.53,b=.37*sin(2.32*j),d=j*.69,r=.49+.11*sin(j)
      for(const s of [-1,1])grid(3,1,(u,t)=>[a+s*u*r,b+.15*sin(3.7*u)+t*.035,d+u*u*.22+(.17-.14*u)*t,iron])
    }
    const gulls=finish()
    return {root,boat,buoy,lamp,gulls}
  }
  game.buildCoast23=()=>{
    const world=game.world
    coast??=makeCoast()
    const {root}=coast
    const back=coast.back=world.children.filter(o=>o.userData.coastBackdrop23)
    root.visible=false
    world.add(root)
    world.addEventListener('removed',()=>{
      for(const o of back)o.visible=true
      root.removeFromParent()
      coast.back=[]
      game.coastActive23=false
    })
  }
  game.coastFrame23=time=>{
    if(!coast||coast.root.parent!==game.world)return
    const {root,back,boat,buoy,lamp,gulls}=coast
    const {x,z}=game.cat.position
    const active=x>=88&&z<=-37
    game.coastActive23=root.visible=active
    for(const o of back)o.visible=!active
    if(!active)return
    const t=time*.001
    boat.position.set(123.1+sin(t*.062)*2.8,-.21+sin(t*1.77)*.063,-84+sin(t*.13)*.51)
    boat.rotation.set(.027*sin(t*1.73),1.09+sin(t*.135)*.17,.058*sin(t*2.03))
    gulls.position.set(117+sin(t*.124)*10.5,5.1+.38*sin(t*.97),-82+cos(t*.124)*6.3)
    gulls.rotation.set(.11*cos(t*.67),t*.124,.12*sin(t*.91))
    buoy.position.y=-.22+.084*sin(t*2.04)
    buoy.rotation.z=.135*cos(t*2.04)
    lamp.material.color.setHex(cos(t*1.63)>.8?0xfff7cd:game.night?0xcb6733:0xf3bd6b)
  }
}
