export function registerWorldBedrooms(game) {
  function terraceRail(x, z, x2, z2) {
    let n = Math.ceil(Math.hypot(x2 - x, z2 - z) / .78);
    for (let i = 0; i <= n; i++) {
      let X = x + (x2 - x) * i / n,
        Z = z + (z2 - z) * i / n;
      game.box(game.cream, X, .56, Z, .096, 1.12, .096);
      if (i % 4 === 0) game.egg(game.gold, X, 1.134, Z, .155, .155, .155);
    }
    game.box(game.wood, (x + x2) / 2, 1.081, (z + z2) / 2, Math.abs(x2 - x) + .115, .106, Math.abs(z2 - z) + .115);
    game.box(game.cream, (x + x2) / 2, .16, (z + z2) / 2, Math.abs(x2 - x) + .095, .192, Math.abs(z2 - z) + .095);
  }
  function curvedStair() {
    const cx = 1.75,
      cz = 6.42,
      R = 2.16,
      r = .68;
    game.box(game.wood, cx, -.143, 3.65, 4.5, .25, 1.04);
    game.box(0x755446, cx, -3.55, 5.35, 4.4, .22, 2.61);
    game.cyl(0x755446, cx, -3.55, cz, 4.41, .23);
    let height = i => -.12 - i * .169;
    function rail(p, q) {
      let d = q.clone().sub(p),
        m = p.clone().lerp(q, .5);
      let o = game.cyl(0x955a32, m.x, m.y, m.z, .106, d.length() + .033);
      o.quaternion.setFromUnitVectors(game.v(0, 1, 0), d.normalize());
    }
    let last = [];
    function side(x, z, h, id) {
      let p = game.v(x, h + .89, z);
      game.cyl(0xb47940, x, h + .45, z, .063, .89);
      if (last[id]) rail(last[id], p);
      last[id] = p;
    }
    game.item('弧形楼梯', .46, 1.34, 4.94, game.stairs, () => {
      for (let i = 0; i < 22; i++) {
        let h = height(i);
        if (i < 5 || i >= 17) {
          let left = i < 5,
            s = left ? -1 : 1,
            z = 4.16 + ((left ? i : 21 - i) + .5) * .452,
            x = cx + s * (r + R) / 2;
          game.box(i % 2 ? 0xd99655 : 0xe0a668, x, h - .097, z, R - r, .202, .457, .022);
          game.box(game.cream, x, h, z - s * .19, R - r, .026, .042);
          side(cx + s * r, z, h, 0);
          side(cx + s * (R - .04), z, h, 1);
        } else {
          let a = Math.PI - (i - 5) * Math.PI / 12,
            b = a - Math.PI / 12,
            mid = (a + b) * .5;
          let shape = new game.T.Shape();
          shape.moveTo(r * Math.cos(b), -r * Math.sin(b));
          shape.lineTo(R * Math.cos(b), -R * Math.sin(b));
          shape.absarc(0, 0, R, -b, -a, true);
          shape.lineTo(r * Math.cos(a), -r * Math.sin(a));
          shape.absarc(0, 0, r, -a, -b, false);
          shape.closePath();
          let g = game.geo['curve' + i] ??= new game.T.ExtrudeGeometry(shape, {
            depth: .194,
            bevelEnabled: false,
            curveSegments: 4
          });
          game.mesh(g, i % 2 ? 0xd99655 : 0xe0a668, cx, h - .194, cz, 1, 1, 1).rotation.x = -Math.PI / 2;
          game.box(game.cream, cx + 1.42 * Math.cos(a), h, cz + 1.42 * Math.sin(a), 1.47, .026, .045, 0, 0, -a);
          side(cx + r * Math.cos(mid), cz + r * Math.sin(mid), h, 0);
          side(cx + (R - .04) * Math.cos(mid), cz + (R - .04) * Math.sin(mid), h, 1);
        }
      }
      for (let j = 0; j < 32; j++) {
        let a = Math.PI * (j + .5) / 32,
          x = cx + 2.213 * Math.cos(a),
          z = cz + 2.213 * Math.sin(a);
        game.box(0xffdda4, x, -1.535, z, .147, 3.96, .237, 0, 0, -a);
        game.box(game.wood, x, .459, z, .176, .099, .242, 0, 0, -a);
      }
      for (let x of [-.446, 3.946]) {
        game.box(0xffdda4, x, -1.457, 5.295, .14, 4.125, 2.33);
        game.box(game.wood, x, .63, 5.295, .173, .099, 2.36);
      }
      for (let i = 0; i <= 9; i++) game.cyl(game.wood, 1.07 + i * .31, .43, 4.12, .058, .86);
      game.box(game.wood, 2.466, .887, 4.12, 2.89, .104, .12, .04);
    }, .45, 3.76, 6.1);
    game.block(2.5, 4.12, 2.83, .138);
    game.block(1.75, 6.5, 4.32, 4.51);
  }
  function cupboard(x, z, w, label) {
    game.item(label, x, 2.36, z, () => game.effect('打开柜门，咪闻到了晒过的衣服的味道。'), () => {
      game.box(game.wood, x, 1.14, z, w, 2.23, 1.1, .072);
      for (let i of [-1, 1]) {
        game.box(0xf2cb98, x + i * w * .24, 1.16, z + .56, w * .465, 2.09, .093, .042);
        game.box(game.dark, x + i * .138, 1.16, z + .635, .068, .387, .078, .032);
      }
    }, x, z + 1.26, 3.44);
    game.block(x, z, w, 1.19);
  }
  function bathroom(x, z) {
    game.box(0xaed9d2, x, .032, z, 2.56, .046, 2.49);
    for (let i = -2; i <= 2; i++) {
      game.box(game.cream, x + i * .475, .06, z, .019, .009, 2.4);
      game.box(game.cream, x, .059, z + i * .475, 2.4, .008, .021);
    }
    game.box(game.white, x - .64, .79, z - .91, .68, .95, .35, .071);
    game.egg(game.white, x - .64, .45, z - .54, .76, .63, 1.06);
    game.egg(0xa4ccda, x - .64, .725, z - .49, .493, .09, .67);
    game.block(x - .64, z - .61, .77, 1.02);
    game.item('洗爪爪', x + .56, 1.55, z - .65, () => game.effect('洗干净爪爪再去床上。'), () => {
      game.box(game.teal, x + .57, .53, z - .68, .98, .98, .88, .055);
      game.egg(game.white, x + .57, 1.044, z - .66, 1.04, .27, .92);
      game.egg(0x81c6d5, x + .57, 1.13, z - .64, .76, .146, .59);
      game.cyl(0x779595, x + .57, 1.28, z - 1.02, .075, .48);
    }, x + .4, z + .55, 2.88);
    game.block(x + .57, z - .68, .99, .89);
  }
  function wardrobe(x, z, w, d, label, west = false) {
    game.box(0xe7b17e, x, .028, z, w - .15, .052, d - .15);
    let Z = west ? z - d / 2 + .55 : z + d / 2 - .55;
    game.item(label, x, 2.42, Z, () => game.effect('咪从衣架下钻了出来，身上沾了一点毛。'), () => {
      for (let j of [-1, 1]) game.box(game.wood, x + j * (w / 2 - .27), 1.09, Z, .14, 2.16, .91);
      game.box(game.pale, x, 2.16, Z, w - .34, .12, .97);
      game.box(game.wood, x, .21, Z, w - .34, .28, .95);
      game.box(game.dark, x, 1.87, Z, w - .38, .062, .066);
      for (let i = 0; i < 8; i++) {
        let X = x + (i - 3.5) * (w - .97) / 8;
        game.box(game.cream, X, 1.79, Z, .045, .24, .09);
        game.box([game.teal, game.pink, game.cream, 0x8797be][i % 4], X, 1.12, Z, .23, 1.19, .73, .096, 0, .15);
      }
    }, x, z + (west ? .36 : -.36), 3.2);
    game.block(x, Z, w - .4, .99);
  }
  function wash(x, z, w, d, label, north = false) {
    game.box(0xa5d6da, x, .03, z, w - .1, .055, d - .1);
    for (let i = -2; i <= 2; i++) {
      game.box(game.cream, x + i * w / 6, .062, z, .021, .009, d - .1);
      game.box(game.cream, x, .062, z + i * d / 6, w - .1, .009, .021);
    }
    let sign = north ? -1 : 1,
      Z = z + sign * (d / 2 - .63);
    game.item(label, x + .72, 1.83, Z, () => game.effect('洗干净小爪子，再回床上。'), () => {
      game.box(game.teal, x + .72, .58, Z, 1.21, 1.11, .96, .066);
      game.egg(game.white, x + .72, 1.14, Z, 1.25, .28, .94);
      game.egg(0x81c6d5, x + .72, 1.24, Z, .88, .139, .64);
      game.cyl(game.dark, x + .72, 1.32, Z + .32 * sign, .066, .52);
    }, x + .64, Z - 1.11 * sign, 3.12);
    game.block(x + .72, Z, 1.23, .96);
    game.box(game.white, x - .72, .78, Z + .28 * sign, .78, 1, .38, .06);
    game.egg(game.white, x - .72, .44, Z - .24 * sign, .81, .69, 1.1);
    game.egg(0x96cfe0, x - .72, .74, Z - .21 * sign, .51, .09, .65);
    game.block(x - .72, Z - .21 * sign, .84, 1.21);
  }
  function eastWindow() {
    for (let z of [3.11, 4.69, 6.27, 7.86]) game.box(game.cream, 14.94, 1.78, z, .14, 3.54, .14);
    for (let y of [.89, 2.43, 3.5]) game.box(game.cream, 14.94, y, 5.49, .16, .14, 4.84);
    game.box(game.wood, 14.96, .41, 5.49, .18, .82, 4.77);
    game.box(game.pale, 14.85, .87, 5.49, .41, .13, 4.77, .06);
    for (let j of [-1, 1]) for (let k = 0; k < 3; k++) game.box(k % 2 ? 0x669caa : 0x7bbabd, 14.78, 2.23, 5.49 + j * (2.25 - k * .15), .225, 2.66, .217, .092);
    game.table(13.87, 5.46, 1.53, 4.63, 1.045, 0xf2b979);
    let lamp;
    game.item('小波的书桌', 13.87, 2.19, 5.45, () => game.show('小波的书桌', '电脑开着，想试试什么？', [['打开活动册', game.club], ['开关台灯', () => {
      lamp.visible = !lamp.visible;
      game.effect(lamp.visible ? '台灯亮了，陪小波写作业。' : '咪把台灯按灭啦。');
    }]]), () => {
      game.box(0x364151, 14.33, 1.77, 5.32, .13, 1.163, 1.87, .051);
      game.box(0x84c7ce, 14.25, 1.77, 5.32, .057, 1.032, 1.734);
      game.box(game.dark, 13.62, 1.12, 5.34, .567, .09, 1.65, .032);
      for (let k = 0; k < 8; k++) game.box(0x809699, 13.61, 1.17, 4.66 + .19 * k, .478, .014, .142);
      for (let i = 0; i < 3; i++) game.box([game.pink, game.white, game.teal][i], 13.82, 1.114 + .111 * i, 7.092, .77, .106, .89, .036, 0, .18 * i);
      game.cyl(game.wood, 13.69, 1.53, 3.74, .065, .959);
      game.cyl(game.dark, 13.69, 1.13, 3.74, .417, .066);
      game.mesh(game.cone, 0xbb7838, 13.69, 1.994, 3.74, .66, .44, .66);
      lamp = game.mesh(game.cone, 0xffdf74, 13.69, 1.992, 3.74, .69, .46, .69);
    }, 12.02, 6.41, 4.65);
    game.cyl(game.dark, 12.38, .36, 4.97, .32, .69);
    game.box(game.teal, 12.38, .735, 4.97, .92, .19, .99, .092);
    game.box(game.teal, 11.95, 1.16, 4.97, .164, 1.016, .99, .077);
    game.block(12.38, 4.97, .95, 1);
    game.mark('东窗', 14.89, 3.65, 5.45, () => game.move(12.55, 6.98, () => game.effect('趴在窗边看一会儿小鸟。')), 5.4);
  }
  function beds() {
    // Upper terrace wraps the north and west edges, the landing joins the horizontal hallway.
    game.boards(-9, 4, -5.5, .8);
    game.boards(6.54, 15, -5.5, 7.88);
    game.boards(-9, 4, .8, 3.15);
    game.boards(4, 6.54, .8, 3.15);
    game.panel(5.27, 3.15, 2.54, .15, 1.12);
    game.boards(-9, -.5, 3.15, 7.88);
    game.boards(-14, 4, -10, -5.5, 0xf7d99d);
    game.boards(-14, -9, -5.5, 7.88, 0xf7d99d);
    terraceRail(-13.95, -9.96, 3.98, -9.96);
    terraceRail(-13.95, -9.96, -13.95, 7.83);
    terraceRail(-13.95, 7.83, -9, 7.83);
    terraceRail(3.98, -9.96, 3.98, -5.46);
    for (let k = 0; k < 8; k++) game.plant(-13.34, 0, -8.96 + k * 2.268, .71, k % 2 === 0);
    for (let k = 0; k < 6; k++) game.plant(-10.66 + 2.23 * k, 0, -9.32, .725, true);
    for (let k = 0; k < 7; k++) game.box(0xfde5b4, -11.08, .022, -6.48 + 2.15 * k, 2.48, .047, 1.72, .021);
    game.mark('西阳台', -10.84, .95, 1.95, () => game.move(-11.09, 1.95), 5);
    game.item('晒太阳', -11.16, .796, 5.95, () => {
      game.cat.position.y = .34;
      game.nap(false);
    }, () => {
      game.cyl(0xf2ac61, -11.16, .15, 5.95, 1.857, .26);
      game.egg(game.cream, -11.16, .268, 5.95, 1.59, .26, 1.59);
    }, -11.16, 5.95);
    game.item('北阳台 · 浇花', 2.41, 1.83, -7.91, () => {
      game.effect('给盆栽浇好水了！');
      flowerTime = game.clock + 3;
    }, () => {
      for (let j = 0; j < 3; j++) game.plant(2.91, 0, -8.89 + j * 1.22, .91, true);
    }, 1.74, -7.49);
    let flowerTime = 0;
    for (let i = 0; i < 7; i++) {
      let drop = game.egg(0x52b9df, 2.98 + .21 * Math.cos(i), 2, -7.64 + .21 * Math.sin(i), .088, .17, .088);
      game.motions.push(() => {
        drop.visible = game.clock < flowerTime;
        drop.position.y = 1.95 - (game.clock * 1.77 + i * .21) % 1.2;
      });
    }
    game.table(-6.51, -8.02, 2.01, 1.12, .81);
    game.plant(-6.51, .81, -8.02, .49, true);
    for (let j of [-1, 1]) game.cyl(game.teal, -6.51 + j * 1.53, .34, -8.02, .86, .67);
    game.mark('北阳台', -5.16, .78, -6.65, () => game.move(-4.86, -6.77), 5);
    // Door openings follow the new floor sketch.
    game.split(-9, -5.5, 7.88, [-1.86, 1.97, 6.28], 1.45);
    game.panel(-2.5, .8, 13, .15, 1.16);
    game.divide(-9, -.5, 3.15, -7.18, 1.14);
    game.panel(5.27, .8, 2.54, .15, 1.11);
    game.panel(4, -2.35, .16, 6.31, 1.62);
    game.split(6.54, -5.5, 7.88, [1.97], 1.21);
    game.panel(10.77, 7.88, 8.46, .15, 1.09);
    game.panel(15, -1.195, .15, 8.61, 1.27);
    game.panel(-.5, 5.49, .14, 4.68, 1.12);
    game.panel(-4.72, 7.89, 8.57, .15, 1.03);
    game.panel(-5.68, -5.49, 6.6, .17, 2.72, 0xf1d6b8);
    for (let k = 0; k < 13; k++) game.box(0xcd9f7b, -8.81 + k * .51, 1.27, -5.38, .032, 2.54, .041);
    game.box(0x996244, -4.27, 2.02, -5.28, 2.27, 1.01, .1);
    game.box(game.cream, -4.27, 2.02, -5.22, 2.13, .9, .03);
    game.egg(0xd57243, -3.7, 2.19, -5.17, .33, .33, .04);
    for (let j = 0; j < 3; j++) game.egg([0x8faaa1, 0x5b8381, 0x476868][j], -4.77 + j * .48, 1.86, -5.18 + j * .02, .97, .44, .04);
    game.panel(.83, -5.5, 6.36, .15, 2.43);
    game.panel(10.77, -5.51, 8.46, .14, 2.49);
    game.box(0xc5754b, -1.25, .043, 1.973, 14.83, .065, 1.43, .029);
    for (let i of [-1, 1]) game.box(game.cream, -1.25, .083, 1.973 + i * .591, 14.63, .016, .024);
    for (let k = 0; k < 14; k++) game.box(game.cream, -8.09 + k * 1.052, .083, 1.973, .173, .016, .173, 0, 0, .786);
    game.box(game.wood, 2.42, .52, 1.136, 2.49, 1.02, .568, .047);
    game.box(game.pale, 2.42, 1.066, 1.136, 2.64, .111, .61, .045);
    game.book(1.63, 1.114, 1.16, 5);
    game.plant(3.18, 1.122, 1.152, .458);
    game.block(2.42, 1.136, 2.51, .61);
    curvedStair();
    // Parents' suite
    game.bedAt(-4.27, -3.39, game.teal, '爸妈房 · 休息');
    game.rug(-6.97, -1.55, 2.51, 0x77b7a9);
    game.table(-6.29, -4.48, 1.04, 1.03, .76);
    let bulb;
    game.item('床头灯', -6.29, 1.87, -4.48, () => {
      bulb.visible = !bulb.visible;
      game.effect(bulb.visible ? '暖暖的灯光。' : '关好灯，晚安。');
    }, () => {
      game.cyl(game.wood, -6.29, 1.13, -4.48, .097, .69);
      game.mesh(game.cone, game.wood, -6.29, 1.48, -4.48, .69, .59, .69);
      bulb = game.mesh(game.cone, 0xffdf69, -6.29, 1.48, -4.48, .71, .61, .71);
    }, -6.28, -3.38, 3.38);
    game.split(1.2, -5.5, .8, [-3.925, -.775], 1.54);
    game.panel(2.6, -2.35, 2.8, .15, 1.46);
    game.box(0xa5d6da, 2.6, .03, -3.925, 2.7, .055, 3.05);
    for (let j = 0; j < 5; j++) game.box(game.white, 2.6, .062, -5 + j * .54, 2.7, .01, .018);
    game.item('爸妈房 · 洗手间', 3.29, 1.59, -4.62, () => game.effect('洗干净爪子啦！'), () => {
      game.box(game.teal, 3.36, .57, -4.62, 1, 1.12, 1.18, .06);
      game.egg(game.white, 3.31, 1.13, -4.62, 1, .29, 1.19);
      game.egg(0x87cbd9, 3.25, 1.24, -4.62, .71, .11, .91);
      game.cyl(game.dark, 3.7, 1.29, -4.62, .07, .55);
      game.box(game.white, 3.74, .72, -3.17, .27, 1.04, .81, .1);
      game.egg(game.white, 3.25, .46, -3.17, 1.07, .77, .88);
      game.egg(game.teal, 3.16, .78, -3.17, .65, .13, .55);
    }, 2, -4.36, 3.7);
    game.item('爸妈房 · 衣帽间', 3.31, 2.38, -.79, () => game.effect('新洗的衣服，闻起来香香的。'), () => {
      for (let z of [-2.1, .55]) game.box(game.wood, 3.4, 1.07, z, .93, 2.13, .13);
      for (let y of [.21, 2.16]) game.box(game.pale, 3.4, y, -.77, 1, .16, 2.86);
      game.box(game.dark, 3.4, 1.86, -.77, .05, .08, 2.68);
      for (let j = 0; j < 8; j++) {
        let z = -1.88 + j * .31;
        game.box(game.cream, 3.4, 1.77, z, .08, .24, .05);
        game.box([game.pink, game.cream, game.teal, 0x557292][j % 4], 3.4, 1.13, z, .72, 1.16, .22, .074);
      }
    }, 2, -.77, 3.7);
    game.block(3.39, -2.35, 1.08, 6.21);
    game.mark('爸妈房', -9, 2.72, -1.86, () => game.move(-7.3, -1.86), 5.7);
    // South-west room
    game.bedAt(-5.51, 5.89, game.pink, '姐姐房 · 小睡', -1);
    bathroom(-1.94, 6.55);
    game.split(-3.29, 5.19, 7.86, [6.52], 1.16);
    game.panel(-1.91, 5.19, 2.76, .14, 1.24);
    game.table(-8.02, 4.43, 1.324, .751, .78);
    game.item('八音盒', -8.02, 1.59, 4.43, () => {
      [523, 659, 784, 988, 784, 659, 523].forEach((f, i) => setTimeout(() => game.ding(f), 220 * i));
      game.effect('姐姐的摇篮曲。');
    }, () => {
      game.cyl(game.gold, -8.02, .923, 4.43, .543, .251);
      game.egg(game.pink, -8.02, 1.193, 4.43, .357, .426, .331);
    }, -7.09, 5.21, 3.6);
    game.mark('姐姐房', -7.18, 2.68, 3.15, () => game.move(-7.17, 5.39), 5);
    game.divide(6.54, 11.7, -.4, 10.05, 1.15);
    game.divide(11.7, 15, -.4, 13.35, 1.15);
    game.panel(11.7, -2.95, .15, 5.1, 1.31);
    wardrobe(9.12, -2.95, 5.16, 5.1, '小波的衣帽间', true);
    wash(13.35, -2.95, 3.3, 5.1, '小波的洗手间', true);
    game.rug(9.14, -2.47, 2.13, 0xc38370);
    game.bedAt(8.51, 5.96, 0x699cc6, '小波房间 · 小睡', -1);
    game.table(10.39, 7.14, .83, .96, .76);
    game.book(10.14, .76, 7.14, 4);
    game.rug(10.73, 1.35, 3.42, 0x80b7bb);
    game.mark('小波房间', 6.54, 2.75, 1.97, () => game.move(10.7, 2), 5.9);
    eastWindow();
  }
  Object.assign(game, {
    terraceRail,
    curvedStair,
    cupboard,
    bathroom,
    wardrobe,
    wash,
    eastWindow,
    beds
  });
  return function initialize() {
    game.pins = [];
    game.motions = [];
    game.hideLabels = true;
    game.stepNo = 0;
    game.refresh = 0;
    game.heights = [1.1, 1.015, .91, .87];
    game.jobs = ['包装礼物', '掸猫毛', '挥逗猫棒', '挑选罐头'];
    game.dirs = [0, 0, 0, 0];
    game.size = .604;
  };
}
