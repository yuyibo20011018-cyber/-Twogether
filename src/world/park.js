export function registerPark(game){
  const tau=Math.PI*2,cream=0xffedc6,red=0xdc4947,teal=0x267877,gold=0xffbc3d,wood=0x8b4836
  const colors=[red,gold,teal,0xf18b79,0x599bbe,0x9974bb]
  const names=['彩云旋转木马','星空飞椅','弹珠星市','纸鸢风谷','森林鼓乐台','星灯水池']
  const card=()=>game.data.park9??={stamps:[],best:0}
  // Park paths connect the three older rides and three new pavilions. Keep the original save intact.
  const fairIds=['kite','drum','scoop']
  // ── Layout: one table drives walkable ground, queues, guide map and tests ──
  // x to the right, z negative is north. Arrival at (0,3.36), bus stop / exit at (0,4.84).
  // Station index = save index (0 carousel, 1 chairs, 2 pinball, 3 kite, 4 drum, 5 lantern).
  const HUB=[0,-14],GATE=[0,3.36],EXIT=[0,4.84]
  const STATIONS=[
    {id:'carousel',name:names[0],short:'木马',zone:'暖阳花园',at:[-12,-9.4],queue:[-6.9,-6.9],c:'#d94c45'},
    {id:'chairs',name:names[1],short:'飞椅',zone:'风帆观景台',at:[11.8,-9.4],queue:[6.9,-6.9],c:'#267877'},
    {id:'pinball',name:names[2],short:'弹珠',zone:'夜市街',at:[-4,-31.6],queue:[-4,-29.1],c:'#e0812f'},
    {id:'kite',name:names[3],short:'风筝',zone:'纸鸢草坡',at:[-19.8,-23.6],queue:[-16.4,-20.6],c:'#e9a23a'},
    {id:'drum',name:names[4],short:'鼓楼',zone:'松岩鼓楼',at:[15.6,-29.8],queue:[12.8,-25.6],c:'#b0412f'},
    {id:'lantern',name:names[5],short:'星灯',zone:'月牙湖',at:[22,-14.6],queue:[20.6,-14.6],c:'#3b8fb8'}
  ]
  // Walkable shapes. r: rect [x0,x1,z0,z1]; c: disc [x,z,r]; a: annulus [x,z,r0,r1]; s: polyline capsule [[pts],width].
  const WALK=[
    {k:'r',v:[-1.35,1.35,4.1,5.35],t:'exit'},
    {k:'r',v:[-3.3,3.3,.9,4.1],t:'gate'},
    {k:'r',v:[-2.4,2.4,-6,1],t:'street'},
    {k:'r',v:[-7.4,7.4,-8.6,-5.6],t:'plaza'},
    {k:'a',v:[HUB[0],HUB[1],4.4,6.9],t:'ring'},
    {k:'s',v:[[[0,-7.4],[0,-20.6]],1.8],t:'spoke'},
    {k:'s',v:[[[-6.6,-14],[6.6,-14]],1.8],t:'spoke'},
    {k:'s',v:[[[-6.4,-14.8],[-11.5,-16.4],[-16.4,-20.6]],2.2],t:'loop'},
    {k:'c',v:[-18.8,-22.6,4.1],t:'meadow'},
    {k:'s',v:[[[-16.4,-20.6],[-15.4,-25.6],[-10.6,-28.9]],2.2],t:'loop'},
    {k:'s',v:[[[-10.6,-28.9],[7,-28.9]],3],t:'market'},
    {k:'s',v:[[[0,-20.6],[0,-28]],2],t:'loop'},
    {k:'s',v:[[[7,-28.9],[10.2,-27.4],[12.8,-25.6]],2.2],t:'loop'},
    {k:'c',v:[12.8,-25.4,2.6],t:'clearing'},
    {k:'s',v:[[[12.8,-25.4],[16.4,-22.4],[17.2,-19]],2.2],t:'loop'},
    {k:'s',v:[[[17.2,-19],[17.2,-8]],2],t:'shore'},
    {k:'s',v:[[[17.2,-8],[16.8,-4.6],[12,-3.4],[8.2,-4.2],[7,-5.8]],2],t:'loop'},
    {k:'c',v:[17.8,-4.4,2.2],t:'deck'}
  ]
  // Over-water walk: boardwalk and the lantern platform. Only reachable from the shore promenade.
  const BRIDGE=[
    {k:'s',v:[[[18,-14.6],[20.4,-14.6]],1.4],t:'boardwalk'},
    {k:'c',v:[22,-14.6,1.9],t:'platform'}
  ]
  // Crescent lake (x,z). The west shore bends around the boardwalk.
  const LAKE=[[18.5,-21.4],[19.6,-23.4],[22.2,-24.4],[24.8,-22.8],[26.2,-18.6],[26.4,-13.4],[25.6,-8.6],[23.6,-6.2],[21,-6],[19.2,-7.2],[18.6,-9.4],[19.3,-11.6],[18.6,-13.4],[18.5,-16],[19.2,-18.4]]
  // Park outline used for the fence line, forests and the map silhouette.
  const OUTLINE=[[-5,6.4],[5,6.4],[9,1.2],[19.5,-.6],[27.5,-4.8],[29,-15],[28,-26],[21.5,-34.5],[10,-37.6],[-2,-38.2],[-14,-36.4],[-23.5,-31.5],[-27.4,-22],[-24,-12.5],[-19,-3.6],[-9.5,1.4]]
  const seg=(x,z,a,b,c,d)=>{
    const dx=c-a,dz=d-b,t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1)))
    return Math.hypot(x-a-dx*t,z-b-dz*t)
  }
  const inShape=(x,z,{k,v})=>{
    if(k==='r')return x>v[0]&&x<v[1]&&z>v[2]&&z<v[3]
    if(k==='c')return Math.hypot(x-v[0],z-v[1])<v[2]
    if(k==='a'){const r=Math.hypot(x-v[0],z-v[1]);return r>v[2]&&r<v[3]}
    const [pts,w]=v
    for(let i=1;i<pts.length;i++)if(seg(x,z,...pts[i-1],...pts[i])<w/2)return true
    return false
  }
  const inPoly=(x,z,poly)=>{
    let inside=false
    for(let i=0,j=poly.length-1;i<poly.length;j=i++){
      const [a,b]=poly[i],[c,d]=poly[j]
      if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)inside=!inside
    }
    return inside
  }
  const onWater=(x,z)=>inPoly(x,z,LAKE)
  const onBridge=(x,z)=>BRIDGE.some(s=>inShape(x,z,s))
  const onWalk=(x,z)=>WALK.some(s=>inShape(x,z,s))
  // Park outline, lake shore and bridge decks in one test. Furniture still goes through game.blocks.
  game.parkInside12=(x,z)=>onBridge(x,z)||onWalk(x,z)&&!onWater(x,z)
  game.parkLayout12={HUB,GATE,EXIT,STATIONS,WALK,BRIDGE,LAKE,OUTLINE,onWater,onBridge,onWalk}
  game.fairWin11=id=>{
    const book=card(),tickets=book.tickets11??=[]
    if(!fairIds.includes(id)||tickets.includes(id))return
    tickets.push(id)
    if(tickets.length===3){
      game.cash19(15,'风铃乐园 · 三馆护照')
      game.memory12('小波','风筝线绕住了鼓槌。那天我们在池边解了好久，连星灯也漂过来看。',3)
    }
    game.save()
  }
  // ── Guide map: drawn from the same layout table, projected straight from x,z ──
  const MAP={x0:-28,z0:-39,w:58,h:46,k:10}
  const px=x=>((x-MAP.x0)*MAP.k).toFixed(1),pz=z=>((z-MAP.z0)*MAP.k).toFixed(1)
  const pts=list=>list.map(([x,z])=>px(x)+' '+pz(z)).join(' L')
  function mapSvg(){
    const L=game.parkLayout12,trees=[]
    for(const [x,z,r] of game.parkTrees12||[])if(trees.length<260)trees.push('<circle cx="'+px(x)+'" cy="'+pz(z)+'" r="'+(r*MAP.k*.55).toFixed(1)+'"/>')
    const shape=s=>{
      const {k,v}=s
      if(k==='r')return '<rect x="'+px(v[0])+'" y="'+pz(v[2])+'" width="'+((v[1]-v[0])*MAP.k)+'" height="'+((v[3]-v[2])*MAP.k)+'" rx="6"/>'
      if(k==='c')return '<circle cx="'+px(v[0])+'" cy="'+pz(v[1])+'" r="'+v[2]*MAP.k+'"/>'
      if(k==='a')return '<circle cx="'+px(v[0])+'" cy="'+pz(v[1])+'" r="'+(v[2]+v[3])/2*MAP.k+'" fill="none" stroke-width="'+(v[3]-v[2])*MAP.k+'"/>'
      return '<path d="M'+pts(v[0])+'" fill="none" stroke-width="'+v[1]*MAP.k+'"/>'
    }
    const cat=game.cat.position
    return `<svg viewBox="0 0 ${MAP.w*MAP.k} ${MAP.h*MAP.k}" role="img" aria-label="风铃乐园导览图">
    <defs><radialGradient id="lake12" cx=".45" cy=".45"><stop offset="0" stop-color="#8fd3e0"/><stop offset="1" stop-color="#4fa4c4"/></radialGradient></defs>
    <rect width="100%" height="100%" fill="#bcd99a"/>
    <path d="M${pts(L.OUTLINE)}Z" fill="#cfe5a6" stroke="#7aa064" stroke-width="5"/>
    <g fill="#5f9a62" opacity=".85">${trees.join('')}</g>
    <path d="M${px(-26)} ${pz(-30.5)}Q${px(-21)} ${pz(-36)} ${px(-14)} ${pz(-31.5)}Q${px(-19)} ${pz(-27)} ${px(-26)} ${pz(-30.5)}Z" fill="#f4d37a" opacity=".8"/>
    <path d="M${px(16.5)} ${pz(-33.5)}Q${px(21)} ${pz(-33)} ${px(23)} ${pz(-27)}L${px(19.5)} ${pz(-26.2)}Q${px(18.5)} ${pz(-30.5)} ${px(16.5)} ${pz(-31)}Z" fill="#b08a6a"/>
    <path d="M${pts(L.LAKE)}Z" fill="url(#lake12)" stroke="#e9f6f0" stroke-width="4"/>
    <g stroke="#f7e3b4" fill="#f7e3b4" stroke-linecap="round" stroke-linejoin="round">${L.WALK.filter(s=>s.t!=='exit').map(shape).join('')}</g>
    <g stroke="#c89a63" fill="#d7ae78" stroke-linecap="round">${L.BRIDGE.map(shape).join('')}</g>
    <g fill="#e98c74"><circle cx="${px(HUB[0])}" cy="${pz(HUB[1])}" r="38" fill="#f2c9a5"/>${[0,1,2,3].map(i=>'<ellipse cx="'+px(HUB[0]+2.4*Math.cos(i*tau/4+.785))+'" cy="'+pz(HUB[1]+2.4*Math.sin(i*tau/4+.785))+'" rx="12" ry="8" transform="rotate('+(i*90+45)+' '+px(HUB[0]+2.4*Math.cos(i*tau/4+.785))+' '+pz(HUB[1]+2.4*Math.sin(i*tau/4+.785))+')"/>').join('')}</g>
    <g transform="translate(${px(HUB[0])} ${pz(HUB[1])})"><path d="M-11 9V-14L0 -32L11 -14V9Z" fill="#fff4d6" stroke="#9a5a37" stroke-width="3"/><circle cy="-12" r="6" fill="#ffd772" stroke="#9a5a37" stroke-width="2"/><path d="M0 -32V-40M-4 -36H4" stroke="#9a5a37" stroke-width="3"/></g>
    <g fill="#e9b07c" stroke="#9a5a37" stroke-width="2">${[-1,1].map(s=>[0,1,2,3].map(j=>'<rect x="'+px(s>0?2.6:-6.4)+'" y="'+pz(-5.2+j*2.05)+'" width="'+3.8*MAP.k+'" height="'+1.9*MAP.k+'" rx="3"/>').join('')).join('')}</g>
    <g fill="#8b5d47">${[-8,-4,0,4].map((x,i)=>'<rect x="'+px(x-1.6)+'" y="'+pz(-33)+'" width="'+3.2*MAP.k+'" height="'+1.8*MAP.k+'" rx="3" fill="'+['#c35a4a','#e3a13d','#3f8a7c','#7a62a6'][i]+'"/>').join('')}<path d="M${px(-3.4)} ${pz(-34.2)}Q${px(-1)} ${pz(-37.6)} ${px(1.4)} ${pz(-34.2)}Z" fill="#6b4a6e"/></g>
    <g fill="#295b50" font-size="15" font-weight="700" text-anchor="middle" paint-order="stroke" stroke="#fffbe9" stroke-width="4">
    <text x="${px(0)}" y="${pz(5.2)}">入口 · 风铃街</text><text x="${px(0)}" y="${pz(-26)}">夜市街</text><text x="${px(21.8)}" y="${pz(-20)}">月牙湖</text><text x="${px(-21)}" y="${pz(-28.6)}">纸鸢草坡</text><text x="${px(-10)}" y="${pz(-3.4)}">暖阳花园</text><text x="${px(14)}" y="${pz(-1.6)}">风帆观景台</text><text x="${px(0)}" y="${pz(-9.6)}">钟塔花园</text></g>
    <circle cx="${px(cat.x)}" cy="${pz(cat.z)}" r="10" fill="#ec5739" stroke="white" stroke-width="4"/>
    </svg>`
  }
  function guide(visit){
    const book=card(),tickets=book.tickets11||[]
    game.show('风铃乐园 · 游园图','经典章 '+book.stamps.length+'/3　新馆章 '+tickets.length+'/3　每套奖 15 金币',[])
    const map=document.createElement('div')
    map.id='windMap11'
    map.innerHTML=`<style>
    dialog:has(#windMap11){width:min(640px,96vw);padding:12px}
    dialog:has(#windMap11) section{padding:5px;max-width:none}
    dialog:has(#windMap11) section h2{margin:5px;font-size:20px}
    dialog:has(#windMap11) p{font-size:14px;margin:6px}
    #windMap11 .map{position:relative;aspect-ratio:${MAP.w}/${MAP.h};overflow:hidden;border-radius:20px;margin:8px auto;max-height:52dvh}
    #windMap11 svg{display:block;position:absolute;inset:0;width:100%;height:100%}
    #windMap11 .map button{position:absolute;translate:-50% -50%;margin:0;padding:3px 7px 3px 3px;min-height:0;border-radius:99px;font-size:clamp(10px,2.6vw,13px);line-height:1.2;white-space:nowrap;background:#fffbed;color:#244c42;box-shadow:0 2px 0 #55412d42;display:flex;align-items:center;gap:3px}
    #windMap11 .map button b{display:inline-grid;place-items:center;width:1.55em;height:1.55em;border-radius:50%;color:white;font-size:.95em}
    #windMap11 .map button.won{background:#226458;color:white}
    #windMap11 .list{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:6px 0}
    #windMap11 .list button{margin:0;padding:7px 4px;font-size:clamp(11px,3vw,14px);background:#fffbed;color:#244c42;box-shadow:0 2px 0 #55412d42}
    #windMap11 .list button.won{background:#226458;color:white}
    @media(max-width:480px){#windMap11 .map button span{display:none}#windMap11 .map button{padding:3px}#windMap11 .list{grid-template-columns:repeat(2,1fr)}}
    </style><div class="map">${mapSvg()}</div><div class="list"></div>`
    game.$('section').append(map)
    STATIONS.forEach((s,i)=>{
      const won=i<3?book.stamps.includes(i):tickets.includes(fairIds[i-3])
      const [x,z]=s.queue
      const pin=document.createElement('button')
      pin.className=won?'won':'';pin.setAttribute('aria-label',s.name)
      pin.innerHTML='<b style="background:'+s.c+'">'+(won?'✓':i+1)+'</b><span>'+s.short+'</span>'
      pin.style.left=((x-MAP.x0)/MAP.w*100)+'%';pin.style.top=((z-MAP.z0)/MAP.h*100)+'%'
      pin.onclick=()=>{game.ding();game.dialog.close();visit(i)}
      map.querySelector('.map').append(pin)
      const row=document.createElement('button')
      row.className=won?'won':'';row.textContent=(won?'✓ ':(i+1)+' · ')+s.name
      row.onclick=pin.onclick
      map.querySelector('.list').append(row)
    })
    game.btn('section','乘车回小区',()=>{game.dialog.close();game.move(...EXIT,()=>game.leave7())})
    game.btn('section','弹珠纪录 '+book.best+' 球 · 再战',()=>{game.dialog.close();visit(2)},'action')
  }
  function stamp(i){
    const book=card()
    if(!book.stamps.includes(i)){
      book.stamps.push(i)
      if(book.stamps.length===3){
        game.memory12('小波','西郊的最后一枚印章，盖成了一只猫爪。',3)
        game.cash19(15,'西郊乐园集齐三枚章')
      }
    }
    game.save()
    game.parkWin9?.(i)
    return '乐园印章 '+book.stamps.length+' / 3'
  }
  // The ball takes 420 ms to reach the moving goal. Predict its course.
  function challenge(){
    game.show('弹珠星市','提前瞄准！小球从正中飞出，落进移动的篮子就得分。五球中三球得印章。',[])
    const field=document.createElement('div'),goal=document.createElement('div'),ball=document.createElement('div')
    field.style.cssText='width:100%;height:clamp(95px,23vh,200px);position:relative;border-radius:18px;overflow:hidden;margin:8px auto;background:radial-gradient(circle,#fff3a9 1px,transparent 2px) 0 0/39px 33px,linear-gradient(#243e68,#588c9f)'
    goal.style.cssText='position:absolute;top:20%;width:30%;height:19%;border-radius:5px 5px 22px 22px;border-top:6px solid #ffdd88;background:repeating-linear-gradient(65deg,#dd6048 0 10px,#fff0ba 10px 18px);transform:translateX(-50%)'
    ball.style.cssText='position:absolute;top:86%;left:50%;width:20px;height:20px;border-radius:50%;background:radial-gradient(circle at 30% 26%,white,#ffc342 28%,#dd6339);transform:translate(-50%,-50%)'
    field.append(goal,ball);game.$('section').append(field)
    let n=0,score=0,fire=null,origin=performance.now()
    const press=game.btn('section','投球 · 还剩 5 球',()=>{
      if(fire===null){fire=performance.now();press.disabled=true}
    },'action')
    const tick=()=>{
      if(!field.isConnected||!game.dialog.open)return
      const now=performance.now(),target=t=>50+34*Math.sin((t-origin)*(.0025+n*.00027))
      goal.style.left=target(now)+'%'
      if(fire!==null){
        const t=Math.min(1,(now-fire)/420)
        ball.style.top=(86-68*t-19*Math.sin(Math.PI*t))+'%'
        if(t>=1){
          const hit=Math.abs(target(fire+420)-50)<=15
          score+=+hit;n++;fire=null;ball.style.top='86%'
          game.ding(hit?990:288)
          press.disabled=false;press.textContent=(hit?'命中！':'差一点！')+' '+score+' 分 · 再投 '+(5-n)+' 球'
          if(n===5){
            const book=card()
            book.best=Math.max(score,book.best)
            const win=score>=3,first=win&&book.day!==game.day()
            if(first){book.day=game.day();game.cash19(8,'弹珠星市首胜')}
            game.save();game.dialog.close()
            game.show('进了 '+score+' 球 · 最佳 '+book.best+' 球',win?stamp(2)+(first?'　今天首胜 +8 金币':''):'等篮子从边缘往中间折返时再出手试试。',[['再投五球',challenge],['集章卡',game.parkGuide9],['继续逛',()=>{}]])
            return
          }
        }
      }
      requestAnimationFrame(tick)
    }
    tick()
  }
  game.buildPark9=()=>{
    const {box:b,egg:e,cyl:d,block,twig,v,hoop}=game
    const P=game.parkLayout12,night=game.night,dusk=game.phase===2
    const sky=game.scene.children.find(o=>o.isHemisphereLight)
    // Daytime keeps the warm park light; dusk and night keep the global time-of-day light and add lamps.
    if(!night){
      sky.intensity=dusk?1.5:1.94;sky.color.setHex(dusk?0xffd9b8:0xfff3cf);sky.groundColor.setHex(0xffd0b1)
      game.sun.color.setHex(dusk?0xffbd85:0xffe6bf);game.sun.intensity=dusk?1.45:1.71
    }
    const lampHead=(x,y,z,s=1)=>{
      const o=e(night||dusk?0xfff1c4:cream,x,y,z,.36*s,.36*s,.36*s)
      if(night||dusk)o.material=game.glow20
      return o
    }
    const hash=(x,z)=>{const s=Math.sin(x*127.1+z*311.7)*43758.5453;return s-Math.floor(s)}
    const season=game.season??1
    // ── Zone: ground, paths and the park edge ──
    function zoneGround(){
      b(0x86ba6f,0,-.17,-16,96,.29,84)
      b(0x9ccc7c,0,-.155,-16,58,.27,48)
      const pave={exit:0xf3dcb0,gate:0xf6e0b5,street:0xf1d4a2,plaza:0xf5dfb3,ring:0xefcc9a,spoke:0xf7e5c2,loop:0xf0d2a0,meadow:0xa8d47a,market:0xe6bf8e,clearing:0xdcc49f,shore:0xead5ad,deck:0xc9935c}
      P.WALK.forEach((s,n)=>{
        const c=pave[s.t]??0xf0d2a0,y=.006+n*.0012,curb=s.t!=='meadow'&&s.t!=='deck'
        if(s.k==='r'){const [x0,x1,z0,z1]=s.v;b(c,(x0+x1)/2,y,(z0+z1)/2,x1-x0,.02,z1-z0)}
        else if(s.k==='c'){if(curb)d(0xd2a874,s.v[0],y-.003,s.v[1],s.v[2]*2+.3,.02);d(c,s.v[0],y,s.v[1],s.v[2]*2,.02)}
        else if(s.k==='a'){d(0xd2a874,s.v[0],y-.003,s.v[1],s.v[3]*2+.3,.02);d(c,s.v[0],y,s.v[1],s.v[3]*2,.02)}
        else{
          const [pts,w]=s.v
          for(let i=1;i<pts.length;i++){
            const [a,c0]=pts[i-1],[x,z]=pts[i],len=Math.hypot(x-a,z-c0),ry=Math.atan2(x-a,z-c0)
            if(curb)b(0xd2a874,(a+x)/2,y-.003,(c0+z)/2,w+.3,.02,len,0,0,ry)
            b(c,(a+x)/2,y,(c0+z)/2,w,.02,len,0,0,ry)
            // inlaid wind-chime dots every 1.6 m keep the path direction readable
            if(s.t!=='market')for(let t=.8;t<len;t+=1.6)d(0xfff5dc,a+(x-a)*t/len,y+.006,c0+(z-c0)*t/len,.26,.012)
          }
          for(const [x,z] of pts){if(curb)d(0xd2a874,x,y-.003,z,w+.3,.02);d(c,x,y,z,w,.02)}
        }
      })
      // stone curb segments along the park fence line
      for(let i=0;i<P.OUTLINE.length;i++){
        const [a,c0]=P.OUTLINE[i],[x,z]=P.OUTLINE[(i+1)%P.OUTLINE.length],len=Math.hypot(x-a,z-c0)
        if(c0>2&&z>2)continue
        b(0xa98f6c,(a+x)/2,.3,(c0+z)/2,.35,.6,len,0,0,Math.atan2(x-a,z-c0))
      }
      b(teal,0,.037,4,2.6,.056,1.75)
    }
    // ── Zone: crescent lake, boardwalk, lantern platform and the viewing deck ──
    function zoneLake(){
      const shape=new game.T.Shape()
      P.LAKE.forEach(([x,z],i)=>i?shape.lineTo(x,-z):shape.moveTo(x,-z))
      const g=game.geo.lake12??=new game.T.ExtrudeGeometry(shape,{depth:.05,bevelEnabled:false,curveSegments:2})
      const water=game.mesh(g,0x58b3c8,0,.012,0,1,1,1)
      water.rotation.x=-Math.PI/2
      water.material=new game.T.MeshStandardMaterial({color:night?0x2d5b7c:0x5ab7cb,roughness:.18,metalness:.08,emissive:night?0x0b2240:0x000000})
      water.receiveShadow=true;water.castShadow=false;water.userData.dynamic=true
      // shore stones and reeds trace the polygon
      for(let i=0;i<P.LAKE.length;i++){
        const [a,c0]=P.LAKE[i],[x,z]=P.LAKE[(i+1)%P.LAKE.length],len=Math.hypot(x-a,z-c0)
        for(let t=0;t<len;t+=.62){
          const u=a+(x-a)*t/len,w=c0+(z-c0)*t/len,r=hash(u,w)
          if(P.onBridge(u,w))continue
          e([0xb9ab92,0xd2c3a4,0x9c917f][Math.floor(r*3)],u,.05,w,.55+r*.35,.24+r*.12,.5+r*.3)
          if(r>.72)for(let j=0;j<3;j++)d(0x6f9a52,u+.15*Math.cos(j*2),.45,w+.15*Math.sin(j*2),.04,.8+j*.12)
        }
      }
      // lily pads and floating star lanterns (they bob after dark)
      const floats=[]
      for(let k=0;k<26;k++){
        const x=19+hash(k,1)*6.6,z=-23+hash(k,2)*16.4
        if(!P.onWater(x,z)||P.onBridge(x,z)||Math.hypot(x-22,z+14.6)<2.4)continue
        if(k%3){d(0x5f9b56,x,.07,z,.7,.02);if(k%5===1)e(0xffb4c8,x+.12,.12,z,.18,.12,.18)}
        else{const o=e(night?0xffe08a:0xfff0bd,x,.2,z,.34,.3,.34);if(night||dusk)o.material=game.glow20;o.userData.dynamic=true;floats.push([o,k])}
      }
      game.motions.push(()=>{for(const [o,k] of floats)o.position.y=.2+.05*Math.sin(game.clock*1.3+k)})
      // boardwalk planks and rope rail
      for(let x=18.05;x<=20.5;x+=.3)b(0xb07a4a,x,.13,-14.6,.26,.07,1.4)
      for(const s of [-1,1]){
        for(let x=18;x<=20.6;x+=.86){d(0x7a4b2e,x,.38,-14.6+s*.72,.1,.75);e(gold,x,.78,-14.6+s*.72,.12,.12,.12)}
        b(0xd9b98a,19.3,.68,-14.6+s*.72,2.6,.04,.04)
      }
      // octagonal lantern platform
      d(0xa9744a,22,.12,-14.6,4,.12);d(0xc18b58,22,.19,-14.6,3.7,.04)
      for(let j=0;j<16;j++){
        const a=j*tau/16;if(Math.abs(Math.cos(a)+1)<.25)continue
        d(0x7a4b2e,22+1.86*Math.cos(a),.45,-14.6+1.86*Math.sin(a),.1,.6)
        e(night||dusk?0xffe7a6:gold,22+1.86*Math.cos(a),.8,-14.6+1.86*Math.sin(a),.16,.16,.16)
      }
      // viewing deck over the south bay, with a coin telescope
      d(0x9b6a43,17.8,.1,-4.4,4.5,.18);d(0xc9935c,17.8,.2,-4.4,4.3,.04)
      for(let j=0;j<20;j++){const a=j*tau/20;if(Math.sin(a)>.55&&Math.cos(a)<.2)continue;d(cream,17.8+2.15*Math.cos(a),.55,-4.4+2.15*Math.sin(a),.08,.7)}
      hoop(cream,17.8,.9,-4.4,2.15,.04)
      d(0x3c5960,19,.62,-5.2,.12,.84);b(0x3c5960,19,1.1,-5.35,.22,.22,.6,.05,0,.4);block(19,-5.2,.5,.5)
    }
    // ── Zone: entrance arch and the narrow shop street ──
    function zoneEntry(){
      // arch over the street end with a chime crest
      for(const s of [-1,1]){
        b(0xe9d2ad,s*2.95,1.6,1.2,.7,3.2,.7,.06);b(0xc9774f,s*2.95,3.3,1.2,.9,.3,.9,.05)
        e(0x2f7470,s*2.95,3.7,1.2,.62,.8,.62);block(s*2.95,1.2,.7,.7)
      }
      b(0x2f7470,0,3.75,1.2,6.4,.5,.38,.08);b(cream,0,3.75,1.42,5.6,.34,.04)
      for(let j=-3;j<=3;j++){twig(v(j*.7,3.5,1.25),v(j*.7,3.05-.08*Math.abs(j),1.25),.012,gold);d(j%2?gold:0xffe39a,j*.7,2.96-.08*Math.abs(j),1.25,.09,.28)}
      e(gold,0,4.25,1.2,.7,.7,.25)
      const facades=[[0xf3b39a,0x9a4a3c],[0x9fd1c4,0x2f6f69],[0xf6d98f,0xa2632b],[0xc6b3e0,0x5d4a86]]
      for(const s of [-1,1])for(let j=0;j<4;j++){
        const z=-.15-j*1.8,[wall,trim]=facades[(j+(s>0?2:0))%4],h=3.6+((j+s)%3)*.55,x=s*4.5,fx=s*2.62
        b(wall,x,h/2,z,3.8,h,1.72,.04)
        b(trim,x,h+.12,z,3.95,.24,1.82,.04)
        // roof: alternating gable, dome and stepped crowns
        if(j%3===0){for(const k of [-1,1])b(trim,x,h+.5,z+k*.42,3.9,.1,1.08).rotation.x=k*.62;b(wall,x,h+.35,z,3.7,.5,.6)}
        else if(j%3===1)e(trim,x,h+.24,z,2.4,1.1,1.5)
        else for(let q=0;q<3;q++)b(trim,x,h+.3+q*.28,z,3.2-q*.9,.28,1.5-q*.35)
        // shop front: door, two display windows, striped awning and a hanging sign
        b(0x4a3a35,fx,.85,z,.08,1.7,.62)
        for(const k of [-1,1]){b(0xbfe6ee,fx,1.05,z+k*.55,.06,1.05,.42);b(cream,fx,1.6,z+k*.55,.09,.08,.5)}
        for(let q=0;q<4;q++)b(q%2?cream:trim,s*2.42,2.15,z-.63+q*.42,.5,.06,.42,0,s*.42)
        b(cream,fx,2.75,z,.06,.42,1.2,.03)
        for(let q=0;q<2;q++)b(0xbfe6ee,fx,h-.85,z+(q?.4:-.4),.05,.6,.36)
        twig(v(fx,3.1,z+.8),v(s*2.05,3.1,z+.8),.02,0x5a3a2a)
        e(trim,s*2.05,2.8,z+.8,.42,.42,.1)
      }
      for(const s of [-1,1])block(s*4.5,-2.85,3.6,7.4)
      // lamps sit on the shop frontage line, inside the shop collision strip
      for(let j=0;j<4;j++)for(const s of [-1,1]){const z=.7-j*1.8;d(0x37504f,s*2.55,1.35,z,.09,2.7);lampHead(s*2.55,2.78,z)}
    }
    // ── Zone: petal roundabout and the openwork wind-chime clock tower ──
    function zoneHub(){
      const [hx,hz]=HUB
      d(0x9fcf7c,hx,.03,hz,8.8,.04)
      // four petal beds between the spokes
      for(let q=0;q<4;q++){
        const a=q*tau/4+tau/8,cx=hx+2.75*Math.cos(a),cz=hz+2.75*Math.sin(a)
        e(0x6c9f57,cx,.05,cz,2.6,.3,1.5,0,-a)
        for(let j=0;j<14;j++){const r=hash(q,j),u=cx+(r-.5)*2,w=cz+(hash(j,q)-.5)*1.1;e([0xff8fa3,0xffd36a,0xffffff,0xc79bf0][(q+j)%4],u,.28,w,.26,.22,.26)}
        // low clipped hedge along the ring's inner edge, open at the spokes
        for(let t=-.55;t<=.55;t+=.11){const b2=a+t;e(0x4f8a4e,hx+4.15*Math.cos(b2),.25,hz+4.15*Math.sin(b2),.62,.5,.62)}
      }
      // tower: four piers leave a walk-through cross under the arches
      const tower=game.group(),parts=[]
      const T0=game.holder;game.holder=tower
      const stone=0xf4e4c6,roof=0x3f8f86,trim=0xc0704a
      for(const sx of [-1,1])for(const sz of [-1,1]){
        b(stone,hx+sx*1.4,1.6,hz+sz*1.4,.75,3.2,.75,.06)
        b(trim,hx+sx*1.4,.18,hz+sz*1.4,.95,.36,.95,.04)
        block(hx+sx*1.4,hz+sz*1.4,.75,.75)
      }
      for(const [w,dd] of [[3.6,.5],[.5,3.6]])for(const s of [-1,1])b(stone,hx+(w<1?s*1.4:0),3.45,hz+(w<1?0:s*1.4),w<1?.5:3.55,.5,w<1?3.55:.5,.05)
      for(const s of [-1,1]){e(stone,hx,3.15,hz+s*1.4,1.9,.7,.5);e(stone,hx+s*1.4,3.15,hz,.5,.7,1.9)}
      b(trim,hx,3.78,hz,3.9,.18,3.9,.04)
      // openwork chime chamber
      for(const sx of [-1,1])for(const sz of [-1,1])d(stone,hx+sx*1.2,5.5,hz+sz*1.2,.28,3.4)
      b(trim,hx,7.25,hz,3.1,.22,3.1,.04)
      const chimes=[]
      for(let j=0;j<12;j++){
        const a=j*tau/12,x=hx+.85*Math.cos(a),z=hz+.85*Math.sin(a)
        const c=game.group(tower);c.position.set(x,6.95,z)
        const P0=game.holder;game.holder=c
        d(gold,0,-.55-(j%3)*.18,0,.07,1.1+(j%3)*.36);e(0xfff1c4,0,-1.2-(j%3)*.36,0,.12,.12,.12)
        game.holder=P0;chimes.push(c)
      }
      d(gold,hx,6.4,hz,.9,.08);e(0x8fd3e0,hx,5.6,hz,.55,.75,.55)
      // clock stage and faces
      b(stone,hx,8.2,hz,2.7,1.9,2.7,.06)
      const faces=[]
      for(let q=0;q<4;q++){
        const a=q*tau/4,x=hx+1.37*Math.sin(a),z=hz+1.37*Math.cos(a)
        const face=d(night||dusk?0xfff3cf:0xfffaf0,x,8.25,z,1.35,.06)
        face.rotation.x=Math.PI/2;face.rotation.z=a;if(night||dusk)face.material=game.glow20
        hoop(trim,x,8.25,z,.7,.05).rotation.set(0,a,0)
        const hands=game.group(tower);hands.position.set(x+.05*Math.sin(a),8.25,z+.05*Math.cos(a));hands.rotation.y=a
        const P0=game.holder;game.holder=hands
        b(0x3a2a24,0,.22,0,.06,.44,.02);const m=b(0x3a2a24,0,.3,0,.04,.6,.02)
        game.holder=P0;faces.push([hands.children[0],m])
      }
      // copper roof, cat-ear dormers and a wind-vane cat
      const pyr=game.geo.pyr12??=new game.T.ConeGeometry(1,1,4,1)
      const r1=game.mesh(pyr,roof,hx,10.05,hz,2.25,1.9,2.25);r1.rotation.y=tau/8
      for(const s of [-1,1]){b(roof,hx+s*.7,9.45,hz+1.2,.36,.5,.12,0,s*.4);b(roof,hx+s*.7,9.45,hz-1.2,.36,.5,.12,0,s*.4)}
      d(gold,hx,11.4,hz,.07,1.1);e(gold,hx,11.05,hz,.22,.22,.22)
      const vane=game.group(tower);vane.position.set(hx,11.85,hz)
      {const P0=game.holder;game.holder=vane;e(0x2c3a3a,.1,0,0,.5,.26,.18);e(0x2c3a3a,-.2,.14,0,.22,.22,.2);b(0x2c3a3a,.42,.1,0,.06,.3,.04,0,.5);game.holder=P0}
      game.holder=T0
      let chimeAt=-9
      game.motions.push(()=>{
        const t=game.clock,p=game.cat.position
        for(let j=0;j<chimes.length;j++)chimes[j].rotation.z=.18*Math.sin(t*1.7+j*.9)
        vane.rotation.y=.6*Math.sin(t*.23)
        const now=new Date(),mm=now.getMinutes(),hh=now.getHours()%12+mm/60
        for(const [h,m] of faces){h.rotation.z=-hh*tau/12;m.rotation.z=-mm*tau/60}
        // passing by the tower rings the chimes
        if(Math.hypot(p.x-hx,p.z-hz)<5.2&&t-chimeAt>7){chimeAt=t;[784,988,1175].forEach((f,i)=>setTimeout(()=>game.ding(f),180*i))}
        // keep Lion visible: fade the upper tower while the cat is behind it
        const dx=hx-p.x,dz=hz-p.z,along=dx*Math.sin(game.rot)+dz*Math.cos(game.rot)
        const across=dx*Math.cos(game.rot)-dz*Math.sin(game.rot)
        const hide=along>0&&along*Math.tan(game.tilt)<12.5&&Math.abs(across)<2.6
        for(const o of tower.children)if(o.position.y>3.9||o.isGroup)o.visible=!hide
      })
    }
    // ── Zone: north night-market street with the little theatre ──
    function zoneMarket(){
      const stalls=[[-9,0xc35a4a,'糖'],[1.6,0x3f8a7c,'茶'],[5,0x7a62a6,'灯']]
      for(const [x,c] of stalls){
        b(0x8b5d47,x,.55,-31.5,2.6,1.1,1.2,.05);b(cream,x,1.13,-31.5,2.7,.08,1.3)
        for(const s of [-1,1])d(0x5a3a2a,x+s*1.2,1.6,-31.1,.08,3.2)
        for(let q=0;q<6;q++)b(q%2?cream:c,x-1.12+q*.45,3.15,-31.4,.45,.07,1.5,0,0).rotation.x=.25
        b(c,x,1.9,-32.05,2.6,1.6,.12)
        for(let q=0;q<3;q++)e([gold,0xff8a6a,cream][q],x-.7+q*.7,1.32,-31.4,.3,.3,.3)
        block(x,-31.6,2.7,1.4)
      }
      // little theatre: proscenium arch, dome and pennants, far enough north not to hide the street
      const tx=-.6,tz=-35.6
      b(0xe8c9a2,tx,2.4,tz,7.4,4.8,3.4,.08);b(0x6b4a6e,tx,5.2,tz,7.8,.8,3.6,.06)
      e(0x6b4a6e,tx,5.6,tz,4.6,3.4,3)
      b(0x9b3c3c,tx,1.7,tz+1.72,3.2,2.7,.08);e(0x9b3c3c,tx,3.05,tz+1.72,3.2,1.2,.1)
      for(const s of [-1,1]){d(cream,tx+s*2.2,2.2,tz+1.8,.4,4.4);e(gold,tx+s*2.2,4.5,tz+1.8,.5,.5,.5)}
      for(let j=-3;j<=3;j++){d(0x5a3a2a,tx+j*1.1,7.2-Math.abs(j)*.35,tz,.04,.9);b(colors[(j+3)%6],tx+j*1.1+.18,7.45-Math.abs(j)*.35,tz,.36,.24,.02)}
      block(tx,tz,7.6,3.6)
      // string lights across the street
      for(let x=-10;x<=7;x+=3.4){
        for(const z of [-27.05,-30.75])d(0x37504f,x,1.6,z,.08,3.2)
        for(let j=0;j<=8;j++){const z=-27.05-j*.4625,y=3.05-.35*Math.sin(Math.PI*j/8);const o=e(j%2?0xffd27a:0xff9b7a,x,y,z,.14,.18,.14);if(night||dusk)o.material=game.glow20}
        b(0x4d3a33,x,2.86,-28.9,.02,.02,3.7)
      }
    }
    // ── Zone: north-west kite meadow and the ridge of pennants ──
    function zoneKite(){
      // rolling hill behind the meadow
      e(0x8cc56d,-22.6,-1.2,-29.5,13,6.4,8.4);e(0x9ed27a,-26.4,-1.6,-23,8,5.4,12)
      for(let j=0;j<13;j++){
        const a=j/12,x=-27.5+a*10.5,z=-26.4-3.2*Math.sin(a*Math.PI),y=1.2+1.6*Math.sin(a*Math.PI)
        d(0x6a4a33,x,y+.9,z,.07,1.8)
        if(j<12){const nx=-27.5+(j+1)/12*10.5,nz=-26.4-3.2*Math.sin((j+1)/12*Math.PI),ny=1.2+1.6*Math.sin((j+1)/12*Math.PI)
          twig(v(x,y+1.75,z),v(nx,ny+1.75,nz),.012,cream)
          for(let q=1;q<4;q++){const u=q/4;b(colors[(j+q)%6],x+(nx-x)*u,y+1.55+(ny-y)*u,z+(nz-z)*u,.28,.36,.02,0,0,Math.atan2(nx-x,nz-z)+Math.PI/2)}}
      }
    }
    // ── Zone: north-east pines, rock wall and stepping stones to the drum tower ──
    function zoneDrum(){
      const rocks=[[18.6,-33.2,3.4,4.2],[20.6,-30,2.6,5.4],[21.4,-26.2,2.4,3.8],[17,-34.6,3,3.2],[13.2,-34,2.6,2.6]]
      for(const [x,z,w,h] of rocks){
        b(0x9b8a76,x,h/2,z,w,h,w*.9,.25,0,hash(x,z)*1.2)
        b(0xb7a58d,x-.3,h*.7,z+.3,w*.7,h*.4,w*.6,.2,0,hash(z,x))
        e(0x5f8f5a,x,h+.2,z,w*.8,.6,w*.7)
      }
      for(let j=0;j<5;j++)d(0xcdbb9b,12.8+j*.55,.03,-27.4-j*.4,.6,.04)
    }
    zoneGround();zoneLake();zoneEntry();zoneHub();zoneMarket();zoneKite();zoneDrum()
    // Visitors can board a moving mount. Wake restores the unobstructed queue point on any interruption.
    let ride=null
    function start(i){
      if(ride)return
      const p=game.cat.position
      game.returnSpot=[p.x,p.z];game.action='ride9';game.end=game.clock+12
      ride={i,start:game.clock}
      game.speak('坐稳啦！移动即可下车。',1.4)
    }
    const visit=i=>{
      const [x,z]=STATIONS[i].queue
      game.move(x,z,()=>{
        if(game.shop7!=='park'||Math.hypot(game.cat.position.x-x,game.cat.position.z-z)>.55)return
        if(i===2)return challenge()
        if(i>2)return game.playFair11(fairIds[i-3])
        game.show(names[i],i?'风从湖那边吹过来。想不想试试飞到树梢的感觉？':'挑一匹白色小马，跟着铃声转一圈。',[[i?'系好安全带':'坐上木马',()=>start(i)],['再逛逛',()=>{}]])
      })
    }
    game.parkGuide9=()=>guide(visit)
    const pavilion=(i,w,h,make)=>{
      const [x,z]=STATIONS[i].at,[a,c]=STATIONS[i].queue,run=()=>visit(i)
      block(x,z,w,h)
      game.batch(game.tag(a,c,run,make))
      game.mark(names[i],a,1.5,c-.4,run,13)
      hoop(gold,a,.058,c,.64,.043)
    }
    // kite stand at the meadow's top edge; real kites fly above on long strings
    pavilion(3,2.6,1.6,()=>{
      const [x,z]=STATIONS[3].at
      b(0x9c6a43,x,.5,z,2.6,1,1.6,.06);b(cream,x,1.04,z,2.7,.08,1.7)
      for(const s of [-1,1])d(0x6a4a33,x+s*1.2,1.7,z+.7,.08,3.4)
      for(let q=0;q<6;q++)b(q%2?cream:0xe9a23a,x-1.12+q*.45,3.3,z+.1,.45,.07,1.9,0,0).rotation.x=-.2
      for(let n=0;n<4;n++){
        const kx=x-1+n*.65,ky=1.9+(n%2)*.4
        for(const s of [-1,1])b(s===1?cream:colors[n],kx+s*.16,ky,z+.84,.46,.46,.04).rotation.z=.785
        b(colors[n],kx,ky-.45,z+.85,.05,.4,.02)
      }
      for(let j=-2;j<=2;j++)e(j%2?gold:cream,x+j*.45,1.2,z+.5,.3,.34,.3)
    })
    {
      const [x,z]=STATIONS[3].at,kites=[]
      for(let n=0;n<4;n++){
        const k=game.makeObj13(()=>{
          for(const s of [-1,1])b(s===1?cream:colors[n],s*.34,0,0,.97,.97,.1).rotation.z=.785
          e(gold,0,0,.1,.32,.32,.21)
          for(let j=0;j<5;j++)b(colors[(n+j)%6],0,-.7-j*.36,0,.14,.26,.04).rotation.z=j%2?.4:-.4
        })
        k.userData.dynamic=true;kites.push([k,n])
      }
      const strings=kites.map(()=>{const o=b(cream,0,0,0,.015,.015,1);o.userData.dynamic=true;return o})
      game.motions.push(()=>{
        const t=game.clock
        kites.forEach(([k,n],j)=>{
          const kx=x-2.6+n*1.9+.5*Math.sin(t*.7+n),ky=7.2+n%2*1.4+.4*Math.sin(t*1.1+n*2),kz=z-2.2-n%2*1.6
          k.position.set(kx,ky,kz);k.rotation.z=.25*Math.sin(t*.9+n)
          const ax=x-1+n*.65,ay=1.2,az=z+.6,s=strings[j],len=Math.hypot(kx-ax,ky-ay,kz-az)
          s.position.set((kx+ax)/2,(ky+ay)/2,(kz+az)/2);s.scale.set(.018,.018,len)
          s.lookAt(kx,ky,kz)
        })
      })
    }
    // drum tower: stone base, red columns, two tiers of eaves and three drums facing the clearing
    pavilion(4,3.6,3.6,()=>{
      const [x,z]=STATIONS[4].at
      b(0xb7a58d,x,.45,z,3.8,.9,3.8,.08);b(0xd8c8a8,x,.92,z,3.9,.1,3.9)
      for(const sx of [-1,1])for(const sz of [-1,1])d(0xb0412f,x+sx*1.5,2.3,z+sz*1.5,.3,2.7)
      const eave=game.geo.eave12??=new game.T.ConeGeometry(1,1,4,1)
      for(const [y,s,h] of [[3.95,3.4,.9],[5.6,2.5,.8]]){
        b(0x5a3a2a,x,y-.55,z,s*.86,.22,s*.86)
        const r=game.mesh(eave,0x2f5d57,x,y,z,s,h,s);r.rotation.y=tau/8
        for(const sx of [-1,1])for(const sz of [-1,1])e(gold,x+sx*s*.5,y-.42,z+sz*s*.5,.2,.2,.2)
      }
      b(0xe9d2ad,x,4.5,z,1.6,1,1.6);d(gold,x,6.3,z,.08,.9);e(gold,x,6.8,z,.25,.25,.25)
      for(const s of [-1,0,1]){
        const dx=x+s*1.05,y=s?1.65:1.9,dz=z+1.4
        d(0x5a3a2a,dx,1.25,dz,.5,.6);const drum=d(s?teal:red,dx,y,dz,1.1,.75);drum.rotation.x=Math.PI/2
        for(const t of [-1,1])hoop(gold,dx,y,dz+t*.36,.55,.04).rotation.set(0,0,0)
        d(cream,dx,y,dz+.39,1.02,.02).rotation.x=Math.PI/2
      }
      for(let j=-3;j<=3;j++)e(red,x+j*.5,3.25,z+1.75,.26,.34,.26)
    })
    // star-lantern basin under a round gazebo on the lake platform
    pavilion(5,1.4,1.4,()=>{
      const [x,z]=STATIONS[5].at
      d(0x235075,x,.42,z,1.6,.45);d(0x52b6c9,x,.66,z,1.45,.06)
      for(let j=0;j<6;j++){const a=j*tau/6;d(0x7a4b2e,x+1.45*Math.cos(a),1.6,z+1.45*Math.sin(a),.12,2.8)}
      const dome=game.geo.dome12??=new game.T.ConeGeometry(1,1,12,1)
      game.mesh(dome,0x3b8fb8,x,3.35,z,2,.9,2);d(gold,x,2.95,z,3.4,.12);e(gold,x,3.95,z,.28,.28,.28)
      for(let j=0;j<5;j++)e(j%2?gold:0xff926a,x+.4*Math.cos(j*1.3),.82,z+.4*Math.sin(j*1.3),.28,.3,.28)
    })
    // pinball arcade at the market, counter facing the street
    pavilion(2,5.6,2.6,()=>{
      const [x,z]=STATIONS[2].at
      b(teal,x,1.7,z-.3,5.4,3.4,2.2,.08)
      b(wood,x,.7,z+.95,5.6,1.4,.7,.05);b(gold,x,1.42,z+.95,5.8,.14,.8)
      for(let j=-4;j<=4;j++){
        const u=x+j*.6
        b(j%2?red:cream,u,3.6,z+.45,.6,.18,2.4).rotation.x=.22
        e(j%2?red:cream,u,3.3,z+1.55,.6,.5,.26)
        e(colors[(j+6)%6],u,1.75,z+.85,.42,.42,.42)
        const o=e(gold,u,2.4-.2*Math.cos(u*.9),z+.7,.2,.2,.2);if(night||dusk)o.material=game.glow20
      }
      b(0x243e68,x,2.3,z+.82,3.2,1,.06);for(let j=0;j<7;j++)e(0xfff3a9,x-1.3+j*.43,2.3+.25*Math.sin(j*2),z+.86,.1,.1,.04)
    })
    game.mark('乐园集章卡',0,.42,.42,game.parkGuide9,11)
    for(let i=0;i<2;i++){
      const [x,z]=STATIONS[i].at,c=i?teal:red;hoop(gold,...STATIONS[i].queue.slice(0,1),.058,STATIONS[i].queue[1],.64,.043)
      d(c,x,.14,z,8.2,.27);d(cream,x,.28,z,7.9,.08)
      hoop(gold,x,.34,z,3.56,.043);block(x,z,8.21,8.21)
      d(c,x,2.52,z,.88,4.6);d(gold,x,2.47,z,1.04,1.2)
      const rotor=game.group()
      const canopy=game.makeObj13(()=>{
        d(c,0,4.68,0,i?5.8:7.23,.35)
        d(gold,0,4.44,0,i?5.96:7.35,.16)
        for(let j=0;j<16;j++){
          const a=j*tau/16,r=i?2.75:3.47
          e(j%2?cream:c,Math.sin(a)*r*.51,5.24,Math.cos(a)*r*.51,1.26,.66,r+.25,0,a).rotation.x=.31
          e(gold,Math.sin(a)*r,4.34,Math.cos(a)*r,.25,.25,.25)
        }
        d(gold,0,6,0,.1,1.78);e(gold,0,5.89,0,1,1,1)
        b(c,.57,6.63,0,1.11,.56,.1)
      },rotor)
      game.batch(canopy);rotor.position.set(x,0,z)
      const rim=game.makeObj13(()=>hoop(gold,0,4.5,0,i?2.46:2.56,.068),rotor)
      const mounts=[]
      for(let j=0;j<6;j++){
        const seat=game.makeObj13(()=>{
          if(!i){
            d(gold,0,1.54,-.51,.074,4.03)
            e(cream,0,0,0,.74,.77,1.75)
            e(cream,0,.46,.69,.52,.94,.57)
            e(cream,0,.86,.86,.57,.58,.92)
            e(wood,0,.62,.44,.35,.89,.32)
            for(let s of [-1,1]){
              e(wood,s*.24,.93,1,.081,.11,.11)
              e(cream,s*.16,1.18,.73,.14,.37,.13)
              for(let q of [-1,1])d(cream,s*.2,-.37,q*.46,.18,.62)
            }
            b(colors[j],0,.35,-.07,.81,.21,.94,.1)
          }else{
            b(colors[j],0,0,0,1.27,.22,1.28,.09)
            b(colors[j],0,.4,-.57,1.27,.91,.17,.08)
            for(let s of [-1,1])b(gold,s*.58,.28,0,.097,.45,1.17)
          }
        },rotor)
        game.batch(seat)
        const a=j*tau/6
        seat.rotation.y=a+Math.PI/2
        const rope=i?game.makeObj13(()=>{
          for(let s of [-1,1])d(gold,s*.58,-1,0,.046,2)
        },rotor):null
        mounts.push({a,seat,rope})
      }
      game.mark(names[i],STATIONS[i].queue[0],1,STATIONS[i].queue[1]-.4,()=>visit(i),13)
      game.targets.push([rotor,...STATIONS[i].queue,()=>visit(i)])
      game.motions.push(()=>{
        const now=game.clock,active=ride?.i===i,t=active?now-ride.start:0
        if(active&&game.action!=='ride9')ride=null
        if(ride?.i===i&&t>=9){
          game.wake();ride=null;game.speak(stamp(i));game.ding(840)
        }
        const lift=i?.68+.49*Math.sin(now*.93):0,r=i?2.46+lift:2.56
        rotor.rotation.y=now*(i?.85:.7)
        // Cut the roof away during the ride so the back seats remain in frame.
        const dx=x-game.cat.position.x,dz=z-game.cat.position.z
        const along=dx*Math.sin(game.rot)+dz*Math.cos(game.rot)
        const across=dx*Math.cos(game.rot)-dz*Math.sin(game.rot)
        const obscures=along>0&&along*Math.tan(game.tilt)<8.5&&Math.abs(across)<4.2
        canopy.visible=ride?.i!==i&&!obscures
        rim.visible=ride?.i===i
        for(const {a,seat,rope} of mounts){
          const y=i?.92+lift*.92:1.36+.23*Math.sin(a+now*2)
          seat.position.set(r*Math.sin(a),y,r*Math.cos(a))
          if(rope){
            rope.position.set(2.46*Math.sin(a),4.5,2.46*Math.cos(a))
            rope.rotation.set(0,a+Math.PI/2,-Math.atan2(lift,4.5-y),'YXZ')
            rope.scale.y=Math.hypot(lift,4.5-y)*.5
          }
          if(ride?.i===i&&a===0){
            const angle=rotor.rotation.y
            game.cat.position.set(x+r*Math.sin(angle),y+(i?.14:.48),z+r*Math.cos(angle))
            game.cat.rotation.y=angle+Math.PI/2
          }
        }
      })
    }
    // ── Zone: woodland belts, garden shrubs and the northern ridge ──
    // Trees never stand within a sightline south of a walkable cell, so Lion stays in view.
    function zoneForest(){
      const trees=[],reserved=[[-7.6,7.6,-6.4,3.4],[-16.6,-7.4,-14,-4.6],[7.2,16.4,-14,-4.6],[-12,9,-38,-30.2],[13,18.4,-32.4,-27.2],[-22,-17.6,-25,-22]]
      const walkNear=(x,z,r)=>{for(let a=0;a<8;a++){const u=x+r*Math.cos(a*tau/8),w=z+r*Math.sin(a*tau/8);if(P.onWalk(u,w)||P.onBridge(u,w))return true}return P.onWalk(x,z)}
      const hidesWalk=(x,z,h)=>{for(let k=.8;k<h*1.35;k+=.7)for(const dx of [-1,0,1])if(P.onWalk(x+dx,z-k)||P.onBridge(x+dx,z-k))return true;return false}
      const big=P.OUTLINE.map(([x,z])=>[x*1.22,(z+16)*1.18-16])
      const leaf=[[0xffb6c8,0x8cc069,0x5f9b5a],[0x74ae62,0x5a9a5a,0x3f7f52],[0xe98a3c,0xd9612f,0xa9a04a],[0x8fb0a0,0x6c9484,0x557a6c]][season]
      const orb=game.geo.leaf12??=new game.T.SphereGeometry(.5,10,7)
      for(let gx=-34;gx<=34;gx+=2.05)for(let gz=-46;gz<=9;gz+=2.05){
        const x=gx+(hash(gx,gz)-.5)*1.4,z=gz+(hash(gz,gx)-.5)*1.4
        if(z>5.5&&Math.abs(x)<6)continue
        if(!P.onWalk(x,z)&&!walkNear(x,z,1.35)&&!P.onWater(x,z)&&!P.onWater(x+1,z)&&!P.onWater(x-1,z)&&(x<16||!P.onWater(x-2,z))&&inPoly(x,z,big)&&!reserved.some(([a,c,f,g])=>x>a&&x<c&&z>f&&z<g)){
          const r=hash(x*3,z*5),pine=z<-24&&x>8||x<-20&&z<-14||r<.18
          let h=pine?4.6+r*2.4:3.6+r*2
          if(hidesWalk(x,z,h)){
            // low garden shrub with blossoms instead of a tall tree
            if(r<.6){game.mesh(orb,leaf[2],x,.42,z,1.3,.9,1.2);if(r<.3)game.mesh(orb,season===3?0xf4f8fa:leaf[0],x+.2,.86,z,.3,.24,.3)}
            continue
          }
          d(0x7a4b34,x,h*.22,z,.32,h*.44)
          if(pine){const cone=game.geo.pine12??=new game.T.ConeGeometry(1,1,9,1);for(let q=0;q<3;q++)game.mesh(cone,q?0x3e7d5a:0x2f6a4f,x,h*.42+q*h*.2,z,1.6-q*.38,h*.38,1.6-q*.38)}
          else{for(let j=-1;j<=1;j++)game.mesh(orb,leaf[(j+1+(r>.7?0:1))%3],x+j*.6,h*.62+.5*Math.cos(j+r*3),z+.2*j,2.2,2.3+r*.6,2.1)
            if(season===3)game.mesh(orb,0xf4f8fa,x,h*.62+1.05,z,1.8,.7,1.7)}
          trees.push([x,z,pine?1.4:2])
        }
      }
      game.parkTrees12=trees
      // the ridge beyond the north edge
      for(let k=0;k<14;k++){
        const x=k*6.2-40,h=9+5*Math.sin(k*1.7)+3*Math.cos(k*.6)
        e([0x5f8f68,0x6f9e6c,0x7aa874][k%3],x,0,-48-2*Math.sin(k),15,h,11)
      }
    }
    // ── Lamps: along every path, on the outer edge, plus a few warm point lights after dusk ──
    function zoneLights(){
      let n=0
      for(const s of P.WALK){
        if(s.k!=='s'||s.t==='spoke')continue
        const [pts,w]=s.v
        for(let i=1;i<pts.length;i++){
          const [a,c]=pts[i-1],[x,z]=pts[i],len=Math.hypot(x-a,z-c),nx=(z-c)/len,nz=-(x-a)/len
          for(let t=2.4;t<len-1;t+=6.2){
            for(const side of [1,-1]){
              const u=a+(x-a)*t/len+side*nx*(w/2+.4),q=c+(z-c)*t/len+side*nz*(w/2+.4)
              if(P.onWalk(u,q)||P.onWater(u,q)||P.onBridge(u,q))continue
              d(0x37504f,u,1.25,q,.09,2.5);d(0x37504f,u,.08,q,.3,.16);lampHead(u,2.62,q,.9);n++
              break
            }
          }
        }
      }
      for(const [x,y,z,p] of [[0,4.5,-14,1.3],[-2,3,-29,1.2],[0,3,1.8,1],[22,2.6,-14.6,1],[-12,3.2,-9.4,1],[11.8,3.2,-9.4,1],[15.6,3.4,-27.6,.9],[-18.8,2.6,-21.6,.8]])game.lightAt(x,y,z,p)
      return n
    }
    zoneForest();zoneLights()
  }
}
