export function registerFishModel21(game) {
  // Body length, depth, thickness, nape, flank, belly, fins. Dimensions use
  // the original hook space (+X mouth, +Y dorsal, +Z near cheek).
  const patterns = [
    [1.12,.39,.24,0x365769,0x9fc4ce,0xf1f3df,0x526c7d], // 白鲢
    [.70,.34,.19,0x654d31,0xceb471,0xffe6b8,0xc27b48],
    [.83,.16,.11,0x2c6071,0x9ad2e5,0xf1faff,0x6398af],
    [1.25,.26,.17,0x244765,0x8aaebe,0xeaf8eb,0x597090],
    [1.25,.49,.33,0x784224,0xe9993f,0xffdea0,0xdb5e30], // 鲤鱼
    [1.25,.34,.25,0x3d513d,0x9dba70,0xf5e1a2,0x6f7e48],
    [1.25,.48,.30,0x3d503c,0xe4bd5c,0xffe9b6,0xcd772b], // 鳜鱼
    [1.25,.37,.25,0x244443,0x81a797,0xe5e9cf,0x537975],
    [1.25,.34,.26,0x233442,0x5a7883,0xb2cfc9,0x30485b],
    [1.25,.29,.25,0x60402d,0xf2a22c,0xffde76,0xe98530],
    [1.25,.24,.21,0x233833,0x727d4d,0xcfd392,0x4b5638],
    [1.25,.61,.25,0x496173,0xbcbb93,0xffefd4,0x8f6550],
    null,null,null,
    [1.25,.17,.15,0x684a33,0xc88947,0xfade9b,0xb86828],
    [1.25,.15,.14,0x173542,0x568a81,0xc2dbbe,0x355552],
    [1.25,.13,.10,0x639bab,0xd1f9f5,0xffffff,0x98cbda]
  ]
  const store = new Map(), materials = new Map()
  const {sin,cos,PI,pow,max,min}=Math, tau=2*PI
  const ink=0x14202d, glint=0xfffeeb, amber=0xf7b341
  const mix=(a,b,t)=>a+(b-a)*t
  function tint(c,b,t){
    let v=0
    for(let i=0;i<=16;i+=8)v|=Math.round(mix(c>>i&255,b>>i&255,t))<<i
    return v
  }
  // Each fixed pigment on one joint becomes a single indexed mesh. The
  // software path reads material.color and does not read UVs or vertex colors.
  function sculpt(k){
    const T=game.T, layers=new Map()
    const [l,h,w,dark,side,belly,fin]=patterns[k]||[]
    const Geometry=game.BG7||Object.getPrototypeOf(T.BoxGeometry.prototype).constructor
    const Attribute=game.FA7||new T.BoxGeometry().attributes.position.constructor
    const hinge=patterns[k]?-.38*l:k===14?.155:-.16
    function grid(c,n,m,at,dir=1,joint=0){
      if(!dir){
        grid(c,n,m,at,1,joint)
        grid(c,n,m,at,-1,joint)
        return
      }
      const key=c+joint*0x1000000
      if(!layers.has(key))layers.set(key,{c,joint,pos:[],idx:[]})
      const {pos,idx}=layers.get(key)
      for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
        const [x,y,z]=at(i/n,j/m)
        const d=pos.length/3
        pos.push(x-(joint?hinge:0),y,z)
        if(!i||!j)continue
        const a=d-n-2,b=a+1,e=d-1
        if(dir>0)idx.push(a,e,b,b,e,d)
        else idx.push(a,b,e,b,d,e)
      }
    }
    function pearl(c,x,y,z,a,b,d,joint=0,n=10){
      grid(c,n,Math.ceil(n*.6),(u,v)=>{
        const r=sin(v*PI)
        return [x+cos(u*tau)*r*a,y-cos(v*PI)*b,z+sin(u*tau)*r*d]
      },1,joint)
    }
    // Ribbon follows the skin. Two windings give the paper-thin fins a lit
    // face on either side, without depending on double-sided WebGL shading.
    function ribbon(c,n,path,offset,dir=0){
      grid(c,n,1,(u,v)=>{
        const p=path(u),d=offset(u)
        return [p[0]+(v-.5)*d[0],p[1]+(v-.5)*d[1],p[2]+(v-.5)*d[2]]
      },dir)
    }
    function aquatic(){
      const bright=tint(fin,belly,.61),shadow=tint(dark,ink,.28)
      const eel=k===16, smooth=eel||k===15||k===9||k===17, spiny=k===6||k===7
      const round=k===1||k===4||k===11, long=k===10||eel||k===15
      const shoulder=round?.30:long?.16:.255
      // A rounded skull passes into a tapered peduncle. Separate vertical and
      // lateral profiles leave the cheeks full on otherwise narrow species.
      function radius(t){
        const front=min(1,t/shoulder)
        const rear=max(0,(t-shoulder)/(1-shoulder))
        return .17+.83*pow(front*(2-front),long||k===9?.58:.86)*(1-pow(rear,long?2.1:1.35)*(1.92-.98*rear))
      }
      const lift=t=>h*((k===3?.12:k===4?-.08:0)*max(0,1-t*7)+
        (round?.11:.049)*sin(PI*t)-.057*sin(2*PI*t))
      const depth=t=>radius(t)*h*.5
      const width=t=>radius(t)*w*.5*(1+.19*cos(PI*t))
      const shell=(t,a,r=0)=>[l*(.49-.91*t),lift(t)+sin(a)*(depth(t)+r),cos(a)*(width(t)+r)]
      const skin=(s,t,a,r=0)=>shell(t,s===1?a:PI-a,r)
      const pearlLight=tint(side,belly,.55)
      const bands=[[-1.571,-.75,belly],[-.75,-.36,pearlLight],[-.36,.38,side],
        [.38,.74,tint(side,dark,.33)],[.74,1.03,tint(side,dark,.62)],[1.03,PI*.5,dark]]
      for(const s of [1,-1])for(const [a,b,c] of bands){
        grid(c,30,3,(u,v)=>skin(s,u,mix(a,b,v)),s)
      }
      // Terminal planes inside the lips and the root of the caudal fin.
      for(const t of [0,1])grid(dark,16,1,(u,v)=>{
        const [x,y,z]=shell(t,u*tau)
        return [x,lift(t)+v*(y-lift(t)),v*z]
      },t? -1:1)
      // Folded scales change aperture near the lateral line and diminish toward
      // the tail. The flank is lit by two staggered rows of pearl highlights.
      for(const s of [1,-1]){
        if(!smooth){
          const rows=round?10:8, cols=round?15:19
          for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
            const t=.287+.62*(x+(y%2)*.5)/cols
            const a=-.74+1.64*y/(rows-1)
            if(t<.31-.077*a||t>.9-.15*a*a)continue
            const height=(.84/rows),len=.022*radius(t)
            const pigment=y>rows*.65?tint(side,dark,.6):y<rows*.32?belly:
              (x*3+y*17)%5===0?pearlLight:tint(side,dark,.29)
            ribbon(pigment,3,u=>skin(s,t+len*sin(u*PI),a+(2*u-1)*height,.0023*l),
              ()=>[.0048*l,0,0],s)
          }
        }
        // Species markings: jagged saddle bars, a broken stripe, asymmetric
        // clouds of dark spots, and the loach's dotted lateral line.
        if(k===6||k===7||k===9||k===10||k===15){
          const bars=k===6||k===9
          for(let j=0;j<(bars?7:14);j++){
            const t=.264+(bars?.095:.049)*j
            if(bars){
              grid(dark,8,1,(u,v)=>skin(s,t+.053*u+.021*sin(8*u+j)+
                (v-.5)*(.045+.025*cos(u*12+j)),1.34-(1.2+.52*(j%2))*u,.004*l),0)
            }
            for(let i=0;i<(k===15?1:3);i++){
              const a=k===15?.12:.31+i*.42-.73*(.5+.5*sin(9*j+i+s))
              const size=k===10?.018+.011*sin(j*i):.007+.004*sin(j+i)
              grid(shadow,6,1,(u,v)=>skin(s,t+size*cos(u*tau)*v,
                a+(.08+size*3)*sin(u*tau)*v,.006*l),-s)
            }
          }
        }
        if(!smooth&&k!==10)ribbon(pearlLight,24,u=>skin(s,.27+.64*u,.08-.09*sin(4*u),.005*l),
          ()=>[0,.015*h,0])
        if(k===3||k===2||k===15)ribbon(dark,22,u=>skin(s,.22+.7*u,.13+.09*cos(4*u),.004*l),
          ()=>[0,.075*h,0])
        // Operculum, lower lip and a lacquered iris.
        const gill=u=>(spiny?.275:.239)+.038*sin(PI*u)-.049*u
        for(const [c,d] of [[shadow,0],[pearlLight,-.013]]){
          ribbon(c,16,u=>skin(s,gill(u)+d,.62-u*1.68,.005*l),()=>[.008*l,0,0])
        }
        const lip=spiny||k===3?.16:.095
        ribbon(shadow,13,u=>skin(s,.001+lip*u,-.12-.11*sin(u*PI)+(k===3?-.5:-.11)*u,.005*l),
          ()=>[0,.028*h,0])
        ribbon(tint(fin,belly,.35),10,u=>skin(s,.005+lip*u,-.27-.14*sin(u*PI)+(k===3?-.5:-.11)*u,.005*l),()=>[0,.032*h,0])
        const [x,y,z]=skin(s,k===0?.14:.136,k===0?-.05:.27)
        const nose=skin(s,.062,.35)
        pearl(shadow,...nose,.009*l,.016*h,.009*l,0,6)
        const e=min(.042*l,.155*h)
        pearl(dark,x,y,z,e,e,e*.62)
        pearl(amber,x,y,z+s*.29*e,e*.84,e*.84,e*.54)
        pearl(ink,x+.11*e,y,z+s*.58*e,e*.58,e*.64,e*.43)
        pearl(glint,x+.27*e,y+.31*e,z+s*.96*e,e*.185,e*.185,e*.12,0,8)
        pearl(tint(side,glint,.62),x-.18*e,y-.32*e,z+s*.93*e,e*.10,e*.08,e*.065,0,7)
        if(k===4||k===9||k===15){
          for(let j=0;j<(k===4?1:2);j++)ribbon(dark,14,u=>[l*(.47-.024*u-(k===9?.36:.12)*u*u),
            lift(0)-h*(.07+(.22+j*.25)*sin(PI*u*.65)),s*w*(.09+.45*u+.27*j*u)],
            u=>[.009*l*(1-.9*u),.018*h*(1-.9*u),0])
        }
      }
      // Each fin is a ruled surface between its base and a scalloped edge.
      function fan(shape,rays,color,joint=0,winding=-1){
        grid(color,rays*2,2,shape,0,joint)
        for(let j=0;j<=rays;j++)for(const face of [1,-1]){
          grid(j%3?bright:shadow,1,2,(u,v)=>{
            const [x,y,z]=shape(max(0,min(1,(j+(u-.5)*.16)/rays)),v)
            return [x,y,z+face*.0021*l]
          },face*winding,joint)
        }
      }
      for(const s of [1,-1]){
        // Thin paired pectoral fins fold back behind the gill covers.
        fan((u,v)=>skin(s,.29+.045*u+v*(.105+.12*sin(PI*u*.82)),
          -.3+.37*u-v*(.48-.36*u),v*(.1+.16*sin(u*PI))*w),8,fin)
        if(!long)fan((u,v)=>{
          const t=.41+.059*u
          return [l*(.49-.91*t-.123*v),lift(t)-depth(t)*.76-h*v*(.19+.116*sin(u*PI)),s*w*(.08+.26*u*v)]
        },5,fin)
      }
      function crest(x,len,high,dir,rays,saw=false){
        fan((u,v)=>{
          const t=x+u*len
          const fall=long?pow(sin(u*PI),.34):pow(1-u,.55)*(.61+.76*sin(PI*pow(u,.66)))
          const edge=(saw?.19*cos(tau*u*rays):.035*cos(tau*u*rays))
          return [l*(.49-.91*t-v*(long?.025:.067)),lift(t)+dir*(depth(t)*.84+v*h*(.11+high*fall*(1+edge))),.01*w*sin(PI*v)]
        },rays,tint(fin,dark,.34),0,dir)
      }
      crest(long?.31:.29,long?.61:spiny?.34:round?.36:.23,long?.35:spiny?.34:.28,1,spiny?10:13,spiny)
      if(spiny)crest(.65,.18,.225,1,7)
      crest(long?.58:k===11?.49:.66,long?.36:k===11?.36:.13,long?.22:.25,-1,8)
      // Caudal fork. The eel and snakehead end in a rounded paddle instead.
      const pad=long||spiny
      fan((u,v)=>{
        const n=2*u-1
        const x=pad?.68-.08*n*n:.54+.19*pow(Math.abs(n),1.43)
        const spread=eel?.61*h:k===15?.65*h:max(.45*h,.128*l)
        return [-l*mix(.367,x,v),n*mix(h*.104,spread,v),w*.026*sin(PI*v)]
      },16,fin,1)
    }
    function shellfish(){
      const crab=k===14,prawn=k===12
      const shell=crab?0x72613d:prawn?0xf4a174:0xb93122
      const coral=crab?0xa8884a:prawn?0xffcfac:0xeb5d27
      const joint=crab?0x3e3d2d:prawn?0xb65e42:0x71262a
      function rod(a,b,r,r2,c,bone=0){
        const dir=new T.Vector3(...b).sub(new T.Vector3(...a)).normalize()
        const n=new T.Vector3(0,1,0).cross(dir).normalize()
        const m=dir.clone().cross(n)
        grid(c,5,1,(u,v)=>a.map((q,i)=>mix(q,b[i],v)+mix(r,r2,v)*
          (n.getComponent(i)*cos(u*tau)+m.getComponent(i)*sin(u*tau))),-1,bone)
      }
      pearl(shell,.042,0,0,.31,.171,crab?.389:.158,0,20)
      pearl(coral,.031,.043,0,.287,.142,crab?.363:.142,0,18)
      for(const s of [-1,1]){
        const eyeZ=crab?.185:.113
        pearl(shell,.254,.057,s*eyeZ,.071,.076,.046)
        pearl(ink,.284,.094,s*eyeZ,.041,.048,.044)
        pearl(glint,.302,.123,s*(eyeZ+.02),.014,.014,.012,0,7)
        for(let i=0;i<4;i++){
          const x=.152-i*.112
          const z=crab?.32:.12
          const a=[x,0,s*z*.82],b=[x*1.66,-.024,s*z*1.51],d=[x*1.46,-.117,s*(z*1.82-.012*i)],e=[x*1.29-.042,-.196,s*z*1.96]
          rod(a,b,.046,.032,shell);rod(b,d,.029,.023,coral);rod(d,e,.023,.002,joint)
          pearl(joint,...b,.039,.039,.04,0,7)
        }
        if(!prawn){
          const a=[.155,.015,s*(crab?.31:.13)],b=[.213,-.024,s*(crab?.51:.31)],c=[.397,.023,s*(crab?.43:.29)]
          const claw=crab?1:0
          rod(a,b,.069,.058,joint,claw)
          rod(b,c,.05,.094,coral,claw)
          pearl(shell,...c,.144,.103,.096,claw)
          for(const jaw of [-1,1])rod([c[0]+.05,c[1]+jaw*.047,c[2]],[.6,.026+jaw*.024,c[2]-s*.045],.051,.009,coral,claw)
        }
        if(!crab)for(let i=0;i<2;i++){
          let a=[.296,.054,s*.057]
          for(let j=1;j<=8;j++){
            const t=j/8,b=[.29+.45*t,.05+.246*sin(t*2.7)+.07*i*t,s*(.047+.34*t*t-.116*i*t)]
            rod(a,b,.009-.006*t,.008-.006*t,joint)
            a=b
          }
        }
      }
      if(!crab){
        for(let i=0;i<6;i++){
          const x=-.181-i*.074,y=.015-i*i*.008,z=.144-i*.011
          pearl(i%2?coral:shell,x,y,0,.094,z,z,1)
          pearl(joint,x-.016,y+.002,0,.021,z+.002,z+.002,1)
        }
        for(let i=-1;i<=1;i++)pearl(coral,-.585,-.242,i*.079,.116,.036,.063,1)
      }
    }
    if(patterns[k])aquatic();else shellfish()
    const meshes=[]
    for(const {c,joint,pos,idx} of layers.values()){
      const g=new Geometry()
      g.setAttribute('position',new Attribute(pos,3));g.setIndex(idx)
      g.computeVertexNormals()
      if(!materials.has(c))materials.set(c,new T.MeshStandardMaterial({
        color:c,roughness:c===ink||c===glint?.16:.39,metalness:.075
      }))
      meshes.push([g,materials.get(c),joint])
    }
    return {meshes,hinge,mouth:patterns[k]?l*.49:.32}
  }
  game.makeFish21=k=>{
    if(!Number.isInteger(k)||k<0||k>=patterns.length)k=1
    if(!store.has(k))store.set(k,sculpt(k))
    const {meshes,hinge,mouth}=store.get(k)
    const fish=game.group(),tail=game.group(fish) // paired claws on the crab
    tail.position.x=hinge
    for(const [geometry,material,joint] of meshes){
      const mesh=new game.T.Mesh(geometry,material)
      const parent=joint?tail:fish
      parent.add(mesh)
    }
    fish.userData.mouth21=mouth
    fish.userData.swim21=(t,strength=1)=>{
      const a=min(1.5,max(0,strength))
      if(k===14)tail.rotation.z=sin(t*7)*.22*a
      else{
        tail.rotation.y=sin(t*12)*.48*a
        tail.rotation.z=sin(t*6+.6)*.105*a
      }
    }
    return fish
  }
}
