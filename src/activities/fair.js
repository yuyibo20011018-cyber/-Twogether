export function registerFair(game){
  const catalog={
    kite:['纸鸢风谷','按住画面升高，松开下降。让风筝中心穿过 8 个风环中的 5 个。','穿过','圈',5,'离风环还有一段距离就松开，风筝会借着惯性再往上飞。'],
    drum:['森林鼓乐台','先听鼓点、看亮灯，再按原顺序敲鼓。完成 3 段旋律，有 2 次重听机会。','复奏','段',3,'试着念出鼓上的数字，再按顺序敲一遍。'],
    scoop:['星灯水池','拖动网兜接金色星灯，24 秒内收集 10 盏。接到灰石头会扣 1 盏。','捞起','盏',10,'看准水面上的影子，提前移到星灯下面。']
  }
  const tau=Math.PI*2,ink='#293f45',paper='#fff4cd',peach='#eb7653',mint='#49ac96',sun='#ffcb52'
  game.playFair11=id=>{
    if(!Object.hasOwn(catalog,id)||game.E13.running||game.playing9)return
    const [title,hint,verb,unit,goal,retry]=catalog[id]
    const book=game.data.fairScores11??={},record=book[id]??={best:0}
    game.show(title,hint,[])
    const root=document.createElement('div')
    root.id='fair11'
    root.innerHTML=`<style>
      dialog:has(#fair11){width:min(684px,96vw);max-height:96dvh;overflow:auto;padding:20px;background:#fff8e5}
      dialog:has(#fair11) section>h2{font:800 22px LionSerif,serif;color:#215c55;margin:2px 0 8px}
      dialog:has(#fair11) section>p{font-size:14px;line-height:1.45;margin:6px}
      #fair11 canvas{width:100%;height:auto;aspect-ratio:2;display:block;border-radius:18px;touch-action:none;outline-offset:2px;cursor:pointer}
      #fair11 .score{display:flex;justify-content:space-between;align-items:center;gap:5px;font-size:14px;color:#33594f;margin:10px 0}
      #fair11 .score b{color:#9a4d31}
      #fair11 .pads{display:flex;justify-content:center;gap:8px;margin-top:10px}
      #fair11 button{flex:1;min-height:46px;border-radius:15px;touch-action:none;background:#2c705e;color:white;box-shadow:inset 0 -3px #12392355;margin:0;padding:9px}
      #fair11 button:hover{transform:none}
      #fair11 button:active{transform:translateY(2px)}
      #fair11 button:disabled{opacity:.54}
      @media(max-width:510px){dialog:has(#fair11){padding:16px 10px}#fair11 .score,dialog:has(#fair11) section>p{font-size:12px}#fair11 button{font-size:14px}}
      @media(max-height:505px) and (orientation:landscape){
        dialog:has(#fair11){padding:8px 13px}
        dialog:has(#fair11) section>h2{font-size:17px;margin:0}
        dialog:has(#fair11) section>p{font-size:12px;margin:3px 20px}
        #fair11 canvas{width:min(100%,110dvh);margin:auto}
        #fair11 .score,#fair11 .pads{margin:4px 0;font-size:12px}
        #fair11 button{min-height:35px;font-size:13px}
      }
    </style><div class="score"><span></span><b role="status"></b><span>最佳 ${record.best} ${unit}</span></div><canvas width="1280" height="640" tabindex="0"></canvas><div class="pads"></div>`
    game.$('section').append(root)
    game.dialog.scrollTop=0
    const canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d'),pads=root.querySelector('.pads')
    const scoreText=root.querySelector('span'),status=root.querySelector('b')
    canvas.setAttribute('aria-label',title+'。'+hint)
    ctx.scale(2,2)
    const {sin,cos}=Math,clamp=(n,a,b)=>Math.min(b,Math.max(a,n))
    const paint=(fill,line,w=2)=>{if(fill){ctx.fillStyle=fill;ctx.fill()}if(line){ctx.lineWidth=w;ctx.strokeStyle=line;ctx.stroke()}}
    function oval(x,y,w,h,c,s,rot=0){ctx.beginPath();ctx.ellipse(x,y,w,h,rot,0,tau);paint(c,s)}
    function draw(points,c,s,w=2){
      ctx.beginPath();ctx.moveTo(...points[0])
      for(const p of points.slice(1))ctx.lineTo(...p)
      if(c)ctx.closePath()
      paint(c,s,w)
    }
    const label=(s,x,y,size=21,c=paper)=>{
      ctx.font='bold '+size+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=c;ctx.fillText(s,x,y)
    }
    function star(x,y,r,c=sun){
      draw(Array.from({length:10},(_,i)=>[x+sin(i*tau/10)*r*(i%2?.52:1),y-cos(i*tau/10)*r*(i%2?.52:1)]),c,paper)
    }
    function cat(x,y){
      for(const s of [-1,1]){
        draw([[x+s*5,y-14],[x+s*20,y-30],[x+s*22,y-4]],paper,ink)
        draw([[x+s*11,y-13],[x+s*18,y-23],[x+s*19,y-10]],peach)
      }
      oval(x,y,25,20,paper,ink)
      for(const s of [-1,1]){oval(x+s*9,y-3,2.4,3.1,ink);oval(x+s*15,y+4,4,2,'#f7b694')}
      oval(x,y+1,3,2,peach)
      draw([[x-4,y+6],[x,y+4],[x+4,y+6]],null,ink)
    }
    function button(text,fn,tone){
      const b=document.createElement('button')
      b.textContent=text;b.type='button';if(tone)b.style.background=tone
      if(fn)b.onclick=fn
      pads.append(b);return b
    }
    function hold(node,fn){
      node.onpointerdown=e=>{e.preventDefault();node.setPointerCapture?.(e.pointerId);fn(true)}
      node.onpointerup=node.onpointercancel=node.onlostpointercapture=()=>fn(false)
    }
    let t=0,start=false,ended=false,last=performance.now(),score=0,clock=0,hud='准备好了吗？'
    let held=false,y=157,v=0,net=320,dir=0,aim=null,splash=[],items=[],count=0,spawn=0
    const kite=id==='kite',drum=id==='drum'
    function finish(win){
      if(ended)return
      ended=true;record.best=Math.max(score,record.best)
      const first=win&&record.day!==game.day()
      if(first){record.day=game.day();game.cash19(6,title+'首胜')}
      if(win){game.fairWin11?.(id);game.award9('fair11_'+id,title,'和 Lion 一起完成西郊挑战')}
      game.save();game.dialog.close()
      const actions=[['再来一局',()=>game.playFair11(id)]]
      if(game.shop7==='park'&&game.parkGuide9)actions.push(['回到乐园导览',game.parkGuide9])
      actions.push(['收好成绩',()=>{}])
      game.show(title+' · '+(win?'挑战成功':'下次加油'),verb+' '+score+' '+unit+'　最佳 '+record.best+' '+unit+'\n'+(win?(first?'今天首胜，获得 6 金币！':'今天已领取首胜奖励。'):retry),actions)
    }
    const gates=Array.from({length:8},(_,i)=>({x:560+i*280,y:154+sin(i*1.91+.21)*79+(Math.random()-.5)*24}))
    function valley(dt){
      for(let i=0;i<6;i++){
        const x=(i*156+900-clock*29)%900-120,h=50+i%3*38
        oval(x,h,46,10,'#fffdf2');oval(x+12,h-8,19,14,'#fffdf2')
      }
      for(let j=0;j<3;j++)for(let i=0;i<12;i++)
        oval((i*86+1010-clock*(17+j*14))%1010-95,335,104,54+j*12+28*sin(i+j),['#7db7a6','#5fa68c','#3d8068'][j])
      if(start){
        v=clamp(v+(held?-555:485)*dt,-184,184)
        y=clamp(y+v*dt,26,284)
        if(y===26||y===284)v=0
      }
      for(const gate of gates){
        gate.x-=dt*141
        if(gate.x>695||gate.x< -50)continue
        if(gate.x<=154&&!gate.hit){
          gate.hit=Math.abs(gate.y-y)<=50?1:-1
          if(gate.hit>0){score++;game.ding(775);burst(154,y)}else game.ding(253)
        }
        oval(gate.x,gate.y,26,54,'#ffffff25',gate.hit===-1?'#ad6251':paper)
        for(let j=0;j<12;j++)oval(gate.x+26*sin(j*tau/12),gate.y+54*cos(j*tau/12),4,5,gate.hit===1?mint:j%2?peach:sun)
        if(!gate.hit)star(gate.x,gate.y,10)
      }
      draw([[16,315],[80,232+y*.25],[154,y]],null,'#ffffea',1.5)
      for(let i=0;i<8;i++)oval(124-i*13,y+sin(clock*7+i*.61)*(3+i),7,3,i%2?sun:peach)
      ctx.save();ctx.translate(154,y);ctx.rotate(v*.00145)
      draw([[-36,0],[-6,-31],[45,0],[-6,30]],peach,ink)
      draw([[-6,-31],[45,0],[-6,30]],sun,ink)
      draw([[-36,0],[45,0]],null,paper);star(0,0,10,paper);ctx.restore()
      cat(36,292)
      hud='风环 '+Math.min(8,gates.filter(g=>g.hit).length+1)+' / 8'
      if(gates.at(-1).x<76)finish(score>=goal)
    }
    const beads=['#bf553f','#257b73','#72559e'],tunes=[392,494,587]
    let melody=[],beat=-1,turn=0,hearing=true,stumbles=0,lit=-1,fade=0,roundTime=0
    function flash(i){
      lit=i;fade=clock+.34;game.ding(tunes[i]);burst(126+i*194,160)
    }
    function playNote(i){
      if(!start||hearing||ended)return
      flash(i)
      if(melody[turn]!==i){
        stumbles++;game.ding(198)
        if(stumbles>2)return finish(false)
        repeat();return
      }
      if(++turn===melody.length){
        if(++score===goal)return finish(true)
        melody.push(Math.floor(Math.random()*3));repeat()
      }
    }
    function repeat(){hearing=true;turn=0;beat=-1;roundTime=clock+.8}
    function concert(){
      for(let i=0;i<11;i++){
        const x=i*66,y=43+25*sin(i*.31)
        draw([[x,0],[x,y]],null,'#9e7256',3)
        oval(x,y,13,17,i%2?sun:'#ffb18a')
        oval(x,y,5,14,paper)
        oval(x,315,76,36+9*sin(i+clock),'#27644e')
      }
      if(start&&hearing){
        const i=Math.floor((clock-roundTime)/.76)
        if(i>=melody.length){hearing=false;lit=-1}
        else if(i>=0&&beat!==i){beat=i;flash(i)}
      }
      const glow=fade>clock?lit:-1
      for(let i=0;i<3;i++){
        const x=126+i*194,y=185+(glow===i?9:0)
        if(glow===i)oval(x,y,93,96,'#f7dc8044')
        oval(x,260,86,13,'#1b4a43')
        for(const s of [-1,1])draw([[x+s*40,y+25],[x+s*55,262]],null,'#714632',11)
        oval(x,y+33,75,35,beads[i],ink)
        draw([[x-75,y],[x+75,y],[x+75,y+33],[x-75,y+33]],beads[i])
        for(let j=-3;j<=3;j++)oval(x+j*19,y+43-j*j*1.4,3,3,sun)
        oval(x,y,76,39,glow===i?sun:paper,ink)
        oval(x,y,66,30,null,beads[i]);label(i+1,x,y,32,ink)
      }
      cat(320,111+sin(clock*5)*4)
      const n=hearing?beat+1:turn
      for(let i=0;i<melody.length;i++)oval(320+(i-(melody.length-1)/2)*25,293,7,7,i<n?sun:'#a6c8aa')
      hud=(hearing?(beat<0&&stumbles?'再听一次':'看灯听鼓'):'轮到你了')+' · 剩 '+(2-stumbles)+' 次重听'
    }
    function pool(dt){
      for(let i=0;i<70;i++)oval((i*87+timeWave(i))%720-30,15+(i*103)%289,5+i%12,1,'#bfe6dd44')
      for(let s of [-1,1])for(let i=0;i<3;i++){
        const x=320+s*(279+i*16),y=24+i*36+3*sin(clock+i)
        oval(x,y,31,16,'#408779','#235665',.25*s)
        if(i===1)for(let j=0;j<5;j++)oval(x+8*sin(j*tau/5),y+6*cos(j*tau/5),6,9,'#ffdfbf',null,j*tau/5)
      }
      if(start&&t>=spawn){
        const stone=count++%4===3
        items.push({x:58+Math.random()*524,y:-18,stone,v:100+Math.random()*41+t*1.7,phase:count*4})
        spawn=t+.65
      }
      if(aim!=null)net+=clamp(aim-net,-640*dt,640*dt)
      else net=clamp(net+dir*405*dt,51,589)
      for(const a of items){
        a.y+=a.v*dt
        const x=a.x+13*sin(clock*3+a.phase)
        oval(x,a.y+16,24,5,'#22465277')
        if(a.stone){
          draw([[x-21,a.y+8],[x-11,a.y-13],[x+10,a.y-16],[x+21,a.y+4],[x+9,a.y+14],[x-11,a.y+13]],'#778790',ink)
          draw([[x-14,a.y],[x-9,a.y-9],[x+6,a.y-12]],null,'#b1bbc5',4)
        }else{
          oval(x,a.y,28,28,'#ffcf4544');star(x,a.y,21)
          oval(x-4,a.y,1.8,3,ink);oval(x+4,a.y,1.8,3,ink)
        }
        if(a.y>=253){
          if(Math.abs(x-net)<57){score=Math.max(0,score+(a.stone?-1:1));game.ding(a.stone?180:820);burst(x,250)}
          a.done=true
        }
      }
      items=items.filter(a=>!a.done)
      draw([[net,269],[net+30,326]],null,'#be744a',12)
      oval(net,262,56,22,'#afe1e077',paper)
      for(let i=-3;i<=3;i++)draw([[net+i*13,248],[net+i*10,278]],null,paper,1.2)
      oval(net,253,56,21,null,'#ffc55e')
      hud='剩余 '+Math.max(0,Math.ceil(24-t))+' 秒'
      if(t>=24)finish(score>=goal)
    }
    function timeWave(i){return 31+20*sin(clock*1.8+i)}
    function burst(x,y){
      for(let i=0;i<9;i++)splash.push({x,y,dx:110*sin(i*2.39),dy:-130+70*cos(i*2.39),life:.52})
    }
    const sky=ctx.createLinearGradient(0,0,0,320)
    sky.addColorStop(0,kite?'#5dabcd':drum?'#203854':'#163861')
    sky.addColorStop(1,kite?'#ffefb9':drum?'#559378':'#36908c')
    function update(now){
      if(ended||!game.dialog.open||!root.isConnected)return
      const dt=document.hidden?0:clamp((now-last)/1000,0,.06)
      last=now;clock+=dt;if(start)t+=dt
      ctx.fillStyle=sky;ctx.fillRect(0,0,640,320)
      if(kite)valley(start?dt:0);else if(drum)concert();else pool(dt)
      if(ended)return
      for(const p of splash){p.x+=p.dx*dt;p.y+=p.dy*dt;p.dy+=305*dt;p.life-=dt;oval(p.x,p.y,3,3,p.life>.27?sun:paper)}
      splash=splash.filter(p=>p.life>0)
      const scoreLine=verb+' '+score+' / '+goal+' '+unit
      if(scoreText.textContent!==scoreLine)scoreText.textContent=scoreLine
      const sentence=start?hud:'每日首胜 +6 金币'
      if(status.textContent!==sentence)status.textContent=sentence
      requestAnimationFrame(update)
    }
    const steer=(e)=>{
      const r=canvas.getBoundingClientRect()
      aim=clamp((e.clientX-r.left)*640/r.width,51,589)
    }
    button('开始挑战',()=>{
      if(start)return
      start=true;pads.replaceChildren()
      if(kite){
        const lift=b=>held=b
        hold(canvas,lift);hold(button('按住上升 · 松开下降'),lift)
      }else if(drum){
        melody=Array.from({length:3},()=>Math.floor(Math.random()*3));repeat()
        for(let i=0;i<3;i++)button('鼓 '+(i+1),()=>playNote(i),beads[i])
        canvas.onpointerdown=e=>{
          const r=canvas.getBoundingClientRect()
          playNote(clamp(Math.floor((e.clientX-r.left)*640/r.width/213.33),0,2))
        }
      }else{
        canvas.onpointerdown=e=>{canvas.setPointerCapture?.(e.pointerId);steer(e)}
        canvas.onpointermove=e=>{if(e.buttons)steer(e)}
        for(const s of [-1,1])hold(button(s<0?'向左移':'向右移'),b=>{aim=null;dir=b?s:0})
      }
      canvas.focus({preventScroll:true})
    })
    root.onkeydown=e=>{
      if(!start||e.repeat)return
      if(kite&&e.code==='Space'){held=true;e.preventDefault()}
      if(drum&&/^[123]$/.test(e.key))playNote(+e.key-1)
      if(!kite&&!drum&&['ArrowLeft','ArrowRight'].includes(e.key)){
        aim=null;dir=e.key==='ArrowLeft'?-1:1;e.preventDefault()
      }
    }
    root.onkeyup=e=>{if(e.code==='Space')held=false;if(e.key==='ArrowLeft'||e.key==='ArrowRight')dir=0}
    root.onfocusout=()=>{held=false;dir=0}
    update(last)
  }
}
