export function registerTackle21(game) {
  const css = `
    body.angling21 {
      --left21:max(3.6vw,calc(10px + env(safe-area-inset-left)));
      --right21:max(3.6vw,calc(10px + env(safe-area-inset-right)));
      --top21:max(2.6vh,calc(8px + env(safe-area-inset-top)));
      --base21:max(5vh,calc(12px + env(safe-area-inset-bottom)));
      --side21:clamp(52px,6vw,68px);
      --reel21:clamp(86px,10vw,116px);
      --sea21:#10394acc;
      --gold21:#ffe3a1;
    }
    body.angling21 #pairWave {z-index:101!important}
    body.angling21 :is(#dayView,#district,#nav10,#pcTools,#fold18,#play20,#pins,#home15,#destinations,#straight,#weather,#dock,#forecast,#bag20,#wallet19,#hint,#say,#where,#pet,#tools,#coach,#floors,#doorLights,#story5),
    body.angling21.trophy21 :is(#fishControls,#fishView,#activity13){display:none!important}
    body.angling21 #fishControls:not([hidden]) {
      inset:0!important;position:fixed;transform:none!important;width:auto!important;
      padding:0!important;max-width:none;border:0;border-radius:0;box-shadow:none;
      background:linear-gradient(#0529389e,transparent 100%) top / 100% min(170px,39vh) no-repeat,
                 linear-gradient(transparent,#062d3cd9) bottom / 100% min(210px,46vh) no-repeat;
      pointer-events:none;text-shadow:0 1px 4px #06283eae;font-variant-numeric:tabular-nums;
    }
    body.angling21 #fishControls button {pointer-events:auto;cursor:pointer;touch-action:manipulation}
    #fishControls .water21 {position:absolute;z-index:-1;inset:0;pointer-events:auto;touch-action:none;-webkit-touch-callout:none}
    #fishControls[data-step21=aim] .water21 {cursor:crosshair}
    #fishControls[data-step21=fight] .water21,#fishControls[data-step21=bite] .water21 {cursor:pointer}
    #fishControls .place21 {position:absolute;top:var(--top21);left:var(--left21);max-width:32vw;text-align:left;line-height:1.5}
    #fishControls .place21 strong {font-size:clamp(17px,2vw,23px);letter-spacing:.04em}
    #fishControls .place21 strong::before {content:"";display:inline-block;width:.44em;height:.44em;
      border:.15em solid var(--gold21);border-radius:100% 100% 0;transform:rotate(45deg);margin:0 .42em .12em .1em}
    #fishControls .place21 small {margin-left:.9em;font-size:13px;color:#e4fbff;white-space:nowrap}
    #fishControls .place21 div {font-size:clamp(13px,1.35vw,16px);color:var(--gold21);margin-top:3px}
    #fishControls .spots21 {position:absolute;top:var(--top21);left:50%;transform:translateX(-50%);
      padding:3px;border-radius:32px;background:var(--sea21);border:1px solid #e9fff53b}
    #fishControls.shore21:not([data-step21=aim]) .spots21 {display:none!important}
    #fishControls .spots21 button {min-width:clamp(70px,7vw,95px);min-height:38px;border:0;
      border-radius:28px!important;font-size:14px!important;background:transparent!important}
    #fishControls .spots21 button[aria-pressed=true] {background:#fff6dd!important;color:#174549!important}
    body.angling21 #activity13 {z-index:99;position:fixed;top:var(--top21);left:auto;right:var(--right21);
      transform:none;min-width:0;box-shadow:none;padding:0;background:transparent}
    body.angling21 #activity13 :is(strong,small),body.angling21.instant21 #skip13 {display:none}
    body.angling21 #activity13 button,body.angling21 #fishView,body.angling21 #fishControls .buzz21 {
      background:var(--sea21)!important;color:white!important;border-radius:24px;
      border:1px solid #e9fff53b;box-shadow:none;min-height:40px;font-weight:700;line-height:1.2;
      font-size:14px;padding:5px 14px!important;margin:0 0 0 6px;cursor:pointer
    }
    body.angling21 #activity13 #stop13 {background:#fff7e6!important;color:#19474a!important}
    body.angling21 #fishView,body.angling21 #fishControls .buzz21 {
      z-index:99;position:fixed;right:var(--right21);top:calc(var(--top21) + 46px);
      font-size:13px;min-height:37px;width:84px;padding:4px!important
    }
    body.angling21 #fishControls .buzz21 {right:calc(var(--right21) + 90px)}
    body.angling21 #fishControls .buzz21:disabled {display:none}
    #fishControls .gauge21 {
      position:absolute;bottom:var(--base21);left:50%;transform:translateX(-50%);
      width:min(410px,49vw);min-height:var(--reel21);display:flex;flex-direction:column;
      justify-content:center;align-items:stretch;gap:8px;line-height:1.35
    }
    #fishControls .cue21 {font-size:clamp(17px,1.65vw,22px);color:#fffdf5;
      text-shadow:0 2px 5px #062435,0 1px 16px #062435a6;line-height:1.35}
    #fishControls .cue21.hot21 {color:#fff4bf;animation:take21 .28s ease-out}
    #fishControls .cue21.danger21 {color:#ffdbc2;text-shadow:0 0 5px #9f3123,0 2px 8px #67291b}
    #fishControls .gauge21 #floatNote {font-size:14px;font-weight:600;color:#eefcff}
    #fishControls .gauge21 #castTrack {
      margin:2px 0;width:100%;height:12px;border-radius:10px;background:#082d43b8!important;
      box-shadow:0 0 0 2px #ebfcff77,0 2px 10px #05172572
    }
    #fishControls[data-step21=fight] #castTrack {
      background:linear-gradient(90deg,#fa895c,#ffbe62 24%,#ffd67b 77%,#fc5656)!important
    }
    #fishControls .gauge21 #castTrack i {
      background:repeating-linear-gradient(115deg,transparent 0 8px,#fff3 8px 10px),#4de2ad;
      box-shadow:inset 2px 0 #e3fff4,inset -2px 0 #e3fff4
    }
    /* The golden interval matches the simulation's 8.7% perfect-strike margin. */
    #fishControls[data-step21=bite].shore21 #castTrack::before {
      content:"";position:absolute;z-index:1;inset:0 41.3%;background:#ffd555;
      border-inline:2px solid #fffacb;box-shadow:0 0 10px #ffda81
    }
    #fishControls .gauge21 #castPin {z-index:2;top:-6px;height:24px;width:5px;
      box-shadow:0 0 0 1px #204437c4,0 2px 7px #123b45;background:white}
    #fishControls .gauge21 #castPin:before {content:"";position:absolute;top:-2px;left:-3px;
      border-radius:2px;background:white;width:11px;height:5px}
    #fishControls .power21 {margin:0!important;font-weight:700;font-size:15px!important;color:#fff7d4!important}
    #fishControls .energy21 {width:100%;margin:0!important;background:#05344a99!important;height:6px!important}
    #fishControls .energy21 div {background:linear-gradient(90deg,#ffd477,#ffeac0)!important}
    #fishControls .tackle20 {position:absolute;left:var(--left21);bottom:var(--base21);
      height:var(--reel21);gap:10px}
    body.angling21 #fishControls .tackle20 button:not(#hookNow) {
      width:var(--side21);height:var(--side21);border-radius:50%;border:2px solid #f5f6e5c9;
      font:700 27px/1 system-ui;background:#0d3e51aa;box-shadow:0 4px 12px #0026352f;color:white
    }
    body.angling21 #fishControls .tackle20 button[aria-pressed=true]:not(#hookNow) {
      color:#103a40;background:#92ebc8;border-color:white
    }
    body.angling21 #fishControls .tackle20 button.point21:not(#hookNow) {
      color:#664205;background:#ffcf76;border-color:#fff6c7;animation:point21 .9s infinite
    }
    #fishControls .tackle20:has(button:not(#hookNow):not([hidden])):after {
      content:attr(data-action21);position:absolute;white-space:nowrap;left:50%;
      top:calc(50% + var(--side21)/2 + 6px);transform:translateX(-50%);font-size:13px
    }
    body.angling21 #fishControls #hookNow {
      position:fixed;right:var(--right21);bottom:var(--base21);
      width:var(--reel21);height:var(--reel21);border-radius:50%;font-size:0;
      border:4px solid #fff9db;outline:3px solid #173e4f65;touch-action:none;
      background:radial-gradient(circle at 45% 20%,#ffecad 5%,#ffc65e 65%,#e79939);
      box-shadow:0 5px 0 #97653599,0 8px 18px #19313e52,inset 0 0 0 3px #ffc761;
      color:#563912;display:flex;align-items:center;justify-content:center;flex-direction:column;
      gap:2px;line-height:1.1;transition:transform .1s
    }
    body.angling21 #fishControls #hookNow::before {content:attr(data-verb21);font-size:clamp(20px,2vw,25px);font-weight:900}
    body.angling21 #fishControls #hookNow::after {content:attr(data-way21);font-size:12px;font-weight:700}
    body.angling21 #fishControls #hookNow.ready21 {background:#8bf5bf;animation:point21 .65s infinite}
    body.angling21 #fishControls #hookNow.reel21 {background:#ffac7f}
    body.angling21 #fishControls #hookNow:disabled {background:#164459ad;color:#fffbe5;box-shadow:none;
      opacity:1;border-color:#fff8d890;cursor:default}
    body.angling21 #fishControls #hookNow:active,body.angling21 #fishControls #hookNow.held21 {
      transform:translateY(3px) scale(.95)
    }
    body.angling21 #fishControls button:focus-visible {outline:3px solid white;outline-offset:4px}
    body.paused21 #fishControls .gauge21::after {content:"已暂停";color:#fff2c1;font-size:21px}
    body.paused21 #fishControls .gauge21 > * {display:none}
    body.paused21 #fishControls .tackle20,body.paused21 #fishControls .spots21 {visibility:hidden}
    @keyframes point21 {0%,100%{box-shadow:0 0 0 0 #fff7d4c7}85%{box-shadow:0 0 0 13px #fff7d400}}
    @keyframes take21 {0%{transform:scale(.82)}55%{transform:scale(1.12)}}
    @media (pointer:fine) and (min-width:850px) and (min-height:520px) {
      body.angling21 #fishControls:is([data-step21=aim],[data-step21=fight]) #hookNow::after {
        content:attr(data-way21) "空格"
      }
      body.angling21 #fishControls #hookNow.ready21::after {content:"轻点空格"}
    }
    @media (pointer:coarse) {
      #fishControls .tackle20:has(button:not(#hookNow):not([hidden])):after {content:attr(data-touch21)}
    }
    @media (max-width:830px) {
      body.angling21 {--left21:calc(12px + env(safe-area-inset-left));--right21:calc(12px + env(safe-area-inset-right))}
      #fishControls .place21 {max-width:46vw}
      #fishControls .spots21 {top:calc(var(--top21) + 56px);left:var(--left21);transform:none}
      #fishControls .spots21 button {font-size:12px!important;min-width:61px;min-height:34px}
      #fishControls .gauge21 {width:min(53vw,350px)}
      #fishControls .power21 {font-size:13px!important}
      body.angling21 #activity13 button {font-size:13px;padding:6px 10px!important}
    }
    @media (max-width:600px) {
      #fishControls .place21 {max-width:calc(100% - var(--left21) - var(--right21) - 112px)}
      #fishControls .place21 div {font-size:12px}
      #fishControls .place21 small {font-size:11px;margin-left:.55em}
      #fishControls .spots21 {top:calc(var(--top21) + 67px)}
      body.angling21 #fishView,body.angling21 #fishControls .buzz21 {top:calc(var(--top21) + 67px)}
      body.angling21 #fishControls .buzz21 {top:calc(var(--top21) + 112px);right:var(--right21)}
      body.angling21:not(.instant21) #skip13 {position:absolute;top:112px;right:88px}
      #fishControls .gauge21 {min-height:0;width:calc(100% - 48px);bottom:calc(var(--base21) + var(--reel21) + 16px)}
      body.angling21 #fishControls:not([hidden]) {
        background:linear-gradient(#052938a3,transparent) top/100% 160px no-repeat,
                   linear-gradient(transparent,#062d3cdd) bottom/100% 285px no-repeat
      }
    }
    @media (max-height:500px) {
      body.angling21 {--base21:calc(9px + env(safe-area-inset-bottom));--top21:calc(5px + env(safe-area-inset-top));--reel21:74px;--side21:48px}
      #fishControls .gauge21 {gap:5px;bottom:var(--base21);min-height:var(--reel21);width:min(48vw,330px)}
      #fishControls .cue21 {font-size:16px}
      #fishControls .gauge21 #floatNote,#fishControls .power21 {font-size:12px!important}
      #fishControls .gauge21 #castTrack {height:10px}
      #fishControls .gauge21 #castPin {height:22px}
      #fishControls .tackle20:after {display:none}
      #fishControls .place21 div {margin-top:0}
      #fishControls .spots21 {top:calc(var(--top21) + 46px)}
      body.angling21 #fishView,body.angling21 #fishControls .buzz21 {top:calc(var(--top21) + 44px)}
      body.angling21 #fishControls .buzz21 {right:calc(var(--right21) + 90px)}
    }
    @media (max-width:530px) and (max-height:500px) {
      #fishControls .gauge21 {bottom:calc(var(--base21) + var(--reel21));min-height:0;width:calc(100% - 48px)}
      body.angling21 #fishControls .buzz21 {top:calc(var(--top21) + 85px);right:var(--right21)}
    }
    @media (prefers-reduced-motion:reduce) {
      body.angling21 #fishControls * {animation:none!important;transition:none!important}
    }
  `;

  function text(el,value) {
    if (el.textContent !== value) el.textContent = value;
  }
  function flag(el,key,value) {
    if (el.dataset[key] !== value) el.dataset[key] = value;
  }
  function node(name,cls) {
    const el=document.createElement(name);
    el.className=cls;
    return el;
  }

  // A press on the water is identical to a press on #hookNow. Dragging
  // during the hold changes lanes; never emit a second "click" on release.
  function wireLake(p,hud) {
    const {water,button}=hud;
    const scan=game.scanShore22(p,water);
    let finger=null, anchor=0;
    const down=e=>{
      if(scan.down(e))return;
      if(e.button!==0 || !e.isPrimary || !['aim','fight','bite','miss'].includes(p.stage) ||
        game.E13.paused || document.hidden || !p.gesture21) return;
      e.preventDefault();
      const surface=e.currentTarget===water;
      finger=e.pointerId;
      anchor=e.clientX;
      if(surface) {
        water.setPointerCapture?.(finger);
        p.gesture21.press();
      }
    };
    const move=e=>{
      if(scan.move(e))return;
      if(e.pointerId!==finger || !p.gesture21 || game.E13.paused) return;
      const dx=e.clientX-anchor;
      if(Math.abs(dx)<24) return;
      const dir=Math.sign(dx);
      if(p.stage==='aim' || (p.fight && p.lean!==dir)) p.gesture21.steer(dir);
      anchor=e.clientX;
    };
    const up=e=>{
      if(scan.stop(e))return;
      if(e.pointerId!==finger) return;
      finger=null;
      if(e.currentTarget===water) p.gesture21?.release();
    };
    const abort=e=>{
      if(scan.stop(e))return;
      if(finger==null || (e?.pointerId!=null && e.pointerId!==finger)) return;
      finger=null;
      p.gesture21?.cancel();
    };
    const events={pointerdown:down,pointermove:move,pointerup:up,pointercancel:abort,lostpointercapture:abort};
    for(const [event,fn] of Object.entries(events)){
      water.addEventListener(event,fn);
      button.addEventListener(event,fn);
    }
    // A second thumb may steer while the primary pointer is reeling.
    // Touch browsers do not consistently generate a click for that finger.
    const unbindSides=p.meter.sides.map((side,i)=>{
      let lastTouch=-Infinity;
      const touch=e=>{
        if(e.pointerType!=='touch'||e.button!==0||!p.gesture21) return;
        e.preventDefault();
        lastTouch=e.timeStamp;
        p.gesture21.steer(i?1:-1);
      };
      const dedupe=e=>{
        if(e.detail && e.timeStamp-lastTouch<900 && e.pointerType!=='mouse') e.stopImmediatePropagation();
      };
      side.addEventListener('pointerdown',touch);
      side.addEventListener('click',dedupe,true);
      return ()=>{
        side.removeEventListener('pointerdown',touch);
        side.removeEventListener('click',dedupe,true);
      };
    });
    const pause=game.$('#pause13');
    const refresh=()=>{
      abort();
      if(game.E13.paused) p.gesture21?.cancel();
      document.body.classList.toggle('paused21',game.E13.paused);
    };
    pause.addEventListener('click',refresh);
    window.addEventListener('blur',abort);
    document.addEventListener('visibilitychange',abort);
    hud.unwire=()=>{
      abort();
      for(const unbind of unbindSides) unbind();
      for(const [event,fn] of Object.entries(events)) button.removeEventListener(event,fn);
      pause.removeEventListener('click',refresh);
      window.removeEventListener('blur',abort);
      document.removeEventListener('visibilitychange',abort);
    };
  }

  game.setupTackle21=p=>{
    if(p.hud21) return;
    const panel=game.$('#fishControls'), button=game.$('#hookNow');
    const note=game.$('#floatNote'),track=game.$('#castTrack'),{readout,bar}=p.meter;
    const style=node('style','style21'),water=node('div','water21');
    const place=node('div','place21'),bank=node('strong',''),clock=node('small',''),quest=node('div','');
    const gauge=node('div','gauge21'),cue=node('div','cue21');
    const buzz=panel.querySelector(':scope > button');
    style.textContent=css;
    cue.setAttribute('role','status');
    cue.setAttribute('aria-atomic','true');
    water.setAttribute('aria-hidden','true');
    place.append(bank,clock,quest);
    p.row.classList.add('spots21');
    buzz?.classList.add('buzz21');
    readout.classList.add('power21');
    bar.classList.add('energy21');
    gauge.append(cue,note,track,readout,bar);
    panel.prepend(water);
    panel.append(place,gauge,style);
    const job=game.E13.queue[game.E13.index??0];
    document.body.classList.add('angling21');
    document.body.classList.toggle('instant21',!!job?.instant10 || game.E13.queue.length<2);
    const hud=p.hud21={panel,button,water,place,bank,clock,quest,gauge,cue,note,track,style,job};
    if(p.bank21 && document.body?.nodeType===1)game.shoreBar23(p)
    wireLake(p,hud);
    game.updateTackle21(p);
  };

  game.updateTackle21=p=>{
    const h=p.hud21;
    if(!h || game.trophyOpen21) return;
    const {panel,button,bank,clock,quest,cue,note,job}=h;
    const f=p.fight,step=p.stage,aim=step==='aim',bite=step==='bite';
    const held=aim?p.chargeAt!=null:!!f?.held;
    const t=bite?(game.clock-p.t)/Math.max(.01,p.next-p.t):0;
    const strike=bite && p.hooked==null && t>=.28 && t<=.72;
    const danger=!!f && (f.tension>.77 || f.tension<.24);
    const counter=f?.run?-f.dir:0;
    const point=aim?Math.sign(p.targetLane-p.lane):counter===p.lean?0:counter;
    const sec=Math.max(0,Math.ceil((job?.seconds||0)-game.E13.elapsed));
    flag(panel,'step21',step);
    if(h.lastSecond!==sec || h.step!==step || h.caught!==p.caught || h.spot!==p.spot || h.site!==p.bank21) {
      panel.classList.toggle('shore21',!!p.bank21);
      text(bank,p.bank21?.name||game.fishSpots10[p.spot]);
      text(clock,(p.caught||0)+' 尾  ·  '+(job?.instant10 && p.bank21?'自由垂钓':game.time13(sec)));
      const q=game.quest21?.();
      text(quest,q?q.short+(q.reward?'  ·  +'+q.reward+' 金币':''):'钓一尾鱼，带回庭院');
      h.lastSecond=sec;h.step=step;h.caught=p.caught;h.spot=p.spot;h.site=p.bank21;
    }
    if(h.bar23)h.bar23(aim);
    let verb='等漂',way='看水面',hint='';
    if(aim){
      verb=held?'抛竿':'蓄力';way=held?'松开':'按住';
      hint=point?(held?'向':'按住向')+(point<0?'左':'右')+'滑，对准鱼影':
        held?'白针进绿区就松开':p.gesture21?'按住水面，绿区松手':'按住蓄力，绿区松手';
    }else if(bite){
      verb='提竿';way=strike?'点一下':'看白针';
      hint=strike?(p.gesture21?'漂沉了！点一下水面':'漂沉了！立即提竿'):t<.28?'试探咬口，先别提竿':'鱼要跑了！';
    }else if(step==='wait' && p.bank21){
      hint=p.error<.26?'命中鱼群！绿区提竿，金区完美':'等浮漂下沉，绿区提竿';
    }else if(f){
      verb=held?'放线':'收线';way=held?'松开':'按住';
      hint=f.tension>.77?'快断线了！松手放线':f.tension<.24?'线太松！按住收线':
        f.age<f.counterUntil21?'漂亮！卸力成功，拉近 26 厘米':f.run?(point?(point<0?'← 向左':'向右 →')+'压竿，松手卸力':'压住了！松手卸力'):
        f.energy<.08?'鱼累了，收线靠岸':p.bank21 && p.perfect21 && f.age<.76?'完美提竿！按住收线':'按住收线，松手放线，稳在绿区';
    }else if(step==='miss'){
      verb='再试';way='点一下';hint=p.reason+'，点水面重试';
    }else if(step==='cast'){
      verb='抛竿';way='入水中';
    }else if(step==='miss'){
      verb='再试';way='点一下';
    }else if(step==='lift'){
      verb='上鱼';way='提起中';
    }else if(step==='release'||step==='land'){
      verb='图鉴';way='查看';
    }else if(step!=='wait'){
      verb='收竿';way='准备中';
    }
    text(cue,hint);
    if(cue.hidden!==!hint) cue.hidden=!hint;
    cue.classList.toggle('hot21',strike||!!f?.run);
    cue.classList.toggle('danger21',danger);
    if(note.hidden!==!!hint) note.hidden=!!hint;
    button.classList.toggle('ready21',strike);
    button.classList.toggle('reel21',danger);
    button.classList.toggle('held21',held);
    flag(button,'verb21',verb);
    flag(button,'way21',way);
    flag(button.parentNode,'action21',aim?'调落点 · A / D':'压竿 · A / D');
    flag(button.parentNode,'touch21',aim?'左右调落点':'左右压竿');
    p.meter.sides.forEach((side,index)=>side.classList.toggle('point21',point===(index?1:-1)));
  };

  game.cleanTackle21=p=>{
    const h=p.hud21;
    if(!h) return;
    h.unwire();
    const {panel,button,note,track}=h;
    note.hidden=false;
    panel.prepend(note,track);
    button.classList.remove('held21','ready21','reel21');
    delete button.dataset.verb21;
    delete button.dataset.way21;
    delete panel.dataset.step21;
    panel.classList.remove('shore21');
    h.water.remove();h.place.remove();h.gauge.remove();h.style.remove();
    document.body.classList.remove('angling21','instant21','paused21');
    delete p.hud21;
  };
}
