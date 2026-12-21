export function registerIllustration(game){
  const rugs=new Map()
  game.rug8=(n,c,a,plan)=>{
    // A separate flat textile layer keeps all yarn marks in a single draw.
    if(!game.r.isWebGLRenderer)return
    if(!rugs.has(n)){
      const ctx=sheet(512)
      if(!ctx?.ellipse)return
      const hex=v=>'#'+v.toString(16).padStart(6,'0')
      seed=n*781
      ctx.fillStyle=hex(a);ctx.fillRect(0,0,512,512)
      ctx.strokeStyle='#fff4ce';ctx.lineWidth=4
      ctx.strokeRect(10,10,492,492);ctx.strokeRect(19,19,474,474)
      for(let j=0;j<5;j++)for(let i=0;i<7;i++){
        const x=64+i*64,y=72+92*j
        ctx.save();ctx.translate(x,y);ctx.rotate((i+j)%2?.43:-.43)
        if(plan===0||plan===3){
          for(let k=0;k<(plan===3?8:5);k++){
            ctx.rotate(Math.PI*2/(plan===3?8:5));leaf(ctx,0,13,5.7,10.2,0,'#fff2c8')
          }
          leaf(ctx,0,0,6,6,0,hex(c))
        }else if(plan===1){
          leaf(ctx,-7,0,7,18,-.45,hex(c));leaf(ctx,7,7,6,13,.51,'#fff4dd')
        }else if(plan===2){
          leaf(ctx,0,6,14,12,0,hex(c))
          for(let k=-1;k<2;k++)leaf(ctx,k*12,-12+Math.abs(k)*5,4,6,k*.42,hex(c))
        }else{ctx.rotate(.78);ctx.strokeRect(-12,-12,24,24)}
        ctx.restore()
      }
      for(let j=0;j<14000;j++){
        ctx.fillStyle=j%2?'#fff4e22b':'#693c291c';ctx.fillRect(rnd()*512,rnd()*512,1+6*rnd(),1.5)
      }
      rugs.set(n,material(ctx))
    }
    plane??=new game.T.PlaneGeometry()
    const rug=new game.T.Mesh(plane,rugs.get(n))
    rug.rotation.x=-Math.PI/2;rug.scale.set(5.2,4.07,1);rug.position.set(0,.105,.53)
    rug.userData.dynamic=true;game.world.add(rug)
  }
  let seed=1,plane
  const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
  function sheet(size){
    const node=document.createElement('canvas')
    node.width=node.height=size
    return node.getContext('2d')
  }
  function leaf(c,x,y,w,h,a,color){
    c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,a,0,Math.PI*2);c.fill()
  }
  function material(c){
    const t=new game.T.Texture(c.canvas)
    t.colorSpace='srgb';t.needsUpdate=true
    return new game.T.MeshBasicMaterial({map:t,alphaTest:.38})
  }
  // Shared solid meshes, culled per plant and drawn in a handful of batches.
  // A tree keeps its own branching direction under camera rotation.
  let trees=[], batches=[]
  const palette=[
    [0x315843,0x477845,0x64904d,0x8baf5f,0xb4c87a],
    [0x214837,0x396744,0x528645,0x799d50,0xacc56a],
    [0x744634,0x994e2d,0xbc7035,0xd48b38,0xdab453],
    [0x324945,0x41665e,0x678677,0x98ac92,0xddeae4]
  ]
  function foliage(dense){
    const key=dense?'branches22':'distantCrown22'
    if(game.geo[key])return game.geo[key]
    const g=new game.T.SphereGeometry(.5,dense?10:6,dense?7:4)
    const p=g.attributes.position
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
      const d=1+.18*Math.sin(15*x+6*y)*Math.cos(12*z-5*y)+.09*Math.sin(28*z+16*y)
      p.setXYZ(i,x*d+.14*y,y*d,z*d)
    }
    g.computeVertexNormals()
    return game.geo[key]=g
  }
  function spray(){
    if(game.geo.spray22)return game.geo.spray22
    // Pointed three-dimensional leaves at the tips of each outer branch.
    // Each is a folded blade with a central rib and a shaded underside.
    const g=new game.T.SphereGeometry(.5,5,3), pos=[],idx=[]
    const Attribute=g.attributes.position.constructor
    for(let i=0;i<40;i++){
      const a=i*2.4,y=(i+.5)/40-.5,r=Math.sqrt(.25-y*y),s=Math.sin(a),c=Math.cos(a)
      const x=c*r,z=s*r,d=.072+.032*Math.sin(47*i),v=.047*Math.cos(18*i)
      const j=pos.length/3
      pos.push(x*.64,y*.74,z*.64,x-s*.041,y,z+c*.041,
        x+c*d,y+v,z+s*d,x+s*.041,y,z-c*.041,x,y+.032,z)
      idx.push(j,j+4,j+1,j+1,j+4,j+2,j+2,j+4,j+3,j+3,j+4,j,j,j+1,j+2,j,j+2,j+3)
    }
    g.setIndex(idx.reverse())
    g.setAttribute('position',new Attribute(new Float32Array(pos),3))
    g.deleteAttribute('normal');g.deleteAttribute('uv')
    g.computeVertexNormals()
    return game.geo.spray22=g
  }
  function blossom(){
    if(game.geo.bloom22)return game.geo.bloom22
    const g=new game.T.CylinderGeometry(.5,.13,.45,15)
    const p=g.attributes.position
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),z=p.getZ(i),f=.83+.24*Math.cos(5*Math.atan2(z,x))
      p.setXYZ(i,x*f,p.getY(i)*f,z*f)
    }
    g.computeVertexNormals()
    return game.geo.bloom22=g
  }
  function grove(){
    const colors=palette[game.season], {T}=game
    const material=game.neutral
    batches=[]
    function layer(geometry,count,shadow){
      const mesh=new T.InstancedMesh(geometry,material,count)
      mesh.count=0;mesh.frustumCulled=false;mesh.userData.dynamic=true
      mesh.castShadow=shadow;mesh.receiveShadow=true
      mesh.name='植栽 · '+geometry.name
      game.world.add(mesh)
      batches.push(mesh)
      return mesh
    }
    const n=trees.length
    const distant=layer(foliage(false),n*4,true)
    const near=layer(foliage(true),n*7,true)
    const leaves=layer(spray(),n*3,false)
    const flowers=layer(blossom(),trees.filter(t=>t.flower).length*5,false)
    for(const t of trees){
      const {p,sz,flower}=t
      const angle=13*p.x+15*p.z,h=flower?.42:.86
      t.low=[];t.high=[]
      const piece=(list,mesh,col,x,y,z,w,dy,d,yaw)=>{
        const mat=new T.Matrix4().makeRotationY(yaw).scale(game.v(w*sz,dy*h*sz,d*sz))
        mat.setPosition(p.x+x*sz,p.y+y*h*sz,p.z+z*sz)
        list.push([mesh,mat,new T.Color(col)])
      }
      for(let i=0;i<7;i++){
        const a=angle+i*2.4,x=Math.cos(a),z=Math.sin(a)
        const y=i===0?.15:-.128+.119*Math.cos(i*11+angle)
        const radius=i===0?0:.244+.057*Math.sin(i*16)
        const tint=colors[i===0?2:y>-.12?2:i%2]
        const w=i?.47+.106*Math.sin(i+angle):.65
        if(!flower||i<4)piece(t.high,flower?distant:near,tint,radius*x,y,radius*z,w,w*.92,w*.92,a)
        if(i<3){
          const lift=flower?.01:.028
          if(!flower||i===0)piece(t.high,leaves,colors[i===0?3:2],radius*x,y+lift,radius*z,w*1.12,w,w,a)
          piece(t.low,distant,tint,x*radius*.84,y,z*radius*.84,.77,.66,.76,a)
        }
        if(flower&&i<5)piece(t.high,flowers,flower,x*.28,.33+.064*Math.cos(i*5),z*.27,.092,.15,.092,a)
      }
    }
  }
  game.startInk=()=>{
    trees=[];batches=[]
  }
  game.inkTree=(x,z,h=3.6)=>{
    h*=.86+.22*Math.abs(Math.sin(x*72+z*8))
    const turn=13*x+15*z,sz=h*(.87+trees.length%4*.052)
    const trunk=game.geo.trunk22??=new game.T.CylinderGeometry(.33,.57,1,9)
    game.mesh(trunk,0x634a36,x,h*.335,z,.28,h*.67,.28,.04*Math.sin(turn),turn)
    for(let i=0;i<3;i++){
      const a=turn+2.4*i
      game.twig(game.v(x,h*(.32+.066*i),z),game.v(x+sz*.25*Math.cos(a),h*.73,z+sz*.25*Math.sin(a)),.1,0x59402c)
    }
    trees.push({p:game.v(x,h*.86,z),sz})
  }
  function bed(x,z,size,color){
    trees.push({p:game.v(x,size*.17,z),sz:size,flower:[0xfff2cb,0xefbccc,0xf5a834,0xd67863][color%4]})
  }
  game.finishInk=()=>{
    seed=177
    // Low borders on either side of the winding park lane.
    const petal=game.geo.inkPetal??=new game.T.SphereGeometry(.5,5,3)
    const dab=(col,x,y,z,w,h,d)=>game.mesh(petal,col,x,y,z,w,h,d)
    for(const [x,z] of [[-8.1,3],[-6.6,4.4],[-6.8,7],[-5.6,7.4],[-9.4,2.84],[-10.9,2.91],[-15.9,3],[-15.9,4.4],[-15.9,5.8],[-15.9,7.2],[-15.9,8.6],[-15.9,10],[-15.9,11.4],[-15.9,12.8],[-15.9,14.2]]){
      bed(x,z,1.85,trees.length)
    }
    for(const [x,z] of [[-6.5,3.32],[-4.2,6.9],[-16,10.7]]){
      game.inkTree(x,z,3.72);game.block(x,z,.36,.36)
    }
    for(let i=0;i<52;i++){
      const x=-72+19*(i>>1)/25,z=-8.6+2.66*Math.sin((x+73)*.291)+(i%2?1:-1)*(2.07+rnd()*.29)
      bed(x,z,1.32+rnd()*.35,Math.floor(i/7))
    }
    for(let i=0;i<95;i++){
      const x=-72+rnd()*19,z=-8.6+2.66*Math.sin((x+73)*.291)+(i%2?1:-1)*(1.56+rnd()*1.22)
      dab(i%2?0x488c36:0x70a934,x,.11,z,.62,.31,.53)
      for(let j=0;j<3;j++)dab([0xfffaf1,0xfbd33a,0xff8a6b,0xfffcdf][i%4],x+rnd()*.36,.23+rnd()*.15,z+rnd()*.29,.115,.118,.125)
    }
    for(const [x,z] of [[-68,-3],[-57,-3],[-42,-45],[-24,12],[-28,17]]){
      for(let j=0;j<18;j++)dab(j%3?0x549535:0x98c943,x+rnd()*3-1.5,.18,z+.66+rnd()*.69,.57,.47,.55)
    }
    grove()
  }
  game.inkFrame=()=>{
    const cam=game.cam, pt=game.v(), ortho=!!cam.projectionMatrix.elements[15]
    cam.updateMatrixWorld()
    const inv=cam.matrixWorldInverse, proj=cam.projectionMatrix.elements
    const cat=game.cat.position.clone();cat.y+=.55;cat.applyMatrix4(inv)
    const limit=game.r.isWebGLRenderer?24:11
    const following=ortho||cam.fov<48&&game.cat.visible
    const close=following&&!game.wide11&&(!ortho||cam.top<14)
    let dirty=false
    for(const t of trees){
      pt.copy(t.p).applyMatrix4(inv)
      const r=t.sz*.71, depth=-pt.z, size=ortho?1:Math.max(0,depth+r)
      const visible=depth+r>cam.near&&depth-r<cam.far&&
        Math.abs(pt.x)<size/proj[0]+r&&Math.abs(pt.y)<size/proj[5]+r
      const depthScale=ortho?1:depth/Math.max(.01,-cat.z)
      const avoid=close&&!t.flower&&pt.z>cat.z&&Math.hypot(pt.x-cat.x*depthScale,pt.y-cat.y*depthScale)<r
      const near=following?close&&Math.hypot(pt.x-cat.x,pt.y-cat.y,pt.z-cat.z)<limit:depth<limit
      const active=visible&&!avoid?(near?t.high:t.low):null
      if(t.active!==active){t.active=active;dirty=true}
    }
    if(!dirty)return
    for(const m of batches)m.count=0
    for(const t of trees)if(t.active)for(const [mesh,matrix,color] of t.active){
      mesh.setColorAt(mesh.count,color)
      mesh.setMatrixAt(mesh.count++,matrix)
    }
    for(const m of batches){
      m.visible=m.count>0
      if(!m.visible)continue
      m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=true
      m.boundingSphere=m.boundingBox=null
    }
  }
  // Both renderers now use the same 3D plants.
  game.inkPixels=()=>{}
  game.summerWalk=()=>{
    if(game.E13.running||game.playing9)return
    if(game.auto10)game.halt11()
    game.summerDay=true
    game.shop7=game.keeper7=null
    game.go(4,-62,-8.9);game.rot=.09;game.tilt=.49;game.zoom=1.11;game.preferredView()
    game.speak('夏日花径 · 沿着花丛散步吧',2)
  }
}
