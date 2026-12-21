export function registerReed22(game) {
  const {sin,cos,PI}=Math
  const variants=[]
  let material
  function clump(T,id){
    const Geometry=game.BG7||Object.getPrototypeOf(T.BoxGeometry.prototype).constructor
    const Attribute=game.FA7||new T.BoxGeometry().attributes.position.constructor
    const pos=[],rgb=[],indices=[]
    let state=31674+id*83059
    const rand=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
    function point(x,y,z,c,f){
      pos.push(x,y,z)
      rgb.push(c.r*f,c.g*f,c.b*f)
    }
    // Conical fans of folded leaves. The outer leaves curl down under
    // their own weight, while the young centre leaves remain upright.
    const greens=[0x708e4d,0x567a4b,0x84a25c,0x456e49,0x9ba85b,0x5d8552]
    const straw=new T.Color(0xcfb369)
    for(let i=0;i<22;i++){
      const outer=i/22,a=i*2.39996+rand()*.48,dx=cos(a),dz=sin(a)
      const spread=.035+outer*(.08+.065*rand())
      const length=(.81+.17*rand())*(1-.43*outer)
      const width=.011+.012*rand(),bend=.16+outer*outer*2.21+rand()*.32
      const turn=(rand()-.5)*1.75
      const tone=new T.Color(greens[Math.floor(rand()*greens.length)])
      if(i>17)tone.lerp(straw,rand()*.73)
      let x=dx*spread,y=-.065,z=dz*spread
      const steps=6
      for(let j=0;j<=steps;j++){
        const t=j/steps,theta=.05+.23*outer+bend*t*t
        if(j){
          const r=length/steps,angle=.05+.23*outer+bend*((j-.5)/steps)**2
          x+=dx*r*sin(angle)
          z+=dz*r*sin(angle)
          y+=r*cos(angle)
        }
        const k=pos.length/3
        const c=tone.clone().lerp(straw,.28*t**5)
        if(j===steps){
          point(x,y,z,c,1.19)
          indices.push(k-3,k-2,k,k-2,k-1,k)
          break
        }
        const w=width*(.68+.45*sin(PI*t)-.63*t*t)
        const f=.31+.78*Math.sqrt(t)
        // Rotate each leaf's cross section around its tangent.
        for(let edge=-1;edge<=1;edge++){
          const across=edge*w*cos(turn*t),crease=edge?edge*w*sin(turn*t):-.38*w
          point(x-dz*across+dx*crease*cos(theta),y-(j ? 0 : .045)-crease*sin(theta),
            z+dx*across+dz*crease*cos(theta),c,f*(edge<0?.78:edge?1.08:1.22))
        }
        if(j)for(let n=k;n<k+2;n++)indices.push(n-3,n-2,n,n-2,n+1,n)
      }
    }
    // Stems and inflorescences use a shared tapered ring builder.
    function stem(x,z,dx,dz,from,profile,sides,color){
      const c=new T.Color(color)
      for(let j=0;j<profile.length;j++){
        const [h,r,shade]=profile[j],y=from+h
        const k=pos.length/3
        for(let i=0;i<sides;i++){
          const a=i*2*PI/sides
          point(x+dx*h+r*cos(a),y,z+dz*h+r*sin(a),c,shade)
          if(j){
            const n=k+i,m=k+(i+1)%sides
            indices.push(n-sides,n,m,m,m-sides,n-sides)
          }
        }
      }
    }
    const count=[1,0,2,1,0,1,0,2][id]
    for(let i=0;i<count;i++){
      const x=.09*(i?1:-1),z=(rand()-.5)*.19
      const dx=x+rand()*.08,dz=z-.04,h=.70+rand()*.19
      stem(x,z,dx,dz,0,[[-.11,.007,.35],[h,.004,.92],[h+.19,.001,1.2]],4,0xa29f56)
      stem(x+dx*h,z+dz*h,dx,dz,h,[[0,.004,.63],[.014,.015,.81],
        [.124,.014,1],[.138,.011,1.22],[.142,.001,1.55]],7,0x945631)
    }
    if(id%3!==0){
      const dx=.15+rand()*.1,dz=rand()*.15-.09
      stem(0,0,dx,dz,0,[[-.11,.005,.31],[.82,.003,.91],[1.03,.001,1.24]],3,0xa7a46a)
      for(let i=0;i<14;i++){
        const y=.794+i*.015,r=.86-i*.044,a=i*2.4
        stem(dx*y,dz*y,dx+r*cos(a),dz+r*sin(a),y,
          [[0,.001,.75],[.039,.007,.97],[.081,.0005,1.29]],3,i%2?0xd5b87e:0xbda374)
      }
    }
    const g=new Geometry()
    g.setAttribute('position',new Attribute(pos,3))
    g.setAttribute('color',new Attribute(rgb,3))
    g.setIndex(indices)
    g.computeVertexNormals()
    g.computeBoundingSphere()
    return g
  }
  game.reed22=(x,z,scale=1,seed=0)=>{
    const {T}=game
    const phase=Math.sin(41.71*x+17.13*z+seed*8.71)*37291
    const id=Math.floor((phase-Math.floor(phase))*8)
    if(!variants[id])variants[id]=clump(T,id)
    if(!material)material=new T.MeshStandardMaterial({vertexColors:true,side:2,roughness:.89,metalness:0})
    // Keep this vertex-coloured mesh out of the flat-colour world batch.
    const group=new T.Group(),plant=new T.Mesh(variants[id],material)
    plant.receiveShadow=true
    group.add(plant)
    group.position.set(x,-.16,z)
    group.scale.setScalar(scale)
    group.rotation.y=phase%(2*PI)
    const holder=game.holder||game.world
    holder.add(group)
    return group
  }
}
