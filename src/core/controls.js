export function registerCoreControls(game) {
  function resetView(){
    if(game.E13.running||game.playing9||game.mini10)return
    if(game.wide11)game.overview11()
    if(game.level===4&&game.zoom>2.05)game.zoom=1.15
    if(game.opts.view)game.preferredView()
    else{
      game.manualView=false;game.shopStreet7=null
      game.tilt=game.level===4?.64:game.level===7?.76:.88
      if(game.level===7)game.rot=0
    }
  }
  game.resetView=resetView
  const zoom=v=>game.wide11?game.zoom:game.T.MathUtils.clamp(v,game.level===7?.83:.66,game.level===7?1.55:game.level===4?(game.cat.position.x>3?4.5:2.05):1.62)
  function tap(e) {
    if (game.playing9 || game.walk10 || game.E13.running) return;
    game.ray.setFromCamera({
      x: 2 * e.clientX / innerWidth - 1,
      y: 1 - 2 * e.clientY / innerHeight
    }, game.viewCam22||game.cam);
    if(game.level===4&&game.zoom===7){
      const hit=game.ray.ray.intersectPlane(game.plane,game.v())
      resetView()
      if(hit&&game.allowed13(hit.x,hit.z))game.move(hit.x,hit.z)
      return
    }
    if(game.wide11&&game.level===4){
      const hit=game.ray.ray.intersectPlane(game.plane,game.v())
      game.overview11()
      if(hit){const home=game.homes16.find(([,x,z])=>Math.abs(x-hit.x)<4&&Math.abs(z-hit.z)<3.8);if(home)return game.neighborMenu(home[0]);game.move(hit.x,hit.z)}
      return
    }
    let hits = game.ray.intersectObjects([...(game.walkEye22?[]:[game.petObj10 || game.cat]), ...game.people.filter(a => a.parent === game.world), ...game.targets.filter(t=>t[0].visible).map(t => t[0])], true);
    if (hits.length) {
      let o = hits[0].object;
      while (o) {
        if (o === game.cat || o === game.petObj10) {
          if(game.profile19)game.menu19();else game.pet11();
          return;
        }
        if (game.people.includes(o) && o.userData.companion) {
          game.family14(game.people.indexOf(o));
          return;
        }
        if (game.people.includes(o)) {
          game.visit(game.people.indexOf(o));
          return;
        }
        let t = game.targets.find(t => t[0] === o);
        if (t) {
          if (game.auto10) game.halt11();
          game.move(t[1], t[2], t[3]);
          return;
        }
        o = o.parent;
      }
    }
    const ray=game.ray.ray
    let p = ray.intersectPlane(game.plane, game.v());
    if(game.level===4&&game.viewCam22?.isPerspectiveCamera){
      // Intersect the actual arch before the flat ground beyond it. March
      // only inside the narrow height band where the bridge can be hit.
      const {origin:o,direction:d}=ray
      if(d.y<-.0001&&o.y>0){
        const start=Math.max(0,(2.13-o.y)/d.y),end=Math.min(140,-o.y/d.y)
        for(let t=start;t<end;t+=.07){
          const x=o.x+t*d.x,z=o.z+t*d.z
          if(x<5||x>21||Math.abs(z+46)>3)continue
          if(o.y+t*d.y<=game.bridgeRise12(x,z)){p=ray.at(t,game.v());break}
        }
      }
    }
    if (p) {
      if (game.level === 4 && game.spot14(p)) return;
      if (game.level === 0 && Math.abs(p.x + 5.37) < 1.1 && Math.abs(p.z + 4.88) < .93) return game.toDoor14();
      if (game.auto10) game.halt11();
      if (game.level === 5 && Math.hypot(p.x - 7, p.z - 11.6) < 2) return game.walkin10();
      if (game.level === 5 && Math.hypot(p.x + 2, p.z + 3) < 2) return game.move(-2, -3, game.enter10);
      game.move(p.x, p.z);
    }
  }
  function dist(t) {
    return Math.hypot(t[1] - game.cat.position.x, t[2] - game.cat.position.z);
  }
  function portrait(i) {
    let s = new game.T.Scene();
    game.lights(s);
    let m = (i === 4 ? game.cat : game.people[i]).clone();
    m.visible = true;
    m.position.set(0, 0, 0);
    m.rotation.set(0, 0, 0);
    m.scale.setScalar(1);
    s.add(m);
    let y = i === 4 ? .91 : 1.83,
      h = i === 4 ? .786 : .806,
      c = new game.T.OrthographicCamera(-h, h, h, -h, .01, 20);
    c.position.set(.29, y + .6, 6);
    c.lookAt(0, y, 0);
    game.lastViewport = null;
    game.r.setSize(108, 108);
    game.r.render(s, c);
    game.portraits[i] = game.canvas.toDataURL();
    game.resize();
    if (game.world) game.r.render(game.scene, game.cam);
  }
  Object.assign(game, {
    tap,
    dist,
    portrait
  });
  return function initialize() {
    game.canvas = game.r.domElement;
    game.fingers = new Map();
    game.pinch = null;
    game.gap9 = () => {
      let [[a, b], [x, y]] = [...game.fingers.values()];
      return Math.max(1, Math.hypot(x - a, y - b));
    };
    game.canvas.onpointerdown = e => {
      game.canvas.setPointerCapture(e.pointerId);
      game.fingers.set(e.pointerId, [e.clientX, e.clientY]);
      if (game.fingers.size >= 2) {
        game.pinch = [game.gap9(), game.walkEye22?game.focusEye22():game.zoom, game.walkEye22];
        game.drag = null;
        return;
      }
      game.drag = [e.clientX, e.clientY, game.rot, game.tilt];
      if(game.walkEye22)game.drag.gaze=game.gaze22();
    };
    game.canvas.onpointermove = e => {
      if (!game.fingers.has(e.pointerId)) return;
      game.fingers.set(e.pointerId, [e.clientX, e.clientY]);
      if (game.pinch && game.fingers.size >= 2) {
        const scale=game.pinch[1]*game.pinch[0]/game.gap9()
        if(game.pinch[2])game.focusEye22(scale)
        else game.zoom=zoom(scale)
        return;
      }
      if (!game.drag) return;
      let dx = e.clientX - game.drag[0],
        dy = e.clientY - game.drag[1];
      if (Math.hypot(dx, dy) > 5 || game.drag[4]) {
        game.drag[4] = true;
        if(game.wide11||game.E13.running||!game.opts.drag)return
        if(game.walkEye22)return game.gaze22(dx,dy,game.drag.gaze)
        const shop=game.level===7,clamp=game.T.MathUtils.clamp
        game.streetGoal=null;game.manualView=true
        const yaw=game.drag[2]-dx*.004*game.opts.drag
        game.rot=shop?clamp(yaw,-.48,.48):yaw
        game.tilt=clamp(game.drag[3]+dy*.003*game.opts.drag*(game.opts.invert?-1:1),shop?.46:.42,shop?1.21:1.36)
      }
    };
    game.canvas.onpointercancel = game.canvas.onlostpointercapture = e => {
      if (game.fingers.delete(e.pointerId)) {
        game.drag = null;
        game.pinch = null;
      }
    };
    game.canvas.onpointerup = e => {
      game.fingers.delete(e.pointerId);
      if (!game.pinch && game.drag && !game.drag[4]) tap(e);
      game.drag = null;
      game.pinch = null;
    };
    game.canvas.onwheel = e => {
      if(game.E13.running)return
      if(game.walkEye22)game.focusEye22(game.focusEye22()*Math.exp(e.deltaY*.00165))
      else game.zoom=zoom(game.zoom*Math.exp(e.deltaY*.0007))
    };
    game.pcKeys = game.$('#pcKeys');
    game.pcFull = game.$('#pcFull');
    game.$('#pcHelp').onclick = () => game.pcKeys.showModal();
    game.pcFull.onclick = async () => {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();else await document.documentElement.requestFullscreen();
      } catch {
        game.speak('请使用浏览器菜单开启全屏', 3);
      }
    };
    document.addEventListener('fullscreenchange', () => {
      game.pcFull.textContent = document.fullscreenElement ? '退出全屏' : '全屏';
    });
    game.pcKey = e => /^Key[A-Z]$/.test(e.code) ? e.code.slice(3).toLowerCase() : e.key.toLowerCase();
    game.resetKeys = () => {
      game.keys = {};
    };
    new MutationObserver(game.resetKeys).observe(document.body, {
      attributes: true,
      subtree: true,
      attributeFilter: ['open']
    });
    window.onkeydown = e => {
      if (e.ctrlKey || e.altKey || e.metaKey || e.isComposing || document.querySelector('dialog[open]') || game.playing9) return;
      let k = game.pcKey(e),
        map = game.$('#district'),
        panel = game.$('#planner13');
      if(game.$('#bench').open){if(k==='escape')game.$('#bench').open=false;return}
      if (k === 'escape') {
        if (!panel.hidden) panel.hidden = true;else if (game.wide11) game.overview11();else game.$('#bench').open = false;
        return;
      }
      if (e.target.matches('input,textarea,select,[contenteditable=true]')) return;
      if (k === 'f' && !game.mini10) {
        if (!e.repeat) game.pcFull.click();
        return;
      }
      if (k === 't') {
        if (!e.repeat) {
          game.resetKeys();
          game.panel13();
        }
        return;
      }
      if (!panel.hidden) return;
      if(k==='c'&&!e.repeat)return game.toggleEye22()
      if(k==='r'&&!e.repeat){game.eye22(false);return resetView()}
      if(k==='m'&&!game.mini10) {
        if (!e.repeat) {
          game.resetKeys();
          map.classList.remove('folded');
          game.$('#resize16').click();
        }
        return;
      }
      if (map.classList.contains('large') && !map.hidden) return;
      if (k === 'v') {
        if (!e.repeat) game.shop7==='mall'?game.overview11():game.invite8();
        return;
      }
      if (game.auto10 || game.walk10 || game.E13.running) return;
      if (k === 'b') {
        if (!e.repeat) game.bag();
        return;
      }
      if (['w', 'a', 's', 'd', 'arrowleft', 'arrowright', 'arrowup', 'arrowdown'].includes(k)) {
        e.preventDefault();
        game.keys[k] = true;
      }
      if (k === 'e' && !e.repeat) {
        if(!game.tourCode19&&game.bank21?.())return game.startFishing20()
        let t = game.targets.filter(t=>t[0].visible).sort((a, b) => dist(a) - dist(b))[0];
        if (t) game.move(t[1], t[2], t[3]);
      }
    };
    window.onkeyup = e => game.keys[game.pcKey(e)] = false;
    window.onblur = game.resetKeys;
  };
}
