export function registerCoreControls(game) {
  function tap(e) {
    if (game.playing9 || game.walk10 || game.E13.running) return;
    game.ray.setFromCamera({
      x: 2 * e.clientX / innerWidth - 1,
      y: 1 - 2 * e.clientY / innerHeight
    }, game.cam);
    let hits = game.ray.intersectObjects([game.petObj10 || game.cat, ...game.people.filter(a => a.parent === game.world), ...game.targets.map(t => t[0])], true);
    if (hits.length) {
      let o = hits[0].object;
      while (o) {
        if (o === game.cat || o === game.petObj10) {
          game.pet11();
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
    let p = game.ray.ray.intersectPlane(game.plane, game.v());
    if (p) {
      if (game.level === 4 && game.spot14(p)) return;
      if (game.level === 0 && Math.abs(p.x + 5.37) < 1.1 && Math.abs(p.z + 4.88) < .93) return game.toDoor14();
      if (game.auto10) game.halt11();
      if (game.level === 4 && game.wide11) {
        game.wide11 = false;
        game.rot = -.5;
        game.tilt = .68;
        game.hud10();
      }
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
        game.pinch = [game.gap9(), game.zoom];
        game.drag = null;
        return;
      }
      game.drag = [e.clientX, e.clientY, game.rot, game.tilt];
    };
    game.canvas.onpointermove = e => {
      if (!game.fingers.has(e.pointerId)) return;
      game.fingers.set(e.pointerId, [e.clientX, e.clientY]);
      if (game.pinch && game.fingers.size >= 2) {
        game.zoom = game.T.MathUtils.clamp(game.pinch[1] * game.pinch[0] / game.gap9(), .48, 2.4);
        return;
      }
      if (!game.drag) return;
      let dx = e.clientX - game.drag[0],
        dy = e.clientY - game.drag[1];
      if (Math.hypot(dx, dy) > 5 || game.drag[4]) {
        game.drag[4] = true;
        game.rot = game.drag[2] - dx * .008;
        game.tilt = game.T.MathUtils.clamp(game.drag[3] + dy * .006, .27, 1.42);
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
    game.canvas.onwheel = e => game.zoom = game.T.MathUtils.clamp(game.zoom * Math.exp(e.deltaY * .001), .52, 2.4);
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
      if (k === 'escape') {
        if (!panel.hidden) panel.hidden = true;else if (map.classList.contains('large')) game.$('#resize16').click();else game.$('#bench').open = false;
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
      if (k === 'm' && !map.hidden) {
        if (!e.repeat) {
          game.resetKeys();
          map.classList.remove('folded');
          game.$('#resize16').click();
        }
        return;
      }
      if (map.classList.contains('large') && !map.hidden) return;
      if (k === 'v') {
        if (!e.repeat) game.overview11();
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
        let t = game.targets.slice().sort((a, b) => dist(a) - dist(b))[0];
        if (t) game.move(t[1], t[2], t[3]);
      }
    };
    window.onkeyup = e => game.keys[game.pcKey(e)] = false;
    window.onblur = game.resetKeys;
  };
}
