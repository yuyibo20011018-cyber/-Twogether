export function registerSummer(game){
  let sky,room,stamp
  // Draw once per viewport. The bank is anchored to the projected feet, not the screen centre.
  function paint(canvas,px,py){
    const c=canvas.getContext('2d'),W=canvas.width,H=canvas.height
    let seed=29017
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
    const scale=H/820,w=W/scale,x0=px*w,y0=py*820
    c.setTransform(scale,0,0,scale,0,0)
    function oval(x,y,a,b,color,angle=0){
      c.fillStyle=color;c.beginPath();c.ellipse(x,y,a,b,angle,0,Math.PI*2);c.fill()
    }
    function stroke(x,y,X,Y,t,color){
      c.strokeStyle=color;c.lineWidth=t;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()
    }
    function wash(y,b,...colors){
      const g=c.createLinearGradient(0,y,0,b)
      colors.forEach((k,i)=>g.addColorStop(i/(colors.length-1),k))
      c.fillStyle=g;c.fillRect(0,y,w,b-y)
    }
    function mass(x,y,r,colors){
      for(const [i,k] of colors.entries()){
        for(let j=0;j<20;j++){
          const a=rand()*6.28,d=Math.sqrt(rand())*r*.79
          oval(x+Math.cos(a)*d-i*r*.08,y+Math.sin(a)*d*.68-i*r*.18,r*(.16+rand()*.35),r*(.13+rand()*.29),k,rand()-.5)
        }
      }
    }
    wash(0,820,'#64bce5','#e6f9ed','#c6ddac')
    for(let i=0;i<7;i++)mass(w*rand(),160*rand()+80,35+rand()*70,['#e7f7f7c0','#fffef5d9'])
    for(let j=0;j<3;j++){
      const k=['#8bc5c6','#65aba7','#3f8d87'][j]
      for(let x=0;x<w;x+=4){
        const y=228+j*51+42*Math.sin(x/171+j)+24*Math.cos(x/72)+rand()*14
        c.fillStyle=k;c.fillRect(x,y,5,510-y)
      }
    }
    for(let i=0;i<100;i++)mass(w*rand(),350+rand()*47,20+rand()*32,['#29776d','#408b71','#70a96e'])
    wash(390,820,'#90d2c7','#418e90','#28676f','#133e51')
    for(let j=0;j<2300;j++){
      const x=w*rand(),y=390+rand()*430
      oval(x,y,rand()**3*37+.3,rand()*1.6,rand()<.35?'#dcfff752':'#092e4424',rand()*.07-.035)
    }
    // The bank recedes to the left, with patches of warm sunlight between the trees.
    const bank=x=>y0+24+Math.max(-109,Math.min(116,(x-x0)*.19))+4*Math.sin((x-x0)/33)
    const left=Math.max(-24,x0-745)
    for(let x=left;x<w;x+=2){
      let t=(x-left)/(w-left),b=bank(x)
      c.fillStyle='#276b50';c.fillRect(x,b-7,3,17)
      c.fillStyle='#16585355';c.fillRect(x,b+9,3,rand()*35)
      c.fillStyle='#87bf50';c.fillRect(x,340-153*t,3,b-331+153*t)
      c.fillStyle='#f5d78b';c.fillRect(x,b-42,3,34)
    }
    for(let j=0;j<135;j++){
      const x=left+rand()*(w-left),t=(x-left)/(w-left),r=30+rand()*50
      mass(x,330-170*t-r*.45,r,['#1b5952','#237360','#3c9864','#77b85a'])
    }
    for(let i=0;i<7600;i++){
      const x=left+rand()*(w-left),b=bank(x),y=b-54-rand()*(b-304)
      oval(x,y,1+rand()*7,1+rand()*2,['#5b9e4670','#c5db5660','#fff27762','#397f5059'][i%4],-.6)
      if(i%17===0)oval(x,y,1+rand()*2,rand()*2+1,i%3?'#ffffe9':'#ffdc6a')
    }
    for(let i=0;i<3400;i++){
      let x=left+rand()*(w-left),y=bank(x)+rand()*7
      stroke(x,y,x+rand()*11-5,y-3-rand()*16,1+rand()*2,['#277347','#78ae39','#bfdb4c','#478d41'][i%4])
    }
    for(let i=0;i<360;i++){
      let x=left+rand()*(w-left),y=bank(x)-9-rand()*31
      oval(x,y,rand()*8,1.1,'#ad82302b')
    }
    for(let i=0;i<11;i++){
      const x=w-18-rand()*Math.min(w*.21,230),y=bank(x)-80
      stroke(x,y,x+rand()*90-45,-8,7+rand()*23,'#5d5944')
      stroke(x-5,y,x-19,100,3,'#bba361')
    }
    for(let i=0;i<55;i++){
      let x=w*(.53+rand()*.55)
      mass(x,150-140*(w-x)/w+rand()*96-75,40+rand()*94,['#144e45','#266747','#509047','#8abb50'])
    }
    for(let j=0;j<45;j++){
      const x=w-rand()*Math.min(w*.18,195)
      mass(x,bank(x)-34-rand()*56,18+rand()*30,['#164b40','#266f4d','#6aab4b'])
    }
    for(const k of [-1,1])for(let j=0;j<85;j++){
      const x=k<0?rand()*w*.155:w-rand()*w*.125,y=838-rand()*39
      const h=rand()*(k<0?174:127)+33,lean=(rand()-.55)*85
      stroke(x,y,x+lean,y-h,1+rand()*4,['#285d42','#7c9d48','#a1bb55'][j%3])
      if(j%4===0)oval(x+lean,y-h,4+rand()*3,22+rand()*14,'#ecda95',Math.atan2(lean,h))
      oval(x+lean*.7+9,y-h*.48,6,36,'#50935b',.73)
    }
    for(let i=0;i<40000;i++) {
      c.fillStyle=i%2?'#fffde716':'#0a492a0e'
      c.fillRect(rand()*w,rand()*820,rand()*2+1,rand()*1.8+.6)
    }
    oval(x0,y0+1,54,9,'#58451b65')
    oval(x0,y0,32,5,'#58451b44')
  }
  game.initFishingView=p=>{
    const toggle=game.$('#fishView'),reset=p.reset
    toggle.hidden=false
    p.near=false
    toggle.textContent='近景看漂'
    toggle.onclick=()=>{
      p.near=!p.near
      document.body.classList.remove("summerView")
      if(sky)sky.style.display='none'
      toggle.textContent=p.near?'湖畔远景':'近景看漂'
    }
    p.reset=()=>{
      toggle.hidden=true;toggle.onclick=null
      if(sky)sky.style.display='none'
      document.body.classList.remove('summerView')
      reset?.()
    }
  }
  game.fishLandscape=(p,ratio)=>{
    if(!room){
      room=new game.T.Scene()
      game.lights(room)
      sky=document.createElement('canvas')
      sky.id='summerBank'
      game.canvas.before(sky)
    }
    document.body.classList.add('summerView')
    sky.style.display='block'
    const cam=game.cam,h=Math.max(7.15,7.5/ratio),w=h*ratio
    Object.assign(cam,{left:-w/2,right:w/2,top:h/2,bottom:-h/2})
    const pos=game.cat.position,focus=game.v(pos.x+1.15,1.13,p.z)
    cam.position.copy(focus).add(game.v(17,6,-26))
    cam.lookAt(focus);cam.updateProjectionMatrix();cam.updateMatrixWorld()
    const key=innerWidth+'x'+innerHeight+'-'+p.manual
    if(stamp!==key){
      const at=game.v(pos.x,.12,p.z).project(cam)
      sky.width=Math.min(2200,Math.round(innerWidth*Math.min(devicePixelRatio,1.5)))
      sky.height=Math.round(sky.width/ratio)
      if(!p.manual||!game.paintShore21)paint(sky,(1+at.x)/2,(1-at.y)/2)
      stamp=key
    }
    if(p.manual)game.paintShore21?.(p,sky,cam)
    if(p.trophyOpen21 && game.renderTrophy21?.(p,room,cam,ratio))return
    const all=[game.petObj10||game.cat,...p.remove].filter(o=>o.parent)
    const parents=all.map(o=>o.parent)
    try{
      for(const o of all)room.add(o)
      game.r.render(room,cam)
    }finally{all.forEach((o,i)=>parents[i].add(o))}
  }
}
