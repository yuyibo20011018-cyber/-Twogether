export function registerRace17(game) {
  const clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
  const length=840
  const bend=d=>.53*Math.sin(d/51)+.43*Math.sin(d/31+.7)
  const rivals=[
    {paint:'#f27954',start:8,speed:28,lane:-.57},
    {paint:'#8e79c7',start:18,speed:24,lane:.57}
  ]
  const parts=[
    ['gears','gear','齿轮','变速箱','极速多 18 km/h'],
    ['tires','tire','赛车胎','抓地胎','弯道少打滑'],
    ['springs','spring','弹簧','悬挂','压路肩少减速']
  ]
  const fresh=()=>({x:0,v:0,d:0,t:-3,boost:1,hit:0,place:3,steer:0})
  const opponent=(i,t)=>rivals[i].start+rivals[i].speed*(t-1.6*(1-Math.exp(-t/1.6)))
  const lane=(i,d)=>rivals[i].lane+.17*Math.sin(d/47+i)
  function drive(s,kit,k,dt) {
    s.t+=dt
    if(s.t<0)return
    const top=30+(kit.gears?5:0)
    const edge=Math.abs(s.x)>.88
    const push=k.up&&!k.down&&s.boost>0
    s.boost=clamp(s.boost+(push?-.23:k.up?0:.078)*dt,0,1)
    s.v=clamp(s.v+dt*(k.down?-26:push?17:10),0,Math.max(s.v-dt*7,top+(push?9:0)))
    if(edge&&s.v>(kit.springs?15:9))s.v=Math.max(kit.springs?15:9,s.v-dt*(kit.springs?16:29))
    s.steer+=(Number(k.right)-Number(k.left)-s.steer)*(1-Math.exp(-dt*12))
    const slip=bend(s.d)*(kit.tires?.72:1.14)*(s.v/top)**2
    s.x=clamp(s.x+dt*(s.steer*1.84*Math.min(1,s.v/10)-slip),-1.11,1.11)
    s.d+=dt*s.v
    s.hit=Math.max(0,s.hit-dt)
    s.place=1
    for(let i=0;i<rivals.length;i++){
      const d=opponent(i,s.t),dx=s.x-lane(i,d)
      if(d>s.d)s.place++
      if(Math.abs(d-s.d)<2.9&&Math.abs(dx)<.33&&!s.hit){
        s.hit=.68
        s.x=clamp(s.x+(dx>0?.19:-.19),-1.11,1.11)
        s.v*=.6
        game.ding(123)
      }
    }
  }
  function draw(c,s,kit) {
    const ink='#263d4a',paper='#fff5d5',blue='#359792'
    const rect=(color,...a)=>{c.fillStyle=color;c.fillRect(...a)}
    function poly(color,...p){
      c.beginPath();c.moveTo(p[0],p[1])
      for(let j=2;j<p.length;j+=2)c.lineTo(p[j],p[j+1])
      c.fillStyle=color;c.fill()
    }
    function oval(color,...a){c.beginPath();c.ellipse(...a,0,0,Math.PI*2);c.fillStyle=color;c.fill()}
    function text(str,x,y,n,color=paper,align='center'){
      c.textAlign=align;c.font='bold '+n+'px system-ui, "Noto Sans CJK SC", sans-serif';c.fillStyle=color;c.fillText(str,x,y)
    }
    const curve=bend(s.d+12),h=169
    const sky=c.createLinearGradient(0,0,0,h)
    sky.addColorStop(0,'#75c4de');sky.addColorStop(1,'#ffebc1')
    rect(sky,0,0,960,h)
    oval('#fffbda',735-curve*90,86,38,38)
    for(let i=0;i<6;i++){
      const x=i*226-83-curve*100,y=66+(i%3)*15
      for(let j=-2;j<=2;j++)oval('#fffeefed',x+j*28,y+Math.abs(j)*8,36,29-Math.abs(j)*8)
      oval('#88bbb3',x,h+16,162,61+i%3*9)
    }
    const gate=287-curve*153
    for(let i=-12;i<24;i++){
      const x=gate+45*i
      if(Math.abs(i)<2)continue
      rect(i%3?'#759da6':'#83a8af',x,h-23-Math.sin(i*6.7)*20,41,45)
    }
    rect('#567f91',gate-59,h-94,118,95)
    rect('#bad8cc',gate-17,h-64,34,65)
    oval('#bad8cc',gate,h-64,17,10)
    for(let j=0;j<8;j++)for(const d of [-51,24])rect('#91b5b5',gate+d,h-87+j*11,27,3)
    rect('#65bdbf',0,h,960,371)
    for(let i=0;i<48;i++)rect('#d9f2db',((i*193+s.d*2)%1040)-80,h+4+(i*47)%175,12+i%7*4,2)
    const project=d=>{
      const z=1400/(d+5)
      return {z,y:h+1.36*z,x:480-s.x*z*2+curve*285*(1-z/280)**2}
    }
    function car(x,y,size,color,ours){
      c.save();c.translate(x,y);c.scale(size,size)
      oval('#16273f66',0,0,96,13)
      if(ours)c.rotate(s.steer*.052)
      for(const k of [-1,1]){
        rect(ink,k*66-13,-45,26,44)
        rect(ink,k*89-9,-79,18,12)
      }
      poly(ink,-88,-17,-88,-60,-62,-109,62,-109,88,-60,88,-17)
      poly(color,-85,-20,-85,-60,-60,-105,60,-105,85,-60,85,-20)
      poly('#315062',-68,-63,-53,-99,53,-99,68,-63)
      poly('#73aaa9',-64,-73,-52,-98,50,-98,57,-87)
      if(ours){
        oval('#65422d',-29,-73,18,17)
        poly('#fffefa',13,-66,14,-90,26,-82,37,-82,47,-90,48,-66)
        oval('#fffefa',30,-73,17,12)
        if(kit.gears){rect(ink,-66,-67,132,7);rect('#ffca56',-72,-70,144,5)}
      }
      rect(paper,-83,-54,166,10)
      for(let k of [-1,1])oval(ours&&s.brake?'#ffef63':'#e94935',k*66,-47,14,11)
      rect(ink,-80,-26,160,9)
      rect(paper,-28,-42,56,18)
      text(ours?'29':'07',0,-28,15,ink)
      if(ours&&s.push)for(const x of [-56,56])poly('#ffe573',x-9,-16,x,12+Math.sin(s.t*40)*11,x+9,-16)
      c.restore()
    }
    const cars=rivals.map((r,i)=>{
      const d=opponent(i,Math.max(s.t,0))
      return {at:d-s.d,offset:lane(i,d),color:r.paint}
    })
    for(let j=120;j>0;j--){
      const a=project(j),b=project(j-1),band=Math.floor((s.d+j)/4)
      const strip=(l,r,color)=>poly(color,a.x+l*a.z,a.y-2,a.x+r*a.z,a.y-2,b.x+r*b.z,b.y,b.x+l*b.z,b.y)
      strip(-2.68,2.68,band%2?'#a8cc6f':'#bcd879')
      strip(-2.15,2.15,band%2?'#ea745b':paper)
      strip(-2,2,band%2?'#58616a':'#5c656e')
      if(band%2)strip(-.027,.027,paper)
      if(Math.abs(s.d+j-length)<2)for(let k=-8;k<8;k++)strip(k/4,(k+1)/4,(k+j)%2?paper:ink)
      if((Math.floor(s.d)+j)%12===0)for(const side of [-1,1]){
        const x=a.x+side*a.z*2.4,y=a.y,z=a.z
        rect('#f6edd5',x-z*.055,y-z*.64,z*.11,z*.65)
        rect('#ef9758',x-z*.13,y-z*.66,z*.26,z*.22)
        if(side===-1){
          rect('#835543',x-z*.09,y-z*1.65,z*.18,z*1.65)
          oval('#388568',x,y-z*1.56,z*.77,z*.78)
          oval('#8cbf58',x-z*.15,y-z*1.94,z*.59,z*.52)
        }
      }
      for(const r of cars)if(Math.ceil(r.at)===j){
        const p=project(r.at)
        car(p.x+r.offset*p.z*2,p.y,p.z/235,r.color,false)
      }
    }
    car(480,490+Math.sin(s.d*.5)*2,1.19,blue,true)
    rect('#15394ccb',19,16,922,65)
    text(s.place+' / 3',91,59,32)
    text(Math.max(0,s.t).toFixed(2)+' s',819,59,30)
    rect('#779090',184,42,481,10)
    rect('#ffcd55',184,42,481*Math.min(s.d/length,1),10)
    for(const r of cars)oval('#ff9780',184+481*Math.min((s.d+r.at)/length,1),47,6,6)
    oval(paper,184+481*Math.min(s.d/length,1),47,9,9)
    rect('#15394cdb',20,430,225,88)
    text(Math.round(s.v*3.6)+' km/h',132,473,32)
    rect('#617f84',41,490,181,9);rect('#6aebc9',41,490,s.boost*181,9)
    const tip=s.t<0?Math.ceil(-s.t):s.hit?'擦碰减速':Math.abs(s.x)>.88?'回到路面':s.t<.6?'出发！':''
    if(tip){rect('#163c4bcc',360,205,240,71);text(tip,480,255,38)}
    else if(Math.abs(curve)>.39)text(curve>0?'右弯  〉':'〈  左弯',480,125,30,ink)
  }
  function record(){
    const old=game.data.race17||{}
    const n=v=>Number.isFinite(v)&&v>0?v:0
    return game.data.race17={
      gears:old.gears===true,tires:old.tires===true,springs:old.springs===true,
      finishes:n(old.finishes),wins:n(old.wins),best:n(old.best)
    }
  }
  let stop=null
  function clear(){
    stop?.()
    if(game.dialog.open)game.dialog.close()
    game.resetKeys()
  }
  game.garage17=(message='')=>{
    clear()
    const kit=record(),bag=game.materials17()
    const installed=parts.filter(([key])=>kit[key]).length
    game.show('爸爸的车库 · '+installed+'/3',[
      message||'爸爸把副驾的小毯子拍了拍。\n「坐稳啦，今天咱俩跑一圈！」',
      '金鸡湖封闭赛道 · 840 米 · 自动加速',
      '完赛 '+kit.finishes+' 次　夺冠 '+kit.wins+' 次　最快 '+(kit.best?kit.best.toFixed(2)+' 秒':'待挑战'),
      '方向键左右转向，上键冲刺，下键刹车'
    ].join('\n'),[
      [installed?'上赛道':'原车试跑',game.startRace17],
      ...parts.map(([key,item,name,title,detail])=>[
        title+' · '+detail+'　'+(kit[key]?'已装':name+' '+(bag[item]||0)+'/1'),
        ()=>{
          if(kit[key])return game.garage17('已经装好了。')
          if(!game.spend17({[item]:1}))return game.garage17('还缺一个'+name+'，翻翻手册找线索吧。')
          kit[key]=true;game.save();game.garage17(title+'装好了！'+detail+'。')
        }
      ]),
      ['返回手册',()=>game.book17()]
    ])
  }
  game.startRace17=()=>{
    clear()
    const kit=record(),s=fresh(),keySet=new Map()
    const dlg=game.dialog,section=game.$('section')
    section.innerHTML='<style>dialog:has(#circuit17){width:min(97vw,116dvh,970px);max-height:98dvh;padding:8px;background:#15394c}dialog:has(#circuit17) #close{display:none}#circuit17{width:100%;height:auto;border-radius:14px}#drive17{display:flex;gap:5px;margin-top:6px}#drive17 button{flex:1;touch-action:none;margin:0;padding:clamp(10px,2vh,18px) 0;font-size:clamp(14px,2vw,20px);color:#244552;background:#fff1d0;transform:none}#drive17 button:active{background:#eba85b}#drive17 button:nth-child(4){background:#72deb9}</style><canvas id="circuit17" width="960" height="540"></canvas><div id="drive17"></div>'
    const c=game.$('#circuit17').getContext('2d')
    if(!c?.fillRect)return game.garage17('当前设备无法显示赛道。')
    const mapping={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',KeyA:'left',KeyD:'right',KeyW:'up',KeyS:'down'}
    const keys=e=>{
      if(!Object.hasOwn(mapping,e.code))return
      e.preventDefault()
      if(e.type==='keydown')keySet.set(e.code,mapping[e.code])
      else keySet.delete(e.code)
    }
    for(const [action,label] of Object.entries({left:'◀ 左',right:'右 ▶',down:'刹车',up:'冲刺'})){
      const b=game.btn('#drive17',label,()=>{})
      b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);keySet.set(e.pointerId,action)}
      b.onlostpointercapture=b.onpointercancel=b.onpointerup=e=>keySet.delete(e.pointerId)
      b.oncontextmenu=e=>e.preventDefault()
    }
    game.btn('#drive17','退赛',()=>game.garage17('休息一会儿再来，改装仍然保留。'))
    let frame,last
    const blur=()=>{keySet.clear();last=undefined}
    const closed=()=>{if(!dlg.open)cleanup()}
    function cleanup(){
      if(stop!==cleanup)return
      stop=null
      cancelAnimationFrame(frame)
      window.removeEventListener('keydown',keys)
      window.removeEventListener('keyup',keys)
      window.removeEventListener('blur',blur)
      dlg.removeEventListener('close',closed)
      if(section.querySelector('#circuit17'))section.innerHTML=''
      game.resetKeys()
    }
    function update(now){
      if(stop!==cleanup)return
      if(!dlg.open||!section.querySelector('#circuit17'))return cleanup()
      const dt=Math.min(.12,(now-(last??now))/1000)
      last=now
      const inputs=[...keySet.values()]
      const k={left:inputs.includes('left'),right:inputs.includes('right'),up:inputs.includes('up'),down:inputs.includes('down')}
      s.brake=k.down;s.push=k.up&&!k.down&&s.boost>0
      const steps=Math.max(1,Math.ceil(dt*90))
      for(let i=0;i<steps&&s.d<length;i++)drive(s,kit,k,dt/steps)
      draw(c,s,kit)
      if(s.d<length){frame=requestAnimationFrame(update);return}
      clear()
      kit.finishes++
      if(s.place===1)kit.wins++
      const best=!kit.best||s.t<kit.best
      if(best)kit.best=s.t
      if(kit.finishes===1)game.find17?.('race')
      game.save()
      game.ding(963)
      game.show('冲线 · 第 '+s.place+' 名',s.t.toFixed(2)+' 秒'+(best?'　个人新纪录！':'')+'\n'+(s.place===1?'爸爸跟你碰了碰爪。\n「冠军，回家吃鱼去！」':'爸爸掏出两张合照，一张贴在遮阳板上，另一张留给你。'),[
        ['再来一圈',game.startRace17],['回车库',()=>game.garage17()],['返回手册',()=>game.book17()]
      ])
    }
    dlg.showModal()
    stop=cleanup
    window.addEventListener('keydown',keys)
    window.addEventListener('keyup',keys)
    window.addEventListener('blur',blur)
    dlg.addEventListener('close',closed)
    draw(c,s,kit)
    frame=requestAnimationFrame(update)
  }
}
