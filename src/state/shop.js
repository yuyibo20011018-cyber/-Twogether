export function registerStateShop(game) {
  function cash19(sum, reason) {
    if (sum + game.purse.cash < 0) return false;
    game.purse.cash += sum;
    game.purse.log.unshift(game.hm(game.nowMin()) + '  ' + reason + '  ' + (sum >= 0 ? '+' : '') + sum);
    game.purse.log.length = Math.min(30, game.purse.log.length);
    game.$('#wallet19').textContent = '● ' + game.purse.cash + '  ·  小镇';
    game.save();
    return true;
  }
  function keep19(name, len) {
    game.purse.fish.push({
      name,
      len,
      price: Math.max(2, Math.round(len * ({
        '白鲢': .63,
        '鲫鱼': .86,
        '餐条': .54,
        '翘嘴': 1.1
      }[name] || .7)))
    });
    game.save();
  }
  function gate19(id) {
    if (id === 'guest20') {
      game.spawn20();
      if (game.m20.guest == null) return game.m20.item == null ? '星邮差还在路上，请在背包查看抵达时间' : '已经拿到道具，先去背包开启故事吧';
    }
    if (id === 'tale20' && game.m20.item == null) return '还没有道具，先去找星邮差吧';
    if (game.charges19[id] > game.purse.cash) return '金币不足，先完成街坊任务赚金币';
    if (id === 'ride19' && !game.light19()) return '兜风时间为 07:00 至 18:00。切到上午后，可以在更多的四季与时间里恢复本地时间。';
    if (id === 'can19' && !game.purse.food[0] || id === 'dry19' && !game.purse.food[1]) return '缺少零食，先到南门宠物店购买';
    if (id === 'sell19' && !game.purse.fish.length) return '鱼篓还是空的，先去湖边钓鱼';
    if (id === 'market19' && !game.vegVal19()) return '菜篮是空的，先收菜';
    if (id === 'harvest19' && !game.purse.plots.some(game.ripe19)) return '暂无成熟蔬菜，请在小镇查看菜地';
  }
  function settle19(id) {
    let sum = game.pay19[id] || 0,
      extra = 0,
      desc = game.job13(id).name;
    if (sum && game.purse.first[id] !== game.day()) {
      extra += 3;
      game.purse.first[id] = game.day();
    }
    if (id === 'fish') extra += Math.min(18, (game.E13.props?.caught || 0) * 3);
    if (id === 'tennis') extra += Math.min(12, game.bonus19);
    let m = game.m20;
    if (id === 'guest20') {
      m.item = m.gift;
      m.guest = null;
      m.choice = null;
      desc = game.tales20[m.item][0];
      m.lastText = '收到「' + desc + '」，打开背包使用';
    }
    if (id === 'tale20') {
      let [item, title, story, a, b, L, R, pay] = game.tales20[m.item],
        prize = m.choice ? R : L;
      sum = pay;
      desc = title;
      if (!m.collection.includes(prize)) m.collection.push(prize);
      m.history.unshift(game.day() + ' · ' + title + ' · ' + prize);
      m.history = m.history.slice(0, 15);
      m.lastText = ['从月湾岛带回了', '包裹已物归原主，收到了', '小猫平安获救，收到了'][m.item] + '「' + prize + '」';
      m.choice = null;
      m.item = null;
      m.due = Date.now() + 60000 + Math.floor(90000 * Math.random());
    }
    if (id === 'sell19') {
      sum = game.fishVal19();
      game.purse.fish = [];
    }
    if (id === 'market19') {
      sum = game.vegVal19();
      game.purse.veg = [0, 0, 0];
    }
    if (id === 'harvest19') {
      game.purse.plots.forEach((p, i) => {
        if (game.ripe19(p)) {
          game.purse.veg[p.kind] += p.fert ? 4 : 2;
          game.purse.plots[i] = null;
          extra += p.fert ? 2 : 1;
        }
      });
      game.refreshBed19?.();
    }
    if (id === 'can19' || id === 'dry19') {
      game.purse.food[+(id === 'dry19')]--;
      game.purse.fed++;
    }
    if (id === 'ride19' || id === 'visit19' || id === 'lin') game.memory12('来喜', desc, 2);
    if (game.charges19[id]) {
      (game.purse.last20 ??= {})[id] = game.E13.props.variant;
      sum = -game.charges19[id];
      let who = id.startsWith('dog') ? '来喜' : 'Lion';
      if (id.includes('vet')) game.purse.check[who] = Date.now();else game.purse.bath[who] = Date.now();
      if (who === '来喜') game.memory12('来喜', desc, 2);
    }
    sum += extra;
    if (sum) cash19(sum, desc + (extra ? '（含奖励 ' + extra + '）' : ''));
    game.result19 = sum ? ' · ' + (sum > 0 ? '+' : '') + sum + ' 金币' : '';
    game.save();
  }
  Object.assign(game, {
    cash19,
    keep19,
    gate19,
    settle19
  });
  return function initialize() {
    game.ripe19 = p => p && p.water && Date.now() >= p.ready;
    game.fishVal19 = () => game.purse.fish.reduce((v, f) => v + f.price, 0);
    game.vegVal19 = () => game.purse.veg.reduce((v, n, i) => v + n * game.seeds19[i][3], 0);
    game.light19 = () => game.nowMin() >= 420 && game.nowMin() < 1080;
  };
}
