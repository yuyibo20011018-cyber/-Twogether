export function registerActivitiesClinic(game) {
  function clinic20(p, id) {
    let bath = id.includes('bath'),
      doggy = id.startsWith('dog'),
      who = doggy ? '来喜' : 'Lion',
      obj = game.stage20(p, bath ? 0xedd3b8 : 0xbedbdc, 5.8);
    let c = bath ? 0xc37980 : 0x318d88,
      W = bath ? 0xf9e2cb : 0xe8f3e9,
      I = 0xfffaf0;
    let staff = game.actor20(p, bath ? 3 : 1, -1.47, -.64, c),
      pet = game.actor20(p, doggy ? -2 : -1, 0, 0);
    pet.getObjectByName('outfit19')?.removeFromParent();
    let arm = staff.getObjectByName('Right' + (bath ? 3 : 1)),
      face = pet.getObjectByName(doggy ? 'Puppy' : 'KittyHead');
    if (doggy) {
      let lion = game.actor20(p, -1, 2.31, .45);
      lion.position.y = .48;
      lion.rotation.y = -1.19;
    }
    game.batch(obj(() => {
      game.box(game.wood, 0, -.14, 0, 11, .3, 7.5);
      for (let i = 0; i < 10; i++) for (let j = 0; j < 7; j++) game.box((i + j) % 2 ? W : I, i - 4.5, .032, j - 3, .986, .055, .98);
      game.box(W, 0, 2.48, -3.47, 10.2, 5, .2);
      for (let i of [-1, 1]) game.box(W, 5 * i, 2.48, 0, .18, 5, 7);
      for (let j of [.28, 2.05, 4.81]) game.box(c, 0, j, -3.32, 10, .14, .07);
      game.box(0x65959e, 1.32, 3.29, -3.25, 3.44, 2.22, .18);
      game.box(0xb3e1e7, 1.32, 3.29, -3.13, 3.26, 2.06, .1);
      game.box(I, 1.32, 3.29, -3.01, .08, 2.14, .12);
      game.box(I, 1.32, 3.29, -3.01, 3.3, .07, .12);
      for (let x of [-3.4, -2.15, 2.92, 4.16]) {
        game.box(c, x, .67, -2.83, 1.23, 1.28, .85);
        game.box(I, x, .64, -2.39, 1.14, 1.05, .08);
        game.box(game.wood, x, .98, -2.32, .32, .068, .08);
        game.box(0xd6af85, x, 1.35, -2.78, 1.26, .13, 1.09);
        for (let i = 0; i < 3; i++) {
          let X = x + (i - 1) * .35,
            h = .42 + .075 * i;
          game.cyl([c, 0xf1bd66, 0x77b4a8][i], X, 1.42 + h / 2, -2.72, .27, h);
          game.cyl(I, X, 1.47 + h, -2.72, .17, .14);
        }
      }
      if (bath) {
        for (let j = 0; j < 3; j++) game.box(j % 2 ? I : 0xffac7d, -2.6, 2.88 + j * .2, -3, .98, .19, .51, .065);
        game.box(game.wood, -2.6, 2.73, -3, 1.92, .12, .77);
        for (let i = 0; i < 4; i++) game.egg(c, -3.32 + i * .29, 4.05 + .21 * Math.sin(i), -3.22, .2, .24, .12);
        game.egg(c, -2.89, 3.73, -3.22, .56, .36, .12);
        game.box(0x669ba3, 0, .39, 0, 2.41, .64, 1.77, .18);
        game.box(0xc2e8df, 0, .72, 0, 2.52, .24, 1.94, .11);
        game.box(0x80cbd5, 0, .838, 0, 2.26, .049, 1.67);
        for (let k of [-1, 1]) game.box(I, k * 1.17, .99, 0, .16, .43, 1.8, .06);
        game.box(I, 0, 1, -.84, 2.45, .49, .15);
        game.box(0x96dce2, 0, .95, .87, 2.45, .26, .12);
      } else {
        game.box(c, -2.58, 3.37, -3.23, 1.53, .46, .16);
        game.box(c, -2.58, 3.37, -3.21, .46, 1.53, .17);
        game.box(0x467472, 0, .53, 0, .63, .99, .63);
        game.box(I, 0, 1.02, 0, 2.49, .22, 1.67, .095);
        game.box(0x7ac4b3, 0, 1.155, 0, 2.19, .067, 1.44, .031);
        game.box(0x324f5b, 0, 1.01, .852, .81, .17, .037);
        game.box(0x335361, 1.91, 2.27, -1.92, 1.58, .97, .14, .07);
        game.cyl(0x63827a, 1.9, 1.1, -1.94, .13, 2);
        for (let i = 0; i < 11; i++) game.twig(game.v(1.25 + i * .112, 2.28 + .24 * Math.sin(i * 2), -1.82), game.v(1.25 + (i + 1) * .112, 2.28 + .24 * Math.sin((i + 1) * 2), -1.82), .036, 0x6be5be);
      }
      game.box(0xc59770, 2.31, .26, .45, 1.42, .44, 1.28, .08);
    }));
    game.makeObj13(() => {
      game.box(I, 0, 1, .38, .72, .81, .07, .033);
      game.box(c, 0, 1.25, .429, .39, .14, .024);
      if (!bath) {
        game.box(I, 0, 2.37, 0, .86, .29, .62, .075);
        game.box(c, 0, 2.38, .326, .33, .08, .025);
        game.box(c, 0, 2.38, .33, .08, .23, .026);
      }
    }, staff);
    staff.rotation.y = 1.08;
    let tools = bath ? [obj(() => {
      game.cyl(0x76868b, 0, 0, 0, .48, .12);
      game.twig(game.v(-.1, 0, 0), game.v(-.58, .23, 0), .11, 0x667a80);
    }), obj(() => game.egg(0xffb956, 0, 0, 0, .62, .28, .4)), obj(() => {
      game.box(0xf3a679, 0, 0, 0, .63, .35, .35, .09);
      game.box(game.dark, .36, 0, 0, .22, .21, .25);
      game.cyl(game.wood, -.14, -.24, 0, .13, .3);
    }), obj(() => game.box(0xffedcc, 0, 0, 0, .96, .22, .69, .09))] : [obj(() => {
      game.cyl(game.dark, 0, 0, 0, .27, .11);
      game.twig(game.v(0, 0, 0), game.v(-.43, .2, -.23), .045, game.dark);
    }), obj(() => {
      game.box(c, 0, 0, 0, .69, .92, .07, .03);
      game.box(I, 0, 0, .05, .58, .78, .05);
      for (let j = 0; j < 4; j++) game.box(0x579481, 0, .22 - j * .126, .09, .43, .034, .023);
    })];
    let drops = [],
      suds = [],
      duck;
    if (bath) {
      for (let i = 0; i < 23; i++) {
        drops.push(obj(() => game.egg(0x62bcd8, 0, 0, 0, .049, .142, .049)));
        suds.push(obj(() => game.egg(i % 3 ? I : 0xd6f5ff, 0, 0, 0, .29, .28, .29)));
      }
      duck = obj(() => {
        game.egg(0xffc643, 0, 0, 0, .42, .31, .41);
        game.egg(0xffcf3e, 0, .19, .09, .27, .27, .27);
        game.egg(0xe78142, 0, .16, .23, .19, .08, .09);
        game.egg(game.dark, .08, .21, .19, .033, .033, .034);
      });
    }
    let last = game.purse.last20?.[id],
      k = p.variant = last == null ? Math.floor(Math.random() * 3) : (last + 1 + Math.floor(Math.random() * 2)) % 3;
    const ease = game.T.MathUtils.smoothstep;
    p.play = t => {
      let u = p.u = Math.min(1, t / game.E13.queue[0].seconds),
        step = ease(u, .03, .18) - ease(u, .88, .99),
        wave = Math.sin(t * 8),
        fun = ease(u, .35, .42) - ease(u, .54, .61);
      let h = bath ? .89 : 1.2;
      pet.position.set(1.82 * (1 - step), .11 + (h - .11) * step + .47 * Math.sin(Math.PI * step), 1.42 * (1 - step));
      pet.rotation.set(0, -.34 - .86 * (1 - step), 0);
      face.rotation.set(-.06 + .07 * wave, 0, 0);
      staff.rotation.x = .17 * step;
      arm.rotation.x = -.52 - step * (1.05 + .17 * wave);
      if (doggy) pet.getObjectByName('Curl').rotation.y = .88 * Math.sin(t * 6);
      tools.forEach(g => g.visible = false);
      if (!bath) {
        game.E13.summary = who + ' · ' + (u < .18 ? '走进诊室，跳上检查台' : u < .32 ? '站稳称重' : u < .54 ? ['听诊时乖乖歪了歪头', '有些紧张，医生轻声安抚', '好奇地闻闻听诊器'][k] : u < .72 ? '检查耳朵和爪子' : u < .88 ? '夏医生填写复查卡' : '检查结束，跳下检查台');
        face.rotation.z = fun * [.38, -.19, .2][k];
        face.rotation.x += fun * [0, .26, .55][k];
        tools[0].visible = u > .31 && u < .72;
        tools[0].position.set(-.45, u < .54 ? 1.79 : 2.43, .29);
        tools[0].rotation.x = 1;
        tools[1].visible = u > .71 && u < .94;
        tools[1].position.set(-1.15, 1.59, .36);
        tools[1].rotation.y = .37;
        return;
      }
      let pouring = u > .16 && u < .3 || u > .56 && u < .7,
        bubbles = ease(u, .27, .38) - ease(u, .565, .697),
        shake = ease(u, .67, .72) - ease(u, .76, .83);
      game.E13.summary = who + ' · ' + (u < .16 ? '进入美容室，跳进浴缸' : u < .3 ? '淋湿毛发' : u < .38 ? '搓出一层泡泡' : u < .56 ? ['鼻尖沾了泡泡，打了个喷嚏', '伸出爪子追小黄鸭', '听到水声，歪头甩了甩耳朵'][k] : u < .7 ? '把泡沫冲干净' : u < .76 ? '甩掉水珠' : u < .82 ? '用大毛巾吸干水分' : u < .9 ? '吹蓬松，梳顺毛发' : '洗好了，跳出浴缸');
      tools[0].visible = pouring;
      tools[0].position.set(-.28 + .29 * Math.sin(t * 4), 2.72, -.25 + .26 * wave);
      tools[1].visible = u > .3 && u < .56;
      tools[1].position.set(-.15 + .23 * wave, 1.8, -.17 + .23 * Math.cos(t * 7));
      tools[2].visible = u > .82 && u < .91;
      tools[2].position.set(-.91, 1.75 + .19 * wave, .29);
      tools[3].visible = u > .76 && u < .82;
      tools[3].position.set(0, 1.8 + .044 * wave, -.19 + .15 * wave);
      pet.rotation.z = shake * .17 * Math.sin(27 * t);
      face.rotation.y = shake * .47 * Math.sin(27 * t) + (k === 2 ? fun * .54 * wave : 0);
      face.rotation.x += k === 0 ? fun * .43 * Math.sin(t * 15) : k === 1 ? fun * .45 : 0;
      face.rotation.z = k === 2 ? fun * .28 : 0;
      let foot = pet.getObjectByName(doggy ? 'Shin0' : 'Paw0');
      foot.rotation.x = k === 1 ? -fun * 1.24 : 0;
      duck.visible = k === 1 && step > .91;
      duck.position.set(-.54 + .21 * wave, 1.14, .64);
      drops.forEach((g, i) => {
        let a = i * 2.4,
          f = (t * 2.9 + i * .341) % 1;
        g.visible = pouring || shake > .2;
        if (pouring) g.position.set(tools[0].position.x + Math.sin(a) * (.18 + .22 * f), 2.66 - 1.62 * f, tools[0].position.z + Math.cos(a) * .34);else g.position.set(Math.sin(a) * f * 1.52, 1.62 + .54 * Math.sin(Math.PI * f) - .68 * f, Math.cos(a) * f * 1.44);
        let b = suds[i];
        b.visible = bubbles > .01;
        b.scale.setScalar(bubbles * (.72 + i % 4 * .16));
        b.position.set(.46 * Math.sin(a), 1.27 + .44 * (i % 5) / 4 + .06 * Math.sin(i + t * 5), .48 * Math.cos(a) - .08);
        if (i === 0 && k === 0) b.position.set(-.26, 1.93, .76);
      });
    };
    p.play(0);
  }
  Object.assign(game, {
    clinic20
  });
  return function initialize() {
    game.tales20 = [['月湾船票', '月湾一日游', '岛上的路分成两条，想走哪一条？', '去花田找萤火虫', '去灯塔寄明信片', '萤火玻璃瓶', '灯塔邮戳', 18, 3, -19], ['蓝羽信封', '不见的包裹', '驿站的包裹被人抱走了。Lion 在安全的岗亭里想起两个线索。', '告诉警员蓝羽标记', '请快递员核对收件人', '蓝羽小徽章', '感谢信', 26, -72, 28.5], ['绯红铃铛', '花房的烟', '消防员已赶到花房。Lion 和居民在集合点，来喜发现还有小动物没到。', '把猫窝位置告诉消防员', '帮霖霖清点小动物', '勇气爪印', '团圆合影', 28, -62, -8]];
    game.places20 = [[-63, -23, '儿童乐园'], [-62, -8, '中心花园'], [2.5, -12, '湖畔'], [-76, 16, '南门'], [-128, -36, '西门']];
    game.m20 = game.purse.story ??= {
      guest: null,
      item: null,
      deck: [],
      collection: [],
      history: [],
      due: 0
    };
  };
}
