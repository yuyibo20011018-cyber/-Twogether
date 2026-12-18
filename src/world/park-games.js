export function registerParkGames(game){
  // Windchime park add-on: balloon darts, ring toss, claw machine, water guns, treasure hunt.
  // Builders run inside game.buildPark9 with the park kit (layout P, primitives b/e/d/hoop, block, lampHead,
  // night/dusk/season flags). Spot actions go in game.parkActs12[id]; save data stays under game.data.park9.
  const tau=Math.PI*2,{sin,cos,abs,min,max,hypot,floor,round,random,PI}=Math
  const clamp=(n,a,b)=>min(b,max(a,n))
  const IDS=['balloon','rings','claw','watergun','treasure']
  const GAMES={
    balloon:{title:'打气球',goal:3,unit:'分',coin:5,awning:[0xe85d75,0xfff2dc],wall:0x3f6f98,trim:0xffc94d,apron:0xe85d75,
      hint:'点画面瞄准投飞镖。气球一直在飘，要提前一点出手。5 支飞镖拿到 3 分过关，金气球算 2 分。'},
    rings:{title:'套圈圈',goal:6,unit:'分',coin:5,awning:[0xf0a23a,0xfffbea],wall:0x2f8f7a,trim:0xe8604a,apron:0x2f8f7a,
      hint:'第一下定方向，第二下定力度。越远的瓶子分越高，5 个圈拿到 6 分过关。'},
    claw:{title:'抓娃娃机',goal:1,unit:'只',coin:5,awning:[0xb36ad1,0xfff0fb],wall:0x56478f,trim:0x7fd6e0,apron:0xb36ad1,
      hint:'按住左右移动爪子，停在娃娃正上方再下爪。3 次机会，抓到一只就算赢。'},
    watergun:{title:'水枪射击',goal:8,unit:'分',coin:5,awning:[0x3b9bd9,0xf2fbff],wall:0x2a6386,trim:0xffd34d,apron:0x3b9bd9,
      hint:'按住画面喷水，灌满木头小猫和小鸭的水条就会翻倒。小鸭 1 分，小猫 2 分，20 秒拿 8 分过关。'},
    treasure:{title:'寻宝探险',goal:5,unit:'箱',coin:6,awning:[0x8a6a3a,0xf6e3b4],wall:0x6b4a2e,trim:0xe0b04a,apron:0x8a6a3a,
      hint:'领一张藏宝图，乐园里藏着 5 只小宝箱。按提示走过去，Lion 靠近就能收起来。'}
  }
  // prize name -> [icon kind, color]
  const PRIZE={
    '粉团猫挂件':['cat',0xf6a5b8],'风铃发夹':['chime',0x9fd8e6],'粉团猫抱枕':['cat',0xf28aa6],
    '铃铛钥匙扣':['chime',0xffc94d],'水纹小鸭':['duck',0x8fd0f0],'橘猫大玩偶':['cat',0xf0a040],
    '奶白猫团子':['cat',0xfff3df],'灰蓝猫团子':['cat',0x8fa6c2],'三花猫团子':['cat',0xe9b48a],'小狮子猫':['lion',0xf5c77a],'星星风铃':['chime',0xffd85a],
    '水滴小鸭':['duck',0xffd84a],'浪花风铃':['chime',0x6fc3e8],'船长猫玩偶':['cat',0x4f6fa8],
    '宝箱徽章':['chest',0xe0b04a],'猫爪罗盘':['star',0xd9a441],'风铃贴纸':['star',0xf2c46d]
  }
  // win prizes: [small pool, big prize, score for the big one]
  const REWARD={balloon:[['粉团猫挂件','风铃发夹'],'粉团猫抱枕',5],rings:[['铃铛钥匙扣','水纹小鸭'],'橘猫大玩偶',10],
    watergun:[['水滴小鸭','浪花风铃'],'船长猫玩偶',13],treasure:[['宝箱徽章'],'猫爪罗盘',8]}
  const hex=c=>'#'+c.toString(16).padStart(6,'0')
  const book=()=>{
    const park=game.data.park9??={stamps:[],best:0}
    const rec=park.games12??={best:{},won:{},day:{},plays:0}
    const shelf=park.prizes12??={items:{},points:0}
    rec.best??={};rec.won??={};rec.day??={};shelf.items??={}
    return {park,rec,shelf}
  }
  const api=game.parkGames12={IDS,GAMES,PRIZE,cur:null,chests:[]}
  // ── Prize icons and the collection shelf (DOM) ──
  function icon(kind,c){
    const f=hex(c),ink='#5a3b2a'
    if(kind==='cat'||kind==='lion')return (kind==='lion'?'<circle r="11.5" fill="#d9893a"/>':'')+`<path d="M-9 -1L-8 -11L-3 -6.5H3L8 -11L9 -1A9 8 0 1 1 -9 -1Z" fill="${f}" stroke="${ink}" stroke-width="1.3"/><circle cx="-3.4" cy="1" r="1.3" fill="${ink}"/><circle cx="3.4" cy="1" r="1.3" fill="${ink}"/><path d="M-1 3.4H1L0 4.6Z" fill="#e66"/>`
    if(kind==='chime')return `<path d="M0 -11V-7" stroke="${ink}" stroke-width="1.4"/><path d="M-7.5 5Q-7 -7.5 0 -7.5Q7 -7.5 7.5 5Z" fill="${f}" stroke="${ink}" stroke-width="1.3"/><circle cy="8" r="2.5" fill="#e0a43a"/><path d="M4 9V12" stroke="#d65" stroke-width="2"/>`
    if(kind==='duck')return `<ellipse cx="1.5" cy="4" rx="9" ry="6" fill="${f}" stroke="${ink}" stroke-width="1.3"/><circle cx="-4" cy="-4" r="5" fill="${f}" stroke="${ink}" stroke-width="1.3"/><path d="M-9 -4.5L-13 -2.5L-9 -1Z" fill="#f08a3a"/><circle cx="-4.5" cy="-5" r="1" fill="${ink}"/>`
    if(kind==='chest')return `<rect x="-10" y="-3" width="20" height="11" rx="1.5" fill="#9a5f32" stroke="${ink}" stroke-width="1.3"/><path d="M-10 -3Q0 -12 10 -3Z" fill="${f}" stroke="${ink}" stroke-width="1.3"/><rect x="-1.6" y="-3.5" width="3.2" height="5" fill="#ffe08a" stroke="${ink}" stroke-width=".8"/>`
    return `<path d="M0 -11L3 -4L11 -3.5L5 1.5L7 9.5L0 5L-7 9.5L-5 1.5L-11 -3.5L-3 -4Z" fill="${f}" stroke="${ink}" stroke-width="1.3"/>`
  }
  const chip=(name,n,fresh)=>{const [k,c]=PRIZE[name]||['star',0xf2c46d];return `<span class="chip${fresh?' new':''}"><svg viewBox="-13 -13 26 26">${icon(k,c)}</svg>${name}${n>1?'<b>×'+n+'</b>':''}</span>`}
  const SHELF_CSS=`#pg12s{margin:6px 0 10px}#pg12s .row{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:6px 0}
    #pg12s .chip{display:inline-flex;align-items:center;gap:4px;background:#fff1d6;border-radius:14px;padding:3px 9px 3px 4px;font-size:13px;color:#5a3a28;box-shadow:0 2px 0 #c9a77a66}
    #pg12s .chip svg{width:26px;height:26px;flex:none}#pg12s .chip b{color:#b0472f;font-size:12px}#pg12s .chip.new{background:#ffe08a;box-shadow:0 2px 0 #d9a43a}
    #pg12s h3{font-size:14px;color:#7a3b2e;margin:10px 0 2px}#pg12s .rec{display:grid;grid-template-columns:repeat(auto-fit,minmax(105px,1fr));gap:5px;font-size:12.5px;color:#46574f}
    #pg12s .rec span{background:#f4ead2;border-radius:10px;padding:5px 4px}#pg12s .rec span.won{background:#d9efe2}#pg12s .empty{font-size:13px;color:#8a7a68}`
  function shelfHtml(fresh=[]){
    const {rec,shelf}=book(),names=Object.keys(shelf.items).filter(k=>shelf.items[k]>0)
    const today=game.day()
    return `<style>${SHELF_CSS}</style><h3>奖品架 · 积分 ${shelf.points}</h3><div class="row">${names.length?names.map(k=>chip(k,shelf.items[k],fresh.includes(k))).join(''):'<span class="empty">架子还空着，去赢第一件奖品吧。</span>'}</div>
      <div class="rec">${IDS.map(id=>{const G=GAMES[id],b=rec.best[id];return `<span class="${rec.won[id]?'won':''}">${rec.won[id]?'✓ ':''}${G.title}<br>${b==null?'还没玩过':'最佳 '+b+' '+G.unit}${rec.day[id]===today?' · 今日首胜':''}</span>`}).join('')}</div>`
  }
  function addShelf(fresh){
    const box=document.createElement('div');box.id='pg12s';box.innerHTML=shelfHtml(fresh)
    const sec=game.$('section'),first=sec.querySelector('button')
    if(first&&first.parentNode===sec)sec.insertBefore(box,first);else sec.append(box)
  }
  function showShelf(){
    const {rec}=book()
    game.show('游戏长廊 · 奖品架','五个摊位赢过 '+IDS.filter(i=>rec.won[i]).length+' / 5　每个摊位每天首胜有金币',[['继续逛',()=>{}]])
    addShelf([])
  }
  api.showShelf=showShelf
  // ── Results: best score, prize, first win of the day ──
  function finish(id,score,got=null,extra=''){
    const G=GAMES[id],{rec,shelf}=book(),win=score>=G.goal
    rec.plays=(rec.plays||0)+1
    rec.best[id]=max(score,rec.best[id]||0)
    let prizes=got
    if(!prizes){
      const r=REWARD[id]
      prizes=win&&r?[score>=r[2]?r[1]:r[0][floor(random()*r[0].length)]]:!win&&score>0?['风铃贴纸']:[]
    }
    for(const p of prizes)shelf.items[p]=(shelf.items[p]||0)+1
    shelf.points=(shelf.points||0)+max(0,round(score))
    let coin=''
    if(win){
      rec.won[id]=(rec.won[id]||0)+1
      if(rec.day[id]!==game.day()){rec.day[id]=game.day();game.cash19(G.coin,'游戏长廊 · '+G.title+'首胜');coin='今天首胜 +'+G.coin+' 金币！'}
      else coin='今天的首胜金币已经领过啦。'
      if(!rec.all&&IDS.every(i=>rec.won[i])){rec.all=game.day();game.memory12?.('姐姐','游戏长廊五个摊位全赢了一遍。Lion 抱着小鸭，我抱着橘猫，风铃一直在响。',3)}
    }
    game.save()
    api.last={id,score,win,prizes}
    if(api.cur?.id===id)api.cur=null
    if(game.dialog.open)game.dialog.close()
    const words=[G.title+'　'+score+' '+G.unit+'　最佳 '+rec.best[id]+' '+G.unit]
    if(extra)words.push(extra)
    words.push(prizes.length?'获得：'+prizes.join('、'):win?'':'差一点点，再来一次吧！')
    if(coin)words.push(coin)
    const again=id==='treasure'?['再藏一次',()=>game.parkActs12.treasure()]:['再来一局',()=>play(id)]
    game.show(G.title+' · '+(win?'挑战成功':'下次加油'),words.filter(Boolean).join('\n'),[again,['乐园导览',()=>game.parkGuide9?.()],['继续逛',()=>{}]])
    addShelf(prizes)
    if(win)game.ding(990)
  }
  api.finish=finish
  // ── Mini-game arena: one canvas (640 x 400 logical), a status bar and touch pads ──
  const ARENA_CSS=`dialog:has(#pg12){width:min(640px,96vw);max-height:96dvh;overflow:auto;padding:16px;background:#fff8e7;overscroll-behavior:contain}
    dialog:has(#pg12) section>h2{font:800 21px LionSerif,serif;color:#7a3b2e;margin:0 0 4px}
    dialog:has(#pg12) section>p{font-size:13.5px;line-height:1.45;margin:4px 6px}
    #pg12 .bar{display:grid;grid-template-columns:1fr auto;align-items:center;gap:2px 6px;font-size:14px;color:#46574f;margin:6px 2px;text-align:left}
    #pg12 .bar .r{text-align:right}
    #pg12 .bar b{grid-column:1/-1;grid-row:2;color:#b0472f;text-align:center;font-weight:700;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-height:1.4em}
    #pg12 canvas{display:block;width:100%;height:auto;aspect-ratio:1.6;border-radius:16px;touch-action:none;cursor:crosshair;background:#2b4a5a;outline-offset:2px}
    #pg12 .pads{display:flex;gap:8px;margin-top:10px;justify-content:center}
    #pg12 .pads button{flex:1;min-height:50px;margin:0;border-radius:15px;background:#c8553d;color:#fff;font-size:16px;touch-action:none;box-shadow:inset 0 -3px #0003;padding:8px 6px}
    #pg12 .pads button.alt{background:#2f7468}#pg12 .pads button:disabled{opacity:.5}
    #pg12 .pads small{font-size:13px;color:#7a6a58;align-self:center}
    @media(max-width:510px){dialog:has(#pg12){padding:12px 8px}#pg12 .bar{font-size:12px}dialog:has(#pg12) section>p{font-size:12px}}
    @media(max-height:520px) and (orientation:landscape){dialog:has(#pg12){padding:6px 12px}dialog:has(#pg12) section>p{display:none}#pg12 canvas{width:min(100%,95dvh);margin:auto}#pg12 .pads button{min-height:38px}}`
  function arena(id){
    const G=GAMES[id],{rec}=book()
    game.show(G.title,G.hint,[])
    const root=document.createElement('div');root.id='pg12'
    root.innerHTML=`<style>${ARENA_CSS}</style><div class="bar"><span class="l"></span><b role="status"></b><span class="r">最佳 ${rec.best[id]??0} ${G.unit}</span></div><canvas width="1280" height="800" tabindex="0"></canvas><div class="pads"></div>`
    game.$('section').append(root);game.dialog.scrollTop=0
    const canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d'),pads=root.querySelector('.pads')
    const left=root.querySelector('.l'),status=root.querySelector('b')
    ctx.scale?.(2,2)
    canvas.setAttribute?.('aria-label',G.title+'。'+G.hint)
    const A={id,root,canvas,ctx,pads,ended:false}
    A.hud=(l,s)=>{if(left.textContent!==l)left.textContent=l;if(status.textContent!==s)status.textContent=s}
    A.button=(text,fn,cls='')=>{const b=document.createElement('button');b.type='button';b.textContent=text;b.className=cls;if(fn)b.onclick=()=>{game.ding(620);fn()};pads.append(b);return b}
    A.hold=(node,fn)=>{node.onpointerdown=e=>{e.preventDefault();node.setPointerCapture?.(e.pointerId);fn(true)};node.onpointerup=node.onpointercancel=node.onlostpointercapture=()=>fn(false)}
    A.pos=e=>{const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*640/r.width,(e.clientY-r.top)*400/r.height]}
    A.run=(S,update,draw)=>{
      const cur=api.cur={id,S,update,draw,A}
      let last=performance.now()
      const frame=now=>{
        if(A.ended||!game.dialog.open||!root.isConnected){if(api.cur===cur)api.cur=null;return}
        const dt=document.hidden?0:clamp((now-last)/1000,0,.06);last=now
        update(dt);if(A.ended)return
        draw();requestAnimationFrame(frame)
      }
      draw();requestAnimationFrame(frame)
      canvas.focus?.({preventScroll:true})
      return cur
    }
    A.end=(score,got,extra)=>{if(A.ended)return;A.ended=true;finish(id,score,got,extra)}
    // drawing helpers
    const ink='#4a3020'
    A.oval=(x,y,rx,ry,c,s,w=2)=>{ctx.beginPath();ctx.ellipse(x,y,max(.1,rx),max(.1,ry),0,0,tau);if(c){ctx.fillStyle=c;ctx.fill()}if(s){ctx.lineWidth=w;ctx.strokeStyle=s;ctx.stroke()}}
    A.rect=(x,y,w,h,r,c,s,lw=2)=>{ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();if(c){ctx.fillStyle=c;ctx.fill()}if(s){ctx.lineWidth=lw;ctx.strokeStyle=s;ctx.stroke()}}
    A.poly=(pts,c,s,lw=2)=>{ctx.beginPath();ctx.moveTo(...pts[0]);for(const p of pts.slice(1))ctx.lineTo(...p);ctx.closePath();if(c){ctx.fillStyle=c;ctx.fill()}if(s){ctx.lineWidth=lw;ctx.strokeStyle=s;ctx.stroke()}}
    A.line=(x1,y1,x2,y2,c,w=2)=>{ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.lineWidth=w;ctx.strokeStyle=c;ctx.lineCap='round';ctx.stroke()}
    A.text=(t,x,y,size,c='#fff8e2',align='center')=>{ctx.font='bold '+size+'px sans-serif';ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillStyle=c;ctx.fillText(t,x,y)}
    A.cat=(x,y,r,c,lion=false)=>{
      if(lion)A.oval(x,y+r*.05,r*1.32,r*1.2,'#d9893a',ink)
      for(const s of [-1,1])A.poly([[x+s*r*.92,y-r*.3],[x+s*r*.78,y-r*1.22],[x+s*r*.22,y-r*.78]],c,ink,1.6)
      A.oval(x,y,r,r*.86,c,ink,1.6)
      for(const s of [-1,1])A.oval(x+s*r*.36,y-r*.05,r*.11,r*.14,ink)
      A.poly([[x-r*.1,y+r*.2],[x+r*.1,y+r*.2],[x,y+r*.32]],'#e46a6a')
      for(const s of [-1,1])A.oval(x+s*r*.55,y+r*.3,r*.15,r*.09,'#f6a5a5')
    }
    A.bell=(x,y,r,c)=>{A.line(x,y-r*1.3,x,y-r*.8,ink,1.5);A.poly([[x-r,y+r*.55],[x-r*.8,y-r*.4],[x,y-r*.85],[x+r*.8,y-r*.4],[x+r,y+r*.55]],c,ink,1.6);A.oval(x,y+r*.72,r*.26,r*.26,'#e0a43a')}
    A.duck=(x,y,r,c,flip=1)=>{A.oval(x+r*.15*flip,y+r*.25,r,r*.62,c,ink,1.6);A.oval(x-r*.5*flip,y-r*.45,r*.5,r*.48,c,ink,1.6);A.poly([[x-r*.95*flip,y-r*.5],[x-r*1.4*flip,y-r*.32],[x-r*.95*flip,y-r*.22]],'#f08a3a');A.oval(x-r*.58*flip,y-r*.55,r*.08,r*.09,ink)}
    A.star=(x,y,r,c)=>A.poly(Array.from({length:10},(_,i)=>[x+sin(i*tau/10)*r*(i%2?.48:1),y-cos(i*tau/10)*r*(i%2?.48:1)]),c,'#fff6d8',1.4)
    return A
  }
  // ── 1 打气球: drifting balloons, tap to throw a dart where you aim ──
  function balloon(){
    const A=arena('balloon'),rows=[{y:84,v:44},{y:154,v:-62},{y:224,v:82}],pal=['#ef5b6e','#5fb8e8','#7dcf7a','#b07ee0','#ff9f4a','#f78fb3']
    const S={darts:5,score:0,fly:null,stuck:[],pops:[],balloons:[],aim:[320,160],t:0,wait:0,msg:'点画面瞄准，投出飞镖！'}
    rows.forEach((r,ri)=>{for(let k=0;k<5;k++)S.balloons.push({row:ri,x:k*140+ri*47+random()*36,ph:random()*tau,c:pal[(k+ri*2)%pal.length],gold:false,back:0})})
    S.balloons[5+floor(random()*5)].gold=true
    const R=23,at=b=>[b.x,rows[b.row].y+6*sin(S.t*2.3+b.ph)]
    S.at=at
    function update(dt){
      S.t+=dt
      for(const b of S.balloons){
        b.x+=rows[b.row].v*dt*(1+min(.5,S.t*.02));if(b.x>680)b.x-=720;if(b.x<-40)b.x+=720
        if(b.back>0&&(b.back-=dt)<=0){b.back=0;b.c=pal[floor(random()*pal.length)]}
      }
      if(S.fly&&(S.fly.k+=dt/.3)>=1){land(S.fly);S.fly=null}
      for(const p of S.pops){p.x+=p.dx*dt;p.y+=p.dy*dt;p.dy+=300*dt;p.life-=dt}
      S.pops=S.pops.filter(p=>p.life>0)
      if(!S.darts&&!S.fly&&(S.wait+=dt)>.8)A.end(S.score)
      A.hud('飞镖 '+S.darts+' / 5　得分 '+S.score,S.msg)
    }
    function shoot(x,y){
      if(A.ended||S.fly||!S.darts)return false
      S.aim=[clamp(x,16,624),clamp(y,30,300)];S.darts--;S.fly={x:S.aim[0],y:S.aim[1],k:0};game.ding(480);return true
    }
    function land(f){
      const hit=S.balloons.find(b=>!b.back&&hypot(at(b)[0]-f.x,(at(b)[1]-f.y)*.9)<R+6)
      if(hit){
        S.score+=hit.gold?2:1;S.msg=hit.gold?'金气球！+2 分':'啪！扎中了';game.ding(hit.gold?1180:940)
        const [x,y]=at(hit);for(let i=0;i<10;i++)S.pops.push({x,y,dx:140*sin(i*2.4),dy:-90+90*cos(i*2.4),life:.5,c:hit.gold?'#ffd84a':hit.c})
        hit.back=1.5;hit.gold=false
      }else{S.stuck.push([f.x,f.y]);S.msg=S.darts?'扎到木板上了，等气球飘过来再投':'飞镖用完啦';game.ding(300)}
    }
    S.shoot=shoot
    const ctx=A.ctx
    function draw(){
      const g=ctx.createLinearGradient(0,0,0,400);g.addColorStop(0,'#3d6f98');g.addColorStop(1,'#26476a');ctx.fillStyle=g;ctx.fillRect(0,0,640,400)
      for(let x=0;x<640;x+=80)A.rect(x+4,20,72,290,8,'#d9b27a')
      for(let x=0;x<640;x+=80)A.line(x+40,26,x+40,304,'#c49a62',1)
      for(const [x,y] of S.stuck){A.oval(x,y,3,3,'#4a3020');A.line(x,y,x+8,y+20,'#6a4a32',4);A.poly([[x+8,y+20],[x+1,y+31],[x+16,y+29]],'#e85d75')}
      for(const b of S.balloons){
        if(b.back)continue
        const [x,y]=at(b),c=b.gold?'#ffd84a':b.c
        A.line(x,y+R,x+3*sin(S.t*3+b.ph),y+R+26,'#fff2d6',1.2)
        A.oval(x,y,R*.86,R,c,b.gold?'#fff4b0':'#00000030',b.gold?3:1.5)
        A.poly([[x-4,y+R],[x+4,y+R],[x,y+R+6]],c)
        A.oval(x-7,y-9,5,8,'#ffffff70')
        if(b.gold)A.star(x+15,y-18,6,'#fff4b0')
      }
      for(const p of S.pops)A.oval(p.x,p.y,4,4,p.c)
      // counter and the dart in hand / in flight
      A.rect(-10,318,660,92,0,'#7a4a2e');A.rect(-10,318,660,10,0,'#e85d75')
      for(let i=0;i<S.darts-(S.fly?0:1);i++){const x=520+i*22;A.line(x,382,x,352,'#6a4a32',3);A.poly([[x,382],[x-6,394],[x+6,394]],'#ffc94d')}
      const [ax,ay]=S.aim
      A.oval(ax,ay,16,16,null,'#fff8e2',2.5);A.line(ax-22,ay,ax-8,ay,'#fff8e2',2);A.line(ax+8,ay,ax+22,ay,'#fff8e2',2);A.line(ax,ay-22,ax,ay-8,'#fff8e2',2);A.line(ax,ay+8,ax,ay+22,'#fff8e2',2)
      const f=S.fly,k=f?f.k:0,fx=f?320+(f.x-320)*k:320,fy=f?342+(f.y-342)*k-50*sin(PI*k):342,sc=f?1-.45*k:1
      if(S.darts||f){A.line(fx,fy,fx+6*sc,fy+30*sc,'#6a4a32',4*sc);A.poly([[fx+6*sc,fy+30*sc],[fx-2*sc,fy+42*sc],[fx+14*sc,fy+40*sc]],'#e85d75');A.poly([[fx-2,fy-6*sc],[fx+2,fy-6*sc],[fx,fy-12*sc]],'#dfe6ee')}
    }
    A.canvas.onpointerdown=e=>{e.preventDefault();const [x,y]=A.pos(e);shoot(x,y)}
    A.canvas.onpointermove=e=>{if(!S.fly){const [x,y]=A.pos(e);S.aim=[clamp(x,16,624),clamp(y,30,300)]}}
    A.root.onkeydown=e=>{
      const k={ArrowLeft:[-16,0],ArrowRight:[16,0],ArrowUp:[0,-14],ArrowDown:[0,14]}[e.key]
      if(k){S.aim=[clamp(S.aim[0]+k[0],16,624),clamp(S.aim[1]+k[1],30,300)];e.preventDefault()}
      if((e.code==='Space'||e.key==='Enter')&&!e.repeat){shoot(...S.aim);e.preventDefault()}
    }
    A.pads.innerHTML='<small>点哪儿飞镖就飞向哪儿 · 键盘：方向键瞄准，空格投掷</small>'
    return A.run(S,update,draw)
  }
  // ── 2 套圈圈: swinging aim, then a power meter; rings land on bottles at three distances ──
  function rings(){
    const A=arena('rings')
    const bottles=[[205,112,3],[320,98,5],[435,112,3],[150,182,2],[265,188,2],[375,188,2],[490,182,2],[215,262,1],[425,262,1]].map(([x,y,p],i)=>({x,y,p,i,c:p===5?'#ffd34d':['#5fb8e8','#7dcf7a','#e8604a','#b07ee0'][i%4],on:0}))
    const S={rings:5,score:0,phase:'aim',ph:0,ang:0,pow:0,fly:null,lying:[],wait:0,msg:'先定方向：箭头摆到想去的瓶子时按「出手」',bottles}
    const scale=y=>.55+(y-90)*.0019
    function update(dt){
      S.ph+=dt
      if(S.phase==='aim')S.ang=sin(S.ph*1.7)
      if(S.phase==='power')S.pow=(1-cos(S.ph*2.5))/2
      if(S.fly&&(S.fly.k+=dt/.62)>=1){land(S.fly);S.fly=null}
      if(!S.rings&&!S.fly&&(S.wait+=dt)>.9)A.end(S.score)
      A.hud('圆圈 '+S.rings+' / 5　得分 '+S.score,S.msg)
    }
    const target=(ang,pow)=>{const y=345-pow*270;return [320+ang*(170+(345-y)*.25),y]}
    function act(){
      if(A.ended||S.fly||!S.rings)return
      if(S.phase==='aim'){S.phase='power';S.ph=0;S.msg='再定力度：力度条越高，圈飞得越远';btn.textContent='定力度 · 出手';return}
      const [x,y]=target(S.ang,S.pow)
      S.rings--;S.phase='aim';S.ph=0;btn.textContent='定方向'
      S.fly={x:x+(random()-.5)*8,y:y+(random()-.5)*6,k:0};game.ding(520)
    }
    function land(f){
      let best=null,bd=9
      for(const b of bottles){const s=scale(b.y),d=hypot((f.x-b.x)/(22*s),(f.y-b.y)/(24*s));if(d<bd){bd=d;best=b}}
      if(best&&bd<1){best.on++;S.score+=best.p;S.msg='套中了！+'+best.p+' 分';game.ding(best.p>=3?1180:930)}
      else{S.lying.push([f.x,f.y]);S.msg=best&&bd<1.7?'碰到瓶口弹开了，就差一点！':'落空啦，看准箭头再出手';game.ding(310)}
      if(!S.rings)S.msg+='　圆圈用完了'
    }
    S.act=act;S.target=target
    const ctx=A.ctx
    function ring(x,y,s,c='#ff8a5c'){A.oval(x,y,15*s,6*s,null,c,5*s);A.oval(x,y-1*s,15*s,6*s,null,'#ffffff55',1.4*s)}
    function draw(){
      const g=ctx.createLinearGradient(0,0,0,400);g.addColorStop(0,'#2f8f7a');g.addColorStop(1,'#1f5e52');ctx.fillStyle=g;ctx.fillRect(0,0,640,400)
      A.poly([[110,70],[530,70],[620,320],[20,320]],'#e8c98f','#b98a5a',3)
      for(let i=1;i<4;i++){const y=70+i*62,t=(y-70)/250;A.line(110-90*t,y,530+90*t,y,'#d9b47a',1.5)}
      for(const [x,y] of S.lying)ring(x,y,scale(y),'#d77a52')
      for(const b of bottles){
        const s=scale(b.y)
        A.oval(b.x,b.y+4*s,16*s,6*s,'#00000025')
        A.rect(b.x-9*s,b.y-34*s,18*s,36*s,6*s,b.c,'#00000040',1.4)
        A.rect(b.x-4*s,b.y-50*s,8*s,18*s,2*s,b.c);A.rect(b.x-5*s,b.y-54*s,10*s,5*s,2*s,'#fff2d0')
        A.oval(b.x-4*s,b.y-22*s,2.5*s,8*s,'#ffffff60')
        A.text(String(b.p),b.x,b.y-14*s,14*s,'#fff')
        for(let k=0;k<b.on;k++)ring(b.x,b.y-4*s-k*5*s,s,'#ff8a5c')
      }
      // thrower: aim arrow and power meter
      A.rect(-10,330,660,80,0,'#7a4a2e');A.rect(-10,330,660,8,0,'#f0a23a')
      const [tx,ty]=target(S.ang,S.phase==='power'?S.pow:.5)
      if(!S.fly&&S.rings){
        const a=Math.atan2(ty-372,tx-320)
        A.line(320,372,320+cos(a)*70,372+sin(a)*70,'#fff8e2',5)
        A.poly([[320+cos(a)*84,372+sin(a)*84],[320+cos(a+.35)*62,372+sin(a+.35)*62],[320+cos(a-.35)*62,372+sin(a-.35)*62]],'#fff8e2')
        if(S.phase==='power')A.oval(tx,ty,10,4,null,'#fff8e2aa',2)
      }
      A.rect(600,120,22,200,10,'#00000040','#fff2d0',2)
      const p=S.phase==='power'?S.pow:0;A.rect(603,317-194*p,16,194*p+.1,7,p>.75?'#e8604a':p>.4?'#ffc94d':'#7dcf7a')
      A.text('力度',611,108,13)
      for(let i=0;i<S.rings-(S.fly?0:1);i++)ring(40+i*34,372,.9)
      if(!S.fly&&S.rings)ring(320,372,1.1)
      if(S.fly){const f=S.fly,k=f.k,x=320+(f.x-320)*k,y=372+(f.y-372)*k-120*sin(PI*k),s=1.1-(1.1-scale(f.y))*k;ring(x,y,s)}
    }
    const btn=A.button('定方向',act)
    A.canvas.onpointerdown=e=>{e.preventDefault();act()}
    A.root.onkeydown=e=>{if((e.code==='Space'||e.key==='Enter')&&!e.repeat){act();e.preventDefault()}}
    return A.run(S,update,draw)
  }
  // ── 3 抓娃娃机: move the claw, drop it; the grab chance depends on how well it lines up ──
  function claw(){
    const A=arena('claw')
    const pool=[['奶白猫团子','#fff3df','cat'],['灰蓝猫团子','#8fa6c2','cat'],['三花猫团子','#e9b48a','cat'],['星星风铃','#ffd85a','bell'],['小狮子猫','#f5c77a','lion']]
    const toys=[],xs=[]
    for(let n=0;n<40&&toys.length<7;n++){const x=150+random()*440;if(xs.some(a=>abs(a-x)<54))continue;xs.push(x)}
    xs.sort((a,b)=>a-b).forEach((x,i)=>{const [name,c,kind]=pool[i===3?4:i%4];toys.push({x,y:322,name,c,kind,r:kind==='lion'?27:23,grip:kind==='lion'?.6:1,fall:0})})
    const S={tries:3,x:360,y:62,open:1,phase:'move',dir:0,t:0,hold:null,slip:false,timer:15,got:[],score:0,toys,msg:'按住左右键移动爪子'}
    const done=()=>{S.tries--;S.hold=null;if(!S.tries){S.phase='over';S.t=0;return}S.phase='move';S.timer=15;S.open=1}
    function update(dt){
      S.t+=dt
      for(const t of toys)if(t!==S.hold&&t.y<322){t.fall+=600*dt;t.y=min(322,t.y+t.fall*dt);if(t.y>=322)t.fall=0}
      if(S.phase==='move'){
        S.x=clamp(S.x+S.dir*190*dt,120,600);S.timer-=dt
        if(S.timer<=0){S.msg='时间到，自动下爪！';drop()}
      }else if(S.phase==='down'){
        S.y+=270*dt;if(S.y>=290){S.y=290;S.phase='close';S.t=0}
      }else if(S.phase==='close'){
        S.open=max(0,1-S.t/.35)
        if(S.t>=.35)grab()
      }else if(S.phase==='up'){
        S.y-=210*dt
        if(S.hold){S.hold.x=S.x;S.hold.y=S.y+38;if(S.slip&&S.y<200){S.msg='哎呀，'+S.hold.name+'滑下去了！';S.hold.x=clamp(S.hold.x+(random()-.5)*60,140,600);S.hold.fall=0;S.hold=null;S.open=.6;game.ding(280)}}
        if(S.y<=62){S.y=62;if(S.hold){S.phase='carry'}else{S.msg=S.tries>1?'再试一次，停在娃娃正上方':'最后一次机会了';done();if(S.phase==='over')S.msg='三次机会用完啦'}}
      }else if(S.phase==='carry'){
        S.x=max(70,S.x-230*dt);S.hold.x=S.x;S.hold.y=S.y+38
        if(S.x<=70){S.phase='drop';S.t=0;S.open=1}
      }else if(S.phase==='drop'){
        const t=S.hold;if(t){t.y+=420*dt;if(t.y>=420){toys.splice(toys.indexOf(t),1);S.got.push(t.name);S.score+=t.kind==='lion'?2:1;S.msg='抓到了「'+t.name+'」！';game.ding(1100);S.hold=null}}
        if(!S.hold&&S.t>.5){S.x=max(S.x,120);done();if(S.phase==='over')S.msg='三次机会用完啦'}
      }else if(S.phase==='over'){if(S.t>1)A.end(S.score,S.got.length?S.got:null)}
      A.hud('机会 '+S.tries+' / 3　抓到 '+S.got.length+(S.phase==='move'?'　'+Math.ceil(S.timer)+' 秒':''),S.msg)
    }
    function drop(){if(S.phase!=='move'||A.ended)return;S.phase='down';S.dir=0;S.msg='下爪！';game.ding(440)}
    function grab(){
      let best=null,d=999
      for(const t of toys){const e=abs(t.x-S.x);if(e<d){d=e;best=t}}
      const chance=(d<9?.92:d<18?.68:d<30?.3:0)*(best?.grip??0)
      const ok=best&&random()<chance
      S.phase='up'
      if(ok){S.hold=best;S.slip=random()<(d<9?.05:.3);S.msg='抓住了……稳住！';game.ding(760)}
      else{S.hold=null;S.open=.5;S.msg=best&&d<30?'爪子蹭到了，但没抓牢':'爪子扑了个空';game.ding(320)}
      S.lastChance=chance
    }
    S.drop=drop
    const ctx=A.ctx
    function draw(){
      const g=ctx.createLinearGradient(0,0,0,400);g.addColorStop(0,'#3b2f6a');g.addColorStop(1,'#56478f');ctx.fillStyle=g;ctx.fillRect(0,0,640,400)
      A.rect(16,30,608,330,14,'#cfe9f5','#7fd6e0',4)
      A.rect(26,40,588,310,10,'#e9f6fb')
      A.rect(30,250,88,100,6,'#b36ad1');A.text('出口',74,300,16)
      A.rect(118,340,496,10,3,'#f0dff5')
      for(let x=134;x<610;x+=26)A.oval(x,348,13,7,['#ffd6e7','#d8f0ff','#fff1c9'][floor(x/26)%3])
      for(const t of toys)t.kind==='bell'?A.bell(t.x,t.y-4,t.r*.9,t.c):A.cat(t.x,t.y-6,t.r,t.c,t.kind==='lion')
      // gantry, cable and claw
      A.rect(26,40,588,14,4,'#8e7cc3');A.rect(S.x-22,38,44,20,6,'#ffd34d','#a07b20',1.5)
      A.line(S.x,56,S.x,S.y-10,'#6a5a7a',2.5)
      A.rect(S.x-12,S.y-12,24,16,5,'#c9c3d6','#6a5a7a',1.5)
      const o=S.open
      for(const s of [-1,1]){const kx=S.x+s*(10+16*o),ky=S.y+24;A.line(S.x+s*8,S.y+2,kx,ky,'#8a84a0',4);A.line(kx,ky,kx-s*(6+4*(1-o)),ky+12,'#8a84a0',4)}
      A.line(S.x,S.y+4,S.x,S.y+28,'#8a84a0',4)
      if(S.phase==='move'){ctx.setLineDash?.([6,8]);A.line(S.x,S.y+34,S.x,330,'#b36ad180',2);ctx.setLineDash?.([])}
      A.rect(16,362,608,34,8,'#3b2f6a');A.text('Lion 的猫爪娃娃机',320,379,15,'#ffd6f2')
      for(let i=0;i<14;i++)A.oval(40+i*43,34,4,4,(floor(S.t*4)+i)%2?'#ffe08a':'#ff9fd0')
    }
    const L=A.button('◀ 左',null,'alt'),D=A.button('下爪',drop),Rb=A.button('右 ▶',null,'alt')
    A.hold(L,b=>S.dir=b?-1:S.dir<0?0:S.dir);A.hold(Rb,b=>S.dir=b?1:S.dir>0?0:S.dir)
    A.root.onkeydown=e=>{
      if(e.key==='ArrowLeft'){S.dir=-1;e.preventDefault()}
      if(e.key==='ArrowRight'){S.dir=1;e.preventDefault()}
      if((e.code==='Space'||e.key==='ArrowDown'||e.key==='Enter')&&!e.repeat){drop();e.preventDefault()}
    }
    A.root.onkeyup=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight')S.dir=0}
    A.root.onfocusout=()=>{S.dir=0}
    void D
    return A.run(S,update,draw)
  }
  // ── 4 水枪射击: hold to spray, fill each target's meter, 20 seconds ──
  function watergun(){
    const A=arena('watergun')
    const T=[]
    for(let k=0;k<3;k++)T.push({lane:0,kind:'duck',x:60+k*215,y:116,v:78,fill:0,down:0})
    for(let k=0;k<3;k++)T.push({lane:2,kind:'duck',x:120+k*215,y:292,v:-108,fill:0,down:0})
    const slots=[130,250,390,510]
    for(let k=0;k<2;k++)T.push({lane:1,kind:'cat',slot:k*2,x:slots[k*2],y:208,up:0,life:2.6+k,fill:0,down:0})
    const S={t:20,started:false,score:0,aim:[320,200],spray:false,keySpray:false,T,drops:[],msg:'按住画面就能喷水'}
    const hit=(o,x,y)=>o.down<=0&&(o.kind==='duck'?abs(x-o.x)<30&&abs(y-o.y)<24:o.up>.5&&abs(x-o.x)<30&&y>o.y-46&&y<o.y+12)
    S.hit=hit
    function update(dt){
      const on=S.spray||S.keySpray
      if(on&&!S.started){S.started=true;S.msg='好！灌满水条它就会翻倒'}
      if(S.started)S.t=max(0,S.t-dt)
      for(const o of T){
        if(o.kind==='duck'){o.x+=o.v*dt*(S.started?1:.4);if(o.x>680)o.x-=720;if(o.x<-40)o.x+=720}
        else{
          o.life-=dt*(S.started?1:.3)
          o.up=o.down>0?max(0,o.up-dt*4):o.life>.3?min(1,o.up+dt*4):max(0,o.up-dt*4)
          if(o.life<=0){const free=[0,1,2,3].filter(s=>!T.some(t=>t.kind==='cat'&&t.slot===s));o.slot=free[floor(random()*free.length)]??o.slot;o.x=slots[o.slot];o.life=2.2+random()*1.4;o.fill=0;o.down=0}
        }
        if(o.down>0){o.down-=dt;if(o.down<=0){o.fill=0;if(o.kind==='duck')o.x+=o.v>0?-260:260;else o.life=0}continue}
        if(on&&S.t>0&&hit(o,...S.aim)){
          o.fill+=dt*(o.kind==='duck'?1.9:1.4)
          if(o.fill>=1){o.fill=1;o.down=.9;S.score+=o.kind==='duck'?1:2;S.msg=o.kind==='duck'?'小鸭翻倒！+1':'木头小猫倒啦！+2';game.ding(o.kind==='duck'?900:1100)}
        }else o.fill=max(0,o.fill-dt*.22)
      }
      if(on&&S.t>0){for(let i=0;i<2;i++)S.drops.push({x:S.aim[0]+(random()-.5)*14,y:S.aim[1]+(random()-.5)*10,dx:(random()-.5)*120,dy:-60-random()*80,life:.35})}
      for(const p of S.drops){p.x+=p.dx*dt;p.y+=p.dy*dt;p.dy+=500*dt;p.life-=dt}
      S.drops=S.drops.filter(p=>p.life>0)
      if(S.started&&S.t<=0){S.msg='时间到！';if((S.wait=(S.wait||0)+dt)>.8)A.end(S.score)}
      A.hud('剩余 '+S.t.toFixed(1)+' 秒　得分 '+S.score,S.msg)
    }
    const ctx=A.ctx
    function meter(o,y){A.rect(o.x-22,y,44,7,3,'#00000055');A.rect(o.x-21,y+1,42*o.fill+.1,5,2,'#5fd0ff')}
    function woodCat(x,y,up,down){
      const h=46*up,fl=down>0?min(1,(.9-down)*5):0,yy=y-h+46
      if(h<2)return
      ctx.save?.();ctx.translate?.(x,y+12);ctx.scale?.(1,1-fl*.85);ctx.translate?.(-x,-(y+12))
      A.poly([[x-24,yy+10],[x-22,yy-30],[x-12,yy-18],[x+12,yy-18],[x+22,yy-30],[x+24,yy+10]],'#d9a066','#7a4a2e',2)
      A.oval(x-9,yy-6,3.5,4.5,'#4a3020');A.oval(x+9,yy-6,3.5,4.5,'#4a3020');A.poly([[x-3,yy+1],[x+3,yy+1],[x,yy+5]],'#c0504a')
      A.oval(x,yy+2,12,12,null,'#e8604a',2.5)
      ctx.restore?.()
    }
    function draw(){
      const g=ctx.createLinearGradient(0,0,0,400);g.addColorStop(0,'#2a6386');g.addColorStop(1,'#163f5a');ctx.fillStyle=g;ctx.fillRect(0,0,640,400)
      for(const y of [140,316]){A.rect(-10,y-6,660,26,0,'#3b9bd9');for(let x=-20;x<660;x+=40)A.oval(x+((y>200?-1:1)*performance.now()*.03)%40,y-6,22,8,'#5fb8e8')}
      A.rect(-10,214,660,14,0,'#7a4a2e')
      for(const s of slots)A.rect(s-26,218,52,8,3,'#5a3420')
      for(const o of T){
        if(o.kind==='duck'){
          const fl=o.down>0?min(1,(.9-o.down)*5):0
          if(fl<1){ctx.save?.();ctx.translate?.(o.x,o.y+20);ctx.scale?.(1,1-fl*.9);ctx.translate?.(-o.x,-(o.y+20));A.duck(o.x,o.y,22,'#ffd84a',o.v>0?-1:1);ctx.restore?.()}
          if(!o.down&&o.fill>0)meter(o,o.y-40)
        }else{woodCat(o.x,o.y-34,o.up,o.down);if(!o.down&&o.fill>0&&o.up>.5)meter(o,o.y-88)}
      }
      A.rect(-10,340,660,60,0,'#ffd34d');A.rect(-10,340,660,7,0,'#e0a62a')
      const on=(S.spray||S.keySpray)&&S.t>0,[ax,ay]=S.aim
      if(on){ctx.beginPath();ctx.moveTo(320,372);ctx.quadraticCurveTo((320+ax)/2,min(ay,372)-50,ax,ay);ctx.lineWidth=7;ctx.strokeStyle='#bfeaffcc';ctx.lineCap='round';ctx.stroke();ctx.lineWidth=3;ctx.strokeStyle='#ffffff';ctx.stroke()}
      for(const p of S.drops)A.oval(p.x,p.y,3,3,'#d8f4ff')
      // water pistol
      const a=Math.atan2(ay-372,ax-320)
      A.line(320,380,320+cos(a)*40,380+sin(a)*40,'#2a77b8',12);A.oval(320,384,20,14,'#3b9bd9','#1f5e8a',2);A.oval(320,366,9,9,'#ffd34d')
      A.oval(ax,ay,14,14,null,'#ffffffcc',2.5);A.oval(ax,ay,3,3,'#fff')
      if(!S.started)A.text('按住画面开始喷水',320,250,22)
      const k=S.t/20;A.rect(14,354,140,16,8,'#00000040');A.rect(16,356,136*k+.1,12,6,k>.3?'#5fd0ff':'#e8604a')
    }
    const aimAt=e=>{const [x,y]=A.pos(e);S.aim=[clamp(x,10,630),clamp(y,40,330)]}
    A.canvas.onpointerdown=e=>{e.preventDefault();A.canvas.setPointerCapture?.(e.pointerId);aimAt(e);S.spray=true}
    A.canvas.onpointermove=e=>{if(S.spray||e.pointerType==='mouse')aimAt(e)}
    A.canvas.onpointerup=A.canvas.onpointercancel=A.canvas.onlostpointercapture=()=>{S.spray=false}
    A.root.onkeydown=e=>{
      const k={ArrowLeft:[-18,0],ArrowRight:[18,0],ArrowUp:[0,-16],ArrowDown:[0,16]}[e.key]
      if(k){S.aim=[clamp(S.aim[0]+k[0],10,630),clamp(S.aim[1]+k[1],40,330)];e.preventDefault()}
      if(e.code==='Space'){S.keySpray=true;e.preventDefault()}
    }
    A.root.onkeyup=e=>{if(e.code==='Space')S.keySpray=false}
    A.root.onfocusout=()=>{S.keySpray=false}
    A.pads.innerHTML='<small>按住并拖动瞄准 · 键盘：方向键瞄准，按住空格喷水</small>'
    return A.run(S,update,draw)
  }
  const PLAY={balloon,rings,claw,watergun}
  function play(id){
    if(game.E13?.running||game.playing9||game.shop7!=='park')return
    if(id==='treasure')return game.parkActs12.treasure()
    if(game.dialog.open)game.dialog.close()
    return PLAY[id]?.()
  }
  api.play=play
  // ── 5 寻宝探险: five chests hidden along the park walk, collected by walking close ──
  const HINT_MARKS=['①','②','③','④','⑤']
  function landmarks(){
    const P=game.parkLayout12
    return [[...P.HUB,'风铃钟塔'],[...P.GATE,'乐园大门'],...P.STATIONS.map(s=>[...s.queue,s.zone]),...P.SPOTS.filter(s=>s.kind!=='game').map(s=>[...s.queue,s.kind==='shop'?s.name:s.zone]),[-15.6,-1.4,'游戏长廊']]
  }
  function hintFor(x,z){
    let best=null,bd=1e9
    for(const l of landmarks()){const d=hypot(x-l[0],z-l[1]);if(d<bd){bd=d;best=l}}
    const a=Math.atan2(-(z-best[1]),x-best[0]),dirs=['东','东北','北','西北','西','西南','南','东南']
    const dir=dirs[(round(a/(PI/4))+8)%8],steps=max(2,round(bd*1.5))
    return bd<1.6?'就在「'+best[2]+'」旁边':'「'+best[2]+'」往'+dir+'走约 '+steps+' 步'
  }
  const rng=seed=>()=>{seed=seed+0x6d2b79f5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}
  // camera-side occlusion: anything solid between the chest and the camera direction (south and up)
  function hiddenFromCamera(x,z){
    const T=game.T,ray=api.ray??=new T.Raycaster()
    ray.set(game.v(x,.32,z),game.v(0,.605,.796));ray.near=.25;ray.far=11
    const list=game.world.children.filter(o=>o.visible&&o!==game.cat&&!o.userData.pg12chest&&!game.people.includes(o))
    for(const h of ray.intersectObjects(list,true)){
      const m=h.object.material
      if(m&&m.visible!==false&&!m.transparent)return true
    }
    return false
  }
  function huntSpots(seed){
    const P=game.parkLayout12,r=rng(seed),booth=P.SPOTS.find(s=>s.id==='treasure').queue
    const avoid=[P.GATE,P.EXIT,...P.STATIONS.map(s=>s.queue),...P.STATIONS.map(s=>s.at),...P.SPOTS.map(s=>s.queue)]
    const ok=(u,w)=>w<1.5&&game.free(u,w)&&[[.6,0],[-.6,0],[0,.6],[0,-.6]].every(([a,c])=>game.free(u+a,w+c))&&!P.onWater(u,w)&&!P.onBridge(u,w)&&
      avoid.every(([a,c])=>hypot(u-a,w-c)>1.7)&&hypot(u-P.HUB[0],w-P.HUB[1])>7.2&&hypot(u-booth[0],w-booth[1])>6
    const cand=[]
    for(let x=-30;x<=30;x+=.9)for(let z=-31;z<=1.4;z+=.9){const u=+(x+(r()-.5)*.6).toFixed(2),w=+(z+(r()-.5)*.6).toFixed(2);if(ok(u,w))cand.push([u,w])}
    for(let i=cand.length-1;i>0;i--){const j=floor(r()*(i+1));[cand[i],cand[j]]=[cand[j],cand[i]]}
    for(const gap of [10,8,6,4]){
      const pick=[]
      for(const c of cand){
        if(pick.length===5)break
        if(pick.some(p=>hypot(p[0]-c[0],p[1]-c[1])<gap))continue
        if(hiddenFromCamera(...c))continue
        pick.push(c)
      }
      if(pick.length===5)return pick
    }
    return cand.slice(0,5)
  }
  api.huntSpots=huntSpots
  function chestModel(x,z,lit){
    const G=game.geo,T=game.T
    const s6=G.pgS6??=new T.SphereGeometry(.5,6,4),oct=G.pgOct??=new T.SphereGeometry(.5,4,2)
    const grp=game.makeObj13(()=>{
      game.mesh(game.cube,0x00000,0,.012,0,.5,.01,.36).material=game.cache.pgShadow??=new T.MeshBasicMaterial({color:0x5a4a30,transparent:true,opacity:.25,depthWrite:false})
      game.mesh(game.cube,0x9a5f32,0,.12,0,.42,.22,.3)
      game.mesh(game.cube,0xc98a3e,0,.27,0,.44,.1,.32)
      for(const s of [-1,1])game.mesh(game.cube,0xe0b04a,s*.14,.17,0,.05,.32,.33)
      game.mesh(game.cube,0xffe08a,0,.2,.16,.08,.1,.02)
    })
    grp.position.set(x,0,z);grp.userData.pg12chest=true
    grp.children[0].userData.dynamic=true
    game.batch(grp)
    const spark=game.makeObj13(()=>{const o=game.mesh(oct,lit?0xfff4b0:0xffe08a,0,0,0,.16,.22,.16);if(lit)o.material=game.glow20;game.mesh(s6,0xfff8dc,0,0,0,.06,.06,.06)})
    spark.position.set(x,.62,z);spark.userData.pg12chest=true
    return {grp,spark}
  }
  function spawnChests(){
    for(const c of api.chests){c.grp.removeFromParent();c.spark.removeFromParent()}
    api.chests=[]
    const h=book().park.hunt12
    if(!h||h.day!==game.day()||h.done||game.shop7!=='park')return
    const lit=game.night||game.phase===2
    h.spots.forEach(([x,z],i)=>{
      if(h.found[i])return
      const c=chestModel(x,z,lit);c.i=i;c.x=x;c.z=z
      api.chests.push(c)
      game.targets.push([c.grp,x,z,()=>huntTick()])
    })
  }
  function huntTick(){
    const h=book().park.hunt12
    if(!h||h.done||game.shop7!=='park'||!api.chests.length)return
    const {x,z}=game.cat.position
    for(const c of api.chests){
      if(!c.grp.visible)continue
      const d=hypot(x-c.x,z-c.z)
      if(d<.95){
        c.grp.visible=false;c.spark.visible=false;h.found[c.i]=1
        const n=h.found.filter(Boolean).length
        game.ding(860+n*70)
        if(n<5){game.speak('找到第 '+n+' 只宝箱！还差 '+(5-n)+' 只。',2.6);game.save()}
        else{
          h.done=true
          const sec=max(1,round((Date.now()-h.t0)/1000)),{rec}=book()
          rec.huntBest=min(rec.huntBest||1e9,sec)
          const score=5+(sec<=240?3:sec<=420?1:0)
          finish('treasure',score,null,'用时 '+(sec>=60?floor(sec/60)+' 分 ':'')+sec%60+' 秒'+(rec.huntBest===sec?'　新纪录！':'　最快 '+rec.huntBest+' 秒'))
        }
      }else if(d<4.5&&!c.near){c.near=true;game.speak('风铃叮了一声——宝箱就在附近！',2)}
    }
  }
  api.huntTick=huntTick
  function startHunt(){
    const {park}=book(),seed=(Date.now()&0xffffff)^floor(random()*0xffff)
    park.hunt12={day:game.day(),seed,spots:huntSpots(seed),found:[0,0,0,0,0],t0:Date.now(),done:false}
    game.save();spawnChests();return park.hunt12
  }
  api.startHunt=startHunt
  function treasureAct(){
    if(game.shop7!=='park')return
    const {park,rec}=book(),h=park.hunt12,active=h&&h.day===game.day()&&!h.done
    if(game.dialog.open)game.dialog.close()
    if(!active){
      const stale=h&&!h.done&&h.day!==game.day()
      game.show('寻宝探险',(stale?'昨天的藏宝图被风吹散了，今天重新藏一次吧。\n':'')+GAMES.treasure.hint+'\n5 分钟内找齐还有额外积分。'+(rec.huntBest?'　最快 '+rec.huntBest+' 秒':''),[
        ['领取藏宝图',()=>{startHunt();treasureAct()}],['看看奖品架',showShelf],['再逛逛',()=>{}]])
      return
    }
    const lines=h.spots.map(([x,z],i)=>(h.found[i]?'✓ ':HINT_MARKS[i]+' ')+hintFor(x,z))
    const sec=round((Date.now()-h.t0)/1000)
    game.show('藏宝图 · 已找到 '+h.found.filter(Boolean).length+' / 5',lines.join('\n')+'\n已经找了 '+floor(sec/60)+' 分 '+sec%60+' 秒',[
      ['出发寻宝',()=>{game.speak('沿着小路走，Lion 靠近宝箱就会自动收起来。',2.6)}],['重新藏一次',()=>{startHunt();treasureAct()}],['看看奖品架',showShelf]])
  }
  // spot actions and guide ticks
  const acts=game.parkActs12??={}
  for(const id of IDS)acts[id]=()=>play(id)
  acts.treasure=treasureAct
  const prevDone=game.parkDone12
  game.parkDone12=id=>IDS.includes(id)?!!book().rec.won[id]:prevDone?.(id)
  // ── 3D: five booths on the midway plots, fronts facing south toward the avenue ──
  ;(game.parkAddons12??=[]).push(kit=>{
    const {P,night,dusk,cream,wood}=kit,T=game.T,G=game.geo,lit=night||dusk
    const s6=G.pgS6??=new T.SphereGeometry(.5,6,4),s8=G.pgS8??=new T.SphereGeometry(.5,8,6)
    const c8=G.pgC8??=new T.CylinderGeometry(.5,.5,1,8),k4=G.pgK4??=new T.ConeGeometry(.5,1,4),k8=G.pgK8??=new T.ConeGeometry(.5,1,8)
    const torus=G.pgTor??=new T.TorusGeometry(.5,.1,4,12),plane=G.pgPlane??=new T.PlaneGeometry(1,1)
    const M=(geo,c,x,y,z,sx,sy,sz,rz=0,ry=0,rx=0)=>{const o=game.mesh(geo,c,x,y,z,sx,sy,sz,rz,ry);if(rx)o.rotation.x=rx;return o}
    const B=(c,x,y,z,w,h,d,rx=0,rz=0)=>M(game.cube,c,x,y,z,w,h,d,rz,0,rx)
    const bulb=(x,y,z,s=.07)=>{const o=M(s6,lit?0xfff1c4:0xfff6e0,x,y,z,s,s,s);if(lit)o.material=game.glow20;return o}
    const plush=(x,y,z,c,s=1)=>{
      M(s6,c,x,y+.09*s,z,.2*s,.18*s,.17*s)
      M(s6,c,x,y+.25*s,z+.01*s,.18*s,.16*s,.15*s)
      for(const k of [-1,1])M(k4,c,x+k*.055*s,y+.34*s,z,.06*s,.08*s,.05*s)
    }
    const chime=(x,y,z,c)=>{M(k8,c,x,y+.08,z,.13,.15,.13);M(s6,0xe0a43a,x,y+.01,z,.05,.05,.05);B(0x8a6a4a,x,y+.2,z,.012,.1,.012)}
    const signMat=(id,title,c1,c2)=>{
      const mat=game.cache['pg12sign'+id]??=(()=>{
        const cv=document.createElement('canvas');cv.width=256;cv.height=72
        const x=cv.getContext('2d')
        if(x&&x.fillText){x.fillStyle=c2;x.fillRect(0,0,256,72);x.fillStyle=c1;x.fillRect(0,0,256,6);x.fillRect(0,66,256,6)
          x.font='bold 44px sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=7;x.strokeStyle='#fff8e6';x.strokeText(title,128,39);x.fillStyle=c1;x.fillText(title,128,39)}
        const t=new T.Texture(cv);t.colorSpace='srgb';t.needsUpdate=true
        return new T.MeshStandardMaterial({map:t,emissiveMap:t,emissive:0xffffff,emissiveIntensity:0,roughness:.7})
      })()
      mat.emissiveIntensity=night?.8:dusk?.4:0
      return mat
    }
    const hitMat=game.cache.pg12hit??=new T.MeshBasicMaterial({visible:false})
    const anim=[]
    const spots=P.SPOTS.filter(s=>IDS.includes(s.id))
    for(const sp of spots){
      const G2=GAMES[sp.id],[x0,x1]=sp.plot,cx=(x0+x1)/2,W=x1-x0,[ca,cb]=G2.awning,wall=G2.wall,trim=G2.trim,zb=-4.3,zf=-2.2
      // floor, back wall, side panels, front posts
      B(0xc0915e,cx,.06,-3.3,W,.12,2.1)
      B(wall,cx,1.45,zb,W,2.9,.1)
      {const o=B(lit?0xfff1c4:0xfff4dc,cx,2.86,zb+.06,W,.08,.04);if(lit)o.material=game.glow20}
      for(const s of [-1,1]){
        B(wall,cx+s*(W/2-.04),.9,-3.35,.08,1.8,1.7)
        B(trim,cx+s*(W/2-.04),1.82,-3.35,.1,.06,1.72)
        M(c8,cream,cx+s*(W/2-.06),1.24,zf,.1,2.48,.1)
        M(s6,trim,cx+s*(W/2-.06),2.52,zf,.14,.14,.14)
      }
      // short striped canopy, scalloped valance and bulbs
      const n=7,sw=W/n
      for(let i=0;i<n;i++){
        const x=cx+(i-(n-1)/2)*sw
        B(i%2?cb:ca,x,2.53,-2.52,sw+.004,.05,.8,.3)
        M(s6,i%2?cb:ca,x,2.37,zf+.08,sw*.98,.22,.05)
      }
      B(trim,cx,2.43,zf+.07,W+.06,.05,.07)
      for(let i=0;i<6;i++)bulb(cx+(i-2.5)*W/6.3,2.17,zf+.13,.085)
      // counter with a striped skirt
      if(sp.id!=='claw'){
        B(0xfff0d6,cx,.42,-2.52,W-.22,.84,.3)
        for(let i=0;i<5;i++)B(i%2?cb:ca,cx+(i-2)*(W-.22)/5,.45,-2.365,(W-.22)/5,.5,.012)
        B(0x9a5f3a,cx,.865,-2.52,W-.1,.05,.4)
      }
      // low prize shelf at the back, visible through the opening
      B(wood,cx,.36,-4.12,W-.24,.05,.26)
      B(wood,cx,.18,-4.12,W-.24,.36,.04)
      const kinds=[[0xf6a5b8,0xffd85a,0xf0a040,0x9fd8e6],[0xfff3df,0xf0a040,0x8fa6c2,0xffc94d],[0xe9b48a,0xfff3df,0xf6a5b8,0x8fa6c2],[0xffd84a,0x6fc3e8,0x4f6fa8,0xfff3df],[0xe0b04a,0xf5c77a,0xfff3df,0x9fd8e6]][IDS.indexOf(sp.id)]
      kinds.forEach((c,i)=>{const x=cx-.72+i*.48;i%2&&sp.id!=='watergun'?chime(x,.39,-4.08,c):plush(x,.38,-4.08,c,1.05)})
      // name board on top of the back wall, with a little topper
      B(trim,cx,3.22,zb,W*.94,.66,.07)
      const plate=new T.Mesh(plane,signMat(sp.id,G2.title,hex(ca===0xf0a23a?0xc96a12:ca),hex(cb)))
      plate.scale.set(W*.84,.5,1);plate.position.set(cx,3.22,zb+.04);plate.userData.dynamic=true;game.holder.add(plate)
      for(const s of [-1,1])bulb(cx+s*W*.45,3.55,zb+.04,.08)
      // attendant behind the counter
      if(sp.id!=='claw'){
        const ax=cx+.58,az=-2.95
        M(c8,G2.apron,ax,1.0,az,.32,.62,.26)
        M(c8,0xfff4e6,ax,1.24,az+.01,.33,.16,.27)
        M(s8,0xf6d2b0,ax,1.48,az,.26,.27,.25)
        M(s6,[0x4a3020,0x2f2a28,0x7a4a2a,0x3a2a22,0x5a3a22][IDS.indexOf(sp.id)],ax,1.55,az-.03,.28,.17,.27)
        M(c8,0xf6e3b4,ax,1.66,az,.4,.025,.4);M(c8,ca,ax,1.72,az,.24,.1,.24)
        for(const s of [-1,1])B(G2.apron,ax+s*.19,1.02,az+.08,.08,.38,.09,.25,s*.2)
      }
      // booth features, mostly in the upper band of the back wall that shows above the canopy
      if(sp.id==='balloon'){
        B(0xe3c48e,cx,2.2,zb+.06,W-.3,1.1,.03)
        const grp=game.makeObj13(()=>{
          const pal=[0xef5b6e,0x5fb8e8,0x7dcf7a,0xb07ee0,0xff9f4a,0xffd84a]
          for(let r=0;r<3;r++)for(let k=0;k<5;k++)M(s6,pal[(k+r*2)%6],cx-.68+k*.34+(r%2)*.08,1.84+r*.33,zb+.14,.22,.27,.14)
        })
        game.batch(grp);anim.push(t=>{grp.position.y=.02*sin(t*2.1)})
        for(const s of [-.2,0,.2]){B(0x6a4a32,cx-.5+s*.4,1.0,-2.5,.02,.18,.02,0,s);M(k4,0xe85d75,cx-.5+s*.4,1.1,-2.5,.04,.06,.04)}
        M(c8,0x5fb8e8,cx-.5,.94,-2.5,.14,.12,.14)
        const top=game.makeObj13(()=>{for(const [dx,c] of [[-.28,0xef5b6e],[0,0xffd84a],[.28,0x5fb8e8]]){M(s8,c,cx+dx,3.98+abs(dx)*-.3,zb,.26,.32,.26);B(0xfff2d6,cx+dx*.5,3.66,zb,.01,.36,.01,0,-dx*.8)}})
        game.batch(top);anim.push(t=>{top.rotation.z=.04*sin(t*1.3);top.position.y=.03*sin(t*1.7)})
      }else if(sp.id==='rings'){
        // pegboard with hanging rings, then bottles on a low stepped stand
        B(0xf4e6c8,cx,2.2,zb+.06,W-.3,1.1,.03)
        for(let r=0;r<2;r++)for(let k=0;k<4;k++){const x=cx-.6+k*.4+(r?.2:0),y=1.95+r*.42;M(c8,0x8a6a4a,x,y,zb+.16,.03,.2,.03,0,0,PI/2);if((k+r)%2===0)M(torus,[0xff8a5c,0x5fb8e8,0x7dcf7a][(k+r)%3],x,y-.11,zb+.22,.22,.22,.22)}
        for(let s=0;s<3;s++)B([0xd9b47a,0xc9a46a,0xb9945a][s],cx,.12+s*.14,-3.0-s*.32,W-.4,.24+s*.28,.32)
        for(let s=0;s<3;s++)for(let k=0;k<4-s;k++){const x=cx-(3-s)*.18+k*.36,y=.24+s*.28+.14,z=-3.0-s*.32,c=s===2?0xffd34d:[0x5fb8e8,0x7dcf7a,0xe8604a][k%3];M(c8,c,x,y+.09,z,.1,.18,.1);M(c8,c,x,y+.22,z,.04,.1,.04)}
        for(let k=0;k<4;k++)M(torus,[0xff8a5c,0x5fb8e8,0x7dcf7a,0xffd34d][k],cx-.55,.9+k*.025,-2.52,.24,.24,.24,0,0,PI/2)
        M(torus,trim,cx,4.0,zb,.42,.42,.42);M(c8,0xffd34d,cx,3.75,zb,.08,.16,.08)
      }else if(sp.id==='claw'){
        // two claw machines side by side instead of a counter
        for(const s of [-1,1]){
          const mx=cx+s*.5,mz=-2.95,body=s<0?0xb36ad1:0x7fd6e0
          B(body,mx,.4,mz,.82,.8,.78)
          B(0xfff4dc,mx,.62,mz+.4,.5,.18,.02)
          M(c8,0xff6a8a,mx-.18,.83,mz+.3,.07,.06,.07);M(c8,0x5a4a6a,mx+.12,.84,mz+.3,.03,.09,.03)
          B(0x5a4a6a,mx,.81,mz,.84,.03,.8)
          for(const a of [-1,1])for(const b of [-1,1])B(0xfff4dc,mx+a*.4,1.22,mz+b*.37,.04,.82,.04)
          B(body,mx,1.7,mz,.84,.16,.8)
          for(let i=0;i<4;i++)bulb(mx-.3+i*.2,1.7,mz+.41,.05)
          for(let i=0;i<4;i++)plush(mx-.25+(i%2)*.25+(i>>1)*.12,.83,mz-.15+(i>>1)*.2,[0xfff3df,0x8fa6c2,0xe9b48a,0xf5c77a][(i+(s>0?2:0))%4],.8)
          const glass=game.mesh(game.cube,0xdff4fb,mx,1.22,mz,.8,.8,.76)
          glass.material=game.cache.pg12glass??=new T.MeshStandardMaterial({color:0xdff4fb,transparent:true,opacity:.28,roughness:.1,depthWrite:false})
          glass.userData.dynamic=true;glass.castShadow=false
          const arm=game.makeObj13(()=>{
            M(c8,0x8a84a0,0,.18,0,.015,.36,.015);B(0xffd34d,0,.38,0,.1,.06,.1)
            for(let k=0;k<3;k++){const a=k*tau/3;M(k4,0xc9c3d6,.05*cos(a),-.02,.05*sin(a),.03,.09,.03,PI+.5*cos(a),0,.5*sin(a))}
          })
          arm.position.set(mx,1.22,mz)
          game.batch(arm)
          anim.push(t=>{arm.position.x=mx+.25*sin(t*.7+s);arm.position.z=mz+.18*sin(t*.53+s*2)})
        }
        B(0xfff4dc,cx,2.3,zb+.06,W-.4,.8,.03)
        plush(cx-.45,1.86,-4.12,0xf5c77a,1.5);plush(cx+.45,1.86,-4.12,0xf6a5b8,1.5)
        B(wood,cx,1.85,-4.15,W-.3,.04,.22)
        M(s6,0xd9893a,cx,2.4,zb+.1,.36,.33,.08)
        const top=game.makeObj13(()=>{M(c8,0x8a84a0,cx,3.85,zb,.03,.3,.03);for(let k=-1;k<=1;k++)M(k4,0xc9c3d6,cx+k*.12,3.6,zb,.06,.2,.06,PI+k*.5)})
        game.batch(top);anim.push(t=>{top.position.y=.05*sin(t*1.6)})
      }else if(sp.id==='watergun'){
        // target rail: wooden cats and ducks slide along the upper band
        B(0x163f5a,cx,2.2,zb+.06,W-.3,1.0,.03)
        B(0x3b9bd9,cx,1.8,zb+.12,W-.3,.12,.1)
        const rail=game.makeObj13(()=>{
          for(let k=0;k<4;k++){
            const x=-.75+k*.5
            if(k%2){M(s6,0xffd84a,x,1.98,0,.22,.16,.12);M(s6,0xffd84a,x-.08,2.1,0,.12,.12,.1);M(k4,0xf08a3a,x-.16,2.1,0,.04,.07,.04,PI/2)}
            else{B(0xd9a066,x,2.05,0,.24,.24,.03);for(const s of [-1,1])M(k4,0xd9a066,x+s*.08,2.2,0,.06,.1,.03);M(torus,0xe8604a,x,2.05,.02,.1,.1,.1)}
          }
        })
        rail.position.set(cx,0,zb+.18);game.batch(rail)
        anim.push(t=>{rail.position.x=cx+.2*sin(t*.9)})
        for(const s of [-1,0,1]){const x=cx-.3+s*.42;M(c8,0x2a77b8,x,.93,-2.5,.07,.1,.07);B(0x3b9bd9,x,1.0,-2.47,.09,.09,.24,0.15);B(0xffd34d,x,1.0,-2.33,.05,.05,.06,0.15);B(0x3b9bd9,x,.95,-2.58,.06,.12,.06)}
        const drop=game.makeObj13(()=>{M(s8,0x5fb8e8,cx,3.82,zb,.3,.3,.3);M(k8,0x5fb8e8,cx,4.03,zb,.21,.26,.21);M(s6,0xffffff,cx-.06,3.86,zb+.12,.07,.09,.04)})
        game.batch(drop);anim.push(t=>{drop.position.y=.06*sin(t*2)})
      }else if(sp.id==='treasure'){
        // treasure map on the wall, open chest with coins on the counter, a shovel and a rope coil
        B(0xf3dfae,cx,2.22,zb+.07,W-.36,1.0,.02,0,.02)
        for(let i=0;i<9;i++)B(0xb0472f,cx-.65+i*.15,2.0+.25*sin(i*.9),zb+.09,.07,.025,.01)
        for(const r of [.6,-.6])B(0xd04a3a,cx+.6,2.45,zb+.1,.2,.035,.01,0,r)
        M(s6,0x7dcf7a,cx-.45,2.45,zb+.09,.32,.18,.02);M(s6,0x5fb8e8,cx+.1,1.95,zb+.09,.34,.14,.02)
        B(0x9a5f32,cx-.4,.98,-2.52,.42,.2,.28);B(0xc98a3e,cx-.4,1.16,-2.66,.44,.24,.06,-.3)
        for(let i=0;i<5;i++)M(c8,0xffd34d,cx-.52+i*.06,1.1,-2.5+(i%2)*.06,.07,.02,.07)
        B(0x8a6a3a,cx+.95,.7,-2.9,.04,1.0,.04,0,-.2);B(0x9aa6ae,cx+1.04,.18,-2.9,.14,.2,.03,0,-.2)
        M(torus,0xc9a46a,cx-.75,.92,-2.5,.2,.2,.2,0,0,PI/2)
        const lamp=game.makeObj13(()=>{B(0x5a3a22,0,-.14,0,.01,.2,.01);const o=M(s6,lit?0xfff1c4:0xffd34d,0,-.32,0,.14,.18,.14);if(lit)o.material=game.glow20;B(0x5a3a22,0,-.21,0,.12,.03,.12)})
        lamp.position.set(cx-.7,2.43,zf+.1);game.batch(lamp)
        anim.push(t=>{lamp.rotation.z=.12*sin(t*1.4)})
        const top=game.makeObj13(()=>{B(0x9a5f32,cx,3.72,zb,.36,.18,.22);B(0xe0b04a,cx,3.86,zb,.38,.1,.24);B(0xffe08a,cx,3.76,zb+.12,.07,.09,.02)})
        game.batch(top)
      }
      // label, click target and queue point
      const [qx,qz]=sp.queue,run=()=>{if(hypot(game.cat.position.x-qx,game.cat.position.z-qz)<.6)game.parkActs12[sp.id](sp)}
      game.mark(sp.name,qx,1.45,qz-.6,()=>game.parkVisit12(sp.id),13)
      const hit=new T.Mesh(game.cube,hitMat);hit.scale.set(W,3.4,2.1);hit.position.set(cx,1.7,-3.3);hit.userData.dynamic=true;game.holder.add(hit)
      game.targets.push([hit,qx,qz,run])
    }
    game.motions.push(()=>{
      const t=game.clock
      for(const f of anim)f(t)
      for(const c of api.chests)if(c.spark.visible){c.spark.rotation.y=t*2.2;c.spark.position.y=.62+.07*sin(t*3+c.i)}
    })
    game.motions.push(huntTick)
    api.chests=[]
    spawnChests()
  })
}
