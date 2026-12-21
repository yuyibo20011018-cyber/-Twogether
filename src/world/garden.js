export function registerWorldGarden(game) {
  function twig(a, b, w, c = 0x704237) {
    let d = b.clone().sub(a),
      m = b.clone().lerp(a, .5),
      o = game.cyl(c, m.x, m.y, m.z, w, d.length() + .04);
    o.quaternion.setFromUnitVectors(game.v(0, 1, 0), d.normalize());
  }
  function plum(x, z, s, bonsai = false, y = 0) {
    let P = (a, b, c) => game.v(x + a * s, y + b * s, z + c * s),
      tr = P(0, 0, 0),
      mid = P(-.29, 1.17, .09),
      top = P(.08, 1.94, 0);
    twig(tr, mid, .31 * s);
    twig(mid, top, .216 * s);
    for (let i = 0; i < 7; i++) {
      let a = i * 2.4,
        L = 1.31 + .38 * Math.sin(i * 3.7),
        X = Math.cos(a) * L,
        Z = Math.sin(a) * L,
        H = 1.64 + i * .235;
      let b = P(X * .55, H - .34, Z * .58),
        e = P(X, H, Z);
      twig(i < 3 ? mid : top, b, .135 * s);
      twig(b, e, .085 * s);
      for (let j = -1; j <= 1; j++) {
        let t = P(X + j * .41, H + .32 + .13 * Math.cos(i + j), Z + j * .31);
        twig(b, t, .053 * s);
        if (bonsai || game.season === 1 || game.season === 2) game.egg(bonsai ? [0x286251, 0x367d58, 0x578e57][j + 1] : game.season === 1 ? [0x41945b, 0x82bd55, 0x5aa64d][j + 1] : [0xd25b2e, 0xee9c3d, 0xeab649][j + 1], t.x, t.y, t.z, 1.16 * s, .49 * s, 1.08 * s);else {
          let col = game.season === 3 && (x === 6.28 || x === -8.36) ? 0xffc12e : game.season === 3 ? [0xfff1e8, 0xc42e51, 0xf05c77][j + 1] : [0xffb2b9, 0xffeee5, 0xff859e][j + 1];
          for (let k = 0; k < 6; k++) game.egg(col, t.x + Math.cos(k * 2.4) * .3 * s, t.y + Math.sin(k * 1.7) * .21 * s, t.z + Math.sin(k * 2.4) * .34 * s, .32 * s, .32 * s, .31 * s);
          game.flower(t.x, t.y + .21 * s, t.z + .06 * s, s * 1.22, j + 1);
        }
      }
    }
  }
  function courtyardView(x, z, width) {
    for (let j = 0; j < 10; j++) game.box(0x604337, x, .14 + j * .19, z, width, .138, .119);
    for (let a = -width / 2; a <= width / 2; a += 2.4) game.box(0x452f25, x + a, 1, z, .16, 2.06, .18);
    for (let j = 0; j < width / 2; j++) {
      let a = x - width / 2 + 1 + j * 2;
      game.egg(0x959589, a, .31, z + .78, 1.74, .88, 1.08, Math.sin(j) * .22);
      game.egg(game.season === 3 ? 0xf8ffff : 0x708448, a, .58, z + .77, 1.43, .41, .84);
      if (j % 3 === 0) plum(a, z - .42, .96, true);else {
        game.cyl(game.wood, a, .77, z + .51, .21, 1.5);
        for (let k = 0; k < 11; k++) {
          let u = k * 2.4;
          let leaf = game.egg(k % 2 ? 0x386446 : 0x53804a, a + .55 * Math.cos(u), 1.62 + .2 * Math.sin(k), z + .51 + .55 * Math.sin(u), .21, .136, 1.63);
          leaf.rotation.order = 'YXZ';
          leaf.rotation.y = Math.PI / 2 - u;
          leaf.rotation.x = .29 * Math.cos(k);
        }
      }
    }
  }
  function garden() {
    courtyardView(5.2, -10.71, 24);
    game.item('腊梅 · 闻花香', 6.28, 2.14, -8.9, () => game.effect(game.season === 3 ? '雪里透出一股腊梅香。' : '咪在树下发现了一只小瓢虫。'), () => {
      game.cyl(0x674536, 6.28, .35, -8.9, .97, .69);
      plum(6.28, -8.9, .74, false, .62);
    }, 6.28, -7.31, 5);
    let palette = [[0x9e86e5, 0xf57791, 0xffa3ba, 0xfff7cd], [0x96bcff, 0xff87af, 0xd5459c, 0xfff7ee], [0xf5987f, 0xffb52e, 0xffd86a, 0xffefd8], [0xfff9e3, 0xd43856, 0xffcd46, 0xfffcfa]][game.season],
      leaf = [0x68a953, 0x368359, 0x9e9a41, 0x638672][game.season];
    for (let i = 0; i < 62; i++) {
      let x = -6.37 + i % 31 * .526,
        z = -9.91 + Math.floor(i / 31) * .91 + game.rand() * .27;
      if (Math.abs(x + 2.54) < 1.41 || Math.abs(x - 1.84) < .54) continue;
      game.egg(leaf, x, .27, z, .97, .64, .98);
      let open = i % 4 === game.phase || i % 3 === 0,
        c = palette[open ? game.phase : i % 4],
        Y = .65 + game.rand() * .39;
      game.cyl(leaf, x, Y * .5, z, .052, Y);
      if (!open) {
        game.egg(c, x, Y, z, .145, .24, .15);
        continue;
      }
      if (game.season === 0 && game.phase === 0) {
        game.mesh(game.cone, c, x, Y, z, .51, .33, .51).rotation.x = Math.PI;
        game.egg(game.white, x, Y + .163, z, .145, .065, .145);
        continue;
      }
      if (game.season === 2 && game.phase === 2) {
        for (let j = 0; j < 9; j++) game.egg(c, x + Math.sin(j * 2.4) * .21, Y + Math.sin(j) * .12, z + Math.cos(j * 2.4) * .21, .18, .17, .19);
        continue;
      }
      let n = [6, 8, 11, 5][game.season];
      for (let j = 0; j < n; j++) {
        let a = j * 6.283 / n;
        game.egg(c, x + .17 * Math.sin(a), Y, z + .17 * Math.cos(a), game.season === 2 ? .105 : .19, .14, game.night ? .48 : .33, 0, a).rotation.x = game.season === 1 ? -.46 : -.21;
      }
      game.egg(game.gold, x, Y + .05, z, .19, .14, .19);
    }
    for (let i = 0; i < 16; i++) {
      let x = -5.71 + i * .98;
      if (Math.abs(x + 1.14) < 1 || Math.abs(x - 4.97) < 1 || x < -4.22 || x > 8.31) continue;
      game.egg(leaf, x, .19, -5.03, .78, .49, .58);
      game.flower(x, .49, -5, .99, game.season === 3 ? 0 : game.season + 1);
    }
    for (let i = 0; i < 14; i++) {
      let x = 11.82 + i * .37,
        z = -8.91 + .42 * Math.cos(i);
      game.egg(i % 2 ? 0x8b9791 : 0xb2b6a7, x, .28, z, .87, .5 + game.rand() * .87, .85, .18 * i);
    }
    for (let [x, z, s] of [[12.12, -8.09, .89], [14.65, -8.82, 1.17], [16.38, -6.68, .78]]) {
      plum(x, z, s);
      game.block(x, z, .84, .86);
      game.egg(leaf, x, .16, z, 2, .37, 1.6);
    }
    for (let i = 0; i < 7; i++) game.cyl(0xe4daca, 11.47 + i * .69, .055, -6.51 + .39 * Math.sin(i), .78, .105, .61);
    for (let [x, z] of [[11.86, -5.02], [15.96, -5.13], [.13, -8.19], [7.94, -8.19]]) {
      game.cyl(0x737c73, x, .44, z, .26, .89);
      game.box(0xa0a399, x, .84, z, .64, .13, .64);
      game.box(0xffda82, x, 1.11, z, .47, .46, .47);
      game.mesh(game.cone, 0x5d6964, x, 1.47, z, .94, .29, .94);
      game.egg(0x767870, x, 1.69, z, .23, .26, .23);
      game.lightAt(x, 1.27, z);
      game.block(x, z, .53, .54);
    }
    game.item('梅园 · 赏景', 14.31, 2.5, -7.58, () => game.effect(['风一吹，花瓣落到咪的耳朵上。', '梅树长满了新叶，树下好凉快。', '池塘里飘着金色的叶子。', '雪落在红梅上，咪留下一串爪印。'][game.season]), () => game.egg(0x768483, 14.83, .35, -7.66, 1.61, .89, .94), 14.39, -5.88, 5.99);
    for (let i = 0; i < 28; i++) {
      let x = -5.7 + game.rand() * 22,
        z = -10 + game.rand() * 5.4,
        o = game.egg(game.night ? 0xffe68d : [0xffc6d1, 0xe9ffa1, 0xffae4b, game.white][game.season], x, 2, z, .098, .063, .12);
      o.userData.dynamic = true;
      o.castShadow = false;
      game.motions.push(() => {
        let t = (i * .61 + game.clock * .59) % 4.3;
        o.position.y = game.night || game.season === 1 ? 1.07 + Math.sin(t * 1.46) * .61 : 4.31 - t;
        o.position.x = x + Math.cos(t * 1.46 + i) * .61;
        o.rotation.z = t * 2;
      });
    }
  }
  function screenGarden() {
    let x = 13.79,
      z = 7.03;
    for (let j of [-1, 1]) {
      game.box(0x67322a, x + j * 2.07, 1.6, z, .18, 3.2, .21);
      game.box(0x7c4936, x + j * 2.07, .15, z, .44, .31, .8);
      for (let i = 0; i < 4; i++) game.box(0x8a4132, x + j * (1.41 + i * .155), 1.54, z, .055, 2.67, .102);
      for (let i = 0; i < 6; i++) game.box(game.dark, x + j * 1.65, .5 + i * .4, z, .82, .058, .115);
    }
    game.box(0xffe6b9, x, 1.55, z - .11, 2.55, 2.74, .12);
    for (let h of [.24, 2.91, 3.11]) game.box(0x723a2b, x, h, z, 4.5, .13, .22);
    let ring = game.hoop(0x9c5032, x, 1.62, z + .07, 1.18, .079);
    ring.rotation.x = 0;
    game.cyl(0x95734c, x, .61, z + .59, 2.51, .21, .93);
    game.cyl(0x305d53, x, .85, z + .59, 2.12, .42, .85);
    game.egg(game.green, x, 1.09, z + .58, 1.94, .18, .77);
    plum(x, z + .56, .458, true, 1.1);
    for (let j of [-1, 1]) game.box(game.dark, x + j * .77, .29, z + .57, .18, .58, .51);
    game.block(x, 7.36, 4.42, 1.36);
    game.lightAt(x, 2.41, 8.42);
    game.lightAt(9.97, 2, 6.97);
    game.lightAt(9.9, 2, -.5);
    game.mark('月洞屏风 · 盆景', x, 3.38, z, () => game.move(13.79, 8.51, () => game.effect('松影映在屏风上，像一幅山水画。')), 6.9);
  }
  function shrine() {
    if (game.opened && game.slide >= 1) return game.move(5.09, 3.1);
    if (game.opened) return;
    game.move(5.06, .25, () => {
      game.opened = true;
      game.speak('书柜滑开了，后面是佛堂。');
    });
  }
  function altar() {
    game.opened = false;
    game.slide = 0;
    game.shrineView = false;
    let old = game.holder;
    game.bookcase = game.holder = game.group(game.world);
    game.box(0x683a2d, 0, 1.18, 0, 2.18, 2.36, .39);
    for (let i = 0; i < 4; i++) {
      let y = .12 + .554 * i;
      game.box(game.wood, 0, y, -.08, 2.21, .092, .62);
      game.book(-.93, y + .04, -.163, 12);
      game.book(-.92, y + .04, .17, 12);
    }
    for (let j of [-1, 1]) game.box(game.dark, j * 1.048, 1.19, 0, .113, 2.38, .64);
    game.holder = old;
    game.bookcase.position.set(5.07, 0, 1.22);
    game.targets.push([game.bookcase, 5.07, .15, shrine]);
    game.mark('移开书柜', 5.07, 2.79, 1.25, () => {
      if (game.opened) {
        if (game.cat.position.z > .39 && game.cat.position.z < 5.52 && game.cat.position.x > 1.87 && game.cat.position.x < 8.4) {
          game.move(5.06, .18, () => {
            game.opened = false;
            game.speak('回到茶室，书柜合上了。');
          });
          return;
        }
        game.opened = false;
      } else shrine();
    }, 5.71);
    let pin = game.pins.at(-1);
    game.motions.push(() => {
      let inside = game.cat.position.x > 1.94 && game.cat.position.x < 8.36 && game.cat.position.z > 1.7 && game.cat.position.z < 5.46;
      if (inside && !game.shrineView && game.zoom < 1.7) {
        game.shrineView = true;
        game.rot = Math.PI;
        game.tilt = .72;
      }
      if (game.shrineView && !inside && game.zoom < 1.7) {
        game.shrineView = false;
        game.rot = .06;
        game.tilt = .93;
      }
      let prev = game.slide;
      game.slide = game.T.MathUtils.clamp(game.slide + (game.opened ? .075 : -.075), 0, 1);
      if (prev < 1 && game.slide === 1 && !game.moving.length) game.move(5.09, 3.1);
      game.bookcase.position.x = 5.07 + game.slide * 2.24;
      pin.point.x = game.bookcase.position.x;
      let label = game.opened ? '合上书柜' : '移开书柜';
      if (pin.label !== label) {
        pin.el.textContent = label;
        pin.label = label;
      }
    });
    game.table(5.12, 4.64, 3.74, 1.18, .79, game.dark);
    game.block(5.12, 4.64, 3.74, 1.18);
    game.egg(0xb44929, 5.12, 2.02, 5.31, 2.63, 2.64, .11);
    let halo = game.hoop(0xfbd078, 5.12, 2.06, 5.22, 1.14, .053);
    halo.rotation.x = 0;
    game.cyl(0xd58d32, 5.12, .99, 4.62, 1.92, .28);
    for (let i = 0; i < 10; i++) {
      let a = i * .628;
      game.egg(0xffd17b, 5.12 + .78 * Math.cos(a), 1.15, 4.62 + .39 * Math.sin(a), .43, .29, .36);
    }
    game.egg(game.gold, 5.12, 1.68, 4.64, 1.11, 1.22, .74);
    game.egg(0xffd176, 5.12, 2.45, 4.59, .77, .81, .71);
    game.egg(0x584132, 5.12, 2.71, 4.68, .811, .5, .67);
    game.egg(0x584132, 5.12, 3.02, 4.68, .31, .29, .32);
    for (let j of [-1, 1]) {
      game.egg(game.dark, 5.12 + j * .145, 2.45, 4.256, .137, .036, .028);
      game.egg(game.gold, 5.12 + j * .44, 1.29, 4.36, .78, .44, .6);
      game.egg(0xffd281, 5.12 + j * .15, 1.67, 4.31, .27, .41, .23, j * .44);
      game.cyl(0xb7412b, 5.12 + j * 1.51, 1.16, 4.48, .14, .68);
      game.egg(0xffdc7d, 5.12 + j * 1.51, 1.58, 4.48, .105, .22, .105);
    }
    game.lightAt(5.1, 2, 3.57);
    game.item('佛堂 · 静坐', 5.11, 1.05, 3.04, () => {
      game.cat.position.y = .27;
      game.nap(false);
      game.speak('咪安静地坐在蒲团上。');
    }, () => game.cyl(game.gold, 5.11, .135, 3.04, 1.2, .27), 5.11, 3.06, 3.22);
  }
  function conservatory() {
    game.boards(-13, -7, -9.3, -4.6, 0xffdda7);
    for (let x of [-12.93, -7.04]) {
      for (let z of [-9.28, -8.44, -6.23, -5.42, -4.62]) game.box(game.cream, x, 1.6, z, .1, 3.2, .11);
      game.box(game.cream, x, 3.18, -6.95, .14, .15, 4.76);
    }
    for (let z of [-9.28, -4.6]) game.box(game.cream, -10, 3.18, z, 6, .12, .14);
    game.windows(-10, -9.28, 5.94);
    courtyardView(-10, -13.49, 12);
    game.box(game.season === 3 ? 0xeaf2f4 : 0x849e61, -10, -.16, -11.44, 12, .23, 4.32);
    game.cyl(0x443435, -8.36, .36, -8.8, .71, .68);
    plum(-8.36, -8.8, .52, false, .65);
    game.panel(-12.94, -6.95, .14, 4.7, .83);
    game.split(-7, -9.3, -4.6, [-7.28], .78);
    game.divide(-13, -7, -4.6, -8.2, 1.04);
    for (let x of [-12.04, -11.1, -10.15, -9.24, -8.28]) game.box(game.cream, x, 3.19, -8.72, .075, .1, 1.09);
    for (let x of [-12.73, -11.55, -10.33, -9.21]) game.box(game.cream, x, 1.63, -4.6, .082, 3.13, .08);
    game.plant(-12.35, .02, -8.75, .93, true);
    game.plant(-7.56, 0, -8.82, .65, true);
    game.table(-9.58, -8.58, 1.78, .98, .74);
    game.item('翻相册', -9.58, 1.39, -8.58, () => game.show('阳光房的旧相册', '小时候，Lion 一到下午就钻到按摩椅旁边。爸爸说，那里是全家最后一块晒得到太阳的地方。', [['晒一会儿', () => game.nap(false)]]), () => {
      for (let j of [-1, 1]) {
        game.box(game.white, -9.58 + j * .23, .81, -8.58, .453, .1, .65, .03);
        game.box(j === 1 ? game.teal : game.pink, -9.58 + j * .23, .868, -8.58, .32, .025, .41);
      }
    }, -9.58, -7.55, 3.7);
    let pulse = 0,
      seat;
    game.item('按摩椅', -11.55, 2.15, -7.45, () => {
      pulse = game.clock + 8;
      game.effect('嗡嗡嗡，椅子在轻轻摇！', 'mood', 12, 'hop', 1.2);
    }, () => {
      let p = game.holder;
      seat = game.holder = game.group(p);
      seat.position.set(-11.57, 0, -7.35);
      seat.rotation.y = 1.57;
      game.box(game.dark, 0, .24, 0, 1.55, .43, 1.58, .16);
      game.box(0x735143, 0, .62, 0, 1.56, .59, 1.68, .23);
      game.box(0x67473d, 0, 1.26, -.59, 1.62, 1.74, .52, .23).rotation.x = -.18;
      for (let j of [-1, 1]) {
        game.box(0x9a7053, j * .704, .94, 0, .34, .53, 1.58, .151);
        game.box(0x895838, j * .32, .46, .86, .6, .69, .57, .144);
      }
      game.box(0xcd9668, 0, 1.74, -.36, 1.07, .5, .21, .1);
      game.box(0x4c4142, .68, 1.24, .4, .23, .07, .39);
      game.egg(game.teal, .68, 1.29, .4, .106, .04, .11);
      game.holder = p;
    }, -9.94, -7.12, 3.85);
    game.motions.push(() => seat.position.y = game.clock < pulse ? .052 * Math.sin(game.clock * 14) : 0);
    game.block(-11.55, -7.35, 2.09, 1.77);
    game.item('猫砂盆', -11.68, .96, -5.42, game.clean, () => {
      game.box(0x488e8a, -11.68, .18, -5.42, 1.72, .38, 1.12, .14);
      game.box(game.cream, -11.68, .364, -5.42, 1.51, .077, .92, .037);
      for (let i = 0; i < 18; i++) game.egg(0xc8aa84, -12.3 + game.rand() * 1.25, .417, -5.77 + game.rand() * .67, .061, .034, .049);
      game.poop = game.egg(game.dark, -11.68, .46, -5.46, .25, .18, .26);
      game.poop.visible = !!game.data.litter;
    }, -10.34, -5.49, 4.88);
    game.block(-11.68, -5.42, 1.72, 1.12);
    game.box(0x76b9ad, -10.21, .044, -5.42, .99, .075, 1.13, .035);
    game.mark('阳光房', -8.2, 2.7, -4.61, () => game.move(-8.25, -6.65), 5.4);
    game.mark('去花园', -7, 2.63, -7.28, () => game.move(-7.55, -7.28, () => game.go(0, -6.04, -7.24)), 4.11);
  }
  function gardenGate() {
    game.panel(1.85, .46, .15, 10.19, 1.34);
    game.panel(-1.15, -4.6, 6, .14, .84);
    for (let i = 0; i < 7; i++) game.plant(-3.67 + i * .842, 0, -4.93, .66, i % 2 === 0);
    game.box(0xb55239, -5.37, .055, -5.02, 1.9, .075, .87);
    game.jamb(-5.37, -4.6);
    game.split(-6.78, -10.6, -4.6, [-7.28], 1.15);
    game.mark('阳光房', -6.78, 2.74, -7.28, enterSun, 6.2);
  }
  function enterSun() {
    if (game.level === 0) return game.move(-6.1, -7.25, () => {
      game.go(1, -7.49, -7.25);
      game.move(-8.65, -6.67);
    });
    if (game.level !== 1) game.go(1);
    game.move(-8.65, -6.67);
  }
  function yard() {
    gardenGate();
    game.box([0x9ebe6b, 0x69a659, 0xc5a655, 0xe3edf0][game.season], 5.17, -.225, -7.66, 24.46, .425, 6.11);
    game.box(0x789555, 2.18, -.38, -10.8, 30.5, .47, 1.34);
    game.box(0xc1b59c, 9.65, -.18, 13.33, 15.55, .34, 8.32);
    game.box(0xf8db9e, 9.86, -.14, 7.33, 15.14, .27, 3.71);
    game.box(0xeab974, 9.89, -.14, .57, 3.04, .27, 10.37);
    game.boards(1.83, 8.42, -4.61, 5.59);
    game.boards(11.4, 17.4, .55, 5.64);
    game.box(0x98b96a, 14.4, -.14, -2.03, 6, .27, 5.19);
    for (let i = 0; i < 13; i++) {
      game.box(0xffe7ba, 9.91, .013, 5.41 - i * .992, 2.39, .061, .919, .03);
    }
    for (let i = 0; i < 16; i++) game.box(0xfce2b5, 9.88 - i * 1.025, .016, -6.64, .96, .055, 1.95, .025);
    for (let i = 0; i < 6; i++) game.box(0xffe7ba, 9.94, .016, 6.4 + i * 1.041, 2.4, .063, .969, .03);
    for (let j of [-1, 1]) for (let x of [5.72, 13.92]) game.box(game.cream, x + j * 1.72, .018, 13.36, .093, .048, 6.31);
    for (let x of [5.72, 13.92]) game.box(game.cream, x, .025, 16.5, 3.45, .047, .105);
    for (let i of [-1, 1]) {
      let x = 5.72;
      for (let j of [-1, 1]) {
        let tire = game.cyl(0x393331, x + 1.09 * i, .413, 13.5 + j * 1.31, .87, .28);
        tire.rotation.z = 1.571;
        let hub = game.cyl(0xc8d3d2, x + 1.24 * i, .413, 13.5 + j * 1.31, .45, .04);
        hub.rotation.z = 1.571;
      }
      game.box(0xffe692, x + i * .706, .779, 11.25, .612, .285, .124, .056);
    }
    game.box(0x488d86, 5.72, .747, 13.51, 2.46, .969, 4.56, .32);
    game.box(0x354e57, 5.72, 1.414, 13.64, 2.23, .977, 2.77, .396);
    game.box(game.cream, 5.72, 1.92, 13.69, 2.14, .22, 2.35, .106);
    game.block(5.72, 13.51, 2.5, 4.62);
    game.divide(2.1, 17.44, 9.19, 9.92, 1.12);
    for (let j of [-1, 1]) {
      game.box(game.dark, 9.92 + j * 1.036, 1.51, 9.19, .23, 3.02, .23);
      game.egg(0xe16547, 9.92 + j * 1.38, 1.96, 9.21, .52, .71, .57);
    }
    game.mark('大门', 9.92, 2.92, 9.19, () => game.move(9.9, 8.04), 5);
    game.divide(8.41, 17.44, 5.67, 9.92, 1.28);
    game.panel(2.19, 7.39, .17, 3.48, 1.39);
    screenGarden();
    game.item('换鞋', 9.93, .51, 6.86, game.shoes, () => {
      game.box(game.teal, 9.92, .086, 6.86, 2.42, .097, 1.01, .044);
      for (let i of [-1, 1]) game.egg(game.pink, 10.61 + .148 * i, .204, 6.86, .243, .147, .574);
    }, 9.92, 6.94, 5.8);
    game.mark('小门', 9.92, 2.88, 5.67, () => game.move(9.92, 4.36), 4.14);
    for (let x of [8.52, 11.29]) {
      game.box(game.dark, x, 2.93, .56, .144, .21, 10.48);
      for (let k = 0; k < 6; k++) {
        let z = 5.55 - k * 2.02;
        game.box(game.wood, x, 1.44, z, .153, 2.96, .153);
        game.box(game.cream, x, 2.62, z, .205, .161, .205);
        if (k % 2 === 0) game.egg(game.gold, x, 2.32, z, .39, .52, .39);
      }
    }
    game.mark('连廊尽头', 9.89, .54, -5.76, game.turn, 7.11);
    game.mark('向左进庭院', 4.44, .58, -6.55, game.leftTurn, 6.59);
    garden();
    game.item('闻花香', 1.84, 1.28, -9.1, () => game.effect('' + game.blooms[game.season][game.phase] + '开啦，花粉沾在鼻尖上了。'), () => game.plant(1.81, 0, -8.84, .92, true), 1.79, -8.02, 5.6);
    for (let x of [17.29]) game.panel(x, -7.61, .16, 5.98, 1.18);
    game.panel(5.24, -10.58, 24, .16, 1.44);
    game.split(8.42, -4.65, 5.59, [], 1.13);
    game.divide(1.85, 8.42, -4.61, 4.97, 1.25);
    game.divide(1.85, 8.42, 1.25, 5.07, 1.14);
    game.panel(5.13, 5.54, 6.58, .15, .77);
    for (let x of [2.67, 7.69]) game.plant(x, 0, -3.91, .85, true);
    game.table(5.12, -2.05, 2.83, 1.54, .77, game.dark);
    game.egg(0x398774, 5.12, .99, -2.05, .62, .5, .62);
    game.cyl(game.wood, 5.12, 1.26, -2.05, .28, .078);
    for (let i of [-1, 1]) {
      game.cyl(game.cream, 5.12 + i * .68, .89, -2.05, .26, .26);
      game.cyl(game.dark, 5.12 + i * .68, 1.03, -2.05, .208, .022);
      game.cyl(game.gold, 5.12 + i * 1.91, .12, -2.05, .87, .24);
    }
    game.item('茶室 · 添水', 5.12, 1.79, -2.04, () => {
      game.eat(1);
      game.speak('我的清水，你的热茶。');
    }, () => game.bowl(6.24, .03, -.63, game.teal, true), 5.48, -.42, 5.3);
    game.mark('茶室 · 北门', 4.97, 2.71, -4.61, () => game.move(3.16, -2.88, () => game.speak('茶室南边的书柜可以推开。')), 5.81);
    altar();
    game.plant(7.41, 0, 4.58, 1.23);
    game.tree = game.tag(-2.54, -7.41, game.waterTree, () => {
      game.cyl(game.dark, 0, .58, 0, .29, 1.16);
      for (let i = 0; i < 4; i++) game.mesh(new game.T.ConeGeometry(1.5 - i * .269, 1.91, 14), [0x307351, 0x368455, game.green, 0x7eb653][i], 0, 1.55 + i * .64, 0, 1, 1, 1);
      for (let i = 0; i < 28; i++) {
        let a = i * 2.4,
          d = 1.32 - i * .031;
        game.egg(i % 2 ? game.gold : game.pink, d * Math.cos(a), .77 + i * .081, d * Math.sin(a), .189, .189, .189);
      }
    });
    game.tree.position.set(-2.54, 0, -8.59);
    game.tree.scale.setScalar(.66 + .04 * game.data.tree.length);
    game.mark('浇水', -2.54, 2.68, -8.59, () => game.move(-2.54, -7.41, game.waterTree), 4);
    pond();
  }
  function pond() {
    // Widen the shallows inside the original blocked area, including its
    // 22 cm margin on each side. The adjacent garden paths stay unchanged.
    game.box(0x7caaa7, 14.42, .051, -2.08, 5.34, .195, 4.43, .093);
    game.box([0x59bdc6, 0x379fba, 0x79a798, 0x95c1cf][game.season], 14.42, .173, -2.08, 5.14, .123, 4.23, .061);
    game.block(14.42, -2.08, 5.02, 4.11);
    const surface = .173 + .123 / 2;
    for (let i = 0; i < 8; i++) {
      const angle = i * .56 + .06 * Math.sin(4 * i);
      const x = 14.39 + (1.83 + .14 * Math.sin(i * 2)) * Math.cos(angle);
      const z = -2.12 + (1.49 + .12 * Math.cos(i * 3)) * Math.sin(angle);
      game.lotus22?.(x, z, .51 + .08 * Math.sin(i * 5), 3100 + i, surface);
      if (game.season === 1 && game.phase < 2 && i % 2 === 0) {
        // Each flower rises beside its leaf, leaving the koi feeding lane open.
        game.bloom22?.(x - .24 * Math.sin(angle), z + .24 * Math.cos(angle), .57, 3200 + i, surface);
      }
    }
    let fed = 0;
    for (let i = 0; i < 4; i++) {
      let p = game.holder,
        f = game.holder = game.group(p);
      game.egg(i % 2 ? 0xff8135 : game.white, 0, 0, 0, .55, .127, .24);
      game.egg(game.pink, -.29, 0, 0, .18, .117, .299);
      game.egg(game.gold, .11, .061, 0, .104, .044, .16);
      game.holder = p;
      game.motions.push(() => {
        let t = game.clock * (.56 + .146 * i) + i * 1.56;
        f.position.set((game.clock < fed || game.E13.props?.type === 'garden' ? 12.86 : 14.32) + Math.cos(t) * (game.clock < fed || game.E13.props?.type === 'garden' ? .41 : 1.19), .256, -2.11 + Math.sin(t) * (game.clock < fed || game.E13.props?.type === 'garden' ? .68 : 1.14));
        f.rotation.y = -t - 1.57;
      });
    }
    game.item('鱼池 · 喂鱼', 13.41, 1.12, -2.08, () => {
      fed = game.clock + 8;
      game.effect('看，锦鲤都游过来了！');
    }, () => game.cyl(game.wood, 11.65, .247, -2.09, .31, .49), 10.71, -2.13, 5.46);
    game.split(11.4, .58, 5.65, [1.86, 4.61], .94);
    game.panel(14.4, .56, 6, .14, 1.19);
    game.panel(14.4, 3.24, 6, .14, 1.07);
    game.rug(14.37, 1.89, 2.38, game.teal);
    game.item('活动区 · 拍球', 14.37, .939, 1.91, () => {
      attack = game.clock + 5;
      game.effect('左一爪，右一爪！');
    }, () => {
      game.toy = game.egg(game.pink, 14.37, .35, 1.91, .52, .52, .52);
    }, 13.45, 1.89, 4.78);
    let attack = 0;
    game.motions.push(() => {
      if (game.clock < attack) {
        game.toy.position.x = 14.37 + Math.sin(game.clock * 6) * .78;
        game.toy.position.y = .35 + Math.abs(Math.sin(game.clock * 9)) * .63;
      }
    });
    for (let i = 0; i < 4; i++) game.box(game.wood, 15.22 + i * 1.21 % 2.42, .46 + Math.floor(i / 2) * .91, 4.55, 1.12, .89, 1.15, .064);
    game.item('仓库 · 找玩具', 15.74, 2.13, 4.55, () => {
      if (game.data.gifts.length) game.equip(game.data.gifts.at(-1));else game.speak('爸爸的礼物还没拆呢！');
    }, () => game.box(game.gold, 15.33, 1.86, 4.57, .76, .13, .81), 14, 4.56);
  }
  Object.assign(game, {
    twig,
    plum,
    courtyardView,
    garden,
    screenGarden,
    shrine,
    altar,
    conservatory,
    gardenGate,
    enterSun,
    yard,
    pond
  });
}
