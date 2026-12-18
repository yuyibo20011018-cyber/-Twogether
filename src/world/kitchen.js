export function registerWorldKitchen(game) {
  function bowl(x, z, c, water = false) {
    game.mesh(game.cone, c, x, .175, z, .687, .32, .687);
    game.cyl(game.white, x, .345, z, .535, .05);
    game.cyl(water ? 0x69caef : game.wood, x, .38, z, .464, .04);
    if (!water) for (let i = 0; i < 13; i++) game.egg(i % 2 ? game.wood : game.dark, x + game.rand() * .29 - .15, .414, z + game.rand() * .29 - .15, .081, .068, .081);
  }
  function dining() {
    game.boards(-7, 7, -8, 8);
    game.panel(-7, 0, .16, 16, 1.39);
    game.panel(7, 0, .16, 16, 1.23);
    for (let i of [-1, 1]) game.windows(i * 3.5, -7.96, 7);
    game.box(0xd7e2ca, 0, .029, -6.54, 13.84, .055, 2.78);
    for (let k = 0; k < 9; k++) {
      let x = -6.12 + k * 1.53;
      game.box(0xeee2ca, x, .59, -7.16, 1.5, 1.15, 1.39, .052);
      game.box(game.cream, x, 1.19, -7.16, 1.53, .14, 1.46);
      game.box(game.gold, x, .91, -6.441, .46, .06, .069);
    }
    game.block(0, -7.16, 13.8, 1.5);
    let jet;
    game.item('洗菜池', -.62, 2.11, -6.88, () => {
      waterEnd = game.clock + 5;
      game.effect('水开啦，洗一洗新鲜蔬菜。');
    }, () => {
      for (let i of [-1, 1]) {
        game.box(0x789395, -.52 + i * .85, 1.28, -7.06, 1.61, .08, .96, .035);
        game.box(0x97cfce, -.52 + i * .85, 1.331, -7.06, 1.46, .064, .81, .027);
      }
      game.cyl(0x617678, -.68, 1.61, -7.49, .1, .77);
      game.box(0x617678, -.68, 1.98, -7.23, .106, .1, .59, .044);
      jet = game.cyl(0x65caf5, -.68, 1.62, -6.97, .06, .59);
      for (let i = 0; i < 5; i++) game.egg(i % 2 ? game.green : 0x8bb84c, 1.92 + i * .31, 1.43, -7.04, .28, .36, .65, .17);
    }, -.68, -5.83);
    let waterEnd = 0;
    game.motions.push(() => jet.visible = game.clock < waterEnd || game.E13.after === 'wash');
    game.plant(-5.93, 1.26, -7, .75, true);
    game.box(0xddaf77, -3.36, .61, -4.78, 7.1, 1.22, .39);
    game.block(-3.36, -4.78, 7.1, .39);
    game.table(5.79, -2.71, 1.66, 6.76, 1.17, game.cream);
    game.box(0xfff2dc, 5.79, .56, -2.71, 1.62, 1.09, 6.66, .037);
    for (let i = 0; i < 6; i++) {
      let z = -5.49 + 1.096 * i;
      game.box(0xe8d5b9, 4.951, .59, z, .061, .95, 1.05);
      game.box(game.gold, 4.903, .84, z, .06, .068, .34);
    }
    game.box(0xb69977, 6.84, 1.81, -2.72, .12, 2.3, 6.81);
    for (let j = 0; j < 6; j++) {
      let z = -5.49 + j * 1.096;
      if (j === 2 || j === 3) continue;
      game.box(game.cream, 6.51, 2.83, z, .78, 1.31, 1.074, .042);
      game.box(0xc6ac89, 6.1, 2.83, z, .044, 1.11, .89);
      game.box(0xfff7df, 6.06, 2.83, z, .052, 1.041, .83);
      game.egg(game.dark, 6, 2.45, z + .29, .11, .11, .11);
    }
    game.box(0xddd5ca, 6.19, 2.97, -2.73, 1.47, .29, 2.11, .072);
    game.box(game.cream, 6.55, 3.32, -2.73, .64, .62, 1.2);
    game.cyl(0x727c80, 5.68, 1.63, -.87, .56, .77);
    game.cyl(0x343331, 5.68, 2.04, -.87, .54, .11);
    game.box(game.dark, 5.68, 1.71, -.54, .11, .46, .15, .04);
    game.item('备菜 · 清蒸鱼', 5.62, 2.05, -4.34, () => {
      steam = game.clock + 6;
      game.effect('妈妈把鱼下锅了，留给咪的那块没放盐。', 'food', 15);
    }, () => {
      game.box(game.pale, 5.72, 1.25, -4.43, .96, .09, 1.94, .04);
      game.egg(0x86a6ad, 5.7, 1.42, -4.54, .62, .36, 1.35);
      for (let j of [-1, 1]) game.egg(0x698c92, 5.71 + j * .13, 1.4, -3.82, .23, .13, .46, 0, j * .71);
      game.egg(game.dark, 5.55, 1.54, -4.99, .08, .09, .09);
    }, 4.22, -4.09);
    let steam = 0,
      clouds = [];
    game.item('厨房 · 蒸鱼', 5.79, 2.13, -2.21, () => {
      steam = game.clock + 7;
      game.effect('鱼蒸好了，等放凉再吃！', 'food', 24);
    }, () => {
      game.box(0x42515c, 5.79, 1.22, -2.51, 1.29, .121, 2.31, .048);
      for (let z of [-3.1, -1.95]) game.cyl(game.dark, 5.79, 1.314, z, .95, .07);
      game.cyl(0xc36538, 5.79, 1.52, -1.95, .85, .42);
      game.egg(game.cream, 5.79, 1.74, -1.95, .88, .23, .88);
      game.cyl(game.wood, 5.79, 1.87, -1.95, .14, .18);
      for (let i = 0; i < 3; i++) clouds.push(game.egg(game.white, 5.81, 1.97, -1.95, .17, .18, .17));
    }, 4.08, -2.27);
    game.motions.push(() => clouds.forEach((c, i) => {
      c.visible = game.clock < steam || game.E13.after === 'cook';
      c.position.y = 1.89 + (game.clock + i * .4) % 1.21;
      c.position.x = 5.79 + .17 * Math.sin(game.clock * 3 + i);
    }));
    game.bowl(5.81, 1.18, -4.65, game.teal, true);
    game.plant(5.84, 1.17, -.15, .64, true);
    let X = -3.29,
      Z = -1.73;
    game.rug(X, Z, 5.17, 0xd98958);
    game.cyl(game.wood, X, .61, Z, .73, 1.21);
    game.cyl(game.pale, X, 1.21, Z, 3.94, .19);
    game.hoop(game.wood, X, 1.29, Z, 1.88, .04);
    game.block(X, Z, 3.58, 3.55);
    for (let i = 0; i < 6; i++) {
      let a = i * Math.PI / 3,
        x = Math.cos(a),
        z = Math.sin(a);
      game.cyl(game.wood, X + x * 2.43, .35, Z + z * 2.43, .68, .64);
      game.cyl(game.teal, X + x * 2.43, .68, Z + z * 2.43, .82, .153);
      game.block(X + x * 2.43, Z + z * 2.43, .67, .67);
      game.cyl(game.white, X + 1.42 * x, 1.326, Z + 1.42 * z, .55, .061);
      game.egg(i % 2 ? game.gold : game.pink, X + 1.42 * x, 1.42, Z + 1.42 * z, .287, .139, .25);
    }
    game.item('圆桌 · 吃饭', X, 2.01, Z, () => game.eat(0), () => game.plant(X, 1.306, Z, .582, true), -.51, -.61);
    game.panel(-2.56, 1.65, 8.87, .2, 1.33);
    game.split(-3.18, 1.65, 7.97, [4.19], 1.37);
    game.box(0xb1d7cd, -5.06, .028, 4.804, 3.66, .048, 6.14);
    for (let i = 0; i < 8; i++) game.box(game.cream, -5.08, .055, 2.2 + i * .75, 3.64, .01, .029);
    game.box(game.white, -6.29, .74, 5.15, .61, .95, .81, .13);
    game.egg(game.white, -5.97, .45, 5.15, 1.12, .61, .74);
    game.egg(0xbadadb, -5.97, .74, 5.15, .71, .08, .46);
    game.block(-6.11, 5.15, 1.32, .86);
    game.item('卫生间 · 洗爪', -5.14, 1.81, 2.57, () => game.effect('洗好爪爪啦！'), () => {
      game.box(game.teal, -5.14, .54, 2.57, 1.63, 1.04, .99, .086);
      game.egg(game.white, -5.14, 1.08, 2.57, 1.51, .33, .93);
      game.egg(0x92cbe3, -5.14, 1.22, 2.57, 1.2, .13, .68);
      game.cyl(0x78949b, -5.14, 1.37, 2.2, .095, .52);
    }, -5.14, 3.57);
    game.block(-5.14, 2.57, 1.63, 1.01);
    for (let i = 0; i < 2; i++) {
      let x = -5.85 + i * 1.47,
        run = 0,
        drum;
      game.item(i ? '烘干机' : '洗衣机', x, 1.85, 7.1, () => {
        if (i && !game.data.washed) return game.speak('先把小毯子放进洗衣机。');
        game.data.washed = !i;
        game.effect(i ? '毯子烘好了，暖暖的！' : '小毯子洗好啦，可以烘干了。');
        run = game.clock + 6;
      }, () => {
        game.box(game.white, x, .82, 7.08, 1.39, 1.57, 1.3, .105);
        game.box(game.teal, x, 1.37, 6.417, .47, .18, .045);
        game.egg(game.dark, x + .4, 1.37, 6.406, .168, .17, .05);
        game.egg(0x586e78, x, .731, 6.391, .99, .99, .141);
        game.egg(0x95ccda, x, .731, 6.332, .78, .78, .083);
        drum = game.box(i ? game.gold : game.pink, x, .731, 6.282, .24, .54, .052, .019, .5);
      }, x, 5.98);
      game.block(x, 7.08, 1.39, 1.36);
      game.motions.push(() => {
        if (game.clock < run) drum.rotation.z = game.clock * 6;
      });
    }
    let lit;
    game.item('酒柜灯', -1.01, 2.83, 7.07, () => {
      game.data.cabinet = !game.data.cabinet;
      lit.visible = !!game.data.cabinet;
      game.effect(lit.visible ? '酒柜亮灯啦。' : '酒柜灯关好了。');
    }, () => {
      game.box(game.dark, -1, 1.31, 7.59, 2.86, 2.55, .18);
      for (let j = 0; j < 4; j++) {
        game.box(game.wood, -1, .14 + j * .78, 7.09, 2.86, .105, .99);
        if (j < 3) for (let k = 0; k < 6; k++) {
          let x = -2.12 + k * .451,
            y = .437 + j * .78,
            c = [0x68404a, 0x387759, 0x427d79][(j + k) % 3];
          game.cyl(c, x, y, 6.91, .247, .48);
          game.cyl(c, x, y + .32, 6.91, .102, .21);
          game.cyl(game.cream, x, y, 6.91, .253, .18);
        }
      }
      lit = game.box(0xffde65, -1, 2.58, 6.58, 2.79, .13, .13);
      lit.visible = !!game.data.cabinet;
    }, -1, 5.89);
    game.block(-1, 7.13, 2.91, 1.2);
    game.item('楼梯', 4.75, 2.4, 6.45, game.stairs, () => game.coreStair(2.5, 7, 4.9, 8, 0, 2.3), 5.21, 4.32);
    game.block(4.75, 6.45, 4.5, 3.1);
    game.panel(4.75, 8, 4.66, .16, 1.23);
    game.panel(2.5, 6.45, .16, 3.1, 1.3);
    game.box(game.wood, 1.96, -.125, 9.019, 3.41, .24, 2.12);
    for (let i = 0; i < 9; i++) game.box(game.cream, .39 + i * .393, .51, 9.98, .072, 1.03, .081);
    game.box(game.wood, 1.96, 1.07, 9.98, 3.42, .132, .125);
    game.item('阳台 · 看鸟', 2.03, 1.97, 9.88, () => game.effect('小鸟在栏杆上歇脚。'), () => {
      game.egg(game.teal, 2, 1.33, 9.93, .45, .41, .54);
      game.egg(0x6faaca, 2, 1.54, 9.85, .33, .34, .32);
      game.egg(game.gold, 2.17, 1.51, 9.85, .175, .1, .1);
    }, 2, 9.12);
    game.plant(3.08, 0, 9.31, .7, true);
  }
  Object.assign(game, {
    bowl,
    dining
  });
}
