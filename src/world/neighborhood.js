export function registerWorldNeighborhood(game) {
  function outdoorPerson12(name, kind, x, z, id) {
    let g = game.people[id % 4].clone();
    g.getObjectByName('gear')?.removeFromParent();
    g.position.set(x, .08, z);
    g.rotation.set(0, id * .72, 0);
    g.visible = true;
    g.scale.setScalar(.88 + id % 3 * .06);
    for (let k of ['RLeg', 'LLeg']) g.getObjectByName(k + id % 4).rotation.x = 0;
    g.traverse(o => {
      if (o.material?.color && o.isMesh) {
        o.material = o.material.clone();
        if (['648ca7', 'f6a455'].includes(o.material.name)) o.material.color.setHex([0x567f89, 0x88995e, 0xbf826e][id % 3]);
      }
    });
    game.world.add(g);
    let fn = () => game.encounter12(name, kind);
    game.mark(name, x, 2.5, z, () => game.move(x + .8, z + .5, fn), 7);
    game.targets.push([g, x + .8, z + .5, fn]);
    let a = g.getObjectByName('Right' + id % 4),
      b = g.getObjectByName('Left' + id % 4);
    if (kind === 'angler') {
      let old = game.holder;
      game.holder = g;
      game.twig(game.v(.4, 1, .35), game.v(1.8, 2.1, .4), .032, 0x654532);
      game.twig(game.v(1.8, 2.1, .4), game.v(2, .06, .4), .009, 0xbec4b4);
      game.holder = old;
    }
    game.motions.push(() => {
      if (a) a.rotation.x = kind === 'angler' ? -1.1 + .1 * Math.sin(game.clock) : -.3 + .5 * Math.sin(game.clock * 2 + id);
      if (b) b.rotation.x = -.3 - .5 * Math.sin(game.clock * 2 + id);
    });
  }
  function neighborhood12() {
    const soil = [0x94b779, 0x83a86b, 0xb6aa72, 0xdde7de][game.season],
      water = [0x8cbecb, 0x71b1c2, 0x78a9c1, 0x486d9e][game.phase],
      road = 0xd6d3c7,
      pave = 0xe4d4b6;
    game.box(soil, -24, -.30, -10, 58, .54, 76);
    game.box(water, 32, -.44, -10, 54, .35, 76);
    // Continuous north-south waterfront and connected villa exit.
    game.box(0x9f754f, 2.5, -.14, -10, 5, .28, 58);
    for (let z = -38; z <= 18; z += .43) game.box([0xcda77a, 0xdcb88c, 0xc7a173][Math.floor(game.rand() * 3)], 2.5, .015, z, 4.94, .09, .417);
    game.box(road, -12.7, .005, 0, 25.4, .085, 3.6);
    game.box(road, -24.1, .015, 6.55, 3.5, .085, 12.9);
    game.box(pave, -28.6, .01, 12.55, 11.7, .09, 3.2);
    game.box(road, -17.4, .017, -12, 3.2, .085, 24);
    game.box(pave, -10, .022, -12, 15, .075, 1.8);
    game.box(pave, -10, .022, -24, 15, .075, 1.8);
    for (let z = -37; z <= 18; z += 2.4) {
      if (![-33, -9, 10].some(a => Math.abs(z - a) < 2.3)) {
        game.cyl(0x506b65, 5, .57, z, .092, 1.1);
        game.box(0x687b70, 5, .87, z, .085, .08, 2.43);
        game.box(0x8a9d8d, 5, .44, z, .04, .05, 2.43);
      }
      if (Math.round((z + 37) / 2.4) % 4 === 0) {
        game.cyl(0x566c62, .15, 1.26, z, .12, 2.5);
        game.egg(game.night ? 0xffc576 : 0xffebbb, .15, 2.57, z, .39, .31, .39);
        if (game.night) game.lightAt(.15, 2.5, z, 1.05);
      }
    }
    for (let j = 0; j < 190; j++) {
      let x = 5.35 + game.rand() * 23,
        z = -38 + game.rand() * 57;
      let o = game.box(j % 4 === 0 ? 0xb9d9d9 : 0x91c5cb, x, -.247, z, .4 + game.rand() * 2.4, .013, .03 + game.rand() * .05);
      o.castShadow = false;
    }
    // compact linked row villas and apartment silhouettes.
    function house(x, z, w, d, h, tower = false) {
      let c = tower ? 0xd7d3c6 : 0xe9dcc4;
      game.box(c, x, h / 2, z, w, h, d);
      game.box(tower ? 0x687e85 : 0x6a6965, x, h + .14, z, w + .45, .28, d + .45);
      for (let y = 1.25; y < h - .2; y += tower ? 1.6 : 2.05) {
        for (let i = -1; i <= 1; i++) {
          game.box(game.night && game.rand() < .65 ? 0xffcf81 : 0x68858b, x + i * w * .28, y, z + d / 2 + .035, w * .18, .85, .075);
          game.box(0x9b8773, x + i * w * .28, y - .51, z + d / 2 + .17, w * .23, .12, .34);
        }
        if (tower) game.box(0xbcb6a7, x, y - .75, z + d / 2 + .10, w, .13, .25);
      }
      if (!tower) {
        game.box(0x74634f, x, .86, z + d / 2 + .09, 1.05, 1.74, .14);
        game.box(0x715545, x, h + .37, z, w * .64, .23, d * .62);
        game.box(0xcbb99b, x, h + .53, z, w * .4, .12, d * .42);
      }
      game.block(x, z, w, d);
    }
    for (let i = 0; i < 4; i++) house(-36 + i * 4.3, 6, 4.35, 8, 5.7, false);
    // home front faces south, opens to the south path.
    let homeX = -31;
    game.box(0x98765c, homeX, .04, 11.15, 4, .10, 2);
    game.box(0x946b49, homeX, 1, 10.3, .95, 2, .14);
    game.box(0xe2c291, homeX, 2.08, 10.3, 1.6, .17, .28);
    game.mark('Lion 的家', homeX, 2.7, 10.6, () => game.move(homeX, 11, () => game.go(0, 9.91, 15.6)), 10);
    for (let j = 0; j < 3; j++) house(-36 + j * 4.7, -7, 4.8, 7.8, 5.3, false);
    for (let j = 0; j < 3; j++) house(-37 + j * 5.1, -18, 5.2, 7.5, 5.6, false);
    for (let [x, z, h] of [[-36, -32, 17], [-29, -33, 21], [-21, -34, 14], [-13, -35, 19], [-4, -36, 16]]) house(x, z, 4.7, 5, h, true);
    // Two basketball courts north, football pitch and evening exercise.
    function court(x, z, n) {
      game.box(0x65968e, x, .045, z, 10, .11, 8.6);
      game.box(0xc77b65, x, .107, z, 9.6, .018, 8.2);
      game.box(0x78a5a1, x, .12, z, 3.2, .015, 8.1);
      for (let X of [x - 4.75, x + 4.75]) game.box(game.white, X, .135, z, .07, .02, 8.14);
      for (let Z of [z - 4.04, z + 4.04]) game.box(game.white, x, .135, Z, 9.55, .02, .07);
      game.box(game.white, x, .14, z, .07, .02, 8.12);
      game.hoop(game.white, x, .145, z, .93, .032);
      for (let d of [-1, 1]) {
        game.cyl(0x626e73, x + d * 4.15, 1.43, z, .135, 2.85);
        game.box(game.white, x + d * 3.96, 2.71, z, .12, .88, 1.64);
        game.box(0x5d7881, x + d * 3.88, 2.57, z, .035, .41, .78);
        game.hoop(0xe27c41, x + d * 3.53, 2.39, z, .34, .045);
        for (let i = 0; i < 8; i++) {
          let a = i * Math.PI / 4;
          game.twig(game.v(x + d * 3.53 + Math.sin(a) * .31, 2.36, z + Math.cos(a) * .31), game.v(x + d * 3.53 + Math.sin(a) * .20, 2.04, z + Math.cos(a) * .2), .018, game.white);
        }
      }
      game.item('篮球场 ' + n, x, 2.8, z, game.shot12, () => {
        game.egg(0xeb9141, x, .27, z + .8, .45, .45, .45);
      }, x, z + 1, 11);
    }
    court(-7, -18, 'A');
    court(-7, -29, 'B');
    game.box(0x679a65, -24, .055, -25, 12.3, .12, 8.8);
    for (let d of [-1, 1]) {
      game.box(game.white, -24 + d * 6, .13, -25, .07, .026, 8.65);
      game.box(game.white, -24, .13, -25 + d * 4.25, 12.1, .026, .07);
    }
    game.box(game.white, -24, .14, -25, .08, .026, 8.5);
    game.hoop(game.white, -24, .15, -25, 1.1, .032);
    for (let d of [-1, 1]) {
      let X = -24 + d * 5.6;
      for (let z of [-26.5, -23.5]) game.cyl(game.white, X, .86, z, .08, 1.7);
      game.twig(game.v(X, 1.7, -26.5), game.v(X, 1.7, -23.5), .08, game.white);
      for (let i = 0; i < 8; i++) game.twig(game.v(X, 1.7, -26.5 + i * .43), game.v(X + d * .9, .04, -26.5 + i * .43), .019, 0xe5e6d8);
    }
    game.item('足球场 · 运动', -24, 1, -25, () => game.show('足球场', game.night ? '邻里晚间活动正在这里进行。' : '草坪上有人散步和踢球。', [['一起运动', () => {
      game.memory12('足球场', '在绿茵场活动。', 0);
      game.effect('跑了一小圈。', 'mood', 12);
    }], ['坐一会儿', () => game.effect('听听树叶沙沙响。', 'mood', 7)]]), () => {}, -23, -25, 11);
    // rental nook
    game.box(pave, -4, .035, 13, 5.8, .08, 6);
    game.box(0xb8b0a0, -4, 1.37, 15.5, 4.6, 2.7, 1.5);
    game.box(0x407a76, -4, 2.82, 15.3, 5, .18, 2.25);
    for (let i = 0; i < 3; i++) {
      let x = -5.8 + i * 1.65,
        z = 12.6;
      for (let j of [-1, 1]) {
        let w = game.hoop(0x47534f, x + j * .48, .42, z, .37, .07);
        w.rotation.x = 0;
      }
      game.twig(game.v(x - .48, .42, z), game.v(x + .19, 1.03, z), .09, 0x729e93);
      game.twig(game.v(x + .19, 1.03, z), game.v(x + .48, .42, z), .09, 0x729e93);
      game.twig(game.v(x - .48, .42, z), game.v(x + .48, .42, z), .07, 0xe3bb6a);
      game.box(0x55483b, x - .13, 1.04, z, .39, .08, .17);
      game.twig(game.v(x + .39, .8, z), game.v(x + .39, 1.22, z), .06, 0x6c7771);
    }
    game.mark('租车小站', -4, 2.95, 14, game.rental12, 9);
    game.item('租车 / 还车', -4, .9, 12, game.rental12, () => {}, -4, 11.5, 7);
    // Trees and flowering shrubs around the perimeter, leaving roads clear.
    let trees = [[-38, 14], [-34, 16], [-19, 11], [-13, 10], [-9, 6], [-19, -5], [-15, -6], [-10, -6], [-4, -6], [-2, 5], [-3, -12], [-14, -17], [-14, -29], [-32, -25], [-31, -11], [-23, -13], [-20, -19], [-37, -25], [-39, -5], [-4, -21], [-2, -33], [-28, 16], [-19, 4], [-13, 4]];
    trees.forEach(([x, z], i) => {
      let h = 2.9 + game.rand() * 1.5;
      game.cyl(0x765943, x, h * .31, z, .38, h * .62);
      for (let k = 0; k < 5; k++) {
        let a = k * 2.4;
        game.egg([0x548b55, 0x80ac64, 0xc7ab63, 0x99b9a2][game.season], x + .75 * Math.sin(a), h - .55 + game.rand() * .56, z + .7 * Math.cos(a), 2.25, 1.8, 2.1);
      }
      for (let j = 0; j < 5; j++) {
        let a = j * 1.26;
        game.egg(0x789e65, x + 1.15 * Math.sin(a), .29, z + 1.1 * Math.cos(a), .88, .61, .83);
        game.egg([0xffb9b8, 0xf1cd70, 0xd59b5c, 0xf0e9d4][game.season], x + 1.15 * Math.sin(a), .57, z + 1.1 * Math.cos(a), .27, .23, .27);
      }
      game.block(x, z, .42, .42);
    });
    // Small landscaped square and seats.
    game.box(pave, -16, .035, 3, 5, .09, 4.8);
    game.cyl(0xa49e91, -16, .32, 3, 1.7, .64);
    game.cyl(0x79bec1, -16, .651, 3, 1.46, .035);
    game.cyl(0xa3a698, -16, .87, 3, .15, .43);
    game.egg(0x9cd7dc, -16, 1.08, 3, .28, .38, .28);
    for (let i = 0; i < 6; i++) {
      let z = -32 + i * 8;
      game.box(0xbe9365, -.65, .5, z, 1.5, .12, .47);
      game.box(0xb58d62, -.65, .88, z - .22, 1.5, .45, .10);
      for (let j of [-1, 1]) game.box(0x676e63, -.65 + j * .62, .23, z, .1, .46, .32);
    }
    for (let [name, x, z] of game.spots12.filter(s => s[0].includes('钓点'))) game.item(name, x, .9, z, game.fish12, () => {
      game.cyl(0x91664a, x - .3, .23, z, .43, .45);
      game.twig(game.v(x - .25, .4, z), game.v(x + 1.26, 1.28, z), .035, 0x72593f);
    }, x - .45, z, 10);
    // Time-dependent fauna and passersby.
    let hr = game.nowMin() / 60;
    let cats = hr < 10 ? [['小橘', 0xf3a953, -19, -5], ['斑斑', 0x818b9b, -34, 13]] : hr < 18 ? [['小橘', 0xf3a953, -19, -5], ['团团', 0xd9c7aa, -12, 4], ['小灰', 0x7c8897, -3, -12]] : [['小黑', 0x50545e, -19, -5], ['小灰', 0x7c8897, -30, 13], ['斑斑', 0x818b9b, -3, 5]];
    cats.forEach((a, i) => game.stray12(...a, i));
    for (let i = 0; i < (game.night ? 2 : 7); i++) {
      let g = game.holder = game.group(),
        x = -23 + i * 3.5,
        z = -5 - i * 2.1;
      game.egg(0x687a82, 0, 0, 0, .38, .24, .24);
      game.egg(0x8e9da2, .12, .16, 0, .22, .23, .22);
      game.egg(0xd6a650, .27, .13, 0, .12, .07, .09);
      let wing = game.egg(0x506c7b, 0, 0, .19, .34, .08, .38),
        other = game.egg(0x506c7b, 0, 0, -.19, .34, .08, .38);
      game.holder = game.world;
      game.motions.push(() => {
        let t = game.clock * .3 + i;
        g.position.set(x + Math.sin(t) * 2, 2.8 + Math.sin(t * 1.9) * .6, z + Math.cos(t) * 2);
        wing.rotation.x = Math.sin(game.clock * 8 + i) * .6;
        other.rotation.x = -wing.rotation.x;
      });
    }
    outdoorPerson12('钓友老周', 'angler', 3.65, -10, 0);
    outdoorPerson12('北湾钓友', 'angler', 3.65, -31, 1);
    if (!game.night) {
      outdoorPerson12('球友阿杰', 'player', -8, -17, 2);
      outdoorPerson12('散步的邻居', 'runner', -11, 1, 3);
    } else {
      outdoorPerson12('跳舞的阿姨', 'aunt', -23, -24, 1);
      outdoorPerson12('舞友张阿姨', 'aunt', -25, -24, 3);
      outdoorPerson12('锻炼的邻居', 'runner', -21, -26, 2);
      outdoorPerson12('晚间钓友', 'angler', 3.6, 9, 0);
    }
    game.mark('小区地图', 2.3, 2, 0, game.atlas12, 10);
  }
  Object.assign(game, {
    outdoorPerson12,
    neighborhood12
  });
  return function initialize() {
    game.routines[1].forEach(a => {
      if (a[3] === 4) {
        a[4] = -23;
        a[5] = -24;
      }
    });
    game.routines[1].push([1145, '湖边晚间散步', '足球场', 4, -22, -24, .2, 'dance'], [1165, '收拾餐桌', '餐厅', 2, -1, -1.14, -1.85, 'dust']);
    game.routines[1].sort((a, b) => a[0] - b[0]);
    game.routines[2].forEach(a => {
      if (a[1] === '和霖霖聊天') {
        a[4] = -16;
        a[5] = 3;
      }
      if (a[1] === '院里打球') {
        a.splice(1, 7, '湖边打篮球', '北篮球场', 4, -8, -18, .32, 'ball');
      }
    });
    game.routines[2].push([885, '到湖边钓鱼', '树荫钓点', 4, 3.2, -9, 1.57, 'fish']);
    game.routines[2].sort((a, b) => a[0] - b[0]);
    game.routines[4] = [[0, '休息', '邻居家', -1], [420, '遛来喜', '邻里小广场', 4, -16, 3, .2, 'walk'], [540, '散步结束', '邻居家', -1], [1020, '湖边散步', '湖畔步道', 4, 2.2, -5, .2, 'walk'], [1200, '回家', '邻居家', -1]];
    game.notes14 = {
      ball: '姐姐抛球，Lion 追球送回',
      fish: '看漂提竿，脱钩验饵，记录鱼种和长度',
      tennis: '和小波追球对打，结伴回家喝水',
      cycle: '沿湖骑行，还车后回家喝水',
      shop: '林阿姨称菜装篮，回家洗菜，妈妈下厨',
      nap: '回到猫窝，蜷起身子休息',
      walk: '沿栈道散步，回来喝水',
      eat: '到电视柜旁的喂食器吃饭',
      dad: '爸爸摇逗猫棒，Lion 跳起来抓',
      mom: '妈妈蹲下招手，Lion 蹭蹭她的手',
      garden: '穿过院门和连廊，到鱼池看锦鲤'
    };
    game.purse = game.data.town19 ??= {
      cash: 60,
      owned: [0],
      wear: 0,
      fish: [],
      plots: [null, null, null],
      veg: [0, 0, 0],
      log: [],
      first: {},
      check: {},
      bath: {},
      food: [0, 0],
      fed: 0
    };
    game.suits19 = [['原来的我', 0, 0xfff9ed], ['草莓兔', 25, 0xe78193], ['海盐水手', 32, 0x357caa], ['森林小巫师', 42, 0x665197], ['南瓜小熊', 38, 0xe58431], ['蜜蜂邮差', 48, 0xeab538], ['星际旅行家', 65, 0x658b9b], ['湖畔小王子', 75, 0xb53c45]];
    game.seeds19 = [['小白菜', 2, 3, 6, 0x83b748], ['番茄', 4, 6, 10, 0xeb6641], ['金南瓜', 6, 10, 15, 0xed992f]];
    game.world19 = {};
    game.result19 = '';
    game.bonus19 = 0;
    game.glow20 = new game.T.MeshStandardMaterial({
      color: game.white,
      emissive: 0xffb454,
      emissiveIntensity: .94
    });
    game.mist20 = new game.T.MeshStandardMaterial({
      transparent: true,
      opacity: .13,
      depthWrite: false,
      emissive: 0xffb851
    });
  };
}
