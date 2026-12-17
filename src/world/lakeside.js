export function registerWorldLakeside(game) {
  function palm11(x, z, s) {
    let bark = 0x855d41;
    for (let j = 0; j < 12; j++) game.mesh(game.cone, j % 2 ? bark : 0xa17554, x + s * j * .012, (j + .55) * .22 * s, z, .34 * s, .26 * s, .34 * s);
    let y = 2.63 * s;
    for (let k = 0; k < 15; k++) {
      let a = k * 2.4,
        dx = Math.cos(a),
        dz = Math.sin(a),
        m = .64 + .43 * game.rand(),
        last = game.v(x + .14 * s, y, z);
      for (let j = 1; j <= 4; j++) {
        let t = j / 4,
          p = game.v(x + .14 * s + dx * t * 1.57 * s * m, y + (.55 * Math.sin(t * 2.93) + (k % 3 - 1) * .48 * t - .23 * t) * s, z + dz * t * 1.57 * s * m);
        let d = p.clone().sub(last),
          c = last.clone().lerp(p, .5);
        let o = game.egg([0x467b53, 0x7a9b48, 0x326d52][k % 3], c.x, c.y, c.z, (.39 - .24 * t) * s, .105 * s, d.length() * 1.4);
        o.lookAt(p);
        last = p;
      }
    }
  }
  function oldLakeside11() {
    let rail = 0x466873,
      timber = 0x9c6242,
      deck = [0xcd9161, 0xe2ab78, 0xd49c6b, 0xe5b281],
      hue = [0x7bbcc2, 0x52abb7, 0xad9292, 0x305278][game.phase];
    game.box(hue, 39, -.43, 0, 69, .35, 96);
    game.box([0x8eaf64, 0x739b54, 0xbaa05d, 0xd7e4de][game.season], -17, -.28, 0, 35, .53, 90);
    game.box(timber, 2.64, -.22, 0, 4.79, .42, 37);
    for (let j = -50; j <= 50; j++) {
      let Z = j * .36;
      game.box(deck[Math.floor(game.rand() * 4)], 2.64, .008, Z, 4.71, .092, .352);
      if (Math.abs(j) < 24) {
        for (let x of [.54, 4.73]) game.cyl(0x825438, x, .056, Z, .034, .006);
        for (let i = 0; i < 4; i++) game.box(i % 2 ? 0xeeb884 : 0xc68b61, .98 + game.rand() * 3.29, .055, Z - .14 + .27 * game.rand(), .12 + game.rand() * .81, .002, .008 + game.rand() * .011);
      }
    }
    for (let j = -9; j <= 9; j++) {
      let z = j * 2.05;
      game.cyl(rail, 4.93, .5, z, .082, 1.04);
      game.cyl(rail, 4.93, .12, z, .16, .16);
      game.cyl(0xf2cc90, 4.93, 1, z, .123, .114);
      if (j % 3 === 1 || j === -2) {
        game.box(0xffdd8e, 4.93, 1.15, z, .21, .31, .21, .032);
        game.box(rail, 4.93, 1.32, z, .27, .05, .27);
        game.lightAt(4.8, 1.3, z, 1.3);
      }
    }
    for (let y of [.29, .53, .77, 1.02]) game.twig(game.v(4.93, y, -18.45), game.v(4.93, y, 18.45), y === 1.02 ? .112 : .021, y === 1.02 ? 0xd4af7f : 0x698d91);
    for (let j = -9; j < 9; j++) game.box(j % 2 ? game.cream : 0xe9d3ae, -2.49, 0, j * .22, 5.62, .105, .215);
    for (let s of [-1, 1]) {
      for (let j = 0; j < 4; j++) {
        let z = s * (3 + j * 4);
        let tree = game.holder = game.group();
        palm11(-.86, z, 1 + game.rand() * .44);
        game.batch(tree);
        game.holder = game.world;
        game.motions.push(() => {
          let p = game.v(-.86, 2.43, z).project(game.cam);
          tree.visible = game.wide11 || Math.abs(p.x) > .45 || Math.abs(p.y) > .6;
        });
        game.egg(0x497c4a, -1, .49, z, 2.2, 1.38, 2.71);
      }
      for (let j = 0; j < 48; j++) {
        let z = s * (2.04 + j * .23),
          x = .18 + game.rand() * .37;
        game.egg(j % 2 ? 0x427e51 : 0x79a353, x, .22, z, .94, .83, .82);
        game.egg([0xffcd5a, 0xf58478, game.white, 0xcb9bdc][(game.season + j) % 4], x + .17, .59, z, .23, .24, .23);
      }
    }
    for (let j = 0; j < 320; j++) {
      let x = 5.1 + game.rand() * 18,
        z = game.rand() * 32 - 16;
      game.box(j % 4 ? game.night ? 0x54769a : 0x87caca : game.night ? 0xf5bc7d : 0xffefcc, x, -.249, z, .17 + game.rand() * 1.21, .013, .016 + game.rand() * .045);
    }
    for (let j = 0; j < 28; j++) {
      let o = game.egg(game.night ? 0xffcc77 : game.white, 5.3 + game.rand() * 6, -.23, game.rand() * 10 - 6, .15, .015, .068);
      o.userData.dynamic = true;
      game.motions.push(() => {
        o.scale.x = .14 + .12 * Math.sin(game.clock * 2 + j);
        o.position.y = -.245 + .016 * Math.sin(game.clock * 2 + j * .34);
      });
    }
    for (let z of [-5.4, 9]) {
      game.box(timber, 9, -.045, z, 8.1, .31, 1.66);
      for (let j = 0; j < 25; j++) game.box(deck[j % 4], 5.1 + j * .32, .14, z, .313, .061, 1.7);
      for (let j = 0; j < 5; j++) {
        let x = 5.15 + j * 1.94;
        game.cyl(timber, x, .42, z - .81, .15, 1.42);
        game.cyl(game.cream, x, 1.14, z - .81, .18, .09);
        if (j < 4) for (let sign of [-1, 1]) game.twig(game.v(x, .59 + sign * .39, z - .81), game.v(x + 1.94, .59 - sign * .39, z - .81), .084, timber);
      }
      game.box(timber, 9.06, 1.02, z - .81, 7.84, .12, .14);
    }
    let old = game.holder,
      boat = game.holder = game.group();
    boat.position.set(8.12, 0, -1.27);
    boat.rotation.y = -.39;
    game.egg(0x214960, 0, -.087, 0, 2.07, .76, 4.77);
    game.egg(game.white, 0, .087, 0, 2.12, .68, 4.85);
    game.box(game.cream, 0, .28, -.2, 1.73, .33, 3.19, .13);
    game.box(0x236579, 0, .43, -.33, 1.44, .12, 2.53, .06);
    for (let z of [-1.16, .33]) {
      game.box(game.white, 0, .58, z, 1.4, .26, .56, .105);
      game.box(0xebb47d, 0, .81, z - .24, 1.4, .52, .17, .06);
    }
    for (let side of [-1, 1]) {
      for (let j = 0; j < 3; j++) game.egg(0x254459, side * 1.013, .14, j * .56 - .7, .066, .18, .21);
      for (let j of [-1, 1]) game.twig(game.v(side * .72, .39, j * .89 - .26), game.v(side * .65, 1.61, j * .71 - .37), .041, rail);
    }
    game.box(0x264864, 0, 1.61, -.36, 1.74, .15, 1.83, .073);
    for (let j of [-1, 1]) game.box(0xf6ead8, j * .7, 1.69, -.36, .062, .014, 1.68);
    let ring = game.hoop(0xf47749, -.99, .54, -.55, .267, .077);
    ring.rotation.set(0, 1.57, 0);
    for (let j of [-1, 1]) {
      game.egg(game.white, -.99, .54 + j * .264, -.55, .169, .17, .13);
      game.egg(game.white, -.99, .54, -.55 + j * .264, .16, .13, .17);
    }
    game.holder = old;
    game.batch(boat);
    game.motions.push(() => {
      boat.position.y = .035 * Math.sin(game.clock * 1.65);
      boat.rotation.z = .034 * Math.sin(game.clock * 1.25);
    });
    for (let i = 0; i < 4; i++) {
      let g = game.holder = game.group();
      g.position.set(14 + i * 2, 0, i % 2 ? -10 + i : 5 + i);
      game.egg(game.cream, 0, -.12, 0, .76, .52, 2.28);
      game.twig(game.v(0, 0, 0), game.v(0, 2.67, 0), .045, timber);
      for (let k = 0; k < 18; k++) game.box(i % 2 ? game.white : 0xf4b272, 0, .34 + k * .12, .52 - k * .029, .057, .12, 1.06 - k * .058);
      game.holder = old;
      game.batch(g);
      game.motions.push(() => {
        g.position.z += .002 * Math.sin(game.clock * .8 + i);
        g.rotation.z = .07 * Math.sin(game.clock + i);
      });
    }
    for (let j = -14; j < 15; j++) {
      let h = 2 + game.rand() * 6;
      game.box(game.night ? 0x39466b : 0x8faebf, 31, h / 2 - .5, j * 2.25, 3, h, 2);
      if (game.night) for (let k = 1; k < h - .7; k++) game.box(game.gold, 29.49, k, j * 2.25, .04, .09, 1.23);
    }
    for (let j = 0; j < 48; j++) {
      let x = .42 + game.rand() * 4.32,
        z = game.rand() * 13 - 6;
      let o = game.egg([0xffafab, 0xffda86, 0xe7823e, 0xfff5df][game.season], x, .068, z, .056 + .074 * game.rand(), .015, .051);
      o.rotation.y = game.rand() * 6;
    }
    for (let [x, z] of [[1.3, -1.45], [.87, -.98], [1.08, 3.62], [1.9, 4.25]]) {
      game.cyl(0xbf7555, x, .285, z, .6, .49);
      game.cyl(0xf1b280, x, .49, z, .67, .11);
      game.cyl(0x754d32, x, .552, z, .6, .02);
      for (let j = 0; j < 13; j++) {
        let a = j * 2.4,
          X = x + .28 * Math.cos(a),
          Z = z + .28 * Math.sin(a),
          y = .71 + game.rand() * .32;
        game.egg(j % 2 ? 0x59945b : 0x397355, X, .72, Z, .29, .52, .26);
        game.egg(j % 3 ? [0xff9c96, 0xf6be47, 0xf38a54, 0xf49888][game.season] : game.white, X, y, Z, .21, .195, .21);
        game.egg(game.gold, X, y + .08, Z, .09, .07, .09);
      }
      game.block(x, z, .48, .48);
    }
    game.item('回家', -4.54, 1, 0, game.front10, () => {}, -4.31, 0, 8);
    game.item('湖边听风', 4.81, 1.58, 1.39, () => game.effect('听，水拍在船舷上。'), () => {}, 4.05, 1.32, 9);
    let bird = game.holder = game.group();
    game.egg(0x44677a, 0, .23, 0, .48, .37, .31);
    game.egg(0x6b93a0, .136, .382, 0, .31, .28, .28);
    game.egg(game.cream, .113, .25, .066, .294, .261, .219);
    game.egg(0x233138, .21, .425, .114, .06, .062, .062);
    game.egg(game.gold, .31, .357, 0, .18, .081, .083);
    game.egg(0x335463, -.23, .23, .045, .33, .114, .16);
    for (let s of [-1, 1]) game.cyl(0xce7640, .061, .13, .074 * s, .022, .17);
    game.holder = old;
    bird.position.set(3.26, .06, -1.23);
    game.motions.push(() => {
      bird.position.y = .06 + .087 * Math.max(0, Math.sin(game.clock * 6)) ** 4;
      bird.rotation.y = -.51 + .36 * Math.sin(game.clock * 1.7);
    });
    game.targets.push([bird, 3.2, -.78, () => game.effect('啾啾！')]);
  }
  function row11() {
    const chalk = 0xf5ead7,
      slab = 0x54555a,
      walnut = 0x815844,
      glass = game.night ? 0xffc47e : 0x548185;
    function blockhouse(x, z, w, h, d, c, i) {
      let top = i % 2 ? 0x535963 : 0x685b55;
      game.box(c, x, h / 2, z - d / 2, w, h, d);
      game.box(slab, x, .22, z - d / 2, w + .1, .44, d + .09);
      for (let m of [-1, 1]) {
        game.box(slab, x + m * w * .45, h * .49, z + .05, .13, h, .12);
        game.box(chalk, x + m * w * .425, h * .5, z + .09, .12, h, .14);
      }
      game.box(walnut, x, h - .14, z - d / 2, w + .28, .19, d + .25);
      game.box(chalk, x, h, z - d / 2, w + .54, .19, d + .52);
      for (let j = 0; j < 7; j++) game.box(top, x, h + .11 + j * .121, z - d / 2, w + .72 - j * .28, .14, d + .76 - j * .66);
      game.box(chalk, x + .56, h + .92, z - d / 2, 1.7, .14, 1.35);
      game.box(0x527378, x + .56, h + 1, z - d / 2, 1.51, .08, 1.14);
      for (let j = 0; j < 3; j++) {
        let X = x + (j - 1) * w * .235;
        game.box(slab, X, h * .56, z + .07, w * .21, h * .57, .14);
        game.box(glass, X, h * .56, z + .15, w * .19, h * .53, .06);
        game.box(walnut, X, h * .58, z + .196, w * .21, .11, .07);
      }
      game.box(chalk, x, h * .27, z + .23, w * .79, .18, .54);
      for (let a of [-1, 1]) for (let j = 0; j < 2; j++) {
        let Z = z - d * (.3 + j * .4);
        game.box(walnut, x + a * w * .5, h * .55, Z, .1, h * .42, d * .26);
        game.box(glass, x + a * (w * .5 + .08), h * .55, Z, .07, h * .38, d * .233);
      }
    }
    for (let j of [-1, 1]) {
      blockhouse(-2 + j * 5.03, -4.31, 5.34, j === 1 ? 5.54 : 5.92, 6.33, j === 1 ? 0xb58165 : 0xe5d3b4, j);
      for (let k = 0; k < 8; k++) game.box(walnut, -2 + j * (3.06 + k * .21), 2.84, -3.96, .076, 4.87, .134);
      game.box(slab, -2 + j * 5.1, 3.27, -3.87, 4.94, .21, 1.01);
      game.box(0x40684c, -2 + j * 5.23, 3.57, -3.77, 3.84, .49, .62, .18);
    }
    blockhouse(-2, -3.42, 4.73, 6.33, 7.22, chalk, 2);
    game.box(0x573d2c, -2, 1.55, -3.24, 3.06, 3.12, .26);
    game.box(0x312825, -2, 1.55, -3.05, 2.58, 3.03, .13);
    game.door10 = [];
    for (let j of [-1, 1]) {
      let old = game.holder,
        g = game.holder = game.group();
      g.position.set(-2 + j * 1.28, 0, -2.96);
      game.box(walnut, -j * .64, 1.48, 0, 1.28, 2.92, .135);
      for (let k = 0; k < 5; k++) game.box(0xa66c42, -j * (.13 + k * .243), 1.49, .07, .213, 2.71, .053);
      game.box(game.gold, -j * 1.09, 1.43, .144, .047, .76, .084);
      game.holder = old;
      game.door10.push(g);
      game.box(0x80573f, -2 + j * 1.85, 1.68, -3.19, .21, .75, .18);
      game.box(0xffdc8f, -2 + j * 1.85, 1.68, -3.04, .15, .63, .15);
    }
    game.box(slab, -2, 3.23, -2.97, 4.23, .19, 1.47);
    game.box(chalk, -2, 3.43, -2.97, 4.01, .17, 1.26);
    for (let j = 0; j < 10; j++) game.box(walnut, -3.81 + j * .401, 3.83, -2.43, .054, .81, .056);
    game.box(walnut, -2, 4.24, -2.43, 3.77, .07, .09);
    for (let i = -4; i <= 4; i++) game.egg(i % 2 ? 0x618348 : 0x46704e, -2 + i * .38, 3.75, -2.65, .54, .61, .58);
    game.lightAt(-2, 2.57, -2.1, 1.24);
    for (let j = -3; j <= 3; j++) for (let k = 0; k < 2; k++) {
      if (!k && Math.abs(j) < 2) continue;
      let x = -2 + j * 6.15,
        z = k ? -16.3 + j % 2 : -4.58 - Math.abs(j % 2) * .86;
      blockhouse(x, z, 6.19, 4.66 + game.rand() * 1.46, 6.7, [0xccc1aa, 0xc29174, 0xd9cbb0][Math.abs(j + k) % 3], j + k);
    }
  }
  Object.assign(game, {
    palm11,
    oldLakeside11,
    row11
  });
}
