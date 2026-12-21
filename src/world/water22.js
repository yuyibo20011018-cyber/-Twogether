export function registerWater22(game) {
  // The same datum as the float. Land, bridges, buildings, fish and the sky
  // are all projected from the active camera; no painted horizon or lake.
  const level = -.24
  // Contacts belong to the current district. Keep the GPU array fixed size
  // and rank candidates by view, so distant beds never cost a fragment loop.
  const pads=[], nearby=[], contacts=new Float32Array(24*4)
  let padWorld, count=0
  function resetPads(){
    pads.length=nearby.length=count=0
    padWorld=null
  }
  function checkWorld(){
    if(padWorld!==game.world){
      resetPads()
      padWorld=game.world
      padWorld?.addEventListener?.('removed',resetPads)
    }
  }
  game.lotusContact22=(x,z,radius,weight=1)=>{
    checkWorld()
    if(Number.isFinite(x+z+radius+weight)&&radius>0&&weight>0)
      pads.push({x,z,radius,weight:Math.min(1,weight),dist:0})
  }
  function selectPads(cam){
    checkWorld()
    nearby.length=0
    const eye=cam.position,m=cam.matrixWorld.elements
    if(cam.isPerspectiveCamera)for(const p of pads){
      const x=p.x-eye.x,z=p.z-eye.z,y=level-eye.y
      const d=x*x+y*y+z*z
      if(d>=81)continue
      const view=-x*m[8]-y*m[9]-z*m[10]
      if(view< -p.radius||Math.abs(x*m[0]+z*m[2])*cam.projectionMatrix.elements[0]>view+p.radius*3)continue
      p.dist=Math.sqrt(d)
      nearby.push(p)
    }
    nearby.sort((a,b)=>a.dist-b.dist)
    count=Math.min(nearby.length,contacts.length/4)
    for(let i=0;i<count;i++){
      const p=nearby[i]
      contacts[i*4]=p.x
      contacts[i*4+1]=p.z
      contacts[i*4+2]=p.radius
      contacts[i*4+3]=p.weight*smooth(9-p.dist)
    }
    uniforms.lotusCount.value=count
  }
  const phases = [
    [0xffdfbd,0x4b85bf,0x20445a,0xffdfac, .94,.112,.31],
    [0xc9e3ef,0x185a9a,0x104651,0xfff4d4, .91,.41,-.28],
    [0xffc181,0x494e90,0x272f52,0xffbe77,-.92,.088,.38],
    [0x4b6288,0x06102e,0x081b2d,0xf0f5ff, .52,.27,-.8]
  ]
  const atmosphere = `
    uniform vec3 horizon, zenith, lightHue, sunRay;
    uniform float seconds, overcast, night;
    float hashWave(vec2 p) {
      vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
      q+=dot(q,q.yzx+33.33);
      return fract((q.x+q.y)*q.z);
    }
    float noiseWave(vec2 p) {
      vec2 f=fract(p), i=floor(p);
      f=f*f*(3.-2.*f);
      return mix(mix(hashWave(i),hashWave(i+vec2(1,0)),f.x),
                 mix(hashWave(i+vec2(0,1)),hashWave(i+vec2(1,1)),f.x),f.y);
    }
    vec3 air(vec3 ray) {
      float a=max(0.,ray.y);
      float d=max(0.,1.-dot(ray,sunRay));
      vec3 sky=mix(horizon,zenith,1.-exp(-a*4.2));
      return sky+lightHue*(1.-overcast*.86)*(.28*exp(-d*21.)+.43*exp(-d*240.))*(1.-night*.77);
    }
  `
  const skyFragment = atmosphere+`
    varying vec3 direction;
    void main() {
      vec3 ray=normalize(direction);
      vec3 c=air(ray);
      float a=max(ray.y,.001), d=1.-dot(ray,sunRay);
      c+=lightHue*(1.-smoothstep(.000085,.000126,d))*2.5*(1.-overcast);
      if(night>.5&&a>.06) {
        vec2 stars=ray.xz/(a+1.)*290.;
        float dust=step(.997,hashWave(floor(stars)))*(1.-smoothstep(.02,.25,length(fract(stars)-.5)));
        c+=vec3(.72,.81,.98)*dust;
      }
      // Two independent wind layers intersect the view ray at cloud altitude.
      vec2 uv=(cameraPosition.xz+ray.xz*(88.-cameraPosition.y)/(.08+a))*.019;
      uv.x+=seconds*.017;
      float cloud=noiseWave(uv)*.50+noiseWave(uv*2.19)*.26+
                  noiseWave(uv*4.12+seconds*.013)*.14+noiseWave(uv*9.34)*.10;
      float cover=smoothstep(.49,.69,cloud+overcast*.24)*smoothstep(.005,.12,a);
      vec3 shade=mix(zenith,horizon,.55);
      vec3 white=mix(lightHue,vec3(1.),.17)*(1.-night*.92)*(1.-overcast*.35);
      c=mix(c,mix(white,shade,smoothstep(.59,.89,cloud)*.88),cover);
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `
  const waterFragment = atmosphere+`
    varying vec3 wp;
    uniform vec3 deepColor, viewRay;
    uniform float useOrtho, reflectWeight, fogDensity, roughness22;
    uniform mat4 reflection;
    uniform sampler2D mirror;
    uniform int lotusCount;
    uniform float salt;
    uniform vec3 reefs[5];
    uniform vec4 lotus[24];
    void main() {
      vec3 eye=normalize(mix(cameraPosition-wp,viewRay,useOrtho));
      float dist=distance(wp,cameraPosition);
      vec2 p=wp.xz;
      float t=seconds;
      float detail=1.-smoothstep(15.,72.,dist)*(1.-useOrtho);
      // Cross wind swells and smaller capillary waves, fixed in world space.
      float h=noiseWave(p*vec2(.75,1.6)+vec2(t*.28,-t*.32));
      float i=noiseWave(p.yx*vec2(1.51,3.8)-vec2(t*.1,t*.71)+h*1.32);
      float k=noiseWave(p*vec2(7.1,5.4)+i*1.7+vec2(t,-t*.34));
      float m=noiseWave(p.yx*vec2(14.,18.)+h*1.45-vec2(t*1.2,t*.67));
      vec2 slope=vec2(h-.5,i-.5)+vec2(i-.5,h-.5)*.37+detail*(vec2(k,m)-.5)*.62;
      slope+=.26*vec2(sin(p.x*4.3-p.y*1.8+t*1.3+h*3.),sin(p.y*7.1+p.x*3.7-t*2.2+i*3.));
      // Broad, off-centre occlusion and a small moving meniscus. The
      // capillary wake bends reflected light rather than drawing a ring.
      float contact=0.;
      if(dist<11.)for(int j=0;j<24;j++){
        if(j>=lotusCount)break;
        vec4 leaf=lotus[j];
        vec2 offset=p-leaf.xy;
        if(max(abs(offset.x),abs(offset.y))>leaf.z*2.3)continue;
        vec2 rel=offset/leaf.z;
        float r=length(rel);
        float shade=(1.-smoothstep(.49,1.84,length(rel+sunRay.xz*.21)+(h-.5)*.14))*leaf.w;
        contact=max(contact,shade);
        float wake=smoothstep(.72,1.,r)*(1.-smoothstep(1.,2.23,r))*leaf.w;
        float crest=sin((r-1.)*15.7-t*2.9+h*2.+leaf.x*2.);
        slope+=rel*(wake*crest*.089);
      }
      slope*=1.-.54*contact;
      float froth=0.;
      if(salt>0.){
        float swell=sin(p.y*2.14-p.x*.52-t*2.18+h*.68);
        slope.y+=.42*swell;
        slope.x+=.16*sin(p.x*1.42+p.y*.77-t*.91);
        if(dist<40.){
          // Incoming swell breaks in the shallow water surrounding each
          // basalt ledge. Perturb both the edge and density of the wash.
          for(int j=0;j<5;j++){
            vec3 reef=reefs[j];
            vec2 offset=(p-reef.xy)*vec2(1.,1.22);
            float r=length(offset)/reef.z;
            if(r>1.96)continue;
            float shore=1.-smoothstep(.62,1.48,r+.19*swell+.37*(h-.5));
            float foam=smoothstep(.34,.70,.5*k+.32*m+.18*i+.13*swell);
            froth=max(froth,shore*foam);
          }
        }
      }
      vec3 n=normalize(vec3(slope.x*roughness22,1.,slope.y*roughness22));
      vec3 bounced=reflect(-eye,n);
      float incidence=clamp(dot(eye,n),0.,1.);
      float fresnel=.15+.79*pow(1.-incidence,2.65);
      vec3 env=air(bounced);
      if(reflectWeight>0.) {
        vec4 clip=reflection*vec4(wp,1.);
        vec2 q=clip.xy/clip.w*.5+.5;
        q+=vec2(slope.x*.008,slope.y*.032)*(.41+.59*detail);
        vec2 fade=smoothstep(vec2(0.),vec2(.04),min(q,1.-q));
        env=mix(env,texture2D(mirror,q).rgb,fade.x*fade.y*reflectWeight);
      }
      float light=max(0.,dot(sunRay,bounced));
      vec3 c=mix(deepColor*(.66+h*.46+i*.2),env,fresnel);
      c+=lightHue*(1.-.86*overcast)*(1.-night*.83)*
          (pow(light,54.)*.19+pow(light,1100.)*2.4);
      c*=vec3(1.)-vec3(.49,.39,.36)*contact;
      c=mix(c,mix(horizon,lightHue,.41)*(1.-.79*night),froth*.87);
      float haze=dist*fogDensity;
      c=mix(c,horizon,1.-exp(-haze*haze*.73));
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `

  let uniforms, water, sky, target, reflected, nextMirror=0
  function createLake(){
    const {T}=game
    const u=uniforms={}
    for(const key of ['seconds','overcast','night','useOrtho','reflectWeight','fogDensity','roughness22'])u[key]={value:0}
    for(const key of ['horizon','zenith','deepColor','lightHue'])u[key]={value:new T.Color()}
    u.viewRay={value:game.v()}; u.sunRay={value:game.v()}
    u.salt={value:0}
    u.reefs={value:game.reefs23?new Float32Array(game.reefs23.flat()):new Float32Array(15)}
    u.lotus={value:contacts}
    u.lotusCount={value:0}
    u.mirror={value:null}; u.reflection={value:new T.Matrix4()}
    if(!game.r.isWebGLRenderer)return
    sky=new T.Mesh(new T.SphereGeometry(1,32,20),new T.ShaderMaterial({
      uniforms:u, side:1, depthWrite:false,
      vertexShader:`
        varying vec3 direction;
        void main(){
          direction=position;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,
      fragmentShader:skyFragment
    }))
    sky.renderOrder=50
    water=new T.Mesh(new T.PlaneGeometry(250,346,85,118),new T.ShaderMaterial({
      uniforms:u,
      vertexShader:`
        uniform float seconds;
        varying vec3 wp;
        void main() {
          wp=(modelMatrix*vec4(position,1.)).xyz;
          wp.y+=.003*sin(wp.x*.8+seconds*1.3)*cos(wp.z*.66-seconds);
          gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
        }`,
      fragmentShader:waterFragment
    }))
    water.position.set(130,level,-32)
    water.rotation.x=-Math.PI/2
    sky.userData.dynamic=water.userData.dynamic=true
    sky.frustumCulled=false
  }
  // A low-resolution planar reflection, rendered from below the lake.
  // Replace the near clip plane in the mirror camera to exclude submerged land.
  function capture(cam,stamp) {
    const {r,scene,T}=game
    if(stamp<nextMirror && reflected?.isPerspectiveCamera===cam.isPerspectiveCamera)return
    const width=game.adaptive22===2||game.tier===0?272:game.tier===2?576:384
    const height=Math.min(672,Math.max(128,Math.round(width/cam.aspect)))
    target??=new T.WebGLRenderTarget(width,height)
    target.setSize(width,height)
    reflected??=new T.PerspectiveCamera()
    const eye=cam.position, aim=cam.getWorldDirection(game.v())
    const m=reflected
    m.position.set(eye.x,2*level-eye.y,eye.z)
    aim.y*=-1
    m.up.set(0,-1,0)
    m.lookAt(aim.add(m.position))
    m.updateMatrixWorld()
    m.projectionMatrix.copy(cam.projectionMatrix)
    const plane=new T.Plane(game.v(0,1,0),-level+.003).applyMatrix4(m.matrixWorldInverse)
    const {x,y,z}=plane.normal, d=plane.constant, e=m.projectionMatrix.elements
    const factor=2/(x*Math.sign(x)/e[0]+y*Math.sign(y)/e[5]-z+d*(1+e[10])/e[14])
    e[2]=x*factor;e[6]=y*factor;e[10]=z*factor+1;e[14]=d*factor
    m.projectionMatrixInverse.copy(m.projectionMatrix).invert()
    uniforms.reflection.value.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse)
    const previous=r.getRenderTarget(), shadows=r.shadowMap.autoUpdate, needs=r.shadowMap.needsUpdate
    const oldPos=sky.position.clone()
    // Fishing gear is a camera-space foreground pass, outside the mirror.
    const props=game.E13.props
    const hidden=props?.type==='fish'?[props.rod,...(props.strands||[])].filter(o=>o?.visible):[]
    for(const o of hidden)o.visible=false
    sky.position.copy(m.position)
    water.visible=false
    r.shadowMap.autoUpdate=r.shadowMap.needsUpdate=false
    try{
      r.setRenderTarget(target)
      r.render(scene,m)
    }finally{
      r.setRenderTarget(previous)
      r.shadowMap.autoUpdate=shadows
      r.shadowMap.needsUpdate=needs
      for(const o of hidden)o.visible=true
      water.visible=true
      sky.position.copy(oldPos)
    }
    uniforms.mirror.value=target.texture
    nextMirror=stamp+(game.adaptive22===2||game.tier===0?.86:game.adaptive22?.27:game.tier===2?.083:.14)
  }
  function update(cam) {
    const u=uniforms, phase=game.phase
    const [h,z,b,l,x,y,v]=phases[phase]
    const kind=game.weatherKind?.(), overcast=({'多云':.29,'雨':.66,'雷雨':.83,'雾':.65,'雪':.44})[kind]||0
    const shade=phase===3?0x232e49:0xa2b3c1
    u.horizon.value.setHex(h).lerp(new game.T.Color(shade),overcast*.72)
    u.zenith.value.setHex(z).lerp(new game.T.Color(shade),overcast)
    u.salt.value=game.coastActive23?1:0
    u.deepColor.value.setHex(game.coastActive23?[0x16556b,0x087e92,0x164860,0x04233b][phase]:b)
    u.lightHue.value.setHex(l)
    u.sunRay.value.set(x,y,v).normalize()
    u.overcast.value=overcast
    u.night.value=+(phase===3)
    u.roughness22.value=kind==='雷雨'?.20:kind==='雨'?.143:.079
    if(game.coastActive23)u.roughness22.value*=1.34
    u.seconds.value=game.clock
    const fp=cam.isPerspectiveCamera
    game.scene.fog.color.copy(u.horizon.value)
    if(fp)game.scene.fog.density=kind==='雾'?.015:.0068+.003*overcast
    u.fogDensity.value=game.scene.fog.density
    cam.updateMatrixWorld()
    selectPads(cam)
    if(!water)return
    u.useOrtho.value=fp?0:1
    cam.getWorldDirection(u.viewRay.value).negate()
    sky.position.copy(cam.position)
    sky.scale.setScalar(cam.far*.935)
    const seesGround=u.viewRay.value.y+Math.abs(cam.matrixWorld.elements[5])/cam.projectionMatrix.elements[5]>.012
    const onWater=game.E13.props?.type==='fish'||game.walkEye22
    const mirror=fp&&seesGround&&(onWater||game.tier>0&&game.adaptive22!==2)&&cam.position.x>-16&&cam.position.y>level
    if(mirror)capture(cam,game.clock)
    u.reflectWeight.value=mirror?1:0
  }
  game.buildWater22=()=>{
    if(!uniforms)createLake()
    nextMirror=0
    if(water){
      game.world.add(water,sky)
      // The reused meshes must not keep the whole district alive indoors.
      game.world.addEventListener('removed',releaseLake)
    }
    // Update immediately for the first frame and direct render callers.
    update(game.cam)
  }
  function releaseLake(){
    water.removeFromParent()
    sky.removeFromParent()
    if(target){
      uniforms.mirror.value=null
      target.dispose()
      target=null
      nextMirror=0
    }
  }

  game.waterFrame22=cam=>{
    if(game.level===4&&uniforms)update(cam)
    else if(padWorld&&padWorld!==game.world)resetPads()
  }

  // Fallback renderer: reconstruct each ray from the active perspective
  // projection. Reproject visible geometry about the lake plane for ripples,
  // preserving the existing depth buffer around piers, line, rod and float.
  let ripple, mirrorPixels, mirrorZ, wetPixels
  // Reconstruct the reduced-rate colour samples without blurring line or
  // geometry silhouettes. Only mix neighbours that passed the lake z test.
  function soften(buf,a,b){
    const x=buf[a],y=buf[b]
    if(x===y)return
    const d=((x&0xfcfcfc)>>>2)-((y&0xfcfcfc)>>>2)
    buf[a]=x-d
    buf[b]=y+d
  }
  function wind(x,y){
    const i=Math.floor(x),j=Math.floor(y)
    const a=i&255,b=(i+1)&255,c=(j&255)<<8,d=((j+1)&255)<<8
    const k=x-i,l=y-j
    return (ripple[c+a]*(1-k)+ripple[c+b]*k)*(1-l)+(ripple[d+a]*(1-k)+ripple[d+b]*k)*l
  }
  function smooth(x){
    return x<0?0:x>1?1:x*x*(3-2*x)
  }
  function color(r,g,b){
    return 0xff000000|Math.min(255,r)|(Math.min(255,g)<<8)|(Math.min(255,b)<<16)
  }
  game.softwareLake22=({cam,buf,depth,w,h})=>{
    if(!uniforms||cam.position.y<=level)return
    if(!ripple){
      ripple=new Float32Array(65536)
      let seed=29809
      for(let i=0;i<ripple.length;i++)ripple[i]=(seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296
    }
    const u=uniforms, sun=u.sunRay.value, t=u.seconds.value, cloud=u.overcast.value
    const rgb=c=>c.value.clone().convertLinearToSRGB().multiplyScalar(255)
    const lo=rgb(u.horizon),hi=rgb(u.zenith),deep=rgb(u.deepColor),light=rgb(u.lightHue)
    const power=(1-cloud*.85)*(game.night?.22:1)
    const m=cam.matrixWorld.elements, ax=cam.projectionMatrix.elements[0], ay=cam.projectionMatrix.elements[5]
    const eye=cam.position, elevation=eye.y-level
    const sx=2/(w*ax), sy=2/(h*ay)
    const cols=(w+1)>>1,rows=(h+1)>>1
    const jump=game.tier===0||game.frameStats?.pressure>0?3:2
    if(!mirrorPixels||mirrorPixels.length!==cols*rows){
      mirrorPixels=new Uint32Array(cols*rows)
      mirrorZ=new Float32Array(cols*rows)
    }
    if(!wetPixels||wetPixels.length!==w*h)wetPixels=new Uint8Array(w*h)
    wetPixels.fill(0)
    mirrorZ.fill(0)
    const fog=game.scene.fog.density
    for(let y=0;y<h;y++){
      const b=(h*.5-y)*sy, v=b*m[5]-m[9]
      if(v<-.46)break
      for(let x=0,o=y*w;x<w;x+=2){
        const z=depth[o+x]
        if(z===0||z>1.5)continue
        const a=(x-w*.5)*sx, swap=-2*(elevation*z+v+a*m[1])
        if(swap>=-.009*z)continue
        const k=1/(1-swap*m[9])
        const py=((h*.5-(b+swap*m[5])*k/sy)*.5)|0
        if(py<0||py>=rows)continue
        const px=((w*.5+(a+swap*m[1])*k/sx)*.5)|0
        if(px<0||px>=cols)continue
        const dst=py*cols+px
        if(z*k>mirrorZ[dst]){
          mirrorPixels[dst]=buf[o+x]
          mirrorZ[dst]=z*k
        }
      }
    }
    const scale=u.roughness22.value, incX=m[0]*sx, incY=m[1]*sx, incZ=m[2]*sx
    // Shade at a reduced sample rate, but keep silhouettes, the float and
    // every depth test at full resolution. Lens cameras have zero roll.
    const delta=sy*m[5]/elevation
    const mid=(jump-1)*.5
    for(let y=0;y<h;y+=jump){
      const v=(h*.5-y-mid)*sy, endY=Math.min(y+jump,h)
      let rx=m[4]*v-m[8]-m[0]/ax+incX*mid,ry=m[5]*v-m[9]-m[1]/ax+incY*mid,rz=m[6]*v-m[10]-m[2]/ax+incZ*mid
      for(let x=0,i=y*w;x<w;x+=jump,i+=jump,rx+=incX*jump,ry+=incY*jump,rz+=incZ*jump){
        const inv=-ry/elevation
        const endX=Math.min(x+jump,w)
        let visible=false
        for(let j=y,k=i;j<endY&&!visible;j++,k+=w) {
          const z=inv+(j-y-mid)*delta
          for(let a=0;a<endX-x;a++)if(!depth[k+a]||depth[k+a]<=z){visible=true;break}
        }
        if(!visible)continue
        let sample,wet=false
        const unit=1/Math.sqrt(rx*rx+ry*ry+rz*rz)
        const airY=Math.max(0,ry*unit)
        if(inv<=0||inv<1/cam.far){
          const k=1-Math.exp(-airY*4.2)
          const d=Math.max(0,1-(rx*sun.x+ry*sun.y+rz*sun.z)*unit)
          const glow=power*(.32*Math.exp(-d*22)+.66*Math.exp(-d*260)+2*smooth((.00013-d)*25000))
          const s=(88-eye.y)*unit*.019/(.08+airY)
          const a=eye.x*.019+rx*s+t*.017,b=eye.z*.019+rz*s
          const mass=wind(a,b)*.45+wind(a*2.2,b*2.2)*.26+wind(a*4.1+t*.015,b*4.1)*.16+wind(a*9,b*9)*.09+wind(a*21,b*21)*.04
          const cover=smooth((mass+cloud*.18-.49)*4.9)*smooth((airY-.006)*9)
          const shade=(1-smooth((mass-.58)*3.3)*.29)*(game.night?.32:1)*(1-cloud*.21)
          const lit=glow*(1-cover)+cover*shade
          const l=(1-k)*(1-cover),j=k*(1-cover)
          sample=color(lo.r*l+hi.r*j+light.r*lit,lo.g*l+hi.g*j+light.g*lit,lo.b*l+hi.b*j+light.b*lit)
        }else{
          const dist=1/inv
          const px=eye.x+rx*dist,pz=eye.z+rz*dist
          if(px<5||px>255||pz< -205||pz>141){
            sample=color(lo.r,lo.g,lo.b)
          }else{
            wet=true
            const detail=1-smooth((dist-5)/24)
            let shadow=0
            if(dist<11)for(let idx=0;idx<count*4;idx+=4){
              const radius=contacts[idx+2]
              const ox=px-contacts[idx],oz=pz-contacts[idx+1]
              if(Math.abs(ox)>radius*2.1||Math.abs(oz)>radius*2.1)continue
              const tx=ox/radius+sun.x*.21,tz=oz/radius+sun.z*.21
              shadow=Math.max(shadow,contacts[idx+3]*smooth((1.84-Math.sqrt(tx*tx+tz*tz))*.74))
            }
            const a=wind(px*.78+t*.28,pz*1.6-t*.32)
            const b=wind(pz*1.6-t*.12+a*1.32,px*3.8-t*.72+a*1.32)
            const c=(wind(px*7.1+t+1.7*b,pz*5.4-t*.34)-.5)*detail
            const d=(wind(pz*14-t*1.2,px*18+t*.67+a)-.5)*detail
            const dx=((a-.5)+.37*(b-.5)+c*.62+Math.sin(px*4.3-pz*1.8+t*1.3+a*3)*.26)
            let dz=((b-.5)+.37*(a-.5)+d*.62+Math.sin(pz*7.1+px*3.7-t*2.2+b*3)*.26)
            let foam=0
            if(game.coastActive23){
              const swell=Math.sin(pz*2.14-px*.52-t*2.18+a*.68)
              dz+=.42*swell
              if(dist<37)for(let index=0;index<game.reefs23.length;index++){
                const reef=game.reefs23[index],ox=px-reef[0],oz=(pz-reef[1])*1.22
                if(Math.abs(ox)>reef[2]*2||Math.abs(oz)>reef[2]*2)continue
                const gap=Math.sqrt(ox*ox+oz*oz)/reef[2]+.19*swell+.37*(a-.5)
                foam=Math.max(foam,smooth((1.48-gap)/.86)*smooth((.5*c+.32*d+.18*b+.07+.13*swell)/.36))
              }
            }
            const amplitude=(.29+.71*detail)*(1-.54*shadow)
            const nx=dx*scale*amplitude,nz=dz*scale*amplitude,n2=1/(1+nx*nx+nz*nz)
            const dot=Math.max(0,-(rx*nx+ry+rz*nz)*unit*n2)
            const by=ry*unit+2*dot
            const spec=Math.min(1,(sun.x*rx+sun.z*rz)*unit+sun.y*by+2*dot*(nx*sun.x+nz*sun.z))
            const glint=spec>.78?power*(.22*Math.exp((spec-1)*54)+1.6*Math.exp((spec-1)*1100)):0
            const fresnel=.25+.66*(1-dot)**3
            const haze=1-Math.exp(-dist*dist*fog*fog*.7)
            const reflectedWeight=fresnel*(1-haze)
            const under=(1-fresnel)*(1-haze)*(.80+.28*a+.12*b+.15*dx)
            const mx=(x*.5+dx*cols*.009*amplitude)|0, my=(y*.5+dz*rows*.033*amplitude)|0
            const j=my*cols+mx
            let r,g,f
            if(mx>=0&&mx<cols&&my>=0&&my<rows&&mirrorZ[j]){
              const q=mirrorPixels[j]
              r=q&255;g=q>>>8&255;f=q>>>16&255
            }else{
              const k=1-Math.exp(-4.2*Math.max(0,by))
              r=lo.r+(hi.r-lo.r)*k;g=lo.g+(hi.g-lo.g)*k;f=lo.b+(hi.b-lo.b)*k
            }
            sample=color((deep.r*under+r*reflectedWeight+lo.r*haze+light.r*glint)*(1-.26*shadow),
                         (deep.g*under+g*reflectedWeight+lo.g*haze+light.g*glint)*(1-.21*shadow),
                         (deep.b*under+f*reflectedWeight+lo.b*haze+light.b*glint)*(1-.19*shadow))
            if(foam>0){
              const q=foam*.84,f=game.night?.34:1
              sample=color((sample&255)*(1-q)+197*f*q,(sample>>>8&255)*(1-q)+228*f*q,(sample>>>16&255)*(1-q)+235*f*q)
            }
          }
        }
        for(let j=y,k=i;j<endY;j++,k+=w){
          const z=wet?Math.max(0,inv+(j-y-mid)*delta):0
          for(let a=0;a<endX-x;a++)if(depth[k+a]<=z){
            depth[k+a]=z
            buf[k+a]=sample
            if(wet)wetPixels[k+a]=1
          }
        }
      }
    }
    for(let y=0;y<h;y++){
      const row=y*w
      for(let i=row+jump;i<row+w;i+=jump)
        if(wetPixels[i]&&wetPixels[i-1])soften(buf,i,i-1)
    }
    for(let y=jump;y<h;y+=jump)
      for(let i=y*w;i<(y+1)*w;i++)
        if(wetPixels[i]&&wetPixels[i-w])soften(buf,i,i-w)
  }
}
