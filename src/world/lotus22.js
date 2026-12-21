export function registerLotus22(game){
  const {cos,sin,PI,sqrt,pow,abs,max,min}=Math, TAU=PI*2
  const mix=(x,y,f)=>x+(y-x)*f
  const cache=new Map(), gardens=new WeakMap()
  let skin
  // Leaf blade, petals, sepals, stem, seed cup, anthers and the raised
  // branching veins share a single indexed mesh. Lengths are in world metres.
  function model(kind,id,detail){
    const key=kind+'/'+id+'/'+detail
    if(cache.has(key))return cache.get(key)
    const {T}=game, pos=[],rgb=[],index=[],uv=[]
    const Geometry=game.BG7||Object.getPrototypeOf(T.BoxGeometry.prototype).constructor
    const Attribute=game.FA7||game.cube.attributes.position.constructor
    const high=detail===2,med=detail>0
    let seed=2337+id*7391
    const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
    const c=new T.Color()
    function grid(w,h,surface,dir=1){
      for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){
        const [x,y,z,r,g,b,u=0,v=0]=surface(i/w,j/h)
        const n=pos.length/3
        pos.push(x,y,z);uv.push(u,v)
        c.setRGB(r/255,g/255,b/255).convertSRGBToLinear()
        rgb.push(c.r,c.g,c.b)
        if(!i||!j)continue
        const a=n-w-2,d=n-1
        if(dir>0)index.push(a,a+1,d,d,a+1,n)
        else index.push(a,d,a+1,d,n,a+1)
      }
    }
    function oval(x,y,z,w,h,l,base,n=6){
      grid(n,4,(u,t)=>{
        const a=TAU*u,p=(t-.5)*PI,k=cos(p),f=.78+.26*t
        return [x+w*k*cos(a),y+h*sin(p),z+l*k*sin(a),...base.map(q=>q*f)]
      },-1)
    }
    function stalk(x,y,z,r,drift,top){
      grid(med?7:4,med?7:2,(u,t)=>{
        const a=TAU*u,b=r*(1.25-.33*t),v=.65+.35*t+.07*sin(a*5)
        return [x+drift*(t-1)+b*cos(a),mix(-.19,y,t),z+sin(PI*t)*.028+b*sin(a),...top.map(q=>q*v)]
      },-1)
    }
    if(kind==='leaf'){
      const raised=[.01,.05,.018,.105,.02,.028][id]
      const blades=[15,17,14,16,15,17][id], phase=id*.94
      const greens=[[48,116,82],[92,144,64],[56,124,85],[99,150,79],[37,108,79],[86,132,63]][id]
      const roll=.024+.026*rand(), sx=.40+rand()*.071, sz=.345+rand()*.089
      function point(a,t){
        const fan=a*blades+.45*sin(a*4)*t
        const pleat=pow(max(0,cos(fan)),6)
        const line=.57+.43*cos(fan)
        const r=t*(1+.061*sin(3*a+phase)+.038*sin(7*a+phase)+.021*sin(10*a-.38)+t*.009*cos(27*a+2))
        const curl=sin(3*a+phase)+.61*cos(a*5+phase)+.21*sin(11*a)
        const edge=roll*t**3*curl+.011*t**7*sin(a*18+phase)+.0045*sin(fan)*t
        const y=raised+.007+.023*t+.022*t**5+edge+.009*line*t+.032*cos(a-phase)*t*(id===3?3.7:1.1)
        const gleam=(.75+.23*t+.115*line+.06*sin(a+phase)+.09*pleat+.025*cos(t*33+fan))
        const trim=t>.96?16:0
        return [sx*r*cos(a),y,sz*r*sin(a),greens[0]*gleam+trim+5*pleat,greens[1]*gleam+trim*.55+9*pleat,greens[2]*gleam,2+a/TAU,t]
      }
      grid(high?blades*6:med?blades*3:16,high?10:med?6:3,(u,t)=>point(u*TAU,max(.0001,t)))
      if(med){
        // Fold a thin lip down around the perimeter, with a warm, drying edge.
        grid(blades*(high?6:3),1,(u,t)=>{
          const p=point(u*TAU,1)
          return [p[0]*(1-.003*t),p[1]-.004*t,p[2]*(1-.003*t),128-32*t,154-34*t,72]
        })
        stalk(0,raised+.009,0,.009,.067,[84,122,52])
        for(let i=0;i<blades;i++){
          const a=i*TAU/blades
          const vein=(start,end,side,width,n)=>grid(2,n,(u,v)=>{
            const t=mix(start,end,v), edge=abs(u-.5)*2
            const angle=a+side*v*(1.4-.4*v)-.45*sin(4*a)*t/blades+(2*u-1)*width*(1-.61*v)/t
            const p=point(angle,t),f=(1-v*.52)*(1-.3*edge)
            p[1]+=.0014+(1-edge)*width*.58
            return [p[0],p[1],p[2],p[3]+f*58,p[4]+f*48,p[5]+f*10]
          })
          vein(.024,.95,0,.0051,high?10:6)
          if(high)for(const side of [-1,1])for(const start of [.29,.54])vein(start,start+.245,side*.148,.0024,5)
        }
        oval(0,raised+.011,0,.018,.005,.018,[196,188,84])
        if(high)for(let i=0;i<4;i++){
          const p=point(rand()*TAU,.14+rand()*.33), r=.003+rand()**2*.012
          oval(p[0],p[1]+r*.46,p[2],r,r*.77,r,[122,173,151])
          oval(p[0]-.34*r,p[1]+r*1.18,p[2]+.29*r,r*.32,r*.19,r*.29,[252,255,245],5)
        }
      }
    }else{
      const bud=kind==='bud',half=id===1
      const y=bud?.54:half?.38:.385
      const tilt=id===2?-.255:half?-.15:-.40
      const at=(x,h,z)=>[x,y+h*cos(tilt)-z*sin(tilt),z*cos(tilt)+h*sin(tilt)]
      stalk(0,y+.01,0,.0115,id%2?.105:-.095,[91,127,48])
      const layers=bud?[[5,.05,.114],[6,.064,.203],[4,.053,.223]]:
        (med?[[6,.115,-.035],[11,.31,.025],[9,.247,.084],[8,.182,.123],[6,.129,.143]]:
             [[7,.301,.061],[6,.207,.154],[5,.111,.204]])
      for(let layer=0;layer<layers.length;layer++){
        const [count,reach,lift]=layers[layer], green=layer===0&&(med||bud)
        for(let i=0;i<count;i++){
          const a=TAU*(i+.105*(rand()-.5))/count+layer*2.399+id*1.45
          const w=(bud?.043:.106-.008*layer)*(.84+rand()*.33)
          const len=reach*(.92+.15*rand())*(half?.78:1)
          const up=lift*(.76+.38*rand())+(half&&!bud?.059:0)
          const bend=.049*(rand()-.42), twist=(rand()-.5)*.055
          const blush=rand()*.24+(id===2?.22:0)
          grid(high?10:med?6:2,high?12:med?6:3,(u,t)=>{
            const s=u*2-1, fan=pow(max(0,sin(PI*t**1.13)),.66)
            const fluted=sin(PI*t),lip=pow(t,6)
            const radial=(bud?len*sin(t*2.64):len*t+(green?0:layer*.012)*fluted)+.008+fluted*(.026+bend)-s*s*.022*fan
            const side=s*w*fan+twist*t*t
            const height=t*up+.004*layer+fluted*(green?-.014:.035-layer*.009)+.024*s*s*fan+.003*s*fan*sin(8*t)+lip*(layer<2?.008:.016)
            const pt=at(cos(a)*radial-sin(a)*side,height,sin(a)*radial+cos(a)*side)
            const edge=abs(s), pink=min(1,blush*.5+.7*t**3+.24*edge**2+.12*lip+(bud?.18:0))
            // The whorl above each blade shades its throat and one overlapping edge.
            const overlap=1-.19*(.5+.5*s)*fan-.09*cos(a+.55)*fluted
            const f=(.48+.48*min(1,t*1.53))*overlap*(1-.034*sin(s*18+t)*fan)
            if(green)return [...pt,105+49*t,128+32*t,65+14*t]
            return [...pt,(255-19*pink)*f,(242-158*pink)*f,(224-75*pink)*f,u,t]
          })
        }
      }
      if(!bud){
        grid(med?17:7,3,(u,t)=>{
          const a=TAU*u, r=[.024,.049,.044,.0001][Math.round(3*t)]
          return [...at(cos(a)*r,.048+.092*t,sin(a)*r),244-31*t,149+39*t,35+6*t]
        },-1)
        if(med){
          for(let i=0;i<14;i++){
            const r=.038*sqrt(i/14),a=i*2.4
            oval(...at(cos(a)*r,.138-r*.32,sin(a)*r),.0035,.0024,.0035,[128,91,23],4)
          }
          for(let i=0;i<(high?57:23);i++){
            const a=2.39996*i,r=.052+rand()*.027,h=.102+.047*rand()
            grid(3,2,(u,t)=>{
              const d=2*PI*u,v=.035+(r-.035)*t
              return [...at(v*cos(a)+.0016*cos(d),.02+(h-.02)*t,v*sin(a)+.0016*sin(d)),242,158+t*40,31]
            },-1)
            oval(...at(r*cos(a),h,r*sin(a)),.004,.009,.004,[254,193+rand()*50,51],4)
          }
        }
      }
    }
    const g=new Geometry()
    g.setAttribute('position',new Attribute(new Float32Array(pos),3))
    g.setAttribute('color',new Attribute(new Float32Array(rgb),3))
    g.setAttribute('uv',new Attribute(new Float32Array(uv),2))
    g.setIndex(index);g.computeVertexNormals();g.computeBoundingSphere()
    g.userData.lotus22={kind,detail}
    cache.set(key,g)
    return g
  }
  function material(){
    if(skin)return skin
    skin=new game.T.MeshStandardMaterial({color:0xffffff,roughness:.64,metalness:0,vertexColors:true,side:2})
    // Pigmentation follows the leaf fan and the veins of a petal. No alpha
    // contours, view-facing sprites or texture of a pre-rendered flower.
    skin.onBeforeCompile=shader=>{
      shader.vertexShader='varying vec2 plantUV;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n plantUV=uv;')
      shader.fragmentShader='varying vec2 plantUV;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
        #include <color_fragment>
        float a=plantUV.x, v=plantUV.y;
        if(a>1.5){
          float f=(a-2.)*100.53+v*.44;
          float ridge=pow(max(0.,cos(f)),18.);
          float veins=sin(f*6.+.42*sin(v*42.+f*3.));
          float scale=max(0.,1.-fwidth(f)*3.);
          diffuseColor.rgb*=1.+scale*(.11*ridge+.032*veins+.016*sin(veins*2.+v*112.));
        }else if(v>0.){
          float f=(a-.5)*(38.+22.*sin(v*3.14))+sin(v*4.);
          float thread=pow(max(0.,cos(f)),9.)*max(0.,1.-fwidth(f)*.34);
          diffuseColor.rgb*=1.-thread*vec3(.035,.17,.06);
        }`).replace('#include <opaque_fragment>',`
          outgoingLight+=diffuseColor.rgb*(.048+.082*pow(1.-abs(dot(normal,normalize(vViewPosition))),2.));
          #include <opaque_fragment>`)
    }
    return skin
  }
  function place(kind,x,z,scale,seed,level){
    const {T,world}=game
    const id=Math.abs(seed|0)%(kind==='leaf'?6:3)
    const yaw=seed*2.39996
    const pt=game.v(x,level,z)
    if(game.level!==4){
      const local=new T.Group()
      const mesh=new T.Mesh(model(kind,id,1),material())
      local.add(mesh)
      local.position.copy(pt); local.scale.setScalar(scale); local.rotation.y=yaw
      mesh.castShadow=mesh.receiveShadow=true
      ;(game.holder||game.world).add(local)
      return local
    }
    let state=gardens.get(world)
    if(!state){
      const root=new T.Group()
      world.add(root)
      state={root,plants:[],batches:new Map(),dirty:true}
      gardens.set(world,state)
    }
    const m=new T.Matrix4().makeRotationY(yaw).scale(game.v(scale,scale,scale)).setPosition(pt)
    state.plants.push({kind,id,pt,m,detail:-1})
    state.dirty=true
    game.lotusContact22?.(x,z,(kind==='leaf'?.44:.24)*scale,kind==='leaf'?.85:.42)
  }
  game.lotusFrame22=cam=>{
    const state=gardens.get(game.world)
    if(!state)return
    const {plants,root,batches}=state
    // Each plant stays at the same water coordinate when LOD changes.
    const eye=cam.isPerspectiveCamera&&cam.position.y<8?cam.position:game.cat.position
    for(const p of plants){
      const d=p.pt.distanceToSquared(eye), detail=game.wide11?0:d<25?2:d<125?1:0
      if(p.detail!==detail){p.detail=detail;state.dirty=true}
    }
    if(!state.dirty)return
    state.dirty=false
    const groups=new Map()
    for(const {kind,id,m,detail} of plants){
      const g=model(kind,detail?id:(id%2),detail)
      if(!groups.has(g))groups.set(g,[])
      groups.get(g).push(m)
    }
    for(const batch of batches.values())batch.visible=false
    for(const [g,list] of groups){
      let batch=batches.get(g)
      if(!batch||batch.instanceMatrix.count<list.length){
        if(batch){batch.removeFromParent();batch.dispose()}
        batch=new game.T.InstancedMesh(g,material(),Math.max(list.length,12))
        batch.castShadow=batch.receiveShadow=true
        root.add(batch);batches.set(g,batch)
      }
      batch.visible=true
      batch.count=list.length
      list.forEach((m,i)=>batch.setMatrixAt(i,m))
      batch.instanceMatrix.needsUpdate=true
      batch.boundingSphere=batch.boundingBox=null
    }
  }
  game.lotus22=(x,z,s=1,i=1,y=-.24)=>place('leaf',x,z,s,i,y)
  game.bloom22=(x,z,s=1,i=0,y=-.24)=>place('bloom',x,z,s,i,y)
  game.bud22=(x,z,s=1,i=0,y=-.24)=>place('bud',x,z,s,i,y)
}
