export function registerPark(game){
  const tau=Math.PI*2,cream=0xffedc6,red=0xdc4947,teal=0x267877,gold=0xffbc3d,wood=0x8b4836
  const colors=[red,gold,teal,0xf18b79,0x599bbe,0x9974bb]
  const names=['彩云旋转木马','星空飞椅','弹珠星市','纸鸢风谷','森林鼓乐台','星灯水池']
  const card=()=>game.data.park9??={stamps:[],best:0}
  // Park paths connect the three older rides and three new pavilions. Keep the original save intact.
  const fairIds=['kite','drum','scoop']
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
  function guide(visit){
    const book=card(),tickets=book.tickets11||[]
    game.show('风铃乐园 · 游园图','经典章 '+book.stamps.length+'/3　新馆章 '+tickets.length+'/3　每套奖 15 金币',[])
    const map=document.createElement('div')
    map.id='windMap11'
    map.innerHTML=`<style>
    dialog:has(#windMap11){width:min(650px,96vw);padding:12px}
    dialog:has(#windMap11) section{padding:5px;max-width:none}
    dialog:has(#windMap11) section h2{margin:5px;font-size:20px}
    dialog:has(#windMap11) p{font-size:14px;margin:6px}
    #windMap11{position:relative;isolation:isolate;aspect-ratio:600/360;overflow:hidden;border-radius:20px;background:#c3dc8a;margin:10px auto;max-width:810px}
    #windMap11 button{position:absolute;translate:-50% -50%;font-size:clamp(11px,2.95vw,16px);background:#fffbed;white-space:nowrap;box-shadow:0 3px 0 #55412d42;padding:6px 8px;color:#244c42;margin:0}
    #windMap11 button.won{background:#226458;color:white}
    </style><svg viewBox="0 0 600 360" style="display:block;position:absolute;inset:0;width:100%;height:100%">
    <defs><g id="pine11"><path d="M0 0v25" stroke="#794742" stroke-width="6"/><path d="M0 -26L-13 0H-9L-19 15H19L9 0H13Z" fill="#378263"/><path d="M0 -26L-13 0H-9L-19 15H0Z" fill="#69ac62"/></g>
    <g id="star11"><path d="M0 -14L4 -4L14 -3L6 4L9 13L0 8L-9 13L-6 4L-14 -3L-4 -4Z" fill="#ffe895" stroke="#d78435" stroke-width="2"/></g></defs>
    <path d="M-5 145Q155 90 237 135L315 320L-5 373Z" fill="#f4b486"/>
    <path d="M355 128Q620 106 636 150V347L343 374Z" fill="#8fcbc0"/>
    <path d="M394 114Q418 -31 602 6V117Z" fill="#84c283"/>
    <path d="M30 90Q132 -28 200 75L163 115H34Z" fill="#fcdb85"/>
    <path d="M510 185Q599 105 621 216L604 325Q464 276 510 185Z" fill="#50a5c8"/>
    <path d="M301 365V91 M300 296H63V121H538V296H300" stroke="#ffefc9" stroke-width="26" stroke-linejoin="round" fill="none"/>
    <path d="M300 347V296H63V121H538V296H300 M300 296V121" stroke="#cd814d" stroke-width="4" stroke-dasharray="5 8" fill="none"/>
    ${[11,39,183,209,384,413,556,582].map((x,i)=>'<use href="#pine11" x="'+x+'" y="'+(i%2?23:45)+'"/>').join('')}
    <path d="M100 57Q71 56 79 24L105 42L117 66Q147 41 143 15Q105 26 100 57" fill="#ea6846"/><path d="M119 64Q150 78 167 50" fill="none" stroke="#9f532c" stroke-width="3"/>
    <rect x="249" y="34" width="102" height="41" fill="#297974"/><path d="M242 45L252 14H348L358 45Z" fill="#d8563b"/><path d="M262 44L267 16H279L277 44M301 44V16M325 44V16L335 44" stroke="#fff4ce" stroke-width="9"/><use href="#star11" x="301" y="52"/>
    <g transform="translate(495 38) rotate(-13)"><rect x="-32" y="-6" width="64" height="37" rx="6" fill="#b14439"/><path d="M-32 -3L-16 28L0 -4L16 28L32 -4" stroke="#ffce66" stroke-width="3" fill="none"/><ellipse rx="34" ry="12" fill="#ffe8b5" stroke="#944634" stroke-width="4"/></g>
    ${[160,404].map((x,i)=>'<g transform="translate('+x+' 184)"><ellipse cy="27" rx="53" ry="13" fill="#905b3b" opacity=".26"/><path d="M0 -32V22M-30 -10V17M30 -10V17M-47 21H47" stroke="#9c5e33" stroke-width="6"/><path d="M-56 -7L0 -42L56 -7Z" fill="'+(i?'#166978':'#d34a45')+'"/><path d="M-35 -7L0 -42L35 -7Z" fill="#fff6bd"/><use href="#star11" y="-28"/><path d="M-40 7H-18M18 7H40" stroke="#fff9ee" stroke-width="13"/></g>').join('')}
    <use href="#star11" x="547" y="175"/><use href="#star11" x="573" y="155"/><use href="#star11" x="522" y="162"/>
    <g fill="#295b50" font-size="17" text-anchor="middle"><text x="155" y="337">彩云大道</text><text x="437" y="337">星灯湾</text><text x="301" y="339">入口</text></g>
    <circle cx="${300+game.cat.position.x*15.5}" cy="${280+game.cat.position.z*12}" r="9" fill="#ec5739" stroke="white" stroke-width="4"/>
    </svg>`
    game.$('section').append(map)
    ;[[26,68],[66,68],[50,23],[17,23],[82,23],[90,56]].forEach(([x,y],i)=>{
      const won=i<3?book.stamps.includes(i):tickets.includes(fairIds[i-3])
      const button=game.btn('#windMap11',(won?'✓ ':'')+names[i],()=>{game.dialog.close();visit(i)},won?'won':'')
      button.style.left=x+'%';button.style.top=y+'%'
    })
    game.btn('section','乘车回小区',()=>{game.dialog.close();game.move(0,4.84,()=>game.leave7())})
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
    const sky=game.scene.children.find(o=>o.isHemisphereLight)
    sky.intensity=1.94;sky.color.setHex(0xfff3cf);sky.groundColor.setHex(0xffd0b1)
    game.sun.color.setHex(0xffe6bf);game.sun.intensity=1.71
    b(0x8fc278,0,-.17,-8,68,.29,58)
    b(0xe4ab6f,0,-.05,-8,36,.1,26)
    b(cream,0,.004,-8,6,.015,26)
    b(0xfad29c,0,.013,-1.75,36,.013,4.65)
    for(let x=-17;x<=17;x+=2)for(let z of [-3.8,.3])b(cream,x,.029,z,1.72,.03,.25)
    for(let x of [-2.65,2.65])for(let z=-18;z<=3;z+=2)d(teal,x,.026,z,.27,.025)
    for(let k=0;k<13;k++){
      const x=k*4.7-28
      e(0x6b997b,x,0,-31,14,10+5*Math.cos(k),13)
      e(0x608969,x,0,-25,10,7+2*Math.sin(k),7)
    }
    for(let k=0;k<38;k++){
      const x=k<18?k*2.15-18.25:k%2?19:-19,z=k<18?-22:-20+Math.floor((k-18)/2)*2.65
      d(wood,x,1.19,z,.42,2.4)
      for(let j=-1;j<=1;j++)e([0x326956,0x64984f,0x9ec456][j+1],x+j*.66,3.1+.62*Math.cos(k)+j*.33,z,2.89,3.19,2.72)
    }
    for(let x=-18;x<=18;x+=1.5)b(cream,x,.62,-21,.18,1.24,.16)
    b(cream,0,.77,-21,36,.21,.11)
    for(let s of [-1,1]){
      for(let k=0;k<3;k++)b(k===1?gold:teal,s*17.96,.33+k*.43,-8,.14,.15,26)
      for(let z=-20;z<=4;z+=2)b(cream,s*17.96,.7,z,.15,1.4,.21)
      for(let z of [2.2]){
        const x=s*(z>0?7:10),w=z>0?5:10
        b(cream,x,.32,z,w,.64,2.33,.17);b(0x397b54,x,.64,z,w-.22,.32,2.17,.15)
        block(x,z,w,2.33)
        for(let j=0;j<w*3;j++)e(colors[j%4],x-w*.43+j*.29,1+.15*Math.cos(j),z+.59*Math.sin(j*2),.48,.46,.47)
        d(wood,x,2.7,z,.15,4.1)
        for(let j=-1;j<=1;j++){
          twig(v(x,4.16,z),v(x+j*.79,5.23,z),.027,cream)
          e(colors[j+2+(s===1?2:0)],x+j*.79,5.44+.45*Math.cos(j*2),z,1,1.27,.98)
        }
      }
    }
    // Visitors can board a moving mount. Wake restores the unobstructed queue point on any interruption.
    let ride=null
    function start(i){
      if(ride)return
      const p=game.cat.position
      game.returnSpot=[p.x,p.z];game.action='ride9';game.end=game.clock+12
      ride={i,start:game.clock}
      game.speak('坐稳啦！移动即可下车。',1.4)
    }
    const queue=[[-8,-2],[8,-2],[0,-13],[-10,-13],[10,-13],[15.7,-3.5]]
    const visit=i=>{
      const [x,z]=queue[i]
      game.move(x,z,()=>{
        if(game.shop7!=='park'||Math.hypot(game.cat.position.x-x,game.cat.position.z-z)>.55)return
        if(i===2)return challenge()
        if(i>2)return game.playFair11(fairIds[i-3])
        game.show(names[i],i?'风从森林那边吹过来。想不想试试飞到树梢的感觉？':'挑一匹白色小马，跟着铃声转一圈。',[[i?'系好安全带':'坐上木马',()=>start(i)],['再逛逛',()=>{}]])
      })
    }
    game.parkGuide9=()=>guide(visit)
    // A continuous outer walk joins the two plazas without crossing either ride footprint.
    b(0xffdfaa,0,.017,-13,33,.022,2.65)
    for(const side of [-1,1]){
      b(0xf4cd90,side*13.47,.016,-7.52,1.98,.018,10.8)
      for(let j=0;j<11;j++)d(cream,side*13.47,.035,-2-j,.28,.015)
      for(let j=0;j<14;j++)d(teal,side*(1+j),.036,-13,.22,.015)
    }
    const pavilion=(i,x,z,w,h,make)=>{
      const [a,c]=queue[i],run=()=>visit(i)
      block(x,z,w,h)
      game.batch(game.tag(a,c,run,make))
      game.mark(names[i],x,1.5,z+h*.5,run,13)
      hoop(gold,a,.058,c,.64,.043)
    }
    pavilion(3,-10,-17.6,9.8,4.9,()=>{
      b(0x74b768,-10,.28,-17.6,9.8,.55,4.9,.23)
      for(let n=0;n<4;n++){
        const x=-13.4+n*2.25,y=3.7+Math.sin(n*2)*.77,z=-17+n%2*.6
        twig(v(x-1,.55,z),v(x,y,z),.016,cream)
        for(const s of [-1,1]){
          b(s===1?cream:colors[n],x+s*.34,y,z,.97,.97,.1).rotation.z=.785
          b(colors[n],x+s*.52,y-.88,z,.12,.66,.1).rotation.z=s*.4
        }
        e(gold,x,y,z+.1,.32,.32,.21)
        for(let j=-2;j<=2;j++)e(j%2?gold:cream,x+j*.4,.65,-15.7+.2*Math.sin(j),.32,.38,.31)
      }
    })
    pavilion(4,10,-17.6,9.8,4.9,()=>{
      b(wood,10,.32,-17.6,9.8,.64,4.9,.17)
      b(gold,10,.66,-17.6,9.7,.11,4.8)
      b(0x324f58,10,2.31,-19.3,9,3.4,.3)
      for(let s of [-1,1]){
        for(let j=0;j<4;j++)d(j%2?red:0xae372d,10+s*(3.1+j*.4),2.32,-18.8,.6,3.4)
        d(gold,10+s*4.4,2.25,-15.6,.26,3.5)
        e(red,10+s*3.76,3.3,-15.69,.9,1.13,.86)
      }
      for(let j=-5;j<=5;j++){
        b(j%2?teal:0x41938a,10+j*.88,4.25,-18.5,.89,.35,3.8).rotation.x=.1
        e(gold,10+j*.88,4.02,-16.6,.24,.24,.24)
      }
      for(let s of [-1,0,1]){
        const x=10+s*2.31,y=s?1.6:2.12,z=-16.7
        d(wood,x,1,z,.56,1)
        d(s?teal:red,x,y,z,1.89,1.32)
        for(let t of [-1,1])d(cream,x,y+t*.62,z,2,.18)
        for(let j=0;j<12;j++)e(gold,x+.94*Math.cos(j*.524),y+.33,z+.94*Math.sin(j*.524),.13,.13,.13)
      }
    })
    pavilion(5,15.7,-8,3.4,6.7,()=>{
      b(0x235075,15.7,.33,-8,3.4,.66,6.7,.23)
      b(0x52b6c9,15.7,.66,-8,3.19,.1,6.4)
      for(let j=0;j<6;j++){
        const x=15.67+.6*Math.cos(j*3),z=-10.55+j
        hoop(0xc4ffff,x,.73,z,.56,.03)
        d(teal,x,.75,z,.84,.08)
        e(j%2?gold:0xff926a,x,.99,z,.54,.56,.54)
        d(cream,x,1.28,z,.23,.1)
      }
      for(let s of [-1,1]){
        d(wood,17,2,-8+s*3,.24,4)
        b(gold,17,4,-8+s*3,.45,.33,.45,.08)
      }
      for(let j=-3;j<=3;j++){
        const y=3.22+.079*j*j
        twig(v(17,y,-8+j),v(17,3.22+.079*(j+1)**2,-7+j),.03,wood)
        e(j%2?red:gold,17,y-.36,-8+j,.64,.8,.64)
      }
    })
    game.mark('乐园集章卡',0,.42,.42,game.parkGuide9,11)
    for(let i=0;i<2;i++){
      const x=i?8:-8,z=-7,c=i?teal:red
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
      game.mark(names[i],x,1,-3.49,()=>visit(i),13)
      game.targets.push([rotor,x,-2,()=>visit(i)])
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
    // Prize arcade on the far side of the avenue.
    b(teal,0,1.88,-18,8,3.76,3.42)
    b(wood,0,.71,-15.91,8.4,1.42,1.19)
    b(gold,0,1.42,-15.91,8.6,.18,1.25)
    block(0,-17.5,8.62,4.65)
    for(let j=-5;j<=5;j++){
      const x=j*.78
      b(j%2?red:cream,x,3.91,-16.93,.78,.22,4.1).rotation.x=.19
      e(j%2?red:cream,x,3.5,-14.94,.78,.64,.33)
      e(colors[(j+6)%6],x,1.83,-15.86,.58,.58,.58)
      e(gold,x,2.63-.29*Math.cos(x*.81),-16,.23,.23,.23)
    }
    game.mark(names[2],0,2,-15,()=>visit(2),12)
    b(teal,0,.037,4,2.6,.056,1.75)
  }
}
