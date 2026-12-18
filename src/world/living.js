export function registerWorldLiving(game) {
  function sofa(x, z, n, angle) {
    let w = 1.12 * n + .72,
      p = game.holder,
      g = game.holder = game.group();
    g.position.set(x, 0, z);
    g.rotation.y = angle;
    game.box(0xad8057, 0, .42, 0, w, .58, 1.59, .19);
    game.box(0xbb936b, 0, 1.03, -.648, w, 1.34, .41, .18);
    for (let j = 0; j < n; j++) {
      let a = (j - (n - 1) / 2) * 1.12;
      game.box(0xebd3aa, a, .79, .081, 1.11, .337, 1.268, .153);
      game.box(0xe4c799, a, 1.287, -.445, 1.106, .989, .391, .155);
      for (let d of [-1, 1]) game.egg(0xb69364, a + d * .21, 1.33, -.249, .073, .073, .055);
    }
    for (let d of [-1, 1]) {
      game.box(0xdaba8d, d * (w / 2 - .195), .836, 0, .401, .81, 1.64, .17);
      game.box(d < 0 ? 0xf2af46 : game.cream, d * (w / 2 - .79), 1.247, .031, .733, .735, .34, .155, d * -.23);
      game.egg(d < 0 ? game.cream : 0xe48968, d * (w / 2 - .79), 1.247, .209, .159, .159, .032);
    }
    for (let j of [-1, 1]) {
      let a = j * (w / 2 - .2);
      game.cyl(0x835030, a, .18, .53, .19, .35);
      game.box(game.cream, a, 1.03, 0, .45, .21, 1.66, .099);
      game.egg(0xb48551, a, .95, .812, .34, .33, .09);
      game.egg(game.cream, a, .95, .86, .24, .24, .085);
    }
    for (let j = 0; j < n * 3; j++) {
      let a = (j - (n * 3 - 1) * .5) * .363;
      for (let d of [-1, 1]) game.egg(0xc39f71, a + d * .046, 1.59, -.252, .066, .142, .031, d * -.58);
    }
    game.batch(g);
    game.holder = p;
    game.block(x, z, n === 4 ? 1.71 : w, n === 4 ? w : 1.71);
  }
  function station(water) {
    let z = water ? -.77 : .66,
      c = water ? 0x50b5d0 : 0xee9952,
      key = water ? 'water' : 'food',
      drops = [],
      pellets = [],
      levelDisc,
      untilFlow = -5,
      ready = true;
    function serve() {
      game.cat.rotation.y = -Math.PI / 2;
      if (water && game.stepNo === 1) game.guide(2);
      ready = false;
      const smart = game.smart16;
      if (water) smart?.drink();
      else if (smart) {
        if (!smart.state.food) {
          untilFlow = -5;
          return game.speak('喂食器空啦，打开手机里的智能空间补粮吧。');
        }
        smart.apply('food', smart.state.food - 1);
      }
      untilFlow = game.clock + 2.45;
      game.effect(water ? '咕噜咕噜，饮水机又添满了水。' : '咔哒，喂食器补了一份猫粮。', key, 50, 'eat', 2.6);
    }
    game.tag(-4.83, z, serve, () => {
      game.box(0x45626a, -5.99, .1, z, 1.51, .18, 1.04, .08);
      game.box(game.white, -6.32, .64, z, .74, 1.08, .846, .128);
      game.box(c, -6.32, 1.08, z, .72, .38, .82, .108);
      game.box(game.cream, -6.32, 1.29, z, .77, .105, .86, .048);
      game.box(0x345456, -5.93, .82, z, .105, .22, .41, .044);
      game.egg(0x9bf6c0, -5.864, .83, z, .046, .085, .085);
      game.box(game.white, -5.86, .693, z, .54, .139, .32, .049);
      game.box(game.dark, -5.658, .611, z, .104, .071, .19, .024);
      game.cyl(c, -5.62, .25, z, .82, .205);
      game.hoop(game.white, -5.62, .368, z, .362, .044);
      levelDisc = game.cyl(water ? 0x67cdea : 0xb96834, -5.62, .333, z, .674, .054);
      if (!water) for (let i = 0; i < 16; i++) {
        let a = i * 2.4,
          d = .27 * Math.sqrt(i / 16);
        pellets.push(game.egg(i % 2 ? 0x925230 : 0xd78a50, -5.62 + Math.cos(a) * d, .371, z + Math.sin(a) * d, .098, .071, .088));
      }
      for (let i = 0; i < 6; i++) drops.push(game.egg(water ? 0x61d9f8 : 0xa75c2c, -5.65, .59, z, .068, water ? .108 : .061, .065));
    });
    game.block(-6.04, z, 1.57, 1.039);
    game.mark(water ? '自动饮水机' : '自动喂食器', -5.76, water ? 1.46 : .55, z, () => game.move(-4.83, z, serve), 6.1);
    game.motions.push(() => {
      let nearby = Math.hypot(game.cat.position.x + 5.62, game.cat.position.z - z) < 1.13;
      if (!nearby) ready = true;
      if (nearby && ready && !game.moving.length && !game.done && !game.action) {
        ready = false;
        if (game.data[key] < 100) serve();
      }
      let pouring = untilFlow > game.clock;
      if (!water) {
        const left = game.smart16?.state.food ?? 5;
        levelDisc.visible = pouring || left > 0;
        pellets.forEach((grain, i) => grain.visible = pouring || i < left * 3.2);
      }
      levelDisc.position.y = pouring ? .267 + .066 * (1 - (untilFlow - game.clock) / 2.45) : .333;
      drops.forEach((o, i) => {
        o.visible = pouring;
        let f = (game.clock * 2.25 + i / 6) % 1;
        o.position.y = .59 - .216 * f;
        o.position.z = z + (water ? 0 : .106 * Math.sin(i * 2.37) * f);
      });
    });
  }
  function tv() {
    game.box(0xd9b98c, -6.96, 2.01, -.08, .12, 4.02, 4.47);
    for (let j = 0; j < 7; j++) for (let k = 0; k < 5; k++) {
      let z = -1.98 + j * .63,
        y = 1.73 + k * .49;
      for (let d of [-1, 1]) game.egg(0xb18e61, -6.88, y, z + d * .105, .048, .18, .32, 0, d * .17);
    }
    for (let z of [-1.72, 1.56]) {
      game.box(game.cream, -6.55, .76, z, .7, 1.52, .32, .03);
      game.box(game.white, -6.52, .2, z, .83, .39, .48, .04);
    }
    for (let j = 0; j < 2; j++) game.box(j ? game.white : game.cream, -6.55, 1.29 + .13 * j, -.08, .75 + j * .16, .14, 3.77 + j * .16, .027);
    game.plant(-6.28, 0, 2.56, 1.02);
    let enabled = game.smart16?.state.tv ?? true,
      image;
    game.item('电视', -6.72, 3.65, -.08, () => {
      enabled = !(game.smart16?.state.tv ?? enabled);
      game.smart16?.apply('tv', enabled);
      image.visible = enabled;
      game.speak(enabled ? '电视里有小鱼在游！' : '关掉电视，听听咪的呼噜声。');
    }, () => {
      game.box(0x273441, -6.75, 2.53, -.08, .173, 2.015, 3.14, .073);
      let p = game.holder;
      image = game.holder = game.group(p);
      image.visible = enabled;
      game.motions.push(() => image.visible = game.smart16?.state.tv ?? enabled);
      game.box(0x65bace, -6.65, 2.53, -.08, .045, 1.829, 2.953);
      for (let i = 0; i < 8; i++) game.egg(0x48877d, -6.6, 1.68 + i % 3 * .063, -1.3 + .35 * i, .045, .292 + .1 * (i % 3), .244);
      for (let i = 0; i < 3; i++) {
        let f = game.holder = game.group(image);
        game.egg(i === 1 ? game.cream : game.gold, 0, 0, 0, .081, .258, .482);
        game.egg(i === 1 ? game.pink : 0xf58848, 0, 0, .257, .072, .227, .14);
        game.egg(game.dark, .042, .037, -.129, .028, .042, .042);
        game.motions.push(() => {
          f.position.set(-6.55, 2.12 + .476 * i + .074 * Math.sin(game.clock * 2 + i), -.08 + .98 * Math.cos(game.clock * .94 + i * 2.15));
          f.scale.z = Math.sin(game.clock * .94 + i * 2.15) > 0 ? 1 : -1;
        });
      }
      game.holder = p;
    }, -4.51, -.08, 6.45);
  }
  function living() {
    game.mark('猫窝', -4.46, .74, 3.56, () => game.move(-4.46, 3.56, () => game.nap(true)), 4.35);
    game.mark('追球', -1.36, .89, 1.79, game.play, 3.44);
    game.rug(-2.36, .47, 5.24, 0xe28451);
    sofa(-1.73, -3.21, 2, 0);
    sofa(.845, .46, 4, -Math.PI / 2);
    sofa(-1.73, 4.09, 2, Math.PI);
    tv();
    station(true);
    station(false);
    game.table(-2.99, .32, 1.29, 2.18, .68);
    game.plant(-3.05, .68, -.24, .61, true);
    for (let i = 0; i < 2; i++) game.box([game.teal, game.cream][i], -2.93, .733 + .093 * i, .78, .67, .091, .48, .02, 0, .15 + i * .2);
    game.bed = game.tag(-4.46, 3.56, () => game.nap(true), () => {
      game.cyl(game.cream, -4.46, .14, 3.56, 1.86, .24);
      game.hoop([game.gold, game.pink, game.teal][game.data.bed], -4.46, .295, 3.56, .834, .186);
      game.egg(game.white, -4.46, .235, 3.56, 1.52, .26, 1.52);
    });
    game.ball = game.tag(-1.36, 1.79, game.play, () => {
      game.egg(0xe75a45, 0, 0, 0, .47, .47, .47);
      game.hoop(game.cream, 0, 0, 0, .23, .022);
      game.hoop(game.gold, 0, .092, 0, .21, .02);
    });
    game.ball.position.set(-1.36, .32, 1.79);
    for (let i = 0; i < 6; i++) game.crumbs.push(game.egg(game.white, -1.84 + game.rand(), .084, .16 + game.rand(), .126, .036, .052));
  }
  Object.assign(game, {
    sofa,
    station,
    tv,
    living
  });
}
