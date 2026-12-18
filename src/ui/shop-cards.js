export function registerShopCards(game) {
  function goHome7() {
    // 回家: walk back to the slipper mat in the courtyard (庭院的换鞋处).
    let mat = () => game.move(9.92, 6.94, () => game.speak('到家啦，在门口换拖鞋吧'));
    game.wide11 = false;
    game.hud10();
    if (game.level === 7) return game.leave7(game.goHome7);
    if (game.level === 0) return mat();
    if (game.level === 4) return game.move(...game.gate13, () => {
      if (Math.hypot(game.cat.position.x - game.gate13[0], game.cat.position.z - game.gate13[1]) > .9) return game.speak('前面有障碍，换个位置试试。');
      game.go(0, 9.92, 15.84);
      mat();
    });
    if (game.level === 1) return game.move(...game.arrival13, () => {
      game.go(0, ...game.front13);
      mat();
    });
    game.go(0, ...game.front13);
    mat();
  }
  function thumb7(key) {
    if (game.thumbs7[key]) return game.thumbs7[key];
    let s = new game.T.Scene(),
      g = new game.T.Group(),
      y = .62,
      h = .82;
    s.background = new game.T.Color(0xfff1d8);
    game.lights(s);
    s.add(g);
    let old = game.holder;
    game.holder = g;
    if (key === 'can') {
      // Dog-food can: steel rims, printed label with a bone, and an open twin showing the food.
      for (let [x, open] of [[-.3, false], [.42, true]]) {
        game.cyl(0xc9ced2, x, .42, 0, .62, .74);
        game.cyl(open ? 0xf28a4b : 0x4f9bc7, x, .42, 0, .635, .5);
        game.hoop(0xe6eaec, x, .79, 0, .31, .025);
        game.hoop(0xe6eaec, x, .05, 0, .31, .025);
        if (open) {
          game.cyl(0xb7744a, x, .8, 0, .55, .02);
          for (let j = 0; j < 6; j++) game.egg(j % 2 ? 0xc98352 : 0xa9643f, x + .16 * Math.sin(j * 2.1), .83, .16 * Math.cos(j * 2.1), .16, .09, .14);
        } else {
          game.cyl(0xdfe3e6, x, .8, 0, .6, .015);
          let ring = game.hoop(0xb9bfc3, x + .12, .82, .08, .07, .016);
          game.box(game.white, x, .44, .31, .3, .1, .02, .01);
          for (let k of [-1, 1]) game.egg(game.white, x + k * .15, .44, .31, .1, .1, .03);
        }
      }
    } else if (key === 'dry') {
      // Stand-up pouch of freeze-dried chicken with a few cubes on a dish.
      game.box(0x8fd0bd, -.12, .62, 0, .72, 1.04, .3, .08);
      game.box(0x6db7a3, -.12, 1.12, 0, .74, .08, .31, .02);
      game.box(game.white, -.12, .6, .16, .48, .42, .02, .04);
      for (let j = 0; j < 3; j++) game.box(0xe0a565, -.24 + j * .12, .6, .18, .09, .08, .04, .02);
      game.cyl(0xf6efe2, .42, .06, .18, .62, .08);
      for (let j = 0; j < 6; j++) game.box([0xe8b77a, 0xd99c5c, 0xf0c88e][j % 3], .42 + .17 * Math.sin(j * 2.3), .15 + .04 * (j % 2), .18 + .13 * Math.cos(j * 2.3), .11, .09, .1, .02, 0, j);
    } else {
      game.holder = old;
      let i = +key.slice(4),
        keep = game.purse.wear;
      game.purse.wear = i;
      game.dress19();
      let m = game.cat.clone();
      game.purse.wear = keep;
      game.dress19();
      m.visible = true;
      m.position.set(0, 0, 0);
      m.rotation.set(0, .5, 0);
      m.scale.setScalar(1);
      g.add(m);
      y = .76;
      h = 1.02;
    }
    game.holder = old;
    let c = new game.T.OrthographicCamera(-h, h, h, -h, .01, 30);
    c.position.set(1.6, y + 2.2, 5);
    c.lookAt(0, y, 0);
    game.lastViewport = null;
    game.r.setSize(128, 128);
    game.r.render(s, c);
    game.thumbs7[key] = game.canvas.toDataURL();
    if (!game.redraw7) {
      game.redraw7 = 1;
      requestAnimationFrame(() => {
        game.redraw7 = 0;
        game.resize();
        if (game.world) game.r.render(game.scene, game.cam);
      });
    }
    return game.thumbs7[key];
  }
  function cards7(title, msg, items, extra = []) {
    if (!game.$('#cards7css')) {
      let st = document.createElement('style');
      st.id = 'cards7css';
      st.textContent = '#cards7{display:grid;grid-template-columns:repeat(auto-fill,minmax(98px,1fr));gap:8px;margin:12px 0 6px}#cards7 button{display:flex;flex-direction:column;align-items:center;gap:3px;margin:0;padding:7px 4px 8px;border-radius:18px;background:#fffaf0;border:2px solid #f1dfbb;color:#254d40;font-weight:700;font-size:14px;line-height:1.2}#cards7 button.on{border-color:#377665;background:#eef7f0}#cards7 img{width:84px;height:84px;border-radius:14px}#cards7 small{font-weight:600;color:#86704c;font-size:12px}#cards7 button.on small{color:#377665}';
      document.head.append(st);
    }
    let el = game.$('section');
    el.innerHTML = '';
    let hd = document.createElement('h2'),
      p = document.createElement('p');
    hd.textContent = title;
    p.textContent = msg;
    let grid = document.createElement('div');
    grid.id = 'cards7';
    for (let it of items) {
      let b = document.createElement('button');
      b.className = it.on ? 'on' : '';
      let im = new Image();
      im.src = it.img;
      im.alt = it.name;
      let n = document.createElement('span');
      n.textContent = it.name;
      let sm = document.createElement('small');
      sm.textContent = it.sub;
      b.append(im, n, sm);
      b.onclick = () => {
        game.ding();
        game.dialog.close();
        it.fn();
      };
      grid.append(b);
    }
    el.append(hd, p, grid);
    extra.forEach(([n, f]) => game.btn('section', n, () => {
      game.dialog.close();
      f();
    }));
    if (!game.dialog.open) game.dialog.showModal();
  }
  Object.assign(game, {
    goHome7,
    thumb7,
    cards7
  });
}
