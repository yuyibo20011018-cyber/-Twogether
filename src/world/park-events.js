export function registerParkEvents(game){
  // Windchime park add-on: random park events with branching endings.
  // Builders run inside game.buildPark9 with the park kit (layout P, primitives b/e/d/hoop, block, lampHead,
  // night/dusk/season flags). Spot actions go in game.parkActs12[id]; save data stays under game.data.park9.
  //
  // While Lion strolls, a small story may begin near him: a lost kitten, a duckling, a staff member who needs
  // a hand, a riddle under the clock tower, or a surprise from 姐姐. Each event spawns a few low-poly props or
  // people, may ask Lion to walk somewhere (floating pin + ring, checked in one shared motion callback), and
  // ends in one of its endings. Seen/finished events and the last ending of each live in game.data.park9.events12.
  const GAP=45,FIRST=25,MAX=5,MEET_T=75,WALK_T=150,LINGER=2.6
  const store=()=>{
    const p=game.data.park9??={stamps:[],best:0},s=p.events12??={}
    s.seen??={};s.done??={};s.end??={};s.paid??={};s.log??=[];s.recent??=[]
    return s
  }
  const fam=i=>game.names?.[i]??['爸爸','妈妈','小波','姐姐'][i]
  // 姐姐 is the fourth family member in the family code (rooms.js names list, people index 3 'Girl')
  const SIS=()=>fam(3)
  let cur=null,root=null,visit={t0:0,n:0,next:0},seenAt=-1e9,roll=0,lastT=0

  // ── low-poly primitives (own geometry keys, suffix ev12) ──
  function G(){
    const T=game.T,g=game.geo
    return {
      s6:g.s6ev12??=new T.SphereGeometry(.5,6,4),s8:g.s8ev12??=new T.SphereGeometry(.5,8,6),
      c8:g.c8ev12??=new T.CylinderGeometry(.5,.5,1,8),k6:g.k6ev12??=new T.ConeGeometry(.5,1,6),
      ring:g.ringev12??=new T.TorusGeometry(.5,.045,4,22),gem:g.gemev12??=new T.SphereGeometry(.5,4,2)
    }
  }
  const B=(c,x,y,z,w,h,d,rz=0,ry=0)=>game.mesh(game.cube,c,x,y,z,w,h,d,rz,ry)
  const S=(c,x,y,z,sx,sy=sx,sz=sx,rz=0,ry=0)=>game.mesh(Math.max(sx,sy,sz)>.3?G().s8:G().s6,c,x,y,z,sx,sy,sz,rz,ry)
  const C=(c,x,y,z,w,h,d=w)=>game.mesh(G().c8,c,x,y,z,w,h,d)
  const K=(c,x,y,z,w,h,d=w,rz=0,ry=0)=>game.mesh(G().k6,c,x,y,z,w,h,d,rz,ry)
  // a nested group so a model can be reused at an offset inside another model
  const sub=(x,y,z,s,ry,fn)=>{const g=game.group(game.holder),P0=game.holder;g.position.set(x,y,z);g.scale.setScalar(s);g.rotation.y=ry;game.holder=g;fn();game.holder=P0;return g}
  const glow=o=>{o.material=game.glow20;o.castShadow=false;return o}
  const cream=0xffedc6,red=0xdc4947,teal=0x267877,gold=0xffbc3d,wood=0x8b4836,ink=0x2a2224

  // ── models: local origin at the feet, facing +z (toward the camera) ──
  const M={
    human(o={}){
      const skin=o.skin??0xffd7b5,shirt=o.shirt??0x6fb3c9,pants=o.pants??0x405d76,hair=o.hair??0x3a2a24
      for(const s of [-1,1]){B(o.dress?skin:pants,s*.08,.23,0,.11,.44,.12);B(0x3a2a24,s*.08,.03,.03,.13,.06,.18)}
      if(o.dress)K(o.dress,0,.62,0,.52,.56,.44);else C(shirt,0,.7,0,.4,.52,.3)
      C(shirt,0,.9,0,.36,.12,.28)
      // arms pivot at the shoulder so they can wave
      const arms=[-1,1].map(s=>sub(s*.235,.94,0,1,0,()=>{B(o.dress&&!o.sleeve?skin:shirt,0,-.2,0,.1,.42,.11);B(skin,0,-.44,0,.085,.09,.09)}))
      arms.forEach((g,k)=>g.rotation.z=(k?1:-1)*.08)
      S(skin,0,1.13,0,.36,.36,.34)
      S(hair,0,1.21,-.03,.38,.26,.37)
      if(o.tails)for(const s of [-1,1])S(hair,s*.19,1.08,-.06,.12,.18,.12)
      if(o.long)S(hair,0,1.02,-.1,.36,.42,.2)
      if(o.tail){S(hair,0,1.16,-.22,.14,.14,.14);S(hair,0,1.0,-.24,.11,.24,.11)}
      if(o.clip)S(o.clip,.15,1.25,.06,.07,.05,.05)
      for(const s of [-1,1]){B(ink,s*.07,1.13,.165,.04,.05,.02);B(0xf6a5a0,s*.12,1.07,.15,.05,.03,.02)}
      if(o.uniform){C(teal,0,1.33,0,.37,.09);B(teal,0,1.3,.16,.24,.03,.12);S(gold,.1,.84,.155,.06,.06,.03);C(cream,0,1.36,0,.38,.03)}
      if(o.hat==='sun'){C(0xf2d79a,0,1.3,0,.62,.03);C(0xf2d79a,0,1.36,0,.32,.14);C(red,0,1.33,0,.33,.04)}
      if(o.hat==='knit'){S(0xd94c45,0,1.29,0,.4,.28,.4);S(cream,0,1.45,0,.12)}
      if(o.scarf)C(o.scarf,0,.97,0,.34,.08,.3)
      if(o.apron)B(o.apron,0,.66,.155,.3,.36,.02)
      return arms
    },
    kitten(c=0xf0a04b){
      S(c,0,.17,0,.28,.22,.42);S(c,0,.3,.2,.26,.24,.24)
      for(const s of [-1,1]){K(c,s*.08,.44,.2,.08,.1,.05,-s*.2);B(ink,s*.055,.31,.32,.035,.045,.015)}
      S(0xfff1dc,0,.26,.29,.12,.08,.06);S(0xf08a8a,0,.29,.33,.03)
      const t=C(c,0,.3,-.26,.05,.32);t.rotation.x=-.6
      for(const [x,z] of [[-.08,.12],[.08,.12],[-.08,-.12],[.08,-.12]])C(c,x,.05,z,.07,.1)
      C(red,0,.25,.16,.2,.03,.17)
    },
    duck(c=0xffd84a,big=false){
      const k=big?1.7:1
      S(c,0,.12*k,0,.26*k,.2*k,.34*k);S(c,0,.27*k,.12*k,.18*k);B(0xf08a2a,0,.26*k,.23*k,.08*k,.035*k,.09*k)
      for(const s of [-1,1])B(ink,s*.06*k,.3*k,.18*k,.025*k,.03*k,.015)
      S(c,0,.16*k,-.17*k,.1*k,.08*k,.1*k)
    },
    rabbit(){
      S(0xfbf7f0,0,.16,0,.28,.26,.36);S(0xfbf7f0,0,.3,.16,.22)
      for(const s of [-1,1]){B(0xfbf7f0,s*.05,.5,.13,.055,.24,.03,-s*.12);B(0xf6b4b8,s*.05,.5,.145,.03,.18,.01,-s*.12);B(ink,s*.06,.32,.26,.03,.035,.015)}
      S(0xffffff,0,.18,-.19,.1);S(0xf6a0a8,0,.29,.27,.03)
    },
    sparrow(){S(0x9a7250,0,.07,0,.12,.1,.16);S(0x7a5638,0,.14,.06,.09);B(0xe0a040,0,.14,.11,.03,.02,.04);B(0x5a3e28,0,.08,-.1,.06,.02,.08)},
    balloon(c=0xe85d5d){S(c,0,0,0,.42,.5,.42);S(0xffffff,-.08,.1,.14,.08,.1,.04);K(c,0,-.27,0,.07,.06,.07,Math.PI);B(0xf6efe0,0,-.85,0,.012,1.15,.012)},
    key(){const r=game.mesh(G().ring,gold,0,.04,0,.18,.18,.18);r.rotation.x=Math.PI/2;B(gold,.17,.02,0,.22,.03,.04);B(gold,.25,.02,.035,.04,.03,.05);S(0xffe9a0,-.02,.06,.11,.06)},
    hat(c,knit){if(knit){S(c,0,.1,0,.32,.22,.32);S(cream,0,.24,0,.1);C(cream,0,.02,0,.33,.05)}else{C(c,0,.02,0,.5,.025);C(c,0,.09,0,.28,.13);C(red,0,.06,0,.29,.04)}},
    crate(){B(wood,0,.14,0,.5,.28,.34);B(0xa8613f,0,.29,0,.52,.03,.36);for(let k=0;k<4;k++)C(0xdfe6e8,-.18+k*.12,.43,0,.035,.24+k%2*.06);B(teal,0,.57,0,.48,.03,.04)},
    sign(){C(wood,0,.6,0,.08,1.2);const g=game.group(game.holder);g.position.y=1.02;g.name='board';const P0=game.holder;game.holder=g
      B(cream,.12,.1,0,.62,.18,.05);K(cream,.48,.1,0,.16,.18,.05,-Math.PI/2);B(red,.1,.1,.03,.4,.04,.01)
      B(0xe9d4a8,-.1,-.14,0,.56,.16,.05);K(0xe9d4a8,-.42,-.14,0,.14,.16,.05,Math.PI/2);B(teal,-.08,-.14,.03,.36,.04,.01)
      game.holder=P0},
    note(){B(0xfff8e8,0,.012,0,.24,.012,.17,0,.3);S(red,.05,.022,.03,.05,.02,.05)},
    tin(){B(0x6fa3b8,0,.08,0,.3,.16,.22);B(gold,0,.17,0,.32,.03,.24);S(0xffe9a0,0,.2,0,.05)},
    gift(){B(0xf28fb0,0,.15,0,.34,.3,.34);B(gold,0,.15,0,.06,.31,.35);B(gold,0,.15,0,.35,.31,.06);for(const s of [-1,1])S(gold,s*.07,.33,0,.12,.08,.08,s*.5)},
    kite(c=0xe9a23a){B(c,0,0,0,.46,.46,.03,Math.PI/4);B(cream,0,0,.02,.6,.03,.01,Math.PI/4);for(let k=1;k<4;k++)B([red,teal,gold][k-1],0,-.3-k*.16,0,.1,.06,.02,k%2?.4:-.4);B(0xf6efe0,0,-.35,0,.01,.5,.01)},
    stick(){const s=C(wood,0,.03,0,.05,.48);s.rotation.z=Math.PI/2;S(red,.27,.03,0,.09)},
    bulb(){glow(S(0xfff1c4,0,.1,0,.16,.2,.16));C(0x9aa0a6,0,-.02,0,.08,.07)},
    nest(){C(0xa8804a,0,.05,0,.62,.1);C(0x7a5634,0,.09,0,.44,.04);for(let k=0;k<6;k++)B(0xc9a66b,.28*Math.cos(k),.1,.28*Math.sin(k),.22,.02,.03,0,k*.9);for(const [x,z,r] of [[-.12,0,.4],[.12,.06,-.5]])sub(x,.06,z,.7,r,()=>M.duck())},
    carrot(){K(0xf08a2a,0,.05,0,.07,.24,.07,Math.PI/2);for(const s of [-1,1])B(0x5aa844,-.15,.06+s*.02,0,.1,.02,.03,s*.4)},
    cookie(){C(0xe0a95a,0,.02,0,.2,.035);S(0x8a5a2a,.03,.04,.02,.04,.015,.04)},
    tripod(){for(const a of [0,2.1,4.2]){const l=B(0x3d3532,.14*Math.sin(a),.36,.14*Math.cos(a),.03,.74,.03);l.rotation.set(-.2*Math.cos(a),0,.2*Math.sin(a))}B(0x2f3b46,0,.78,0,.24,.16,.14);C(0x1f2a33,0,.78,.1,.09,.08).rotation.x=Math.PI/2;S(0xfff1c4,.07,.88,.03,.04)},
    bell(){K(gold,0,.12,0,.18,.16,.18);S(gold,0,.2,0,.06);S(0xc98a2a,0,.03,0,.05);C(red,0,.25,0,.16,.025,.16)},
    marker(){const r=glow(game.mesh(G().ring,gold,0,.05,0,1.3,1.3,1.3));r.rotation.x=Math.PI/2;const g=glow(game.mesh(G().gem,0xfff1c4,0,1.15,0,.18,.26,.18));g.name='gem'}
  }
  const PEOPLE={
    staff:{uniform:1,shirt:teal,pants:0x2f3b46,hair:0x3a2a24},
    staffB:{uniform:1,shirt:teal,pants:0x2f3b46,hair:0x8a5a3a,tails:1},
    kid:{shirt:0xf2c45a,pants:0x5d8fd6,hair:0x2a2222,tails:1},
    kidB:{shirt:0x8cc46f,pants:0x405d76,hair:0x5a3a2a},
    kidC:{dress:0xff9db8,shirt:0xff9db8,hair:0x3a2a24,tails:1},
    mom:{dress:0xc79bf0,shirt:0xf6efe0,hair:0x5a3a2a},
    granny:{shirt:0x9974bb,pants:0x6b5a4a,hair:0xd8d4cc},
    clerk:{shirt:0xf6efe0,pants:0x6b5a4a,hair:0x6b4a3a,apron:0x3f8a7c,tails:1},
    vendor:{shirt:0xff8a5c,pants:0x405d76,hair:0x3a2a24,apron:0xffbc3d},
    drummer:{shirt:0xb0412f,pants:0x2f3b46,hair:0x1f1a1a}
  }
  const FAMILY=[
    {shirt:0x488d86,pants:0x3b4b5c,hair:0x483337,s:1.02},
    {dress:0xef9266,shirt:0xfff4e0,hair:0x673f34,long:1,s:.95},
    {shirt:0xf8bb46,pants:0x405d76,hair:0x53312c,s:.8},
    {dress:0xee838b,shirt:0xfff4e0,hair:0x804936,tail:1,clip:0xffbf41,s:.88}
  ]

  // ── event context: spawns, pins, walks, timers and endings for one running event ──
  function ctx(def){
    const c={def,id:def.id,objs:[],anims:[],timers:[],walk:null,follow:[],phase:'meet',t0:game.clock,until:game.clock+MEET_T,closing:0,alive:true}
    const winter=(game.season??1)===3
    c.winter=winter
    c.store=store
    c.ok=()=>cur===c&&c.alive&&!c.closing
    // a prop or person built inside a group; h = height used for the camera cut (tall things south of Lion hide)
    c.spawn=(fn,x,z,{y=0,ry=0,s=1,h=.5,batch=false}={})=>{
      const o=game.makeObj13(()=>fn(),root||game.world)
      o.position.set(x,y,z);o.rotation.y=ry;o.scale.setScalar(s)
      o.userData.dynamic=true
      o.traverse(m=>{if(m.isMesh){m.userData.dynamic=true;if(h<.7)m.castShadow=false}})
      if(batch)game.batch(o)
      const e={o,h:h*s,x,z}
      c.objs.push(e)
      return o
    }
    c.npc=(kind,x,z,ry=0,extra={})=>{
      const kid=kind.startsWith('kid'),o=c.spawn(()=>{c.lastArms=M.human({...PEOPLE[kind],...extra})},x,z,{ry,s:kid?.68:.94,h:1.4})
      o.userData.arms=c.lastArms;o.userData.kind=kind
      return o
    }
    // the family as light stand-ins (the full family models are ~15k triangles each), colours from the family code
    c.fam=(i,x,z,ry=0)=>{
      const o=c.spawn(()=>{c.lastArms=M.human(FAMILY[i])},x,z,{ry,s:FAMILY[i].s,h:1.4})
      o.userData.arms=c.lastArms;o.userData.fam=i
      return o
    }
    c.drop=o=>{const i=c.objs.findIndex(e=>e.o===o);if(i>=0)c.objs.splice(i,1);kill(o);c.follow=c.follow.filter(f=>f.o!==o)}
    c.anim=fn=>c.anims.push(fn)
    c.wait=(sec,fn)=>c.timers.push({at:game.clock+sec,fn})
    c.say=(t,s=3)=>game.speak(t,s)
    // dialog rows run only while this event is still the current one
    // closing the dialog without a choice (the x or Escape) puts the last pin back once Lion steps away (see tick)
    c.ask=(title,text,rows)=>{
      c.phase='ask';c.until=game.clock+20
      const q=c.asked={again:c.lastGo,fired:false}
      game.show(title,text,rows.map(([label,fn])=>[label,()=>{q.fired=true;if(c.ok())fn()}]))
    }
    // walk somewhere: floating pin + glowing ring, Lion arrives when within r
    c.go=(x,z,label,fn,r=1.05)=>{
      clearWalk(c)
      const ring=c.spawn(()=>M.marker(),x,z,{h:0})
      game.mark(label,x,1.55,z-.3,()=>game.move(x,z,()=>{}),13)
      const pin=game.pins.at(-1)
      game.targets.push([ring,x,z,()=>{}])
      c.walk={x,z,r,fn,ring,pin,label,armed:true}
      c.lastGo=[x,z,label,fn,r]
      c.phase='walk';c.until=game.clock+WALK_T
    }
    // things follow Lion: 'carry' rides above his back, 'trail' walks a step behind
    c.carry=(o,y=.86)=>{c.follow=c.follow.filter(f=>f.o!==o);c.follow.push({o,mode:'carry',y});const e=c.objs.find(e=>e.o===o);if(e)e.h=0}
    c.trail=(o,gap=.85)=>{c.follow=c.follow.filter(f=>f.o!==o);c.follow.push({o,mode:'trail',gap:gap+c.follow.filter(f=>f.mode==='trail').length*.5})}
    c.release=o=>{c.follow=c.follow.filter(f=>f.o!==o)}
    c.end=(key,line,opt={})=>finish(c,key,line,opt)
    c.skip=line=>{c.say(line||'Lion 摇摇尾巴走开了，也许下次再来帮忙。',2.6);close(c,'skip')}
    return c
  }
  function clearWalk(c){
    const w=c.walk;if(!w)return
    c.walk=null
    c.drop(w.ring)
    const i=game.pins.indexOf(w.pin)
    if(i>=0){game.pins.splice(i,1);w.pin.el?.remove?.()}
    const k=game.targets.findIndex(t=>t[0]===w.ring);if(k>=0)game.targets.splice(k,1)
  }
  function kill(o){
    o.traverse(m=>{if(m.isInstancedMesh)m.dispose()})
    o.removeFromParent()
  }
  function dispose(c){
    if(!c)return
    c.alive=false
    clearWalk(c)
    for(const e of c.objs)kill(e.o)
    c.objs=[];c.follow=[];c.anims=[];c.timers=[]
    if(cur===c)cur=null
  }
  function close(c,key){
    if(!c.alive||c.closing)return
    clearWalk(c);c.timers=[]
    c.closing=game.clock+LINGER;c.ending=key
    visit.next=Math.max(visit.next,game.clock+GAP)
  }
  function finish(c,key,line,opt){
    if(!c.ok())return
    const s=store(),id=c.id,day=game.day()
    s.end[id]=key;s.done[id]=(s.done[id]||0)+1
    s.log.unshift({id,end:key,day});s.log.length=Math.min(s.log.length,24)
    let coins=0
    if(opt.coins&&s.paid[id]!==day){s.paid[id]=day;coins=opt.coins;game.cash19(coins,'风铃乐园 · '+c.def.name)}
    if(opt.memory&&typeof game.memory12==='function')game.memory12(...opt.memory)
    game.save()
    close(c,key)
    game.ding(coins?1046:880)
    const tail=coins?'\n\n获得 '+coins+' 金币。':opt.coins?'\n\n今天已经领过这份谢礼啦。':''
    game.show(c.def.name,line+tail,[[opt.ok||'好呀',()=>{if(opt.cheer)game.effect?.(opt.cheer)}]])
  }

  // ── the events ──
  const EV=[]
  const def=d=>{EV.push(d);return d}

  def({id:'kitten',name:'迷路的小橘猫',at:[-5.9,-11.2],pin:'花坛边的小橘猫',hint:'花坛边传来细细的猫叫声……',
    setup(c){c.cat=c.spawn(()=>M.kitten(),-5.55,-12.05,{ry:.4,h:.45})},
    meet(c){
      c.ask(this.name,'一只橘色小猫缩在花坛边，项圈上的小牌子写着「豆包 · 风铃纪念品店」。它冲 Lion 小声喵了一下。',[
        ['带它回纪念品店',()=>{
          c.trail(c.cat,.7);c.say('豆包踩着 Lion 的影子，一步不落地跟着。',2.6)
          c.go(-1.6,-2.4,'豆包的家 · 纪念品店',()=>{
            c.npc('clerk',-1.5,-3.3,.2)
            c.end('shop','店员阿柚一把抱起豆包：“又溜出去看木马了！谢谢你，小猫侦探。”她往 Lion 的项圈上别了一枚小小的风铃徽章。',{coins:4,cheer:'豆包回家啦！'})
          })
        }],
        ['陪它在原地等',()=>{
          c.say('Lion 挨着豆包坐下，尾巴绕成一个圈。',3)
          c.wait(6,()=>{
            c.npc('clerk',-6.35,-11.95,.5)
            c.end('wait','没过多久，店员阿柚一路小跑找了过来：“原来你在这儿！还带着个小保镖。”豆包蹭了蹭 Lion 的下巴，才肯被抱走。',{coins:4,cheer:'豆包被接走啦！'})
          })
        }],
        ['先不管它',()=>c.skip('Lion 冲豆包眨眨眼。豆包舔了舔爪子，好像也不着急。')]
      ])
    }})

  def({id:'duckling',name:'掉队的小鸭',at:[17.2,-17.4],pin:'岸边的小鸭',hint:'湖岸边有一只小鸭在原地打转。',
    setup(c){c.duck=c.spawn(()=>M.duck(),17.85,-18.1,{ry:-.6,h:.35})},
    meet(c){
      c.ask(this.name,'一只毛茸茸的小鸭站在岸边“啾啾”叫，湖面上看不到别的鸭子。',[
        ['领它回芦苇窝',()=>{
          c.spawn(()=>M.nest(),18.15,-10.5,{h:.3})
          c.trail(c.duck,.6);c.say('小鸭摇摇摆摆地跟上来，每走三步就要停一下。',2.6)
          c.go(17.2,-10.6,'芦苇窝',()=>{
            c.release(c.duck);c.duck.position.set(18.05,0,-10.45)
            c.end('nest','小鸭一头钻进芦苇窝，挤到兄弟姐妹中间。窝里冒出一串细细的“啾啾”，像在点名。',{coins:3,cheer:'小鸭回窝啦！'})
          })
        }],
        ['等鸭妈妈游过来',()=>{
          const mom=c.spawn(()=>M.duck(0xf6efe0,true),23.5,-21,{ry:-.9,h:.5})
          c.say('Lion 冲湖面喵了一声，远处有个白影慢慢游了过来。',3)
          const t0=game.clock
          c.anim(t=>{const k=Math.min(1,(t-t0)/6);mom.position.set(23.5+(19.1-23.5)*k,.02+.02*Math.sin(t*3),-21+(-17.9+21)*k);mom.rotation.y=-.9+k*.4})
          c.wait(6.2,()=>{
            c.duck.position.set(18.6,0,-18.1)
            c.end('mother','鸭妈妈“嘎”地叫了一声，小鸭扑通跳进水里，跟在妈妈身后划出一道小小的水纹。',{coins:3,cheer:'找到妈妈啦！'})
          })
        }],
        ['不打扰它',()=>c.skip('小鸭歪头看了 Lion 一眼，继续在岸边踱步。')]
      ])
    }})

  def({id:'rabbit',name:'草坡上的小白兔',at:[-17.4,-21.3],pin:'草坡上的小白兔',hint:'纸鸢草坡上，好像有一团白色在草里蹦。',
    setup(c){c.bun=c.spawn(()=>M.rabbit(),-18.1,-22.1,{ry:.5,h:.6});c.kid=c.npc('kidC',-20.4,-21.95,.7)},
    meet(c){
      c.ask(this.name,'小白兔从草里探出头，耳朵一抖一抖。草坡那头，一个小女孩正着急地喊：“棉花糖——”',[
        ['用胡萝卜引它',()=>{
          const car=c.spawn(()=>M.carrot(),0,0,{h:0});c.carry(car,.5)
          c.trail(c.bun,.75);c.say('Lion 叼起一根小胡萝卜，棉花糖立刻蹦了过来。',2.6)
          c.go(-19.6,-21.3,'小女孩',()=>{
            c.drop(car);c.release(c.bun);c.bun.position.set(-20.05,0,-21.6)
            c.end('carrot','棉花糖一路追着胡萝卜，最后跳进了小女孩怀里。她把胡萝卜掰了一半给 Lion——Lion 闻了闻，礼貌地推了回去。',{coins:3,cheer:'棉花糖回家啦！'})
          })
        }],
        ['悄悄绕到它后面',()=>{
          c.say('Lion 压低身子，一步、两步……棉花糖“嗖”地蹦远了！',3)
          const t0=game.clock,from=[-18.1,-22.1],mid=[-16.5,-24.4],to=[-19.95,-21.55]
          c.anim(t=>{
            const k=Math.min(1,(t-t0)/5.5),a=k<.5?from:mid,b=k<.5?mid:to,u=k<.5?k*2:k*2-1
            c.bun.position.set(a[0]+(b[0]-a[0])*u,Math.abs(Math.sin(t*9))*.18*(k<1),a[1]+(b[1]-a[1])*u)
            c.bun.rotation.y=Math.atan2(b[0]-a[0],b[1]-a[1])
          })
          c.wait(5.8,()=>c.end('chase','棉花糖绕了一大圈，自己跳回了小女孩脚边。“它就是爱玩捉迷藏。”小女孩笑着摸摸 Lion 的头。',{coins:2,cheer:'捉迷藏结束！'}))
        }],
        ['让她自己找',()=>c.skip('Lion 冲小女孩喵了一声，指了指草丛。')]
      ])
    }})

  def({id:'balloon',name:'飞走的气球',at:[0,-3.3],pin:'哭鼻子的小朋友',hint:'风铃街上，有个小朋友仰着头直掉眼泪。',
    setup(c){
      c.kid=c.npc('kidB',.55,-4.15,-.2)
      c.stuck=c.spawn(()=>M.balloon(0x3fa79a),-4.45,-11.45,{y:2.25,h:0})
      const o=c.stuck;c.anim(t=>{if(!c.got)o.position.y=2.25+.06*Math.sin(t*1.7)})
    },
    meet(c){
      const back=(key,line)=>c.go(0,-3.3,'还给小朋友',()=>{c.end(key,line,{coins:3,cheer:'气球回来啦！'})})
      c.ask(this.name,'“我的气球飞走了……”小朋友指着钟塔花园。一只青色气球的绳子挂在花架上，正一晃一晃。',[
        ['去把气球够回来',()=>c.go(-5.3,-10.45,'挂住的气球',()=>{
          c.got=true;c.carry(c.stuck,1.9);game.ding(988)
          c.say('Lion 踮脚一跳，叼住了气球绳！',2.4)
          back('climb','小朋友抱着气球又哭又笑：“你是会飞的猫！”他把气球绳在手腕上绕了三圈，再也不松手了。')
        })],
        ['去气球车问问',()=>c.go(3.3,-6.8,'气球车',()=>{
          const nb=c.spawn(()=>M.balloon(0xe85d5d),0,0,{h:0});c.carry(nb,1.9)
          c.say('卖气球的阿姨听完，挑了一只猫耳红气球系好：“拿去，别让小朋友哭啦。”',3)
          back('cart','阿姨送的新气球比原来那只还圆。小朋友把旧气球的绳头也记在心上：“等它自己飘下来，我就有两只啦。”')
        })],
        ['摸摸他的手',()=>c.skip('Lion 蹭了蹭小朋友的手心。他吸吸鼻子，笑了一下。')]
      ])
    }})

  def({id:'key',name:'值班员的钥匙',at:[-2,-28.6],pin:'着急的值班员',hint:'夜市街那边，有人在小声嘀咕“钥匙呢……”',
    setup(c){c.npc('staff',-2.2,-29.55,.2);c.key=c.spawn(()=>M.key(),5.7,-28.05,{h:0})},
    meet(c){
      c.ask(this.name,'夜市街的值班员小满急得团团转：“仓库钥匙不见了，上面拴着一只小铃铛……开夜市前得找到它。”',[
        ['帮忙找找',()=>{
          c.say('Lion 竖起耳朵——东边好像有细细的铃铛声。',3)
          c.go(5.4,-28.6,'叮铃声',()=>{
            c.carry(c.key,.98);game.ding(1318)
            c.say('找到了！钥匙卡在石板缝里，小铃铛还在响。',2.6)
            c.go(-1.9,-28.6,'还给小满',()=>c.end('found','小满接过钥匙，铃铛叮叮响：“下回我把它拴在腰上！”她塞给 Lion 一小包烤鱼干。',{coins:4,cheer:'帮了值班员大忙！'}))
          })
        }],
        ['下次吧',()=>c.skip('Lion 冲小满点点头，又看看东边，好像在说：往那边找找。')]
      ])
    }})

  def({id:'hat',name:'被风吹跑的帽子',at:[0,-20.5],pin:'追帽子的奶奶',hint:'一阵风从钟塔北边刮过，有人“哎呀”了一声。',
    setup(c){
      c.word=c.winter?'毛线帽':'草帽'
      c.npc('granny',-.65,-21.45,.3)
      c.hat=c.spawn(()=>M.hat(c.winter?0xd94c45:0xf2d79a,c.winter),.35,-25.7,{h:0,ry:.5})
    },
    meet(c){
      const w=c.word
      c.ask(this.name,'一阵风把老奶奶的'+w+'吹到了北边的小路上，帽子在石板上骨碌碌地滚。',[
        ['去追帽子',()=>c.go(0,-25.3,w,()=>{
          c.carry(c.hat,.82);c.say('Lion 一扑，把'+w+'按住了。帽子正好扣在它脑袋上。',2.6)
          c.go(0,-20.6,'还给奶奶',()=>c.ask(this.name,'奶奶弯下腰，伸出手来接帽子。',[
            ['直接还给奶奶',()=>c.end('give','奶奶把'+w+'戴好，拍拍 Lion 的头：“好孩子，风再大也跑不过你。”她从口袋里摸出一颗小鱼干。',{coins:3,cheer:'帽子物归原主！'})],
            ['先顶着帽子转一圈',()=>c.end('twirl','Lion 顶着'+w+'原地转了一圈，奶奶笑得直拍手：“比我戴着还好看！”她把帽子扣回头上，说今天的风都变甜了。',{coins:3,cheer:'奶奶笑开了花！'})]
          ]))
        })],
        ['冲奶奶喵一声',()=>c.skip('奶奶笑着摆摆手：“我慢慢去捡就行。”')]
      ])
    }})

  def({id:'chimes',name:'搬风铃',at:[5.6,-14.5],pin:'搬风铃的工作人员',hint:'钟塔东边，有位工作人员抱着一大箱东西，走得摇摇晃晃。',
    setup(c){c.npc('staffB',5.75,-15.45,-.3);c.box=c.spawn(()=>M.crate(),6.55,-14.95,{h:.6})},
    meet(c){
      c.ask(this.name,'“新风铃到了，要挂到钟塔北门去。”工作人员擦擦汗，“箱子不重，就是得有人帮我看着别碰响。”',[
        ['帮忙搬过去',()=>{
          c.carry(c.box,.9);c.say('箱子里的风铃随着 Lion 的脚步轻轻碰撞，叮、叮、叮。',2.8)
          c.go(0,-19.6,'钟塔北门',()=>{
            c.drop(c.box);c.npc('staffB',.95,-20.5,-.3)
            for(const [k,f] of [[0,1046],[.35,1318],[.7,1568]])c.timers.push({at:game.clock+k,fn:()=>game.ding(f)})
            c.end('hung','风铃一串串挂上钟塔的檐角。风一过，整座塔像在轻轻唱歌。工作人员说，今天这一声里也有 Lion 的一份。',{coins:4,cheer:'钟塔叮叮当当！'})
          })
        }],
        ['下次吧',()=>c.skip('工作人员笑笑：“没事，我多跑两趟。”')]
      ])
    }})

  def({id:'sign',name:'歪掉的指示牌',at:[-11.4,-16.1],pin:'歪掉的指示牌',hint:'西边小路上的指示牌被风吹歪了，箭头乱指。',
    setup(c){
      c.sign=c.spawn(()=>M.sign(),-11.15,-17.3,{h:1.3,ry:.3});c.board=c.sign.getObjectByName('board');c.board.rotation.y=2.2
      c.npc('staff',-12.5,-17.05,.6)
    },
    meet(c){
      const turn=to=>{const t0=game.clock,a=c.board.rotation.y;c.anim(t=>{const k=Math.min(1,(t-t0)/1.2);c.board.rotation.y=a+(to-a)*k})}
      c.ask(this.name,'指示牌被风吹歪了，几支箭头乱指。工作人员挠挠头：“纸鸢草坡该指哪边来着？”',[
        ['西北，往山坡那边',()=>{turn(.9);c.end('right','“对！”工作人员把箭头拧紧，牌子稳稳指向草坡。路过的一家人照着牌子走，果然看见了满坡的风筝。',{coins:3,cheer:'指示牌修好啦！'})}],
        ['东边，往湖那边',()=>{turn(-2.4);c.wait(1.6,()=>turn(.9));c.end('wrong','工作人员照着拧好，退后一看——箭头指着月牙湖。两个人对视一眼，又一起把它拧了回来。“谢谢你陪我核对两遍。”',{coins:3,cheer:'核对了两遍！'})}],
        ['先不管它',()=>c.skip('工作人员摆摆手：“我去拿张地图来对一对。”')]
      ])
    }})

  def({id:'lostkid',name:'找妈妈的小朋友',at:[4,-28.6],pin:'找妈妈的小朋友',hint:'夜市街口，一个小朋友抱着布偶，眼眶红红的。',
    setup(c){c.kid=c.npc('kid',4.2,-29.55,-.2)},
    meet(c){
      c.ask(this.name,'“妈妈说去鼓楼那边买水，然后……然后我就找不到她了。”小朋友抱紧了布偶。',[
        ['顺着鼓声去找',()=>{
          c.trail(c.kid,.9);c.say('咚、咚——Lion 竖起耳朵，带着小朋友往鼓楼走。',2.8)
          c.go(12.7,-25.5,'鼓楼',()=>{
            c.release(c.kid);c.npc('mom',13.5,-26.5,-.5)
            c.end('drum','鼓楼下，一位妈妈正踮着脚张望。小朋友扑过去抱住她的腿：“是小猫带我来的！”',{coins:4,cheer:'找到妈妈啦！'})
          })
        }],
        ['带去钟塔服务台',()=>{
          c.trail(c.kid,.9);c.say('Lion 摇摇尾巴，带小朋友往钟塔走。',2.6)
          c.go(0,-19.6,'钟塔服务台',()=>{
            c.release(c.kid);c.npc('staff',1,-20.5,-.3)
            c.wait(3,()=>{
              c.npc('mom',-.65,-21.45,.4)
              c.end('desk','广播响了两遍，妈妈就从北边小跑过来。她一边擦汗一边谢 Lion：“下次我们约好，走散了就在钟塔下见。”',{coins:4,cheer:'广播找到了妈妈！'})
            })
          })
        }],
        ['陪他坐一会儿',()=>c.skip('Lion 挨着小朋友坐了一会儿，不远处传来妈妈的喊声。')]
      ])
    }})

  def({id:'photo',name:'钟塔前的全家福',at:[0,-8.3],pin:'钟塔前拍全家福',
    hint:()=>fam(0)+'在钟塔前招手：“Lion，来拍全家福！”',
    setup(c){
      c.fams=[[-1.25,-9.55],[-.42,-9.75],[.42,-9.75],[1.25,-9.55]].map(([x,z],i)=>c.fam(i,x,z,0))
      c.spawn(()=>M.tripod(),2.1,-7.35,{ry:-2.6,h:.95})
    },
    meet(c){
      const snap=(key,line,mem)=>{
        game.ding(1568);c.say('咔嚓！',1.6)
        for(const o of c.fams){o.userData.arms[1].rotation.z=2.7;o.userData.arms[0].rotation.z=-.5};c.posed=true
        c.wait(1.2,()=>c.end(key,line,{memory:mem,ok:'收进相册',cheer:'全家福拍好啦！'}))
      }
      c.ask(this.name,fam(0)+'支好三脚架，一家人在钟塔前站成一排。“怎么取景？”',[
        ['退后一点，整座钟塔都拍进去',()=>snap('tower','照片里钟塔从头到脚都在，一家人小小地站在塔下，Lion 的尾巴正好翘成一个问号。',[fam(0),'钟塔前的全家福：塔很高，我们很小，Lion 的尾巴翘成一个问号。',2])],
        ['凑近点，只拍大家的笑脸',()=>snap('faces','镜头凑得很近：'+fam(2)+'的眼睛笑没了，'+fam(3)+'的刘海被风吹起，Lion 的胡子占了半个画面。',null)],
        ['等风铃响的那一刻再按',()=>{
          c.say('大家屏住呼吸，等风……',2.4)
          c.wait(2.6,()=>{game.ding(1046);snap('chime','叮——风铃刚响，快门也响了。照片里每个人都回头看向钟塔，只有 Lion 看着镜头。',[fam(1),'风铃响的那一秒拍下的全家福，只有 Lion 看着镜头。',3])})
        }]
      ])
    }})

  const PLATFORM=[21.05,-14.4]
  def({id:'riddle',name:'钟塔下的纸条',at:[0,-19.7],pin:'石阶下的纸条',hint:'钟塔北门的石阶下，露出一角折好的纸。',
    setup(c){c.spawn(()=>M.note(),.55,-20.35,{h:0})},
    meet(c){
      const tin=()=>c.tin??=c.spawn(()=>M.tin(),20.95,-15.4,{h:.2,ry:.4})
      const open=(key,line)=>c.go(...PLATFORM,'星灯平台',()=>c.end(key,line,{coins:5,cheer:'解开谜语啦！',memory:key==='first'?[fam(2),'钟塔下的谜语：答案是月牙湖的星灯。小铁盒里有一张手绘地图。',1]:null}))
      const wrong=(x,z,label)=>()=>{
        c.spawn(()=>M.note(),x+.4,z-.55,{h:0})
        c.go(x,z,label,()=>{
          c.say('这里也压着一张纸条：「猜错也没关系——往有水的地方再想想。」',3.4)
          tin();open('second','铁盒里的手绘地图上，'+label+'旁边画了个小小的问号。原来出题的人早就猜到，大家会先去那里。')
        })
      }
      c.ask(this.name,'纸条上写着：「不沾泥的脚，站在水中央；夜里点一盏，替大家照亮。」\n落款画着一只小小的风铃。',[
        ['月牙湖的星灯平台',()=>{tin();open('first','平台栏杆下系着一只小铁盒，里面是一张手绘的乐园地图，背面写着：给第一个猜中的人。')}],
        ['彩云旋转木马',wrong(-6.3,-7.4,'旋转木马')],
        ['森林鼓乐台',wrong(12.7,-25.3,'鼓乐台')],
        ['留给别人猜',()=>c.skip('Lion 把纸条按回石阶下，留给下一个路过的人。')]
      ])
    }})

  def({id:'sister',name:'姐姐的惊喜',at:[17.8,-4.3],pin:()=>SIS()+'在栈台等你',
    hint:()=>'手机震了一下：'+SIS()+'发来消息——“Lion，去月牙湖南边的木栈台，有东西等你。”',
    need:s=>Object.keys(s.done).length>=2,
    setup(c){c.sis=c.fam(3,17.95,-5.35,0);c.gift=c.spawn(()=>M.gift(),17.35,-5.2,{h:.3,ry:.4})},
    meet(c){
      const sis=SIS(),s=store()
      const ref=s.end.photo?'“那张钟塔前的全家福我洗出来了，夹在我的通勤本里。”':s.end.kitten?'“听说你今天还帮豆包找到了家？我们家 Lion 真厉害。”':s.end.riddle?'“钟塔下那张纸条，是不是你先解开的？”':'“今天在乐园玩得开心吗？”'
      const give=(key,line)=>{
        c.drop(c.gift);const bell=c.spawn(()=>M.bell(),0,0,{h:0});c.carry(bell,.96);game.ding(1318)
        c.end(key,ref+'\n'+line,{memory:[sis,'月牙湖的木栈台上，'+sis+'送给 Lion 一枚刻着名字的小铃铛。',3],ok:'喵～',cheer:'叮铃，叮铃。'})
      }
      c.ask(this.name,sis+'蹲在栈台边，身后藏着一个系了丝带的小盒子。“猜猜是什么？”',[
        ['蹭蹭她的手',()=>give('nuzzle',sis+'把脸贴在 Lion 的额头上：“每天我到楼下，你都在门后等。今天换我在这里等你。”盒子里是一枚刻着 Lion 名字的小铃铛。')],
        ['用爪子拍拍盒子',()=>give('paw','Lion 一爪拍开丝带，小铃铛滚了出来，叮的一声。'+sis+'笑出了眼泪：“就知道你忍不住。以后你走到哪儿，我都听得见。”')],
        ['趴下等她打开',()=>give('wait','Lion 乖乖趴好。'+sis+'把小铃铛系在它的项圈上，轻轻说：“谢谢你一直陪着我们家。这是只属于你的风铃。”')]
      ])
    }})

  def({id:'kite',name:'缠住的纸鸢',at:[-17.2,-21.2],pin:'缠住的风筝',hint:'草坡上空，一只风筝缠在了彩旗绳上。',
    setup(c){
      c.kid=c.npc('kidB',-18.2,-22.15,.4)
      c.k=c.spawn(()=>M.kite(),-19.2,-24.3,{y:2.4,h:0,ry:.3})
      c.anim(t=>{if(!c.free)c.k.rotation.z=.15*Math.sin(t*5)})
    },
    meet(c){
      const fly=()=>{c.free=true;const t0=game.clock;c.anim(t=>{const k=Math.min(1,(t-t0)/3);c.k.position.y=2.4+k*2.6;c.k.position.z=-24.3-k*1.6;c.k.rotation.z=.3*Math.sin(t*2)})}
      c.ask(this.name,'小男孩扯着线不敢用力：“再拽就要破了……”风筝挂在草坡北边的彩旗绳上，尾巴一飘一飘。',[
        ['跳起来用爪子拨线',()=>c.go(-18.1,-23,'缠住的风筝',()=>{fly();c.end('paw','Lion 一跃，爪子勾住风筝线轻轻一拨，纸鸢晃了晃，自己挣开飞上了天。小男孩追着线跑了半个草坡。',{coins:3,cheer:'风筝飞起来啦！'})})],
        ['去叫工作人员',()=>{
          const st=c.npc('staffB',-15.6,-21.6,-.9),t0=game.clock
          c.anim(t=>{const k=Math.min(1,(t-t0)/3.5);st.position.set(-15.6-k*2.6,0,-21.6-k*1.5)})
          c.say('Lion 跑去喊来了工作人员，她举着一根长竹竿。',2.8)
          c.wait(4,()=>{fly();c.end('staff','竹竿一挑，风筝就解了下来。工作人员顺手在风筝尾巴上系了一只小风铃：“飞起来会响哦。”',{coins:3,cheer:'风筝会唱歌啦！'})})
        }],
        ['在旁边看着',()=>c.skip('小男孩深吸一口气，自己慢慢把线收了回来。')]
      ])
    }})

  def({id:'drumstick',name:'鼓楼丢了鼓槌',at:[12.8,-25],pin:'找鼓槌的鼓手',hint:'鼓楼的鼓声停了，鼓手正弯腰在找什么。',
    setup(c){c.npc('drummer',13.45,-26.3,-.4);c.stick=c.spawn(()=>M.stick(),16.35,-23.45,{h:0,ry:.6})},
    meet(c){
      c.ask(this.name,'鼓手摊开一只手：“一根鼓槌刚才滚进林子边了。少一根，节奏就瘸了。”',[
        ['去林子边找',()=>c.go(16,-23.85,'林子边',()=>{
          c.carry(c.stick,.98);c.say('找到了！鼓槌躺在落叶里，红色的槌头很显眼。',2.6)
          c.go(12.8,-25.1,'还给鼓手',()=>c.end('beat','鼓手接过鼓槌，咚咚咚敲了三下，节奏正好是 Lion 踩过落叶的步子。',{coins:4,cheer:'鼓声又响起来啦！'}))
        })],
        ['下次吧',()=>c.skip('鼓手笑笑，先用一根鼓槌敲起了慢板。')]
      ])
    }})

  def({id:'lantern',name:'星灯不亮了',at:[19.9,-14.6],pin:'修星灯的工作人员',hint:()=>game.phase>=2?'月牙湖上，有一盏星灯暗着。':'湖上的工作人员在摆弄一盏星灯，想赶在天黑前修好。',
    setup(c){c.npc('staff',20.75,-15.2,-.5)},
    meet(c){
      c.ask(this.name,'工作人员举着一只坏灯泡叹气：“备用的放在湖畔餐厅了，我走开灯就没人看着……”',[
        ['去餐厅借灯泡',()=>c.go(16.3,-13.4,'湖畔猫爪餐厅',()=>{
          const bulb=c.spawn(()=>M.bulb(),0,0,{h:0});c.carry(bulb,1.02)
          c.say('服务员把一只新灯泡放进 Lion 的小篮子：“小心别摔着。”',2.8)
          c.go(...PLATFORM,'星灯平台',()=>{c.drop(bulb);c.end('lit','新灯泡一拧上，星灯亮成一颗小月亮。湖面上，倒影也跟着亮了。',{coins:4,cheer:'星灯亮啦！'})})
        })],
        ['下次吧',()=>c.skip('工作人员摆摆手：“我自己跑一趟就好。”')]
      ])
    }})

  def({id:'thanks',name:'豆包来道谢',at:[0,-1.3],pin:'豆包',hint:'风铃街上，一只熟悉的小橘猫叼着什么东西跑了过来。',
    need:s=>!!s.end.kitten,
    setup(c){c.cat=c.spawn(()=>{M.kitten();sub(0,0,.5,1,0,()=>M.cookie())},.35,-2.15,{ry:-.3,h:.45})},
    meet(c){
      const how=store().end.kitten==='wait'?'上次你陪它在花坛边等了好久，':'上次你把它领回了纪念品店，'
      c.ask(this.name,'是豆包！它把一块小鱼饼干放在 Lion 脚边。'+how+'它好像一直记着。',[
        ['收下小鱼饼干',()=>c.end('cookie','Lion 把饼干叼起来，豆包满意地甩甩尾巴，一溜烟跑回了纪念品店。',{cheer:'收到豆包的谢礼！'})],
        ['分它一半',()=>c.end('share','Lion 把饼干推回去一半。两只猫蹲在街边，咔嚓咔嚓吃完了，谁也没说话。',{cheer:'和豆包分饼干！',memory:[fam(3),'风铃街上，Lion 和豆包分吃了一块小鱼饼干。',1]})]
      ])
    }})

  def({id:'sparrows',name:'一群小麻雀',at:[-5.6,-14.6],pin:'啄食的小麻雀',hint:'钟塔西边，一群小麻雀在石板路上蹦来蹦去。',
    need:()=>game.phase!==3,
    setup(c){c.birds=[[-5.9,-15.55],[-5.3,-15.65],[-6.3,-15.25],[-4.95,-15.25],[-5.6,-15.95]].map(([x,z],i)=>c.spawn(()=>M.sparrow(),x,z,{ry:i*1.3,h:0}));const t0=game.clock;c.anim(t=>{if(!c.fly)c.birds.forEach((o,i)=>{o.position.y=Math.max(0,Math.sin(t*6+i*1.7))*.06})})},
    meet(c){
      c.ask(this.name,'小麻雀们一边啄面包屑，一边偷偷看 Lion。',[
        ['扑过去',()=>{
          c.fly=true;const t0=game.clock
          c.anim(t=>{const k=t-t0;c.birds.forEach((o,i)=>{o.position.y=k*(1.2+i*.2);o.position.x+=Math.sin(i)*.02;o.position.z-=.03})})
          c.wait(1.5,()=>c.end('pounce','麻雀呼啦一下全飞了，在钟塔顶上绕了一圈，又一只只落回原地。旁边的小朋友笑得前仰后合。',{cheer:'呼啦——'}))
        }],
        ['静静坐下',()=>{
          c.say('Lion 一动不动，连胡子都不抖。',2.4)
          c.wait(3,()=>{const b=c.birds[0];c.release(b);c.carry(b,.78);c.wait(1.6,()=>c.end('still','一只胆大的小麻雀跳上了 Lion 的脑袋，歪头啄了啄耳朵尖，才扑棱棱飞走。',{cheer:'和麻雀交朋友！'}))})
        }]
      ])
    }})

  def({id:'ducks',name:'小鸭排队',at:[17.2,-8.7],pin:'湖面上的小鸭队',hint:'月牙湖南湾，一串小鸭正排着队游过来。',
    need:s=>!!s.end.duckling,
    setup(c){
      c.line=[0,1,2,3].map(i=>c.spawn(()=>M.duck(i?0xffd84a:0xf6efe0,!i),21.5+i*.55,-8.4+i*.15,{ry:-1.4,h:0}))
      const t0=game.clock;c.anim(t=>{const k=Math.min(1,(t-t0)/8);c.line.forEach((o,i)=>{o.position.x=21.5+i*.55-k*1.7;o.position.y=.02*Math.sin(t*3+i)})})
    },
    meet(c){
      const which=store().end.duckling==='nest'?'芦苇窝里那只最小的':'跟着妈妈游走的那只'
      c.ask(this.name,'鸭妈妈领着小鸭排成一队，队伍最后面，正是'+which+'小鸭。它冲 Lion“啾”了一声。',[
        ['挥挥爪子',()=>c.end('wave','Lion 抬起爪子挥了挥。小鸭们一个接一个“啾”了回来，像在点名，最后一声最响。',{cheer:'小鸭在打招呼！'})],
        ['蹲在岸边看',()=>c.end('watch','Lion 蹲在岸边，看小鸭队绕着星灯游了一圈。水纹一圈圈荡到脚边，又轻轻退回去。',{cheer:'看小鸭游了一圈。'})]
      ])
    }})

  const BY=Object.fromEntries(EV.map(d=>[d.id,d]))
  const ids=EV.map(d=>d.id)
  const text=v=>typeof v==='function'?v():v

  // ── start / pick / tick ──
  function start(d){
    if(cur)dispose(cur)
    const c=ctx(d),s=store()
    cur=c
    s.seen[d.id]=(s.seen[d.id]||0)+1
    s.recent=[d.id,...s.recent.filter(i=>i!==d.id)].slice(0,4)
    game.save()
    visit.n++
    d.setup(c)
    const [x,z]=d.at
    c.go(x,z,text(d.pin),()=>{c.phase='meet-done';c.until=game.clock+WALK_T;d.meet(c)},1.35)
    c.phase='meet';c.until=game.clock+MEET_T
    game.speak(text(d.hint),3.4);game.ding(740)
    return c
  }
  function busy(){
    if(game.shop7!=='park'||game.level!==7)return true
    if(game.action||game.dialog?.open||game.playing9||game.E13?.running||game.done||game.auto10)return true
    if(game.parkLife12?.meal?.())return true
    const h=game.data?.park9?.hunt12,p=game.cat.position
    if(h&&!h.done&&h.day===game.day()&&h.spots?.some(([x,z],i)=>!h.found?.[i]&&Math.hypot(p.x-x,p.z-z)<2.4))return true
    return false
  }
  function choose(){
    const s=store(),p=game.cat.position,day=game.day()
    const list=EV.filter(d=>(!d.need||d.need(s))&&!s.recent.slice(0,3).includes(d.id))
    if(!list.length)return null
    const w=list.map(d=>{
      const dist=Math.hypot(p.x-d.at[0],p.z-d.at[1])
      return 1/(1+(s.seen[d.id]||0)*.8)*(s.paid[d.id]===day?.3:1)*(1/(1+(dist/9)**2))*(d.id==='sister'&&!s.end.sister?2.5:1)
    })
    let r=Math.random()*w.reduce((a,b)=>a+b,0)
    for(let i=0;i<list.length;i++){r-=w[i];if(r<=0)return list[i]}
    return list.at(-1)
  }
  function tick(){
    const t=game.clock,dt=Math.min(.25,Math.max(0,t-lastT));lastT=t
    if(game.shop7!=='park')return
    seenAt=t
    const c=cur
    if(!c){
      if(t<roll)return
      roll=t+3
      if(visit.n>=MAX||t<visit.next||t-visit.t0<FIRST||busy())return
      if(Math.random()<.24){const d=choose();if(d)start(d)}
      return
    }
    if(c.closing&&t>c.closing){dispose(c);return}
    const p=game.cat.position,free=!game.dialog?.open
    // followers: hidden while Lion is on a ride or at the restaurant table (his position is then a ride seat)
    const fy=game.cat.rotation.y,away=game.action==='ride9'
    for(const f of c.follow){
      const o=f.o
      if(away){o.visible=false;f.hid=true;continue}
      if(f.hid){f.hid=false;o.visible=true}
      if(f.mode==='carry'){o.position.set(p.x-Math.sin(fy)*.12,f.y+.03*Math.sin(t*6),p.z-Math.cos(fy)*.12);o.rotation.y=fy}
      else{
        const gx=p.x-Math.sin(fy)*f.gap,gz=p.z-Math.cos(fy)*f.gap,dx=gx-o.position.x,dz=gz-o.position.z,d=Math.hypot(dx,dz)
        if(d>.05){const k=d>4?1:Math.min(1,dt*3.2);o.position.x+=dx*k;o.position.z+=dz*k;o.rotation.y=Math.atan2(p.x-o.position.x,p.z-o.position.z)}
        o.position.y=d>.15?Math.abs(Math.sin(t*10))*.05:0
      }
    }
    for(const fn of c.anims)fn(t,dt)
    // marker bob, people idle sway
    if(c.walk){const g=c.walk.ring.getObjectByName('gem');if(g){g.position.y=1.15+.12*Math.sin(t*2.4);g.rotation.y=t*1.5}}
    for(const e of c.objs){
      const o=e.o,a=o.userData.arms
      if(a&&!c.posed&&!c.follow.some(f=>f.o===o))a[1].rotation.z=c.phase==='meet'?2.3+.35*Math.sin(t*6+e.x):.08
      // camera cut: something tall standing just south of Lion would hide him
      if(e.h>.6&&!(away&&c.follow.some(f=>f.o===o))){const dz=o.position.z-p.z,dx=Math.abs(o.position.x-p.x);o.visible=!(dz>0&&dz<4&&dx<.9&&e.h>.6+.76*dz)}
    }
    if(c.closing)return
    if(free)for(const tm of [...c.timers])if(t>=tm.at&&c.ok()){c.timers.splice(c.timers.indexOf(tm),1);tm.fn()}
    if(c.phase==='ask'&&c.asked&&!free)c.asked.seen=true
    else if(c.phase==='ask'&&free&&c.asked?.seen&&!c.asked.fired&&c.asked.again){
      const [x,z,label,fn,r]=c.asked.again;c.asked=null
      c.go(x,z,label,fn,r);c.walk.armed=Math.hypot(p.x-x,p.z-z)>=r
    }
    const w=c.walk
    if(w&&!w.armed&&Math.hypot(p.x-w.x,p.z-w.z)>=w.r+.3)w.armed=true
    if(w&&w.armed&&free&&game.action!=='ride9'&&Math.hypot(p.x-w.x,p.z-w.z)<w.r){clearWalk(c);w.fn()}
    else if(t>c.until&&!game.dialog?.open&&c.ok()&&!c.timers.length){
      c.say(c.phase==='meet'?c.def.name+'的事，好像已经有别人帮忙了。':'Lion 有点走累了，'+c.def.name+'只好下次再说。',2.8)
      close(c,'timeout')
    }
  }
  game.parkEventList12=ids
  game.parkEvent12=id=>{
    const d=BY[id]
    if(!d||game.shop7!=='park'||!root)return false
    return !!start(d)
  }
  game.parkEvents12={cur:()=>cur,visit:()=>visit,store,defs:BY,tick,busy,
    tris:()=>{let n=0;if(cur)for(const e of cur.objs)e.o.traverse(m=>{if(m.isMesh){const g=m.geometry;n+=(g.index?g.index.count:g.attributes.position.count)/3*(m.isInstancedMesh?m.count:1)}});return n}}
  ;(game.parkAddons12??=[]).push(kit=>{
    // a rebuild wipes the old scene (and with it every prop); a fresh arrival starts a new visit
    if(cur){cur.alive=false;cur=null}
    const now=game.clock
    if(now-seenAt>3)visit={t0:now,n:0,next:now+FIRST}
    root=game.group();root.name='events12';root.userData.dynamic=true
    roll=now+3;lastT=now
    game.motions.push(tick)
    // leaving the park (or a rebuild) tears the world down: drop the running event with it, nothing to resume
    const w=game.world,drop=()=>{w.removeEventListener('removed',drop);if(cur&&root===mine){cur.alive=false;cur=null}}
    const mine=root;w.addEventListener('removed',drop)
  })
}
