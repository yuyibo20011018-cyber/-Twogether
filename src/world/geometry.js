export function registerWorldGeometry(game) {
  function group(parent = game.world) {
    let g = new game.T.Group();
    parent.add(g);
    return g;
  }
  function mesh(g, c, x, y, z, w, h, d, rz = 0, ry = 0) {
    let mat = game.cache[c] ??= new game.T.MeshStandardMaterial({
      color: c,
      roughness: .87
    });
    let o = new game.T.Mesh(g, mat);
    o.position.set(x, y, z);
    o.scale.set(w, h, d);
    o.rotation.z = rz;
    o.rotation.y = ry;
    o.castShadow = o.receiveShadow = true;
    game.holder.add(o);
    return o;
  }
  function box(c, x, y, z, w, h, d, a = 0, rz = 0, ry = 0) {
    if (!a) return game.mesh(game.cube, c, x, y, z, w, h, d, rz, ry);
    let k = [w, h, d, a];
    return game.mesh(game.geo[k] ??= new game.RoundedBoxGeometry(w, h, d, game.HQ7 ? 3 : 2, a), c, x, y, z, 1, 1, 1, rz, ry);
  }
  function egg(c, ...q) {
    return mesh(game.orb, c, ...q);
  }
  function cyl(c, x, y, z, w, h, d = w) {
    return mesh(game.tube, c, x, y, z, w, h, d);
  }
  function hoop(c, x, y, z, rad, t) {
    let k = 't' + rad + ',' + t;
    let o = game.mesh(game.geo[k] ??= new game.T.TorusGeometry(rad, t, game.HQ7 ? 12 : 10, game.HQ7 ? 64 : 56), c, x, y, z, 1, 1, 1);
    o.rotation.x = Math.PI / 2;
    return o;
  }
  function block(x, z, w, d) {
    game.blocks.push([x, z, w / 2 + .22, d / 2 + .22]);
  }
  function tag(x, z, fn, make) {
    let p = game.holder;
    game.holder = group();
    make();
    game.targets.push([game.holder, x, z, fn]);
    game.holder = p;
    return game.targets.at(-1)[0];
  }
  function batch(g, regional = false) {
    const batched = new Set();
    let batches = {};
    for (let o of [...g.children]) if (o.isMesh && !o.userData.dynamic) {
      o.updateMatrix();
      let k = o.geometry.uuid + (o.material === game.glow20 ? 'A' : o.material === game.mist20 ? 'B' : 'C') + (g === game.world && game.level === 4 ? ':' + Math.floor(o.position.x / 21) + ':' + Math.floor(o.position.z / 21) : '');
      (batches[k] ??= []).push(o);
    }
    for (let ar of Object.values(batches)) if (ar.length > 1) {
      if (regional) {
        game.queueRegion(ar);
        for (const o of ar) { o.parent = null; batched.add(o); }
        continue;
      }
      let m = new game.T.InstancedMesh(ar[0].geometry, game.cache[game.white] ??= new game.T.MeshStandardMaterial({
        color: game.white
      }), ar.length);
      let glowing = ar[0].material === game.glow20 || ar[0].material === game.mist20;
      m.material = glowing ? ar[0].material : game.neutral;
      m.castShadow = m.receiveShadow = !glowing;
      ar.forEach((o, i) => {
        m.setMatrixAt(i, o.matrix);
        if (!glowing) m.setColorAt(i, o.material.color);
        o.parent = null;
        batched.add(o);
      });
      g.add(m);
    }
    if (batched.size) g.children = g.children.filter(o => !batched.has(o));
  }
  function plant(x, y, z, s = 1, bloom = false) {
    cyl(0xc8784c, x, y + .235 * s, z, .55 * s, .47 * s);
    cyl(0xe89867, x, y + .46 * s, z, .63 * s, .12 * s);
    cyl(game.dark, x, y + .525 * s, z, .51 * s, .022);
    for (let i = 0; i < 9; i++) {
      let a = i * 2.4,
        h = (.35 + game.rand() * .47) * s,
        X = x + Math.cos(a) * .24 * s,
        Z = z + Math.sin(a) * .24 * s;
      egg([game.green, 0x8bb853, 0x387f63][i % 3], X, y + .54 * s + h * .34, Z, .25 * s, h, .19 * s, -.8, a * -1);
      if (bloom && i % 2) flower(X, y + s * 1.08, Z, s * .85, i);
    }
  }
  function flower(x, y, z, s, i) {
    let c = [game.white, 0xff908d, game.gold, 0xe18bc1, 0xb5a4fc][i % 5];
    for (let k = 0; k < 5; k++) {
      let a = k * 1.257;
      egg(c, x + Math.cos(a) * .123 * s, y + .055 * Math.sin(a) * s, z + .11 * Math.sin(a) * s, .17 * s, .12 * s, .17 * s);
    }
    egg(0xffb424, x, y + .054 * s, z, .13 * s, .11 * s, .13 * s);
  }
  function table(x, z, w, d, h, c = game.pale) {
    box(c, x, h - .085, z, w, .17, d, .08);
    for (let i of [-1, 1]) for (let j of [-1, 1]) box(game.wood, x + i * (w / 2 - .15), h / 2 - .08, z + j * (d / 2 - .15), .14, h - .13, .14, .036);
    block(x, z, w, d);
  }
  function book(x, y, z, n) {
    for (let i = 0; i < n; i++) {
      let h = .4 + game.rand() * .25;
      box([game.teal, game.pink, game.cream, 0x6882a6, game.gold][i % 5], x + i * .145, y + h / 2, z, .14, h, .35, .012);
      box(game.cream, x + i * .145, y + .13, z + .178, .114, .037, .01);
    }
  }
  function windows(x, z, w) {
    box(game.wood, x, .41, z, w, .82, .22);
    box(game.pale, x, .84, z, w + .18, .14, .48, .035);
    for (let i = 0; i <= 4; i++) box(game.cream, x - w / 2 + w * i / 4, 2.25, z, .105, 2.9, .14);
    for (let y of [2.43, 3.65]) box(game.cream, x, y, z, w, .098, .15);
    for (let i of [-1, 1]) for (let j = 0; j < 4; j++) box([0xf3b259, 0xffd18a][j % 2], x + i * (w * .5 - .124 * j), 2.3, z + .16, .19, 2.95, .21, .086);
  }
  function wall(x, w, c = 0xffdfa6) {
    box(c, x, 1.9, -4.6, w, 3.8, .24);
    box(game.wood, x, .17, -4.45, w, .34, .15);
    box(game.pale, x, 3.82, -4.58, w + .04, .15, .35);
  }
  function rug(x, z, s, c = 0xe78a50) {
    cyl(c, x, .035, z, s, .058);
    hoop(game.cream, x, .07, z, s * .464, .033);
    hoop(game.cream, x, .07, z, s * .422, .018);
    for (let i = 0; i < 36; i++) {
      let a = i * Math.PI / 18;
      egg(game.cream, x + Math.cos(a) * s * .443, .069, z + Math.sin(a) * s * .443, .107, .01, .054, 0, -a);
    }
  }
  function frame(x, y, z, w, c) {
    box(game.dark, x, y, z, w, w * 1.15, .12, .04);
    box(game.cream, x, y, z + .06, w * .91, w * 1.06, .04);
    box(c, x, y, z + .088, w * .77, w * .91, .02);
    egg(game.gold, x + .14 * w, y + .22 * w, z + .11, .24 * w, .24 * w, .03);
    egg(0x719972, x - .09 * w, y - .21 * w, z + .134, .57 * w, .42 * w, .045);
    egg(0x376859, x + .14 * w, y - .28 * w, z + .15, .48 * w, .32 * w, .042);
  }
  function boards(x0, x1, z0, z1, c = 0xf1b779) {
    box(game.wood, (x0 + x1) / 2, -.25, (z0 + z1) / 2, x1 - x0, .47, z1 - z0);
    let n = Math.ceil((z1 - z0) / .55),
      d = (z1 - z0) / n;
    for (let i = 0; i < n; i++) box(i % 3 === 0 ? 0xe7ad72 : c, (x0 + x1) / 2, -.043, z0 + (i + .5) * d, x1 - x0, .087, d - .012, .009);
  }
  function divide(x0, x1, z, door, h = 1.28) {
    for (let [a, b] of [[x0, door - .96], [door + .96, x1]]) if (b > a) game.panel((a + b) / 2, z, b - a, .15, h);
    game.jamb(door, z);
  }
  function split(x, z0, z1, doors, h = 1.54) {
    let a = z0;
    for (let z of doors) {
      if (z - .96 > a) game.panel(x, (a + z - .96) / 2, .15, z - .96 - a, h);
      game.jamb(x, z, true);
      a = z + .96;
    }
    if (z1 > a) game.panel(x, (a + z1) / 2, .15, z1 - a, h);
  }
  function stairAt(x, z, tx, tz, reverse = false) {
    game.item('楼梯', x, 1.9, z, game.stairs, () => {
      for (let i = 0; i < 8; i++) {
        let Z = z + (reverse ? -1 : 1) * (i - 3.5) * .323,
          h = .224 * (i + 1);
        box(0x74412e, x, h / 2, Z, 2.1, h, .33);
        box(0xa35c38, x, h, Z, 2.15, .086, .34, .039);
        for (let j of [-1, 1]) {
          box(game.dark, x + j * 1.024, h + .32, Z, .068, .635, .069);
          box(game.wood, x + j * 1.024, h + .67, Z, .104, .11, .38, .04).rotation.x = (reverse ? 1 : -1) * .604;
        }
      }
    }, tx, tz);
    block(x, z, 2.1, 2.59);
  }
  function room() {
    boards(-7, 1.85, -4.65, 4.69);
    game.guest();
    game.conservatory();
    boards(-7, 1.85, 4.69, 5.61);
    boards(-7, -3.55, 5.6, 7.85);
    game.panel(-10, 4.68, 6, .15, .88);
    game.panel(-7, 6.27, .15, 3.21, .92);
    game.panel(-3.55, 6.7, .13, 2.25, .81);
    stairAt(-5.69, 6.48, -5.69, 4.53);
    divide(-7, 1.85, -4.61, -5.37, 1.7);
    windows(-2.03, -4.61, 4.64);
    frame(.97, 2.31, -4.41, 1.15, 0x98ccd0);
    box(game.wood, .97, 1.83, -4.61, 1.69, 3.66, .19);
    box(game.wood, -1.96, 3.75, -4.61, 5.04, .17, .26);
    for (let i = 0; i < 2; i++) plant(-3.58 + i * 2.83, .92, -4.33, .59, true);
    for (let i = 0; i < 8; i++) {
      box(0xffdc94, -4.1 + i * .582, 3.38 - .38 * Math.sin(i * Math.PI / 7), -4.24, .025, .21, .025);
      egg(0xffed8a, -4.1 + i * .582, 3.24 - .38 * Math.sin(i * Math.PI / 7), -4.24, .13, .16, .13);
    }
    game.panel(1.85, .46, .16, 10.17, 1.38);
    game.panel(-.85, 5.55, 5.4, .13, .65);
    box(0xb55239, -5.37, .044, -4.62, 1.87, .066, 1.08, .03);
    game.mark('出门', -5.37, 2.75, -4.61, () => game.move(-5.37, -4.03, () => game.go(0, ...game.front13)), 7.3);
    game.mark('上楼', -5.69, 1.06, 5.18, () => game.move(-5.69, 4.53, game.stairs), 5);
  }
  Object.assign(game, {
    group,
    mesh,
    box,
    egg,
    cyl,
    hoop,
    block,
    tag,
    batch,
    plant,
    flower,
    table,
    book,
    windows,
    wall,
    rug,
    frame,
    boards,
    divide,
    split,
    stairAt,
    room
  });
  return function initialize() {
    game.cube = new game.T.BoxGeometry();
    game.orb = new game.T.SphereGeometry(.5,game.HQ7?20:12,game.HQ7?13:8);
    game.tube = new game.T.CylinderGeometry(.5, .5, 1, 32);
    game.cone = new game.T.CylinderGeometry(.33,.5,1,game.HQ7?32:16);
    game.neutral = new game.T.MeshStandardMaterial({
      roughness: .88
    });
    game.shrineView = false;
    game.season = 0;
    game.phase = 1;
    game.night = false;
    game.lamps = [];
    game.opened = false;
    game.slide = 0;
    game.seasons = ['春', '夏', '秋', '冬'];
    game.phases = ['清晨', '白日', '黄昏', '晚间'];
    game.blooms = [['牵牛花', '牡丹', '晚樱', '夜来香'], ['睡莲', '荷花', '紫茉莉', '昙花'], ['木芙蓉', '金菊', '桂花', '月光花'], ['水仙', '红梅', '蜡梅', '白梅']];
  };
}
