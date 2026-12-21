export function registerStorefront(game) {
  function doors7() {
    for (let [id, s] of Object.entries(game.shops7)) {
      let x = s.x,
        z = id === 'store19' || id === 'sell19' ? 30.66 : 30.52;
      let g = game.makeObj13(() => {
        game.box(0x4d3a2e, x, 1.25, z - .02, 1.7, 2.5, .12);
        for (let k of [-1, 1]) {
          game.box(0xc9e6ea, x + k * .39, 1.2, z - .08, .7, 2.2, .05);
          game.box(0x3e2f25, x + k * .39, 1.2, z - .1, .05, 2.2, .06);
          game.cyl(game.gold, x + k * .12, 1.15, z - .16, .05, .5);
        }
        game.box(0x3e2f25, x, 2.42, z - .1, 1.74, .08, .07);
        game.box(s.c, x, .04, z - .75, 1.6, .05, .9, .04);
        game.box(0xfff3d9, x, .07, z - .75, 1.1, .02, .5);
        game.box(0xfff8e8, x + 1.25, 1.55, z - .12, .62, .3, .04, .03);
        game.box(s.c, x + 1.25, 1.55, z - .15, .5, .18, .02);
      });
      game.batch(g);
      game.targets.push([g, x, 30.15, () => game.goShop7(id)]);
    }
    game.motions.push(() => {
      if (game.level !== 4) return;
      let p = game.cat.position,
        near = null;
      for (let [id, s] of Object.entries(game.shops7)) if (Math.abs(p.x - s.x) < .95 && p.z > 29.85 && p.z < 31) near = id;
      let far = Object.values(game.shops7).every(s => Math.hypot(p.x - s.x, p.z - 30.2) > 1.7);
      if (far) game.arm7 = true;
      if (game.opts.doors && near && game.arm7 && !game.E13.running && !game.dialog.open) game.enter7(near);
    });
  }
  function goShop7(id) {
    if (game.E13.running) return game.speak('活动进行中，结束后再进店逛逛');
    if (game.level === 7) return;
    if (game.level !== 4) return game.speak('先出门到小区南门街');
    let s = game.shops7[id];
    game.arm7 = true;
    game.speak('去' + s.name, 2);
    game.move(s.x, 30.2, () => {
      if (game.level === 4 && Math.abs(game.cat.position.x - s.x) < 1.2 && game.cat.position.z > 29.6) game.enter7(id);
    });
  }
  function enter7(id) {
    if (game.level !== 4 && game.level !== 7) return;
    let s = game.shops7[id];
    if(game.level===4)game.streetCamera=[game.rot,game.tilt,game.zoom,game.manualView]
    game.shop7 = id;
    game.labels7 = game.hideLabels;
    game.go(7, 0, 3.6);
    game.cat.rotation.y = Math.PI;
    game.rot = 0;
    game.tilt = .92;game.focus.set(0,.55,1.66);
    game.zoom = 1;game.preferredView()
    game.hideLabels = false;
    game.$('#where').dataset.t = '';
    game.$('#where').innerHTML = '<span style="color:#df8042">' + game.icon('map') + '</span> 南门街 · ' + s.name + '<small>店内</small>';
    game.$('#hint').textContent = '点击货架和柜台互动　·　走出门口回到街上';
    game.speak((id === 'store19' ? '桃桃' : s.keeper) + '：欢迎光临' + s.name + '！', 2.6);
    game.ding(880);
  }
  function leave7(then) {
    if(game.shop7==="cottage19")return game.out19(then)
    if(game.inQuay13())return game.leaveQuay13(then)
    if(game.isTrip9())return game.return9(then)
    if(game.visiting()||game.inCare8())return game.exitHouse(then)
    let s = game.shops7[game.shop7];
    if (!s) return then?.();
    game.shop7 = null;
    game.arm7 = false;
    game.keeper7 = null;
    game.hideLabels = game.labels7;
    game.go(4, s.x, 28.9);
    if(game.streetCamera&&!game.opts.view)[game.rot,game.tilt,game.zoom,game.manualView]=game.streetCamera
    game.cat.rotation.y = Math.PI;
    game.preferredView()
    then?.();
  }
  function counter7() {
    let s = game.shops7[game.shop7],
      id = game.shop7;
    if (game.E13.running) return;
    if (id === 'store19') return game.show(s.keeper, '余额 ' + game.purse.cash + ' 金币。罐头和冻干在右边货架，新衣在左边衣架，买好了在镜子前换上。', [['选购零食与新衣', () => game.closet19(true)], ['聊聊天', () => {
      game.memory12(s.keeper, '在店里聊了聊新到的衣服');
      game.effect('桃桃说：草莓兔今天卖得最好哦！', 'mood', 4);
    }], ['逛逛', () => {}]]);
    if (id === 'sell19') {
      const n = game.purse.fish.length
      return game.show(s.keeper, n ? '鱼篓里有 ' + n + ' 尾鱼，一共能卖 ' + game.fishVal19() + ' 金币。' : '今天想钓什么？鲜虾刚到，蚯蚓照旧免费。', [
        ['小王渔具 · 买饵问鱼情', game.openTackle23],
        ...(n ? [['全部卖给小王', () => game.act7('sell19')], ['先不卖', () => {}]] :
          [['去湖边钓鱼', () => game.leave7(() => game.quick13('fish'))]]),
        ['看看水箱', () => game.speak('白鲢、鲫鱼、餐条、翘嘴，都在水箱里游呢。')]
      ])
    }
    let [title,, desc] = game.errands17[id];
    game.show(s.keeper, desc, [['选购礼物 · 购物车', () => game.openMarket()], [title, () => game.act7(id)], ['加入活动清单', () => {
      game.E13.queue.push({
        id,
        seconds: 15
      });
      game.persist13();
      game.drawQueue13();
      game.speak('已加入活动清单');
    }], ['逛逛', () => {}]]);
  }
  function act7(id) {
    if (!game.E13.running) {
      game.stop13();
      game.E13.queue.unshift({
        id,
        seconds: 15
      });
      game.persist13();
      game.pins.forEach(p => p.el.hidden = true);
      game.auto10 = false;
      game.E13.running = true;
      game.E13.paused = false;
      game.cat.rotation.order = 'YXZ';
      game.E13.index = 0;
      game.hud10();
    }
    if (id === 'sell19' && !game.purse.fish.length) {
      game.finish13(true);
      return;
    }
    game.E13.stage = 'travel';
    game.E13.summary = '走到柜台前';
    game.update13();
    game.move13(-2.4, -1.15, () => {
      let k = game.keeper7,
        goods = game.errands17[id][6] != null,
        gift = goods ? game.gift17(id) : null;
      let p = game.E13.props = {
        type: 'district',
        id,
        gift,
        npc: k,
        u: 0,
        remove: gift ? [gift] : []
      };
      game.E13.stage = 'action';
      game.E13.elapsed = 0;
      game.E13.lastWall = performance.now();
      game.zoom = .72;
      game.rot = .25;
      game.tilt = .72;
      let lines = {
        store19: ['和桃桃打招呼', '看看零食与新衣', '桃桃打开货架清单'],
        sell19: ['把鱼篓放上秤', '小王核对种类和长度', '收好卖鱼的金币'],
        parcel: ['报出取件码', '小哥在货架上找包裹', '核对包裹，交给 Lion'],
        fruit: ['挑三个橙子', '阿姨把橙子放上秤', '装好果篮，接稳啦'],
        aid: ['递上家庭用品清单', '店员取出创可贴', '核对好包装，带回家'],
        bread: ['挑两根刚烤好的面包', '面包师装进纸袋', '带给小波当早餐']
      }[id];
      let bag = id === 'sell19' ? game.makeObj13(() => {
        game.box(0x468ea6, 0, 0, 0, .7, .4, .45, .045);
        for (let j = -1; j <= 1; j++) game.egg(0x9fcad2, j * .2, .22, 0, .2, .2, .34);
      }) : null;
      if (bag) p.remove.push(bag);
      p.play = t => {
        let u = p.u = Math.min(1, t / game.E13.queue[0].seconds),
          s = game.T.MathUtils.smoothstep,
          a = s(u, .14, .55),
          b = s(u, .65, .94);
        game.E13.summary = lines[u < .26 ? 0 : u < .72 ? 1 : 2];
        game.cat.rotation.y = Math.PI;
        game.head.rotation.x = -.1 + .21 * Math.sin(t * 4);
        if (k) {
          k.o.rotation.y = -.5 * Math.sin(Math.PI * a);
          k.arm.rotation.x = -.56 - 1.07 * Math.sin(Math.PI * u);
          k.other.rotation.x = -.49 - .64 * Math.sin(Math.PI * u);
        }
        if (gift) {
          gift.visible = u > .13;
          gift.position.set(-2.4 + .9 * (1 - a), 1.25 + .36 * Math.sin(Math.PI * a) + .3 * Math.sin(Math.PI * b) - .55 * b, -2.3 + 1.05 * b);
        }
        if (bag) bag.position.set(-2.4 - .6 * a, 1.25 + .3 * Math.sin(Math.PI * a), -1.6 - .6 * a);
      };
      p.play(0);
      game.update13();
    });
  }
  function shopRoom7() {
    if(game.shop7==="cottage19")return game.cottage19()
    if(game.inQuay13())return game.buildQuay13(+game.shop7.slice(-1))
    if(game.shop7==='park')return game.buildPark9()
    if(game.shop7==='drive')return game.buildDrive9()
    if(game.shop7==='bath')return game.buildBath9()
    if(game.inCare8())return game.buildCare8()
    if(game.visiting())return game.buildApartment()
    if(game.shop7==='mall')return game.buildMall()
    let s = game.shops7[game.shop7] || game.shops7.store19,
      c = s.c,
      th = s.theme,
      wallC = s.wall,
      trim = 0x8a6446;
    game.sun.intensity *= .5;
    let sky = game.scene.children.find(o => o.isHemisphereLight);
    sky.intensity = Math.max(sky.intensity, 1.75);
    sky.color.setHex(0xfff4e6);
    sky.groundColor.setHex(0xffe2c8);
    for (let [x, y, z, p] of [[0, 3.2, -.6, 4.2], [-3, 2.9, -2.4, 2.2], [3.2, 2.9, 1.4, 2]]) {
      let l = new game.T.PointLight(game.phase === 3 ? 0xffd9a6 : 0xfff1dc, p, 13, 1.3);
      l.position.set(x, y, z);
      game.world.add(l);
    }
    // street outside the door
    game.box(0xd4c9b1, 0, -.06, 8, 30, .1, 7.4);
    game.box(0x90999a, 0, -.07, 14, 30, .1, 5);
    game.box(0xe4ddca, 0, -.03, 10.6, 30, .08, .3);
    for (let x of [-7, 7]) {
      game.cyl(0x364d50, x, 1.8, 8.4, .1, 3.6);
      game.egg(0xffedab, x, 3.6, 8.4, .4, .32, .4);
    }
    // floor
    game.box(0x9b7a5c, 0, -.13, 0, 12.5, .24, 9.4);
    for (let i = 0; i < 12; i++) for (let j = 0; j < 9; j++) game.box(s.floor[(i + j) % 2], i - 5.5, .002, j - 4, .985, .03, .985);
    game.box(s.c, 0, .03, 3.1, 2.4, .04, 1.3, .04);
    // walls: back, left and right become see-through cutaways depending on the camera side
    let walls = [];
    function wallGroup(fn, test) {
      let g = game.makeObj13(fn);
      walls.push([g, test]);
      return g;
    }
    const wainscot = th === 'fish' || th === 'aid' ? 0xd8ebe8 : th === 'parcel' ? 0xc9d2d8 : 0xd9b68d;
    wallGroup(() => {
      game.box(wallC, 0, 1.7, -4.62, 12.5, 3.4, .24);
      game.box(wainscot, 0, .55, -4.48, 12.4, 1.1, .04);
      game.box(trim, 0, 1.12, -4.46, 12.4, .07, .06);
      game.box(trim, 0, .07, -4.46, 12.4, .14, .06);
      game.box(trim, 0, 3.36, -4.48, 12.5, .1, .1);
      game.box(c, 0, 3.02, -4.47, 4.6, .44, .06, .05);
      for (let j = 0; j < 5; j++) game.box(0xfff5e2, -1.6 + j * .8, 3.02, -4.43, .5, .2, .02);
    }, () => Math.cos(game.rot) < -.25);
    for (let k of [-1, 1]) wallGroup(() => {
      game.box(wallC, 6.12 * k, 1.7, 0, .24, 3.4, 9.48);
      game.box(wainscot, 5.98 * k, .55, 0, .04, 1.1, 9.3);
      game.box(trim, 5.96 * k, 1.12, 0, .06, .07, 9.3);
      game.box(trim, 5.96 * k, .07, 0, .06, .14, 9.3);
      game.box(trim, 5.98 * k, 3.36, 0, .1, .1, 9.4);
      for (let z of [-2.2, 1.2]) {
        game.box(0x7a5b44, 6.0 * k, 2.15, z, .08, 1.3, 1.6);
        game.box(0xbfe2ea, 5.96 * k, 2.15, z, .04, 1.14, 1.44);
        game.box(0xfff6e6, 5.94 * k, 2.15, z, .03, 1.14, .05);
        game.box(0xfff6e6, 5.94 * k, 2.15, z, .03, .05, 1.44);
      }
    }, k < 0 ? () => Math.sin(game.rot) < -.25 : () => Math.sin(game.rot) > .25);
    // low front wall with the doorway
    for (let k of [-1, 1]) {
      game.box(wallC, k * 3.55, .42, 4.62, 5.1, .84, .24);
      game.box(trim, k * 3.55, .86, 4.62, 5.2, .08, .32);
      game.box(trim, k * 1.02, 1.3, 4.62, .18, 2.6, .3);
      game.cyl(0x7a5b44, k * 3.6, .98, 4.62, .42, .22);
      for (let j = 0; j < 5; j++) game.egg([0xf28b82, 0xffd36e, 0xffffff, 0xd98bc8, 0x9ad07c][(j + k + 5) % 5], k * 3.6 + .13 * Math.sin(j * 1.3), 1.16, 4.62 + .12 * Math.cos(j * 1.3), .14, .12, .14);
    }
    game.box(c, 0, 2.62, 4.62, 2.24, .22, .3);
    game.box(0x4d3a2e, 0, .03, 4.62, 1.86, .05, .32);
    game.block(-3.55, 4.62, 5.1, .24);
    game.block(3.55, 4.62, 5.1, .24);
    // counter + register + keeper
    let co = th === 'fish' ? 0xeaf4f4 : th === 'aid' ? 0xffffff : th === 'parcel' ? 0xdfe5ea : 0xc9915d;
    game.box(co, -2.4, .52, -2.2, 3.6, 1.04, .95, .05);
    game.box(c, -2.4, .62, -1.715, 3.62, .3, .04);
    game.box(0xf6e7cd, -2.4, 1.07, -2.2, 3.8, .08, 1.1, .03);
    game.box(0x3c4448, -1.1, 1.24, -2.35, .48, .3, .38, .04);
    game.box(0x9ad6c9, -1.1, 1.36, -2.2, .36, .14, .04);
    game.box(0xffd36e, -1.1, 1.42, -2.46, .3, .05, .1);
    game.block(-2.4, -2.2, 3.6, .95);
    let o = game.resident15(s.i, .92, {
      '648ca7': c,
      ef9266: c,
      efb63f: c,
      e78795: c,
      ...(game.shop7 === 'store19' ? {
        ef9266: 0xe2faf8
      } : {})
    });
    o.position.set(-2.4, .09, -3.25);
    let arm = o.getObjectByName('Right' + s.i),
      other = o.getObjectByName('Left' + s.i);
    game.makeObj13(() => {
      game.box(th === 'bread' || th === 'fish' ? 0xffffff : c, 0, 1.02, .29, .62, .72, .05, .02);
      game.box(0xfff4dc, 0, 1.2, .32, .3, .12, .02);
    }, o);
    let kp = game.keeper7 = {
      o,
      arm,
      other,
      i: s.i,
      x: -2.4,
      z: -3.25
    };
    game.targets.push([o, -2.4, -1.15, game.counter7]);
    game.block(-2.4, -3.3, .9, .7);
    game.motions.push(() => {
      if (game.E13.props?.npc === kp) return;
      let a = Math.atan2(game.cat.position.x - o.position.x, game.cat.position.z - o.position.z);
      o.rotation.y = game.T.MathUtils.clamp(a, -1.1, 1.1);
      arm.rotation.x = -.4 + .18 * Math.sin(game.clock * 2.2);
      other.rotation.x = -.32;
      o.rotation.x = 0;
    });
    game.mark(s.keeper + ' · 柜台', -2.4, 2.45, -2.2, () => game.move(-2.4, -1.15, game.counter7), 9);
    // pendant lights
    for (let x of [-3, 0, 3]) {
      game.cyl(0x3c3530, x, 3.1, -.4, .02, .6);
      game.mesh(game.geo.c32 ??= new game.T.ConeGeometry(.5, 1, 32), c, x, 2.72, -.4, .52, .3, .52);
      game.light20(game.egg(0xfff2c4, x, 2.56, -.4, .2, .12, .2));
    }
    // plants in corners
    for (let [x, z] of [[-5.4, 3.7], [5.4, 3.7]]) {
      game.cyl(0xd9c3a3, x, .3, z, .55, .6);
      for (let j = 0; j < 6; j++) game.egg(j % 2 ? 0x5f9a5a : 0x76b06a, x + .22 * Math.sin(j * 1.1), .85 + j * .12, z + .22 * Math.cos(j * 1.1), .42, .46, .42);
      game.block(x, z, .55, .55);
    }
    // ---- themed fixtures ----
    const spot = (label, x, y, z, tx, tz, fn, g) => {
      if (g) game.targets.push([g, tx, tz, fn]);
      game.mark(label, x, y, z, () => game.move(tx, tz, fn), 9);
    };
    const shelf = (x, z, len, along, h, col, fill) => game.makeObj13(() => {
      let n = Math.round(h / .62),
        W = along === 'z' ? .62 : len,
        D = along === 'z' ? len : .62;
      for (let k of [-1, 1]) game.box(col, x + (along === 'z' ? 0 : k * len / 2), h / 2, z + (along === 'z' ? k * len / 2 : 0), along === 'z' ? .62 : .07, h, along === 'z' ? .07 : .62);
      game.box(col, x + (along === 'z' ? .28 : 0) * (x > 0 ? 1 : -1), h / 2, z + (along === 'z' ? 0 : -.28), along === 'z' ? .05 : len, h, along === 'z' ? len : .05);
      for (let j = 0; j <= n; j++) {
        game.box(col, x, .1 + j * (h - .2) / n, z, W, .05, D);
        if (j < n) fill(j, .13 + j * (h - .2) / n);
      }
    });
    if (th === 'pet') {
      let food = shelf(2.7, -4.1, 4.6, 'x', 2.3, 0xf3dcc0, (j, y) => {
        for (let q = 0; q < 8; q++) {
          let x = .75 + q * .55;
          if (j % 2) game.box([0xf3a35d, 0x6fb2a6, 0xe57f86, 0xf1c75c][(q + j) % 4], x, y + .24, -4.05, .38, .42, .3, .06);else for (let r of [-.08, .12]) game.cyl([0xf49a50, 0x7cc4b8, 0xffd36e][(q + j) % 3], x + r, y + .12, -4.1 + r, .18, .22);
        }
      });
      spot('罐头冻干货架', 2.7, 2.75, -4, 2.7, -3, () => game.closet19(true), food);
      game.block(2.7, -4.1, 4.6, .62);
      let tree = game.makeObj13(() => {
        game.box(0xc59b74, 0, .08, 0, 1.3, .14, 1.1, .05);
        for (let [x, z, h] of [[-.35, -.15, 1.7], [.35, .15, 2.4]]) game.cyl(0xd9b98a, x, h / 2, z, .2, h);
        for (let [x, z, y, w] of [[0, 0, .95, 1.1], [.3, .1, 1.75, .8], [-.3, -.2, 1.75, .6], [.35, .15, 2.45, .9]]) {
          game.box(0xc59b74, x, y, z, w, .1, w * .9, .04);
          game.box(c, x, y + .07, z, w * .86, .06, w * .78, .03);
        }
        game.cyl(0x6a4a33, -.5, 1.45, .15, .012, .55);
        game.egg(0xff8e87, -.5, 1.12, .15, .16, .16, .16);
      });
      tree.position.set(5.1, 0, -.9);
      spot('猫爬架', 5.1, 2.9, -.9, 3.95, -.9, () => {
        game.cat.rotation.y = Math.PI / 2;
        game.effect('在猫爬架上蹭了蹭爪子，舒服！', 'mood', 5);
      }, tree);
      game.block(5.1, -.9, 1.3, 1.1);
      let toys = game.makeObj13(() => {
        game.cyl(0xf1d4ae, 1.4, .75, .5, 1.7, .08);
        game.cyl(0xc59b74, 1.4, .37, .5, .22, .72);
        game.cyl(0xc59b74, 1.4, .04, .5, .9, .06);
        for (let j = 0; j < 7; j++) {
          let a = j * .9,
            r = .45 + .2 * (j % 2);
          game.egg([0xff8e87, 0x7cc4b8, 0xffd36e, 0x9b88e4][j % 4], 1.4 + r * Math.sin(a), .88, .5 + r * Math.cos(a), .18, .18, .18);
        }
        game.egg(0x7cc4b8, 1.3, .9, .4, .36, .16, .18);
        game.mesh(game.cap16, 0x7cc4b8, 1.08, .9, .4, .14, .2, .14, 1.57);
      });
      spot('玩具台', 1.4, 1.7, .5, 1.4, 1.55, () => game.effect('拨了拨小鱼玩具，叮铃铃！', 'mood', 3), toys);
      game.block(1.4, .5, 1.7, 1.7);
      let rack = game.makeObj13(() => {
        for (let z of [-.1, 3]) game.cyl(0x6a6560, -5.3, .95, z, .06, 1.9);
        game.cyl(0x6a6560, -5.3, 1.86, 1.45, .05, 3.2).rotation.x = 1.5708;
        game.suits19.forEach(([n,, col], j) => {
          if (!j) return;
          let z = -.05 + j * .42;
          game.cyl(0x6a6560, -5.3, 1.8, z, .01, .12);
          game.box(col, -5.3, 1.45, z, .07, .62, .36, .03);
          game.box(0xfff2d4, -5.3, 1.72, z, .08, .06, .3);
        });
        game.box(0xc59b74, -5.3, .06, 1.45, .7, .1, 3.4);
      });
      spot('新衣衣架', -5.1, 2.3, 1.45, -4.3, 1.45, () => game.closet19(true), rack);
      game.block(-5.3, 1.45, .6, 3.3);
      let mirror = game.makeObj13(() => {
        game.box(0xc59b74, -5.86, 1.05, -.85, .1, 2, .95, .04);
        game.box(0xd6eef4, -5.8, 1.05, -.85, .04, 1.8, .78);
      });
      spot('试衣镜', -5.6, 2.3, -.85, -4.7, -.85, () => {
        game.cat.rotation.y = -Math.PI / 2;
        game.closet19();
      }, mirror);
      game.makeObj13(() => {
        for (let j = 0; j < 10; j++) {
          let a = j * .628;
          game.cyl(0xe8d2b0, 3.9 + 1.05 * Math.sin(a), .3, 2.5 + .8 * Math.cos(a), .07, .6);
        }
        game.cyl(c, 3.9, .12, 2.5, 1.4, .16);
        game.egg(0xfffaf0, 3.9, .32, 2.5, .6, .32, .5);
        game.egg(0xfffaf0, 4.15, .42, 2.5, .28, .26, .26);
      });
      game.block(3.9, 2.5, 2.2, 1.7);
      for (let j = 0; j < 3; j++) {
        game.box(0xc59b74, -.9 + j * 1.6, 2.1, -4.45, 1, 1.1, .05, .03);
        game.box([0xfff3df, 0xe0f2ef, 0xffe7e2][j], -.9 + j * 1.6, 2.1, -4.42, .86, .96, .02);
        game.egg(c, -.9 + j * 1.6, 2.0, -4.4, .32, .26, .03);
        for (let k = 0; k < 4; k++) game.egg(c, -.9 + j * 1.6 + (k - 1.5) * .16, 2.28 + .05 * Math.abs(k - 1.5) * -1, -4.4, .11, .11, .03);
      }
    }
    if (th === 'fish') {
      game.tackleRack23(false)
      game.makeObj13(() => {
        game.box(0xffffff, -2.4, 1.13, -2.0, 3.4, .06, .62);
        for (let j = 0; j < 6; j++) {
          let x = -3.8 + j * .56;
          game.egg([0xc9d6dc, 0xe6a067, 0xb7c4cf][j % 3], x, 1.22, -2.0, .42, .12, .16);
          game.mesh(game.cap16, 0xa7b6bf, x + .27, 1.22, -2.0, .12, .16, .12, 1.57);
        }
        game.box(0x4c625d, -.6, 1.2, -2.35, .5, .12, .4);
        game.box(0xb5edab, -.6, 1.25, -2.15, .3, .08, .03);
      });
      let tanks = game.makeObj13(() => {
        for (let x of [.9, 2.7, 4.5]) {
          game.box(0x2c4a52, x, .45, -4.05, 1.6, .9, .8);
          let w = game.box(0xffffff, x, 1.55, -4.05, 1.55, 1.3, .72);
          w.material = game.water7;
          w.castShadow = false;
          game.box(0x2c4a52, x, 2.24, -4.05, 1.6, .1, .8);
          game.box(0x9fd06b, x - .5, 1.05, -4.1, .1, .4, .1);
          game.egg(0xd9c39a, x + .3, .98, -4.1, .4, .12, .3);
        }
      });
      let fish = [];
      for (let j = 0; j < 9; j++) {
        let f = game.makeObj13(() => {
          game.egg([0xff9e57, 0xc9d6dc, 0xf5d15c][j % 3], 0, 0, 0, .34, .14, .12);
          game.mesh(game.cap16, 0xff9e57, -.2, 0, 0, .1, .14, .1, 1.57);
        });
        fish.push(f);
      }
      game.motions.push(() => fish.forEach((f, j) => {
        let x = [.9, 2.7, 4.5][j % 3],
          t = game.clock * (.5 + .13 * j) + j,
          d = Math.cos(t);
        f.position.set(x + .55 * Math.sin(t), 1.25 + .35 * (j * .37 % 1) + .05 * Math.sin(t * 3), -4.05 + .2 * Math.sin(j));
        f.rotation.y = d > 0 ? 0 : Math.PI;
      }));
      spot('活鱼水箱', 2.7, 2.6, -4, 2.7, -2.9, () => game.speak('白鲢、鲫鱼、餐条、翘嘴，都在水箱里游呢。'), tanks);
      game.block(2.7, -4.05, 5.4, .8);
      game.makeObj13(() => {
        for (let [x, z, n] of [[5.3, -1, 3], [5.3, .4, 2], [4.4, -1, 1]]) for (let k = 0; k < n; k++) {
          game.box(0xb98a5a, x, .25 + k * .5, z, .8, .48, 1.1, .03);
          if (k === n - 1) for (let q = 0; q < 3; q++) game.egg(0xc9d6dc, x - .2 + q * .2, .5 + k * .5, z, .16, .1, .5);
        }
      });
      game.block(5.0, -.3, 1.6, 2.6);
      game.makeObj13(() => {
        for (let i = 0; i < 9; i++) {
          game.box(0x6c5a48, 5.98, 1.2 + i * .2, 2.2, .02, .02, 2.2);
          game.box(0x6c5a48, 5.98, 2, 1.1 + i * .27, .02, 1.6, .02);
        }
        for (let z of [1.4, 2.2, 3]) game.egg(0xf08a3a, 5.9, 2.3, z, .3, .3, .3);
      });
      game.makeObj13(() => {
        game.cyl(0x4f8fa8, -4.6, .35, 2.6, .9, .7);
        game.cyl(0x9ad6e6, -4.6, .71, 2.6, .8, .02);
        for (let k of [-1, 1]) game.box(0x2e5160, -5.4 + k * .14, .25, 3.6, .18, .5, .3, .05);
      });
      game.block(-4.6, 2.6, .9, .9);
    }
    if (th === 'aid') {
      let cab = shelf(0, -4.1, 7, 'x', 2.4, 0xffffff, (j, y) => {
        for (let q = 0; q < 14; q++) game.box([0x8fd3c1, 0xf7b3a8, 0xfff0c4, 0x9bc3e8, 0xffffff][(q * 3 + j) % 5], -3.2 + q * .48, y + .16, -4.05, .36, .3 + .06 * (q % 3), .32, .03);
      });
      let side = shelf(5.45, .2, 4.6, 'z', 2.2, 0xffffff, (j, y) => {
        for (let q = 0; q < 9; q++) game.box([0x8fd3c1, 0xf7b3a8, 0x9bc3e8][(q + j) % 3], 5.42, y + .15, -1.9 + q * .5, .32, .28, .36, .03);
      });
      spot('药品货架', 0, 2.9, -4, 0, -3, () => game.speak('创可贴、体温计、维生素……分门别类摆得整整齐齐。'), cab);
      spot('日用护理', 5.2, 2.5, .2, 4.6, .2, () => game.speak('这里有猫咪专用的湿巾和指甲剪。'), side);
      game.block(0, -4.1, 7, .62);
      game.block(5.45, .2, .62, 4.6);
      let cross = game.makeObj13(() => {
        for (let [w, h] of [[.9, .28], [.28, .9]]) {
          let m = game.box(0xffffff, -2.4, 2.7, -4.45, w, h, .06);
          m.material = game.glow7;
        }
      });
      game.makeObj13(() => {
        for (let k = 0; k < 3; k++) {
          game.box(0x8fb7ae, -4.8, .45, 1.2 + k * .75, .6, .1, .6, .04);
          game.box(0x8fb7ae, -5.12, .75, 1.2 + k * .75, .08, .6, .6, .03);
          for (let q of [-1, 1]) game.box(0x6a6560, -4.8 + q * .22, .22, 1.2 + k * .75, .05, .44, .05);
        }
      });
      game.block(-4.9, 1.95, .7, 2.4);
      let bp = game.makeObj13(() => {
        game.box(0xe9f0ee, 3.6, .6, 2.8, .7, 1.2, .6, .05);
        game.box(0x3b5a63, 3.6, 1.1, 2.52, .46, .3, .03);
        game.box(0x298776, 3.6, .85, 2.48, .3, .12, .03);
      });
      spot('血压计', 3.6, 1.8, 2.8, 3.6, 1.9, () => game.effect('量了量血压：一切正常，喵！', 'mood', 2), bp);
      game.block(3.6, 2.8, .7, .6);
    }
    if (th === 'fruit') {
      const fruitC = [0xff9c32, 0xe0453a, 0xbdd36c, 0xffd84a, 0x8b4f9e, 0xf5b041];
      const crate = (x, z, ry, col, n = 6) => {
        game.box(0xb98a5a, x, .35, z, 1.1, .36, .8, .03, 0, ry);
        game.box(0xb98a5a, x, .17, z + .2, 1.1, .34, .4, 0, 0, ry);
        for (let q = 0; q < n; q++) game.egg(col, x + (q % 3 - 1) * .3, .62 + Math.floor(q / 3) * .12, z + (Math.floor(q / 3) - .5) * .28, .28, .27, .28);
      };
      let wall = game.makeObj13(() => {
        for (let j = 0; j < 5; j++) {
          crate(5.3, -3 + j * 1.1, 0, fruitC[j % 6]);
          game.box(0x8c603c, 5.6, .9, -3 + j * 1.1, .5, .9, 1, .02);
          for (let q = 0; q < 5; q++) game.egg(fruitC[(j + 2) % 6], 5.6, 1.4, -3.4 + j * 1.1 + q * .2, .2, .2, .2);
        }
      });
      spot('当季水果', 5.2, 2.4, -.8, 4.4, -.8, () => game.speak('橙子、苹果、葡萄、柠檬，闻起来甜甜的。'), wall);
      game.block(5.4, -.8, 1.1, 5.6);
      let island = game.makeObj13(() => {
        game.box(0x8c603c, 1.3, .4, .6, 2.4, .8, 1.4, .05);
        for (let q = 0; q < 4; q++) game.egg(0x3f8f3a, .6 + q * .46, 1.05, .6, .5, .42, .46);
        for (let q = 0; q < 5; q++) game.egg(0x2f6e2d, .6 + q * .36, 1.0, .95, .04, .3, .36);
      });
      spot('西瓜台', 1.3, 1.9, .6, 1.3, 1.75, () => game.speak('拍一拍西瓜，咚咚咚，熟透啦！'), island);
      game.block(1.3, .6, 2.4, 1.4);
      game.makeObj13(() => {
        for (let x of [0, 3]) {
          game.box(0x8c603c, x, 1.1, -4.2, 2.4, .08, .6);
          for (let q = 0; q < 6; q++) game.egg(fruitC[(q + x) % 6], x - 1 + q * .4, 1.26, -4.2, .3, .28, .3);
        }
        game.cyl(0x6a4a33, -4.8, 1.1, 2.8, .06, 2.2);
        for (let q = 0; q < 6; q++) game.egg(0xffd84a, -4.8 + .15 * Math.sin(q), 1.7 - q * .06, 2.8 + .15 * Math.cos(q), .12, .4, .12, .4);
      });
      game.block(1.5, -4.2, 5, .6);
      game.block(-4.8, 2.8, .4, .4);
      game.makeObj13(() => {
        game.box(0x2e3b36, -4.6, 1.6, -4.45, 1.5, 1, .05);
        for (let j = 0; j < 4; j++) game.box(0xf6f1df, -4.75 + .1 * j, 1.85 - j * .18, -4.42, .9 - .12 * j, .04, .01);
      });
      game.makeObj13(() => {
        game.box(0xe7e1d6, -1.2, 1.18, -2.2, .5, .1, .4);
        game.box(0x4c625d, -1.2, 1.26, -2.0, .3, .08, .03);
      });
    }
    if (th === 'parcel') {
      const boxC = [0xd7a464, 0xc99556, 0xe3b77c, 0xbfa27c, 0xf1dfbb];
      let back = game.makeObj13(() => {
        for (let x of [-.2, 2.6]) {
          for (let k of [-1, 1]) game.box(0x8a959c, x + k * 1.3, 1.3, -4.05, .06, 2.6, .6);
          for (let j = 0; j < 4; j++) {
            game.box(0x8a959c, x, .1 + j * .78, -4.05, 2.66, .04, .6);
            if (j < 3) for (let q = 0; q < 4; q++) {
              let h = .3 + .15 * ((q + j + x | 0) % 3);
              game.box(boxC[(q + j) % 5], x - .9 + q * .6, .13 + j * .78 + h / 2, -4.05, .5, h, .45, .02);
              game.box(0xffffff, x - .9 + q * .6, .13 + j * .78 + h / 2, -3.82, .16, .1, .01);
            }
          }
        }
      });
      spot('包裹货架', 1.2, 2.9, -4, 1.2, -3, () => game.speak('货架上按编号排满了包裹，小哥一眼就能找到。'), back);
      game.block(1.2, -4.05, 5.5, .6);
      let lockers = game.makeObj13(() => {
        game.box(0x2775bb, -5.75, 1.3, .9, .4, 2.6, 3.6);
        for (let j = 0; j < 5; j++) for (let q = 0; q < 6; q++) {
          game.box(j === 2 && q === 2 ? 0x1f2e3a : 0xe6eef5, -5.54, .3 + j * .48, -.6 + q * .52 + (j === 2 && q === 2 ? .26 : 0), .02, .42, j === 2 && q === 2 ? .96 : .46);
          if (!(j === 2 && q === 2)) game.cyl(0x8a959c, -5.52, .3 + j * .48, -.42 + q * .52, .03, .02);
        }
        game.box(0x9ad6e6, -5.52, 1.26, .65, .01, .32, .84);
      });
      spot('自助快递柜', -5.4, 2.9, .9, -4.6, .9, () => game.speak('自助柜屏幕亮起：请输入取件码。'), lockers);
      game.block(-5.75, .9, .4, 3.6);
      game.makeObj13(() => {
        game.box(0x3a4650, 3.8, .25, 2.2, 1.2, .08, .8);
        for (let k of [-1, 1]) game.cyl(0x222, 3.8 + k * .5, .12, 2.2 + k * .3, .14, .1);
        game.cyl(0x3a4650, 4.35, .75, 2.2, .05, 1);
        for (let j = 0; j < 3; j++) game.box(boxC[j], 3.75, .5 + j * .34, 2.2, .8 - .15 * j, .32, .6, .02);
      });
      game.block(3.8, 2.2, 1.2, .8);
      game.makeObj13(() => {
        game.box(0x2f3a42, -1.2, 1.16, -2.2, .3, .06, .22);
        game.box(0xe0453a, -1.2, 1.2, -2.1, .06, .04, .04);
        game.box(0xd7a464, -3.2, 1.3, -2.2, .6, .4, .45, .02);
      });
    }
    if (th === 'bread') {
      game.makeObj13(() => {
        let g = game.box(0xffffff, -2.4, 1.32, -2.0, 3.4, .5, .6);
        g.material = game.pane7;
        g.castShadow = false;
        for (let j = 0; j < 7; j++) game.egg([0xd99a4e, 0xc5823d, 0xe6b26a][j % 3], -3.85 + j * .48, 1.18, -2.0, .36, .2, .26);
      });
      let oven = game.makeObj13(() => {
        game.box(0xa5523a, 3.6, 1.1, -4.1, 2.6, 2.2, .8, .06);
        for (let j = 0; j < 6; j++) game.box(0x8e4430, 3.6, .25 + j * .36, -3.69, 2.6, .03, .02);
        let m = game.box(0xffffff, 3.6, 1.0, -3.68, 1.1, .6, .04, .1);
        m.material = game.ember7;
        game.cyl(0x5c5650, 4.3, 2.6, -4.1, .3, 1);
      });
      spot('烤炉', 3.6, 2.6, -4, 3.6, -2.9, () => game.speak('烤炉里飘出黄油的香味，面包快出炉了！'), oven);
      game.block(3.6, -4.1, 2.6, .8);
      let wallShelf = game.makeObj13(() => {
        for (let j = 0; j < 3; j++) {
          game.box(0x8c603c, 5.7, .9 + j * .6, -.3, .5, .05, 3.6);
          for (let q = 0; q < 7; q++) {
            if ((q + j) % 2) game.egg(0xc5823d, 5.65, 1.02 + j * .6, -1.8 + q * .5, .3, .22, .42);else game.cyl(0xe0a85a, 5.65, 1.02 + j * .6, -1.8 + q * .5, .12, .4).rotation.x = 1.5708;
          }
        }
        for (let z of [-2.1, 1.5]) game.box(0x8c603c, 5.7, 1.2, z, .5, 2.4, .05);
      });
      spot('面包墙', 5.4, 2.5, -.3, 4.6, -.3, () => game.speak('法棍、吐司、菠萝包……今天的第一炉刚出来。'), wallShelf);
      game.block(5.7, -.3, .5, 3.6);
      let cafe = game.makeObj13(() => {
        game.cyl(0xf6ead6, -3.8, .75, 2.4, .9, .06);
        game.cyl(0x6a4a33, -3.8, .37, 2.4, .08, .74);
        for (let k of [-1, 1]) {
          game.cyl(0xc9915d, -3.8 + k * .75, .45, 2.4, .42, .06);
          game.cyl(0x6a4a33, -3.8 + k * .75, .22, 2.4, .06, .44);
        }
        game.cyl(0xffffff, -3.8, .82, 2.4, .14, .08);
        game.egg(0xc5823d, -3.65, .84, 2.3, .18, .12, .14);
      });
      spot('小圆桌', -3.8, 1.6, 2.4, -3.8, 3.3, () => game.effect('在小圆桌边坐了一会儿，闻着面包香。', 'mood', 3), cafe);
      game.block(-3.8, 2.4, 2.2, .9);
      game.makeObj13(() => {
        for (let q = 0; q < 3; q++) {
          game.cyl(0xb98a5a, 1.2 + q * .9, .3, 2.8, .6, .36);
          for (let k = 0; k < 4; k++) game.egg(0xd99a4e, 1.2 + q * .9 + .12 * Math.sin(k * 1.6), .52, 2.8 + .12 * Math.cos(k * 1.6), .2, .15, .2);
        }
      });
      game.block(2.1, 2.8, 2.6, .6);
      game.makeObj13(() => {
        game.box(0x2e3b36, -4.4, 2.1, -4.45, 1.6, .9, .05);
        for (let j = 0; j < 3; j++) game.box(0xf6f1df, -4.5, 2.3 - j * .22, -4.42, 1.0, .04, .01);
      });
    }
    // one neighbour browsing in the bigger shops
    if (['store19', 'fruit', 'bread'].includes(game.shop7)) {
      let n = game.resident15(game.shop7 === 'fruit' ? 2 : 3, .8, {
        '648ca7': 0x7a9ccf,
        ef9266: 0xf0b3a0,
        efb63f: 0x9fc27f,
        e78795: 0xc58fb5
      });
      let [x, z, ry] = {
        store19: [4.3, -2.9, Math.PI],
        fruit: [4.2, -1.9, 1.57],
        bread: [4.4, .9, 1.57]
      }[game.shop7];
      n.position.set(x, .09, z);
      n.rotation.y = ry;
      game.block(x, z, .6, .6);
      game.targets.push([n, x - .9, z, () => game.effect('邻居笑着摸了摸 Lion 的头。', 'mood', 3)]);
      game.motions.push(() => {
        n.getObjectByName('Right' + (game.shop7 === 'fruit' ? 2 : 3))?.rotation.set(-.6 - .25 * Math.sin(game.clock * 1.7), 0, 0);
        n.rotation.y = ry + .25 * Math.sin(game.clock * .6);
      });
    }

    // cutaway: hide walls that stand between the camera and the room
    game.motions.push(() => {
      for (let [g, test] of walls) g.visible = !test();
      if (game.opts.doors && game.level === 7 && game.shop7 && !game.E13.running && game.cat.position.z > 4.75) game.leave7();
    });
    for (let [g] of walls) {
      game.batch(g);
      g.traverse(m => {
        if (m.isMesh) m.castShadow = false;
      });
    }
  }
  Object.assign(game, {
    doors7,
    goShop7,
    enter7,
    leave7,
    counter7,
    act7,
    shopRoom7
  });
}
