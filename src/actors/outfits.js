export function registerActorsOutfits(game) {
  function dress19() {
    game.outfit19?.removeFromParent();
    let i = game.purse.wear;
    if (!i) return;
    let c = game.suits19[i][2],
      w = 0xfff2d4;
    game.outfit19 = game.makeObj13(() => {
      game.egg(c, 0, .514, -.124, .886, .855, 1.24);
      game.hoop(w, 0, .696, .226, .396, .047);
      game.egg(0xffd477, 0, .58, .646, .129, .14, .093);
      if (i === 1 || i === 4) for (let k of [-1, 1]) {
        game.egg(c, k * .246, 1.49, .36, .24, i === 1 ? .59 : .26, .2, k * .18);
        game.egg(0xffcaba, k * .246, 1.51, .46, .126, i === 1 ? .37 : .14, .04, k * .18);
      }
      if (i === 2) {
        game.cyl(w, 0, 1.369, .39, .68, .168);
        game.cyl(c, 0, 1.32, .41, .74, .068);
        for (let z of [-.15, -.34]) game.egg(w, 0, .517, z, .887, .837, .103);
      }
      if (i === 3) {
        game.cyl(c, 0, 1.359, .39, 1.18, .067);
        game.mesh(game.cap16, c, 0, 1.68, .4, .78, .68, .78, -.15);
        game.egg(0xffce56, .066, 2, .4, .14, .14, .14);
      }
      if (i === 5) for (let k of [-1, 1]) {
        game.egg(0xc7f2ff, k * .38, .96, -.22, .48, .21, .66, k * .37);
        game.twig(game.v(k * .1, 1.28, .38), game.v(k * .23, 1.67, .38), .032, game.dark);
        game.egg(c, k * .23, 1.67, .38, .14, .14, .14);
      }
      if (i === 6) {
        game.hoop(0x95f0fe, 0, .98, .42, .62, .065).rotation.x = 0;
        game.box(w, 0, .88, -.34, .55, .46, .42, .08);
        for (let k of [-1, 1]) game.egg(c, k * .5, 1, .4, .22, .38, .39);
      }
      if (i === 7) {
        game.cyl(game.gold, 0, 1.395, .4, .64, .135);
        for (let j = -2; j <= 2; j++) game.egg(game.gold, .13 * j, 1.51, .5, .084, .26 - .045 * Math.abs(j), .096);
        game.egg(0x46c3af, 0, 1.42, .72, .14, .14, .07);
      }
    }, game.cat);
    game.outfit19.name = 'outfit19';
  }
  function closet19(shop = false) {
    game.show(shop ? '桃桃的宠物店' : 'Lion 的衣橱', '余额 ' + game.purse.cash + ' 金币 · ' + (shop ? '购买后自动穿上' : '去南门宠物店解锁新装扮'), [...(shop ? [['买罐头 · 5 金币（有 ' + game.purse.food[0] + '）', () => buy(0, 5)], ['买冻干 · 3 金币（有 ' + game.purse.food[1] + '）', () => buy(1, 3)]] : []), ...game.suits19.flatMap(([name, cost], i) => {
      let own = game.purse.owned.includes(i);
      if (!own && !shop) return [];
      return [[(i === game.purse.wear ? '✓ ' : '') + name + (own ? ' · 换上' : ' · ' + cost + ' 金币'), () => {
        if (!own) {
          if (!game.cash19(-cost, name)) return game.speak('金币不够，再做几个任务吧');
          game.purse.owned.push(i);
        }
        game.purse.wear = i;
        dress19();
        game.save();
        game.speak('换上了' + name);
      }]];
    }), ...(!shop ? [['去宠物店', () => game.quick13('store19')]] : [])]);
    function buy(i, price) {
      if (!game.cash19(-price, i ? '冻干' : '罐头')) return game.speak('金币不足');
      game.purse.food[i]++;
      game.save();
      closet19(true);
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
    game.show('口袋小镇 · ' + game.purse.cash + ' 金币', '鱼篓 ' + f.length + ' 尾 · 菜篮 ' + game.purse.veg.reduce((a, b) => a + b, 0) + ' 份 · ' + game.purse.plots.filter(game.ripe19).length + ' 块可收获\n罐头 ' + game.purse.food[0] + ' 份 · 冻干 ' + game.purse.food[1] + ' 份', [['街坊小铺', () => game.openMarket()], ['我的背包', game.bag], ['星邮差奇遇', game.guest20], ['南门宠物店', () => game.quick13('store19')], ['换装', () => closet19()], ['霖霖家 · 来喜', villaMenu19], ['宠物体检与洗澡', care19], ['庭院菜园', game.farm19], ['鱼篓 · 卖鱼 ' + game.fishVal19() + ' 金币', () => game.show('小王的收购单', f.slice(-12).map(o => o.name + ' ' + o.len + ' cm · ' + o.price + ' 金币').join('\n') || '还没有鱼，去湖边坐一会儿吧。', [[f.length ? '全部卖给小王' : '去钓鱼', () => game.quick13(f.length ? 'sell19' : 'fish')]])], ['街坊亲密度', friends19], ['金币账本', ledger19], ['湖畔看摩天轮', () => game.quick13('pier19')]]);
  }
  function ledger19() {
    game.show('账本 · ' + game.purse.cash + ' 金币', '当天每项首次完成额外 +3。钓鱼每尾 +3（上限 18），网球每次回击 +1（上限 12）。施肥增加收成。跳过无奖励。\n' + game.purse.log.slice(0, 15).join('\n'), []);
  }
  function villaMenu19() {
    game.show('24 幢 · 霖霖和来喜', '已喂食 ' + game.purse.fed + ' 次 · 兜风时间 07:00 至 18:00', ['visit19', 'can19', 'dry19', 'ride19', 'lin', 'store19'].map(id => [game.errands17[id][0], () => game.quick13(id)]));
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
