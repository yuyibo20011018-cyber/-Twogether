export function registerFishModel21(game) {
  // Body length, depth, thickness, nape, flank, belly, fins. Dimensions use
  // the original hook space (+X mouth, +Y dorsal, +Z near cheek).
  const patterns = [
    [1.12,.39,.24,0x365769,0x9fc4ce,0xf1f3df,0x526c7d], // 白鲢
    [.70,.34,.19,0x423e32,0xb69f70,0xf7e8c8,0x796549],
    [.83,.16,.11,0x2c6071,0x9ad2e5,0xf1faff,0x6398af],
    [1.25,.26,.17,0x244765,0x8aaebe,0xeaf8eb,0x597090],
    [1.25,.49,.33,0x414238,0xc5a365,0xf2e5c1,0x9d4c2c], // 鲤鱼
    [1.25,.34,.25,0x313b37,0x939b75,0xe6ddbd,0x59684e],
    [1.25,.48,.30,0x394335,0xc8b270,0xf7e5be,0xaf7730], // 鳜鱼
    [1.25,.37,.25,0x244443,0x81a797,0xe5e9cf,0x537975],
    [1.25,.34,.26,0x233442,0x5a7883,0xb2cfc9,0x30485b],
    [1.25,.29,.25,0x463a27,0xdca635,0xead387,0xad7338],
    [1.25,.24,.21,0x233833,0x727d4d,0xcfd392,0x4b5638],
    [1.25,.61,.25,0x496173,0xbcbb93,0xffefd4,0x8f6550],
    null,null,null,
    [1.25,.17,.15,0x684a33,0xc88947,0xfade9b,0xb86828],
    [1.25,.15,.14,0x173542,0x568a81,0xc2dbbe,0x355552],
    [1.25,.13,.10,0x639bab,0xd1f9f5,0xffffff,0x98cbda]
  ]
  for(const row of game.fishTraits23||[])patterns.push(row[5])
  const store = new Map(), materials = new Map()
  const {sin,cos,PI,pow,max,min}=Math, tau=2*PI
  const ink=0x14202d, glint=0xfffeeb
  const mix=(a,b,t)=>a+(b-a)*t
  function tint(c,b,t){
    let v=0
    for(let i=0;i<=16;i+=8)v|=Math.round(mix(c>>i&255,b>>i&255,t))<<i
    return v
  }
  // Keep profile, pigmentation and caudal hinge in a shared mesh per species.
  function sculpt(k){
    const T=game.T, layers=new Map()
    const [l,h,w,dark,side,belly,fin]=patterns[k]||[]
    const Geometry=game.BG7||Object.getPrototypeOf(T.BoxGeometry.prototype).constructor
    const Attribute=game.FA7||new T.BoxGeometry().attributes.position.constructor
    const color=new T.Color()
    const hinge=patterns[k]?-.38*l:k===14?.155:-.16
    function grid(c,n,m,at,dir=1,joint=0){
      if(!dir){
        grid(c,n,m,at,1,joint)
        grid(c,n,m,at,-1,joint)
        return
      }
      const key=(c??-1)+joint*0x1000001
      if(!layers.has(key))layers.set(key,{c,joint,pos:[],idx:[],rgb:[]})
      const {pos,idx,rgb}=layers.get(key)
      for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
        const [x,y,z,pigment]=at(i/n,j/m)
        if(c===null){
          color.setHex(pigment)
          rgb.push(color.r,color.g,color.b)
        }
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
      const spiny=[6,7,21,23,24,25,28,29].includes(k), high=[1,4,11,21,22,24,25,32].includes(k), eel=k===16
      const runner=k===26||k===27, barbel=k===19||k===9, broadjaw=[3,6,7,18,23,27,29,31].includes(k)
      const long=eel||k===10||k===15, slick=long||barbel||runner||k===17||k===31
      const silver=[0,2,3,17,26,27,30,31].includes(k)
      const shadow=tint(dark,0x0c1d23,.39), gleam=tint(side,0xf2fbff,.65)
      const clamp=x=>max(0,min(1,x))
      const smooth=x=>clamp(x)**2*(3-2*clamp(x))
      const bump=(x,r)=>max(0,1-(x/r)**2)**2
      // Station along the spine, widest section, and dorsal aspect vary by
      // species. A stout caudal peduncle carries the trailing pair of fins.
      const shoulder=k===30?.25:k===31?.195:long?.205:high?.363:spiny?.35:.318
      function radius(t){
        const u=clamp(t/shoulder),v=clamp((t-shoulder)/(1-shoulder))
        const head=.135+.865*pow(sin(u*PI/2),long||barbel||k===30?.57:.86)
        const end=k===31?.089:runner?.185:long?.28:high?.256:.336
        const taper=smooth(pow(v,long?2.28:high?1.1:1.25))
        return head*(1-(1-end)*taper)+.035*bump(1-t,.043)
      }
      const lift=t=>h*((broadjaw?-.109:high?.132:.055)*sin(PI*clamp(t/.72))+
        (high?.013:-.024)*sin(PI*t)-.025*sin(PI*2*t))
      const depth=t=>h*radius(t)*.5
      const width=t=>w*.5*(.063*(1-smooth(t/.28))+radius(t)*(.9+.115*cos(PI*t)))
      const skin=(s,t,a,r=0)=>[l*(.49-.896*t),lift(t)+(depth(t)+r)*sin(a),s*(width(t)+r)*cos(a)]
      // Cold back, warmer shoulders, pale reflected light beneath the lateral
      // line. Pigment is part of the mesh, including on the software path.
      function pigment(t,a){
        const back=smooth((a-.06)/1.25)
        const bottom=smooth((-.09-a)/1.08)
        let c=tint(tint(side,dark,back),belly,bottom)
        c=tint(c,gleam,(.14+.105*sin(8*t))*bump(a-.35+.13*sin(6*t),.35))
        if(t<.28)c=tint(c,tint(0x9c8068,c,.48),(.79-.55*cos(a))*clamp(1-t*3))
        if(k===3||k===2||k===15||k===7)c=tint(c,shadow,(k===7?.7:.44)*bump(a-.11-.064*cos(t*8),.168))
        if(k===23)c=tint(c,shadow,bump(a-.011-.066*sin(8*t),.214)*(.55+.36*sin(t*92)))
        if(k===30)c=tint(c,shadow,.37*bump(a-.35,.9)*(.53+.45*sin(48*t+sin(a*13))))
        return c
      }
      for(const s of [1,-1]){
        grid(null,44,24,(t,v)=>{
          const a=PI*(v-.5)
          return [...skin(s,t,a),pigment(t,a)]
        },s)
      }
      for(const t of [0,1])grid(shadow,22,1,(u,v)=>{
        const [x,y,z]=skin(1,t,u*tau)
        return [x,lift(t)+v*(y-lift(t)),v*z]
      },t?-1:1)
      // Soft lip contours over a recessed, elliptical mouth.
      grid(null,22,6,(u,v)=>{
        const r=1-.82*v
        const [x,y,z]=skin(1,0,tau*u)
        return [x+.008*l*sin(PI*v),y*r,z*(.21+.79*r),
          tint(tint(side,0xc38773,.35),v>.6?shadow:belly,v>.6?v:.27*sin(PI*v))]
      },0)
      // Thin, slightly convex tiles close the tessellated scale pattern. The
      // free edge is darker above, with a reflective rim near the belly.
      for(const s of [1,-1]){
        const operculum=u=>(spiny?.275:long?.188:.227)+.025*sin(u*PI)-.018*u
        if(!slick){
          const rows=k===22?8:high?13:9, cols=k===22?17:high?25:33, pitch=2.23/rows, stride=.745/cols
          for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
            const center=-1.00+row*pitch
            const start=.215+stride*(col+.5*(row%2))+.014*center**2
            if(start<operculum((.9-center)/2)-.001||start>.975-.076*center**2)continue
            const tone=.5+.5*sin(31*row+112.39*col+s)
            if(k===22&&row<7&&col<15&&(row!==4||tone<.42))continue
            const base=pigment(start,center)
            const scaleColor=tint(base,tone<.35?shadow:gleam,.12*Math.abs(2*tone-1))
            const edge=tint(base,shadow,(high?.56:.39)*smooth((center+1.4)/1.7))
            const spot=tint(scaleColor,glint,(.13+.22*tone)*(1-.4*Math.abs(center)))
            grid(null,4,2,(u,v)=>{
              const t=start+stride*(v<.5?0:v<1?.79:1)*(.6+.79*sin(PI*u))
              const a=center+(u-.5)*pitch*1.36
              const ridge=.0038*l*(.32+sin(PI*u)*.68)*(v===.5?1:.55)
              const c=v===1?edge:v===.5&&u===.75?spot:scaleColor
              return [...skin(s,t,a,ridge),c]
            },-s)
          }
        }
        // Independent markings remain visible on either side when rotated.
        // Curved bands, iridescent flecks and speckled saddle markings.
        if([18,21,24,26,28,29].includes(k)){
          const count=k===26?15:k===18?10:6
          for(let j=0;j<count;j++){
            const t=.285+.61*j/count
            grid(null,9,2,(u,v)=>{
              const a=1.42-(k===26?1.25:k===28?1.65:2.15)*u
              const x=t+(k===28?.072:.012)*sin(PI*u)+.012*sin(11*u+j)+(v-.5)*(k===26?.023:k===29?.058:.041)
              return [...skin(s,x,a,.0052*l),tint(pigment(x,a),shadow,(v===.5?.88:.25)*sin(PI*u)**.5)]
            },0)
          }
        }
        if([25,27,29,30].includes(k)){
          const hue=k===25?0x62cde6:k===29?0x743722:shadow
          const rows=k===29?5:k===27?1:3
          for(let j=0;j<rows;j++)for(let i=0;i<14;i++){
            const t=.27+i*.046+.017*sin(i*3+j)
            const a=(k===25?.34:k===27?.12:-.38)+.29*j+.124*cos(j*3+i*7)
            const d=k===27?.012:k===25?.004:.007+.006*(1+sin(i*4+j*3))
            grid(hue,7,1,(u,v)=>skin(s,t+d*cos(tau*u)*v,a+d*8*sin(tau*u)*v,.0059*l),-s)
          }
        }
        if(k===6||k===7||k===9||k===10||k===15){
          const bars=k===6||k===9
          for(let j=0;j<(bars?7:15);j++){
            const t=.289+(bars?.092:.043)*j
            if(bars)grid(null,9,2,(u,v)=>{
              const a=1.34-(1.25+.58*(j%2))*u,x=t+.055*u+.022*sin(8*u+j)+(v-.5)*(.05+.024*cos(u*12+j))
              return [...skin(s,x,a,.0046*l),tint(pigment(x,a),shadow,v===.5?.86:.37)]
            },0)
            for(let i=0;i<(k===15?1:3);i++){
              const a=k===15?.12:.31+i*.42-.85*(.5+.5*sin(9*j+i+s))
              const size=k===10?.018+.011*sin(j*i):.007+.004*sin(j+i)
              grid(shadow,7,1,(u,v)=>skin(s,t+size*cos(u*tau)*v,a+(.08+size*3)*sin(u*tau)*v,.005*l),-s)
            }
          }
        }
        if(!slick)for(let j=0;j<26;j++){
          const t=.265+.026*j,a=.014-.088*sin(t*6)
          grid(tint(pigment(t,a),dark,.5),4,1,(u,v)=>skin(s,t+.0038*cos(u*tau)*v,a+.016*sin(u*tau)*v,.0045*l),-s)
        }
        // The bony gill cover flares at its back edge over a narrow recess.
        grid(null,16,6,(u,v)=>{
          const a=.86-u*2,t=operculum(u)-(.116+.034*sin(PI*u))*(1-v)
          let c=tint(pigment(t,a),gleam,.18+.17*sin(PI*v))
          if(v===1)c=tint(shadow,0x783d36,.3)
          else if(v>.8)c=tint(c,0xfff5ce,.35)
          return [...skin(s,t,a,.0058*l*sin(PI*u)*(v===1?.19:v)),c]
        },0)
        for(let i=0;i<2;i++)ribbon(tint(side,i?gleam:shadow,.39),16,
          u=>skin(s,operculum(u)-.028-.047*u+.003*i,.51-1.5*u,.0061*l),()=>[.003*l,0,0])
        const lip=broadjaw?.165:.074
        const seam=u=>-.05-(broadjaw?.44:.15)*u+.021*sin(PI*u)
        ribbon(shadow,13,u=>skin(s,.0001+lip*u,seam(u),.003*l),u=>[0,.025*h*(1-.57*u),0])
        for(const j of [-1,1]){
          grid(null,12,4,(u,v)=>{
            const c=tint(tint(side,0xab7158,.24),j>0?gleam:belly,.32*sin(v*PI))
            return [...skin(s,.0001+lip*u,seam(u)+j*(.073+.37*v)*(1-u),.0043*l*(1-u)*sin(v*PI)),c]
          },0)
        }
        // Smaller, recessed irises on a sloping cheek, with a corneal dome.
        const [x,y,z]=skin(s,long?.083:k===30?.16:k===0?.137:.114,k===30?-.26:k===0?-.11:spiny?.43:.26)
        const e=min((silver?.030:spiny?.030:k===4||long?.021:.023)*l,h*.114)
        const iris=k===20?0xea432f:tint(silver?0xc4c9c1:0xc59c4e,side,.22)
        pearl(tint(dark,side,.36),x,y,z,e*1.18,e*1.12,e*.52,0,17)
        pearl(shadow,x,y,z+s*.19*e,e,e,e*.51,0,17)
        pearl(iris,x,y,z+s*.28*e,e*.88,e*.86,e*.54,0,17)
        pearl(0x091922,x+.025*e,y+.1*e,z+s*.57*e,e*.58,e*.6,e*.35,0,16)
        pearl(glint,x+.13*e,y+.38*e,z+s*.884*e,e*.137,e*.107,e*.095,0,8)
        pearl(tint(side,glint,.67),x-.14*e,y-.24*e,z+s*.88*e,e*.083,e*.055,e*.061,0,7)
        pearl(shadow,...skin(s,.057,.43),.0053*l,.013*h,.006*l,0,6)
        if(k===4||barbel||k===15||k===22)for(let j=0;j<(barbel||k===15?2:1);j++){
          grid(null,6,12,(u,v)=>{
            const r=.005*l*(1-.87*v)
            return [l*(.472-.024*v-(barbel?.36:.09)*v*v)+r*cos(tau*u),
              -h*(.049+(.246+j*.25)*sin(PI*v*.65)),
              s*w*(.09+.45*v+.27*j*v)+r*sin(tau*u),tint(dark,side,v*.62)]
          },0)
        }
      }
      // Corrugated paired fins and tail consist of alternating translucent-
      // coloured membrane and raised radial bones. Both windings are lit.
      function fan(shape,rays,color,joint=0){
        grid(null,rays*2,4,(u,v)=>{
          const [x,y,z]=shape(u,v)
          const ray=Math.round(2*u*rays)%2===0
          const base=tint(color,shadow,(ray?.36:.13)*(.76+.24*cos(tau*u)))
          const c=tint(base,ray?belly:gleam,(ray?.16:.38)*v)
          return [x,y,z+(ray?.0016:-.0016)*l*sin(PI*v),v===1?tint(c,shadow,.22):c]
        },0,joint)
      }
      for(const s of [1,-1]){
        fan((u,v)=>skin(s,(long?.195:.259)+.025*u+v*(.106+.106*sin(PI*u*.74)),
          -.297+.18*u-v*(.72-.415*u),w*(.006+.178*v*sin(u*PI*.88))),11,fin)
        if(!long)fan((u,v)=>{
          const t=(k===11?.368:.457)+.079*u
          return [l*(.49-.896*t-.093*v),lift(t)-depth(t)*.81-h*v*(.17+.086*sin(u*PI)),s*w*(.082+.21*u*v)]
        },7,fin)
      }
      function crest(x,len,high,dir,rays,saw=false){
        fan((u,v)=>{
          const t=x+u*len
          const fall=long?pow(sin(u*PI),.47):(.26+.74*(1-u)**2)*(.31+1.03*min(1,7*u))
          const edge=(saw?.24:.056)*cos(tau*u*rays)
          return [l*(.49-.896*t-v*(long?.037:.083)),lift(t)+dir*(depth(t)*.58+v*(depth(t)*.39+h*(.041+high*fall*(1+edge)))),.051*w*sin(PI*v)]
        },rays,tint(fin,dark,.34))
      }
      if(runner){
        // Scombrids have two separated dorsal fins and rows of finlets.
        crest(.285,.172,.44,1,9)
        crest(.567,.093,.34,1,6)
        for(const dir of [-1,1])for(let j=0;j<5;j++)crest(.67+j*.057,.026,.093,dir,3)
      }else if(k===19){
        crest(.248,.152,.33,1,9)
        crest(.62,.19,.115,1,7)
      }else{
        crest(long?.276:k===28?.293:.357,long?.66:spiny?.265:high?.403:.204,long?.31:spiny?.339:.243,1,spiny?10:15,spiny)
        if(spiny)crest(.637,.172,.27,1,8)
      }
      const fanAnal=k===11||k===32||k===31
      crest(long?.566:fanAnal?.506:runner?.561:.682,long?.365:fanAnal?.313:runner?.08:.149,long?.21:.19,-1,9)
      const pad=long||k===6||k===21||k===28||k===29
      fan((u,v)=>{
        const n=2*u-1
        const x=k===31?.548-.063*n*n:runner?.493+.232*pow(Math.abs(n),1.57):pad?.617-.09*n*n:k===7||k===23?.571+.044*n*n:.539+.15*pow(Math.abs(n),1.57)-.018*bump(Math.abs(n)-1,.08)
        const spread=k===31?.29*h:runner?.139*l:long?.50*h:max(.408*h,.121*l)
        return [-l*mix(.377,x,v),n*mix(h*.132,spread,v),w*.055*sin(PI*v)]
      },21,fin,1)
    }
    function shellfish(){
      const crab=k===14,prawn=k===12
      const shell=crab?0x4d4d33:prawn?0x789182:0x6e2b21
      const coral=crab?0x897453:prawn?0xb9c6b2:0xb74f38
      const joint=crab?0x39352d:prawn?0x476052:0x491f1b
      function rod(a,b,r,r2,c,bone=0){
        const dir=new T.Vector3(...b).sub(new T.Vector3(...a)).normalize()
        const n=new T.Vector3(0,1,0).cross(dir).normalize()
        const m=dir.clone().cross(n)
        grid(c,8,1,(u,v)=>a.map((q,i)=>mix(q,b[i],v)+mix(r,r2,v)*
          (n.getComponent(i)*cos(u*tau)+m.getComponent(i)*sin(u*tau))),-1,bone)
      }
      pearl(shell,.042,0,0,.31,.171,crab?.389:.158,0,20)
      grid(null,36,14,(u,v)=>{
        const a=tau*u,b=v*PI,r=sin(b),d=crab?.381:.152
        const freckle=.5+.5*sin(69*a+88*b+sin(17*b))
        return [.034+.297*r*cos(a),.04-.146*cos(b),d*r*sin(a),
          tint(shell,coral,(.244+.65*r)*(.5+.5*freckle))]
      })
      for(const s of [-1,1]){
        const eyeZ=crab?.185:.113
        pearl(shell,.254,.057,s*eyeZ,.071,.076,.046)
        pearl(ink,.291,.108,s*eyeZ,.027,.026,.028)
        pearl(glint,.307,.123,s*(eyeZ+.017),.005,.005,.006,0,7)
        for(let i=0;i<4;i++){
          const x=.152-i*.112
          const z=crab?.32:.12
          const a=[x,-.029,s*z*.82],b=[x*1.84,crab?.066:-.073,s*z*1.48],
            d=[x*2.09,-.097,s*(z*1.82-.012*i)],e=[x*2.48-.044,-.219,s*z*1.92]
          if(prawn){
            const end=[x*1.5+.21,-.247,s*.146]
            rod(a,b,.016,.013,shell)
            rod(b,d,.011,.008,coral)
            rod(d,end,.008,.002,joint)
            continue
          }
          rod(a,b,.037,.031,shell);rod(b,d,.029,.023,coral);rod(d,e,.023,.002,joint)
          pearl(joint,...b,.039,.039,.04,0,7)
        }
        if(crab)for(let i=0;i<5;i++){
          const a=.42+.21*i
          const start=[.035+.282*cos(a),.036,s*.347*sin(a)]
          rod(start,[start[0]+.018,.07,s*(.028+.393*sin(a))],.026,.002,shell)
        }
        if(!prawn){
          const a=[.155,.015,s*(crab?.31:.13)],b=[.213,-.024,s*(crab?.51:.31)],c=[.397,.023,s*(crab?.43:.29)]
          const claw=crab?1:0
          rod(a,b,.069,.058,joint,claw)
          rod(b,c,.05,.094,coral,claw)
          pearl(shell,...c,.144,.103,.096,claw)
          for(const jaw of [-1,1])grid(null,9,9,(u,v)=>{
            const r=.054*(1-.974*v),a=tau*u
            return [c[0]+.047+.18*v,c[1]+jaw*(.067+.008*sin(v*PI)-.058*v*v)+r*cos(a),
              c[2]-s*.056*v*v+r*sin(a),tint(coral,joint,v*v)]
          },1,claw)
          for(let i=0;i<5;i++)pearl(joint,c[0]-.074+.031*i,c[1]+.09,c[2]+s*.024,.01,.012,.01,claw,6)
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
        rod([.262,.112,0],[.454,.162,0],.038,.002,shell)
        for(let i=0;i<6;i++){
          const x=-.181-i*.074,y=.015-i*i*.008,z=.144-i*.011
          pearl(i%2?coral:shell,x,y,0,.094,z,z,1)
          pearl(joint,x-.016,y+.002,0,.021,z+.002,z+.002,1)
          if(i<4)for(const s of [-1,1]){
            rod([x,y-z*.69,s*.06],[x+.068,y-z-.056,s*.082],.014,.003,coral,1)
          }
        }
        for(let i=-1;i<=1;i++)pearl(coral,-.585,-.242,i*.079,.116,.036,.063,1)
      }
    }
    if(patterns[k])aquatic();else shellfish()
    const meshes=[]
    for(const {c,joint,pos,idx,rgb} of layers.values()){
      const g=new Geometry()
      g.setAttribute('position',new Attribute(pos,3));g.setIndex(idx)
      if(c===null)g.setAttribute('color',new Attribute(rgb,3))
      g.computeVertexNormals()
      if(!materials.has(c))materials.set(c,new T.MeshStandardMaterial({
        color:c??0xffffff,vertexColors:c===null,roughness:c===ink||c===glint?.16:.31,metalness:.105
      }))
      materials.get(c).userData.wet22=true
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
