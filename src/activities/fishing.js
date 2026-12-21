export function registerActivitiesFishing(game) {
  const names=['柳堤浅湾','芦花水道','暮色深潭'];
  const species=[
    ['白鲢',22,48],['鲫鱼',10,28],['餐条',7,17],['翘嘴',14,38],
    ['鲤鱼',22,58],['草鱼',26,72],['鳜鱼',17,35],['鲈鱼',16,42],['青鱼',31,80],
    ['黄颡鱼',9,26],['黑鱼',22,49],['鳊鱼',16,34],['河虾',4,10],['小龙虾',7,14],
    ['河蟹',5,12],['泥鳅',9,21],['鳗鲡',28,65],['银鱼',6,14]
  ].map((a,i)=>[...a,i%3]);
  // Append only. The original 18 indices, cm limits and ranked codes never
  // move. Habitat is separate from the three classic reel profiles (spot).
  // Name, cm bounds, primary habitat, mass curve, 3D body and pigments.
  const newcomers=[
    ['马口鱼',9,26,'river',10,[1.25,.252,.161,0x275c62,0x8fbfbc,0xf7edda,0xcf6245]],
    ['江团',27,92,'river',11,[1.25,.316,.242,0x35414e,0x8f9fac,0xece6d6,0x766679]],
    ['赤眼鳟',17,55,'river',12,[1.25,.293,.218,0x4f5542,0xbab48b,0xf3e6cb,0xbc5335]],
    ['罗非鱼',14,46,'pit',21,[1.25,.554,.255,0x31473e,0x85977c,0xded9ba,0x9c644b]],
    ['镜鲤',25,89,'pit',19,[1.25,.474,.329,0x473529,0xbb8042,0xf4dca6,0x8d4b31]],
    ['加州鲈',18,53,'pit',16,[1.25,.403,.272,0x273d28,0x82985c,0xede6c6,0x537046]],
    ['黑鲷',16,56,'sea',21,[1.25,.515,.217,0x162834,0x798791,0xdadbd8,0x323d43]],
    ['真鲷',18,72,'sea',21,[1.25,.502,.247,0x8e3d3b,0xe08e86,0xf9e8dc,0xbc413f]],
    ['鲐鱼',16,43,'sea',11,[1.25,.253,.213,0x174457,0x70a6a5,0xeff3ed,0x4e6877]],
    ['鲅鱼',30,115,'sea',6.2,[1.25,.216,.185,0x112840,0x779cba,0xe9f1f5,0x31516b]],
    ['黄姑鱼',15,48,'sea',15,[1.25,.331,.211,0x75603b,0xdab766,0xffedbd,0xd18b3f]],
    ['石斑鱼',21,83,'sea',18,[1.25,.452,.335,0x3d3029,0xb27e60,0xe2c5a1,0x824633]],
    ['鳙鱼',27,98,'lake',14,[1.25,.417,.315,0x2f363d,0x919b9e,0xe0e4de,0x505968]],
    ['湖鲚',8,23,'lake',4.8,[1.25,.161,.096,0x456778,0xb0d6df,0xf4ffff,0x95afb1]],
    ['团头鲂',13,46,'lake',20,[1.25,.559,.191,0x2f4550,0x97afaf,0xf4f0dc,0x596879]]
  ];
  for(const [name,low,high] of newcomers)species.push([name,low,high,species.length%3]);
  game.fishTraits23=newcomers;
  const areas={river:'河道',lake:'湖泊',bay:'洄水湾',sea:'近海',pit:'黑坑'};
  game.speciesWater23=kind=>newcomers[kind-18]?.[3]||'lake';
  game.speciesArea23=kind=>kind<18?names[species[kind]?.[3]]:areas[game.speciesWater23(kind)];
  game.catchArea23=f=>Object.hasOwn(areas,f.water23)?areas[f.water23]:game.speciesArea23(f.kind);
  game.species10=species;
  game.fishSpots10=names;
  const tips=['浅滩 · 稳稳收线','急流 · 小心连续冲刺','深水 · 留力遛大鱼'];
  const mooring=()=>[0,1,2].includes(game.data.spot10)?game.data.spot10:0;
  game.goFishing10=i=>{
    if(!names[i])return;
    const p=game.E13.props;
    if(game.dialog.open)game.dialog.close();
    if(p?.type==='fish'&&p.manual&&p.stage==='fight')return;
    if(game.E13.running&&!(p?.type==='fish'&&p.manual))return game.speak('请先结束正在进行的活动');
    game.data.spot10=i;
    game.save();
    if(!game.E13.running)game.startFishing20(i);
    else if(['aim','wait','cast'].includes(p.stage))p.changeSpot(i);
    else game.speak('下一竿去'+names[i]);
  };
  function setupShore(p,panel){
    const row=document.createElement('div');
    row.style.cssText='display:flex;gap:4px;margin-bottom:7px';
    panel.prepend(row);
    p.tabs=names.map((label,i)=>{
      const b=document.createElement('button');
      b.textContent=p.bank21?(i===p.spot?p.bank21:game.banks21.find(b=>b.spot===i)).name:label;b.style.cssText='font-size:12px;flex:1;border-radius:12px;padding:6px 0;color:#fff7e1;box-shadow:none;white-space:nowrap';
      b.onclick=()=>{
        if(!p.bank21)return p.changeSpot(i);
        if(p.spot===i||p.stage!=='aim'||game.E13.paused||game.trophyOpen21)return;
        p.skipReceipt21=true;game.stop13();
        game.firstCast21(game.banks21.find(b=>b.spot===i));
      };row.append(b);return b;
    });
    p.row=row;
    p.changeSpot=i=>{
      if(!['aim','wait','cast'].includes(p.stage)||!names[i])return;
      p.spot=i;
      if(p.stage==='aim')locateShoal(p);
      if(game.data.spot10!==i){game.data.spot10=i;game.save()}
      p.tabs.forEach((b,j)=>{b.style.background=j===i?'#357e68':'#ffffff12';b.setAttribute('aria-pressed',String(j===i))});
      if(p.stage==='wait'){p.t=game.clock;p.next=p.t+2.25}
    };
    p.changeSpot(p.spot);
    p.shadow=makeObj13(()=>{
      game.egg(0x174a52,0,0,0,.91,.025,.24);
      for(const s of [-1,1])game.egg(0x174a52,-.49,0,s*.08,.32,.025,.09,0,s*.44);
    });
    p.shadow.visible=false;p.remove.push(p.shadow);
    p.landing=makeObj13(()=>game.hoop(0xffdf71,0,0,0,.32,.025));
    p.remove.push(p.landing);
  }
  // Lane and power control the actual landing position, not just the casting animation.
  const laneNames=['左侧','正中','右侧'];
  function locateShoal(p){
    p.targetLane=(p.attempts*2+p.spot+1)%3-1;
    p.targetPower=.28+((p.spot*17+p.attempts*31+25)%49)/100;
  }
  function prepareCast(p){
    p.stage='aim';p.t=game.clock;p.next=p.t+1;
    p.lane=0;p.chargeAt=null;p.castOffset=0;p.castX=2.89;p.castPower=0;
    p.lean=0;p.lastHook=null;p.counters21=0;p.perfect21=false;p.follow21=false;
    locateShoal(p);
  }
  function castPower(p){
    return p.chargeAt==null?0:1-Math.abs(1-((game.clock-p.chargeAt)/1.38)%2);
  }
  function throwLine(p){
    const power=p.castPower=castPower(p);
    p.castX=2.18+power*2.08;
    p.castOffset=p.lane*.93;
    p.error=Math.hypot(2.08*(power-p.targetPower),.93*(p.lane-p.targetLane));
    p.chargeAt=null;p.stage='cast';p.t=game.clock;p.next=p.t+.67+.48*power;
    p.recast=true;
    game.E13.summary=p.error<.26?'正中鱼群！':'抛竿入水';
  }
  function skitter(p,stage,t){
    const o=p.shadow,aim=stage==='aim';
    p.landing.visible=aim;
    if(aim)p.landing.position.set(p.x+p.reach22+2.18+castPower(p)*2.08,-.176,p.z+p.lane*.93);
    o.visible=aim||stage==='cast'||stage==='wait'||stage==='bite';
    if(!o.visible)return;
    const a=stage==='wait'?Math.max(0,1-t/Math.max(.1,p.next-p.t)):stage==='bite'?0:1;
    const drift=[.7,2.5,1.2][p.spot];
    o.position.set(p.x+p.reach22+.18+p.castX+(2.18+2.08*p.targetPower-p.castX)*a,-.188,
      p.z+p.castOffset+(p.targetLane*.93-p.castOffset)*a+Math.sin(game.clock*drift)*(.06+a*.15));
    o.rotation.y=Math.PI+.26*Math.sin(t*9)+.47*a*Math.cos(t*drift);
    o.scale.setScalar([.74,.9,1.16][p.spot]);
  }
  function makeObj13(fn, parent = game.world) {
    let old = game.holder,
      g = game.holder = game.group(parent);
    fn(g);
    game.holder = old;
    return g;
  }
  function segment13(o, a, b) {
    o.position.copy(a).lerp(b, .5);
    let d = b.clone().sub(a);
    o.scale.set(.028, d.length(), .028);
    o.quaternion.setFromUnitVectors(game.v(0, 1, 0), d.normalize());
  }
  function fishModel13(spec){return game.makeFish21(spec)}
  // Integrate the reel in small time steps so short fish runs are fair at low frame rates.
  function reelFight(p) {
    const f=p.fight;
    let dt=Math.max(0,Math.min(.34,game.clock-f.at));
    f.at=game.clock;
    while(dt>0){
      const d=Math.min(1/60,dt);
      dt-=d;
      f.age+=d;
      f.timer-=d;
      if(f.timer<=0){
        f.run=!f.run && f.energy>.1;
        f.timer=f.run?[.69,.48,1.04][p.spot]+Math.random()*.38:[1.69,.82,1.55][p.spot]+Math.random()*1.15;
        if(f.run){
          f.dir*=-1;
          if(p.bank21)f.timer*=[4,5,8,16,19,22,24,27,29,30].includes(p.kind)?1.22:[2,12,13,14,17,18,26,31].includes(p.kind)?.81:1;
          f.deflected21=false;
          f.burst21=f.timer;
          f.leap21=([12,13,14,17,19,29].includes(p.kind)?.18:[3,6,7,10,18,20,23,26,27].includes(p.kind)?.88:.51)+.32*f.energy;
        }
      }
      // A counter-steer cushions a run and tires the fish without replacing reel control.
      const braced=f.run&&p.lean===-f.dir;
      const pull=f.run?([.235,.298,.278][p.spot]+.09*f.power)*(.62+.38*f.energy)*(braced?.80:1):0;
      f.tension+=d*((f.held?.29:-.34)+pull+.035*Math.sin(f.age*4.5));
      if(f.tension>=1)return '断线了，冲刺时松开收线';
      if(f.tension<=0)return '鱼线太松，鱼儿脱钩了';
      const efficient=f.tension>=.24&&f.tension<=.77;
      const strain=(efficient?1:.3)*(f.held?1:.57)*(braced?1.6:1);
      f.energy=Math.max(0,f.energy-d*strain*(f.run?.24:.18)/(1+.47*f.power));
      const gain=f.held?(efficient?.99:.37):0;
      f.distance=Math.max(f.energy*.93,f.distance+d*(pull*1.88-gain));
      if(f.distance<.08 && f.energy<.08)return 'land';
      if(f.age>32)return '鱼钻进了水草，保持在绿区再试';
    }
    return '';
  }
  // Short event cues only. Visual and sound cues remain available without a motor.
  function feedback(p,kind){
    if(!p.manual||game.E13.paused||document.hidden)return;
    const [pattern,note,colour]={
      bite:[[22,55,30],790,'#8de3c9'],
      run:[36,405,'#ffd17b'],
      tight:[[50,35,50],275,'#ff806a'],
      slack:[19,515,'#ffbd63'],
      land:[[18,45,32,45,54],950,'#88e5ae']
    }[kind];
    const button=game.$('#hookNow');
    p.glowUntil=game.clock+.36;
    button.style.boxShadow='0 0 0 3px '+colour+',0 0 16px '+colour+'88';
    game.ding?.(note);
    if(game.data.vibrate17!==false)p.buzz(pattern);
  }
  function splash(p,x,z,strength){
    p.burstAt=game.clock;
    p.strength=strength;
    p.spray.position.set(x,-.215,z);
  }
  function scatter(p){
    const age=game.clock-p.burstAt;
    p.spray.visible=age>=0&&age<.82;
    if(!p.spray.visible)return;
    p.drops.forEach((drop,j)=>{
      const a=age/(.44+.105*(j%4)),angle=j*2.4,k=p.strength;
      drop.visible=a<1;
      if(!drop.visible)return;
      const r=(.45+.14*(j%5))*a*k;
      drop.position.set(r*Math.sin(angle),k*(2.6+.46*(j%4))*a*(1-a),r*Math.cos(angle));
      drop.scale.set(.078,.16,.078).multiplyScalar(k*(1-.62*a));
      drop.rotation.z=(a-.5)*Math.sin(angle)*2.8;
    });
    p.foam.scale.setScalar(.16+p.strength*age*1.69);
    p.foam.visible=age<.67;
  }
  function fishingControls(p){
    const panel=game.$('#fishControls'),button=game.$('#hookNow'),track=game.$('#castTrack');
    const readout=document.createElement('div'),bar=document.createElement('div'),fill=document.createElement('div');
    readout.style.cssText='font-size:13px;color:#ffe6a7;margin-top:5px;font-variant-numeric:tabular-nums';
    bar.style.cssText='height:5px;border-radius:6px;overflow:hidden;background:#ffffff26;margin:5px 0 9px';
    fill.style.cssText='background:#ffd183;height:100%;border-radius:6px';
    bar.append(fill);
    button.before(readout,bar);
    setupShore(p,panel);
    const toggle=document.createElement('button');
    toggle.style.cssText='background:transparent;color:#d3f8ef;padding:5px 10px 0;font-size:12px';
    let motor=typeof globalThis.navigator?.vibrate==='function';
    function showMode(){
      toggle.disabled=!motor;
      toggle.setAttribute('aria-pressed',String(motor&&game.data.vibrate17!==false));
      toggle.textContent=!motor?'灯光提示 · 无振动支持':game.data.vibrate17===false?'振动已关':'振动已开';
    }
    p.buzz=pattern=>{
      if(!motor)return;
      try{if(navigator.vibrate(pattern)!==false)return}catch{}
      motor=false;
      showMode();
    };
    toggle.onclick=()=>{
      game.data.vibrate17=game.data.vibrate17===false;
      p.buzz(game.data.vibrate17?26:0);
      showMode();
      game.save();
    };
    showMode();panel.append(toggle);
    panel.hidden=false;
    button.style.touchAction='none';
    button.style.userSelect='none';
    button.style.webkitTouchCallout='none';
    p.meter={readout,bar,fill};
    readout.hidden=bar.hidden=true;
    const css=document.createElement('style');
    css.textContent=`
      body #fishControls:not([hidden]),body.summerView #fishControls:not([hidden]){
        width:min(320px,92vw);padding:12px 14px;box-sizing:border-box;background:#123947ef;
        border:1px solid #d6fbea61;box-shadow:0 5px 24px #0a323a38;bottom:max(14px,env(safe-area-inset-bottom));line-height:1.35
      }
      #fishControls #hookNow{padding:11px 6px;min-height:42px;font-size:15px;background:#ffdb87;color:#3d3726}
      #fishControls #hookNow:active{background:#f2b249}
      #fishControls #castTrack{overflow:visible;background:#ffffff30}
      #fishControls #castTrack i{border-radius:6px}
      #fishControls #castPin{box-shadow:0 0 3px #104e60;transform:translateX(-50%)}
      #fishControls #floatNote{font-weight:650}
      #fishControls .tackle20{display:flex;gap:7px;align-items:center}
      #fishControls .tackle20 button:not(#hookNow){min-width:48px;height:43px;border-radius:18px;background:#d7f8ec22;color:#fff;box-shadow:none;touch-action:manipulation;padding:0}
      #fishControls .tackle20 button[aria-pressed=true]:not(#hookNow){background:#9de8c5;color:#0a4037}
      #fishControls button[hidden]{display:none!important}
      @media(max-height:545px) and (orientation:landscape){
        body #fishControls:not([hidden]),body.summerView #fishControls:not([hidden]){left:auto;right:max(6px,env(safe-area-inset-right));transform:none;width:min(42vw,288px);font-size:12px;padding:8px;bottom:max(5px,env(safe-area-inset-bottom))}
        #fishControls #castTrack{margin:9px 0}
      }
    `;
    panel.append(css);
    const tackle=document.createElement('div');
    tackle.className='tackle20';
    button.before(tackle);
    const blocked=()=>game.trophyOpen21||game.E13.paused||game.dialog.open||game.pcKeys?.open||document.hidden||
      (document.body?.nodeType===1&&document.querySelector('dialog[open]'));
    function steer(dir){
      if(blocked())return;
      if(p.stage==='aim')p.lane=Math.min(1,Math.max(-1,p.lane+dir));
      if(p.fight){
        const f=p.fight;
        p.lean=p.lean===dir?0:dir;
        if(p.bank21&&f.run&&!f.deflected21&&p.lean===-f.dir&&f.burst21-f.timer<.56){
          f.deflected21=true;
          f.energy=Math.max(0,f.energy-.085);
          f.distance=Math.max(.08,f.distance-.26);
          f.counterUntil21=f.age+.78;
          p.counters21=(p.counters21||0)+1;
          game.ding?.(880);
        }
      }
    }
    const sides=p.meter.sides=[-1,1].map(dir=>{
      const side=document.createElement('button');
      side.textContent=dir<0?'←':'→';
      side.setAttribute('aria-label',dir<0?'向左压竿':'向右压竿');
      side.onclick=()=>steer(dir);
      return side;
    });
    tackle.append(sides[0],button,sides[1]);
    const release=()=>{
      if(p.fight)p.fight.held=false;
      p.follow21=false;
      if(p.stage==='aim'&&p.chargeAt!=null&&!blocked())throwLine(p);
      p.chargeAt=null;
    };
    const cancel=()=>{if(p.fight)p.fight.held=false;p.chargeAt=null;p.lean=0;p.follow21=false};
    function press(){
      if(blocked())return;
      if(p.stage==='aim'){p.chargeAt??=game.clock;return}
      if(p.stage==='land'||p.stage==='release'){game.atlas10?.(game.fishNames13[p.kind]);return}
      if(p.stage==='fight'){p.fight.held=true;return}
      if(p.stage==='miss'){
        p.bait.visible=true;
        prepareCast(p);
        game.E13.summary='左右对准鱼影，按住蓄力';
        return;
      }
      if(p.stage!=='bite'||p.hooked!=null)return;
      const u=(game.clock-p.t)/(p.next-p.t);
      p.hooked=u>=.28&&u<=.72;
      p.perfect21=Math.abs(u-.5)<.087;
      p.follow21=!!(p.hooked&&p.bank21);
      p.next=game.clock;
      button.disabled=true;
    }
    const down=e=>{
      if(e.ctrlKey||e.metaKey||e.altKey||blocked())return;
      const dir=({ArrowLeft:-1,ArrowRight:1,KeyA:-1,KeyD:1})[e.code];
      if(!dir&&e.code!=='Space')return;
      e.preventDefault();e.stopPropagation();
      if(!e.repeat)dir?steer(dir):press();
    };
    const up=e=>{if(e.code==='Space')release()};
    // Releasing a hold after a snapped line must not click the new retry action.
    let heldGesture=false;
    button.onclick=e=>{
      if(p.stage==='fight'||(e?.detail&&heldGesture))return;
      const quick=p.stage==='aim';
      press();if(quick||p.stage==='bite')release();
    };
    button.onpointerdown=e=>{
      heldGesture=p.stage==='fight'||p.stage==='aim'||p.stage==='bite';
      if(!heldGesture||!e.isPrimary||e.button!==0)return;
      e.preventDefault();
      button.setPointerCapture?.(e.pointerId);
      press();
    };
    button.onpointerup=release;
    button.onlostpointercapture=()=>{if(p.chargeAt!=null||p.fight?.held)cancel()};
    button.onpointercancel=cancel;
    window.addEventListener('keydown',down,true);
    window.addEventListener('keyup',up,true);
    window.addEventListener('blur',cancel);
    document.addEventListener('visibilitychange',cancel);
    p.reset=()=>{
      game.closeTrophy21?.(p);
      game.cleanTackle21?.(p);
      window.removeEventListener?.('keydown',down,true);
      window.removeEventListener?.('keyup',up,true);
      window.removeEventListener?.('blur',cancel);
      document.removeEventListener?.('visibilitychange',cancel);
      panel.hidden=true;
      if(motor&&game.data.vibrate17!==false)p.buzz(0);
      cancel();toggle.remove();button.style.boxShadow='';button.disabled=false;
      tackle.before(button);tackle.remove();css.remove();
      button.onclick=button.onpointerdown=button.onpointerup=button.onpointercancel=button.onlostpointercapture=null;
      readout.remove();bar.remove();p.row.remove();track.hidden=false;
      button.textContent='提竿';
      track.style.background='';
      game.$('#castTrack i').style.cssText='';
    };
    p.gesture21={press,release,cancel,steer};
    if(document.body?.nodeType===1)game.setupTackle21?.(p);
  }
  function updateMeter(p){
    updateBaseMeter(p);
    if(document.body?.nodeType===1)game.updateTackle21?.(p);
  }
  function updateBaseMeter(p){
    const stage=p.stage,bite=stage==='bite',f=p.fight,button=game.$('#hookNow');
    const {readout,bar,fill,sides}=p.meter;
    const aiming=stage==='aim';
    sides.forEach((side,i)=>{
      side.hidden=!(aiming||f);
      side.setAttribute('aria-pressed',String((aiming?p.lane:p.lean)===(i?1:-1)));
    });
    const u=bite?Math.max(0,Math.min(1,(game.clock-p.t)/Math.max(.01,p.next-p.t))):0;
    const zone=game.$('#castTrack i'),track=game.$('#castTrack');
    if(p.glowUntil&&game.clock>=p.glowUntil){button.style.boxShadow='';p.glowUntil=0}
    if(bite&&p.hooked==null&&!p.signalled&&u>=.28&&u<=.72){
      p.signalled=true;
      feedback(p,'bite');
    }
    readout.hidden=!f&&!aiming;bar.hidden=!f;
    button.disabled=!aiming&&!f&&stage!=='miss'&&(!bite||p.hooked!=null);
    game.$('#castPin').style.left=100*(f?f.tension:u)+'%';
    const landed=stage==='land'||stage==='release';
    p.row.style.display=aiming||stage==='wait'?'flex':'none';
    track.hidden=!(aiming||bite||f);
    if(aiming){
      zone.style.cssText='left:'+(100*p.targetPower-12)+'%;width:24%';
      track.style.background='#ffffff30';
      game.$('#castPin').style.left=castPower(p)*100+'%';
      readout.textContent='鱼影 '+laneNames[1+p.targetLane]+'　·　竿位 '+laneNames[1+p.lane]+'　·　'+(p.reach22+2.18+castPower(p)*2.08).toFixed(1)+' m';
      button.textContent=p.chargeAt==null?'按住蓄力 · 空格':'松开抛竿';
      game.$('#floatNote').textContent=p.lane===p.targetLane?'对准了！白针到绿区时松开':(p.lane>p.targetLane?'← 往左':'往右 →')+' 调整落点，对准鱼影';
      return;
    }
    if(landed){
      button.disabled=false;
      button.textContent='查看图鉴 · '+(p.bank21?.name||names[p.spot]);
      game.$('#floatNote').textContent=p.trophy;
      return;
    }
    if(f){
      zone.style.cssText='left:24%;width:53%';
      track.style.background='linear-gradient(90deg,#9b6844,#ffb961 24%,#ffb961 77%,#fa634d)';
      fill.style.width=f.energy*100+'%';
      readout.textContent='鱼力 '+Math.ceil(f.energy*100)+'%　距岸 '+f.distance.toFixed(1)+' 米　张力 '+Math.round(f.tension*100);
      button.textContent=f.held?'松开放线':'按住收线 · 空格';
      const counter=-f.dir;
      game.$('#floatNote').textContent=f.tension>.77?'线快断了！立即松开':f.tension<.24?'鱼线太松！按住收线':
        f.run?(counter===p.lean?'压竿成功，顺势松线':'冲刺！松线 '+(counter<0?'← 左压竿':'右压竿 →')):f.energy<.08?'鱼已疲惫，收线靠岸':'收放交替，让白针留在绿区';
    }else{
      zone.style.cssText='';track.style.background='';
      button.textContent=stage==='miss'?'再抛一竿':bite?'提竿 · 空格':stage==='wait'?'留意浮漂':stage==='cast'?'抛竿中…':'收竿中…';
      game.$('#floatNote').textContent=bite?(u<.28?'试探咬口，先别急…':u<=.72?'下沉了！现在提竿！':'鱼要跑了！'):
        stage==='wait'?(p.error<.26?'正中鱼群！':'等鱼靠近…')+' 绿区提竿':stage==='cast'?tips[p.spot]:stage==='miss'?p.reason:stage==='lift'?'稳住，提鱼上岸！':'已钓 '+p.caught+' 尾';
    }
  }
  function startFish13() {
    let p = game.E13.props = {
      remove: [],
      type: 'fish',
      stage: 'cast',
      spot:mooring(),
      bank21:game.currentBank21,catches21:[],
      t: game.clock,
      next: game.clock + 3,
      caught: 0,
      attempts: 0
    };
    p.manual = !!game.E13.queue[game.E13.index??0]?.manual;
    p.reach22 = p.bank21?.reach22 || 0;
    if(p.manual){prepareCast(p);fishingControls(p);updateMeter(p)}
    let x = game.cat.position.x,
      z = game.cat.position.z;
    let rod = makeObj13(g => {
      p.shaft=Array.from({length:12},(_,i)=>game.cyl(i===0||i===4||i===9?0xd39643:0x3a363e,0,0,0,.04,1));
      game.cyl(0x545b5d, 0, .03, .34, .24, .14);
      game.cyl(0xbfae84, 0, -.02, .34, .14, .07);
    });
    rod.position.set(x, .62, z);
    rod.rotation.y = Math.PI / 2;
    let float = makeObj13(g => {
      game.cyl(0xe7eedf, 0, .068, 0, .065, .23);
      game.cyl(0xf47b35, 0, .20, 0, .073, .19);
      game.cyl(0x282f36, 0, .306, 0, .056, .042);
    });
    float.position.set(6.1, -.22, z);
    let ripples = [];
    for (let i = 0; i < 4; i++) {
      let ring = makeObj13(g => game.hoop(0xc1e6df, 0, .014, 0, .55, .011));
      ripples.push(ring);
    }
    const line=makeObj13(()=>{
      p.strands=Array.from({length:7},()=>game.mesh(game.tube,0xe8eddc,0,0,0,.019,1,.019));
    });
    const spray=makeObj13(()=>{
      p.drops=Array.from({length:16},(_,j)=>game.egg(j%3?0xddfff4:0x91daef,0,0,0,.078,.16,.078));
      p.foam=makeObj13(()=>game.hoop(0xeefffc,0,.012,0,.52,.022));
    });
    spray.visible=false;p.spray=spray;
    p.remove.push(spray,rod, float, ...ripples, line);
    p.rod = rod;
    p.float = float;
    p.ripples = ripples;
    p.line = line;
    p.z = z;
    p.fish = null;
    game.initFishingView(p);
    game.cat.rotation.y = Math.PI / 2;
    game.E13.summary = p.manual?'左右瞄准，按住蓄力':'抛竿，观察鱼漂';
  }
  function fishTick13(p) {
    if (!p.hook) {
      p.hook = makeObj13(g => {
        game.twig(game.v(0, .095, 0), game.v(0, 0, 0), .017, 0x394247);
        game.twig(game.v(0, 0, 0), game.v(.04, -.024, 0), .016, 0x394247);
        game.twig(game.v(.04, -.024, 0), game.v(.065, .022, 0), .016, 0x394247);
        p.bait = game.egg(0xd18253, .045, .01, 0, .084, .078, .075);
      });
      p.remove.push(p.hook);
      p.rod.rotation.order = 'YXZ';
      p.fast = game.E13.queue[game.E13.index??0].seconds <= 15;
      if(!p.manual)p.next = p.t + (p.fast ? 1 : 1.65);
      p.x = game.cat.position.x;
    }
    let t = game.clock - p.t,
      u = game.T.MathUtils.smoothstep(game.clock, p.t, p.next),
      stage = p.stage,
      water = -.24,
      z = p.z;
    let pitch = .06,
      cast = 1,
      raise = 0,
      check = 0;
    if (stage === 'aim') {
      pitch=.81+.19*castPower(p);
      check=1;
    }
    if (stage === 'cast') {
      pitch = (.75+.19*(p.castPower||0)) * (1 - u) + .06;
      cast = u;
      check = 1 - u;
    }
    if (stage === 'bite') pitch -= .08 * Math.sin(t * 9);
    if (stage === 'lift' || stage === 'miss') {
      raise = u;
      pitch += .75 * u;
    }
    if (stage === 'land' || stage === 'inspect' || stage === 'bait') {
      raise = 1;
      pitch = .81 + .025 * Math.sin(t * 5);
      check = stage === 'land' ? 0 : stage === 'inspect' ? u : 1;
    }
    if (stage === 'release') {
      raise = 1 - u;
      pitch += raise * .75;
    }
    let result='';
    if(stage==='fight')result=reelFight(p);
    const f=p.fight;
    const force=f?f.tension:stage==='lift'?.35*(1-u):0;
    const sway=f?f.dir*(.54+.39*Math.sin(f.age*2.6))*(.24+.76*f.energy):0;
    if(f)pitch=.32+.39*force+.09*Math.sin(f.age*5);
    p.rod.rotation.x=-pitch;
    const lean=stage==='aim'?p.lane:f?p.lean:0;
    p.rod.rotation.y=Math.PI/2-sway*.26-lean*.32;
    let point=game.v(0,0,0);
    for(let j=0;j<p.shaft.length;j++){
      const r=(j+1)/p.shaft.length,shaft=p.shaft[j];
      const end=game.v(0,1.18*r-(.16+force*1.92)*r*r,2.8*r-force*.32*r*r*r);
      segment13(shaft,point,end);
      shaft.scale.x=shaft.scale.z=.076-.048*r;
      point=end;
    }
    const rise21=p.bank21?.rise||0;
    p.rod.position.y=.62+rise21;
    let tip=p.rod.localToWorld(point),h=p.hook.position;
    let near = game.v(p.x + 1.50, 1.04+rise21, z + .1),
      surface = game.v(p.x + p.reach22 + 2.89 + .045 * Math.sin(game.clock), water - .39 + (stage === 'bite' ? -.22 * Math.abs(Math.sin(t * 5)) : 0), z + .085 * Math.sin(game.clock));
    if(p.manual){
      surface.x+=p.castX-2.89;
      surface.z+=p.castOffset;
      if(stage==='bite')surface.y=water-.39-(u<.18?.055*Math.abs(Math.sin(t*17)):.31*Math.abs(Math.sin(t*5)));
    }
    if(f){
      surface.set(p.x+1.96+p.reach22*.54+Math.min(2+p.reach22*.46,f.distance*(.36+p.reach22*.13)),water+.045+.078*Math.sin(t*7)+(f.run&&f.burst21?f.leap21*Math.sin(Math.PI*f.timer/f.burst21):0),z+sway);
      const charge=f.run&&!f.prevRun;
      if(charge||game.clock-p.burstAt>(f.run?.57:1.25))
        splash(p,surface.x,surface.z,charge?1.04+.23*f.power:f.run?.78:.38);
      const risk=f.tension>.77?'tight':f.tension<.24?'slack':'';
      if(!result){
        if(risk&&risk!==f.risk&&game.clock>=(f.nextWarn||0)){
          feedback(p,risk);f.nextWarn=game.clock+.65;
        }else if(charge&&!risk)feedback(p,'run');
      }
      f.prevRun=f.run;f.risk=risk;
    }
    if(stage==='lift'&&p.lastHook)surface.copy(p.lastHook);
    h.copy(surface).lerp(game.v(p.x + 2.05 + .09 * Math.sin(t * 6), 1.20 + rise21 + .09 * Math.sin(t*5), z + .12 * Math.sin(t * 4)), raise).lerp(near, check);
    if (stage === 'cast') h.y += 1.08 * Math.sin(Math.PI * cast);
    if(stage==='cast'&&h.y<=water&&p.wetAt!==p.t){
      p.wetAt=p.t;
      splash(p,h.x,h.z,.68);
    }
    scatter(p);
    // Keep both ends fixed. Slack bows the line, and a running fish twangs it.
    const bow=f?.48*(1-force)**2:stage==='cast'?.22*(1-u):0;
    const twang=f?.038*force*(f.run?1:.18)*Math.sin(t*33):0;
    const along=(a,v)=>{
      v.copy(h).lerp(tip,a);
      v.y-=4*a*(1-a)*bow;
      v.z+=Math.sin(a*Math.PI)*twang;
      return v;
    };
    const prev=h.clone(),cur=h.clone();
    for(let i=0;i<p.strands.length;i++){
      const seg=p.strands[i];
      along((i+1)/p.strands.length,cur);
      segment13(seg,prev,cur);
      seg.scale.x=seg.scale.z=f?.021+.012*force:.014;
      prev.copy(cur);
    }
    along(Math.min(.88,.39/h.distanceTo(tip)),p.float.position);
    p.float.position.y += .017 * Math.sin(game.clock * 4);
    p.float.rotation.z = -Math.atan2(tip.x - h.x, tip.y - h.y);
    p.ripples.forEach((g, i) => {
      let a = (game.clock * .61 + i / 4) % 1;
      g.visible = !!f || h.y < water + .07 && (stage === 'bite' || i < 2);
      g.position.set(h.x, water + .01, h.z);
      g.scale.setScalar(.12 + a * (f?1.62:stage === 'bite' ? 1.36 : .68));
    });
    game.head.rotation.y = -.12 * Math.sin(game.clock);
    game.head.rotation.x = check > .3 ? .32 : -.1 - .4 * raise;
    if (p.fish) {
      let o = p.fish;
      o.userData.swim21?.(game.clock, f?.run?1.4:.54);
      o.rotation.set(.1 * Math.sin(game.clock * 8), .32 * Math.sin(game.clock * 7), Math.PI / 2 + .24 * Math.sin(game.clock * 9));
      if(f)o.rotation.set(.24*Math.sin(t*13),Math.PI+sway+.37*Math.sin(t*10),-.29-.21*Math.sin(t*8));
      if(f?.run)o.rotation.z+=.46*Math.cos(Math.PI*f.timer/f.burst21);
      o.position.copy(h).sub(game.v(p.mouth,0,0).applyQuaternion(o.quaternion));
      if (stage === 'release') o.position.lerp(game.v(p.x - .46, .31, z), u);
    }
    if(p.manual){skitter(p,stage,t);updateMeter(p)}
    if(f){
      if(!result)return;
      p.fight=null;
      splash(p,h.x,h.z,result==='land'?.98:.72);
      if(result==='land'){
        p.lastHook=h.clone();
        next('lift',1.57,'鱼已力竭，提竿上岸');
      }else{
        p.fish.removeFromParent();p.remove.splice(p.remove.indexOf(p.fish),1);p.fish=null;
        p.reason=result;p.exposed=true;
        next('miss',2.4,result);
      }
      return;
    }
    if (stage==='aim'||game.clock < p.next) return;
    function next(k, d, msg) {
      p.stage = k;
      if(p.manual&&k==='wait')skitter(p,k,0);
      p.t = game.clock;
      p.next = game.clock + d * (p.fast ? .57 : 1);
      game.E13.summary = msg;
    }
    if (stage === 'cast') next('wait', p.manual ? 1.24 + Math.random()*.65 + Math.min(p.error*1.55,3.5) : p.fast ? 1.8 : 5 + Math.random() * 14, '看漂，等鱼儿靠近');else if (stage === 'wait') {
      p.attempts++;
      p.signalled=false;
      splash(p,h.x,h.z,.52);
      p.hooked=null; next('bite', p.manual ? (p.bank21&&p.caught===0?3.1:2.1) : 1.3, '浮漂下沉，准备提竿');
    } else if (stage === 'bite') {
      if (p.manual ? !p.hooked : Math.random() < .30) {
        p.reason=p.hooked===false?'提竿时机不对，鱼儿跑了':'错过鱼口，再试一次';
        p.exposed = Math.random() < .66;
        p.bait.visible = !p.exposed;
        next('miss', 1.45, '脱钩了，收线看看鱼饵');
        return;
      }
      const k=p.kind=game.rollFish21?.(p)??(p.spot+3*Math.floor(Math.random()*6)),range=species[k].slice(1,3);
      const quality=p.bank21&&p.perfect21&&p.error<.26 ? .94 : 1.55;
      p.cm = +(range[0] + (range[1] - range[0]) * Math.random() ** quality).toFixed(1);
      let len = [1.12,.7,.83][k]||(k>=12&&k<=14?.88:1.25),
        scale = Math.max(p.manual?.70:.37,p.cm*.019) / len;
      p.fish = fishModel13(k);
      p.fish.scale.setScalar(scale);
      p.mouth=(p.fish.userData.mouth21??(k>=12&&k<=14?.32:.49*len))*scale;
      p.fish.position.copy(h);
      p.fish.rotation.z = Math.PI / 2;
      p.fish.position.y -= p.mouth;
      p.remove.push(p.fish);
      p.bait.visible = false;
      splash(p,h.x,h.z,.92);
      if(p.manual){
        const power=Math.min(1,.16*p.spot+p.cm/72);
        p.fight={age:0,at:game.clock,tension:.5,energy:p.bank21&&p.perfect21 ? .82 : 1,held:!!p.follow21,run:false,timer:1.25,distance:2.84+.58*p.spot+1.45*power,power,dir:Math.random()<.5?1:-1};
        next('fight',33,'按住收线，松开放线，别让鱼挣脱');
        updateMeter(p);
        return;
      }
      next('lift', 2.05, '咬住了，慢慢把鱼提出水面');
    } else if (stage === 'lift') {
      let s = game.social12(),
        name = game.fishNames13[p.kind];
      p.caught++;
      p.lastHook=null;
      const book=game.data.fishBook10??={},entry=book[name]??={count:s.fish[name]||0,best:0,spots:[]};
      p.trophy=(!entry.count?'初次发现 · ':p.cm>entry.best?'新纪录 · ':'钓获 · ')+name+'  '+p.cm+' 厘米';
      entry.count++;entry.last=p.cm;entry.best=Math.max(entry.best,p.cm);
      if(!entry.spots.includes(p.spot))entry.spots.push(p.spot);
      game.keep19(name, p.cm);
      // A fish can now live in multiple waters. Preserve its canonical
      // three-profile id in F20 codes and the actual habitat in local saves.
      const water23=p.bank21&&game.waterType23?.(p.bank21);
      const record=game.recordCatch20?.({name,cm:p.cm,spot:species[p.kind][3],kind:p.kind,manual:!!p.manual,water23});
      if(record){p.catches21.unshift(record);game.scorePit23(p,record)}
      if(record?.grams)p.trophy+=' · '+record.grams+' 克 · 已收进鱼篓';
      if(p.manual)game.event9?.('fish');
      s.fish[name] = (s.fish[name] || 0) + 1;
      s.best = Math.max(s.best, p.cm);
      s.lengths = [name + ' ' + p.cm + ' 厘米', ...(s.lengths || [])].slice(0, 12);
      game.collection10?.();
      game.save();
      game.award9('fish13' + p.kind, '初遇' + name, (p.bank21?.name||names[p.spot])+'鱼获');
      next('land', p.manual?4:2.8, name + ' · ' + p.cm + ' 厘米 · 共 ' + p.caught + ' 尾');
      feedback(p,'land');
      game.find17?.('fish');
      if(p.manual&&record&&document.body?.nodeType===1)game.trophy21?.(p,record);
    } else if (stage === 'land') next('release', 1.9, '收入鱼篓，可以带去南门卖给小王');else if (stage === 'miss') next('inspect', p.bank21 ? .16 : 1.8, '收回鱼钩，检查钩尖有没有露出来');else if (stage === 'inspect') next('bait', p.bank21 ? .24 : 2.1, p.exposed ? '钩尖露出来了，补上新饵' : '鱼饵还在，整理好再抛');else {
      if (p.fish) {
        p.fish.removeFromParent();
        p.remove.splice(p.remove.indexOf(p.fish), 1);
        p.fish = null;
      }
      p.bait.visible = true;
      p.recast = true;
      next('cast', 1.65, '重新抛竿');
      if(p.manual){prepareCast(p);p.changeSpot(mooring());game.E13.summary='左右对准鱼影，按住蓄力'}
    }
  }
  Object.assign(game, {
    makeObj13,
    segment13,
    fishModel13,
    startFish13,
    fishTick13
  });
  return function initialize() {
    game.fishNames13 = species.map(s=>s[0]);
  };
}
