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
    {k:'c',v:[17.8,-4.4,2.2],t:'deck'},
    // Beta 15 expansion: west midway avenue, canyon trail, coaster path north of the lake, pirate bay walk
    {k:'s',v:[[[-7.2,-6.2],[-8.6,-1.0],[-25,-1.0]],2.4],t:'avenue'},
    {k:'s',v:[[[-23,-1.6],[-24.4,-6.4],[-26.6,-9.6]],2.2],t:'trail'},
    {k:'c',v:[-27.2,-11,2],t:'station'},
    {k:'s',v:[[[15.4,-23.4],[19.2,-27.2],[27,-28.4]],2.2],t:'trail'},
    {k:'c',v:[28.8,-28.4,2],t:'station'},
    {k:'s',v:[[[19.4,-3.8],[24,-2.8],[27.6,-3.4]],2.2],t:'trail'},
    {k:'c',v:[28.4,-3.6,1.7],t:'station'}
  ]
  // New attractions (not part of the old six-station save). Each spot has a queue point on the walk and a
  // reserved plot for its buildings; add-on modules register what happens there in game.parkActs12[id].
  const SPOTS=[
    {id:'coaster',kind:'ride',name:'星轨过山车',short:'过山车',zone:'星轨林',queue:[27.4,-28.4],at:[32,-28],plot:[27,39,-42,-14],c:'#5b5fc7'},
    {id:'rapids',kind:'ride',name:'猫爪峡谷漂流',short:'漂流',zone:'猫爪峡谷',queue:[-27.2,-11],at:[-31,-24],plot:[-38,-25,-38,-12.6],c:'#2f8f9d'},
    {id:'pirate',kind:'ride',name:'风帆海盗船',short:'海盗船',zone:'风帆海湾',queue:[28.4,-3.6],at:[32,-7.5],plot:[29.8,37,-13,-1.4],c:'#a0523a'},
    {id:'bumper',kind:'ride',name:'碰碰猫车场',short:'碰碰车',zone:'游戏长廊',queue:[-25,-1],at:[-30,-2.4],plot:[-34,-26.6,-5.8,1.2],c:'#e2574c'},
    {id:'balloon',kind:'game',name:'打气球',short:'气球',zone:'游戏长廊',queue:[-10.6,-1.4],at:[-10.6,-3.1],plot:[-11.7,-9.5,-4.4,-2.3],c:'#e85d75'},
    {id:'rings',kind:'game',name:'套圈圈',short:'套圈',zone:'游戏长廊',queue:[-13.1,-1.4],at:[-13.1,-3.1],plot:[-14.2,-12,-4.4,-2.3],c:'#f0a23a'},
    {id:'claw',kind:'game',name:'抓娃娃机',short:'娃娃',zone:'游戏长廊',queue:[-15.6,-1.4],at:[-15.6,-3.1],plot:[-16.7,-14.5,-4.4,-2.3],c:'#b36ad1'},
    {id:'watergun',kind:'game',name:'水枪射击',short:'水枪',zone:'游戏长廊',queue:[-18.1,-1.4],at:[-18.1,-3.1],plot:[-19.2,-17,-4.4,-2.3],c:'#3b9bd9'},
    {id:'treasure',kind:'game',name:'寻宝探险',short:'寻宝',zone:'游戏长廊',queue:[-20.6,-1.4],at:[-20.6,-3.1],plot:[-21.7,-19.5,-4.4,-2.3],c:'#8a6a3a'},
    {id:'icecream',kind:'shop',name:'铃铛冰淇淋',short:'冰淇淋',zone:'风铃街',queue:[1.9,-1.5],at:[2.6,-1.5],c:'#f28fb0'},
    {id:'souvenir',kind:'shop',name:'风铃纪念品店',short:'纪念品',zone:'风铃街',queue:[-1.9,-1.5],at:[-2.6,-1.5],c:'#3f8a7c'},
    {id:'restaurant',kind:'shop',name:'湖畔猫爪餐厅',short:'餐厅',zone:'月牙湖',queue:[16.4,-13.8],at:[13.2,-14],plot:[10.6,15.6,-18,-10.4],c:'#c9774f'},
    {id:'balloons',kind:'shop',name:'气球车',short:'气球车',zone:'钟塔花园',queue:[3.5,-8.2],at:[4.6,-8.1],c:'#ff8a5c'}
  ]
  // Parade route (polyline on the walk): street, around the hub ring, up to the market and back down.
  const PARADE=[[0,-.5],[0,-7],[-5.6,-11],[-5.6,-17],[0,-20.6],[0,-28.9],[-6,-28.9],[6,-28.9],[0,-28.9],[0,-20.6],[5.6,-17],[5.6,-11],[0,-7],[0,-.5]]
  // Over-water walk: boardwalk and the lantern platform. Only reachable from the shore promenade.
  const BRIDGE=[
    {k:'s',v:[[[18,-14.6],[20.4,-14.6]],1.4],t:'boardwalk'},
    {k:'c',v:[22,-14.6,1.9],t:'platform'}
  ]
  // Crescent lake (x,z). The west shore bends around the boardwalk.
  const LAKE=[[18.5,-21.4],[19.6,-23.4],[22.2,-24.4],[24.8,-22.8],[26.2,-18.6],[26.4,-13.4],[25.6,-8.6],[23.6,-6.2],[21,-6],[19.2,-7.2],[18.6,-9.4],[19.3,-11.6],[18.6,-13.4],[18.5,-16],[19.2,-18.4]]
  // Park outline used for the fence line, forests and the map silhouette.
  const OUTLINE=[[-5,6.4],[5,6.4],[9,1.2],[19.5,.2],[30,.6],[37.6,-2.4],[39.4,-14],[39.4,-34],[34,-42.4],[21.5,-38.6],[10,-39],[-2,-39.4],[-14,-39],[-27,-39.6],[-37.6,-36],[-38.6,-22],[-36,-8],[-34.6,1.8],[-24,2.4],[-9.5,2.2]]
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
  game.parkLayout12={HUB,GATE,EXIT,STATIONS,SPOTS,PARADE,WALK,BRIDGE,LAKE,OUTLINE,onWater,onBridge,onWalk}
  // add-on modules push builders here (called with the park kit) and register spot actions by id
  game.parkAddons12??=[];game.parkActs12??={}
  // add-ons tick their own spots in the guide: game.parkDoneBy12[id]=()=>bool
  game.parkDoneBy12??={}
  game.parkDone12=id=>game.parkDoneBy12[id]?.()
  game.parkVisit12=id=>{
    const sp=SPOTS.find(s=>s.id===id);if(!sp)return
    const [x,z]=sp.queue
    game.move(x,z,()=>{
      if(game.shop7!=='park'||Math.hypot(game.cat.position.x-x,game.cat.position.z-z)>.55)return
      const act=game.parkActs12[id]
      if(act)act(sp);else game.show(sp.name,'这里还在搭建，过几天再来看看吧。',[['好的',()=>{}]])
    })
  }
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
  const MAP={x0:-40,z0:-44,w:80,h:51,k:10}
  const px=x=>((x-MAP.x0)*MAP.k).toFixed(1),pz=z=>((z-MAP.z0)*MAP.k).toFixed(1)
  const pts=list=>list.map(([x,z])=>px(x)+' '+pz(z)).join(' L')
  function mapSvg(){
    const L=game.parkLayout12,trees=[]
    for(const [x,z,r] of game.parkTrees12||[])if(trees.length<340)trees.push('<circle cx="'+px(x)+'" cy="'+pz(z)+'" r="'+(r*MAP.k*.55).toFixed(1)+'"/>')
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
    <g transform="translate(${px(HUB[0])} ${pz(HUB[1])})"><path d="M-11 9V-14L0 -32L11 -14V9Z" fill="#fff4d6" stroke="#9a5a37" stroke-width="3"/><circle cy="-12" r="6" fill="#ffd772" stroke="#9a5a37" stroke-width="2"/><path d="M0 -32V-41" stroke="#9a5a37" stroke-width="3"/><path d="M1 -41L9 -38.5L1 -36Z" fill="#3f8f86"/><path d="M-4 -14V-4M4 -14V-4" stroke="#c0704a" stroke-width="2"/></g>
    <g fill="#e9b07c" stroke="#9a5a37" stroke-width="2">${[-1,1].map(s=>[0,1,2,3].map(j=>'<rect x="'+px(s>0?2.6:-6.4)+'" y="'+pz(-5.2+j*2.05)+'" width="'+3.8*MAP.k+'" height="'+1.9*MAP.k+'" rx="3"/>').join('')).join('')}</g>
    <g fill="#8b5d47">${[-8,-4,0,4].map((x,i)=>'<rect x="'+px(x-1.6)+'" y="'+pz(-33)+'" width="'+3.2*MAP.k+'" height="'+1.8*MAP.k+'" rx="3" fill="'+['#c35a4a','#e3a13d','#3f8a7c','#7a62a6'][i]+'"/>').join('')}<path d="M${px(-3.4)} ${pz(-34.2)}Q${px(-1)} ${pz(-37.6)} ${px(1.4)} ${pz(-34.2)}Z" fill="#6b4a6e"/></g>
    <g stroke-width="3">${L.SPOTS.filter(s=>s.plot&&s.kind==='ride').map(s=>{const [a,c,f,g]=s.plot;return '<rect x="'+px(a)+'" y="'+pz(f)+'" width="'+(c-a)*MAP.k+'" height="'+(g-f)*MAP.k+'" rx="28" fill="'+s.c+'" fill-opacity=".16" stroke="'+s.c+'" stroke-opacity=".5" stroke-dasharray="8 6"/>'}).join('')}</g>
    <g stroke="#fffbe9" stroke-width="3">${L.SPOTS.filter(s=>s.kind!=='ride').map(s=>'<circle cx="'+px(s.at[0])+'" cy="'+pz(s.at[1])+'" r="9" fill="'+s.c+'"/>').join('')}</g>
    <g fill="#295b50" font-size="15" font-weight="700" text-anchor="middle" paint-order="stroke" stroke="#fffbe9" stroke-width="4">
    <text x="${px(-15.5)}" y="${pz(1.9)}">游戏长廊</text><text class="minor" x="${px(-31.5)}" y="${pz(-37)}">猫爪峡谷</text><text x="${px(33)}" y="${pz(-40)}">星轨林</text><text class="minor" x="${px(33.5)}" y="${pz(-.6)}">风帆海湾</text>
    <text class="minor" x="${px(0)}" y="${pz(5.2)}">入口 · 风铃街</text><text x="${px(0)}" y="${pz(-26)}">夜市街</text><text x="${px(21.8)}" y="${pz(-20)}">月牙湖</text><text class="minor" x="${px(-21)}" y="${pz(-28.6)}">纸鸢草坡</text><text class="minor" x="${px(-10)}" y="${pz(-3.4)}">暖阳花园</text><text class="minor" x="${px(14)}" y="${pz(-1.6)}">风帆观景台</text><text x="${px(0)}" y="${pz(-9.6)}">钟塔花园</text></g>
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
    #windMap11 h3{margin:10px 4px 2px;font-size:14px;color:#2f6a5e}
    #windMap11 .list.small{grid-template-columns:repeat(4,1fr)}
    #windMap11 .list.small button{padding:6px 2px;font-size:clamp(11px,2.9vw,13px)}
    #windMap11 .map button.spot b{border-radius:8px}
    @media(max-width:480px),(max-height:500px){#windMap11 .map button span{display:none}#windMap11 .map button{padding:3px}#windMap11 .map button b{width:26px;height:26px;font-size:14px}#windMap11 .list{grid-template-columns:repeat(2,1fr)}#windMap11 .list.small{grid-template-columns:repeat(3,1fr)}#windMap11 svg text{font-size:32px}#windMap11 svg text.minor{display:none}}
    </style><div class="map">${mapSvg()}</div><h3>经典项目</h3><div class="list"></div><h3>新游乐设施</h3><div class="list rides"></div><h3>游戏长廊</h3><div class="list small games"></div><h3>美食与商店</h3><div class="list small shops"></div>`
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
    SPOTS.forEach((s,n)=>{
      const go=()=>{game.ding();game.dialog.close();game.parkVisit12(s.id)},done=!!game.parkDone12?.(s.id)
      if(s.kind==='ride'){
        const pin=document.createElement('button'),[x,z]=s.queue
        pin.className='spot'+(done?' won':'');pin.setAttribute('aria-label',s.name)
        pin.innerHTML='<b style="background:'+s.c+'">'+(done?'✓':7+n)+'</b><span>'+s.short+'</span>'
        pin.style.left=((x-MAP.x0)/MAP.w*100)+'%';pin.style.top=((z-MAP.z0)/MAP.h*100)+'%'
        pin.onclick=go;map.querySelector('.map').append(pin)
      }
      const row=document.createElement('button')
      row.className=done?'won':'';row.textContent=(s.kind==='ride'?(done?'✓ ':(7+n)+' · ')+s.name:(done?'✓ ':'')+s.short)
      row.onclick=go;map.querySelector(s.kind==='ride'?'.rides':s.kind==='game'?'.games':'.shops').append(row)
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
    const {box:b,block,twig,v}=game
    // park-local primitives with fewer segments than the global smooth ones (the park has thousands)
    // tiny beads and rods get coarser shapes: nobody sees facets on a 10 cm bead
    const e=(c,x,y,z,w,h,dd,...q)=>game.mesh(Math.max(w,h,dd)<.2?game.geo.orb12s??=new game.T.SphereGeometry(.5,6,4):game.geo.orb12??=new game.T.SphereGeometry(.5,12,7),c,x,y,z,w,h,dd,...q)
    const d=(c,x,y,z,w,h,dd=w)=>game.mesh(Math.max(w,dd)<.3?game.geo.tube12s??=new game.T.CylinderGeometry(.5,.5,1,8):game.geo.tube12??=new game.T.CylinderGeometry(.5,.5,1,14),c,x,y,z,w,h,dd)
    const hoop=(c,x,y,z,rad,t)=>{const o=game.mesh(game.geo['hp'+rad+','+t]??=new game.T.TorusGeometry(rad,t,6,40),c,x,y,z,1,1,1);o.rotation.x=Math.PI/2;return o}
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
      b(0x9ccc7c,0,-.155,-17.5,80,.27,51)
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
      zoneForecourt()
    }
    // ── south of the gate: a paved forecourt, the park bus stop and the loop road the family arrives on ──
    function zoneForecourt(){
      b(0x9ccc7c,0,-.155,9,58,.27,2.2)
      b(0xe9d4a8,0,.004,7.3,20,.02,5.6);b(0xd2a874,0,.001,7.3,20.3,.02,5.9)
      for(let x=-9;x<=9;x+=1.5)b(0xf4e3c0,x,.016,7.3,.08,.012,5.4)
      b(0x6b6f76,0,.006,12.4,58,.02,4.2);b(0xcfc6b4,0,.03,10.15,58,.06,.3);b(0xcfc6b4,0,.03,14.65,58,.06,.3)
      for(let x=-27;x<=27;x+=3)b(0xf6efe0,x,.02,12.4,1.4,.012,.12)
      // zebra crossing straight into the gate
      for(let k=-2;k<=2;k++)b(0xf6efe0,k*.62,.022,12.4,.36,.012,3.6)
      // bus shelter with a roof shaped like a chime cap and a route sign (stands east, out of the gate sightline)
      const sx=6.2,sz=9.2
      for(const q of [-1,1])b(0x37504f,sx+q*1.3,1.1,sz-.3,.08,2.2,.08)
      b(0x37504f,sx,1.1,sz-.62,2.7,1.9,.04)
      b(teal,sx,2.28,sz-.2,3.0,.12,1.3);b(cream,sx,2.38,sz-.2,2.6,.08,1.0)
      b(0xc0704a,sx,.48,sz-.4,2.2,.08,.4);for(const q of [-1,1])b(0x7c4a32,sx+q*.9,.24,sz-.4,.08,.48,.3)
      d(0x37504f,sx+1.9,1.25,sz+.3,.06,2.5);b(teal,sx+1.9,2.6,sz+.3,.62,.62,.05);d(cream,sx+1.9,2.6,sz+.34,.42,.03).rotation.x=Math.PI/2
      block(sx,sz-.3,2.9,1.0)
      // the little park shuttle waiting at the kerb
      const bus=game.group(),P0=game.holder;game.holder=bus
      b(0xf7f0de,0,1.05,0,7.2,1.6,2.3);b(teal,0,.42,0,7.24,.36,2.34);b(teal,0,1.95,0,7.0,.2,2.2)
      for(let k=-3;k<=2;k++)b(night||dusk?0xfff1c4:0x8fc8d6,k*1.08+.35,1.32,1.16,.86,.62,.02)
      b(0x37504f,-3.1,1.0,1.16,.7,1.3,.03)
      b(night||dusk?0xfff1c4:0x8fc8d6,3.61,1.32,0,.02,.7,1.9)
      for(const wx of [-2.3,2.3])for(const wz of [-1.1,1.1]){const w=d(0x2f2f33,wx,.38,wz,.76,.26);w.rotation.x=Math.PI/2;d(0xcfc6b4,wx,.38,wz*1.05,.36,.08).rotation.x=Math.PI/2}
      for(let k=0;k<4;k++)e([0xff9db8,0xffd56a,0x7cc6d9,0xf27b6b][k],-1.6+k*1.1,2.22,0,.34,.34,.34)
      game.holder=P0;bus.position.set(-6,0,12.6);game.batch(bus)
      // flower beds and benches framing the forecourt
      for(const s of [-1,1]){
        b(0xc9a77f,s*7.6,.15,6.4,2.6,.3,1.2);b(0x5d9a4e,s*7.6,.32,6.4,2.4,.06,1.0)
        for(let k=0;k<6;k++)e([0xff9db8,0xffd56a,0xffffff,0xf27b6b,0xc79bf0,0xff9e6b][k],s*7.6-1+k*.4,.45,6.4+(k%2?.25:-.25),.28,.24,.28)
        b(0x7c4a32,s*4.6,.44,8.8,1.6,.08,.42);b(0x7c4a32,s*4.6,.72,8.98,1.6,.36,.06);for(const q of [-1,1])b(0x37504f,s*4.6+q*.7,.22,8.8,.06,.44,.42)
      }
    }
    // ── Zone: crescent lake, boardwalk, lantern platform and the viewing deck ──
    function zoneLake(){
      // low-poly primitives keep this zone's triangle budget small; E and D are the smooth originals for big shapes
      const E=game.egg,D=game.cyl
      const e=(c,x,y,z,w,h,dd,rz=0,ry=0)=>game.mesh(game.geo.leaf12??=new game.T.SphereGeometry(.5,8,5),c,x,y,z,w,h,dd,rz,ry)
      const d=(c,x,y,z,w,h,dd=w)=>game.mesh(game.geo.rod12??=new game.T.CylinderGeometry(.5,.5,1,12),c,x,y,z,w,h,dd)
      const hoop=(c,x,y,z,r,t)=>{const o=game.mesh(game.geo['hl'+r+','+t]??=new game.T.TorusGeometry(r,t,5,36),c,x,y,z,1,1,1);o.rotation.x=Math.PI/2;return o}
      const lit=night||dusk,L=P.LAKE,n=L.length
      const bar=(c,ax,ay,az,bx,by,bz,w)=>{
        const dx=bx-ax,dy=by-ay,dz=bz-az,len=Math.hypot(dx,dy,dz)
        const o=b(c,(ax+bx)/2,(ay+by)/2,(az+bz)/2,w,len,w)
        o.quaternion.setFromUnitVectors(v(0,1,0),v(dx/len,dy/len,dz/len))
        return o
      }
      // shore polygon pushed outward (k>0) or inward (k<0) along each vertex's averaged normal
      const off=k=>L.map(([x,z],i)=>{
        const [a,c]=L[(i+n-1)%n],[f,g]=L[(i+1)%n]
        let l1=Math.hypot(x-a,z-c),l2=Math.hypot(f-x,g-z),nx=(z-c)/l1+(g-z)/l2,nz=-(x-a)/l1-(f-x)/l2,m=Math.hypot(nx,nz)||1
        nx/=m;nz/=m
        if(inPoly(x+nx*.3,z+nz*.3,L))nx=-nx,nz=-nz
        return [x+nx*k,z+nz*k]
      })
      const sheet=(poly,key,y,depth,mat)=>{
        const shape=new game.T.Shape()
        poly.forEach(([x,z],i)=>i?shape.lineTo(x,-z):shape.moveTo(x,-z))
        const g=game.geo[key]??=new game.T.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:2})
        const o=game.mesh(g,0x58b3c8,0,y,0,1,1,1)
        o.rotation.x=-Math.PI/2;o.material=mat;o.receiveShadow=true;o.castShadow=false;o.userData.dynamic=true
        return o
      }
      // sand beach band, a pebble rim, the water and a darker deep centre
      sheet(off(1.05),'lakeSand12',-.012,.03,new game.T.MeshStandardMaterial({color:night?0x8f8a78:0xead6a6,roughness:.95}))
      sheet(off(.42),'lakePebble12',-.006,.03,new game.T.MeshStandardMaterial({color:night?0x7d7868:0xcdb894,roughness:.95}))
      sheet(L,'lake12',.012,.05,new game.T.MeshStandardMaterial({color:night?0x2d5b7c:0x5ab7cb,roughness:.18,metalness:.08,emissive:night?0x0b2240:0x000000}))
      sheet(off(-.95),'lakeDeep12',.016,.05,new game.T.MeshStandardMaterial({color:night?0x1f4566:0x3d98b8,roughness:.14,metalness:.1,emissive:night?0x081a33:0x000000}))
      // shore stones, the odd boulder, and reed clumps with cattails along the polygon
      for(let i=0;i<n;i++){
        const [a,c0]=L[i],[x,z]=L[(i+1)%n],len=Math.hypot(x-a,z-c0)
        for(let t=0;t<len;t+=.62){
          const u=a+(x-a)*t/len,w=c0+(z-c0)*t/len,r=hash(u,w)
          if(P.onBridge(u,w)||Math.hypot(u-17.8,w+4.4)<2.6)continue
          const stone=[0xb9ab92,0xd2c3a4,0x9c917f,0xc8bba0][Math.floor(r*4)]
          if(r>.9&&!P.onWalk(u,w)){e(0x8f8574,u,.12,w,1.1,.62,.9,0,r*3);e(0xb3a78f,u+.2,.3,w-.1,.6,.36,.5)}
          else e(stone,u,.05,w,.5+r*.35,.22+r*.12,.46+r*.3,0,r*5)
          if(r>.68&&r<=.9){
            for(let j=0;j<5;j++){const h=.65+hash(j,u)*.55,ru=u+.18*Math.cos(j*1.3+r*6),rw=w+.18*Math.sin(j*1.3+r*6);b(0x6f9a52,ru,h/2,rw,.035,h,.035,0,(j-2)*.08,j);if(j%2)e(0x7a5136,ru,h,rw,.06,.18,.06)}
          }
        }
      }
      // lily pads with blossoms and a few water ripples that breathe outward
      for(let k=0;k<34;k++){
        const x=18.8+hash(k,1)*7.2,z=-23.6+hash(k,2)*17.6
        if(!P.onWater(x,z)||P.onBridge(x,z)||Math.hypot(x-22,z+14.6)<2.5||Math.hypot(x-22.4,z+21.5)<2.2)continue
        if(k%4===0)continue
        const s=.45+hash(k,3)*.4
        d(k%3?0x5f9b56:0x6fae5e,x,.075,z,s,.02);b(0x4f8a4e,x+s*.22,.08,z,s*.42,.022,.05,0,0,k)
        if(k%5===1){e(0xffb4c8,x+.06,.13,z,.2,.13,.2);e(0xfff3a0,x+.06,.17,z,.07,.05,.07)}
      }
      const ripples=[]
      for(const [x,z,k] of [[20.4,-9.2,0],[24.2,-11.6,1.7],[21.2,-21.4,3.1],[24.6,-16.8,4.4],[22.4,-7.6,5.6]]){
        const o=hoop(0xe8f8fb,x,.075,z,.5,.012);o.userData.dynamic=true
        o.material=new game.T.MeshBasicMaterial({color:0xeaf9fc,transparent:true,opacity:.6,depthWrite:false})
        ripples.push([o,k])
      }
      // a small wooded island in the north arm, with a stone lantern and a chime post
      {
        const ix=22.4,iz=-21.5
        D(0xe3cf9f,ix,.05,iz,3.3,.1);E(0x86ba6f,ix,.1,iz,2.8,.55,2.4);e(0x9ccc7c,ix-.3,.26,iz+.2,1.8,.35,1.5)
        for(const [dx,dz,s] of [[1.4,.6,.6],[-1.3,.8,.5],[.9,-1.1,.7],[-1,-.9,.45],[1.6,-.3,.4]])e(0xa89c86,ix+dx,.14,iz+dz,s,s*.6,s*.8,0,dx)
        const orb=game.geo.leaf12??=new game.T.SphereGeometry(.5,8,5),cone=game.geo.pine12??=new game.T.ConeGeometry(1,1,9,1)
        const leaf=[[0xffb6c8,0xf59ab4],[0x74ae62,0x5a9a5a],[0xe98a3c,0xd9612f],[0x8fb0a0,0x6c9484]][season]
        d(0x7a4b34,ix+.5,1,iz-.5,.24,2);for(let j=0;j<3;j++)game.mesh(orb,leaf[j%2],ix+.5+(j-1)*.45,2.3+.3*(j%2),iz-.5+.15*j,1.6,1.5,1.5)
        d(0x7a4b34,ix-.7,.8,iz-.3,.2,1.6);for(let q=0;q<3;q++)game.mesh(cone,q?0x3e7d5a:0x2f6a4f,ix-.7,1.4+q*.62,iz-.3,1-q*.25,1.1,1-q*.25)
        d(0x7a4b34,ix+.2,.6,iz+.7,.16,1.1);game.mesh(orb,leaf[1],ix+.2,1.35,iz+.7,1.1,1,1)
        b(0xbdb4a2,ix-.4,.5,iz+.75,.24,.5,.24);b(0xbdb4a2,ix-.4,.8,iz+.75,.42,.08,.42)
        const sl=b(lit?0xfff1c4:0xe9e0cc,ix-.4,.95,iz+.75,.24,.22,.24);if(lit)sl.material=game.glow20
        const pyr=game.geo.pyr12??=new game.T.ConeGeometry(1,1,4,1);game.mesh(pyr,0x8f8574,ix-.4,1.17,iz+.75,.3,.22,.3).rotation.y=tau/8
        bar(0x6a4a33,ix+1,.2,iz+.2,ix+1.05,1.6,iz+.15,.05);bar(0x6a4a33,ix+1.05,1.55,iz+.15,ix+.6,1.6,iz+.15,.04)
        for(let j=0;j<3;j++)d(gold,ix+.95-j*.15,1.28-j*.08,iz+.15,.04,.42+j*.08)
      }
      // floating star lanterns on little lotus boats (they glow after dusk and drift slowly)
      const floats=[]
      for(let k=0;k<40&&floats.length<11;k++){
        const x=19.2+hash(k,7)*6.4,z=-23+hash(k,9)*16
        if(!P.onWater(x,z)||!P.onWater(x+.6,z)||!P.onWater(x-.6,z)||P.onBridge(x,z)||Math.hypot(x-22,z+14.6)<2.6||Math.hypot(x-22.4,z+21.5)<2.3)continue
        const o=game.makeObj13(()=>{
          for(let j=0;j<5;j++){const a=j*tau/5;e(j%2?0xffc9d6:0xfff0e6,.13*Math.cos(a),.02,.13*Math.sin(a),.22,.09,.13,0,-a)}
          const g=e(lit?0xffe08a:0xfff0bd,0,.17,0,.22,.24,.22);if(lit)g.material=game.glow20
          b(lit?0xffe08a:gold,0,.31,0,.14,.14,.03,0,tau/8);e(gold,0,.31,0,.05,.05,.05)
          if(lit){e(cream,0,.17,0,.7,.7,.7).material=game.mist20;d(cream,0,-.02,0,1.2,.01).material=game.mist20}
        })
        o.position.set(x,.1,z);o.userData.dynamic=true;floats.push([o,k,x,z])
      }
      game.motions.push(()=>{
        const t=game.clock
        for(const [o,k,x,z] of floats){o.position.set(x+.18*Math.sin(t*.21+k),.1+.035*Math.sin(t*1.3+k),z+.18*Math.cos(t*.17+k*2));o.rotation.y=t*.15+k}
        for(const [o,k] of ripples){const p=(t*.32+k*.21)%1,s=.4+p*2.4;o.scale.set(s,s,1);o.material.opacity=.55*(1-p)}
      })
      // boardwalk: piles in the water, stringers, planks, posts with lantern caps and two rails
      b(0x7a4b2e,19.25,.08,-14.6+.62,2.5,.1,.1);b(0x7a4b2e,19.25,.08,-14.6-.62,2.5,.1,.1)
      for(let x=18.05;x<=20.5;x+=.3)b((x*10|0)%2?0xb07a4a:0xa56f42,x,.14,-14.6,.27,.07,1.42)
      for(const s of [-1,1]){
        const z=-14.6+s*.76
        for(let x=18;x<=20.7;x+=.9){
          d(0x5a3a2a,x,.06,z,.16,.2);b(0x7a4b2e,x,.45,z,.11,.8,.11)
          const cap=e(lit?0xffe7a6:gold,x,.9,z,.13,.15,.13);if(lit&&Math.round(x*10)%18===0)cap.material=game.glow20
        }
        b(0xc89a63,19.35,.8,z,2.75,.06,.07);b(0xc89a63,19.35,.5,z,2.75,.04,.05)
      }
      // round lantern platform: piles, radial planks, a gold inlay and a railing open toward the boardwalk
      const [lx,lz]=[22,-14.6]
      for(let j=0;j<8;j++){const a=j*tau/8+.2;d(0x5a3a2a,lx+1.75*Math.cos(a),.04,lz+1.75*Math.sin(a),.22,.16)}
      D(0xa9744a,lx,.12,lz,4,.12);D(0xc18b58,lx,.19,lz,3.7,.04)
      for(let j=0;j<12;j++){const a=j*tau/12;b(0xa56f42,lx+1.15*Math.cos(a),.213,lz+1.15*Math.sin(a),.03,.006,1.5,0,0,Math.PI/2-a)}
      hoop(0xa56f42,lx,.214,lz,1.86,.03)
      const gap=.46,rail=game.geo.platRail12??=new game.T.TorusGeometry(1.88,.03,4,40,tau-2*gap)
      for(const y of [.55,.85]){const o=game.mesh(rail,y>.6?0xc89a63:0xb07a4a,lx,y,lz,1,1,1);o.rotation.x=Math.PI/2;o.rotation.z=Math.PI+gap}
      for(let j=0;j<18;j++){
        const a=j*tau/18;if(Math.abs(((a-Math.PI+tau*1.5)%tau)-Math.PI)<gap)continue
        const x=lx+1.88*Math.cos(a),z=lz+1.88*Math.sin(a)
        b(0x7a4b2e,x,.52,z,.09,.66,.09);e(lit?0xffe7a6:gold,x,.9,z,.13,.13,.13)
      }
      // viewing deck over the south bay: railing on the water side, telescope and a ribbon windsock
      const [vx,vz]=[17.8,-4.4]
      D(0x9b6a43,vx,.1,vz,4.5,.18);D(0xc9935c,vx,.2,vz,4.3,.04)
      for(let j=0;j<10;j++){const a=j*tau/10+.1;b(0xb98552,vx+1.2*Math.cos(a),.223,vz+1.2*Math.sin(a),.03,.006,2,0,0,Math.PI/2-a)}
      hoop(0xb98552,vx,.224,vz,2.1,.03);hoop(gold,vx,.226,vz,.5,.03)
      const others=P.WALK.filter(s=>s.t!=='deck'),open=a=>others.some(s=>inShape(vx+2.5*Math.cos(a),vz+2.5*Math.sin(a),s)||inShape(vx+2.2*Math.cos(a),vz+2.2*Math.sin(a),s))
      const N=24,posts=[]
      for(let j=0;j<N;j++){const a=j*tau/N;posts.push(open(a)?null:[vx+2.15*Math.cos(a),vz+2.15*Math.sin(a)])}
      posts.forEach((p,j)=>{
        if(!p)return
        b(cream,p[0],.55,p[1],.09,.7,.09);e(gold,p[0],.93,p[1],.12,.12,.12)
        const q=posts[(j+1)%N];if(!q)return
        const len=Math.hypot(q[0]-p[0],q[1]-p[1]),ry=Math.atan2(q[0]-p[0],q[1]-p[1])
        b(cream,(p[0]+q[0])/2,.86,(p[1]+q[1])/2,.07,.06,len+.04,0,0,ry);b(cream,(p[0]+q[0])/2,.52,(p[1]+q[1])/2,.04,.04,len,0,0,ry)
      })
      // coin telescope on a tripod, aimed across the bay at the gazebo
      {
        const tx=19,tz=-5.2
        for(let j=0;j<3;j++){const a=j*tau/3+.3;bar(0x37504f,tx+.32*Math.cos(a),.22,tz+.32*Math.sin(a),tx,.95,tz,.05)}
        d(0x37504f,tx,1,tz,.14,.12);b(0xd9a441,tx,1.06,tz,.22,.18,.18)
        const ay=Math.atan2(22-tx,-14.6-tz),tube=d(0x3c5960,tx,1.22,tz,.16,.78)
        tube.rotation.set(Math.PI/2-.25,0,0,'YXZ');tube.rotation.y=ay
        const ex=tx-.4*Math.sin(ay),ez=tz-.4*Math.cos(ay);e(0x2a3a3e,ex,1.12,ez,.12,.12,.12)
        const fx=tx+.4*Math.sin(ay),fz=tz+.4*Math.cos(ay);e(gold,fx,1.32,fz,.2,.2,.08,0,ay)
        block(tx,tz,.5,.5)
      }
      {
        const sx=20.35,sz=-3.9
        d(0x37504f,sx,1.6,sz,.07,3.2);e(gold,sx,3.25,sz,.12,.12,.12);d(0x37504f,sx,.06,sz,.3,.12)
        const sock=game.makeObj13(()=>{for(let j=0;j<5;j++)b([red,cream,teal,cream,gold][j],-.18-j*.3,0,0,.3,.26-j*.035,.04)})
        sock.position.set(sx,3,sz);sock.userData.dynamic=true
        game.motions.push(()=>{sock.rotation.y=.9+.35*Math.sin(game.clock*.4);sock.rotation.z=.12*Math.sin(game.clock*2.1)})
      }
    }
    // ── Zone: entrance arch and the narrow shop street ──
    // Street x∈[-2.4,2.4], z∈[-6,1] stays clear; only the gate arch (≥3 m) and sign boards (≥2.4 m, ≤.5 m out) overhang it.
    function zoneEntry(){
      const glow=night||dusk,lit=o=>{if(glow)o.material=game.glow20;return o}
      const glass=glow?0xfff1c4:0xbfe6ee,stone=0xe4d2b0,iron=0x3d3532,wood2=0x7c4a32
      const M=(g,c,x,y,z,sx,sy,sz,rz=0,ry=0)=>game.mesh(g,c,x,y,z,sx,sy,sz,rz,ry)
      const shade=c=>((c>>16&255)*.78<<16)+((c>>8&255)*.78<<8)+((c&255)*.78|0)
      const bead=game.geo.bead12??=new game.T.SphereGeometry(.5,6,4),pb=(c,...r)=>M(bead,c,...r)
      const cone=game.geo.cone12??=new game.T.ConeGeometry(.5,1,12)
      const pyr=game.geo.pyr12e??=new game.T.ConeGeometry(.5,1,4).rotateY(Math.PI/4)
      const oct=game.geo.oct12??=new game.T.CylinderGeometry(.5,.5,1,10)
      const arc=game.geo.arc12e??=new game.T.TorusGeometry(.5,.14,4,10,Math.PI)
      const gateArc=game.geo.gateArc12??=new game.T.TorusGeometry(2.95,.13,8,40,Math.PI)
      // sign icons drawn flat on a south-facing board face at depth z
      const icon=(k,x,y,z,c)=>{
        if(k==='bell'){M(cone,c,x,y+.01,z,.19,.17,.03);b(c,x,y-.08,z,.24,.03,.03);pb(c,x,y-.12,z,.06,.06,.03);pb(c,x,y+.11,z,.05,.05,.03)}
        else if(k==='paw'){pb(c,x,y-.045,z,.15,.12,.03);for(const [dx,dy] of [[-.085,.04],[-.032,.095],[.032,.095],[.085,.04]])pb(c,x+dx,y+dy,z,.052,.064,.03)}
        else if(k==='wave'){for(const r of [-1,1])for(const q of [-1,1])M(arc,c,x+q*.065,y+r*.06,z,.13,.13,.2,q>0?Math.PI:0)}
        else{b(c,x,y+.03,z,.15,.15,.03,0,Math.PI/4);twig(v(x,y-.075,z),v(x+.05,y-.19,z),.014,c);b(red,x+.03,y-.13,z,.05,.03,.03,0,.6)}
      }
      const g0=game.holder.children.length
      // ── the gate: two piers with lantern cupolas, a low elliptical arch, the name board and swinging chimes
      for(const s of [-1,1]){
        const px=s*2.95
        b(stone,px,.18,1.2,.94,.36,.94);b(0xc9a77f,px,.4,1.2,.8,.08,.8)
        b(0xf2e2c4,px,1.8,1.2,.66,2.74,.66)
        for(const q of [-1,1])b(0xe2c9a2,px+q*.3,1.8,1.2,.08,2.7,.7)
        b(0xc9774f,px,3.24,1.2,.9,.18,.9);b(cream,px,3.38,1.2,.8,.1,.8)
        M(oct,teal,px,3.66,1.2,.5,.46,.5)
        lit(b(glass,px,3.66,1.2,.54,.24,.18));lit(b(glass,px,3.66,1.2,.18,.24,.54))
        M(cone,0xc9774f,px,4.12,1.2,.74,.5,.74);d(gold,px,4.46,1.2,.04,.22);pb(gold,px,4.6,1.2,.13,.13,.13)
        // banner on the south face of each pier
        b(gold,px,3.0,1.54,.52,.05,.05);b(s<0?red:teal,px,2.36,1.545,.44,1.22,.03)
        for(let q=0;q<3;q++)b(s<0?red:teal,px-.15+q*.15,1.72,1.545,.1,.08,.03,0,.785)
        icon(s<0?'bell':'paw',px,2.5,1.57,cream)
        block(s*2.95,1.2,.7,.7)
        // flower tubs just outside the gate walk
        d(0xc8784c,s*3.72,.25,1.55,.56,.5);d(0x4f8a46,s*3.72,.52,1.55,.5,.06)
        for(let q=0;q<4;q++)pb([0xff9db8,0xffd56a,0xffffff,0xf27b6b][q],s*3.72+.13*Math.cos(q*1.7),.62,1.55+.13*Math.sin(q*1.7),.17,.15,.17)
      }
      M(gateArc,teal,0,3.25,1.2,1,.38,1)
      // openwork name board: two rails and cut-out letters, so the cat stays visible through it
      for(const y of [3.66,4.3])b(gold,0,y,1.2,3.0,.06,.08)
      for(const s of [-1,1]){b(gold,s*1.47,3.98,1.2,.06,.7,.08);pb(teal,s*1.6,3.98,1.2,.32,.32,.14);pb(gold,s*1.6,3.98,1.26,.13,.13,.04)}
      M(cone,gold,0,4.5,1.2,.44,.4,.16);pb(gold,0,4.74,1.2,.14,.14,.12);pb(gold,0,4.27,1.2,.12,.08,.12)
      // name board lettering (canvas texture, one material shared across rebuilds)
      const sign=game.cache.parkGate12??=(()=>{
        const c=document.createElement('canvas');c.width=512;c.height=96
        const x=c.getContext('2d')
        if(x){x.font='bold 62px sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round'
          x.lineWidth=12;x.strokeStyle='#2f7470';x.strokeText('西郊风铃乐园',256,50);x.fillStyle='#fff3d2';x.fillText('西郊风铃乐园',256,50)}
        const t=new game.T.Texture(c);t.colorSpace='srgb';t.needsUpdate=true
        return new game.T.MeshStandardMaterial({map:t,emissiveMap:t,emissive:0xffffff,emissiveIntensity:0,roughness:.6,alphaTest:.4})
      })()
      sign.emissiveIntensity=night?.7:dusk?.35:0
      const plate=new game.T.Mesh(game.geo.plane12??=new game.T.PlaneGeometry(1,1),sign)
      plate.scale.set(2.8,.53,1);plate.position.set(0,3.98,1.2);plate.userData.dynamic=true;game.holder.add(plate)
      // little wind chimes under the arch sway in the breeze (bottoms stay above 3 m)
      const chimes=[]
      for(const [cx,k] of [[-2.2,0],[-1.95,1],[1.95,2],[2.2,3]]){
        const top=3.25+1.12*Math.sqrt(1-(cx/2.95)**2)-.14
        const o=game.makeObj13(()=>{
          d(0xe8dcc0,0,-.07,0,.012,.14)
          M(cone,k%2?0xbfe6ee:gold,0,-.21,0,.17,.15,.17);pb(k%2?0xbfe6ee:gold,0,-.14,0,.12,.08,.12)
          d(iron,0,-.33,0,.01,.12);b(colors[k+1],0,-.5,0,.09,.2,.012)
        })
        o.position.set(cx,top,1.2);chimes.push([o,k])
      }
      game.motions.push(()=>{for(const [o,k] of chimes)o.rotation.z=.13*Math.sin(game.clock*1.6+k*1.3)+.05*Math.sin(game.clock*3.3+k)})
      // the arch crown and name board cut away while Lion walks the middle of the street behind them
      const crownG=game.group()
      for(const o of game.holder.children.slice(g0,-1))if(o!==crownG&&o.position.y>3.05&&Math.abs(o.position.x)<2.7)crownG.add(o)
      game.batch(crownG)
      game.motions.push(()=>{const p=game.cat.position;crownG.visible=!(Math.cos(game.rot)>.7&&p.z<-1.6&&p.z>-5.6&&Math.abs(p.x)<2.6)})
      // ── shop street: four narrow houses a side, each with its own crown, shopfront, awning and sign
      const shops=[ // wall, trim, crown, height, sign icon, awning
        [0xf3b39a,0x9a4a3c,'gable',3.85,'bell',red],
        [0x9fd1c4,0x2f6f69,'dome',4.05,'paw',teal],
        [0xf6d98f,0xa2632b,'step',4.45,'kite',0xe0812f],
        [0xc6b3e0,0x5d4a86,'tower',4.55,'wave',0x7a62a8],
        [0xa9d4e8,0x3f6f95,'step',3.9,'wave',0x3f6f95],
        [0xf7c9d4,0xa0445c,'gable',4.4,'kite',0xd9576f],
        [0xd8e6a8,0x5f7a2e,'dome',4.05,'bell',0x6b8f3a],
        [0xf6c08f,0x8b3b2f,'tower',4.6,'paw',red]
      ]
      const goodsC=[0xff9db8,0xffd56a,0x7cc6d9,0xf27b6b,0xb79be0,0x8fd17c]
      // everything above the shopfronts goes into one cut-away group per side
      const upper={'-1':game.group(),'1':game.group()},back={'-1':game.group(),'1':game.group()}
      const caps={'-1':game.group(),'1':game.group()},capBack={'-1':game.group(),'1':game.group()}
      for(const s of [-1,1])for(let j=0;j<4;j++){
        const n=j+(s>0?4:0),[wall,trim,crown,h,ic,aw]=shops[n],c0=game.holder.children.length
        const zc=-.15-j*1.8,x=s*4.5,F=o=>s*(2.62-o),south=zc+.87
        // body, plinth, cornice
        b(wall,x,1.15,zc,3.8,2.3,1.74);b(wall,x,(h+2.3)/2,zc,3.8,h-2.3,1.74)
        b(stone,x,.16,zc,3.86,.32,1.8)
        b(trim,x,h+.06,zc,3.94,.12,1.84);b(cream,x,h+.15,zc,3.86,.06,1.8)
        for(const k of [-1,1])b(cream,F(.04),1.3,zc+k*.8,.1,2.6,.13)
        // shopfront: door with transom, display window with goods, fascia
        b(trim,F(.02),.95,zc+.42,.05,1.9,.62)
        b(wood2,F(.04),.76,zc+.42,.05,1.42,.46);pb(gold,F(.07),.8,zc+.28,.05,.05,.05)
        lit(b(glass,F(.04),1.66,zc+.42,.04,.22,.46))
        b(trim,F(.02),1.25,zc-.3,.05,1.16,.82)
        lit(b(glass,F(.04),1.28,zc-.3,.04,.96,.68))
        b(cream,F(.04),1.28,zc-.3,.05,.96,.03)
        b(cream,F(.09),.7,zc-.3,.16,.06,.84)
        for(let q=0;q<3;q++){
          const gz=zc-.52+q*.22,gc=goodsC[(n+q)%6]
          if(q===1){M(cone,gc,F(.09),.88,gz,.13,.18,.13);pb(gc,F(.09),.98,gz,.05,.05,.05)}
          else b(gc,F(.09),.8,gz,.1,.14+.04*q,.12)
        }
        b(trim,F(.03),2.22,zc,.06,.3,1.6);b(cream,F(.05),2.22,zc,.03,.1,1.2)
        // striped awning: high edge 2.95 at the wall, low edge 2.55 and only .43 m out
        for(let q=0;q<5;q++){
          const az=zc-.68+q*.34,ac=q%2?cream:aw
          b(ac,F(.21),2.75,az,.58,.035,.34,0,s*.76)
          b(ac,F(.43),2.5,az,.03,.1,.34)
        }
        // upper floor: two shuttered windows with flower boxes
        for(const wz of [.48,-.1]){
          const z=zc+wz
          b(cream,F(.02),3.42,z,.05,.62,.38)
          lit(b(glass,F(.035),3.44,z,.04,.5,.28))
          b(cream,F(.05),3.44,z,.02,.5,.03)
          for(const k of [-1,1])b(trim,F(.035),3.42,z+k*.21,.04,.58,.11)
          b(wood2,F(.09),3.06,z,.16,.12,.38)
          for(let q=0;q<2;q++)pb(goodsC[(n+q*3+(wz>0?0:1))%6],F(.1),3.16,z-.09+q*.18,.14,.12,.14)
          d(0x5f9b56,F(.1),3.14,z,.12,.06)
        }
        if(h>4.2){pb(trim,F(.01),3.98,zc+.2,.05,.36,.36);lit(pb(glass,F(.03),3.98,zc+.2,.04,.26,.26))}
        // projecting sign with icon (bottom 2.6 m, outer edge .49 m from the wall)
        const sz=zc-.66
        twig(v(F(0),3.1,sz),v(F(.48),3.1,sz),.026,iron);pb(iron,F(.48),3.1,sz,.05,.05,.05)
        lit(pb(cream,F(.38),3.17,sz,.09,.09,.09))
        b(trim,F(.28),2.83,sz,.42,.44,.05);b(cream,F(.28),2.83,sz,.36,.38,.07)
        icon(ic,F(.28),2.83,sz+.045,aw===cream?trim:aw)
        if(j%2===(s>0?0:1))for(let q=0;q<3;q++)d(q===1?gold:0xd9e9ee,F(.18+q*.1),2.52,sz,.025,.12+.02*(q%2))
        // south face: upper window above the southern neighbour, full frontage on the first house
        if(j===0){
          b(trim,s*4.1,1.25,south+.02,.9,1.16,.05);lit(b(glass,s*4.1,1.28,south+.035,.76,.96,.04))
          b(cream,s*4.1,.7,south+.07,.92,.06,.14)
          for(let q=0;q<3;q++)pb(goodsC[(q+n)%6],s*(3.85+q*.25),.8,south+.08,.12,.14,.1)
          b(trim,s*5.6,1.0,south+.02,.56,1.7,.05);b(wood2,s*5.6,.85,south+.035,.46,1.5,.04)
          for(const wx of [3.6,5.4]){
            b(cream,s*wx,3.42,south+.02,.4,.62,.05);lit(b(glass,s*wx,3.44,south+.035,.3,.5,.04))
            for(const k of [-1,1])b(trim,s*wx+k*.22,3.42,south+.035,.11,.58,.04)
            b(wood2,s*wx,3.06,south+.08,.4,.12,.16)
            for(let q=0;q<2;q++)pb(goodsC[(n+q+2)%6],s*wx-.09+q*.18,3.16,south+.09,.14,.12,.14)
          }
          b(aw,s*3.0,2.95,south+.04,.42,1.0,.03);b(gold,s*3.0,3.48,south+.04,.48,.05,.05)
          icon(ic,s*3.0,3.05,south+.065,cream)
          b(trim,x,2.44,south+.02,3.8,.08,.05)
        }else if(h>shops[n-1][3]+.3){
          for(const wx of [3.4,5.2]){b(cream,s*wx,h-.42,south+.02,.36,.42,.05);lit(b(glass,s*wx,h-.41,south+.035,.26,.32,.04))}
        }
        // crowns
        if(crown==='gable'){
          b(wall,x,h+.15,zc,3.7,1.2,1.2).rotation.x=Math.PI/4
          for(const k of [-1,1])b(trim,x,h+.6,zc+k*.47,3.92,.08,1.34).rotation.x=k*Math.PI/4
          b(0x6d3a30,x,h+1.07,zc,3.96,.08,.14)
          for(const k of [-1,1])for(const t of [-.3,.08,.44])b(shade(trim),x,h+.632-.707*t,zc+k*(.502+.707*t),3.92,.035,.09).rotation.x=k*Math.PI/4
          b(wall,s*3.7,h+.66,zc+.5,.56,.5,.42);lit(b(glass,s*3.7,h+.64,zc+.72,.28,.26,.03))
          for(const q of [-1,1])b(trim,s*3.7+q*.16,h+.98,zc+.5,.4,.05,.52,0,-q*.62)
          lit(pb(glass,F(-.01),h+.48,zc,.04,.3,.3));pb(cream,F(-.005),h+.48,zc,.03,.4,.4)
          M(cone,gold,F(.02),h+1.22,zc,.12,.24,.12)
          b(0xb4694c,s*5.5,h+1.0,zc-.38,.3,.8,.3);b(0x5b3b33,s*5.5,h+1.42,zc-.38,.38,.06,.38)
        }else if(crown==='dome'){
          b(trim,x,h+.28,zc,3.8,.18,1.7);b(wall,s*5.4,h+.45,zc,1.6,.5,1.4);b(trim,s*5.4,h+.73,zc,1.7,.08,1.5)
          d(cream,s*3.75,h+.32,zc,1.44,.34);hoop(gold,s*3.75,h+.5,zc,.72,.03)
          e(trim,s*3.75,h+.5,zc,1.46,1.3,1.46)
          for(let q=0;q<4;q++){const a=q*tau/4+.4;lit(pb(glass,s*3.75+.72*Math.cos(a),h+.3,zc+.72*Math.sin(a),.12,.16,.12))}
          d(cream,s*3.75,h+1.24,zc,.26,.24);M(cone,trim,s*3.75,h+1.5,zc,.34,.32,.34);pb(gold,s*3.75,h+1.72,zc,.12,.12,.12)
          // rooftop kite on a mast and two planters on the flat roof behind the dome
          d(iron,s*5.9,h+1.4,zc-.45,.04,2.2);b(cream,s*5.9,h+2.38,zc-.45,.5,.5,.03,0,Math.PI/4)
          b(aw,s*5.9,h+2.38,zc-.43,.36,.36,.03,0,Math.PI/4);twig(v(s*5.9,h+2.04,zc-.43),v(s*5.72,h+1.6,zc-.43),.014,aw)
          for(const k of [-1,1]){b(wood2,s*4.95,h+.78,zc+k*.45,.5,.16,.26);for(let q=0;q<3;q++)pb(goodsC[(q+n+k+2)%6],s*(4.8+q*.15),h+.9,zc+k*.45,.14,.12,.14)}
        }else if(crown==='step'){
          b(trim,s*4.6,h+.1,zc,3.5,1.1,1.1).rotation.x=Math.PI/4
          for(const k of [-1,1])b(shade(trim),s*4.6,h+.52,zc+k*.41,3.52,.03,.06).rotation.x=k*Math.PI/4
          // stepped crown across the south face, so it reads from the park camera
          for(let q=0;q<4;q++){
            const w=3.8-q*.9,y=h+.15+q*.3
            b(wall,x,y,south-.07,w,.3,.14)
            for(const k of [-1,1])b(cream,x+k*(w/2-.08),y+.17,south-.07,.18,.05,.18)
          }
          b(cream,x,h+1.37,south-.07,.3,.05,.18);M(cone,gold,x,h+1.52,south-.07,.16,.26,.16)
          pb(cream,x,h+.62,south,.36,.36,.04);lit(pb(glass,x,h+.62,south+.01,.26,.26,.04))
          for(const k of [-1,1])lit(b(glass,x+k*.85,h+.33,south,.2,.24,.03))
        }else{
          M(pyr,trim,s*4.7,h+.6,zc,3.4/.707,1.0,1.84/.707)
          b(0x6d3a30,s*4.7,h+1.14,zc,.1,.12,.1)
          b(wall,s*5.3,h+.38,zc+.5,.5,.46,.38);lit(b(glass,s*5.3,h+.38,zc+.7,.26,.24,.03))
          M(pyr,trim,s*5.3,h+.78,zc+.5,.62/.707,.36,.48/.707)
          // corner turret at the plaza end of the street
          const tx=s*3.0,tz=-5.88,th=h+.5
          M(oct,wall,tx,th/2,tz,.94,th,.94)
          M(oct,stone,tx,.2,tz,1.02,.4,1.02);M(oct,trim,tx,2.44,tz,1.0,.1,1.0);M(oct,trim,tx,th,tz,1.04,.14,1.04)
          for(const y of [1.5,3.3]){lit(b(glass,tx,y,tz+.47,.22,.5,.04));lit(b(glass,tx-s*.47,y,tz,.04,.5,.22))}
          hoop(cream,tx,th+.08,tz,.56,.03)
          M(cone,trim,tx,th+.8,tz,1.18,1.5,1.18);d(gold,tx,th+1.7,tz,.04,.5)
          pb(gold,tx,th+1.6,tz,.12,.12,.12);b(aw,tx+s*.14,th+1.84,tz,.26,.15,.02)
        }
        // the plaza-end house goes whole into its own group: right behind it even the shopfront would hide Lion
        for(const o of game.holder.children.slice(c0))if(o.isMesh&&(j===3?o!==upper[s]&&o!==back[s]&&o!==caps[s]:o.position.y>2.3))(j===3?back[s]:upper[s]).add(o)
        // a roof-coloured cap closes each cut-away body so the rows read as low shopfronts, not open boxes
        {const P0=game.holder;game.holder=j===3?capBack[s]:caps[s];b(trim,x,2.33,zc,3.9,.07,1.78);b(cream,x,2.38,zc,3.7,.04,1.6);game.holder=P0}
      }
      for(const s of [-1,1]){block(s*4.5,-2.85,3.6,7.4);for(const g of [upper[s],back[s],caps[s],capBack[s]])game.batch(g)}
      // Lion behind a row (on the plaza or the south ring) cuts away that row's upper floors
      game.motions.push(()=>{
        const p=game.cat.position
        for(const s of [-1,1]){
          const behind=Math.cos(game.rot)>.7&&p.z<-6.3&&p.z>-13.5&&p.x*s>1.9&&p.x*s<7.2,close=behind&&p.z>-12.6
          upper[s].visible=!behind;back[s].visible=!close;caps[s].visible=behind;capBack[s].visible=behind&&!close
        }
      })
      // lamps sit on the shop frontage line, inside the shop collision strip
      for(let j=0;j<4;j++)for(const s of [-1,1]){
        const z=.7-j*1.8
        d(iron,s*2.55,.1,z,.2,.2);d(0x37504f,s*2.55,1.35,z,.09,2.7);lampHead(s*2.55,2.78,z);M(cone,0x37504f,s*2.55,3.02,z,.3,.18,.3)
        // hanging flower basket on every post
        d(wood2,s*2.62,1.95,z,.22,.14);for(let q=0;q<3;q++)pb(goodsC[(j*2+q+(s>0?3:0))%6],s*2.62+.06*Math.cos(q*2.1),2.05,z+.06*Math.sin(q*2.1),.12,.1,.12)
      }
    }
    // ── Zone: petal roundabout and the openwork wind-chime clock tower ──
    function zoneHub(){
      // low-poly primitives keep this zone's triangle budget small; E and D are the smooth originals for big shapes
      const E=game.egg,D=game.cyl
      const e=(c,x,y,z,w,h,dd,rz=0,ry=0)=>game.mesh(game.geo.leaf12??=new game.T.SphereGeometry(.5,8,5),c,x,y,z,w,h,dd,rz,ry)
      const d=(c,x,y,z,w,h,dd=w)=>game.mesh(game.geo.rod12??=new game.T.CylinderGeometry(.5,.5,1,12),c,x,y,z,w,h,dd)
      const hoop=(c,x,y,z,r,t)=>{const o=game.mesh(game.geo['hl'+r+','+t]??=new game.T.TorusGeometry(r,t,5,36),c,x,y,z,1,1,1);o.rotation.x=Math.PI/2;return o}
      const [hx,hz]=HUB
      // square-section rod between two points (cheap box instead of a 32-sided twig)
      const bar=(c,ax,ay,az,bx,by,bz,w)=>{
        const dx=bx-ax,dy=by-ay,dz=bz-az,len=Math.hypot(dx,dy,dz)
        const o=b(c,(ax+bx)/2,(ay+by)/2,(az+bz)/2,w,len,w)
        o.quaternion.setFromUnitVectors(v(0,1,0),v(dx/len,dy/len,dz/len))
        return o
      }
      const lit=night||dusk
      // inner garden lawn with the two crossing spokes paved straight through under the arches
      D(0x9fcf7c,hx,.03,hz,8.8,.04)
      for(const [w,dd] of [[1.8,8.8],[8.8,1.8]]){
        b(0xd2a874,hx,.054,hz,w+(w<2?.24:0),.012,dd+(w<2?0:.24))
        b(0xf7e5c2,hx,.058,hz,w,.014,dd)
      }
      // paving rosette under the tower: a chime-dot compass
      D(0xe9d3ae,hx,.062,hz,3.2,.012);hoop(gold,hx,.072,hz,1.05,.035);d(0xf3c46a,hx,.068,hz,.7,.012)
      for(let q=0;q<8;q++){const a=q*tau/8;b(q%2?0xd8a46a:0xc0704a,hx+.72*Math.cos(a),.07,hz+.72*Math.sin(a),.16,.012,.62,0,0,Math.PI/2-a)}
      // four petal beds between the spokes, each a five-petal flower around a little chime fountain
      const bloom=[[0xff8fa3,0xffd1dc],[0xffd36a,0xfff1b8],[0xc79bf0,0xeedcff],[0xff9e6b,0xffe0c4]]
      for(let q=0;q<4;q++){
        const a=q*tau/4+tau/8,cx=hx+3.05*Math.cos(a),cz=hz+3.05*Math.sin(a),[c1,c2]=bloom[q]
        e(0x7a5a3e,cx,.05,cz,2.3,.14,2.3)
        for(let j=0;j<5;j++){
          const pa=a+j*tau/5,px1=cx+.62*Math.cos(pa),pz1=cz+.62*Math.sin(pa)
          e(0x6c9f57,px1,.1,pz1,1.02,.22,.62,0,-pa)
          e(j%2?c1:c2,px1,.2,pz1,.78,.16,.44,0,-pa)
          e(j%2?c2:0xffffff,cx+.86*Math.cos(pa),.27,cz+.86*Math.sin(pa),.2,.14,.2)
        }
        // stone bowl, water and a short jet capped with a gold chime bead
        d(0xd9c7a6,cx,.2,cz,.78,.3);d(0x7cc4d4,cx,.36,cz,.64,.03);hoop(0xc9b28c,cx,.36,cz,.36,.04)
        d(0xbfe9f2,cx,.55,cz,.06,.4);e(0xd9f4fa,cx,.75,cz,.16,.1,.16);e(gold,cx,.82,cz,.08,.08,.08)
      }
      // low clipped hedge on the garden's inner edge, open at the spokes, with topiary cones at each gap
      const cone=game.geo.pine12??=new game.T.ConeGeometry(1,1,9,1)
      for(let q=0;q<4;q++){
        const a=q*tau/4+tau/8
        for(let k=0;k<11;k++){const b2=a-.55+k*.11;e(k%2?0x4f8a4e:0x5a9654,hx+4.15*Math.cos(b2),.25,hz+4.15*Math.sin(b2),.62,.5,.62)}
      }
      for(let q=0;q<4;q++)for(const s of [-1,1]){
        const a=q*tau/4+s*.29,x=hx+4.12*Math.cos(a),z=hz+4.12*Math.sin(a)
        d(0xc9774f,x,.2,z,.5,.4);game.mesh(cone,0x3f7f52,x,.78,z,.34,.95,.34);e(gold,x,1.3,z,.1,.1,.1)
      }
      // ── tower: four piers (blocked) leave the walk-through cross; everything above the arches fades ──
      const stone=0xf4e4c6,stone2=0xe7d3b0,roof=0x3f8f86,roof2=0x56a89a,trim=0xc0704a
      for(const sx of [-1,1])for(const sz of [-1,1]){
        const x=hx+sx*1.4,z=hz+sz*1.4
        b(trim,x,.18,z,.95,.36,.95);b(stone2,x,.42,z,.86,.12,.86)
        b(stone,x,1.6,z,.75,3.2,.75)
        // fluted faces and a capital band
        for(const [fx,fz] of [[sx,0],[0,sz]])for(const k of [-.16,.16])b(stone2,x+fx*.38+(fz?k:0),1.65,z+fz*.38+(fx?k:0),fx?.03:.08,2.2,fz?.03:.08)
        b(trim,x,3.02,z,.88,.14,.88);b(gold,x,3.12,z,.82,.05,.82)
        block(x,z,.75,.75)
        // pier lanterns face the spokes
        for(const [fx,fz] of [[sx,0],[0,sz]]){
          b(0x37504f,x+fx*.46,2.25,z+fz*.46,.05,.05,.05)
          b(0x37504f,x+fx*.5,2.32,z+fz*.5,.22,.06,.22);lampHead(x+fx*.5,2.12,z+fz*.5,.55)
        }
      }
      // arches: lintel, round arch ring, spandrels and keystone on all four sides
      // the lintels fade with the upper tower too, so the cat stays visible in the north passage
      const tower=game.group(),top=game.group(tower),mid=game.group(tower)
      const T0=game.holder;game.holder=mid
      const arc=game.geo.arc12h??=new game.T.TorusGeometry(.88,.1,6,18,Math.PI)
      for(let q=0;q<4;q++){
        const ry=q*tau/4,ox=Math.sin(ry)*1.4,oz=Math.cos(ry)*1.4,along=Math.abs(Math.sin(ry))>.5
        b(stone,hx+ox,3.5,hz+oz,along?.56:3.55,.6,along?3.55:.56)
        const r=game.mesh(arc,trim,hx+ox,2.22,hz+oz,1,1,1);r.rotation.y=ry
        for(const s of [-1,1]){const tx=along?0:s*.9,tz=along?s*.9:0;b(gold,hx+ox+tx,2.22,hz+oz+tz,along?.42:.24,.08,along?.24:.42)}
        b(gold,hx+ox*1.06,3.42,hz+oz*1.06,.3,.42,.3)
      }
      game.holder=top
      // gallery deck with a balustrade
      b(trim,hx,3.88,hz,4.2,.2,4.2);b(stone,hx,4.0,hz,4.0,.06,4.0)
      for(let q=0;q<4;q++){
        const ry=q*tau/4,sx=Math.round(Math.sin(ry)),sz=Math.round(Math.cos(ry))
        b(stone,hx+sx*1.95,4.48,hz+sz*1.95,sz?3.9:.1,.08,sx?3.9:.1)
        for(let k=-1.75;k<=1.751;k+=.35)b(stone2,hx+sx*1.95+(sz?k:0),4.22,hz+sz*1.95+(sx?k:0),.07,.42,.07)
      }
      for(const sx of [-1,1])for(const sz of [-1,1]){b(trim,hx+sx*1.95,4.4,hz+sz*1.95,.2,.7,.2);e(gold,hx+sx*1.95,4.82,hz+sz*1.95,.16,.16,.16)}
      // octagonal openwork chime chamber: slender columns, lace rings and lattice bays
      const R=1.38,cols=[]
      for(let j=0;j<8;j++){const a=j*tau/8+tau/16;cols.push([hx+R*Math.cos(a),hz+R*Math.sin(a)])}
      for(const [x,z] of cols){d(stone,x,5.6,z,.16,3.2);b(trim,x,4.12,z,.26,.16,.26);b(trim,x,7.1,z,.26,.14,.26)}
      const ring=game.geo.lace12??=new game.T.TorusGeometry(R,.035,4,24)
      for(const y of [4.25,6.95]){const o=game.mesh(ring,stone,hx,y,hz,1,1,1);o.rotation.x=Math.PI/2}
      for(let j=0;j<8;j++){
        const [x0,z0]=cols[j],[x1,z1]=cols[(j+1)%8],mx=(x0+x1)/2,mz=(z0+z1)/2
        // a low lace rail, then an open pointed arch with a hanging bead, so the chimes show through
        bar(stone2,x0,4.62,z0,x1,4.62,z1,.035);e(gold,mx,4.62,mz,.08,.08,.08)
        for(const u of [.33,.67])b(stone2,x0+(x1-x0)*u,4.44,z0+(z1-z0)*u,.03,.34,.03)
        bar(stone,x0,6.25,z0,mx,6.86,mz,.05);bar(stone,x1,6.25,z1,mx,6.86,mz,.05)
        b(0x6a4a33,mx,6.62,mz,.012,.3,.012);const bd=e(lit?0xfff1c4:gold,mx,6.44,mz,.1,.13,.1);if(lit)bd.material=game.glow20
        // lace scallop beads along the top ring
        for(const u of [.25,.75])e(stone,x0+(x1-x0)*u,6.82,z0+(z1-z0)*u,.08,.1,.08)
      }
      b(trim,hx,7.28,hz,3.3,.22,3.3);b(gold,hx,7.18,hz,3.1,.04,3.1)
      // hanging chimes: an inner ring of long tubes and an outer ring of short ones
      const chimes=[]
      for(let j=0;j<18;j++){
        const inner=j<6,a=inner?j*tau/6:(j-6)*tau/12+tau/24,r=inner?.42:.96
        const c=game.group(tower);c.position.set(hx+r*Math.cos(a),7.12,hz+r*Math.sin(a))
        const P0=game.holder;game.holder=c
        const len=inner?1.55+(j%3)*.25:.9+(j%4)*.2
        b(0x6a4a33,0,-.14,0,.015,.28,.015)
        d(inner?0xffc94a:[0xf3b84a,0xe39a4a,0xf6e3b0][j%3],0,-.28-len/2,0,inner?.12:.09,len)
        d(0xfff1c4,0,-.28,0,inner?.14:.11,.04)
        const bob=e(inner?0xfff1c4:0xffe2a0,0,-.36-len,0,.12,.1,.12);if(lit)bob.material=game.glow20
        game.holder=P0;chimes.push(c)
      }
      // centre striker: small bell, glowing glass bead and a cat-paw wind catcher
      const bell=game.geo.bell12??=new game.T.ConeGeometry(1,1,14,1,true)
      game.mesh(bell,gold,hx,6.75,hz,.42,.5,.42);e(gold,hx,7.02,hz,.22,.16,.22)
      const glass=E(lit?0xfff3cf:0x8fd3e0,hx,6.05,hz,.42,.55,.42);if(lit)glass.material=game.glow20
      const paw=game.group(tower);paw.position.set(hx,5.5,hz)
      {const P0=game.holder;game.holder=paw
        b(0x6a4a33,0,.12,0,.015,.5,.015)
        for(const s of [-1,1]){e(cream,0,-.28,s*.015,.46,.42,.06);for(let k=0;k<4;k++)e(0xffb4c8,(k-1.5)*.14,-.02-Math.abs(k-1.5)*.05,s*.04,.1,.11,.03);e(0xffb4c8,0,-.32,s*.04,.22,.18,.03)}
        game.holder=P0}
      // clock stage with corner pilasters, cornice and four faces
      b(stone,hx,8.38,hz,2.7,1.98,2.7)
      for(const sx of [-1,1])for(const sz of [-1,1]){b(stone2,hx+sx*1.33,8.38,hz+sz*1.33,.3,1.98,.3);e(gold,hx+sx*1.33,9.48,hz+sz*1.33,.18,.18,.18)}
      b(trim,hx,7.46,hz,3.0,.14,3.0);b(trim,hx,9.36,hz,3.2,.18,3.2);b(gold,hx,9.48,hz,3.0,.06,3.0)
      const faces=[]
      for(let q=0;q<4;q++){
        const a=q*tau/4,sx=Math.round(Math.sin(a)),sz=Math.round(Math.cos(a)),x=hx+1.37*sx,z=hz+1.37*sz
        const face=D(lit?0xfff3cf:0xfffaf0,x,8.35,z,1.45,.06)
        face.rotation.x=Math.PI/2;face.rotation.z=a;if(lit)face.material=game.glow20
        hoop(trim,x,8.35,z,.74,.06).rotation.set(0,a,0)
        for(let k=0;k<12;k++){const ka=k*tau/12,u=.6*Math.cos(ka),w=.6*Math.sin(ka);b(k%3?0x9a5a37:0x3a2a24,x+sz*u+sx*.04,8.35+w,z-sx*u+sz*.04,k%3?.05:.08,k%3?.05:.12,.02,0,0,a).rotation.z=ka+Math.PI/2}
        const hands=game.group(tower);hands.position.set(x+.06*sx,8.35,z+.06*sz);hands.rotation.y=a
        const P0=game.holder;game.holder=hands
        b(0x3a2a24,0,.2,0,.07,.4,.02);const m=b(0x3a2a24,0,.27,0,.045,.56,.02);e(gold,0,0,.01,.1,.1,.04)
        game.holder=P0;faces.push([hands.children[0],m])
      }
      // copper roof: flared skirt, steep pyramid, cat-ear dormers, little lantern and finial
      const pyr=game.geo.pyr12??=new game.T.ConeGeometry(1,1,4,1)
      const skirt=game.mesh(pyr,roof2,hx,9.82,hz,2.5,.75,2.5);skirt.rotation.y=tau/8
      const r1=game.mesh(pyr,roof,hx,10.95,hz,1.95,2.3,1.95);r1.rotation.y=tau/8
      // gold hip ridges and corner beads on the copper roof
      for(const sx of [-1,1])for(const sz of [-1,1]){
        bar(gold,hx+sx*1.36,9.82,hz+sz*1.36,hx,12.08,hz,.06);e(gold,hx+sx*1.74,9.5,hz+sz*1.74,.16,.16,.16)
      }
      for(let q=0;q<4;q++){
        const a=q*tau/4,sx=Math.round(Math.sin(a)),sz=Math.round(Math.cos(a)),x=hx+.98*sx,z=hz+.98*sz
        b(stone,x,10.18,z,sz?.56:.34,.5,sx?.56:.34)
        const w=b(lit?0xfff1c4:0x5f8fa0,x+sx*.18,10.16,z+sz*.18,sz?.3:.02,.3,sx?.3:.02);if(lit)w.material=game.glow20
        // two little ears on each dormer roof
        for(const s of [-1,1]){const ex=x+(sz?s*.17:0),ez=z+(sx?s*.17:0),o=game.mesh(pyr,roof2,ex,10.56,ez,.17,.32,.17);o.rotation.y=tau/8}
        b(roof2,x,10.46,z,sz?.6:.4,.08,sx?.6:.4)
      }
      b(trim,hx,11.62,hz,.86,.1,.86)
      for(const sx of [-1,1])for(const sz of [-1,1])d(stone,hx+sx*.32,12.0,hz+sz*.32,.08,.72)
      const lan=e(lit?0xfff1c4:0xffe8a8,hx,12.0,hz,.42,.5,.42);if(lit)lan.material=game.glow20
      b(trim,hx,12.4,hz,.86,.08,.86)
      const cap=game.mesh(pyr,roof,hx,12.85,hz,.6,.85,.6);cap.rotation.y=tau/8
      d(gold,hx,13.6,hz,.06,1.1);e(gold,hx,13.3,hz,.2,.2,.2);e(gold,hx,13.65,hz,.12,.12,.12)
      const vane=game.group(tower);vane.position.set(hx,14.15,hz)
      {const P0=game.holder;game.holder=vane;e(0x2c3a3a,.1,0,0,.5,.26,.18);e(0x2c3a3a,-.2,.14,0,.22,.22,.2);b(0x2c3a3a,.42,.1,0,.06,.3,.04,0,.5);for(const s of [-1,1])b(0x2c3a3a,-.2+s*.06,.28,0,.06,.1,.04,0,s*.4);game.holder=P0}
      game.holder=T0
      game.batch(top);game.batch(mid)
      let chimeAt=-9
      game.motions.push(()=>{
        const t=game.clock,p=game.cat.position
        for(let j=0;j<chimes.length;j++){const c=chimes[j];c.rotation.z=.16*Math.sin(t*1.7+j*.9);c.rotation.x=.1*Math.sin(t*1.3+j*1.7)}
        paw.rotation.y=.8*Math.sin(t*.5);paw.rotation.z=.12*Math.sin(t*1.1)
        vane.rotation.y=.6*Math.sin(t*.23)
        const now=new Date(),mm=now.getMinutes(),hh=now.getHours()%12+mm/60
        for(const [h,m] of faces){h.rotation.z=-hh*tau/12;m.rotation.z=-mm*tau/60}
        // passing by the tower rings the chimes
        if(Math.hypot(p.x-hx,p.z-hz)<5.2&&t-chimeAt>7){chimeAt=t;[784,988,1175].forEach((f,i)=>setTimeout(()=>game.ding(f),180*i))}
        // keep Lion visible: fade the upper tower (everything above y 3.9) while the cat is behind it
        const dx=hx-p.x,dz=hz-p.z,along=dx*Math.sin(game.rot)+dz*Math.cos(game.rot)
        const across=dx*Math.cos(game.rot)-dz*Math.sin(game.rot)
        const hide=along>0&&along*Math.tan(game.tilt)<14.6&&Math.abs(across)<2.8
        for(const o of tower.children)o.visible=!hide
      })
    }
    // ── Zone: north night-market street with the little theatre ──
    function zoneMarket(){
      const G=game.geo,T=game.T,glow=night||dusk,up=v(0,1,0)
      const lit=o=>{if(glow)o.material=game.glow20;return o}
      const ball=(c,x,y,z,sx,sy=sx,sz=sx)=>game.mesh(G.ball12n??=new T.SphereGeometry(.5,8,6),c,x,y,z,sx,sy,sz)
      const rod=(c,x,y,z,w,h)=>game.mesh(G.rod12n??=new T.CylinderGeometry(.5,.5,1,8),c,x,y,z,w,h,w)
      const wire=(c,a,q,t=.022)=>{const o=rod(c,(a.x+q.x)/2,(a.y+q.y)/2,(a.z+q.z)/2,t,a.distanceTo(q)+.02);o.quaternion.setFromUnitVectors(up,q.clone().sub(a).normalize());return o}
      const festoon=(a,q,s,n,c=0x3a3030)=>{const p=[];for(let j=0;j<=n;j++){const t=j/n;p.push(a.clone().lerp(q,t).add(v(0,-s*4*t*(1-t),0)))}for(let j=1;j<p.length;j++)wire(c,p[j-1],p[j]);return p}
      const flag=(c,x,y,z,w,h,ry)=>game.mesh(G.flag12n??=new T.ConeGeometry(.5,1,3,1),c,x,y,z,w,h,.04,Math.PI,ry)
      const lantern=(c,x,y,z,s=1)=>{rod(0x3a2a24,x,y+.33*s,z,.02,.22*s);rod(gold,x,y+.2*s,z,.2*s,.05*s);rod(gold,x,y-.2*s,z,.2*s,.05*s);lit(ball(c,x,y,z,.36*s,.42*s,.36*s));rod(c,x,y-.32*s,z,.035,.18*s)}
      // ── stalls: planked counters, goods on two shelves, striped pitched awnings, signboards and corner lanterns ──
      const Z=-31.5,F=Z+.62
      const stalls=[[-9,0xc35a4a,'candy'],[1.6,0x3f8a7c,'tea'],[5,0x7a62a6,'lamp']]
      for(const [si,[x,c,kind]] of stalls.entries()){
        b(0x8b5d47,x,.55,Z,2.6,1.1,1.2,.05);b(cream,x,1.13,Z,2.7,.08,1.3)
        for(let q=0;q<6;q++)b(q%2?0x7a4f3c:0x94654d,x-1.08+q*.43,.5,F+.01,.4,.86,.03)
        b(c,x,.98,F+.03,2.62,.16,.04);for(let q=0;q<5;q++)ball(gold,x-1+q*.5,.98,F+.06,.08,.08,.04)
        for(const s of [-1,1])for(const pz of [Z+.5,Z-.55])rod(0x5a3a2a,x+s*1.22,1.65,pz,.09,3.3)
        b(c,x,1.95,Z-.6,2.5,1.7,.1);b(0x5a3a2a,x,2.84,Z-.58,2.56,.1,.14)
        for(const y of [1.62,2.22])b(0xc9a27a,x,y,Z-.44,2.36,.05,.28)
        // awning slats tilt down toward the street; the scalloped valance hangs at the front edge
        for(let q=0;q<6;q++)b(q%2?cream:c,x-1.12+q*.45,3.2,Z-.05,.45,.06,1.55).rotation.x=.28
        b(0x5a3a2a,x,3.42,Z-.78,2.8,.08,.08)
        for(let q=0;q<6;q++)ball(q%2?cream:c,x-1.12+q*.45,2.94,F+.1,.44,.26,.07)
        // signboard on the ridge with a little emblem
        b(0x5a3a2a,x,3.86,Z-.62,1.56,.62,.08);b(cream,x,3.86,Z-.57,1.38,.46,.04)
        for(const s of [-1,1])rod(0x5a3a2a,x+s*.6,3.5,Z-.66,.05,.3)
        const ez=Z-.52
        if(kind==='candy'){rod(0x5a3a2a,x,3.76,ez,.03,.26);const a=d(c,x,3.93,ez,.34,.03);a.rotation.x=Math.PI/2;const q=d(cream,x,3.93,ez+.02,.2,.03);q.rotation.x=Math.PI/2;ball(c,x,3.93,ez+.04,.08)}
        else if(kind==='tea'){ball(c,x,3.84,ez,.36,.28,.1);ball(c,x,4.0,ez,.1);b(c,x+.24,3.88,ez,.18,.05,.05,0,.6);b(c,x-.22,3.86,ez,.06,.2,.05)}
        else{ball(0xd94c45,x,3.86,ez,.26,.3,.08);b(gold,x,4.04,ez,.16,.04,.06);b(gold,x,3.68,ez,.16,.04,.06)}
        // goods
        for(let q=0;q<7;q++){
          const u=x-1.02+q*.34,k=(q+si)%6
          if(kind==='candy'){b(colors[k],u,1.75,Z-.44,.22,.22,.2);ball(colors[(k+2)%6],u,2.34,Z-.44,.2)}
          else if(kind==='tea'){d(q%2?0xf2e6cf:0x6f9e8f,u,1.72,Z-.44,.2,.16);ball(q%3?0x6b4632:0xa65c3c,u,2.34,Z-.44,.24,.2,.2)}
          else{lit(ball(colors[k],u,1.77,Z-.44,.2,.24,.2));lit(ball(colors[(k+3)%6],u,2.37,Z-.44,.2,.24,.2))}
        }
        if(kind==='candy'){
          for(let q=0;q<3;q++){d(0xd8eef0,x-.8+q*.42,1.38,Z+.2,.3,.42);ball([0xff8fa3,gold,0x8fd3e0][q],x-.8+q*.42,1.38,Z+.2,.22);d(0x5a3a2a,x-.8+q*.42,1.62,Z+.2,.32,.05)}
          d(0x8b5d47,x+.7,1.22,Z+.1,.5,.1)
          for(let q=0;q<5;q++){const a=q*1.3,u=x+.7+.16*Math.cos(a),w=Z+.1+.16*Math.sin(a);rod(cream,u,1.45,w,.025,.45);const o=d(colors[q],u,1.7,w,.2,.035);o.rotation.x=Math.PI/2;d(cream,u,1.7,w+.02,.09,.035).rotation.x=Math.PI/2}
        }else if(kind==='tea'){
          b(0x3a3030,x+.6,1.27,Z+.1,.6,.2,.4);ball(0x5e6c6a,x+.6,1.52,Z+.1,.34,.3,.34);b(0x5e6c6a,x+.8,1.55,Z+.1,.16,.05,.05,0,.5)
          for(let q=0;q<4;q++)d(cream,x-.9+q*.3,1.24,Z+.28,.16,.13)
          ball(0xc35a4a,x-.3,1.33,Z+.05,.34,.3,.34);ball(0xc35a4a,x-.3,1.5,Z+.05,.1)
        }else{
          for(let q=0;q<5;q++)lantern(colors[(q+1)%6],x-.9+q*.45,2.45+(q%2)*.12,Z+.62,.7)
          for(let q=0;q<3;q++)lit(ball(colors[q+2],x-.6+q*.6,1.33,Z+.1,.28,.32,.28))
        }
        lantern(0xd94c45,x-1.32,2.55,F+.12);lantern(0xd94c45,x+1.32,2.55,F+.12)
        block(x,-31.6,2.7,1.4)
      }
      // crates and fruit baskets tucked behind the stall line
      for(const [x,z] of [[-10.7,-31.9],[3.3,-32.1],[6.7,-31.8],[-7.25,-32.3]]){
        b(0xa8744f,x,.26,z,.52,.52,.52);b(0x8b5d47,x,.53,z,.56,.04,.56)
        for(let q=0;q<3;q++)ball([0xff8a6a,gold,0x9bcf6a][q],x-.14+q*.14,.62,z+.04*(q-1),.18)
      }
      // ── little theatre: plinth and steps, columns, arched proscenium, marquee, side turrets and a ribbed dome ──
      const tx=-.6,tz=-35.6,fz=tz+1.7
      const wall=0xeed3ac,plum=0x6b4a6e,deep=0x9b3c3c,stone=0xcdb893
      b(stone,tx,.18,tz,8,.36,3.9)
      for(let k=0;k<3;k++)b(stone,tx,(k+1)*.06,fz+.86-k*.24,3.9-k*.25,(k+1)*.12,.26)
      b(wall,tx,2.6,tz,7.4,4.5,3.4);b(0xc9a983,tx,.72,tz+.02,7.5,.72,3.45)
      b(plum,tx,4.98,tz,7.8,.34,3.72);b(wall,tx,5.38,tz-.1,7.2,.5,3.1);b(0xd9a441,tx,5.66,tz-.1,7.4,.08,3.26)
      for(let j=0;j<16;j++)lit(ball(j%2?0xffe2a0:0xfff3cf,tx-3.6+j*.48,4.68,fz+.06,.12))
      // proscenium: gold arch, curtain with folds and a swag
      for(const s of [-1,1])b(gold,tx+s*1.78,1.66,fz+.09,.3,2.6,.14)
      game.mesh(G.arch12n??=new T.TorusGeometry(1.78,.15,6,22,Math.PI),gold,tx,2.96,fz+.09,1,1,1)
      b(deep,tx,1.66,fz+.03,3.3,2.6,.06);e(deep,tx,2.96,fz+.03,3.5,3.4,.06)
      for(let j=-3;j<=3;j++)b(0x7f2f33,tx+j*.44,1.66,fz+.07,.08,2.5,.02)
      e(0xb84a48,tx,4.2,fz+.09,3.1,.42,.08);for(const s of [-1,1])e(0xb84a48,tx+s*1.4,3.4,fz+.1,.3,1.5,.08)
      // four columns carry a front beam
      for(const s of [-1,1])for(const o of [2.45,3.45]){
        const x=tx+s*o
        b(stone,x,.52,fz+.38,.56,.32,.56);d(cream,x,2.5,fz+.38,.36,3.7);b(gold,x,4.4,fz+.38,.54,.2,.54)
      }
      b(plum,tx,4.66,fz+.4,7.6,.3,.56)
      // marquee canopy with bulbs and a sign with a wind-chime emblem
      b(plum,tx,3.06,fz+.62,3.9,.2,1.1);b(gold,tx,2.94,fz+1.16,3.94,.08,.04)
      for(let j=0;j<11;j++)lit(ball(0xfff1c4,tx-1.85+j*.37,2.94,fz+1.2,.1))
      b(0x3d2b4a,tx,3.62,fz+.82,2.5,.76,.1)
      for(const [w,h,y,x] of [[2.62,.07,3.99,0],[2.62,.07,3.25,0],[.07,.8,3.62,-1.28],[.07,.8,3.62,1.28]])b(gold,tx+x,y,fz+.88,w,h,.05)
      for(let j=0;j<10;j++){lit(ball(0xffe2a0,tx-1.12+j*.25,3.99,fz+.92,.07));lit(ball(0xffe2a0,tx-1.12+j*.25,3.25,fz+.92,.07))}
      b(gold,tx,3.85,fz+.9,1.1,.05,.04)
      for(let j=0;j<5;j++){const L=.2+.08*((j*3)%5);rod(gold,tx-.44+j*.22,3.82-L/2,fz+.9,.05,L);ball(0xfff3cf,tx-.44+j*.22,3.8-L,fz+.9,.07)}
      // side bays: arched windows that glow and two posters
      for(const s of [-1,1]){
        const x=tx+s*2.95
        lit(b(0x4b3a5e,x,3.35,fz+.03,.55,.9,.04));lit(e(0x4b3a5e,x,3.8,fz+.03,.55,.42,.04))
        b(0x5a3a2a,x,1.62,fz+.03,.7,1,.03);b(s<0?0x599bbe:0xe0812f,x,1.62,fz+.05,.58,.86,.03)
        ball(cream,x,1.75,fz+.08,.26,.26,.03);ball(gold,x,1.42,fz+.08,.34,.1,.03)
      }
      // front turrets with cone roofs and flags
      const cone=G.cone12n??=new T.ConeGeometry(1,1,10,1)
      for(const s of [-1,1]){
        const x=tx+s*3.75,z=tz+1.45
        d(wall,x,3.1,z,.8,5.6);b(plum,x,5.95,z,.92,.14,.92)
        lit(b(0x4b3a5e,x,4.6,z+.38,.24,.5,.06))
        game.mesh(cone,plum,x,6.6,z,.55,1.2,.55);rod(0x3a2a24,x,7.45,z,.03,.6);flag(colors[s<0?0:2],x+s*.2,7.6,z,.42,.3,0).rotation.z=-s*Math.PI/2
      }
      // drum, ribbed dome, lantern and chime finial
      d(wall,tx,5.95,tz-.25,3.4,.7);b(plum,tx,6.33,tz-.25,3.5,.1,3.5)
      e(plum,tx,6.35,tz-.25,3.3,2.8,3.3)
      for(let j=0;j<8;j++){
        const a=j*tau/8
        let p0=null
        for(let k=0;k<=4;k++){const f=k/4*Math.PI/2,p=v(tx+1.66*Math.cos(f)*Math.cos(a),6.35+1.42*Math.sin(f),tz-.25+1.66*Math.cos(f)*Math.sin(a));if(p0)wire(gold,p0,p,.06);p0=p}
      }
      d(cream,tx,7.95,tz-.25,.62,.5);lit(d(0xfff3cf,tx,7.95,tz-.25,.5,.42))
      game.mesh(cone,plum,tx,8.45,tz-.25,.5,.5,.5);rod(gold,tx,8.95,tz-.25,.05,.7)
      for(let j=0;j<4;j++){const a=j*tau/4;rod(gold,tx+.14*Math.cos(a),8.92,tz-.25+.14*Math.sin(a),.025,.22-.04*j)}
      ball(gold,tx,9.3,tz-.25,.18)
      // pennant strings from the finial to the turrets
      for(const s of [-1,1]){
        const p=festoon(v(tx,8.7,tz-.25),v(tx+s*3.75,7.15,tz+1.45),.35,7,0xf6ecd8)
        for(let j=1;j<p.length-1;j++)flag(colors[(j+(s>0?3:0))%6],p[j].x,p[j].y-.16,p[j].z,.28,.3,Math.atan2(s*3.75,1.7)+Math.PI/2)
      }
      block(tx,tz,7.6,3.6)
      // ── string lights: posts in the gaps between stalls, lantern festoons across the street ──
      const xs=[-10.8,-7.2,-.5,3.3,6.9],zs=-27.05,zn=-30.62
      for(const x of xs)for(const z of [zs,zn]){d(0x37504f,x,.08,z,.3,.16);rod(0x37504f,x,1.75,z,.09,3.5);ball(gold,x,3.55,z,.14)}
      xs.forEach((x,i)=>{
        const p=festoon(v(x,3.4,zs),v(x,3.4,zn),.42,8)
        for(let j=1;j<8;j++)if(j!==4)lit(ball(j%2?0xffd27a:0xff9b7a,p[j].x,p[j].y-.09,p[j].z,.13,.16,.13))
        lantern(i%2?0xe0812f:0xd94c45,x,p[4].y-.42,p[4].z,1.1)
        if(i<xs.length-1){
          const q=festoon(v(x,3.4,zs),v(xs[i+1],3.4,zs),.3,Math.round((xs[i+1]-x)/.6))
          for(let j=1;j<q.length-1;j++)lit(ball(j%3?0xfff1c4:0xffb77a,q[j].x,q[j].y-.08,q[j].z,.12,.15,.12))
          // pennant bunting along the stall side, skipped in front of the arcade awning
          if(i!==1){const r=festoon(v(x,3.3,zn),v(xs[i+1],3.3,zn),.28,Math.round((xs[i+1]-x)/.45),0xf6ecd8)
            for(let j=1;j<r.length-1;j++)flag(colors[(j+i)%6],r[j].x,r[j].y-.15,r[j].z,.26,.3,0)}
        }
      })
    }
    // ── Zone: north-west kite meadow and the ridge of pennants ──
    function zoneKite(){
      const G=game.geo,T=game.T,up=v(0,1,0)
      const ball=(c,x,y,z,sx,sy=sx,sz=sx)=>game.mesh(G.ball12n??=new T.SphereGeometry(.5,8,6),c,x,y,z,sx,sy,sz)
      const rod=(c,x,y,z,w,h)=>game.mesh(G.rod12n??=new T.CylinderGeometry(.5,.5,1,8),c,x,y,z,w,h,w)
      const wire=(c,a,q,t=.022)=>{const o=rod(c,(a.x+q.x)/2,(a.y+q.y)/2,(a.z+q.z)/2,t,a.distanceTo(q)+.02);o.quaternion.setFromUnitVectors(up,q.clone().sub(a).normalize());return o}
      const festoon=(a,q,s,n,c=cream)=>{const p=[];for(let j=0;j<=n;j++){const t=j/n;p.push(a.clone().lerp(q,t).add(v(0,-s*4*t*(1-t),0)))}for(let j=1;j<p.length;j++)wire(c,p[j-1],p[j],.018);return p}
      const flag=(c,x,y,z,w,h,ry)=>game.mesh(G.flag12n??=new T.ConeGeometry(.5,1,3,1),c,x,y,z,w,h,.04,Math.PI,ry)
      const bunting=(p,k=0)=>{for(let j=1;j<p.length-1;j++){const a=p[j-1],q=p[j+1];flag(colors[(j+k)%6],p[j].x,p[j].y-.17,p[j].z,.3,.36,Math.atan2(q.x-a.x,q.z-a.z)+Math.PI/2)}}
      // rolling hill of overlapping mounds; H() samples the surface so props stand on the grass
      const hills=[[-21.8,-30.4,5.6,4.2,2.5,0x8cc56d],[-23.6,-25.8,2.4,3.6,1.6,0x9ed27a],[-16.4,-33.8,5.2,3,1.7,0x93ca72],[-22.6,-35.2,3,2.6,2.1,0x86bf68]]
      const H=(x,z)=>{let y=0;for(const [cx,cz,rx,rz,h] of hills){const q=((x-cx)/rx)**2+((z-cz)/rz)**2;if(q<1)y=Math.max(y,h-1.6*h+1.6*h*Math.sqrt(1-q))}return y}
      for(const [cx,cz,rx,rz,h,c] of hills){e(c,cx,-.6*h,cz,rx*2,3.2*h,rz*2);e(0xa5d681,cx-rx*.18,-.6*h+.06,cz+rz*.12,rx*1.5,3.2*h,rz*1.4)}
      // wildflowers and grass tufts on the slopes
      const tuft=G.tuft12n??=new T.ConeGeometry(.5,1,5,1)
      for(let j=0;j<46;j++){
        const [cx,cz,rx,rz]=hills[j%4],a=hash(j,3.1)*tau,r=Math.sqrt(hash(5.7,j))*.86,x=cx+rx*r*Math.cos(a),z=cz+rz*r*Math.sin(a),y=H(x,z)
        if(y<.08||P.onWalk(x,z))continue
        if(j%3)ball([0xffffff,0xffd36a,0xff8fa3,0xc79bf0][j%4],x,y+.06,z,.16,.12,.16)
        else game.mesh(tuft,0x6aa457,x,y+.15,z,.24,.34,.24)
      }
      // ridge bunting rides up and down over the crest on short poles
      const ridge=[[-24.4,-28.6],[-24.4,-31.4],[-22,-32.6],[-19.4,-33.2],[-16.4,-34],[-13.4,-33.6]],tops=[]
      for(let i=1;i<ridge.length;i++){
        const [a,c0]=ridge[i-1],[x,z]=ridge[i],len=Math.hypot(x-a,z-c0),n=Math.max(1,Math.round(len/1.5))
        for(let k=i>1?1:0;k<=n;k++){const u=a+(x-a)*k/n,w=c0+(z-c0)*k/n,y=H(u,w);rod(0x6a4a33,u,y+.78,w,.07,1.6);ball(gold,u,y+1.6,w,.09);tops.push(v(u,y+1.55,w))}
      }
      for(let j=1;j<tops.length;j++)bunting(festoon(tops[j-1],tops[j],.22,4),j)
      // summit mast with pennant lines running down the slope like a maypole
      const sx=-21.8,sz=-30.4,sy=H(sx,sz)
      // 纸鸢风塔 — the zone landmark: a timber lattice tower with a turning kite-wing pinwheel and a cat-paw vane
      d(0x6a4a33,sx,sy+.14,sz,1.5,.28)
      for(const q of [0,1,2,3]){const a=q*tau/4+tau/8,ox=.55*Math.cos(a),oz=.55*Math.sin(a);const o=rod(0x8a5a3c,sx+ox*.6,sy+2.6,sz+oz*.6,.12,5.3);o.rotation.set(oz*.12,0,-ox*.12)}
      for(const y of [1.2,2.4,3.6])b(0x6a4a33,sx,sy+y,sz,1.1-y*.12,.08,1.1-y*.12)
      b(0xe9a23a,sx,sy+5.2,sz,.56,.5,.56);game.mesh(G.pyr12k??=new T.ConeGeometry(.5,1,4,1),0xc0533a,sx,sy+5.75,sz,.95,.6,.95,0,tau/8)
      ball(gold,sx,sy+6.12,sz,.16);rod(0x6a4a33,sx,sy+6.5,sz,.04,.8)
      const wheel=game.makeObj13(()=>{
        ball(gold,0,0,0,.24,.24,.18)
        for(let q=0;q<4;q++){const w=game.makeObj13(()=>{rod(0x6a4a33,0,.75,0,.04,1.5);b(colors[q],0,1.15,.02,.7,.7,.03).rotation.z=tau/8;b(cream,0,1.15,.04,.34,.34,.03).rotation.z=tau/8;for(let j=0;j<3;j++)flag(colors[(q+j+1)%6],0,.5-j*.22,.05,.16,.2,0)},game.holder);w.rotation.z=q*tau/4;game.batch(w)}
      })
      wheel.position.set(sx,sy+5.2,sz+.36);wheel.userData.dynamic=true;game.batch(wheel)
      const pawVane=game.makeObj13(()=>{ball(0xffb4c8,.25,0,0,.3,.26,.04);for(let q=0;q<4;q++)ball(0xffb4c8,.12+q*.09,.17+Math.abs(q-1.5)*-.04,0,.1,.11,.04);b(0x6a4a33,-.15,0,0,.4,.03,.03)})
      pawVane.position.set(sx,sy+6.85,sz);pawVane.userData.dynamic=true
      game.motions.push(()=>{wheel.rotation.z=game.clock*.9;pawVane.rotation.y=.7*Math.sin(game.clock*.3)})
      for(const [x,z,k] of [[-19.8,-27.2,0],[-24.2,-27,2],[-18.6,-29.6,4]]){
        const y=H(x,z);rod(0x6a4a33,x,y+.6,z,.08,1.2)
        bunting(festoon(v(sx,sy+4.6,sz),v(x,y+1.15,z),.5,8),k)
      }
      // wind-socks swing with the breeze
      const socks=[]
      for(const [x,z,hgt] of [[-24.3,-24.6,2.4],[-15.8,-33.4,2.4]]){
        const y=H(x,z)
        if(x!==sx){d(0x9aa3a2,x,y+hgt/2,z,.08,hgt);d(0x6a4a33,x,y+.08,z,.4,.16)}
        const s=game.makeObj13(()=>{
          hoop(0x9aa3a2,.04,0,0,.2,.025).rotation.set(0,Math.PI/2,0)
          for(let q=0;q<4;q++){const o=d(q%2?cream:0xe2533f,.2+q*.34,0,0,.38-q*.06,.35);o.rotation.z=Math.PI/2}
        })
        s.position.set(x,y+hgt,z);s.userData.dynamic=true;socks.push(s)
      }
      game.motions.push(()=>{const t=game.clock;socks.forEach((s,j)=>{s.rotation.y=-.5+.45*Math.sin(t*.37+j*1.7);s.rotation.z=-.12+.1*Math.sin(t*2.1+j)})})
    }
    // ── Zone: north-east pines, rock wall and stepping stones to the drum tower ──
    function zoneDrum(){
      const G=game.geo,T=game.T
      const ball=(c,x,y,z,sx,sy=sx,sz=sx)=>game.mesh(G.ball12n??=new T.SphereGeometry(.5,8,6),c,x,y,z,sx,sy,sz)
      // rugged rock wall: stacked strata slabs, moss caps, ferns and fallen boulders
      const rocks=[[18.6,-33.2,3.4,4.2],[20.6,-30,2.6,5.4],[21.4,-26.2,2.4,3.8],[17,-34.6,3,3.2],[13.2,-34,2.6,2.6],[15.2,-35.2,2.2,2.4],[19.9,-32,2,3.4],[21.3,-28.1,1.8,4.4]]
      const tone=[0x9b8a76,0xab9a83,0x8a7a68,0xa69279],gem=G.crag12n??=new T.CylinderGeometry(.3,.5,1,5,1)
      for(let [x,z,w,h] of rocks){
        const r=hash(x,z),clear=(x,z)=>{for(let a=0;a<12;a++){const R=w*.78+.35;if(P.onWalk(x+R*Math.cos(a*tau/12),z+R*Math.sin(a*tau/12)))return false}return !P.onWalk(x,z)}
        // the coaster trail runs past the rock wall: crags slide back north until they clear the walk
        for(let k=0;k<14&&!clear(x,z);k++)z-=.4
        // a tall faceted crag with two shoulders and a cap, each turned differently so the faces catch the light
        game.mesh(gem,tone[0],x,h*.42,z,w,h*.95,w*.86,(r-.5)*.2,r*2.6)
        game.mesh(gem,tone[1],x-w*.32,h*.24,z+w*.22,w*.72,h*.5,w*.6,.3,r*4.1)
        game.mesh(gem,tone[2],x+w*.34,h*.3,z+w*.1,w*.62,h*.62,w*.58,-.25,r*5.3)
        game.mesh(gem,tone[3],x+w*.05,h*.82,z-w*.05,w*.66,h*.36,w*.6,(r-.5)*.5,r*7)
        b(0xbcaa90,x-.1*w,h*.5,z+.36*w,w*.62,.12,w*.3,0,.06,r)
        ball(0x5f8f5a,x,h+.02,z,w*.6,.4,w*.5);ball(0x74a560,x-.25*w,h*.62,z+.32*w,w*.3,.18,w*.22)
        for(let q=0;q<3;q++){const a=r*6+q*2.1;game.mesh(G.tuft12n??=new T.ConeGeometry(.5,1,5,1),0x4f8a4e,x+w*.6*Math.cos(a),.3,z+w*.55*Math.sin(a),.5,.6,.5)}
        game.mesh(gem,tone[2],x+w*.6,.2,z+w*.45,.62,.42,.52,0,r*9)
      }
      // a thin cascade slips down the eastern rock into the lake
      const fall=b(0xbfe8f0,21.15,.62,-24.75,.5,1.25,.05);fall.rotation.x=-.31
      b(0xe9f8fb,21.15,.62,-24.71,.18,1.25,.05).rotation.x=-.31
      for(let q=0;q<4;q++)ball(0xf6fcff,20.85+q*.2,.1,-24.05-(q%2)*.12,.26,.14,.22)
      // pines close around the tower so it reads as a hidden clearing
      const pine=G.pine12??=new T.ConeGeometry(1,1,9,1)
      for(const [x,z,h] of [[13.5,-32.2,5.8],[16.3,-32.5,6.6],[14.7,-33.5,5]]){
        d(0x7a4b34,x,h*.22,z,.3,h*.44)
        for(let q=0;q<3;q++)game.mesh(pine,q?0x3e7d5a:0x2f6a4f,x,h*.42+q*h*.2,z,1.5-q*.36,h*.38,1.5-q*.36)
      }
      // flagstones where the clearing meets the tower steps
      for(const [x,z,s] of [[14.05,-27.25,.7],[14.9,-27.6,.55],[13.5,-27.9,.5]])d(0xcdbb9b,x,.032,z,s,.03)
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
      const g=game.tag(a,c,run,make);game.batch(g)
      // Lion walking behind a stall (north of it, close) sees through it
      game.motions.push(()=>{const p=game.cat.position,n=z-h/2-p.z;g.visible=!(Math.cos(game.rot)>.7&&n>-.2&&n<3.2&&Math.abs(p.x-x)<w/2+.6)})
      game.mark(names[i],a,1.5,c-.4,run,13)
      hoop(gold,a,.058,c,.64,.043)
    }
    // kite stand at the meadow's top edge; real kites fly above on long strings
    pavilion(3,2.6,1.6,()=>{
      const [x,z]=STATIONS[3].at,G=game.geo,T=game.T,orange=0xe9a23a
      const ball=(c,x,y,z,sx,sy=sx,sz=sx)=>game.mesh(G.ball12n??=new T.SphereGeometry(.5,8,6),c,x,y,z,sx,sy,sz)
      const rod=(c,x,y,z,w,h)=>game.mesh(G.rod12n??=new T.CylinderGeometry(.5,.5,1,8),c,x,y,z,w,h,w)
      const flag=(c,x,y,z,w,h,rz=Math.PI)=>game.mesh(G.flag12n??=new T.ConeGeometry(.5,1,3,1),c,x,y,z,w,h,.04,rz,0)
      const kite=(c,c2,kx,ky,kz,s)=>{b(c,kx,ky,kz,.4*s,.4*s,.03).rotation.z=.785;b(c2,kx+.07*s,ky+.07*s,kz+.01,.2*s,.2*s,.03).rotation.z=.785;b(0x5a3a2a,kx,ky,kz+.02,.02,.56*s,.02);b(0x5a3a2a,kx,ky+.06*s,kz+.02,.56*s,.02,.02)}
      // counter with planked front, a pegboard of kites and a striped gable roof
      b(0x9c6a43,x,.5,z,2.6,1,1.6,.06);b(cream,x,1.04,z,2.7,.08,1.7)
      for(let q=0;q<6;q++)b(q%2?0x8a5a3a:0xa8744f,x-1.08+q*.43,.48,z+.81,.4,.82,.03)
      b(orange,x,.92,z+.83,2.62,.14,.04)
      for(const s of [-1,1])for(const pz of [z+.72,z-.72])rod(0x6a4a33,x+s*1.22,1.75,pz,.1,3.5)
      b(0xe8cfa0,x,2.15,z-.74,2.45,2.1,.08)
      for(let r=0;r<2;r++)for(let n=0;n<4;n++)kite(colors[(n+r*2)%6],cream,x-.9+n*.6,1.7+r*.75,z-.68,1)
      for(const s of [-1,1])for(let q=0;q<6;q++)b(q%2?cream:orange,x-1.25+q*.5,3.55,z+s*.46,.5,.06,1.05).rotation.x=s*.52
      b(0x6a4a33,x,3.82,z,3,.1,.1);b(0x6a4a33,x,2.8,z+.74,2.6,.1,.1)
      // signboard on the ridge with a kite emblem
      b(0x6a4a33,x,4.3,z,1.4,.6,.08);b(cream,x,4.3,z+.05,1.24,.46,.04)
      kite(orange,0xd94c45,x-.25,4.3,z+.08,.75);for(let j=0;j<3;j++)ball(colors[j],x+.15+j*.2,4.18+.06*(j%2),z+.08,.1,.1,.04)
      // kites for sale on the front beam
      for(let n=0;n<4;n++){
        const kx=x-1+n*.65,ky=2.2+(n%2)*.22
        rod(0xeadfc8,kx,2.6+(n%2)*.11,z+.76,.015,.3-(n%2)*.22)
        for(const s of [-1,1])b(s===1?cream:colors[n],kx+s*.16,ky,z+.84,.46,.46,.04).rotation.z=.785
        for(let j=0;j<3;j++)flag(colors[(n+j+1)%6],kx,ky-.42-j*.17,z+.85,.12,.14,j%2?Math.PI*.8:Math.PI*1.2)
      }
      // string spools, a bucket of pinwheels and a wind-chime on the counter
      for(let n=0;n<4;n++){const o=d(0x8a5a3c,x-1+n*.65,1.2,z+.45,.24,.22);o.rotation.z=Math.PI/2;const q=d(colors[n],x-1+n*.65,1.2,z+.45,.18,.24);q.rotation.z=Math.PI/2}
      d(teal,x+1.05,1.25,z-.25,.32,.36)
      for(let n=0;n<3;n++){const px=x+.95+n*.1,py=1.75+n*.16,pz=z-.25+(n-1)*.08;rod(0x5a3a2a,px,py-.35,pz,.02,.7);for(let q=0;q<4;q++)flag(colors[(n+q)%6],px+.09*Math.cos(q*tau/4),py+.09*Math.sin(q*tau/4),pz+.02,.16,.2,q*tau/4+.4)}
      b(0x6a4a33,x-1.22,2.65,z+.92,.4,.04,.04)
      for(let j=0;j<4;j++){const L=.24+.08*j;rod(0xd9e2e0,x-1.37+j*.1,2.63-L/2,z+.92,.03,L)}
    })
    // kites flying over the hill: a diamond, a cat face, a delta and a long-tailed diamond, each on a spool string
    {
      const [x,z]=STATIONS[3].at,kites=[],G=game.geo,T=game.T
      const ball=(c,x,y,z,sx,sy=sx,sz=sx)=>game.mesh(G.ball12n??=new T.SphereGeometry(.5,8,6),c,x,y,z,sx,sy,sz)
      const flag=(c,x,y,z,w,h,rz)=>game.mesh(G.flag12n??=new T.ConeGeometry(.5,1,3,1),c,x,y,z,w,h,.06,rz,0)
      for(let n=0;n<4;n++){
        const tail=[]
        const k=game.makeObj13(()=>{
          if(n===1){
            e(0xfff3dc,0,0,0,1.25,1.05,.1);for(const s of [-1,1]){flag(0xfff3dc,s*.38,.55,0,.45,.5,s*-.3);flag(0xf18b79,s*.38,.5,.04,.22,.26,s*-.3)}
            for(const s of [-1,1])e(0x3a2a24,s*.24,.08,.06,.12,.16,.04);e(0xf18b79,0,-.08,.06,.12,.08,.04)
            for(const s of [-1,1])for(let j=0;j<2;j++)b(0x3a2a24,s*.42,-.12+j*.08,.06,.28,.015,.01,0,s*(j?.15:-.15))
          }else if(n===2){
            flag(colors[2],0,0,0,1.6,1.1,0);flag(cream,0,-.1,.04,.6,.5,0);b(0x5a3a2a,0,-.1,.06,.03,1,.02);b(0x5a3a2a,0,-.2,.06,1.3,.03,.02)
          }else{
            for(const s of [-1,1])b(s===1?cream:colors[n],s*.34,0,0,.97,.97,.1).rotation.z=.785
            b(0x5a3a2a,0,0,.07,.04,1.36,.02);b(0x5a3a2a,0,.12,.07,1.36,.04,.02)
            e(gold,0,0,.1,.32,.32,.21)
          }
          const L=n===3?9:6
          for(let j=0;j<L;j++){const o=n===2?flag(colors[(n+j)%6],0,-.75-j*.3,0,.22,.26,Math.PI):b(colors[(n+j)%6],0,-.7-j*.32,0,.18,.08,.04);tail.push(o)}
          if(n!==2)for(const s of [-1,1])ball(colors[(n+3)%6],s*.12,-.7,0,.14,.1,.04)
        })
        k.userData.dynamic=true;kites.push([k,n,tail])
      }
      const strings=kites.map(()=>{const o=b(cream,0,0,0,.015,.015,1);o.userData.dynamic=true;return o})
      game.motions.push(()=>{
        const t=game.clock
        kites.forEach(([k,n,tail],j)=>{
          const kx=x-2.6+n*1.9+.5*Math.sin(t*.7+n),ky=7.2+n%2*1.4+.4*Math.sin(t*1.1+n*2),kz=z-2.2-n%2*1.6
          k.position.set(kx,ky,kz);k.rotation.z=.25*Math.sin(t*.9+n)
          tail.forEach((o,q)=>{o.position.x=.12*q*Math.sin(t*3+q*.7+n)*(q/tail.length+.3);o.rotation.z=.5*Math.sin(t*3+q*.7+n)})
          const ax=x-1+n*.65,ay=1.2,az=z+.45,s=strings[j],len=Math.hypot(kx-ax,ky-ay,kz-az)
          s.position.set((kx+ax)/2,(ky+ay)/2,(kz+az)/2);s.scale.set(.018,.018,len)
          s.lookAt(kx,ky,kz)
        })
      })
    }
    // drum tower: two-tier pavilion turned to face the clearing; stone base, red columns, curved eaves, drums at the front
    pavilion(4,3.6,3.6,()=>{
      const [x,z]=STATIONS[4].at,G=game.geo,T=game.T,glow=night||dusk,up=v(0,1,0)
      const th=Math.atan2(12.8-x,-25.4-z),cs=Math.cos(th),sn=Math.sin(th)
      const W=(lx,lz)=>[x+lx*cs+lz*sn,z-lx*sn+lz*cs]
      const V=(lx,y,lz)=>{const [u,q]=W(lx,lz);return v(u,y,q)}
      const lit=o=>{if(glow)o.material=game.glow20;return o}
      const B=(c,lx,y,lz,w,h,dd,ry=0)=>{const [u,q]=W(lx,lz);return b(c,u,y,q,w,h,dd,0,0,th+ry)}
      const D=(c,lx,y,lz,dia,h)=>{const [u,q]=W(lx,lz);return d(c,u,y,q,dia,h)}
      const R=(c,lx,y,lz,dia,h)=>{const [u,q]=W(lx,lz);return game.mesh(G.rod12n??=new T.CylinderGeometry(.5,.5,1,8),c,u,y,q,dia,h,dia)}
      const O=(c,lx,y,lz,sx,sy=sx,sz=sx)=>{const [u,q]=W(lx,lz);return game.mesh(G.ball12n??=new T.SphereGeometry(.5,8,6),c,u,y,q,sx,sy,sz,0,th)}
      const wire=(c,a,q,t)=>{const o=game.mesh(G.rod12n,c,(a.x+q.x)/2,(a.y+q.y)/2,(a.z+q.z)/2,t,a.distanceTo(q)+.02,t);o.quaternion.setFromUnitVectors(up,q.clone().sub(a).normalize());return o}
      const pyr=G.pyr12??=new T.ConeGeometry(1,1,4,1)
      const roof=(y,half,h,c)=>game.mesh(pyr,c,x,y,z,half/.7071,h,half/.7071,0,th+tau/8)
      const red2=0xb0412f,beam=0x8a2f25,paint=0x2f6f6a,tile=0x2f5d57,tile2=0x3f7d72,ridge=0x24473f,stone=0xb7a58d,stoneD=0x9d8f7c,stoneL=0xd8c8a8,wood2=0x5a3a2a
      // stepped stone base, front stairs and a low balustrade open at the front
      B(stoneD,0,.22,0,3.7,.44,3.7);B(stone,0,.62,0,3.4,.36,3.4);B(stoneL,0,.84,0,3.5,.08,3.5)
      B(stone,0,.15,2.32,1.5,.3,.26);B(stone,0,.29,2.06,1.5,.58,.26);for(const s of [-1,1])B(stoneD,s*.86,.36,2.12,.2,.72,.62)
      for(const [lx,lz] of [[-1.6,-1.6],[1.6,-1.6],[-1.6,1.6],[1.6,1.6],[0,-1.6],[-1.6,0],[1.6,0],[-.8,1.6],[.8,1.6]])R(stoneL,lx,1.06,lz,.13,.34)
      B(stoneL,0,1.2,-1.6,3.2,.06,.08);for(const s of [-1,1]){B(stoneL,s*1.6,1.2,0,.08,.06,3.2);B(stoneL,s*1.2,1.2,1.6,.8,.06,.08)}
      // lower hall: red columns, back lattice wall, painted beams and brackets
      for(const [lx,lz] of [[-1.4,-1.4],[1.4,-1.4],[-1.4,1.4],[1.4,1.4],[0,-1.4],[-1.4,0],[1.4,0]]){D(red2,lx,2.02,lz,.26,2.24);B(stoneL,lx,.95,lz,.36,.12,.36);B(gold,lx,3.18,lz,.34,.1,.34);B(paint,lx,3.28,lz,.48,.1,.48)}
      B(0x7a3528,0,2,-1.36,2.6,2,.06);for(let j=-2;j<=2;j++)B(0xc98a4a,j*.5,2,-1.32,.04,1.9,.03);for(const y of [1.4,2,2.6])B(0xc98a4a,0,y,-1.32,2.6,.04,.03)
      for(const s of [-1,1]){B(beam,0,3.04,s*1.4,3,.2,.16);B(beam,s*1.4,3.04,0,.16,.2,3)}
      B(paint,0,2.86,1.43,2.6,.16,.05);for(let j=-2;j<=2;j++)O(gold,j*.5,2.86,1.47,.1,.1,.04)
      for(let j=-5;j<=5;j++)B(beam,j*.24,2.7,1.45,.04,.16-(j%2?0:.06),.03)
      // lower eave: a shallow skirt under a steeper roof gives the curved profile; corner tips curl up with chime bells
      B(wood2,0,3.38,0,3.4,.08,3.4)
      roof(3.58,2.15,.46,tile2);roof(3.97,1.6,1,tile)
      const tips=(y0,h0,i0,o0,hip,apex)=>{
        for(const sx of [-1,1])for(const sz of [-1,1]){
          wire(ridge,V(sx*i0,y0+.06,sz*i0),V(sx*o0,y0+.4,sz*o0),.11);O(gold,sx*o0,y0+.43,sz*o0,.1)
          wire(ridge,V(sx*hip,h0,sz*hip),V(0,apex,0),.08);wire(ridge,V(sx*i0,y0+.04,sz*i0),V(sx*hip,h0,sz*hip),.08)
          R(gold,sx*(o0-.08),y0+.15,sz*(o0-.08),.015,.4);O(gold,sx*(o0-.08),y0-.08,sz*(o0-.08),.1,.13,.1)
        }
      }
      tips(3.35,3.47,2.05,2.5,1.6,4.47)
      // red lanterns hang at the front corners
      for(const s of [-1,1]){R(0x3a2a24,s*1.4,2.85,1.62,.02,.25);O(gold,s*1.4,2.7,1.62,.2,.05,.2);lit(O(0xd94c45,s*1.4,2.48,1.62,.36,.42,.36));R(0xd94c45,s*1.4,2.17,1.62,.03,.2)}
      // upper tier: balcony with railing, lattice windows that glow, plaque, smaller eaves and a gold finial
      B(0x8a5a3c,0,4.15,0,2.4,.12,2.4)
      for(const s of [-1,1]){B(red2,0,4.5,s*1.18,2.36,.05,.05);B(red2,s*1.18,4.5,0,.05,.05,2.36)}
      for(const sx of [-1,0,1])for(const sz of [-1,0,1])if(sx||sz)R(red2,sx*1.18,4.33,sz*1.18,.05,.34)
      B(0xe9d2ad,0,4.8,0,1.7,1.2,1.7)
      for(const [lx,lz,w,dd] of [[0,.87,.9,.04],[0,-.87,.9,.04],[.87,0,.04,.9],[-.87,0,.04,.9]]){
        lit(B(0x4a2f2a,lx,4.78,lz,w,.66,dd))
        B(gold,lx*1.03,4.78,lz*1.03,w>.1?.9:.05,.04,dd>.1?.9:.05)
        B(gold,lx*1.03,4.78,lz*1.03,w>.1?.04:.05,.66,dd>.1?.04:.05)
      }
      for(const sx of [-1,1])for(const sz of [-1,1])D(red2,sx*.86,4.8,sz*.86,.16,1.26)
      B(beam,0,5.42,0,1.95,.14,1.95)
      B(gold,0,5.18,.93,.9,.38,.03);B(0x24302f,0,5.18,.95,.8,.3,.03);O(red2,0,5.18,.98,.18,.18,.05);for(const s of [-1,1])O(gold,s*.26,5.18,.98,.08,.08,.04)
      B(wood2,0,5.5,0,2.6,.06,2.6)
      roof(5.71,1.95,.42,tile2);roof(6.11,1.3,.95,tile)
      tips(5.5,5.64,1.85,2.25,1.3,6.58)
      R(gold,0,6.78,0,.12,.5);O(gold,0,6.8,0,.32);O(gold,0,7.1,0,.18);R(gold,0,7.32,0,.05,.42)
      // three drums face the clearing: a big one on an A-frame, two smaller ones angled toward the middle
      const drum=(lx,y,lz,dia,len,ry,c)=>{
        const [u,q]=W(lx,lz),a=th+ry
        const o=d(c,u,y,q,dia,len);o.rotation.set(Math.PI/2,a,0,'YXZ')
        for(const t of [-1,1]){
          const hu=u+Math.sin(a)*t*len/2,hq=q+Math.cos(a)*t*len/2
          const h=d(cream,hu,y,hq,dia*.94,.03);h.rotation.set(Math.PI/2,a,0,'YXZ')
          hoop(gold,u+Math.sin(a)*t*len*.38,y,q+Math.cos(a)*t*len*.38,dia*.5,.035).rotation.set(0,a,0)
        }
        const g=d(gold,u,y,q,dia*1.02,.06);g.rotation.set(Math.PI/2,a,0,'YXZ')
      }
      // one drum rests inside the hall; the playing drums stand out in front, clear of the eaves
      drum(0,2,0,1.1,.7,0,red2);R(wood2,0,1.22,0,.5,.6)
      const ry=Math.atan2(1.45,5.2-2.3)
      drum(-1.45,1.18,2.3,1.2,.75,ry,red2)
      for(const t of [-1,1]){const lx=-1.45+t*.72*Math.cos(ry),lz=2.3-t*.72*Math.sin(ry);B(wood2,lx,.95,lz,.12,1.9,.12,ry);B(wood2,lx,.06,lz,.16,.12,.6,ry)}
      B(wood2,-1.45,1.92,2.3,1.6,.1,.12,ry);for(let j=0;j<3;j++)O(red2,-1.45+(j-1)*.5*Math.cos(ry),2.04,2.3-(j-1)*.5*Math.sin(ry),.12,.16,.12)
      for(const [lz,c] of [[1.05,teal],[1.75,0xc06a3a]]){drum(-2.55,.8,lz,.66,.46,.5,c);R(wood2,-2.55,.23,lz,.42,.46)}
      wire(cream,V(-.78,.06,2.55),V(-.72,.86,2.62),.05);wire(cream,V(-.62,.06,2.5),V(-.78,.86,2.6),.05)
      for(const [lx,lz] of [[-.72,2.62],[-.78,2.6]])O(cream,lx,.9,lz,.09)
      // stone lanterns stand beside the base
      for(const [lx,lz] of [[2.25,1.1],[-2.3,-.5]]){B(stoneD,lx,.12,lz,.5,.24,.5);R(stone,lx,.55,lz,.2,.65);B(stoneL,lx,.92,lz,.42,.1,.42);lit(B(0xfff1c4,lx,1.1,lz,.28,.26,.28));const [u,q]=W(lx,lz);game.mesh(pyr,stoneD,u,1.36,q,.4,.26,.4,0,th+tau/8)}
    })
    // star-lantern basin under a round gazebo on the lake platform
    pavilion(5,1.4,1.4,()=>{
      // low-poly primitives keep this zone's triangle budget small; E and D are the smooth originals for big shapes
      const E=game.egg,D=game.cyl
      const e=(c,x,y,z,w,h,dd,rz=0,ry=0)=>game.mesh(game.geo.leaf12??=new game.T.SphereGeometry(.5,8,5),c,x,y,z,w,h,dd,rz,ry)
      const d=(c,x,y,z,w,h,dd=w)=>game.mesh(game.geo.rod12??=new game.T.CylinderGeometry(.5,.5,1,12),c,x,y,z,w,h,dd)
      const hoop=(c,x,y,z,r,t)=>{const o=game.mesh(game.geo['hl'+r+','+t]??=new game.T.TorusGeometry(r,t,5,36),c,x,y,z,1,1,1);o.rotation.x=Math.PI/2;return o}
      const [x,z]=STATIONS[5].at,lit=night||dusk
      const bar=(c,ax,ay,az,bx,by,bz,w)=>{
        const dx=bx-ax,dy=by-ay,dz=bz-az,len=Math.hypot(dx,dy,dz)
        const o=b(c,(ax+bx)/2,(ay+by)/2,(az+bz)/2,w,len,w)
        o.quaternion.setFromUnitVectors(v(0,1,0),v(dx/len,dy/len,dz/len))
        return o
      }
      // star-lantern basin in the middle (the solid part of the gazebo)
      D(0xe9d9b8,x,.25,z,2.1,.08);D(0x235075,x,.46,z,1.6,.45);hoop(gold,x,.69,z,.8,.05);d(0x52b6c9,x,.66,z,1.45,.06)
      for(let j=0;j<5;j++){const a=j*1.3,o=e(lit?0xffe08a:j%2?gold:0xff926a,x+.4*Math.cos(a),.76,z+.4*Math.sin(a),.2,.2,.2);if(lit)o.material=game.glow20;e(0xfff0e6,x+.4*Math.cos(a),.69,z+.4*Math.sin(a),.3,.06,.3)}
      if(lit)d(cream,x,.23,z,3.5,.01).material=game.mist20
      // six slender columns (open to the west, where the boardwalk arrives)
      const cols=[]
      for(let j=0;j<6;j++){const a=tau/12+j*tau/6;cols.push([x+1.5*Math.cos(a),z+1.5*Math.sin(a)])}
      for(const [cx,cz] of cols){
        d(cream,cx,.3,cz,.28,.18);d(0xf6eedc,cx,1.55,cz,.13,2.4);b(gold,cx,1.0,cz,.17,.05,.17);b(gold,cx,2.78,cz,.24,.1,.24)
      }
      // lace frieze: scalloped arches between the columns, a star lantern hanging in each bay
      for(let j=0;j<6;j++){
        const [x0,z0]=cols[j],[x1,z1]=cols[(j+1)%6],mx=(x0+x1)/2,mz=(z0+z1)/2
        bar(cream,x0,2.75,z0,mx,2.5,mz,.05);bar(cream,x1,2.75,z1,mx,2.5,mz,.05)
        b(0x5a3a2a,mx,2.4,mz,.015,.2,.015)
        const g=e(lit?0xfff1c4:0xffe39a,mx,2.2,mz,.2,.24,.2);if(lit){g.material=game.glow20;e(cream,mx,2.2,mz,.62,.62,.62).material=game.mist20}
        b(gold,mx,2.33,mz,.14,.04,.14)
      }
      // scalloped eave, ogee dome with gold ribs, lantern cupola and a star finial
      D(teal,x,2.92,z,3.7,.12);D(gold,x,2.84,z,3.8,.05)
      for(let j=0;j<20;j++){const a=j*tau/20;e(j%2?cream:0x3b8fb8,x+1.84*Math.cos(a),2.8,z+1.84*Math.sin(a),.34,.2,.22,0,-a)}
      const dome=game.geo.dome12??=new game.T.ConeGeometry(1,1,12,1)
      game.mesh(dome,0x3b8fb8,x,3.28,z,1.95,.62,1.95);E(0x4aa0c8,x,3.62,z,2.1,.9,2.1)
      for(let j=0;j<6;j++){const a=j*tau/6;bar(gold,x+1.8*Math.cos(a),3.0,z+1.8*Math.sin(a),x+.95*Math.cos(a),3.78,z+.95*Math.sin(a),.05)}
      d(cream,x,4.1,z,.5,.3);for(let j=0;j<4;j++){const a=j*tau/4+tau/8;d(gold,x+.2*Math.cos(a),4.38,z+.2*Math.sin(a),.05,.28)}
      const top=e(lit?0xfff1c4:0xffe8a8,x,4.38,z,.26,.26,.26);if(lit)top.material=game.glow20
      e(0x3b8fb8,x,4.6,z,.44,.2,.44);d(gold,x,4.85,z,.05,.4)
      b(gold,x,5.18,z,.32,.32,.06,0,tau/8);b(gold,x,5.18,z,.32,.32,.06,0,0);e(0xfff1c4,x,5.18,z,.12,.12,.1)
    })
    // pinball arcade at the market, counter facing the street, a bulb-lit marquee and plush prizes
    pavilion(2,5.6,2.6,()=>{
      const [x,z]=STATIONS[2].at,G=game.geo,T=game.T,glow=night||dusk
      const lit=o=>{if(glow)o.material=game.glow20;return o}
      const ball=(c,x,y,z,sx,sy=sx,sz=sx)=>game.mesh(G.ball12n??=new T.SphereGeometry(.5,8,6),c,x,y,z,sx,sy,sz)
      const flag=(c,x,y,z,w,h,rz=0)=>game.mesh(G.flag12n??=new T.ConeGeometry(.5,1,3,1),c,x,y,z,w,h,.05,rz,0)
      b(teal,x,1.7,z-.3,5.4,3.4,2.2,.08)
      b(wood,x,.7,z+.95,5.6,1.4,.7,.05);b(gold,x,1.42,z+.95,5.8,.14,.8)
      for(let j=0;j<8;j++)b(j%2?0x7a3f30:0x9a5340,x-2.45+j*.7,.62,z+1.31,.6,1.06,.03)
      for(let j=-4;j<=4;j++){
        const u=x+j*.6
        b(j%2?red:cream,u,3.6,z+.45,.6,.18,2.4).rotation.x=.22
        e(j%2?red:cream,u,3.3,z+1.55,.6,.5,.26)
        e(colors[(j+6)%6],u,1.75,z+.85,.42,.42,.42)
        const o=e(gold,u,2.4-.2*Math.cos(u*.9),z+.7,.2,.2,.2);if(night||dusk)o.material=game.glow20
      }
      b(0x243e68,x,2.3,z+.82,3.2,1,.06);for(let j=0;j<7;j++)e(0xfff3a9,x-1.3+j*.43,2.3+.25*Math.sin(j*2),z+.86,.1,.1,.04)
      // striped corner pilasters
      for(const s of [-1,1])for(let q=0;q<6;q++)b(q%2?cream:red,x+s*2.75,.3+q*.55,z+.84,.24,.55,.24)
      // marquee board above the awning: navy plate, gold frame, a star and a pinball between two flippers
      b(0x243e68,x,4.45,z+.6,3.6,1.05,.12);e(0x243e68,x,4.95,z+.6,2.4,.9,.12)
      for(const [w,h,y] of [[3.72,.07,4.98],[3.72,.07,3.93]])b(gold,x,y,z+.67,w,h,.05)
      for(const s of [-1,1])b(gold,x+s*1.82,4.45,z+.67,.07,1.1,.05)
      for(let j=0;j<12;j++){lit(ball(0xfff1c4,x-1.65+j*.3,4.95,z+.72,.09));lit(ball(0xfff1c4,x-1.65+j*.3,3.96,z+.72,.09))}
      for(let q=0;q<5;q++)flag(gold,x+.18*Math.sin(q*tau/5),5.08+.18*Math.cos(q*tau/5),z+.69,.22,.34,-q*tau/5)
      ball(0xdfe8ec,x,4.45,z+.72,.36,.36,.2)
      for(const s of [-1,1])b(red,x+s*.75,4.3,z+.71,.7,.14,.06,0,s*.35)
      for(const s of [-1,1])lit(ball(colors[s<0?4:1],x+s*1.35,4.5,z+.72,.3,.3,.12))
      // plush cat prizes sitting on the counter ends
      for(const [px,c] of [[-2.45,0xfff3dc],[-1.95,0xf0a35a],[1.95,0x9aa3a2],[2.45,0xfff3dc]]){
        const u=x+px,w=z+1.05
        ball(c,u,1.66,w,.32,.3,.28);ball(c,u,1.92,w+.02,.28,.25,.25)
        for(const s of [-1,1])flag(c,u+s*.08,2.08,w+.02,.1,.12,0)
        ball(0x3a2a24,u-.05,1.94,w+.14,.04);ball(0x3a2a24,u+.05,1.94,w+.14,.04)
      }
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
            // sit forward of the chair back / carousel pole (seat-local +z)
            const k=i?.27:.17,q=angle+Math.PI/2
            game.cat.position.set(x+r*Math.sin(angle)+k*Math.sin(q),y+(i?.14:.48),z+r*Math.cos(angle)+k*Math.cos(q))
            game.cat.rotation.y=angle+Math.PI/2
          }
        }
      })
    }
    // ── Zone: woodland belts, garden shrubs and the northern ridge ──
    // Trees never stand within a sightline south of a walkable cell, so Lion stays in view.
    function zoneForest(){
      const trees=[],reserved=[[-7.6,7.6,-6.4,3.4],[-16.6,-7.4,-14,-1.2],[7.2,16.4,-14,-1.2],[-12,9,-38,-30.2],[13,18.4,-32.4,-27.2],[-22,-17.6,-25,-22],...P.SPOTS.filter(s=>s.plot).map(s=>s.kind==='ride'?[s.plot[0]-1,s.plot[1]+1,s.plot[2],s.plot[3]+3.2]:s.plot),[-24,-19.4,-7.5,-2.3]]
      const walkNear=(x,z,r)=>{for(let a=0;a<8;a++){const u=x+r*Math.cos(a*tau/8),w=z+r*Math.sin(a*tau/8);if(P.onWalk(u,w)||P.onBridge(u,w))return true}return P.onWalk(x,z)}
      const hidesWalk=(x,z,h)=>{for(let k=.8;k<h*1.35;k+=.7)for(const dx of [-1,0,1])if(P.onWalk(x+dx,z-k)||P.onBridge(x+dx,z-k))return true;return false}
      const nearWater=(x,z,r)=>{for(let a=0;a<6;a++)if(P.onWater(x+r*Math.cos(a*tau/6),z+r*Math.sin(a*tau/6)))return true;return false}
      const big=P.OUTLINE.map(([x,z])=>[x*1.22,(z+16)*1.18-16])
      // low-poly kit: ~56-tri crowns, 6-sided trunks, 7-sided cones
      const crown=game.geo.crown12??=new game.T.SphereGeometry(.5,7,5)
      const stem=game.geo.stem12??=new game.T.CylinderGeometry(.42,.5,1,6,1)
      const spire=game.geo.spire12??=new game.T.ConeGeometry(1,1,7,1)
      const droop=game.geo.droop12??=new game.T.ConeGeometry(1,1,8,1,true)
      const C=(c,x,y,z,w,h,dd,rz=0,ry=0)=>game.mesh(crown,c,x,y,z,w,h,dd,rz,ry)
      const winter=season===3,snow=0xf2f6f8
      // species palettes per season [spring, summer, autumn, winter]
      const pal={
        oak:[[0x8cc069,0x7bb35e,0x9fcf74],[0x5a9a5a,0x4e8f55,0x6aa862],[0xd9912f,0xc9a04a,0xb5763a],[0x6c9484,0x7c9f8c,0x5d8576]],
        maple:[[0xa04a5a,0xb35a62],[0x9b4a52,0xb8574a],[0xe0502f,0xf0752f],[0x8a5a50,0x9a6a5a]],
        blossom:[[0xffb6c8,0xffc9d6],[0x7cb860,0x8cc069],[0xe98a3c,0xf0a850],[0xf28aa8,0xffd0dc]],
        poplar:[[0x6aa25a],[0x4f8a4e],[0xe3c04a],[0x5f7f6a]],
        pine:[[0x3e7d5a,0x2f6a4f],[0x3e7d5a,0x2f6a4f],[0x3e7d5a,0x2f6a4f],[0x3e7d5a,0x2f6a4f]],
        birch:[[0xb6d672,0xc6e08a],[0x9cc86a,0xa9d47a],[0xf2d04a,0xe6b83a],[0xc9d2b8,0xd8ddc8]],
        willow:[[0xa9d47a],[0x8cc069],[0xc9c060],[0x9fb98a]]
      }
      const pick=(k,r)=>{const l=pal[k][season];return l[Math.floor(r*l.length)%l.length]}
      const species=(x,z,r)=>{
        if(nearWater(x,z,3.2))return r<.45?'willow':r<.7?'birch':'oak'
        if(x>8&&z<-23)return r<.6?'pine':r<.8?'oak':'maple'
        if(x<-13&&z<-13)return r<.4?'pine':r<.65?'poplar':r<.85?'oak':'birch'
        if(z>-11)return r<.38?'blossom':r<.58?'poplar':r<.85?'oak':'maple'
        return r<.42?'oak':r<.6?'maple':r<.74?'poplar':r<.86?'pine':'birch'
      }
      const plant=(k,x,z,s,r)=>{
        const lean=(r-.5)*.08
        if(k==='pine'){
          const h=(4.4+r*2.6)*s
          game.mesh(stem,0x6a4330,x,h*.14,z,.26*s,h*.28,.26*s)
          for(let q=0;q<3;q++){const w=(1.5-q*.38)*s;game.mesh(spire,q?pal.pine[0][0]:pal.pine[0][1],x,h*(.38+q*.2),z,w,h*.34,w,0,r*q)}
          if(winter)game.mesh(spire,snow,x,h*.86,z,.42*s,h*.14,.42*s)
          return h
        }
        if(k==='poplar'){
          const h=(4.8+r*2)*s
          game.mesh(stem,0x7a4b34,x,h*.12,z,.22*s,h*.24,.22*s)
          C(pick(k,r),x,h*.56,z,1.15*s,h*.82,1.1*s,lean)
          C(pick(k,1-r),x+.12*s,h*.42,z+.1,1.0*s,h*.4,1.0*s)
          return h
        }
        if(k==='birch'){
          const h=(3.6+r*1.6)*s
          game.mesh(stem,0xf1efe6,x,h*.32,z,.2*s,h*.64,.2*s,lean)
          for(const y of [.2,.38,.52])b(0x3a3530,x,h*y,z+.1*s,.21*s,.05,.02)
          C(pick(k,r),x-.35*s,h*.72,z,1.2*s,1.4*s,1.1*s);C(pick(k,1-r),x+.38*s,h*.82,z+.1,1.0*s,1.2*s,1.0*s)
          return h
        }
        if(k==='willow'){
          const h=(3.4+r*1.2)*s
          game.mesh(stem,0x6d4a36,x,h*.3,z,.34*s,h*.6,.34*s,lean)
          C(pick(k,r),x,h*.86,z,2.2*s,1.1*s,2.1*s)
          game.mesh(droop,pick(k,1-r),x,h*.5,z,1.15*s,h*.66,1.1*s)
          return h
        }
        // round crowns: oak, maple and the blossom trees (plum blossom in winter)
        const h=(k==='blossom'?3.2+r*1.2:3.8+r*2)*s,n=k==='oak'&&r>.45?3:2
        game.mesh(stem,k==='blossom'?0x5a3a32:0x7a4b34,x,h*.24,z,.3*s,h*.48,.3*s,lean)
        if(k==='blossom')for(const q of [-1,1])b(0x5a3a32,x+q*.32*s,h*.5,z,.07,h*.36,.07,0,q*.6)
        for(let j=0;j<n;j++){
          const a=r*7+j*2.4,o=n===3?.62:.48
          C(pick(k,(r+j*.37)%1),x+o*s*Math.cos(a),h*(.66+.06*j),z+.35*o*s*Math.sin(a),(2.0-.25*j)*s,(1.9+r*.5)*s,(1.9-.2*j)*s,0,a)
        }
        if(winter&&k!=='blossom')C(snow,x,h*.66+1.0*s,z,1.5*s,.5*s,1.4*s)
        return h
      }
      // jittered cells with noise clearings, so groves and glades replace the old grid
      for(let gx=-34;gx<=34;gx+=1.9)for(let gz=-46;gz<=9;gz+=1.9){
        const n=hash(Math.floor(gx/7),Math.floor(gz/7))*.6+hash(gx*.37,gz*.53)*.4
        if(n<.3)continue
        const x=gx+(hash(gx,gz)-.5)*1.7,z=gz+(hash(gz,gx)-.5)*1.7
        if(z>4.4&&Math.abs(x)<11.5||z>9.4&&z<15.6)continue
        if(P.onWalk(x,z)||walkNear(x,z,1.35)||P.onWater(x,z)||nearWater(x,z,.9)||!inPoly(x,z,big)||reserved.some(([a,c,f,g])=>x>a&&x<c&&z>f&&z<g))continue
        const r=hash(x*3,z*5),k=species(x,z,hash(z*7,x*2)),s=.75+hash(x*11,z*13)*.6
        const est=(k==='pine'?6:k==='poplar'?6.4:k==='blossom'?4:5)*s
        if(hidesWalk(x,z,est)){
          // low garden shrubs and flowering bushes instead of a tall tree
          if(r<.65){
            C(pick('oak',r),x,.4,z,1.2+r*.5,.8+r*.3,1.1+r*.4)
            if(r<.35)for(let q=0;q<3;q++)C(winter?pal.blossom[3][q%2]:[0xff9db8,0xffd56a,0xffffff][q],x+.4*Math.cos(q*2.1+r*5),.78,z+.3*Math.sin(q*2.1+r*5),.22,.18,.22)
          }
          continue
        }
        plant(k,x,z,s,r)
        trees.push([x,z,k==='pine'||k==='poplar'?1.3:1.9*s])
      }
      game.parkTrees12=trees
      // the ridge beyond the north edge: layered low-poly hills with a fringe of distant firs
      const hill=game.geo.hill12??=new game.T.SphereGeometry(.5,12,5,0,tau,0,Math.PI/2)
      for(let k=0;k<14;k++){
        const x=k*6.2-40,h=9+5*Math.sin(k*1.7)+3*Math.cos(k*.6),z=-48-2*Math.sin(k)
        game.mesh(hill,[0x5f8f68,0x6f9e6c,0x7aa874][k%3],x,0,z,15,h*2,11)
        game.mesh(hill,[0x86b07a,0x7aa874,0x92ba84][k%3],x+3,0,z+6,9,h*.9,7)
        for(let q=0;q<3;q++)game.mesh(spire,0x3f6f55,x-4+q*3.6,h*(.55+.1*Math.sin(q+k)),z+2.4,.9,2.2,.9)
      }
    }
    // ── Lamps: along every path, on the outer edge, plus a few warm point lights after dusk ──
    // lamp posts and benches, shared with add-ons (string-light poles keep clear of them)
    const fixtures=game.parkFixtures12=[]
    const inPlot=(x,z,m=0)=>P.SPOTS.some(({plot:p})=>p&&x>p[0]-m&&x<p[1]+m&&z>p[2]-m&&z<p[3]+m)
    // ── Street furniture between the lamps, and the landmarks that give each zone its own look ──
    function zoneDetails(){
      const bead=game.geo.bead12??=new game.T.SphereGeometry(.5,6,4),pb=(c,...r)=>game.mesh(bead,c,...r)
      const iron=0x37504f,plank=0x9c6a43,flowers=[0xff9db8,0xffd56a,0xffffff,0xf27b6b,0xc79bf0,0xff9e6b]
      const bench=(x,z,ry)=>{
        const g=game.makeObj13(()=>{
          for(let q=0;q<3;q++)b(plank,0,.44,-.12+q*.12,1.5,.05,.1)
          for(let q=0;q<2;q++)b(plank,0,.7+q*.16,-.24,1.5,.09,.04)
          for(const sx of [-.66,.66]){b(iron,sx,.22,0,.06,.44,.42);b(iron,sx,.62,-.24,.06,.5,.05);b(iron,sx,.56,.06,.06,.05,.36)}
        })
        g.position.set(x,0,z);g.rotation.y=ry;game.batch(g)
      }
      const bed=(x,z,ry,k)=>{
        const g=game.makeObj13(()=>{
          b(0xc9a77f,0,.13,0,1.7,.26,.8);b(0x5d9a4e,0,.27,0,1.56,.05,.66)
          for(let q=0;q<7;q++)pb(flowers[((q+k)%6+6)%6],-.62+q*.21,.38+(q%2)*.05,(q%2?.16:-.14),.2,.18,.2)
          game.mesh(game.geo.tuft12d??=new game.T.ConeGeometry(.5,1,5,1),0x4f8a46,0,.5,0,.3,.5,.3)
        })
        g.position.set(x,0,z);g.rotation.y=ry;game.batch(g)
      }
      const bin=(x,z)=>{d(iron,x,.38,z,.36,.7);d(teal,x,.62,z,.4,.12);d(iron,x,.77,z,.3,.06)}
      let k=0
      for(const s of P.WALK){
        if(s.k!=='s'||s.t==='spoke'||s.t==='market')continue
        const [pts,w]=s.v
        for(let i=1;i<pts.length;i++){
          const [a,c]=pts[i-1],[x,z]=pts[i],len=Math.hypot(x-a,z-c),nx=(z-c)/len,nz=-(x-a)/len
          for(let t=len>9?5.5:len*.55;t<len-1.2;t+=6.2){
            // prefer the north/far side so nothing tall-ish sits between Lion and the camera
            for(const side of nz>0?[-1,1]:[1,-1]){
              const off=w/2+.62,u=a+(x-a)*t/len+side*nx*off,q=c+(z-c)*t/len+side*nz*off
              if([[0,0],[.75*nz,-.75*nx],[-.75*nz,.75*nx]].some(([du,dq])=>P.onWalk(u+du,q+dq)||P.onWater(u+du,q+dq)||P.onBridge(u+du,q+dq))||inPlot(u,q,.8))continue
              const ry=Math.atan2(-side*nx,-side*nz),kind=k++%3
              fixtures.push([u,q])
              if(kind===1)bed(u,q,ry,k);else{bench(u,q,ry);if(kind===2)bin(u+Math.cos(ry)*1.05,q-Math.sin(ry)*1.05)}
              game.parkFurniture12=k
              break
            }
          }
        }
      }
      // 暖阳花园: warm parterres round the carousel's west side
      for(const [x,z] of [[-16.8,-6],[-17.2,-9.4],[-16.6,-12.4]])if(!P.onWalk(x,z))bed(x,z,Math.PI/2,Math.round(x))
      // 月牙湖: a little chime lighthouse on the far shore, its lamp glowing after dusk
      {const x=27.6,z=-11
        d(0x9aa3a2,x,.25,z,1.6,.5);d(0xf7f1e4,x,2.1,z,.9,3.4);for(const y of [1.2,2.4])d(0xd9574a,x,y,z,.93,.4)
        d(0x37504f,x,3.95,z,1.1,.12);const lit=d(night||dusk?0xfff1c4:0xbfe6ee,x,4.3,z,.62,.6);if(night||dusk)lit.material=game.glow20
        game.mesh(game.geo.cone12??=new game.T.ConeGeometry(.5,1,12),0xd9574a,x,4.9,z,1,.7,1);pb(gold,x,5.32,z,.16,.16,.16)
        block(x,z,1.6,1.6)}
    }
    function zoneLights(){
      // low-poly primitives keep this zone's triangle budget small; E and D are the smooth originals for big shapes
      const E=game.egg,D=game.cyl
      const e=(c,x,y,z,w,h,dd,rz=0,ry=0)=>game.mesh(game.geo.leaf12??=new game.T.SphereGeometry(.5,8,5),c,x,y,z,w,h,dd,rz,ry)
      const d=(c,x,y,z,w,h,dd=w)=>game.mesh(game.geo.rod12??=new game.T.CylinderGeometry(.5,.5,1,12),c,x,y,z,w,h,dd)
      const hoop=(c,x,y,z,r,t)=>{const o=game.mesh(game.geo['hl'+r+','+t]??=new game.T.TorusGeometry(r,t,5,36),c,x,y,z,1,1,1);o.rotation.x=Math.PI/2;return o}
      let n=0
      const pyr=game.geo.pyr12??=new game.T.ConeGeometry(1,1,4,1)
      const nearFix=(x,z,r)=>fixtures.some(([u,q])=>Math.hypot(u-x,q-z)<r)
      const queues=[...P.STATIONS,...P.SPOTS].map(s=>s.queue)
      const hidesQueue=(x,z)=>queues.some(([u,q])=>Math.abs(u-x)<.8&&z-q>.8&&z-q<4.5)
      const near=(x,z,r)=>{for(let a=0;a<8;a++){const u=x+r*Math.cos(a*tau/8),w=z+r*Math.sin(a*tau/8);if(P.onWalk(u,w)||P.onBridge(u,w))return true}return false}
      // wind-chime lamp post: plinth, fluted post, gold collar, lantern with a little roof and two chime tails
      const lamp=(u,q)=>{
        fixtures.push([u,q])
        d(0x37504f,u,.08,q,.32,.16);b(0x2f4544,u,.22,q,.2,.14,.2)
        d(0x37504f,u,1.3,q,.09,2.4);b(gold,u,.95,q,.14,.06,.14);b(0x2f4544,u,2.42,q,.26,.06,.26)
        const h=e(night||dusk?0xfff1c4:cream,u,2.64,q,.38,.4,.38);if(night||dusk)h.material=game.glow20
        const r=game.mesh(pyr,0x2f6f69,u,2.95,q,.24,.2,.24);r.rotation.y=tau/8
        e(gold,u,3.1,q,.08,.08,.08)
        // after dusk: a soft halo round the lantern and a warm pool of light on the path
        if(night||dusk){e(cream,u,2.64,q,.9,.9,.9).material=game.mist20;d(cream,u,.075,q,night?2.8:2.2,.01).material=game.mist20;d(cream,u,.08,q,1.3,.01).material=game.mist20}
        for(const s of [-1,1])b(gold,u+s*.13,2.3,q,.025,.2,.025)
        n++
      }
      for(const s of P.WALK){
        if(s.k!=='s'||s.t==='spoke')continue
        const [pts,w]=s.v
        for(let i=1;i<pts.length;i++){
          const [a,c]=pts[i-1],[x,z]=pts[i],len=Math.hypot(x-a,z-c),nx=(z-c)/len,nz=-(x-a)/len
          for(let t=2.4;t<len-1;t+=6.2){
            for(const side of nz>0?[-1,1]:[1,-1]){
              const u=a+(x-a)*t/len+side*nx*(w/2+.4),q=c+(z-c)*t/len+side*nz*(w/2+.4)
              if(P.onWalk(u,q)||P.onWater(u,q)||P.onBridge(u,q)||inPlot(u,q,.5)||nearFix(u,q,1.1)||hidesQueue(u,q))continue
              lamp(u,q)
              break
            }
          }
        }
      }
      // a ring of lamps around the tower garden, set back from the walk on the diagonals
      for(let q=0;q<8;q++){
        const a=q*tau/8+tau/16,x=HUB[0]+7.35*Math.cos(a),z=HUB[1]+7.35*Math.sin(a)
        if(P.onWalk(x,z)||near(x,z,.3))continue
        lamp(x,z)
      }
      // shore promenade lamps on the land side, facing the lake
      for(const z of [-17.4,-11.2])if(!P.onWalk(15.75,z)&&!near(15.75,z,.25))lamp(15.75,z)
      // warm point lights after dusk (nine in the scene, one is the shared arrival light): tower garden, gate, market, rides, gazebo
      for(const [x,y,z,p] of [[0,3.2,-9.9,1.1],[-2,3,-29,1.2],[0,3,1.8,1],[22,2.3,-14.6,1],[-12,3.2,-9.4,1],[11.8,3.2,-9.4,1],[15.6,3.4,-27.6,.9],[-18.8,2.6,-21.6,.8]])game.lightAt(x,y,z,p)
      return n
    }
    zoneDetails();zoneForest();zoneLights()
    // queue rings and labels for the new spots (games add their own booth labels), then the add-on builders
    for(const sp of P.SPOTS){
      const [x,z]=sp.queue
      hoop(gold,x,.058,z,.6,.04)
      if(sp.kind!=='game')game.mark(sp.name,x,1.5,z-.4,()=>game.parkVisit12(sp.id),13)
    }
    const kit={P,b,e,d,hoop,block,twig,v,lampHead,hash,night,dusk,season,tau,cream,red,teal,gold,wood,colors,inPoly}
    for(const f of game.parkAddons12)try{f(kit)}catch(err){console.error('park add-on failed',err)}
    // Spatial batching: the global pass would merge every copy of a shape across the whole park into
    // one instanced mesh whose bounds cover everything, so nothing could be frustum-culled. Bucket the
    // heavier static meshes into 16 m cells (ground slabs and cheap shapes in one shared batch) and batch each cell on its own.
    const cells={},W=game.world
    for(const o of [...W.children]){
      if(!o.isMesh||o.userData.dynamic)continue
      const geo=o.geometry,tris=(geo.index?geo.index.count:geo.attributes.position.count)/3
      // cheap shapes (boxes, small cones) stay in one park-wide batch: splitting them costs calls, saves nothing
      const big=Math.max(o.scale.x,o.scale.z)>9||tris<50
      const k=big?'big':Math.floor((o.position.x+48)/16)+','+Math.floor((o.position.z+60)/16)
      ;(cells[k]??=game.group(W)).add(o)
    }
    for(const g of Object.values(cells)){
      game.batch(g)
      // tiny trims (beads, bolts, slats) add nothing to the shadow map: keep them out of the shadow pass
      for(const m of g.children)if(m.isInstancedMesh&&m.castShadow){
        m.geometry.boundingSphere||m.geometry.computeBoundingSphere()
        let big=0;const M=new game.T.Matrix4()
        for(let i=0;i<m.count;i++){m.getMatrixAt(i,M);big=Math.max(big,M.getMaxScaleOnAxis())}
        if(big*m.geometry.boundingSphere.radius<.16)m.castShadow=false
      }
    }
    game.parkCells12=Object.keys(cells).length
    // small loose meshes (chimes, lanterns, trims, add-on details) skip the shadow pass too
    W.updateMatrixWorld(true)
    W.traverse(o=>{
      if(!o.isMesh||o.isInstancedMesh||!o.castShadow)return
      o.geometry.boundingSphere||o.geometry.computeBoundingSphere()
      if(o.geometry.boundingSphere.radius*o.matrixWorld.getMaxScaleOnAxis()<.22)o.castShadow=false
    })
  }
}
