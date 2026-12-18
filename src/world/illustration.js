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
  let trees=[],art=[],seed=1,plane,field,visible=[],currentSeason
  const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
  const palettes=[
    ['#294c47','#427950','#70a640','#aecf53','#f7ee9a'],
    ['#163f43','#136347','#338737','#79b834','#cee853'],
    ['#654430','#9b5830','#d47827','#f3a329','#ffdf73'],
    ['#284451','#406461','#689784','#b1cba5','#ecf4de']]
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
  function crown(i){
    const c=sheet(384),colors=palettes[game.season]
    if(!c.canvas?.width||!c.ellipse)return null
    seed=2761+i*553
    const clumps=[]
    for(let j=0;j<26;j++){
      const a=j*2.4,d=Math.sqrt(rnd()),x=191+Math.cos(a)*d*125,y=194+Math.sin(a)*d*111
      clumps.push([x,y,37+rnd()*30])
    }
    for(const [x,y,r] of clumps)leaf(c,x,y,r,r*.91,.1,colors[0])
    clumps.sort((a,b)=>b[1]-a[1])
    for(const [x,y,r] of clumps){
      const sun=rnd()*.48+(340-y)/430
      for(let j=0;j<420;j++){
        const a=rnd()*6.28,d=Math.sqrt(rnd()),u=Math.cos(a)*d,v=Math.sin(a)*d
        const k=Math.min(4,Math.max(0,Math.floor(sun*3-.7*u-1.25*v+rnd()*1.12-.35)))
        leaf(c,x+r*u,y+r*v*.94,2+rnd()*8,1+rnd()*4,-.8+u*.35+rnd()*.7,colors[k])
      }
    }
    return game.r.isWebGLRenderer?material(c):new Uint32Array(c.getImageData(0,0,384,384).data.buffer)
  }
  function border(i){
    const c=sheet(384)
    if(!c.canvas?.width)return
    seed=6617+i
    for(let j=0;j<2900;j++){
      let a=rnd()*6.28,r=Math.sqrt(rnd()),x=192+Math.cos(a)*r*174,y=204+Math.sin(a)*r*133
      const k=Math.max(0,Math.min(4,Math.floor((330-y)/95+rnd()*2)))
      leaf(c,x,y,5+rnd()*14,2+rnd()*6,(x-196)*.008-1.4+rnd()*.6,palettes[game.season][k])
    }
    for(let j=0;j<65;j++){
      let a=rnd()*6.28,r=Math.sqrt(rnd()),x=192+Math.cos(a)*r*161,y=187+Math.sin(a)*r*113
      const color=['#fff9e4','#fffce5','#ffc051','#ff9782'][i%4]
      for(let n=0;n<5;n++)leaf(c,x+Math.sin(n*1.257)*5,y+Math.cos(n*1.257)*4,4,3,n*1.25,color)
      leaf(c,x,y,2.6,2,0,'#f5a021')
    }
    return game.r.isWebGLRenderer?material(c):new Uint32Array(c.getImageData(0,0,384,384).data.buffer)
  }
  function meadow(){
    const c=sheet(768)
    c.fillStyle=['#9cc955','#82b944','#d3b055','#afc5af'][game.season];c.fillRect(0,0,768,768)
    seed=292
    for(let i=0;i<30000;i++){
      const x=rnd()*768,y=rnd()*768
      leaf(c,x,y,rnd()*10+1,rnd()*3+.4,-.78,rnd()<.53?'#21482419':'#fffc822f')
      if(i%160===0)for(let k=0;k<8;k++){
        const u=x+rnd()*42,v=y+rnd()*32
        leaf(c,u,v,1.7,4,.59,'#337229')
        leaf(c,u,v-3,2,1.8, k%3?'#fffde2':'#ffd340')
      }
    }
    const m=material(c);m.map.wrapS=m.map.wrapT=1000;m.map.repeat.set(17,16)
    return m
  }
  game.startInk=()=>{
    trees=[];visible=[]
    if(currentSeason!==game.season){
      for(const mat of [...art,field]){mat?.map?.dispose?.();mat?.dispose?.()}
      art=[];field=null;currentSeason=game.season
    }
    if(!art.length)for(let i=0;i<8;i++)art.push(i<4?crown(i):border(i))
    if(game.r.isWebGLRenderer){
      plane??=new game.T.PlaneGeometry()
      field??=meadow()
      const lawn=new game.T.Mesh(plane,field)
      game.grassSheet=lawn; lawn.rotation.x=-Math.PI/2;lawn.position.set(-77,-.024,-27);lawn.scale.set(164,154,1)
      lawn.userData.dynamic=true;game.world.add(lawn)
    }
  }
  game.inkTree=(x,z,h=3.6)=>{
    h*=.86+.22*Math.abs(Math.sin(x*72+z*8))
    const id=trees.length%4,sz=h*(.93+id*.06)
    game.cyl(0x684432,x,h*.335,z,.29,h*.67)
    for(let k of [-1,1])game.twig(game.v(x,h*.32,z),game.v(x+k*.65,h*.72,z+.26*k),.076,0x60422c)
    const p=game.v(x,h*.86,z)
    let mesh
    if(game.r.isWebGLRenderer){
      mesh=new game.T.Mesh(plane,art[id]);mesh.userData.dynamic=true
      mesh.position.copy(p);mesh.scale.set(sz,sz*.94,1);game.world.add(mesh)
    }
    trees.push({p,id,sz,mesh})
  }
  game.finishInk=()=>{
    seed=177
    // Low borders on either side of the winding park lane.
    const petal=game.geo.inkPetal??=new game.T.SphereGeometry(.5,5,3)
    const dab=(col,x,y,z,w,h,d)=>game.mesh(petal,col,x,y,z,w,h,d)
    for(const [x,z] of [[-8.1,3],[-6.6,4.4],[-6.8,7],[-5.6,7.4],[-9.4,2.84],[-10.9,2.91],[-15.9,3],[-15.9,4.4],[-15.9,5.8],[-15.9,7.2],[-15.9,8.6],[-15.9,10],[-15.9,11.4],[-15.9,12.8],[-15.9,14.2]]){
      const p=game.v(x,.41,z),id=4+trees.length%4,sz=1.85
      let mesh
      if(game.r.isWebGLRenderer){
        mesh=new game.T.Mesh(plane,art[id]);mesh.userData.dynamic=true
        mesh.position.copy(p);mesh.scale.set(sz,1.07,1);game.world.add(mesh)
      }
      trees.push({p,id,sz,mesh})
    }
    for(const [x,z] of [[-6.5,3.32],[-4.2,6.9],[-16,10.7]]){
      game.inkTree(x,z,3.72);game.block(x,z,.36,.36)
    }
    for(let i=0;i<52;i++){
      const x=-72+19*(i>>1)/25,z=-8.6+2.66*Math.sin((x+73)*.291)+(i%2?1:-1)*(2.07+rnd()*.29)
      const p=game.v(x,.28,z),id=4+Math.floor(i/7)%4,sz=1.32+rnd()*.35
      let mesh
      if(game.r.isWebGLRenderer){
        mesh=new game.T.Mesh(plane,art[id]);mesh.userData.dynamic=true
        mesh.position.copy(p);mesh.scale.set(sz,.8,1);game.world.add(mesh)
      }
      trees.push({p,id,sz,mesh})
    }
    for(let i=0;i<95;i++){
      const x=-72+rnd()*19,z=-8.6+2.66*Math.sin((x+73)*.291)+(i%2?1:-1)*(1.56+rnd()*1.22)
      dab(i%2?0x488c36:0x70a934,x,.11,z,.62,.31,.53)
      for(let j=0;j<3;j++)dab([0xfffaf1,0xfbd33a,0xff8a6b,0xfffcdf][i%4],x+rnd()*.36,.23+rnd()*.15,z+rnd()*.29,.115,.118,.125)
    }
    for(const [x,z] of [[-68,-3],[-57,-3],[-42,-45],[-24,12],[-28,17]]){
      for(let j=0;j<18;j++)dab(j%3?0x549535:0x98c943,x+rnd()*3-1.5,.18,z+.66+rnd()*.69,.57,.47,.55)
    }
  }
  game.inkFrame=()=>{
    if(field)field.color.setHex(game.weatherKind()==='雪'?0xffffff:['雨','雷雨'].includes(game.weatherKind())?0x9cb4cb:0xffffff)
    if(field)game.grassSheet.visible=game.weatherKind()!=='雪'
    const cam=game.cam
    cam.updateMatrixWorld();visible=[]
    const cat=game.cat.position.clone();cat.y+=.55;cat.project(cam)
    for(const t of trees){
      const v=t.p.clone().project(cam),r=t.sz*.5
      const avoid=t.id<4&&!game.wide11&&v.z<cat.z&&Math.hypot((v.x-cat.x)*cam.right,(v.y-cat.y)*cam.top)<r+.48
      const show=!avoid&&Math.abs(v.x)<1+r/cam.right&&Math.abs(v.y)<1+r/cam.top
      if(t.mesh){
        t.mesh.visible=show
        if(show){t.mesh.quaternion.copy(cam.quaternion);t.mesh.material.color.setHex(game.night?0x7395aa:0xffffff)}
      }else if(show&&art[t.id])visible.push({v,r,ratio:t.id<4?.94:.8/t.sz,pixels:art[t.id]})
    }
  }
  game.inkPixels=(buf,depth,w,h)=>{
    for(const {v,r,ratio,pixels} of visible){
      const width=w*r/game.cam.right,height=width*ratio,x0=(1+v.x)*w/2-width/2,y0=(1-v.y)*h/2-height/2
      for(let y=Math.max(0,Math.ceil(y0));y<Math.min(h,y0+height);y++){
        const row=Math.floor((y-y0)*384/height)*384
        for(let x=Math.max(0,Math.ceil(x0));x<Math.min(w,x0+width);x++){
          const k=y*w+x
          if(depth[k]>=-v.z)continue
          const color=pixels[row+Math.floor((x-x0)*384/width)]
          if(color>>>24>110){depth[k]=-v.z;buf[k]=color|0xff000000}
        }
      }
    }
  }
  game.summerWalk=()=>{
    if(game.E13.running||game.playing9)return
    if(game.auto10)game.halt11()
    game.summerDay=true
    game.shop7=game.keeper7=null
    game.go(4,-62,-8.9);game.rot=.09;game.tilt=.49;game.zoom=1.11;game.preferredView()
    game.speak('夏日花径 · 沿着花丛散步吧',2)
  }
}
