export function registerActivitiesFishing(game) {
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
  function fishModel13(spec) {
    let specData = [[0xa8b9b9, 0x627f82, 1.12, .47, .29], [0xb9a56d, 0x7f7550, .70, .53, .31], [0xbcc7ca, 0x5d8c9b, .83, .23, .17], [0xadc6cc, 0x4d7483, 1.25, .27, .20]][spec],
      [c, d, l, h, w] = specData;
    return makeObj13(g => {
      game.egg(c, 0, 0, 0, l, h, w);
      game.egg(0xe4e6d6, .045, -h * .19, 0, l * .78, h * .52, w * .95);
      game.egg(d, l * .12, h * .16, 0, l * .68, h * .30, w * .82);
      // Forked tail, separate dorsal, anal, pectoral fins; long upturned mouth on topmouth.
      for (let k of [-1, 1]) game.egg(d, -l * .57, k * h * .28, 0, l * .34, h * .52, w * .20, k * .56);
      let fin = game.mesh(game.cone, d, -l * .08, h * .40, 0, l * .32, h * .6, w * .13, 0, 0);
      fin.rotation.z = -.25;
      for (let k of [-1, 1]) {
        game.egg(d, l * .12, -h * .14, k * w * .48, l * .28, h * .18, w * .28, k * .46);
        game.egg(0xf5de9c, l * .31, h * .07, k * w * .48, .068, .068, .034);
        game.egg(0x21383d, l * .32, h * .07, k * w * .55, .037, .037, .024);
      }
      if (spec === 3) {
        game.egg(c, l * .49, h * .1, 0, l * .24, h * .30, w * .8);
        game.box(0x657d7f, l * .48, h * .15, 0, .17, .023, w * .88);
      }
      for (let i = 0; i < 9; i++) game.egg(0xd3dcda, -l * .31 + i * l * .071, 0, w * .49, .025, .027, .014);
    });
  }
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
        f.timer=f.run?.62+Math.random()*.54:1.15+Math.random()*1.5;
        if(f.run)f.dir*=-1;
      }
      const pull=f.run?(.26+.1*f.power)*(.62+.38*f.energy):0;
      f.tension+=d*((f.held?.29:-.34)+pull+.035*Math.sin(f.age*4.5));
      if(f.tension>=1)return '断线了，冲刺时松开收线';
      if(f.tension<=0)return '鱼线太松，鱼儿脱钩了';
      const efficient=f.tension>=.24&&f.tension<=.77;
      const strain=(efficient?1:.3)*(f.held?1:.57);
      f.energy=Math.max(0,f.energy-d*strain*(f.run?.24:.18)/(1+.47*f.power));
      const gain=f.held?(efficient?.99:.37):0;
      f.distance=Math.max(f.energy*.93,f.distance+d*(pull*1.88-gain));
      if(f.distance<.08 && f.energy<.08)return 'land';
      if(f.age>32)return '鱼钻进了水草，保持在绿区再试';
    }
    return '';
  }
  function fishingControls(p){
    const panel=game.$('#fishControls'),button=game.$('#hookNow'),track=game.$('#castTrack');
    const readout=document.createElement('div'),bar=document.createElement('div'),fill=document.createElement('div');
    readout.style.cssText='font-size:13px;color:#ffe6a7;margin-top:5px;font-variant-numeric:tabular-nums';
    bar.style.cssText='height:5px;border-radius:6px;overflow:hidden;background:#ffffff26;margin:5px 0 9px';
    fill.style.cssText='background:#ffd183;height:100%;border-radius:6px';
    bar.append(fill);
    button.before(readout,bar);
    panel.hidden=false;
    button.style.touchAction='none';
    button.style.userSelect='none';
    button.style.webkitTouchCallout='none';
    p.meter={readout,bar,fill};
    readout.hidden=bar.hidden=true;
    const release=()=>{if(p.fight)p.fight.held=false};
    function press(){
      if(game.E13.paused||game.dialog.open)return;
      if(p.stage==='fight'){p.fight.held=true;return}
      if(p.stage==='miss'){
        p.bait.visible=true;
        p.recast=true;
        p.stage='cast';p.t=game.clock;p.next=game.clock+1.32;
        game.E13.summary='重新抛竿';
        return;
      }
      if(p.stage!=='bite'||p.hooked!=null)return;
      const u=(game.clock-p.t)/(p.next-p.t);
      p.hooked=u>=.28&&u<=.72;
      p.next=game.clock;
      button.disabled=true;
    }
    const down=e=>{
      if(e.code!=='Space'||e.ctrlKey||e.metaKey||e.altKey||game.dialog.open||game.pcKeys.open||game.E13.paused)return;
      e.preventDefault();e.stopPropagation();
      if(!e.repeat)press();
    };
    const up=e=>{if(e.code==='Space')release()};
    // Releasing a hold after a snapped line must not click the new retry action.
    let heldGesture=false;
    button.onclick=e=>{if(p.stage!=='fight'&&!(e?.detail&&heldGesture))press()};
    button.onpointerdown=e=>{
      heldGesture=p.stage==='fight';
      if(p.stage!=='fight'||!e.isPrimary||e.button!==0)return;
      e.preventDefault();
      button.setPointerCapture?.(e.pointerId);
      press();
    };
    button.onpointerup=button.onlostpointercapture=button.onpointercancel=release;
    window.addEventListener('keydown',down,true);
    window.addEventListener('keyup',up,true);
    window.addEventListener('blur',release);
    document.addEventListener('visibilitychange',release);
    p.reset=()=>{
      window.removeEventListener?.('keydown',down,true);
      window.removeEventListener?.('keyup',up,true);
      window.removeEventListener?.('blur',release);
      document.removeEventListener?.('visibilitychange',release);
      panel.hidden=true;
      button.onclick=button.onpointerdown=button.onpointerup=button.onpointercancel=button.onlostpointercapture=null;
      readout.remove();bar.remove();
      button.textContent='提竿';
      track.style.background='';
      game.$('#castTrack i').style.cssText='';
    };
  }
  function updateMeter(p){
    const stage=p.stage,bite=stage==='bite',f=p.fight,button=game.$('#hookNow');
    const {readout,bar,fill}=p.meter;
    const u=bite?Math.max(0,Math.min(1,(game.clock-p.t)/Math.max(.01,p.next-p.t))):0;
    const zone=game.$('#castTrack i'),track=game.$('#castTrack');
    readout.hidden=bar.hidden=!f;
    button.disabled=!f&&stage!=='miss'&&(!bite||p.hooked!=null);
    game.$('#castPin').style.left=100*(f?f.tension:u)+'%';
    if(f){
      zone.style.cssText='left:24%;width:53%';
      track.style.background='linear-gradient(90deg,#9b6844,#ffb961 24%,#ffb961 77%,#fa634d)';
      fill.style.width=f.energy*100+'%';
      readout.textContent='鱼力 '+Math.ceil(f.energy*100)+'%　距岸 '+f.distance.toFixed(1)+' 米　张力 '+Math.round(f.tension*100);
      button.textContent=f.held?'松开放线':'按住收线 · 空格';
      game.$('#floatNote').textContent=f.tension>.77?'线快断了！立即松开':f.tension<.24?'鱼线太松！按住收线':f.run?'鱼儿冲刺！松开缓一缓':f.energy<.08?'鱼已疲惫，收线靠岸':'收放交替，让白针留在绿区';
    }else{
      zone.style.cssText='';track.style.background='';
      button.textContent=stage==='miss'?'再抛一竿':'提竿 · 空格';
      game.$('#floatNote').textContent=bite?(u<.28?'先别急…':u<=.72?'现在提竿！':'鱼要跑了！'):stage==='wait'?'看漂，进入绿色时提竿':stage==='miss'?p.reason:stage==='lift'?'稳住，提鱼上岸！':'已钓 '+p.caught+' 尾';
    }
  }
  function startFish13() {
    let p = game.E13.props = {
      remove: [],
      type: 'fish',
      stage: 'cast',
      t: game.clock,
      next: game.clock + 3,
      caught: 0,
      attempts: 0
    };
    p.manual = !!game.E13.queue[game.E13.index??0]?.manual;
    if(p.manual)fishingControls(p);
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
    let line = makeObj13(g => {});
    let old = game.holder;
    game.holder = line;
    let seg = game.mesh(game.tube, 0xcbd8c7, 0, 0, 0, .019, 1, .019);
    game.holder = old;
    const spray=makeObj13(()=>{
      p.drops=Array.from({length:12},()=>game.egg(0xd4fff6,0,0,0,.065,.14,.065));
    });
    spray.visible=false;p.spray=spray;
    p.remove.push(spray,rod, float, ...ripples, line);
    p.rod = rod;
    p.float = float;
    p.ripples = ripples;
    p.line = seg;
    p.z = z;
    p.fish = null;
    game.initFishingView(p);
    game.cat.rotation.y = Math.PI / 2;
    game.E13.summary = '抛竿，观察鱼漂';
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
      p.next = p.t + (p.fast ? 1 : 1.65);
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
    if (stage === 'cast') {
      pitch = .87 * (1 - u) + .06;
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
    p.rod.rotation.y=Math.PI/2-sway*.26;
    let point=game.v(0,0,0);
    for(let j=0;j<p.shaft.length;j++){
      const r=(j+1)/p.shaft.length,shaft=p.shaft[j];
      const end=game.v(0,1.18*r-(.16+force*1.92)*r*r,2.8*r-force*.32*r*r*r);
      segment13(shaft,point,end);
      shaft.scale.x=shaft.scale.z=.076-.048*r;
      point=end;
    }
    let tip=p.rod.localToWorld(point),h=p.hook.position;
    let near = game.v(p.x + .55, 1.04, z + .1),
      surface = game.v(p.x + 2.89 + .045 * Math.sin(game.clock), water - .39 + (stage === 'bite' ? -.22 * Math.abs(Math.sin(t * 5)) : 0), z + .085 * Math.sin(game.clock));
    p.spray.visible=!!f;
    if(f){
      surface.set(p.x+1.77+Math.min(2,f.distance*.36),water+.045+.078*Math.sin(t*7)+(f.run?.36*Math.abs(Math.sin(f.timer*3.2)):0),z+sway);
      p.spray.position.set(surface.x,water,surface.z);
      p.drops.forEach((drop,j)=>{
        const a=(t*1.9+j*.236)%1,k=f.run?1:.39;
        drop.position.set(k*a*Math.sin(j*5),k*2.3*a*(1-a),k*a*Math.cos(j*5));
        drop.visible=f.run||j<5;
      });
    }
    if(stage==='lift'&&p.lastHook)surface.copy(p.lastHook);
    h.copy(surface).lerp(game.v(tip.x + .09 * Math.sin(t * 6), tip.y - 1.22, z + .12 * Math.sin(t * 4)), raise).lerp(near, check);
    if (stage === 'cast') h.y += 1.08 * Math.sin(Math.PI * cast);
    segment13(p.line, tip, h);
    p.line.scale.x = p.line.scale.z = f?.026:.014;
    p.float.position.copy(h).lerp(tip, Math.min(.88, .39 / h.distanceTo(tip)));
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
      o.rotation.set(.1 * Math.sin(game.clock * 8), .32 * Math.sin(game.clock * 7), Math.PI / 2 + .24 * Math.sin(game.clock * 9));
      if(f)o.rotation.set(.24*Math.sin(t*13),Math.PI+sway+.37*Math.sin(t*10),-.29-.21*Math.sin(t*8));
      o.position.copy(h).sub(game.v(p.mouth, 0, 0).applyQuaternion(o.quaternion));
      if (stage === 'release') o.position.lerp(game.v(p.x - .46, .31, z), u);
    }
    if(p.manual)updateMeter(p);
    if(f){
      if(!result)return;
      p.fight=null;
      p.spray.visible=false;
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
    if (game.clock < p.next) return;
    function next(k, d, msg) {
      p.stage = k;
      p.t = game.clock;
      p.next = game.clock + d * (p.fast ? .57 : 1);
      game.E13.summary = msg;
    }
    if (stage === 'cast') next('wait', p.manual ? 1.4 + Math.random()*2.5 : p.fast ? 1.8 : 5 + Math.random() * 14, '看漂，等鱼儿靠近');else if (stage === 'wait') {
      p.attempts++;
      p.hooked=null; next('bite', p.manual ? 2.1 : 1.3, '浮漂下沉，准备提竿');
    } else if (stage === 'bite') {
      if (p.manual ? !p.hooked : Math.random() < .30) {
        p.reason=p.hooked===false?'提竿时机不对，鱼儿跑了':'错过鱼口，再试一次';
        p.exposed = Math.random() < .66;
        p.bait.visible = !p.exposed;
        next('miss', 1.45, '脱钩了，收线看看鱼饵');
        return;
      }
      let k = p.kind = [1, 2, 1, 2, 3, 0][Math.floor(Math.random() * 6)],
        range = [[22, 48], [10, 28], [7, 17], [14, 38]][k];
      p.cm = +(range[0] + (range[1] - range[0]) * Math.random() ** 1.55).toFixed(1);
      let len = [1.12, .70, .83, 1.25][k],
        scale = p.cm * .019 / len;
      p.fish = fishModel13(k);
      p.fish.scale.setScalar(scale);
      p.mouth = .49 * len * scale;
      p.fish.position.copy(h);
      p.fish.rotation.z = Math.PI / 2;
      p.fish.position.y -= p.mouth;
      p.remove.push(p.fish);
      p.bait.visible = false;
      if(p.manual){
        const power=Math.min(1,p.cm/48);
        p.fight={age:0,at:game.clock,tension:.5,energy:1,held:false,run:false,timer:1.25,distance:3.1+1.7*power,power,dir:Math.random()<.5?1:-1};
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
      game.keep19(name, p.cm);
      game.event9?.('fish');
      s.fish[name] = (s.fish[name] || 0) + 1;
      s.best = Math.max(s.best, p.cm);
      s.lengths = [name + ' ' + p.cm + ' 厘米', ...(s.lengths || [])].slice(0, 12);
      game.save();
      game.award9('fish13' + p.kind, '初遇' + name, '湖畔鱼获');
      next('land', 2.8, name + ' · ' + p.cm + ' 厘米 · 共 ' + p.caught + ' 尾');
    } else if (stage === 'land') next('release', 1.9, '收入鱼篓，可以带去南门卖给小王');else if (stage === 'miss') next('inspect', 1.8, '收回鱼钩，检查钩尖有没有露出来');else if (stage === 'inspect') next('bait', 2.1, p.exposed ? '钩尖露出来了，补上新饵' : '鱼饵还在，整理好再抛');else {
      if (p.fish) {
        p.fish.removeFromParent();
        p.remove.splice(p.remove.indexOf(p.fish), 1);
        p.fish = null;
      }
      p.bait.visible = true;
      p.recast = true;
      next('cast', 1.65, '重新抛竿');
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
    game.fishNames13 = ['白鲢', '鲫鱼', '餐条', '翘嘴'];
  };
}
