export function registerPond21(game) {
  // Fish live in exactly one inventory. The catch log and the shareable
  // cottage profile are deliberately not sources, nor are they updated here.
  const stores = ['pond21','tank20','fish']
  const limit = 24
  const changed = '鱼获已经变化，请重新选择。'
  const failed = '保存失败，鱼仍在原处。请检查本机存储空间。'
  const label = fish => fish.nickname || fish.name
  const rows = key => Array.isArray(game.purse?.[key]) ? game.purse[key] : []
  const inspect = raw => game.inspectCatch21(raw)
  function yardFish21() {
    const seen = new Set()
    return rows('pond21').map(inspect).filter(f => f && !seen.has(f.id) && seen.add(f.id)).slice(0,limit)
  }
  function update(id,action,text) {
    if(game.tourCode19 || !game.purse) return '回到自己家再照料鱼塘吧。'
    if(!id || typeof id !== 'string') return changed
    let from,index,raw
    for(const key of stores) {
      const list = rows(key)
      for(let i=0;i<list.length;i++) {
        if(inspect(list[i])?.id !== id) continue
        if(from) return changed
        from=key; index=i; raw=list[i]
      }
    }
    if(!from || (action==='pond21' ? from==='pond21' : from!=='pond21')) return changed
    const fish={...raw,...inspect(raw),len:raw.len ?? raw.cm}
    const next=rows(from).slice()
    if(stores.includes(action)) {
      if(game.purse[action]!=null && !Array.isArray(game.purse[action])) return '容器数据异常，暂时无法移入。'
      if(action==='pond21' && rows(action).length>=limit) return '塘里住满了 24 尾鱼，先腾出一个空位吧。'
      if(action==='tank20' && rows(action).length>=6) return '鱼缸已满，先从缸里移出一尾吧。'
      next.splice(index,1)
      if(!game.commitCatch21({[from]:next,[action]:[...rows(action),fish]})) return failed
      if(action==='pond21') {
        const hint=game.questStock21?.(inspect(fish))
        const guide=!fish.manual?'这尾可以喂养，手钓的新品种才计入目标。':hint
        return label(fish)+'游进了庭院鱼塘。'+(typeof guide==='string'?guide:'')
      }
      return label(fish)+(action==='fish'?'回到了鱼篓。':'游进了鱼缸。')
    }
    let message
    if(action==='feed') {
      const now=Date.now()
      if(fish.feeds>=6) return '已经长大啦！'
      const remaining=Math.ceil((fish.fedAt+60000-now)/1000)
      if(fish.fedAt && remaining>0) return '还没吃完，'+remaining+' 秒后再喂吧。'
      const before=game.grown20(fish)
      fish.feeds++; fish.fedAt=now
      message=label(fish)+'长了 '+(game.grown20(fish)-before)+' 克！'
    } else {
      fish.nickname=game.cleanName21(text)
      if(!fish.nickname) return '取个 1 至 12 字的小名吧。'
      message='以后就叫你「'+fish.nickname+'」啦。'
    }
    next[index]=fish
    return game.commitCatch21({[from]:next}) ? message : failed
  }
  Object.assign(game,{
    yardFish21,stock21:id=>update(id,'pond21'),
    returnFish21:(id,toTank=false)=>update(id,toTank?'tank20':'fish'),
    feedPond21:id=>update(id,'feed'),namePond21:(id,text)=>update(id,'name',text),
    pondView21
  })

  const tau=Math.PI*2
  const {sin,cos}=Math
  function oval(c,x,y,rx,ry,color,rot=0) {
    c.beginPath(); c.ellipse(x,y,rx,ry,rot,0,tau)
    c.fillStyle=color; c.fill()
  }
  function stroke(c,color,width) {
    c.strokeStyle=color; c.lineWidth=width; c.stroke()
  }
  function gradient(g,...colors) {
    colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
    return g
  }
  // Paint the bed and the floating plants once per viewport, with the fish
  // swimming between those two layers. No textures, network or WebGL needed.
  function landscape(w,h,dpr) {
    function layer() {
      const sheet=document.createElement('canvas')
      sheet.width=w*dpr; sheet.height=h*dpr
      const ctx=sheet.getContext('2d')
      ctx.scale(dpr,dpr)
      return ctx
    }
    let seed=38
    const rand=()=>((seed=seed*16807%2147483647)/2147483647)
    const bed=layer(), top=layer(), unit=Math.min(w,h)*.1
    bed.fillStyle=gradient(bed.createLinearGradient(0,0,w*.68,h),'#a4dfbf','#45b5ad','#208995','#155e77')
    bed.fillRect(0,0,w,h)
    for(let i=0;i<180;i++) {
      const r=unit*(.1+rand()*.46)
      oval(bed,rand()*w,rand()*h,r,r*.7,rand()>.35?'#d0fff10e':'#0d42571c',rand()*3)
    }
    // Dappled sun and little overlapping rings of light on the pond bed.
    for(let i=0;i<7;i++){
      const x=rand()*w,y=rand()*h,r=unit*(1+rand()*3)
      oval(bed,x,y,r,r,gradient(bed.createRadialGradient(x,y,.01,x,y,r),'#fffcc137','#c1ffde00'))
    }
    for(let j=0;j<14;j++) {
      for(let i=0;i<14;i++) {
        const x=(i+rand()*.8)*w/14,y=(j+rand()*.8)*h/14
        bed.beginPath();bed.moveTo(x,y)
        bed.bezierCurveTo(x+unit*.45,y-unit*.45,x+unit,y+unit*.65,x+unit*1.8,y)
        stroke(bed,'#c3fff027',rand()*1.6+.25)
      }
    }
    for(let i=0;i<80;i++) {
      const a=rand()*tau,r=unit*(.08+rand()*.56)
      const x=w*(.5+cos(a)*(.41+rand()*.17)),y=h*(.5+sin(a)*(.41+rand()*.17))
      oval(bed,x+2,y+r*.33,r*1.05,r*.9,'#163f485c',a)
      oval(bed,x,y,r,r*.83,gradient(bed.createLinearGradient(x,y-r,x+r,y+r),'#b5d1a9','#728f84','#346375'),a)
      oval(bed,x-r*.25,y-r*.4,r*.38,r*.14,'#ffffe22e',a)
    }
    function pad(x,y,r,angle,light){
      top.save();top.translate(x,y);top.rotate(angle)
      oval(top,4,6,r,r*.94,'#0b515557')
      top.beginPath();top.moveTo(0,0);top.ellipse(0,0,r,r*.95,0,tau*.94,tau-.06)
      top.closePath()
      top.fillStyle=gradient(top.createLinearGradient(-r,-r,r,r),...(light?['#e7f383','#8ec758','#479b59']:['#a8df69','#51b56c','#25856b']))
      top.fill();stroke(top,'#ffffbf88',1)
      for(let a=.25;a<5.8;a+=.53){
        top.beginPath();top.moveTo(0,0);top.quadraticCurveTo(cos(a+.15)*r*.6,sin(a+.15)*r*.6,cos(a)*r*.9,sin(a)*r*.8)
        stroke(top,'#ebffc753',.85)
      }
      oval(top,-r*.23,r*.5,r*.08,r*.09,'#d2ffeab3')
      oval(top,-r*.25,r*.47,r*.03,r*.03,'white')
      top.restore()
    }
    function bloom(x,y,r) {
      top.save();top.translate(x,y)
      oval(top,3,4,r,r*.85,'#17434f4d')
      for(let i=0;i<18;i++) {
        top.rotate(2.4)
        const size=r*(1-i*.025)
        oval(top,0,-size*.45,size*.19,size*.55,gradient(top.createLinearGradient(0,-size,0,0),'#ff83a8','#fff9e7','#ffb5a6'))
      }
      oval(top,0,0,r*.23,r*.21,'#ffb937')
      for(let i=0;i<9;i++) oval(top,r*.16*cos(i*.7),r*.16*sin(i*.7),r*.047,r*.047,'#fff5a0')
      top.restore()
    }
    for(const [px,py,n] of [[.08,.14,7],[.89,.86,8],[.13,.93,4],[.96,.1,4]]) {
      const x=w*px,y=h*py
      for(let i=0;i<n;i++) pad(x+unit*1.5*cos(2.4*i),y+unit*1.2*sin(2.4*i),unit*(.32+rand()*.62),i*1.17,i%2)
      if(n>4) bloom(x,y,unit*.65)
    }
    return [bed.canvas, top.canvas]
  }

  const markings=[
    ['#415c73','#9bc5ce','#fff9e2',1.05],['#86582b','#ebbb6c','#fff3b9',1.12],
    ['#2d6686','#9ad2e5','#e2ffff',.63],['#274767','#83b3c4','#fffbef',.72],
    ['#b83b17','#ff8935','#fff1b7',1.11],['#576533','#bebf65','#ffffac',.95],
    ['#354831','#e7b54a','#ffe2a2',1.05],['#2d5154','#80b398','#e5ffe4',.92],
    ['#143657','#679db5','#dbe8e4',.93],['#733921','#eea51a','#ffdda7',.94],
    ['#18382e','#709263','#cfdaa3',.87],['#4c6170','#d0c688','#fffbdb',1.02],
    ['#793a2a','#ffaf7b','#ffeed0',.74],['#93271e','#f25425','#ffab61',1],
    ['#533427','#ab6e45','#fff1a9',1],['#604430','#b48244','#ffdda4',.63],
    ['#312d37','#80774e','#f0d79a',.54],['#4b839b','#b2dae4','#fffefc',.51]
  ]
  const hex=c=>'#'+c.toString(16).padStart(6,'0')
  for(const [,,,,,[,h,,dark,side,belly]] of game.fishTraits23||[]){
    markings.push([hex(dark),hex(side),hex(belly),Math.min(1.17,.38+h*1.6)])
  }
  function invertebrate(c,kind,dark,base,bright,phase) {
    const crab=kind===14
    for(const s of [-1,1]){
      for(let i=0;i<4;i++){
        const x=10-i*7
        c.beginPath();c.moveTo(x,0)
        c.quadraticCurveTo(x+4,23*s,x+(7-i*7+4*sin(i+phase)),s*(crab?35:20))
        stroke(c,base,3)
      }
      if(kind===12) {
        c.beginPath();c.moveTo(11,3*s);c.quadraticCurveTo(53,5*s,54,33*s);stroke(c,bright,1)
      } else {
        const v=s*(crab?24:16)
        oval(c,17,v,18,4,base,-s*.22)
        oval(c,31,v,15,7,base,-s*.22); oval(c,40,v-4*s,10,2,bright,-s*.42)
      }
    }
    const color=gradient(c.createLinearGradient(0,-20,0,20),bright,base,dark)
    if(crab) {
      oval(c,0,0,20,26,color)
      for(const s of [-1,1]) oval(c,14,11*s,5,5,base)
    } else {
      for(let n=6;n>=0;n--) oval(c,-n*6,sin(phase)*n*.7,6,n===6?12:11-n*.8,color)
      oval(c,10,0,16,11,color)
    }
    for(const s of [-1,1]) {
      oval(c,19,s*6,3,3,'#202d2c')
      oval(c,20,s*6,1,1,'#fff8ce')
    }
  }
  function swim(c,f,t) {
    const [dark,base,bright,width]=markings[f.kind],phase=t*5+f.i*3.5
    const eel=f.kind===15 || f.kind===16
    const bend=sin(phase)*(eel?11:5)
    const tail=bend+sin(phase-.9)*(eel?14:7)
    c.save();c.translate(f.x,f.y);c.scale(f.size/100,f.size/100)
    oval(c,2,8,36,10*width,'#052c4060',f.heading)
    c.rotate(f.heading)
    if(f.kind>=12 && f.kind<=14){
      invertebrate(c,f.kind,dark,base,bright,phase); c.restore()
      return
    }
    c.scale(1,width)
    const flank=gradient(c.createLinearGradient(0,-13,0,13),bright,base,dark,base,bright)
    for(const s of [-1,1]) {
      const fin=s*(18+2*sin(phase*1.4))
      c.beginPath();c.moveTo(18,6*s)
      c.quadraticCurveTo(9,fin,0,fin); c.quadraticCurveTo(-4,fin,1,5*s)
      c.fillStyle=base;c.fill();stroke(c,bright,1)
      c.beginPath();c.moveTo(-10,bend+4*s);c.lineTo(-25,bend+12*s);c.lineTo(-21,bend+3*s)
      c.fillStyle=base;c.fill()
    }
    c.beginPath();c.moveTo(-28,bend)
    c.quadraticCurveTo(-32,bend+6,-51,tail+14)
    c.quadraticCurveTo(eel?-58:-42,tail,-51,tail-14)
    c.quadraticCurveTo(-32,bend-6,-28,bend)
    c.fillStyle=gradient(c.createLinearGradient(-50,0,-28,0),bright,base,dark)
    c.fill();stroke(c,bright,.7)
    for(let n=-10;n<=10;n+=4){
      c.beginPath();c.moveTo(-29,bend);c.lineTo(-45,tail+n);stroke(c,dark,.5)
    }
    c.beginPath();c.moveTo(43,0)
    c.bezierCurveTo(39,-15,11,-17,-4,-11)
    c.quadraticCurveTo(-22,bend-4,-34,bend-3)
    c.lineTo(-34,bend+3)
    c.quadraticCurveTo(-22,bend+4,-4,11)
    c.bezierCurveTo(11,17,39,15,43,0)
    c.fillStyle=flank;c.fill();stroke(c,bright,.75)
    for(const s of [-1,1]) {
      for(let n=0;n<6;n++){
        const x=19-n*6,y=s*(5+n%2)+bend*Math.max(0,-x/30)
        if([6,7,10,21,23,24,25,26,27,29,30].includes(f.kind)) oval(c,x,y,2,4,dark,n*.5)
        else {
          c.beginPath();c.arc(x,y,2,1,5)
          stroke(c,'#fff6cb70',.7)
        }
      }
      c.beginPath();c.moveTo(24,0); c.quadraticCurveTo(20,6*s,25,10*s)
      stroke(c,dark,1)
      oval(c,32,7*s,3.3,3,bright)
      oval(c,33,7*s,2.35,2.2,'#1c3131');oval(c,34,6*s,.9,.9,'#fff')
      if([4,9,15,19,22].includes(f.kind)) {
        c.beginPath();c.moveTo(40,4*s);c.quadraticCurveTo(41,14*s,30,16*s);stroke(c,bright,.8)
      }
    }
    c.beginPath();c.moveTo(17,0)
    c.quadraticCurveTo(0,-1,-22,bend)
    stroke(c,dark,2.8);stroke(c,'#fffbe354',.85)
    c.restore()
  }
  function surface(canvas,choose) {
    const c=canvas.getContext('2d')
    const still=globalThis.matchMedia?.('(prefers-reduced-motion:reduce)').matches
    let fish=[],selected,bg,plants,w,h,last=0,food,wave,t=0
    function set(list,id,fed) {
      selected=id
      fish=list.map((f,i)=>({heading:0,x:0,y:0,...fish.find(x=>x.id===f.id),...f,i}))
      if(fed) food={id,x:.43+sin(t)*.11,y:.45+cos(t)*.1,start:t}
    }
    canvas.onclick=e=>{
      const rect=canvas.getBoundingClientRect()
      const x=e.clientX-rect.left,y=e.clientY-rect.top
      wave={x,y,start:t}
      const distance=f=>Math.hypot(f.x-x,f.y-y)
      const hit=fish.filter(f=>distance(f)<Math.max(22,f.size*.47)).sort((a,b)=>distance(a)-distance(b))[0]
      if(hit) choose(hit.id)
    }
    function ripple(x,y,age) {
      c.beginPath();c.arc(x,y,5+age*25,0,tau)
      stroke(c,'rgba(234,255,241,'+Math.max(0,.83-age*.53)+')',1.3)
    }
    function draw(now) {
      if(!canvas.isConnected || !game.dialog.open) return
      requestAnimationFrame(draw)
      if(now-last<(still&&!food&&!wave?240:33) || document.hidden) return
      t+=Math.min(.12,(now-last)/1000)
      last=now
      if(canvas.clientWidth!==w||canvas.clientHeight!==h){
        w=canvas.clientWidth;h=canvas.clientHeight
        if(!w||!h)return
        const dpr=Math.min(2,globalThis.devicePixelRatio||1)
        canvas.width=w*dpr;canvas.height=h*dpr
        c.scale(dpr,dpr)
        ;[bg,plants]=landscape(w,h,dpr)
      }
      if(!bg||!w||!h)return
      c.drawImage(bg,0,0,w,h)
      const time=still?0:t,unit=Math.min(h,w*.8)
      if(food && t-food.start>3.6) food=null
      for(const f of fish) {
        const bottom=f.kind>=12&&f.kind<=15
        const i=f.i,a=time*(bottom?.17:.245+i%6*.022)+i*2.4+1.22
        const rx=w*(.23+i%4*.025),ry=h*(.16+i%5*.032)
        const b=a*1.37+i
        let x=w*.5+rx*cos(a),y=h*.5+ry*sin(b)
        const feeding=food?.id===f.id
        if(feeding){
          const fraction=Math.min(1,(t-food.start)*.77,(3.6-t+food.start)*.77)
          const attraction=fraction*fraction*(3-2*fraction)
          x+=(food.x*w-x)*attraction
          y+=(food.y*h-y)*attraction
        }
        const angle=Math.atan2(y-f.y,x-f.x)
        const delta=angle-f.heading
        if(!f.size || still) f.heading=Math.atan2(1.37*ry*cos(b),-rx*sin(a))
        else if(Math.hypot(x-f.x,y-f.y)>.05) f.heading+=Math.atan2(sin(delta),cos(delta))*.215
        f.x=x; f.y=y
        f.size=unit*(.154+Math.sqrt(Math.min(80,f.cm)/80)*.23+f.feeds*.005) * (fish.length>12?.74:1)
        if(f.id===selected){
          c.beginPath();c.arc(x,y,f.size*.57+sin(time*3),0,tau)
          stroke(c,'#fbffcce0',1.35)
        }
        swim(c,f,time*(feeding?2:1))
      }
      for(let i=1;i<=18;i++){
        const x=w*(.5+.47*sin(i*138)),y=h*(.5+.42*cos(i*9.17))
        const size=Math.max(0,sin(i+time*1.82))**5*3
        if(size>0){
          oval(c,x,y,size*.3,size*1.65,'#ffffe7dc')
          oval(c,x,y,size*1.65,size*.3,'#ffffe7dc')
        }
      }
      c.drawImage(plants,0,0,w,h)
      if(wave) {
        const age=t-wave.start
        if(age<=1.6) ripple(wave.x,wave.y,age)
        else wave=null
      }
      if(food) {
        const age=t-food.start,x=food.x*w,y=food.y*h
        for(let i=0;i<8-age*2.8;i++){
          const r=(3+i*2)*Math.min(1,age*3)
          oval(c,x+cos(i*2.4)*r,y+sin(i*2.4)*r,3,3,'#ffd692')
          stroke(c,'#ab5929',1)
        }
        ripple(x,y,age%1.5)
      }
    }
    requestAnimationFrame(draw)
    return set
  }

  const css=`
    dialog:has(#pond21){width:min(1160px,96vw);max-width:96vw;padding:14px;background:#fff9e8;color:#174f4d;overscroll-behavior:contain}
    dialog:has(#pond21) #close{margin:0;background:#f2e6ca;color:#754c35;z-index:2}
    #pond21{--pond:clamp(274px,57dvh,610px);text-align:left;font:600 14px/1.45 system-ui,"PingFang SC",sans-serif}
    #pond21 header,#pond21 nav,#pond21 footer,#pond21 form,#pond21 article{display:flex;align-items:center;gap:8px}
    #pond21 header{padding:0 42px 11px 5px}
    #pond21 h2{color:#175856;font-size:22px;margin:0 auto 0 0}
    #pond21 h2 small{display:inline-block;margin-left:9px;font-size:13px;color:#467572;font-weight:600}
    #pond21 .goal{position:absolute;top:10px;left:50%;max-width:96%;width:max-content;transform:translateX(-50%);color:#fff9d6;background:#134c51df;font-size:13px;padding:6px 14px;border-radius:16px;pointer-events:none}
    #pond21 button{margin:0;background:#f2e3c2;box-shadow:0 2px #c8a57e;border-radius:14px;font-size:14px;min-height:38px;padding:7px 12px;color:#714725;white-space:nowrap}
    #pond21 button:focus-visible{outline:3px solid #f79d4b;outline-offset:-2px}
    #pond21 button.deep,#pond21 nav button[aria-pressed=true]{background:#146d67;color:white;box-shadow:0 2px #124a48}
    #pond21 button.sun{background:#cb5826;box-shadow:0 2px #973e1c;color:#fff}
    #pond21 .scene{display:grid;grid-template-columns:minmax(0,1fr) min(27vw,248px);gap:12px}
    #pond21 .pool{position:relative;height:var(--pond);overflow:hidden;border-radius:20px;background:#218d91}
    #pond21 .pool:after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 28px #0a485075,inset 0 0 0 2px #c2ffe796;pointer-events:none}
    #pond21 canvas{width:100%;height:100%;display:block;touch-action:pan-y}
    #pond21 .empty{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);text-align:center;color:white;text-shadow:0 1px 6px #0c4249;font-size:17px;width:92%}
    #pond21 .empty button{display:block;margin:12px auto 0;text-shadow:none}
    #pond21 nav{gap:4px;margin:0 0 8px}
    #pond21 nav button{padding:4px;flex:1;font-size:13px}
    #pond21 aside{min-width:0}
    #pond21 .list{overflow:auto;padding:1px 2px 2px 0;max-height:calc(var(--pond) - 50px);overscroll-behavior:contain}
    #pond21 .list button{display:flex;align-items:center;gap:4px;box-shadow:none;width:100%;text-align:left;margin:0 0 6px;background:#fffef7;border:2px solid #eee5d3;padding:4px;color:#295c55}
    #pond21 .list button[aria-pressed=true]{border-color:#cb773b;background:#ffe3ab}
    #pond21 .list button:hover{transform:none;border-color:#edb271}
    #pond21 .list span{overflow:hidden;text-overflow:ellipsis}
    #pond21 .list svg{width:33%;flex:none}
    #pond21 small{font-size:12px;color:#805232;display:block;font-weight:500}
    #pond21 article{padding:10px 2px 2px;flex-wrap:wrap;justify-content:space-between}
    #pond21 article strong{overflow-wrap:anywhere;font-size:15px}
    #pond21 footer{flex-wrap:wrap}
    #pond21 form{width:100%}
    #pond21 input{min-width:0;width:100%;padding:8px;font-size:16px;margin:0;border-radius:13px}
    #pond21 output{display:block;color:#865532;font-size:13px;margin:6px 2px 0}
    @media(max-width:740px){
      dialog:has(#pond21){padding:9px}
      #pond21{--pond:clamp(192px,39dvh,390px)}
      #pond21 .scene{display:block}
      #pond21 header{padding:0 39px 9px 1px}
      #pond21 h2{font-size:18px}
      #pond21 h2 small{font-size:12px;margin-left:5px}
      #pond21 nav{margin:8px 0}
      #pond21 .list{display:flex;gap:5px;max-height:none}
      #pond21 .list button{flex:0 0 166px;min-width:0;margin:0}
      #pond21 .list svg{width:42px}
      #pond21 footer{width:100%;gap:5px}
      #pond21 button{padding:6px;font-size:13px}
      #pond21 footer button{flex:auto}
    }
    @media(max-height:500px) and (min-width:741px){#pond21{--pond:47dvh}}
  `
  function pondView21(initialId) {
    if(game.tourCode19) return game.speak?.('回到自己家再照料鱼塘吧。')
    game.resetKeys?.()
    const dialog=game.dialog
    game.show('庭院鱼塘','',[])
    const section=dialog.querySelector('section')
    section.replaceChildren()
    function el(parent,tag,text,cls) {
      const node=document.createElement(tag)
      if(text!=null)node.textContent=text
      if(cls)node.className=cls
      parent.append(node)
      return node
    }
    function button(parent,text,action,cls) {
      const node=el(parent,'button',text,cls)
      node.type='button'
      node.onclick=()=>{if(node.isConnected&&dialog.open)action()}
      return node
    }
    const root=el(section,'div')
    root.id='pond21'
    el(root,'style',css)
    const header=el(root,'header'), title=el(header,'h2','庭院鱼塘'), count=el(title,'small')
    function fishing() {
      root.remove()
      dialog.close()
      game.startFishing20()
    }
    button(header,'去钓鱼',fishing,'deep')
    const scene=el(root,'div',null,'scene')
    const pool=el(scene,'div',null,'pool'), canvas=el(pool,'canvas')
    canvas.setAttribute('aria-label','轻点游动的鱼，或在列表里选一尾照料')
    const empty=el(pool,'div',null,'empty')
    const goal=el(pool,'div',null,'goal')
    const side=el(scene,'aside'), details=el(root,'article'), notice=el(root,'output')
    notice.setAttribute('role','status')
    const display=surface(canvas,id=>render(id))
    function cleanup(){
      if(root.isConnected&&dialog.open)return
      dialog.removeEventListener('close',cleanup)
      root.remove()
    }
    dialog.addEventListener('close',cleanup)
    function render(id,message='',tab='',fed=false) {
      const pond=yardFish21(), {bag,tank}=game.pond20()
      const groups={pond,bag,tank}, tabs={pond:'塘里',bag:'鱼篓',tank:'鱼缸'}
      count.textContent=pond.length+' / '+limit+' 尾'
      const quest=game.quest21?.()
      goal.textContent=quest?.short?'手钓 · '+quest.short+(quest.reward?'　+'+quest.reward+' 金币':''):''
      goal.hidden=!goal.textContent
      const keys=Object.keys(groups)
      const active=tab||keys.find(k=>groups[k].some(f=>f.id===id))||keys.find(k=>groups[k].length)||'pond'
      const list=groups[active], fish=list.find(f=>f.id===id)||list[0]
      display(pond,fish?.id,fed)
      empty.hidden=!!pond.length
      if(!pond.length){
        empty.textContent=bag.length||tank.length?'挑一尾鱼，放进新家吧':'池塘里还没有你的鱼'
        if(!bag.length&&!tank.length) button(empty,'去湖边钓第一尾',fishing,'sun')
        else if(active==='pond') button(empty,bag.length?'打开鱼篓':'看看鱼缸',()=>render((bag[0]||tank[0]).id),'sun')
      }
      side.replaceChildren();details.replaceChildren()
      const nav=el(side,'nav')
      for(const k of keys){
        const btn=button(nav,tabs[k]+' '+groups[k].length,()=>render(undefined,'',k))
        btn.setAttribute('aria-pressed',k===active)
      }
      const entries=el(side,'div',null,'list')
      let current
      for(const f of list) {
        const btn=button(entries,'',()=>render(f.id))
        btn.innerHTML=game.aquaticArt10(f.name)
        const span=el(btn,'span',label(f))
        el(span,'small',f.cm+' cm · '+game.grown20(f)+' g')
        btn.setAttribute('aria-pressed',f.id===fish.id)
        if(f.id===fish.id) current=btn
      }
      if(current) {
        const bounds=entries.getBoundingClientRect(), item=current.getBoundingClientRect()
        entries.scrollTop=Math.max(0,item.top-bounds.top-48)
        entries.scrollLeft=Math.max(0,item.left-bounds.left-48)
      }
      if(!fish) {
        el(entries,'small',{pond:'从鱼篓或鱼缸里挑一尾放进来吧。',bag:'新钓到的鱼会出现在鱼篓里。',tank:'鱼缸空着，可以从塘里搬一尾来。'}[active])
        notice.textContent=message||'鱼塘能住 24 尾，室内鱼缸还能住 6 尾。'
        return
      }
      const f=fish,inside=active==='pond'
      const info=el(details,'strong',(f.nickname?f.nickname+' · ':'')+f.name+'　'+game.grown20(f)+' g　成长 '+f.feeds+'/6')
      el(info,'small',(f.spot>=0?game.catchArea23(f):'旧鱼篓')+'　捕获 '+f.grams+' g · '+f.cm+' cm')
      const actions=el(details,'footer')
      if(inside) {
        button(actions,'喂食',()=>{
          const result=game.feedPond21(f.id)
          const fed=yardFish21().find(row=>row.id===f.id)?.feeds>f.feeds
          if(fed) game.ding?.(830)
          render(f.id,result,'pond',fed)
        },'sun')
        button(actions,'改名',()=>{
          if(details.querySelector('form'))return
          const form=el(details,'form'),input=el(form,'input')
          input.maxLength=12
          input.setAttribute('aria-label','给鱼取个小名')
          input.placeholder='给鱼取个小名'
          input.value=f.nickname
          el(form,'button','保存','deep').type='submit'
          button(form,'取消',()=>form.remove())
          form.onsubmit=e=>{
            e.preventDefault()
            if(form.isConnected&&dialog.open)render(f.id,game.namePond21(f.id,input.value))
          }
          input.focus()
        })
        button(actions,'移入鱼缸',()=>render(f.id,game.returnFish21(f.id,true)))
        button(actions,'放回鱼篓',()=>render(f.id,game.returnFish21(f.id)))
      } else button(actions,'放入鱼塘',()=>render(f.id,game.stock21(f.id)),'sun')
      notice.textContent=message||(inside?'轻点塘里的鱼可以选中它。每分钟可喂一次，不影响比鱼成绩。':'搬家会保留小名、成长和上岸时的纪录。')
    }
    render(initialId)
    dialog.scrollTop=0
  }
}
