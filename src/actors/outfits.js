export function registerActorsOutfits(game) {
  function dress19() {
    game.strip19(game.cat);
    game.outfit19 = null;
    let i = game.purse.wear;
    if (!i) return;
    let c = game.suits19[i][2],
      w = 0xfff2d4,
      hd = game.head,
      body = game.cat.getObjectByName('part'),
      collar = game.cat.getObjectByName('part001');
    let mat = k => game.cache[k] ??= new game.T.MeshStandardMaterial({
      color: k,
      roughness: .87
    });
    function shell(src, k, sx, sy = sx, sz = sx, parent = game.outfit19, dy = 0) {
      let m = new game.T.Mesh(src.geometry, mat(k));
      m.position.copy(src.position);
      m.position.y += dy;
      m.quaternion.copy(src.quaternion);
      m.scale.copy(src.scale).multiply(game.v(sx, sy, sz));
      m.castShadow = m.receiveShadow = true;
      parent.add(m);
      return m;
    }
    // body ellipsoid of the model: centre (0,.51,-.11), radii (.42,.41,.61)
    const ring = (k, d, t = .028, s = 1.075) => {
      let r = .42 * s * Math.sqrt(Math.max(0, 1 - (d / .61) ** 2)) + t * .55;
      let o = game.hoop(k, 0, .51, -.11 + d, r, t);
      o.rotation.x = 0;
      o.scale.y = .41 / .42;
      return o;
    };
    const dot = (k, th, ph, rad = .045) => {
      let s = 1.08;
      game.egg(k, .42 * s * Math.sin(th) * Math.cos(ph), .51 + .41 * s * Math.cos(th), -.11 + .61 * s * Math.sin(th) * Math.sin(ph), rad, rad * .6, rad);
    };
    // Costume ears restyle Lion's own ear meshes, so the costume and the ears can never intersect.
    const ears = (k, inner, sx, sy, lift) => {
      for (let n of ['015', '016', '023', '024']) {
        let e = hd.getObjectByName('part' + n);
        game.ears19[e.name] ??= {
          mat: e.material,
          scale: e.scale.clone(),
          pos: e.position.clone()
        };
        let o = game.ears19[e.name],
          pink = n === '016' || n === '024';
        e.material = mat(pink ? inner : k);
        e.scale.copy(o.scale).multiply(game.v(sx, sy, sx));
        e.position.copy(o.pos);
        e.position.y += lift;
        if (pink) e.position.z += .012;
      }
    };
    game.outfit19 = new game.T.Group();
    game.outfit19.name = 'outfit19';
    game.cat.add(game.outfit19);
    var head19 = new game.T.Group();
    head19.name = 'outfit19h';
    hd.add(head19);
    let old = game.holder;
    game.holder = game.outfit19;
    shell(body, c, 1.07, 1.07, 1.045);
    shell(collar, w, 1.06, 1.18, 1.06);
    if (i === 1) {
      for (let j = 0; j < 14; j++) dot(0xfff4e6, .55 + .12 * (j % 4), -1.2 - j * .43);
      ears(c, 0xfff1ea, 1.05, 1.75, .17);
      game.holder = head19;
      for (let j = 0; j < 3; j++) game.egg(0x6aa04a, (j - 1) * .07, .53, .02, .09, .05, .14, (j - 1) * .5);
    }
    if (i === 2) {
      ring(w, -.06, .034);
      ring(w, -.28, .034);
      game.holder = head19;
      game.cyl(w, 0, .52, .03, .42, .13);
      game.cyl(c, 0, .49, .03, .44, .05);
      game.egg(c, 0, .6, .03, .1, .08, .1);
      for (let k of [-1, 1]) game.box(c, k * .06, .42, -.21, .06, .2, .02, 0, k * .25);
    }
    if (i === 3) {
      game.holder = head19;
      game.cyl(c, 0, .5, .02, .56, .035);
      let hat = game.mesh(game.geo.c32 ??= new game.T.ConeGeometry(.5, 1, 32), c, 0, .82, -.01, .4, .66, .4, -.12);
      game.egg(0xffce56, -.07, 1.16, -.01, .1, .1, .1);
      game.cyl(0xffce56, 0, .535, .02, .415, .035);
    }
    if (i === 4) {
      for (let j = -2; j <= 2; j++) if (j) {
        let o = ring(0xc96a24, -.11 + j * .2, .022);
      }
      game.holder = head19;
      ears(c, 0xffd9a8, 1.22, .86, -.02);
      game.cyl(0x5f8b3c, 0, .56, .02, .07, .16);
      game.egg(0x6aa04a, .07, .62, .02, .12, .04, .08, .4);
    }
    if (i === 5) {
      ring(0x3a2b1f, .02, .04);
      ring(0x3a2b1f, -.22, .04);
      ring(0x3a2b1f, -.44, .035);
      for (let k of [-1, 1]) {
        let wg = game.egg(0xc7f2ff, k * .34, 1.02, -.26, .46, .08, .62);
        wg.rotation.set(.2, k * .35, k * .55);
      }
      game.holder = head19;
      for (let k of [-1, 1]) {
        game.twig(game.v(k * .08, .45, .08), game.v(k * .21, .82, .14), .03, 0x3a2b1f);
        game.egg(c, k * .21, .84, .14, .11, .11, .11);
      }
    }
    if (i === 6) {
      game.box(0xe6eef0, 0, .86, -.52, .5, .42, .26, .07);
      for (let k of [-1, 1]) game.cyl(0x95f0fe, k * .14, .86, -.67, .1, .05);
      game.holder = head19;
      let g = game.egg(0xcff6ff, 0, .06, .02, 1.6, 1.5, 1.5);
      g.material = game.glass19;
      g.castShadow = false;
      let h = game.hoop(0x95f0fe, 0, -.5, .02, .5, .05);
      h.scale.set(1, 1, .92);
    }
    if (i === 7) {
      game.holder = head19;
      game.cyl(game.gold, 0, .54, .02, .36, .12);
      for (let j = 0; j < 5; j++) {
        let a = j * 1.2566;
        game.egg(game.gold, .17 * Math.sin(a), .64, .02 + .17 * Math.cos(a), .07, .17, .07);
      }
      game.egg(0x46c3af, 0, .56, .2, .08, .08, .05);
      game.egg(0xe0566a, 0, .56, -.16, .06, .06, .04);
    }
    game.holder = old;
  }
  function closet19(shop = false) {
    // Goods are shown as cards with small rendered models instead of text-only buttons.
    let items = [...(shop ? [{
      img: game.thumb7('can'),
      name: '来喜罐头',
      sub: '5 金币 · 有 ' + game.purse.food[0],
      fn: () => buy(0, 5)
    }, {
      img: game.thumb7('dry'),
      name: '鸡肉冻干',
      sub: '3 金币 · 有 ' + game.purse.food[1],
      fn: () => buy(1, 3)
    }] : []), ...game.suits19.flatMap(([name, cost], i) => {
      let own = game.purse.owned.includes(i);
      if (!own && !shop) return [];
      return [{
        img: game.thumb7('suit' + i),
        name,
        on: i === game.purse.wear,
        sub: i === game.purse.wear ? '✓ 穿着' : own ? '换上' : cost + ' 金币',
        fn: () => {
          if (!own) {
            if (!game.cash19(-cost, name)) return game.speak('金币不够，再做几个任务吧');
            game.purse.owned.push(i);
          }
          game.purse.wear = i;
          game.dress19();
          game.save();
          game.speak('换上了' + name);
          game.closet19(shop);
        }
      }];
    })];
    game.cards7(shop ? '桃桃的宠物店' : 'Lion 的衣橱', '余额 ' + game.purse.cash + ' 金币 · ' + (shop ? '点一下就能买，衣服买下后自动穿上' : '去南门宠物店解锁新装扮'), items, !shop ? [['去宠物店', () => game.quick13('store19')]] : []);
    function buy(i, price) {
      if (!game.cash19(-price, i ? '冻干' : '罐头')) return game.speak('金币不足');
      game.purse.food[i]++;
      game.save();
      game.closet19(true);
    }
  }
  function care19() {
    let rows = ['Lion', '来喜'].map(w => {
      let t = game.purse.check[w];
      return w + ' · ' + (!t ? '尚未体检' : Date.now() - t >= 604800000 ? '该复查啦' : '下次体检 ' + new Date(t + 604800000).toLocaleDateString()) + ' · ' + (game.purse.bath[w] ? '洗澡 ' + new Date(game.purse.bath[w]).toLocaleDateString() : '还没洗澡');
    });
    game.show('北区宠物中心', rows.join('\n') + '\n每 7 天提醒一次，完成服务才扣款。', ['vet19', 'dogvet19', 'bath19', 'dogbath19'].map(id => [game.special19[id][0] + ' · ' + game.charges19[id] + ' 金币', () => game.quick13(id)]));
  }
  function friends19() {
    let ties = game.social12().ties;
    let names = [...new Set(['霖霖', '来喜', '爸爸', '妈妈', '小波', '姐姐', '店长桃桃', '鱼贩小王', '夏医生', '美容师小米', '骑手阿乐', '快递员大齐', ...Object.keys(ties)])];
    game.show('街坊通讯录', '一起做任务或聊天会提升亲密度。每位朋友达到 5、15、30 点可领心意礼。', names.map(n => {
      let a = ties[n] || 0,
        l = [5, 15, 30].filter(x => a >= x).length;
      return [n + '  ' + ['初识', '熟悉', '好友', '挚友'][l] + '  ♥ ' + a, () => {
        let gifts = game.purse.gifts ??= {},
          b = gifts[n] || 0;
        game.show(n + ' · ♥ ' + a, game.social12().log.find(e => e.who === n)?.msg || '一起留下一段回忆吧。', [...(b < l ? [['领取心意礼 · ' + 8 * (l - b) + ' 金币', () => {
          gifts[n] = l;
          game.cash19(8 * (l - b), n + '的心意礼');
          friends19();
        }]] : []), ['返回通讯录', friends19]]);
      }];
    }));
  }
  function town19() {
    if (game.E13.running) return game.show('正在执行任务', '结束或完成任务后可以购物和安排出行。', [['查看账本', ledger19], ['查看体检记录', () => game.show('体检记录', ['Lion', '来喜'].map(n => n + ' · ' + (game.purse.check[n] ? new Date(game.purse.check[n]).toLocaleDateString() : '暂无记录')).join('\n'), [])]]);
    let f = game.purse.fish;
    game.show('口袋小镇 · ' + game.purse.cash + ' 金币', '鱼篓 ' + f.length + ' 尾 · 菜篮 ' + game.purse.veg.reduce((a, b) => a + b, 0) + ' 份 · ' + game.purse.plots.filter(game.ripe19).length + ' 块可收获\n罐头 ' + game.purse.food[0] + ' 份 · 冻干 ' + game.purse.food[1] + ' 份', [['乘坐摩天轮', () => game.quick13('pier19')], ['手动钓鱼 · 60 秒', () => game.quick13('fish', true)], ['街坊小铺', () => game.openMarket()], ['我的背包', game.bag], ['星邮差奇遇', game.guest20], ['南门宠物店', () => game.quick13('store19')], ['换装', () => closet19()], ['霖霖家 · 来喜', villaMenu19], ['宠物体检与洗澡', care19], ['庭院菜园', game.farm19], ['鱼篓 · 卖鱼 ' + game.fishVal19() + ' 金币', () => game.show('小王的收购单', f.slice(-12).map(o => o.name + ' ' + o.len + ' cm · ' + o.price + ' 金币').join('\n') || '还没有鱼，去湖边坐一会儿吧。', [[f.length ? '全部卖给小王' : '去钓鱼', () => game.quick13(f.length ? 'sell19' : 'fish')]])], ['街坊亲密度', friends19], ['金币账本', ledger19]]);
  }
  function ledger19() {
    game.show('账本 · ' + game.purse.cash + ' 金币', '当天每项首次完成额外 +3。钓鱼每尾 +3（上限 18），网球每次回击 +1（上限 12）。施肥增加收成。跳过无奖励。\n' + game.purse.log.slice(0, 15).join('\n'), []);
  }
  function villaMenu19() {
    game.show('24 幢 · 霖霖和来喜', '已喂食 ' + game.purse.fed + ' 次 · 兜风时间 07:00 至 18:00', [['进屋坐坐',()=>game.enterHouse(24)],...['visit19', 'can19', 'dry19', 'ride19', 'lin', 'store19'].map(id => [game.errands17[id][0], () => game.quick13(id)])]);
  }
  Object.assign(game, {
    dress19,
    closet19,
    care19,
    friends19,
    town19,
    ledger19,
    villaMenu19
  });
}
