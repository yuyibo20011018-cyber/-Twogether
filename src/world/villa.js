export function registerWorldVilla(game) {
  function light20(o, h = false) {
    if (game.phase >= 2) {
      o.material = h ? game.mist20 : game.glow20;
      o.castShadow = o.receiveShadow = false;
    }
    return o;
  }
  function pane20(o, n, j, k) {
    let a = (Math.imul(83 * n + 157 * j + 719 * k, 2654435761) >>> 0) % 101;
    if (a < (game.night ? game.nowMin() < 300 ? 42 : 76 : 47) || j === (n + k) % 4) light20(o);
  }
  function avenues20() {
    let sites = [];
    for (let [x, z, X, Z] of [...game.streets16, [-132, 24, -4, 24], [-136, -86, -136, 23], [-13, -34, -13, 15], [0, -36, 0, 18], [-39, 16, -13, 16]]) {
      let len = Math.hypot(X - x, Z - z),
        u = (X - x) / len,
        vv = (Z - z) / len;
      for (let j = 5; j < len - 1; j += 10.6) {
        let k = Math.floor(j / 10.6) % 2 ? 1 : -1,
          d = x === 0 ? 1.15 : X === -4 ? 3.35 : 2.24;
        let a = x + u * j - vv * k * d,
          b = z + vv * j + u * k * d,
          A = a + vv * k * .8,
          B = b - u * k * .8;
        if (sites.some(([i, h]) => Math.hypot(a - i, b - h) < 5) || a < -95 && a > -106.6 && b > 3.5 && b < 16 || game.blocks.some(([i, h, w, dd]) => Math.abs(a - i) < w && Math.abs(b - h) < dd)) continue;
        sites.push([a, b]);
        game.cyl(0x364d50, a, 1.82, b, .103, 3.62);
        game.cyl(0x435758, a, .35, b, .25, .6);
        game.twig(game.v(a, 3.15, b), game.v(A, 3.65, B), .095, game.dark);
        game.cyl(game.dark, A, 3.65, B, .64, .14);
        game.light20(game.cyl(0xffedab, A, 3.45, B, .41, .33));
        game.cyl(game.wood, A, 3.27, B, .46, .066);
        if (game.phase >= 2) {
          game.light20(game.egg(game.cream, A, 3.45, B, 1, 1, 1), true);
          for (let n = 0; n < 3; n++) game.light20(game.cyl(game.cream, A, .098 + .004 * n, B, 4.7 - n * 1.32, .008), true);
        }
      }
    }
  }
  function villa20(x, z) {
    let stone = 0x795c47,
      c = 0xe8dbc2,
      r = 0x515b60;
    let g = game.makeObj13(() => {
      game.box(c, x, 5.04, z, 9.38, 2.77, 7.28);
      game.box(stone, x, 3.72, z, 9.63, .18, 7.65);
      for (let k = 0; k < 6; k++) game.box(r, x, 6.5 + k * .16, z, 10.1 - k * .45, .19, 8.07 - k * .57);
      game.box(0xa4917b, x, 7.4, z, 3.9, .19, 2.84);
      for (let i of [-1, 1]) {
        game.box(c, x + i * 3.05, 1.89, z + 3.39, 3.34, 3.74, .32);
        game.box(stone, x + i * 4.54, 1.84, z + 3.64, .21, 3.64, .24);
        for (let j of [0, 1]) game.pane20(game.box(0x739499, x + i * (j ? 4.71 : 4.32), 1.76 + j * 3.2, z, .08, 1.46, 3.84), 24, j, i + 3);
      }
      for (let j = 0; j < 2; j++) for (let i = -1; i <= 1; i++) {
        if (!j && !i) continue;
        let X = x + 3.04 * i,
          Y = 1.92 + 3.13 * j,
          Z = z + (j ? 3.71 : 3.59);
        game.box(stone, X, Y, Z, 2.36, 1.76, .14);
        game.pane20(game.box(0x77979e, X, Y, Z + .091, 2.14, 1.55, .07), 24, j, i + 2);
        game.box(game.cream, X, Y, Z + .15, .067, 1.55, .06);
        game.box(game.cream, X, Y - .97, Z + .27, 2.62, .14, .6);
      }
      game.box(0x704733, x, 1.53, z + 3.46, 2.74, 3.11, .21);
      for (let i of [-1, 1]) {
        game.box(0xc38c5c, x + i * .6, 1.47, z + 3.63, 1.15, 2.88, .17);
        game.cyl(game.gold, x + i * .17, 1.43, z + 3.75, .08, .48);
        game.light20(game.egg(game.cream, x + i * 1.31, 2.43, z + 3.85, .23, .39, .25));
      }
      game.box(r, x, 3.22, z + 3.9, 3.32, .23, 1.66);
    });
    game.batch(g);
    for (let i = 0; i < 6; i++) game.box(0xf0dcbd, x, .064, z + 3.8 + i * .48, 2.36, .054, .43);
    for (let k of [-1, 1]) {
      for (let i = 0; i < 2; i++) {
        let X = x + k * (2.26 + i * 1.6),
          Z = z + 4.39;
        game.cyl(game.wood, X, .9, Z, .16, 1.8);
        game.block(X, Z, .3, .3);
        for (let j = 0; j < 9; j++) game.egg([0xf5c3bd, 0xd96277, 0xffe2c6][j % 3], X + .5 * Math.sin(j * 2.4), 1.85 + j % 3 * .22, Z + .32 * Math.cos(j * 2.4), .7, .59, .61);
      }
      // Front hedge + low wall stop at the villa's side walls so the street lane stays clear; both are solid now.
      game.box(0x6c985f, x + k * 3.07, .45, z + 5.39, 2.95, .77, .64, .13);
      game.box(c, x + k * 3.07, .59, z + 5.87, 3.06, 1.14, .29);
      game.box(r, x + k * 3.07, 1.19, z + 5.87, 3.2, .12, .37);
      game.block(x + k * 3.07, z + 5.55, 3.06, .95);
      game.box(stone, x + k * 1.41, 1.56, z + 5.72, .22, 3.1, .22);
      game.light20(game.egg(0xffdead, x + k * 1.41, 2.49, z + 5.98, .43, .54, .4));
    }
    for (let i = 0; i < 7; i++) game.box(0x885c43, x, 3.13, z + 4.76 + i * .24, 3.54, .18, .155);
    game.motions.push(() => g.visible = game.wide11 || Math.hypot(x - game.cat.position.x, z - game.cat.position.z) > 5.56);
    game.targets.push([g, x, 12.5, game.villaMenu19]);
    game.label17('24 幢 · 霖霖和来喜', x, 7.77, z + 3.45, 5);
  }
  function stage20(p, bg, span) {
    let room = p.room = new game.T.Scene();
    room.background = new game.T.Color(bg);
    game.lights(room);
    p.span = span;
    p.reset = () => {
      room.traverse(o => {
        if (o.isInstancedMesh) o.dispose();
      });
      room.clear();
      game.rot = .2;
      game.tilt = .72;
    };
    return fn => game.makeObj13(fn, room);
  }
  function actor20(p, i, x, z, c) {
    let a = (i < 0 ? i === -1 ? game.cat : game.dog : game.people[i]).clone();
    a.getObjectByName('gear')?.removeFromParent();
    a.position.set(x, .1, z);
    a.rotation.set(0, 0, 0);
    a.scale.setScalar(1);
    a.visible = true;
    if (i >= 0) {
      for (let part of ['RLeg', 'LLeg', 'Right', 'Left']) a.getObjectByName(part + i).rotation.set(0, 0, 0);
      a.traverse(o => {
        if (o.isMesh && ['648ca7', 'ef9266', 'efb63f', 'e78795'].includes(o.material.name)) o.material = game.cache[c] ??= new game.T.MeshStandardMaterial({
          color: c
        });
      });
    }
    p.room.add(a);
    return a;
  }
  Object.assign(game, {
    light20,
    pane20,
    avenues20,
    villa20,
    stage20,
    actor20
  });
}
