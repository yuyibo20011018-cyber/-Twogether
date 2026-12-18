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
    game.box(game.wood, 1.75, -.143, 3.955, 4.5, .25, 1.65);
    game.box(0x755446, 1.75, -3.41, 6.33, 4.34, .22, 3.1);
    game.item('楼梯', .46, 1.34, 5.2, game.stairs, () => {
      game.coreStair(-.5, 4, 4.78, 7.88, -3.3);
      for (let [x, z, w, d] of [[-.446, 6.33, .14, 3.1], [3.93, 6.33, .14, 3.1], [1.75, 7.86, 4.5, .14]]) game.box(0xffdda4, x, -1.66, z, w, 3.28, d);
      for (let [x, z, w, d] of [[-.446, 6.33, .17, 3.12], [3.93, 6.33, .17, 3.12], [1.75, 7.86, 4.52, .17]]) game.box(game.wood, x, -.02, z, w, .06, d);
      for (let i = 0; i <= 8; i++) game.cyl(game.wood, 1.3 + i * .32, .43, 4.75, .058, .86);
      game.box(game.wood, 2.6, .887, 4.75, 2.7, .104, .12, .04);
    }, .45, 3.76, 6.1);
    game.block(1.75, 6.33, 4.5, 3.1);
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
    for (let z of [-2, -1.07, -.13, .8]) game.box(game.cream, 3.94, 1.78, z, .14, 3.54, .14);
    for (let y of [.89, 2.43, 3.5]) game.box(game.cream, 3.94, y, -.6, .16, .14, 2.86);
    game.box(game.wood, 3.96, .41, -.6, .18, .82, 2.78);
    game.box(game.pale, 3.85, .87, -.6, .41, .13, 2.78, .06);
    for (let j of [-1, 1]) for (let k = 0; k < 3; k++) game.box(k % 2 ? 0x669caa : 0x7bbabd, 3.78, 2.23, -.6 + j * (1.32 - k * .15), .225, 2.66, .217, .092);
    game.table(3.3, -.65, 1.2, 2.6, 1.045, 0xf2b979);
    let lamp;
    game.item('小波的书桌', 3.3, 2.19, -.65, () => game.show('小波的书桌', '电脑开着，想试试什么？', [['打开活动册', game.club], ['开关台灯', () => {
      lamp.visible = !lamp.visible;
      game.effect(lamp.visible ? '台灯亮了，陪小波写作业。' : '咪把台灯按灭啦。');
    }]]), () => {
      game.box(0x364151, 3.76, 1.77, -.72, .13, 1.0, 1.5, .051);
      game.box(0x84c7ce, 3.68, 1.77, -.72, .057, .88, 1.38);
      game.box(game.dark, 3.05, 1.12, -.7, .5, .09, 1.25, .032);
      for (let k = 0; k < 7; k++) game.box(0x809699, 3.04, 1.17, -1.19 + .165 * k, .42, .014, .125);
      for (let i = 0; i < 3; i++) game.box([game.pink, game.white, game.teal][i], 3.3, 1.114 + .111 * i, .22, .62, .106, .5, .036, 0, .18 * i);
      game.cyl(game.wood, 3.15, 1.53, -1.62, .065, .959);
      game.cyl(game.dark, 3.15, 1.13, -1.62, .417, .066);
      game.mesh(game.cone, 0xbb7838, 3.15, 1.994, -1.62, .66, .44, .66);
      lamp = game.mesh(game.cone, 0xffdf74, 3.15, 1.992, -1.62, .69, .46, .69);
    }, 1.7, .3, 4.65);
    game.cyl(game.dark, 2.3, .36, -.65, .32, .69);
    game.box(game.teal, 2.3, .735, -.65, .92, .19, .99, .092);
    game.box(game.teal, 1.87, 1.16, -.65, .164, 1.016, .99, .077);
    game.block(2.3, -.65, .95, 1);
    game.mark('东窗', 3.95, 3.65, -.65, () => game.move(1.75, .35, () => game.effect('趴在窗边看一会儿小鸟。')), 5.4);
  }
  function beds() {
    // Upper terrace wraps the north and west edges, the landing joins the horizontal hallway.
    game.boards(-9, 4, -5.5, .8);
    game.boards(-9, 4, .8, 3.15);
    game.boards(-9, -.5, 3.15, 7.88);
    game.boards(-11.2, 4, -8.6, -5.5, 0xf7d99d);
    game.boards(-11.2, -9, -5.5, 7.88, 0xf7d99d);
    game.terraceRail(-11.15, -8.56, 3.98, -8.56);
    game.terraceRail(-11.15, -8.56, -11.15, 7.83);
    game.terraceRail(-11.15, 7.83, -9, 7.83);
    game.terraceRail(3.98, -8.56, 3.98, -5.46);
    for (let k = 0; k < 7; k++) game.plant(-10.78, 0, -7.6 + k * 2.15, .58, k % 2 === 0);
    for (let k = 0; k < 6; k++) game.plant(-10.1 + 2.23 * k, 0, -8.05, .66, true);
    for (let k = 0; k < 7; k++) game.box(0xfde5b4, -9.86, .022, -6.48 + 2.15 * k, 1.5, .047, 1.72, .021);
    game.mark('西阳台', -10.1, .95, 1.95, () => game.move(-10.05, 1.95), 5);
    game.item('晒太阳', -10.1, .796, 5.95, () => {
      game.cat.position.y = .34;
      game.nap(false);
    }, () => {
      game.cyl(0xf2ac61, -10.1, .15, 5.95, 1.8, .26);
      game.egg(game.cream, -10.1, .268, 5.95, 1.54, .26, 1.54);
    }, -10.1, 5.95);
    game.item('北阳台 · 浇花', 2.41, 1.83, -7.3, () => {
      game.effect('给盆栽浇好水了！');
      flowerTime = game.clock + 3;
    }, () => {
      for (let j = 0; j < 3; j++) game.plant(2.91, 0, -8.1 + j * .9, .82, true);
    }, 1.74, -6.9);
    let flowerTime = 0;
    for (let i = 0; i < 7; i++) {
      let drop = game.egg(0x52b9df, 2.98 + .21 * Math.cos(i), 2, -7.2 + .21 * Math.sin(i), .088, .17, .088);
      game.motions.push(() => {
        drop.visible = game.clock < flowerTime;
        drop.position.y = 1.95 - (game.clock * 1.77 + i * .21) % 1.2;
      });
    }
    game.table(-6.51, -7.1, 2.01, 1.12, .81);
    game.plant(-6.51, .81, -7.1, .49, true);
    for (let j of [-1, 1]) game.cyl(game.teal, -6.51 + j * 1.53, .34, -7.1, .86, .67);
    game.mark('北阳台', -5.16, .78, -6.4, () => game.move(-4.1, -6.3), 5);
    // Door openings follow the new floor sketch.
    game.split(-9, -5.5, 7.88, [-1.86, 1.97, 6.28], 1.45);
    game.divide(-9, 4, .8, 1.4, 1.16);
    game.divide(-9, -.5, 3.15, -7.18, 1.14);
    game.panel(4, -3.75, .16, 3.5, 1.62);
    game.panel(4, 1.975, .16, 2.35, 1.62);
    game.panel(4, 5.515, .16, 4.73, 1.62);
    game.panel(-.5, 5.49, .14, 4.68, 1.12);
    game.panel(-2.5, 7.89, 13, .15, 1.03);
    game.panel(-5.68, -5.49, 6.6, .17, 2.72, 0xf1d6b8);
    for (let k = 0; k < 13; k++) game.box(0xcd9f7b, -8.81 + k * .51, 1.27, -5.38, .032, 2.54, .041);
    game.box(0x996244, -5.3, 2.02, -5.28, 2.27, 1.01, .1);
    game.box(game.cream, -5.3, 2.02, -5.22, 2.13, .9, .03);
    game.egg(0xd57243, -4.73, 2.19, -5.17, .33, .33, .04);
    for (let j = 0; j < 3; j++) game.egg([0x8faaa1, 0x5b8381, 0x476868][j], -5.8 + j * .48, 1.86, -5.18 + j * .02, .97, .44, .04);
    game.panel(.83, -5.5, 6.36, .15, 2.43);
    game.box(0xc5754b, -2.5, .043, 1.973, 12.8, .065, 1.43, .029);
    for (let i of [-1, 1]) game.box(game.cream, -2.5, .083, 1.973 + i * .591, 12.6, .016, .024);
    for (let k = 0; k < 12; k++) game.box(game.cream, -8.3 + k * 1.052, .083, 1.973, .173, .016, .173, 0, 0, .786);
    game.box(game.wood, -4.5, .52, 1.136, 2.49, 1.02, .568, .047);
    game.box(game.pale, -4.5, 1.066, 1.136, 2.64, .111, .61, .045);
    game.book(-5.29, 1.114, 1.16, 5);
    game.plant(-3.74, 1.122, 1.152, .458);
    game.block(-4.5, 1.136, 2.51, .61);
    game.curvedStair();
    // Parents' suite
    game.bedAt(-5.3, -3.39, game.teal, '爸妈房 · 休息');
    game.rug(-7.55, -1.2, 2.2, 0x77b7a9);
    game.table(-7.5, -4.48, 1.04, 1.03, .76);
    let bulb;
    game.item('床头灯', -7.5, 1.87, -4.48, () => {
      bulb.visible = !bulb.visible;
      game.effect(bulb.visible ? '暖暖的灯光。' : '关好灯，晚安。');
    }, () => {
      game.cyl(game.wood, -7.5, 1.13, -4.48, .097, .69);
      game.mesh(game.cone, game.wood, -7.5, 1.48, -4.48, .69, .59, .69);
      bulb = game.mesh(game.cone, 0xffdf69, -7.5, 1.48, -4.48, .71, .61, .71);
    }, -7.5, -3.3, 3.38);
    game.split(-2.6, -5.5, .8, [-3.925, -.775], 1.54);
    game.panel(-1.2, -2.35, 2.8, .15, 1.46);
    game.panel(.2, -2.35, .15, 6.3, 1.54);
    game.box(0xa5d6da, -1.2, .03, -3.925, 2.7, .055, 3.05);
    for (let j = 0; j < 5; j++) game.box(game.white, -1.2, .062, -5 + j * .54, 2.7, .01, .018);
    game.item('爸妈房 · 洗手间', -.51, 1.59, -4.62, () => game.effect('洗干净爪子啦！'), () => {
      game.box(game.teal, -.44, .57, -4.62, 1, 1.12, 1.18, .06);
      game.egg(game.white, -.49, 1.13, -4.62, 1, .29, 1.19);
      game.egg(0x87cbd9, -.55, 1.24, -4.62, .71, .11, .91);
      game.cyl(game.dark, -.1, 1.29, -4.62, .07, .55);
      game.box(game.white, -.06, .72, -3.17, .27, 1.04, .81, .1);
      game.egg(game.white, -.55, .46, -3.17, 1.07, .77, .88);
      game.egg(game.teal, -.64, .78, -3.17, .65, .13, .55);
    }, -1.8, -4.36, 3.7);
    game.item('爸妈房 · 衣帽间', -.49, 2.38, -.79, () => game.effect('新洗的衣服，闻起来香香的。'), () => {
      for (let z of [-2.1, .55]) game.box(game.wood, -.4, 1.07, z, .93, 2.13, .13);
      for (let y of [.21, 2.16]) game.box(game.pale, -.4, y, -.77, 1, .16, 2.86);
      game.box(game.dark, -.4, 1.86, -.77, .05, .08, 2.68);
      for (let j = 0; j < 8; j++) {
        let z = -1.88 + j * .31;
        game.box(game.cream, -.4, 1.77, z, .08, .24, .05);
        game.box([game.pink, game.cream, game.teal, 0x557292][j % 4], -.4, 1.13, z, .72, 1.16, .22, .074);
      }
    }, -1.8, -.77, 3.7);
    game.block(-.41, -2.35, 1.08, 6.21);
    game.mark('爸妈房', -9, 2.72, -1.86, () => game.move(-7.3, -1.86), 5.7);
    // South-west room
    game.bedAt(-5.51, 5.89, game.pink, '姐姐房 · 小睡', -1);
    game.bathroom(-1.94, 6.55);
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
    // 小波房间 sits in the north-east corner of the main block
    game.bedAt(1.45, -3.55, 0x699cc6, '小波房间 · 小睡', 1);
    game.cupboard(3.35, -4.9, 1.1, '小波的衣柜');
    game.rug(1.05, -.65, 1.5, 0x80b7bb);
    game.mark('小波房间', 1.4, 2.75, .8, () => game.move(1.0, -.3), 5.9);
    game.eastWindow();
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
