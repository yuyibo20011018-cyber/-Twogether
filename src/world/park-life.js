export function registerParkLife(game){
  // Windchime park add-on: visitors, families, staff, queues, ice cream, souvenirs, restaurant, balloon cart.
  // Builders run inside game.buildPark9 with the park kit (layout P, primitives b/e/d/hoop, block, lampHead,
  // night/dusk/season flags). Spot actions go in game.parkActs12[id]; save data stays under game.data.park9.
  const PRICE={icecream:3,hat:8,charm:5,postcard:2,balloon:4,meal:12}
  const SHOPS=['icecream','souvenir','restaurant','balloons']
  // purchases live in game.data.park9.bag12 (log of items, owned keepsakes, today's counts)
  const bag=()=>{
    const p=game.data.park9??={stamps:[],best:0},b=p.bag12??={log:[],owned:{},day:'',today:{}}
    b.log??=[];b.owned??={};b.today??={}
    if(b.day!==game.day()){b.day=game.day();b.today={}}
    return b
  }
  const note=(id,item)=>{
    const b=bag()
    b.log.unshift({id,item,day:b.day});b.log.length=Math.min(b.log.length,40)
    b.today[id]=(b.today[id]||0)+1
    game.save()
  }
  // ── things Lion carries for a while: a cone, a hat, a charm or a balloon on a string ──
  let carry=null,meal=null,life=null,kept=null
  function drop(){if(carry){carry.o.removeFromParent();carry=null}}
  function hold(kind,color,secs=40){
    drop()
    const T=game.T,cat=game.cat,head=game.head||cat
    const ball=game.geo.ball12l??=new T.SphereGeometry(.5,7,5),cone=game.geo.cone12l??=new T.ConeGeometry(.5,1,6)
    const tube=game.geo.cyl12l??=new T.CylinderGeometry(.5,.5,1,8)
    const M=(g,c,...q)=>{const o=game.mesh(g,c,...q);o.castShadow=false;return o}
    let anim=null,o
    if(kind==='icecream'){
      // held up beside the chin, in the head's frame so it follows every nod
      o=game.makeObj13(()=>{
        M(cone,0xd9a25a,0,0,0,.2,.36,.2).rotation.x=Math.PI
        M(ball,color,0,.2,0,.26,.24,.26);M(ball,0xfff6e4,0,.13,0,.28,.08,.28)
        M(ball,0xd94c45,0,.34,0,.07,.07,.07)
      },head)
      o.position.set(.3,-.2,.48);o.scale.setScalar(1.6)
    }else if(kind==='hat'){
      o=game.makeObj13(()=>{
        M(tube,color,0,.13,0,.36,.26,.36);M(tube,color,0,0,0,.56,.035,.56)
        M(tube,0xffbc3d,0,.04,0,.37,.05,.37);M(ball,0xffbc3d,.17,.06,.08,.07,.07,.07)
      },head)
      o.position.set(0,.5,0);o.rotation.z=-.12;o.scale.setScalar(1.25)
    }else if(kind==='charm'){
      o=game.makeObj13(()=>{
        M(tube,0xe8dcc0,0,.07,0,.015,.14,.015)
        M(cone,0xffbc3d,0,-.04,0,.14,.13,.14);M(ball,0xffbc3d,0,.02,0,.09,.06,.09)
        M(tube,0x267877,0,-.15,0,.012,.1,.012);M(game.cube,color,0,-.24,0,.08,.12,.012)
      },cat)
      o.position.set(0,.62,.5)
      anim=t=>{o.rotation.z=.25*Math.sin(t*3.1);o.rotation.x=.1*Math.sin(t*2.3)}
    }else{
      // balloon floats above Lion's back on a string
      const top=game.makeObj13(()=>{
        M(ball,color,0,0,0,.84,.96,.84);M(ball,0xffffff,-.16,.2,.28,.15,.2,.08)
        M(cone,color,0,-.52,0,.14,.12,.14).rotation.x=Math.PI
        if(color!==0xffbc3d)for(const s of [-1,1])M(cone,color,s*.23,.47,0,.22,.28,.14,-s*.35)
        else for(let j=0;j<5;j++)M(ball,0xfff1c4,.36*Math.cos(j*1.256),.36*Math.sin(j*1.256),.38,.12,.12,.07)
      },cat)
      const line=M(game.cube,0xf6efe0,0,0,0,.025,1,.025)
      o=new T.Group();o.add(top,line);cat.add(o)
      anim=t=>{
        const y=3.5+.12*Math.sin(t*1.6),x=.18*Math.sin(t*.9),z=-.7+.1*Math.sin(t*1.3)
        top.position.set(x,y,z);top.rotation.z=.14*Math.sin(t*1.1)
        const a=game.v(0,.95,-.32),b2=game.v(x,y-.56,z),len=a.distanceTo(b2)
        line.position.copy(a).lerp(b2,.5);line.scale.set(.025,len,.025)
        line.quaternion.setFromUnitVectors(game.v(0,1,0),b2.sub(a).normalize())
      }
    }
    carry={o,kind,color,until:game.clock+secs,anim}
    anim?.(game.clock)
  }
  const done=id=>SHOPS.includes(id)?!!bag().today[id]:undefined
  for(const id of SHOPS)(game.parkDoneBy12??={})[id]=()=>done(id)
  function shopping(){
    const A=game.parkActs12??={}
    const broke=()=>game.speak('金币不够啦，去玩项目攒一点再来吧。',2.6)
    A.icecream=()=>{
      const b=bag(),n=b.today.icecream||0
      if(n>=3)return game.show('铃铛冰淇淋','店员笑着摇摇门口的小铃铛：“今天已经吃了三球啦，留点肚子给晚饭吧。”',[['好吧',()=>{}]])
      const flavors=[['樱花草莓',0xf7a8c0],['湖水薄荷',0x9fe0c8],['铃铛香草',0xfff0c8]]
      game.show('铃铛冰淇淋','门口的铃铛叮的一声。“今天想要哪一球？” 每球 '+PRICE.icecream+' 金币'+(n?'，今天已吃 '+n+' 球。':'。'),[
        ...flavors.map(([name,c])=>[name+' · '+PRICE.icecream,()=>life.buy('icecream',name,c)]),['下次吧',()=>{}]])
    }
    A.souvenir=()=>{
      const b=bag(),items=[['风铃小礼帽','hat',0x267877,'戴上会轻轻叮当响'],['小风铃挂件','charm',0xf18b79,'挂在项圈上'],['乐园明信片','postcard',0xffe7a6,'寄给未来的自己']]
      const rows=items.map(([name,k,c])=>b.owned[k]&&k!=='postcard'?['再戴上'+name,()=>life.wear(k,c,name)]:k==='postcard'&&game.parkCard12?['寄自风铃乐园 · 明信片',()=>game.parkCard12.open()]:[name+' · '+PRICE[k],()=>life.buy('souvenir',name,c,k)])
      game.show('风铃纪念品店','货架上挂满会唱歌的小风铃。'+items.map(i=>i[0]+'：'+i[3]).join('；')+'。',[...rows,['只是看看',()=>{}]])
    }
    A.balloons=()=>{
      const n=bag().today.balloons||0
      if(n>=2)return game.show('气球车','卖气球的阿姨把一只气球的绳子系紧：“今天已经有两只啦，再多会把小猫带上天的。”',[['哈哈，好',()=>{}]])
      game.show('气球车','一车气球在风里点头。猫耳、星星还是风铃？每只 '+PRICE.balloon+' 金币。',[
        ['猫耳红气球 · '+PRICE.balloon,()=>life.buy('balloons','猫耳红气球',0xe85d5d)],['星星金气球 · '+PRICE.balloon,()=>life.buy('balloons','星星金气球',0xffbc3d)],['风铃青气球 · '+PRICE.balloon,()=>life.buy('balloons','风铃青气球',0x3fa79a)],['不用啦',()=>{}]])
    }
    A.restaurant=()=>{
      if(meal)return
      const dishes=[['猫爪蛋包饭','番茄酱画了一只猫爪'],['湖鲜小馄饨','汤里漂着一圈葱花'],['风铃松饼塔','三层松饼顶着一颗草莓']]
      game.show('湖畔猫爪餐厅','服务员领一家人到湖边的露台：“今天的推荐都在这里。” 一家人的一餐 '+PRICE.meal+' 金币。',[
        ...dishes.map(([name,line],i)=>[name,()=>life.eat(i,name,line)]),['先不吃',()=>{}]])
    }
    return broke
  }
  ;(game.parkAddons12??=[]).push(kit=>build(kit))
  function build(kit){
    const {P,b,block,twig,v,hash,night,dusk,tau,cream,red,teal,gold,wood,colors}=kit
    const T=game.T,lit=night||dusk,glow=o=>{if(lit)o.material=game.glow20;return o}
    // café tables [x,z,umbrella colour or 0,chair axis]; diners sit at each
    const CAFES=[[11.25,-14.05,0xe98c74,Math.PI/2],[12.75,-14.05,0x3f8a7c,Math.PI/2],[14.4,-12.55,0,.6]]
    const broke=shopping()
    meal=null
    // Lion keeps the item only inside the park. Any teardown of the park world drops it (see 'removed' below);
    // a same-tick rebuild of the park (time-of-day refresh) hands it straight back for the time it had left.
    if(kept&&kept.clock===game.clock&&kept.left>0)hold(kept.kind,kept.color,kept.left);else drop()
    kept=null
    game.world.addEventListener('removed',()=>{
      if(meal)endMeal(false)
      if(carry){kept=game.shop7==='park'?{kind:carry.kind,color:carry.color,left:carry.until-game.clock,clock:game.clock}:null;drop()}
    })
    const ball=game.geo.ball12l??=new T.SphereGeometry(.5,7,5),cone=game.geo.cone12l??=new T.ConeGeometry(.5,1,6)
    const tube=game.geo.cyl12l??=new T.CylinderGeometry(.5,.5,1,8),pyr=game.geo.pyr12l??=new T.ConeGeometry(.5,1,4).rotateY(Math.PI/4)
    // size-graded low-poly shapes: beads for trims, mid spheres for flowers, the 7x5 ball only for big forms
    const bead=game.geo.bead12l??=new T.SphereGeometry(.5,5,3),mid=game.geo.bead12??=new T.SphereGeometry(.5,6,4),big=game.geo.leaf12??=new T.SphereGeometry(.5,8,5),rod=game.geo.rod12l??=new T.CylinderGeometry(.5,.5,1,5)
    const E=(c,x,y,z,sx,sy,sz,rz=0,ry=0)=>{const m=Math.max(sx,sy,sz);return game.mesh(m<.17?bead:m<.42?mid:big,c,x,y,z,sx,sy,sz,rz,ry)}
    const D=(c,x,y,z,w,h,dd=w)=>game.mesh(w<.1?rod:tube,c,x,y,z,w,h,dd),K=(c,...q)=>game.mesh(cone,c,...q)
    // painted sign boards (canvas texture, one material per sign kept across rebuilds)
    const sign=(key,draw,w,h,x,y,z,sx,sy,ry=0)=>{
      const mat=game.cache['life12'+key]??=(()=>{
        const c=document.createElement('canvas');c.width=w;c.height=h
        const g=c.getContext?.('2d')
        try{if(g&&g.fillText){g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';draw(g,w,h)}}catch(err){}
        const t=new T.Texture(c);t.colorSpace='srgb';t.needsUpdate=true
        return new T.MeshStandardMaterial({map:t,emissiveMap:t,emissive:0xffffff,emissiveIntensity:0,roughness:.7})
      })()
      mat.emissiveIntensity=night?.55:dusk?.3:0
      const o=new T.Mesh(game.geo.plane12??=new T.PlaneGeometry(1,1),mat)
      o.scale.set(sx,sy,1);o.position.set(x,y,z);o.rotation.y=ry;o.userData.dynamic=true;game.holder.add(o)
      return o
    }
    const board=(bg,ink,lines)=>(g,w,h)=>{
      g.fillStyle=bg;g.fillRect(0,0,w,h)
      lines.forEach(([t,size,col,y])=>{g.font='bold '+size+'px sans-serif';g.fillStyle=col||ink;g.fillText(t,w/2,y*h)})
    }
    shopFronts()
    restaurant()
    cart()
    const crowd=people()
    life={crowd,buy,wear,eat,carry:()=>carry,meal:()=>meal,drop,hold}
    game.parkLife12=life
    // per-frame: Lion's carried item, the meal scene, and the whole crowd
    game.motions.push(()=>{
      const t=game.clock
      if(carry){
        if(t>carry.until){const k=carry.kind;drop();game.speak(k==='icecream'?'最后一口蛋筒，咔嚓。':k==='balloons'||k==='balloon'?'气球的绳子松开了，它飘向钟塔那边。':'玩累了，先把它收进背包。',2.4)}
        else carry.anim?.(t)
      }
      mealFrame(t)
      crowd.frame(t)
    })

    function buy(id,name,c,kind){
      if(meal)return
      const cost=id==='souvenir'?PRICE[kind]:id==='balloons'?PRICE.balloon:id==='restaurant'?PRICE.meal:PRICE.icecream
      if(!game.cash19(-cost,SPOT(id).name+' · '+name))return broke()
      note(id,name)
      game.ding(1046)
      if(id==='icecream'){hold('icecream',c);game.speak(name+'！冰冰凉凉，先舔一口。',2.4)}
      else if(id==='balloons'){hold('balloons',c,48);game.speak(name+'系好啦，它在头顶轻轻摇。',2.4)}
      else if(kind==='postcard'){game.speak('明信片上是钟塔和月牙湖，背面盖了一枚风铃章。',2.8)}
      else{bag().owned[kind]=true;game.save();wear(kind,c,name)}
      return true
    }
    function wear(kind,c,name){
      hold(kind,c)
      game.speak(kind==='hat'?'戴上'+name+'，走一步就叮当一声。':name+'挂在项圈上，风一吹就响。',2.4)
    }

    // ── shop fronts on the entry street: ice cream (east row) and souvenirs (west row) ──
    // House fronts stand at |x|=2.6; ground-level pieces stay at |x|>=2.38, signs hang above Lion's head.
    function shopFronts(){
      const F=(s,o)=>s*(2.6-o)
      // east: 铃铛冰淇淋, door at z -1.53, display window at z -2.25
      {
        const s=1,z0=-2.25
        b(0xf7a8c0,F(s,.11),.42,z0,.22,.84,.78);b(cream,F(s,.12),.86,z0,.26,.05,.82)
        b(0xd8f1f4,F(s,.12),.95,z0,.2,.14,.74)
        for(let q=0;q<3;q++){D([0xf7a8c0,0x9fe0c8,0xfff0c8][q],F(s,.12),.9,z0-.24+q*.24,.14,.06);E([0xf7a8c0,0x9fe0c8,0xfff0c8][q],F(s,.12),.94,z0-.24+q*.24,.12,.07,.12)}
        for(let q=0;q<4;q++)b(q%2?cream:0xf28fb0,F(s,.12),.42,z0-.3+q*.2,.235,.6,.1)
        // giant cone on the awning, scoops in the three flavours
        K(0xd9a25a,F(s,.3),3.12,-1.5,.32,.46,.32).rotation.x=Math.PI
        for(let q=0;q<3;q++)E([0xfff0c8,0x9fe0c8,0xf7a8c0][q],F(s,.3),3.38+q*.2,-1.5,.38-q*.05,.3,.38-q*.05)
        E(red,F(s,.3),3.86,-1.5,.11,.11,.11);D(gold,F(s,.3),2.98,-1.5,.36,.04)
        // blade menu board above head height, facing the street's south end
        twig(v(F(s,0),2.3,-1.06),v(F(s,.42),2.3,-1.06),.02,0x3d3532)
        b(0xa0445c,F(s,.24),1.88,-1.06,.42,.74,.04)
        sign('icecream',board('#fff3e2','#a0445c',[['铃铛',46,0,.17],['冰淇淋',40,0,.42],['每球 3 金币',24,'#5b3a2a',.66],['● 营业中',24,'#2f8a5c',.86]]),128,180,F(s,.24),1.88,-1.035,.36,.66)
      }
      // west: 风铃纪念品店, hat stand and a curtain of little chimes under the awning
      {
        const s=-1,z0=-2.25
        b(0x8b5d47,F(s,.1),.38,z0,.2,.76,.7);b(cream,F(s,.12),.78,z0,.24,.05,.74)
        for(let q=0;q<3;q++){
          const z=z0-.24+q*.24,c=[teal,0xd9576f,0x5d4a86][q]
          D(0x3d3532,F(s,.12),.92,z,.03,.24);D(c,F(s,.12),1.1,z,.14,.12);D(c,F(s,.12),1.04,z,.22,.02);D(gold,F(s,.12),1.06,z,.15,.025)
        }
        for(let q=0;q<4;q++)E(colors[q+1],F(s,.13),.55,z0-.27+q*.18,.1,.12,.08)
        twig(v(F(s,0),2.3,-1.06),v(F(s,.42),2.3,-1.06),.02,0x3d3532)
        b(0x2f6f69,F(s,.24),1.88,-1.06,.42,.74,.04)
        sign('souvenir',board('#f1fbf6','#2f6f69',[['风铃',44,0,.17],['纪念品',40,0,.42],['帽子 · 挂件',24,'#5b3a2a',.66],['● 营业中',24,'#2f8a5c',.86]]),128,180,F(s,.24),1.88,-1.035,.36,.66)
        // chimes sway on their own little group
        const chimes=game.makeObj13(()=>{
          for(let q=0;q<5;q++){
            const z=-.6+q*.3
            D(0xe8dcc0,0,-.1,z,.01,.2);K(q%2?0xbfe6ee:gold,0,-.24,z,.13,.12,.13);D(0x3d3532,0,-.36,z,.008,.12);b(colors[q%6],0,-.48,z,.07,.14,.01)
          }
        })
        chimes.position.set(F(s,.42),2.44,-1.95);game.batch(chimes)
        game.motions.push(()=>{chimes.rotation.x=.06*Math.sin(game.clock*1.4);chimes.rotation.z=.08*Math.sin(game.clock*1.9)})
      }
    }

    // ── 湖畔猫爪餐厅: dining hall in the plot's north-west, a lakeside terrace facing the shore path ──
    // The swing-chair ride turns at (11.8,-9.4); everything taller than a railing keeps 4.3 m clear of it.
    function restaurant(){
      const wall=0xfff1dc,roof=0xc9774f,trim=0x8b4836,deck=0xc89a63,deck2=0xb8874f
      const X0=10.8,X1=13.2,Z0=-17.8,Z1=-14.55,cx=(X0+X1)/2,cz=(Z0+Z1)/2
      // hall: plinth, walls, cornice, south windows, east door with a paw canopy
      b(0xd8c8a8,cx,.12,cz,X1-X0+.2,.24,Z1-Z0+.2)
      b(wall,cx,1.3,cz,X1-X0,2.2,Z1-Z0)
      b(trim,cx,2.44,cz,X1-X0+.14,.1,Z1-Z0+.14)
      for(let q=0;q<3;q++){
        const x=X0+.45+q*.75
        b(trim,x,1.25,Z1+.01,.56,1.04,.05);glow(b(lit?0xfff1c4:0xbfe6ee,x,1.27,Z1+.03,.46,.9,.04))
        b(cream,x,1.27,Z1+.05,.03,.9,.02);b(cream,x,.72,Z1+.08,.62,.05,.12)
        for(let k=0;k<3;k++)E(colors[(q+k)%6],x-.18+k*.18,.8,Z1+.1,.12,.1,.1)
      }
      for(const z of [-17.2,-16.3]){b(trim,X1+.01,1.25,z,.05,1.04,.58);glow(b(lit?0xfff1c4:0xbfe6ee,X1+.03,1.27,z,.04,.9,.48))}
      const dz=-15.25
      b(trim,X1+.01,.95,dz,.06,1.9,.7);b(0x7c4a32,X1+.03,.88,dz,.04,1.66,.56);E(gold,X1+.06,.9,dz+.2,.06,.06,.06)
      // paw-print canopy over the door: a pad and four toes
      b(roof,X1+.3,2.05,dz,.62,.06,.9)
      E(0xffe7d6,X1+.62,2.05,dz,.06,.3,.36)
      for(const [oz,dy] of [[-.22,.22],[-.08,.3],[.08,.3],[.22,.22]])E(0xffe7d6,X1+.62,2.05+dy-.06,dz+oz,.05,.11,.1)
      // hip roof with a ridge chime and a south gable board carrying the name
      game.mesh(pyr,roof,cx,3.02,cz,(X1-X0+.5)*1.4142,1.05,(Z1-Z0+.5)*1.4142)
      b(trim,cx,3.56,cz,.12,.12,.12);D(gold,cx,3.8,cz,.04,.4);K(gold,cx,3.66,cz,.2,.16,.2)
      b(trim,cx,2.82,Z1+.1,2.1,.66,.08);b(cream,cx,2.82,Z1+.14,1.96,.54,.04)
      sign('restaurant',board('#fff4dc','#8b4836',[['湖畔猫爪餐厅',58,0,.42],['LAKESIDE · PAW KITCHEN',20,'#c9774f',.82]]),420,110,cx,2.82,Z1+.17,1.9,.48)
      for(const s of [-1,1]){E(0xffe7d6,cx+s*1.12,2.82,Z1+.15,.2,.18,.04);for(let k=0;k<3;k++)E(0xffe7d6,cx+s*1.12+(k-1)*.08,2.92+(k%2)*.03,Z1+.15,.06,.07,.03)}
      b(0xb4694c,X0+.45,3.3,Z0+.6,.34,.9,.34);b(0x5b3b33,X0+.45,3.78,Z0+.6,.42,.06,.42)
      // terrace deck between the hall and the shore path; a low railing open toward the queue point
      const TX0=X1,TX1=15.55,TZ0=-17.8,TZ1=-11.75
      b(deck2,(TX0+TX1)/2,.06,(TZ0+TZ1)/2,TX1-TX0,.12,TZ1-TZ0)
      for(let z=TZ0+.15;z<TZ1;z+=.3)b(Math.round(z*10)%2?deck:0xd2a874,(TX0+TX1)/2,.125,z,TX1-TX0-.04,.012,.26)
      // patio in front of the hall's south windows
      b(deck2,cx,.06,-14.05,X1-X0,.12,1.0)
      for(let x=X0+.15;x<X1;x+=.3)b(Math.round(x*10)%2?deck:0xd2a874,x,.125,-14.05,.26,.012,.96)
      const rail=(x0,z0,x1,z1)=>{
        const len=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(len/.6))
        for(let k=0;k<=n;k++){const x=x0+(x1-x0)*k/n,z=z0+(z1-z0)*k/n;b(cream,x,.4,z,.07,.56,.07);E(gold,x,.7,z,.09,.09,.09)}
        b(cream,(x0+x1)/2,.64,(z0+z1)/2,.05,.05,len,0,0,Math.atan2(x1-x0,z1-z0))
      }
      rail(TX1,TZ0,TX1,-14.4);rail(TX1,-13.2,TX1,TZ1);rail(TX1,TZ1,TX0,TZ1);rail(TX0,TZ0,TX1,TZ0);rail(TX0,TZ1,TX0,-13.55);rail(X0,-13.55,TX0,-13.55)
      // entrance arch with lanterns, planters, and a menu easel facing the path's south end
      for(const z of [-14.4,-13.2])b(trim,15.5,1.05,z,.1,2.1,.1)
      b(trim,15.5,2.12,-13.8,.12,.12,1.4);b(cream,15.5,2.12,-13.8,.14,.06,1.24)
      for(let k=0;k<4;k++)glow(E([0xffd56a,0xf18b79,0xbfe6ee,0xffd56a][k],15.5,1.94-.04*(k%2),-14.25+k*.3,.12,.15,.12))
      for(const z of [-14.78,-12.85]){D(0xc8784c,15.27,.32,z,.34,.4);for(let k=0;k<3;k++)E([0xff9db8,0xffd56a,0xffffff][k],15.27+.08*Math.cos(k*2.1),.56,z+.08*Math.sin(k*2.1),.14,.12,.14)}
      for(const s of [-1,1])b(0x6a4a33,15.22+s*.18,.5,-12.05,.04,1,.04,0,s*.12)
      b(trim,15.22,.72,-12.03,.56,.64,.02);b(0x24302f,15.22,.72,-12.01,.5,.58,.02)
      sign('menu12',board('#24302f','#fff3d2',[['今日推荐',30,'#ffd56a',.14],['猫爪蛋包饭',24,0,.38],['湖鲜小馄饨',24,0,.58],['风铃松饼塔',24,0,.78]]),128,150,15.22,.72,-11.995,.46,.54)
      // the family table: long table along z with four chairs and Lion's seat at the north end
      const table=(x,z,w,dd)=>{b(cream,x,.62,z,w,.05,dd);b(0xe98c74,x,.645,z,w*.5,.008,dd*.92);for(const i of [-1,1])for(const j of [-1,1])b(0x6a4a33,x+i*(w/2-.08),.32,z+j*(dd/2-.08),.06,.6,.06)}
      const chair=(x,z,ry)=>{b(0x8b5d47,x,.36,z,.34,.05,.34,0,0,ry);b(0x8b5d47,x-.15*Math.sin(ry),.56,z-.15*Math.cos(ry),.34,.4,.04,0,0,ry);for(const i of [-1,1])for(const j of [-1,1])b(0x6a4a33,x+i*.13,.17,z+j*.13,.04,.34,.04)}
      table(14.4,-16.4,.72,1.3)
      for(const z of [-16.75,-16.05]){chair(13.83,z,Math.PI/2);chair(14.97,z,-Math.PI/2)}
      chair(14.4,-17.35,0)
      // café tables: striped umbrellas only where the swing ride's seats never reach
      const cafe=(x,z,c,a0)=>{
        D(cream,x,.6,z,.62,.04);D(0x6a4a33,x,.3,z,.06,.6);D(0x6a4a33,x,.03,z,.34,.04)
        for(const a of [a0,a0+Math.PI])chair(x+.48*Math.sin(a),z+.48*Math.cos(a),a+Math.PI)
        if(!c){D(0xbfe6ee,x,.7,z,.08,.14);for(let k=0;k<3;k++)E(colors[k],x+.05*Math.cos(k*2.1),.8,z+.05*Math.sin(k*2.1),.08,.07,.08);return}
        D(0xeadfc8,x,1.15,z,.04,1.2)
        for(let k=0;k<8;k++)game.mesh(game.geo.umb12l??=new T.ConeGeometry(.5,1,3,1,true,0,tau/8),k%2?cream:c,x,1.82,z,1,.32,1,0,k*tau/8)
        E(gold,x,2.0,z,.08,.08,.08)
      }
      for(const [x,z,c,a] of CAFES)cafe(x,z,c,a)
      // a low flower trough between the family table and the entrance keeps the view to the table open
      b(0x8b5d47,14.75,.22,-14.95,.9,.28,.36);b(0x5d9a4e,14.75,.38,-14.95,.84,.05,.3)
      for(let k=0;k<5;k++)E([0xff9db8,0xffd56a,0xffffff,0xf27b6b,0xc79bf0][k],14.43+k*.16,.46,-14.95+(k%2?.07:-.07),.15,.13,.15)
      // lantern string over the family table
      for(const z of [-17.65,-14.6])b(trim,15.45,1.15,z,.06,2.3,.06)
      for(let k=0;k<7;k++){const z=-17.55+k*.48,y=2.18-.18*Math.sin(Math.PI*k/6);glow(E(colors[k%6],15.45,y,z,.14,.16,.14))}
    }

    // ── 气球车 on the plaza: a small cart (blocked), a bobbing bunch of balloons cut away when Lion is behind ──
    function cart(){
      const sp=SPOT('balloons'),[x,z]=sp.at
      block(x,z,1.0,.62)
      b(0xff8a5c,x,.62,z,1,.5,.6);b(cream,x,.9,z,1.06,.05,.66);b(gold,x,.62,z+.31,1,.08,.02)
      for(let q=0;q<4;q++)b(q%2?cream:0xff8a5c,x-.37+q*.25,.6,z+.31,.2,.36,.015)
      for(const s of [-1,1]){const w=D(0x3d3532,x+s*.38,.2,z+.32,.34,.06);w.rotation.x=Math.PI/2;D(gold,x+s*.38,.2,z+.35,.12,.04).rotation.x=Math.PI/2}
      D(0x3d3532,x-.38,.2,z-.32,.34,.06).rotation.x=Math.PI/2;D(0x3d3532,x+.38,.2,z-.32,.34,.06).rotation.x=Math.PI/2
      b(0x3d3532,x+.62,.95,z,.04,.04,.5);for(const s of [-1,1])b(0x3d3532,x+.56,.86,z+s*.22,.12,.04,.04)
      D(0xeadfc8,x-.3,1.4,z,.05,1)
      sign('balloon12',board('#ff8a5c','#fff7e8',[['气球',44,0,.5]]),128,64,x,.66,z+.33,.52,.26)
      const bunch=[]
      for(let g=0;g<1;g++){
        const o=game.makeObj13(()=>{
          for(let k=0;k<11;k++){
            const n=k,a=n*2.4,r=.18+.12*(n%3),bx=r*Math.cos(a),bz=r*Math.sin(a)*.7,by=1.15+.25*(n%3)+.08*(n%4)
            b(0xf6efe0,bx/2,by/2,bz/2,.012,by,.012,0,-bx*.4)
            const c=[0xe85d5d,0xffbc3d,0x3fa79a,0xff9db8,0x7cc6d9,0xb79be0][n%6]
            E(c,bx,by+.2,bz,.32,.38,.32);E(0xffffff,bx-.07,by+.3,bz+.12,.06,.08,.03)
            if(n%3===0)for(const s of [-1,1])K(c,bx+s*.09,by+.38,bz,.09,.12,.06)
          }
        })
        o.position.set(x-.3,.9,z);game.batch(o);bunch.push(o)
      }
      game.motions.push(()=>{
        const t=game.clock,p=game.cat.position,behind=p.z<z-.2&&p.z>z-3.4&&Math.abs(p.x-x)<1.4
        bunch.forEach((o,g)=>{o.visible=!behind;o.rotation.z=.07*Math.sin(t*1.2+g*2);o.rotation.x=.05*Math.sin(t*.9+g);o.position.y=.9+.05*Math.sin(t*1.7+g*1.3)})
      })
    }

    // ── crowd: guests, families, staff and queues share five instanced shapes ──
    function people(){
      const Q=new T.Group().quaternion.constructor,Eu=new T.Group().rotation.constructor
      const G=[game.cube,ball,game.geo.body12l??=new T.CylinderGeometry(.36,.5,1,8),cone,tube,mid]
      const TRI=G.map(g=>(g.index?g.index.count:g.attributes.position.count)/3)
      const BOX=0,BALL=1,BODY=2,CONE=3,CYL=4,TUFT=5
      const q=new Q(),eu=new Eu(),up=v(0,1,0),one=v(1,1,1),tmp=v(0,0,0),tmp2=v(0,0,0)
      const persons=[]
      let seed=7+(game.phase||0)*31
      const rnd=()=>(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296
      const pick=a=>a[Math.floor(rnd()*a.length)]
      const SKIN=[0xffd7b5,0xf3c39b,0xe0a982,0xc98f6b,0xffe2c8],HAIR=[0x3a2a24,0x5a3a2a,0x2a2222,0x8a5a3a,0xc9894a,0x6b4a3a,0x1f1a1a,0xd9b38c]
      const SHIRT=[0xf28f79,0x6fb3c9,0xf2c45a,0x8cc46f,0xc79bf0,0xff9db8,0xf6efe0,0x5d8fd6,0xe5674f,0x7fd1b9,0xffb36b]
      const PANTS=[0x405d76,0x3b4b5c,0x6b5a4a,0xe9dcc0,0x2f3b46,0x8a6a5a,0x5f7a8c],SHOE=[0x3a2a24,0xf6efe0,0x5a3a2a,0xd94c45,0x37504f]
      // winter guests wear scarves and knitted hats
      const winter=kit.season===3
      // Parts live in a bone frame: 0 body, 1 head, 2 arm at -x, 3 arm at +x, 4 leg -x, 5 leg +x, 6 prop
      function person(o={}){
        const kid=!!o.kid,k=kid?1.28:1,parts=[]
        const add=(g,c,bone,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0,fine=0)=>{
          const m=new T.Matrix4().compose(v(x,y,z),new Q().setFromEuler(new Eu(rx,ry,rz)),v(sx,sy,sz))
          parts.push({g,bone,m,c:new T.Color(c),fine})
        }
        const skin=o.skin??pick(SKIN),hair=o.hair??pick(HAIR),shirt=o.shirt??pick(SHIRT),pants=o.pants??pick(PANTS),shoe=o.shoe??pick(SHOE)
        for(const s of [4,5]){add(BOX,o.dress?skin:pants,s,0,-.22,0,.12,.46,.13);add(BOX,shoe,s,0,-.46,.03,.14,.08,.21,0,0,0,1)}
        if(o.dress){add(BODY,o.dress,0,0,.66,0,.58,.42,.46);add(BODY,shirt,0,0,.9,0,.38,.3,.3)}
        else add(BODY,shirt,0,0,.76,0,.44,.56,.32)
        for(const s of [2,3]){add(BOX,shirt,s,0,-.12,0,.1,.25,.11);add(BOX,skin,s,0,-.33,0,.085,.2,.09)}
        add(BALL,skin,1,0,.22*k,0,.44*k,.42*k,.42*k)
        const style=o.style??pick(['short','short','long','bun','tails','cap','sun','ears'])
        add(TUFT,hair,1,0,.29*k,-.04*k,.47*k,.36*k,.46*k)
        if(style==='long')add(TUFT,hair,1,0,.1*k,-.13*k,.42*k,.46*k,.24*k)
        if(style==='bun')add(TUFT,hair,1,0,.5*k,-.1*k,.18*k,.17*k,.18*k)
        if(style==='tails')for(const s of [-1,1])add(TUFT,hair,1,s*.24*k,.16*k,-.06*k,.13*k,.2*k,.13*k,0,0,0,1)
        const hat=o.hat??pick(SHIRT)
        if(style==='cap'||o.uniform){add(TUFT,hat,1,0,.36*k,-.01*k,.48*k,.24*k,.48*k);add(CYL,hat,1,0,.33*k,.18*k,.3*k,.03*k,.24*k);if(o.uniform)add(CYL,cream,1,0,.37*k,0,.47*k,.05*k,.47*k)}
        if(style==='sun'&&!winter){add(CYL,0xf2d79a,1,0,.4*k,0,.74*k,.03*k,.74*k);add(TUFT,0xf2d79a,1,0,.44*k,0,.42*k,.22*k,.42*k);add(CYL,pick(SHIRT),1,0,.43*k,0,.44*k,.04*k,.44*k,0,0,0,1)}
        if(style==='ears')for(const s of [-1,1]){add(CONE,o.earC??pick([0xffbc3d,0x267877,0xe85d5d,0xff9db8]),1,s*.13*k,.48*k,0,.13*k,.15*k,.07*k,0,0,-s*.25)}
        if(winter&&!o.uniform&&style!=='cap'&&style!=='ears'&&rnd()<.5)add(TUFT,pick([0xd94c45,0xf6efe0,0x267877,0xffbc3d]),1,0,.38*k,-.02*k,.48*k,.3*k,.48*k)
        if(winter&&!o.uniform)add(CYL,pick([0xd94c45,0xf6efe0,0x267877,0xffbc3d,0x9974bb]),0,0,1.03,0,.36,.08,.3)
        for(const s of [-1,1])add(BOX,0x382a31,1,s*.085*k,.2*k,.205*k,.045*k,.06*k,.03,0,0,0,1)
        if(o.uniform){add(TUFT,gold,0,.08,.92,.12,.07,.07,.04,0,0,0,1);add(CONE,red,0,0,1.0,.1,.12,.1,.05,Math.PI,0,0,1)}
        // props (prop bone 6 is positioned per frame from the body)
        if(o.prop==='balloon'){
          const c=o.propC??pick([0xe85d5d,0xffbc3d,0x3fa79a,0xff9db8,0x7cc6d9])
          add(TUFT,c,6,0,0,0,.36,.42,.36);add(TUFT,0xffffff,6,-.07,.1,.12,.07,.09,.03,0,0,0,1)
          for(const s of [-1,1])add(CONE,c,6,s*.1,.18,0,.1,.12,.06,0,0,-s*.3,1)
          add(BOX,0xf6efe0,0,.33,1.35,.04,.012,1.6,.012,0,0,-.08)
        }
        if(o.prop==='icecream'){
          add(CONE,0xd9a25a,3,0,-.44,.07,.09,.16,.09,Math.PI+1.1)
          add(TUFT,o.propC??pick([0xf7a8c0,0x9fe0c8,0xfff0c8]),3,0,-.4,.17,.13,.12,.13)
        }
        if(o.prop==='bag')add(BOX,o.propC??teal,3,0,-.52,0,.06,.2,.22)
        if(o.prop==='broom'){
          add(BOX,0x8b5d47,6,0,-.45,.33,.035,1.08,.035,-.55)
          add(BOX,0xd9b36a,6,0,-.93,.62,.3,.16,.08,-.55)
        }
        if(o.prop==='stroller'){
          const c=o.propC??pick([teal,0x5d8fd6,0xe98c74,0x9974bb])
          add(BOX,c,6,0,.44,.62,.46,.26,.64);add(TUFT,c,6,0,.62,.44,.48,.46,.38);add(TUFT,skin,6,0,.62,.68,.16,.15,.16,0,0,0,1)
          add(BOX,0x3d3532,6,0,.86,.18,.42,.03,.03);for(const s of [-1,1])add(BOX,0x3d3532,6,s*.2,.66,.24,.03,.44,.03,-.4)
          for(const s of [-1,1])for(const f of [.38,.86])add(CYL,0x2f2f33,6,s*.22,.11,f,.17,.04,.17,0,0,Math.PI/2)
        }
        const p={parts,kid,s:(o.s??(kid?.62:1.04+rnd()*.12)),x:0,z:0,y:0,yaw:0,mode:o.mode??'idle',ph:rnd()*tau,k:rnd(),fixA:o.fixA,fixB:o.fixB,prop:o.prop,on:true}
        p.h=p.s*(1.04+.48*k)
        persons.push(p)
        return p
      }
      // ── walk graph from the layout table: polyline nodes, discs, rect grids, the hub ring ──
      const ok=(x,z)=>game.free(x,z)&&(!P.onWater(x,z)||P.onBridge(x,z))
      const N=[],adj=[],sid=[],W=[]
      const node=(x,z,s)=>{N.push([x,z]);adj.push([]);sid.push(s);return N.length-1}
      const link=(a,c,w)=>{if(a===c||adj[a].some(l=>l[0]===c))return;adj[a].push([c,w]);adj[c].push([a,w])}
      const clear=(a,c)=>{const [x0,z0]=N[a],[x1,z1]=N[c],n=Math.ceil(Math.hypot(x1-x0,z1-z0)/.22);for(let i=0;i<=n;i++)if(!ok(x0+(x1-x0)*i/n,z0+(z1-z0)*i/n))return false;return true}
      function graph(){
        [...P.WALK,...P.BRIDGE].forEach((s,i)=>{
          if(s.t==='exit')return
          if(s.k==='s'){
            const [pts,w]=s.v;let prev=node(...pts[0],i)
            for(let j=1;j<pts.length;j++){
              const [a,c]=pts[j-1],[x,z]=pts[j],n=Math.max(1,Math.ceil(Math.hypot(x-a,z-c)/2.2))
              for(let m=1;m<=n;m++){const id=node(a+(x-a)*m/n,c+(z-c)*m/n,i);link(prev,id,w);prev=id}
            }
          }else if(s.k==='c'){
            const [x,z,r]=s.v,c=node(x,z,i)
            if(r>2.3)for(let j=0;j<6;j++){const id=node(x+r*.55*Math.cos(j*tau/6),z+r*.55*Math.sin(j*tau/6),i);link(c,id,r)}
          }else if(s.k==='a'){
            const [x,z,r0,r1]=s.v,r=(r0+r1)/2,n=16,ids=[]
            for(let j=0;j<n;j++)ids.push(node(x+r*Math.cos(j*tau/n),z+r*Math.sin(j*tau/n),i))
            ids.forEach((id,j)=>link(id,ids[(j+1)%n],r1-r0))
          }else{
            const [x0,x1,z0,z1]=s.v,nx=Math.max(1,Math.round((x1-x0-2)/2.1)+1),nz=Math.max(1,Math.round((z1-z0-2)/2.1)+1),ids=[]
            for(let a=0;a<nx;a++)for(let c=0;c<nz;c++){
              const x=nx>1?x0+1+(x1-x0-2)*a/(nx-1):(x0+x1)/2,z=nz>1?z0+1+(z1-z0-2)*c/(nz-1):(z0+z1)/2
              ids.push(node(x,z,i))
              if(a)link(ids.at(-1),ids.at(-1-nz),1.8);if(c)link(ids.at(-1),ids.at(-2),1.8)
            }
          }
        })
        for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++){
          if(sid[i]===sid[j])continue
          const dd=Math.hypot(N[i][0]-N[j][0],N[i][1]-N[j][1]);if(dd<2.7)link(i,j,1.4)
        }
        // drop nodes off the walk (benches, piers, the lake) and edges that cross grass, water or walls
        const dead=N.map(([x,z])=>!ok(x,z))
        for(let i=0;i<N.length;i++)adj[i]=dead[i]?[]:adj[i].filter(([j])=>!dead[j]&&clear(i,j))
        // keep the part connected to the gate
        let start=0,best=1e9
        N.forEach(([x,z],i)=>{const dd=Math.hypot(x-P.GATE[0],z-P.GATE[1]);if(!dead[i]&&dd<best){best=dd;start=i}})
        const seen=new Set([start]),stack=[start]
        while(stack.length){const i=stack.pop();for(const [j] of adj[i])if(!seen.has(j)){seen.add(j);stack.push(j)}}
        N.forEach((_,i)=>{if(!seen.has(i))adj[i]=[]})
        return [...seen]
      }
      function dijkstra(a,goal){
        const n=N.length,dist=new Float64Array(n).fill(1e9),from=new Int32Array(n).fill(-1),done=new Uint8Array(n)
        dist[a]=0
        for(;;){
          let u=-1,m=1e9;for(const i of live)if(!done[i]&&dist[i]<m){m=dist[i];u=i}
          if(u<0||u===goal)break
          done[u]=1
          for(const [j] of adj[u]){const dd=m+Math.hypot(N[u][0]-N[j][0],N[u][1]-N[j][1]);if(dd<dist[j]){dist[j]=dd;from[j]=u}}
        }
        if(goal===a||from[goal]<0)return []
        const path=[];for(let u=goal;u>=0&&u!==a;u=from[u])path.unshift(u)
        return path
      }
      const QUEUES=[...P.STATIONS,...P.SPOTS].map(s=>s.queue)
      const nearQueue=(x,z,r)=>QUEUES.some(([a,c])=>Math.hypot(x-a,z-c)<r)
      let live=[],rest=[],pois=[]
      // ── walkers: singles, couples holding hands, families, kids with balloons, a pram ──
      const units=[]
      function unit(members,speed){
        const u={members,speed,lane:(rnd()*2-1)*.8,a:0,c:0,t:0,len:1,path:[],wait:rnd()*3,face:null,w:2,dir:[0,1]}
        units.push(u);return u
      }
      const mem=(p,side=0,back=0)=>{p.side=side;p.back=back;p.mode='walk';return {p,side,back}}
      const phase=game.phase||0,day=phase<2
      const count=[24,29,26,20][phase]
      let made=0
      const plan=[]
      // hold: adult arm toward a partner on its +x side (3) or -x side (2); kids raise the arm to reach up
      const SIZE={single:1,couple:2,family:3,family4:4,pram:2,kids:2},ORDER=['single','couple','family','family4','single','couple','single','kids']
      for(let n=0;made<count;n++){
        let kind=ORDER[n%8];if(kind==='family'&&n%16===2)kind='pram'
        if(SIZE[kind]>count-made)kind='single'
        plan.push([kind]);made+=SIZE[kind]
      }
      for(const [kind] of plan){
        if(kind==='single'){const pr=pick(day?['icecream','bag',null,null,'icecream']:['bag',null,null]);unit([mem(person({prop:pr,fixB:pr==='icecream'?[-1.1,0]:null,style:pr==='bag'?'ears':undefined}))],.75+rnd()*.25)}
        else if(kind==='couple'){
          const a=person({fixB:[0,.2]}),c=person({fixA:[0,-.2],dress:rnd()<.5?pick([0xf28f79,0xc79bf0,0x7fd1b9,0xffb36b]):0,style:pick(['long','bun','ears','sun'])})
          unit([mem(a,-.3),mem(c,.3)],.7+rnd()*.15)
        }else if(kind==='family'||kind==='family4'){
          const a=person({fixB:[0,.12]}),kd=person({kid:true,fixA:[-.15,-1.0],prop:day&&rnd()<.6?'balloon':null}),m=[mem(a,-.42),mem(kd,.16)]
          m[1].p.fixB=m[1].p.prop==='balloon'?[-.35,.1]:null
          m.push(mem(person({dress:rnd()<.5?pick([0xf28f79,0xc79bf0,0x7fd1b9]):0,prop:pick(['bag',null])}),.18,.75))
          if(kind==='family4')m.push(mem(person({kid:true,style:pick(['tails','ears','cap']),prop:day?'icecream':null,fixB:day?[-1.1,0]:null}),-.3,.72))
          unit(m,.62)
        }else if(kind==='pram'){
          unit([mem(person({prop:'stroller',fixA:[-1.15,0],fixB:[-1.15,0]}),0),mem(person({style:pick(['long','sun'])}),.5,.35)],.55)
        }else{
          const a=person({kid:true,prop:'balloon',fixB:[-.35,.1],style:'tails'}),c=person({kid:true,style:pick(['cap','ears','short'])})
          unit([mem(a,-.2),mem(c,.22)],.85)
        }
      }
      // the sweeper keeps to the street, plaza and hub ring
      const sweeper=person({uniform:true,shirt:0x3f8a7c,pants:cream,prop:'broom',fixA:[-.8,.15],fixB:[-.8,-.15],mode:'walk'})
      const sweep=unit([mem(sweeper)],.32);sweep.zone=(x,z)=>z>-21&&z<1&&Math.abs(x)<8;sweeper.mode='sweep'
      // staff, queues, diners and the float crew are placed once every add-on has built its blocks
      const fixed=[],crew=[]
      let ready=false,flt=null
      function settle(){
        ready=true
        live=graph()
        rest=live.filter(i=>!nearQueue(...N[i],1.25)&&adj[i].length)
        // points of interest: walk nodes 2-5 m from each ride or shop queue, away from the queue rings
        pois=[]
        for(const s of [...P.STATIONS,...P.SPOTS]){
          const [qx,qz]=s.queue
          for(const i of rest){const dd=Math.hypot(N[i][0]-qx,N[i][1]-qz);if(dd>1.6&&dd<4.6)pois.push([i,s.at])}
        }
        for(const u of units){
          const pool=u.zone?rest.filter(i=>u.zone(...N[i])):rest
          u.pool=pool.length?pool:rest
          const i=pick(u.pool);u.a=u.c=i;place(u)
          route(u);u.t=rnd()*u.len
          for(const m of u.members){m.p.x=N[i][0];m.p.z=N[i][1]}
        }
        queues();staff();diners()
        if(day)float()
      }
      function route(u){
        let goal,face=null
        if(!u.zone&&rnd()<.55&&pois.length){const [i,at]=pick(pois);goal=i;face=at}
        else goal=pick(u.pool)
        u.path=dijkstra(u.c,goal);u.face=face
        if(!u.path.length){u.wait=1+rnd()*2;return}
        u.a=u.c;u.c=u.path.shift();place(u)
      }
      function place(u){
        const [x0,z0]=N[u.a],[x1,z1]=N[u.c]
        u.len=Math.hypot(x1-x0,z1-z0)||.001;u.t=0;u.dir=[(x1-x0)/u.len,(z1-z0)/u.len]
        u.w=adj[u.a].find(l=>l[0]===u.c)?.[1]??1.4
      }
      function stepUnit(u,dt){
        if(u.wait>0){u.wait-=dt;if(u.wait<=0)route(u);return false}
        u.t+=u.speed*dt
        while(u.t>=u.len){
          u.t-=u.len
          if(!u.path.length){u.t=u.len;u.wait=u.face?3+rnd()*5:.5+rnd()*2;return false}
          u.a=u.c;u.c=u.path.shift();const t=u.t;place(u);u.t=t
        }
        return true
      }
      // ── queues beside each ride's queue ring (never on it, never south of Lion standing in it) ──
      function spotLine(s,len){
        const [qx,qz]=s.queue,[ax,az]=s.at,l=Math.hypot(ax-qx,az-qz)||1,ux=(ax-qx)/l,uz=(az-qz)/l
        let best=null
        for(const side of [1,-1])for(const turn of [0,.5,-.5,1.1,-1.1]){
          const sx=-uz*side,sz=ux*side,c=Math.cos(turn),sn=Math.sin(turn),dx=-(ux*c-uz*sn),dz=-(uz*c+ux*sn)
          const pts=[];let score=0
          for(let j=0;j<len;j++){
            const x=qx+sx*1.05+ux*.2+dx*.6*j,z=qz+sz*1.05+uz*.2+dz*.6*j
            const hide=QUEUES.some(([a,cz])=>z-cz>0&&z-cz<2.1&&Math.abs(x-a)<.8)
            if(!ok(x,z)||nearQueue(x,z,.95)||hide)break
            pts.push([x,z]);score+=1-z*.001
          }
          if(!best||score>best.score)best={score,pts,face:Math.atan2(-dx,-dz)}
        }
        return best
      }
      function queues(){
        const base=[3,5,4,2][phase]
        ;[...P.STATIONS,...P.SPOTS.filter(s=>s.kind==='ride')].forEach((s,n)=>{
          const len=Math.max(2,Math.min(6,base+Math.floor(hash(n,phase+1)*3)-1)),line=spotLine(s,len)
          line.pts.forEach(([x,z],j)=>{
            const kidN=rnd()<.3,p=person({kid:kidN,prop:kidN&&day&&rnd()<.4?'balloon':null,fixB:kidN?[-.35,.1]:null})
            p.x=x;p.z=z;p.yaw=line.face+(rnd()-.5)*.5;p.mode='idle';fixed.push(p)
          })
        })
      }
      // ── staff: an attendant waving at every ride, the balloon seller, a waiter at the restaurant ──
      function staff(){
        for(const s of [...P.STATIONS,...P.SPOTS.filter(s=>s.kind==='ride')]){
          const [qx,qz]=s.queue
          let best=null
          for(const r of [1.05,1.35])for(let j=0;j<16;j++){
            const a=j*tau/16,x=qx+r*Math.cos(a),z=qz+r*Math.sin(a)
            if(P.onWater(x,z)&&!P.onBridge(x,z))continue
            if(game.blocks.some(([bx,bz,w,dd])=>Math.abs(x-bx)<w-.12&&Math.abs(z-bz)<dd-.12))continue
            const hide=QUEUES.some(([a2,c])=>z-c>0&&z-c<2.1&&Math.abs(x-a2)<.8)
            if(hide||nearQueue(x,z,.95)||fixed.some(p=>Math.hypot(p.x-x,p.z-z)<.5))continue
            const sc=(ok(x,z)?2:P.onWalk(x,z)?1:0)-Math.hypot(x-s.at[0],z-s.at[1])*.05-z*.01
            if(!best||sc>best.sc)best={sc,x,z}
          }
          if(!best)continue
          const p=person({uniform:true,shirt:teal,pants:cream,shoe:0x3a2a24,mode:'wave'})
          p.x=best.x;p.z=best.z;p.yaw=Math.atan2(qx-best.x,qz-best.z);p.waveK=rnd()*9;fixed.push(p)
        }
        const [bx,bz]=SPOT('balloons').at
        const seller=person({uniform:true,shirt:0xff8a5c,pants:cream,hat:0xffbc3d,mode:'wave',prop:'balloon',propC:0xe85d5d,fixB:[-.4,.1]})
        seller.x=bx+.62;seller.z=bz-.62;seller.yaw=Math.atan2(-1,1);fixed.push(seller)
        const waiter=person({uniform:true,shirt:cream,pants:0x3d3532,hat:0xc9774f,mode:'idle',fixB:[-1.3,0]})
        waiter.parts.push({g:CYL,bone:3,m:new T.Matrix4().compose(v(0,-.44,.08),new Q().setFromEuler(new Eu(1.3,0,0)),v(.34,.02,.34)),c:new T.Color(0xf6efe0),fine:1})
        waiter.x=13.65;waiter.z=-14.45;waiter.yaw=Math.PI/2;fixed.push(waiter)
      }
      // ── two couples having tea under the patio umbrellas ──
      function diners(){
        for(const [x,z,,a0] of CAFES)for(const a of [a0,a0+Math.PI]){
          const p=person({mode:'sit'});p.x=x+.48*Math.sin(a);p.z=z+.48*Math.cos(a);p.yaw=a+Math.PI;p.y=.05;fixed.push(p)
        }
      }
      // ── the daytime float: a wind-chime cat on a flower wagon, two dancers walking alongside ──
      function float(){
        const route=P.PARADE,segs=[];let total=0
        for(let i=1;i<route.length;i++){const [a,c]=route[i-1],[x,z]=route[i],l=Math.hypot(x-a,z-c);segs.push([a,c,x,z,l,total]);total+=l}
        const at=s=>{s=((s%total)+total)%total;for(const [a,c,x,z,l,o] of segs)if(s<=o+l){const f=(s-o)/l;return [a+(x-a)*f,c+(z-c)*f,Math.atan2(x-a,z-c)]}return [route[0][0],route[0][1],0]}
        const base=game.makeObj13(()=>{
          b(teal,0,.42,0,1.3,.32,2.3);b(cream,0,.6,0,1.36,.06,2.36);b(gold,0,.3,0,1.34,.06,2.34)
          for(const s of [-1,1])for(let k=0;k<7;k++){E([0xff9db8,0xffd56a,0xffffff,0xf27b6b][k%4],s*.66,.66,-1.05+k*.35,.2,.16,.2)}
          for(const s of [-1,1])for(const f of [-.75,.75]){const w=D(0x3d3532,s*.6,.2,f,.4,.08);w.rotation.z=Math.PI/2}
          // front banner board
          b(0x6a4a33,0,.9,1.12,1.1,.5,.06)
          sign('float12',board('#fff3d2','#2f7470',[['风铃巡游',46,0,.52]]),200,80,0,.9,1.155,1,.4)
        })
        game.batch(base)
        const top=game.makeObj13(()=>{
          // seated cat of cream and teal, holding up a chime
          E(cream,0,1.12,-.1,.95,.9,.9);E(cream,0,1.72,.05,.78,.7,.7);E(0xfff7ea,0,1.62,.36,.32,.22,.14)
          for(const s of [-1,1]){K(cream,s*.24,2.1,.02,.2,.28,.12,-s*.3);K(0xf7a8c0,s*.24,2.08,.07,.1,.16,.04,-s*.3);E(0x382a31,s*.13,1.76,.38,.07,.1,.04);E(cream,s*.32,.7,.3,.26,.18,.34)}
          E(0xf18b79,0,1.66,.41,.06,.05,.04);D(teal,0,1.38,0,.74,.12,.66);K(teal,.22,1.25,.32,.16,.3,.06,.3)
          E(cream,.52,1.55,.12,.2,.2,.2);b(cream,.46,1.32,.1,.14,.4,.14,0,-.35)
          D(gold,.55,1.86,.12,.03,.5);K(gold,.55,2.0,.12,.32,.26,.32);E(gold,.55,1.86,.12,.08,.08,.08)
          for(let j=0;j<3;j++)D(0xd9e9ee,.45+j*.1,1.74,.12,.04,.3)
          E(0xffb36b,-.42,.9,.65,.3,.28,.3);E(0xf7a8c0,.4,.9,.7,.28,.26,.28);E(0x9fe0c8,-.4,.88,-.8,.3,.28,.3);E(0xffd56a,.42,.86,-.82,.3,.26,.3)
          // balloon arch over the back of the wagon
          for(let k=0;k<9;k++){const a=Math.PI*k/8;E(colors[k%6],.62*Math.cos(a),.75+1.5*Math.sin(a),-1,.26,.3,.26)}
        })
        game.batch(top)
        flt={base,top,at,s:hash(game.day().length,phase)*total,total,yaw:0,wait:0}
        for(const side of [-1,1]){const p=person({uniform:true,shirt:side>0?0xf28fb0:0x7cc6d9,pants:cream,hat:gold,style:'ears',earC:gold,mode:'wave'});p.side=side;crew.push(p)}
        const [x,z,yaw]=at(flt.s);flt.yaw=yaw;base.position.set(x,0,z);top.position.set(x,0,z)
        for(const p of crew){p.x=x;p.z=z;p.yaw=yaw}
      }
      // sideways offset that keeps the wagon (path point [x,z,yaw]) clear of Lion: 0 when he is not in its way,
      // null when neither side of him leaves the wagon on (or just beside) the walk
      function dodge([x,z,yaw],p,clr=1.05){
        const dx=p.x-x,dz=p.z-z,ahead=dx*Math.sin(yaw)+dz*Math.cos(yaw),lat=dx*Math.cos(yaw)-dz*Math.sin(yaw)
        if(ahead<-1.7||ahead>3.2||Math.abs(lat)>=clr)return 0
        const near=(u,w)=>[[0,0],[.4,0],[-.4,0],[0,.4],[0,-.4]].some(([a,c])=>P.onWalk(u+a,w+c))
        const ds=[lat-clr,lat+clr].filter(d=>Math.abs(d)<=1.6).sort((a,b)=>Math.abs(a)-Math.abs(b)),ux=Math.cos(yaw),uz=-Math.sin(yaw)
        // prefer a side where the whole deck stays on the walk, else one where its centre is at least beside it
        for(const d of ds)if([-.3,0,.3].every(e=>P.onWalk(x+ux*(d+e),z+uz*(d+e))))return d
        for(const d of ds)if(near(x+ux*d,z+uz*d))return d
        return null
      }
      function floatFrame(dt,t){
        const f=flt,cat=game.cat.position
        let [x,z,yaw]=f.at(f.s)
        const ahead=(cat.x-x)*Math.sin(f.yaw)+(cat.z-z)*Math.cos(f.yaw),side=Math.abs((cat.x-x)*Math.cos(f.yaw)-(cat.z-z)*Math.sin(f.yaw))
        // wait politely while Lion stands right in front, then roll on, steering round him (never through him);
        // where the walk is too narrow to pass, keep waiting
        const held=ahead>0&&ahead<2.3&&side<1.1&&f.wait<6
        if(held){f.wait+=dt;f.want=0}
        else{
          if(ahead<=0||side>=1.1||ahead>=2.3)f.wait=0
          const w=dodge(f.at(f.s+dt*.42),cat)
          if(w!==null){f.want=w;f.s+=dt*.42;[x,z,yaw]=f.at(f.s)}
        }
        let dy=yaw-f.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));f.yaw+=dy*Math.min(1,dt*2.5)
        f.dodge=(f.dodge||0)+((f.want||0)-(f.dodge||0))*Math.min(1,dt*3);x+=Math.cos(yaw)*f.dodge;z-=Math.sin(yaw)*f.dodge
        for(const o of [f.base,f.top]){o.position.set(x,.02*Math.abs(Math.sin(t*3)),z);o.rotation.y=f.yaw}
        // the tall cat and the balloon arch step out of the way when Lion is just north of the wagon;
        // and Lion inside the wagon's footprint (walked into it) hides the whole float rather than being swallowed
        const fa=(cat.x-x)*Math.sin(f.yaw)+(cat.z-z)*Math.cos(f.yaw),fs=Math.abs((cat.x-x)*Math.cos(f.yaw)-(cat.z-z)*Math.sin(f.yaw))
        const inside=Math.abs(fa)<1.35&&fs<.85
        f.base.visible=!inside
        f.top.visible=!inside&&!(cat.z<z+.4&&cat.z>z-3.4&&Math.abs(cat.x-x)<1.9)
        const sx=Math.cos(f.yaw),sz=-Math.sin(f.yaw),fx=Math.sin(f.yaw),fz=Math.cos(f.yaw)
        for(const p of crew){
          const tx=x+sx*p.side*1.05-fx*.5,tz=z+sz*p.side*1.05-fz*.5
          p.mode=f.wait>0?'wave':'walk';if(f.wait<=0)p.ph+=dt*4
          p.x+=(tx-p.x)*Math.min(1,dt*4);p.z+=(tz-p.z)*Math.min(1,dt*4);p.yaw=f.yaw
        }
      }
      // ── instanced drawing ──
      let ims=null
      const mats=G.map(()=>game.cache.life12mat??=new T.MeshStandardMaterial({color:0xffffff,roughness:.85}))
      function instances(){
        const cap=G.map(()=>0)
        for(const p of persons)for(const pt of p.parts)cap[pt.g]++
        const grp=game.group()
        ims=G.map((g,i)=>{
          const m=new T.InstancedMesh(g,mats[i],Math.max(1,cap[i]))
          for(let j=0;j<cap[i];j++){m.setColorAt(j,new T.Color(0xffffff))}
          m.frustumCulled=false;m.castShadow=true;m.receiveShadow=false;m.userData.dynamic=true;m.count=0;grp.add(m)
          return m
        })
        grp.userData.dynamic=true
      }
      const root=new T.Matrix4(),L=new T.Matrix4(),B=[0,1,2,3,4,5,6].map(()=>new T.Matrix4()),M=new T.Matrix4(),eye=v(0,0,0),pos=v(0,0,0),scl=v(1,1,1)
      const bone=(i,x,y,z,rx,ry,rz)=>{L.compose(pos.set(x,y,z),q.setFromEuler(eu.set(rx,ry,rz)),one);B[i].multiplyMatrices(root,L)}
      let tris=0
      const CAP=11500
      function draw(p,t,fine){
        let bob=0,la=0,ra=0,laz=0,raz=0,ll=0,rl=0,hy=0,tool=0,y=p.y
        const k=p.k*9
        if(p.mode==='walk'||p.mode==='sweep'){
          const sw=Math.sin(p.ph);ll=.5*sw;rl=-.5*sw;la=-.4*sw;ra=.4*sw;bob=Math.abs(Math.cos(p.ph))*(p.kid?.05:.03)
          if(p.mode==='sweep'){ll*=.5;rl*=.5;tool=.5*Math.sin(t*2.6+k)}
        }else if(p.mode==='sit'){ll=rl=-1.45;la=ra=-.75;y-=.27;hy=.3*Math.sin(t*.5+k);ra=-.75-.25*Math.max(0,Math.sin(t*1.3+k))}
        else{
          hy=.45*Math.sin(t*.37+k)*Math.sin(t*.11+k);la=.05*Math.sin(t*1.2+k);ra=-la;bob=.006*Math.sin(t*1.7+k)
          if(p.kid)bob=Math.max(0,Math.sin(t*2.6+k))**12*.14
          if(p.mode==='wave'){const on=Math.sin(t*.6+(p.waveK||k))>-.2;if(on){ra=-2.55;raz=.25+.28*Math.sin(t*7+k)}hy*=.4}
        }
        if(p.fixA){la=p.fixA[0]+(p.mode==='walk'?la*.25:0);laz=p.fixA[1]}
        if(p.fixB&&!(p.mode==='wave'&&ra<-2)){ra=p.fixB[0]+(p.mode==='walk'?ra*.25:0);raz=p.fixB[1]}
        root.compose(pos.set(p.x,y+bob*p.s,p.z),q.setFromAxisAngle(up,p.yaw),scl.set(p.s,p.s,p.s))
        bone(0,0,0,0,0,0,0)
        bone(1,0,1.04,0,0,hy,0)
        bone(2,-.21,.98,0,la,0,laz);bone(3,.21,.98,0,ra,0,raz)
        bone(4,-.09,.5,0,ll,0,0);bone(5,.09,.5,0,rl,0,0)
        if(p.prop==='balloon')bone(6,.36,2.22+.06*Math.sin(t*1.6+k),.06,.06*Math.sin(t*1.1+k),0,.12*Math.sin(t*1.3+k))
        else if(p.prop==='broom')bone(6,0,.9,.2,0,tool,0)
        else bone(6,0,0,0,0,0,0)
        for(const pt of p.parts){
          if(pt.fine&&!fine)continue
          const im=ims[pt.g],n=im.count
          M.multiplyMatrices(B[pt.bone],pt.m);im.setMatrixAt(n,M);im.setColorAt(n,pt.c);im.count=n+1;tris+=TRI[pt.g]
        }
      }
      let last=null
      const vis=[]
      function frame(t){
        if(!ready){settle();instances()}
        const dt=last===null?0:Math.min(.25,Math.max(0,t-last));last=t
        for(const u of units){
          const moving=stepUnit(u,dt),[x0,z0]=N[u.a],[x1,z1]=N[u.c],f=Math.min(1,u.t/u.len)
          const cx=x0+(x1-x0)*f,cz=z0+(z1-z0)*f,[dx,dz]=u.dir,kw=Math.max(0,Math.min(.5,u.w/2-.45)),km=Math.max(.3,Math.min(1,(u.w-.8)/1.3))
          for(const {p,side,back} of u.members){
            const off=u.lane*kw+side*km,tx=cx+dz*off-dx*back,tz=cz-dx*off-dz*back
            const sm=Math.min(1,dt*4)
            p.x+=(tx-p.x)*sm;p.z+=(tz-p.z)*sm
            let want=moving?Math.atan2(dx,dz):u.face?Math.atan2(u.face[0]-p.x,u.face[1]-p.z):p.yaw
            let dy=want-p.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));p.yaw+=dy*Math.min(1,dt*5)
            if(p.mode!=='sweep')p.mode=moving?'walk':'idle'
            if(moving)p.ph+=dt*u.speed*(p.kid?10:7.5)
            else if(p.mode==='sweep')p.ph+=dt*.6
          }
        }
        if(flt)floatFrame(dt,t)
        // pick what the camera can see, nearest first, and stop at the triangle budget
        const cat=game.cat.position,cam=game.cam
        vis.length=0
        for(const p of persons){
          if(!p.on)continue
          eye.set(p.x,p.h*.5,p.z).project(cam)
          if(Math.abs(eye.x)>1.12||Math.abs(eye.y)>1.15||eye.z>1)continue
          const dz=p.z-cat.z,dx=Math.abs(p.x-cat.x)
          // anyone standing just south of Lion steps out of the picture, like the tower and shop uppers
          if(dz>0&&dz<(p.h-.55)/.76+.2&&dx<.5+.22*p.s)continue
          p.dist=Math.hypot(p.x-cat.x,dz);vis.push(p)
        }
        vis.sort((a,c)=>a.dist-c.dist)
        tris=0
        for(const im of ims)im.count=0
        for(const p of vis){if(tris>CAP)break;draw(p,t,p.dist<10)}
        for(const im of ims){im.instanceMatrix.needsUpdate=true;if(im.instanceColor)im.instanceColor.needsUpdate=true}
      }
      return {frame,persons,units,fixed,crew,N,adj,ims:()=>ims,live:()=>live,tris:()=>tris,visible:()=>vis.length,float:()=>flt,ok,person,settle:()=>{if(!ready){settle();instances()}}}
    }

    // ── the family meal on the restaurant terrace ──
    function eat(i,name,line){
      if(meal)return
      if(!game.cash19(-PRICE.meal,'湖畔猫爪餐厅 · '+name))return broke()
      const p=game.cat.position
      game.returnSpot=[p.x,p.z];game.action='ride9';game.end=game.clock+16
      const seats=[[13.83,-16.75,Math.PI/2],[13.83,-16.05,Math.PI/2],[14.97,-16.75,-Math.PI/2],[14.97,-16.05,-Math.PI/2]]
      const diners=[]
      game.people.slice(0,4).forEach((src,n)=>{
        if(!src)return
        const c=src.clone();c.name='life12diner'
        const [x,z,ry]=seats[n],s=src.scale.x*.62
        c.scale.setScalar(s);c.position.set(x,.2,z);c.rotation.set(0,ry,0)
        for(const leg of ['LLeg','RLeg']){const o=c.getObjectByName(leg+n);if(o)o.rotation.x=-1.5}
        c.traverse(o=>{if(o.isMesh)o.castShadow=true})
        game.world.add(c);diners.push([c,n])
      })
      const plates=game.makeObj13(()=>{
        for(const [x,z] of [[14.18,-16.75],[14.18,-16.05],[14.62,-16.75],[14.62,-16.05],[14.4,-16.95]]){
          D(0xffffff,x,.67,z,.26,.02)
          if(i===0){E(0xffd25a,x,.7,z,.18,.07,.12);E(0xd94c45,x,.74,z,.05,.02,.05)}
          else if(i===1){D(0xf6efe0,x,.7,z,.2,.06);for(let k=0;k<3;k++)E(0xfff6e4,x-.05+k*.05,.73,z,.06,.03,.05)}
          else{for(let k=0;k<3;k++)D(0xe9b36a,x,.69+k*.035,z,.17-k*.02,.03);E(0xd94c45,x,.8,z,.05,.05,.05)}
        }
        D(0xbfe6ee,14.4,.72,-16.4,.08,.12);E(0xffd56a,14.4,.66,-16.4,.18,.04,.18)
      })
      game.batch(plates)
      meal={diners,plates,start:game.clock,until:game.clock+11,name,line}
      game.speak(name+'端上来啦，'+line+'。　点地面可离席',3)
      game.ding(880)
    }
    function mealFrame(t){
      if(!meal)return
      if(game.action!=='ride9'||game.shop7!=='park')return endMeal(false)
      game.cat.position.set(14.4,.39,-17.3);game.cat.rotation.y=0
      for(const [c,n] of meal.diners){const arm=c.getObjectByName('Right'+n);if(arm)arm.rotation.x=-1.1-.35*Math.max(0,Math.sin(t*2.4+n*1.7))}
      if(t>meal.until){game.wake();endMeal(true)}
    }
    function endMeal(full){
      const m=meal;meal=null
      for(const [c] of m.diners)c.removeFromParent()
      m.plates.removeFromParent()
      // left the table early (a tap, a key, a scene change or a time refresh): nothing was eaten, so refund the meal
      if(!full){game.cash19(PRICE.meal,'湖畔猫爪餐厅 · 退单');game.speak('还没吃完就离席了，'+m.name+'的 '+PRICE.meal+' 金币退回来啦。',2.8);return}
      note('restaurant',m.name)
      const b=bag(),first=!b.owned.meal12
      b.owned.meal12=true;game.save()
      game.data.food=Math.min(100,(game.data.food||0)+20);game.stats?.()
      game.speak('吃得饱饱的。'+game.names[2]+'说下次还要坐湖边这一桌。',3)
      if(first)game.memory12(game.names[1],'湖畔猫爪餐厅的'+m.name+'，'+m.line+'。一家人在露台上吹着湖风吃完了。',1)
    }
  }
  function SPOT(id){return game.parkLayout12.SPOTS.find(s=>s.id===id)}
}
