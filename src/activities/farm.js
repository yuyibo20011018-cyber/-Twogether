export function registerActivitiesFarm(game) {
  function farm19() {
    if (game.E13.running) return game.speak('等手里的任务结束再来吧');
    if (game.level !== 0) {
      game.wide11 = false;
      let arrive = () => {
        if (game.level !== 0) return;
        game.move(1.5, -7, () => {
          game.rot = .32;
          game.zoom = .76;
          game.tilt = .96;
          farm19();
        });
      };
      if (game.level === 4) return game.through15(false, false, arrive, "farm");
      if (game.level !== 1) game.go(1, ...game.arrival13);
      return game.move(...game.arrival13, () => {
        game.go(0, ...game.front13);
        arrive();
      });
    }
    let rows = game.purse.plots.map((p, i) => ['菜畦 ' + (i + 1) + ' · ' + (!p ? '空地，选种子' : game.seeds19[p.kind][0] + ' ' + (!p.water ? '待浇水' : game.ripe19(p) ? '成熟' : Math.ceil((p.ready - Date.now()) / 1000) + ' 秒' + (p.fert ? ' · 已施肥' : ''))), () => plot(i)]);
    game.show('庭院菜园 · ' + game.purse.cash + ' 金币', '浇水后按真实时间生长，离线也会成熟。每块收 2 份，施肥后收 4 份。收获后重新播种。\n' + game.seeds19.map(([n], i) => n + ' × ' + game.purse.veg[i]).join('  '), [...rows, ['采收全部成熟蔬菜', () => game.quick13('harvest19')], ['去卖菜 · ' + game.vegVal19() + ' 金币', () => game.quick13('market19')], ['刷新长势', farm19]]);
    function plot(i) {
      let p = game.purse.plots[i];
      function done() {
        game.save();
        game.refreshBed19();
        farm19();
      }
      if (!p) return game.show('挑选种子', '每份售价按品种计算。', game.seeds19.map(([name, cost, m, price], kind) => [name + ' · 种子 ' + cost + ' 币 · ' + m + ' 分钟 · 售 ' + price, () => {
        if (!game.cash19(-cost, name + '种子')) return game.speak('金币不足');
        game.purse.plots[i] = {
          kind,
          water: false,
          fert: false
        };
        done();
      }]));
      game.show(game.seeds19[p.kind][0], game.ripe19(p) ? '可以收获了！' : p.water ? '泥土湿润，等待成熟。' : '给小苗浇水吧。', [...(!p.water ? [['浇水', () => {
        p.water = true;
        p.ready = Date.now() + 60000 * game.seeds19[p.kind][2];
        done();
      }]] : []), ...(!p.fert && !game.ripe19(p) ? [['施肥 · 2 金币', () => {
        if (!game.cash19(-2, '肥料')) return game.speak('金币不足');
        p.fert = true;
        done();
      }]] : []), ...(game.ripe19(p) ? [['采收', () => game.quick13('harvest19')]] : []), ['返回菜园', farm19]]);
    }
  }
  function beds19() {
    let group19 = game.makeObj13(() => {}),
      last = '';
    game.targets.push([group19, 1.5, -7, farm19]);
    game.refreshBed19 = () => {
      group19.clear();
      game.purse.plots.forEach((p, i) => {
        let x = -.32 + i * 1.85;
        game.makeObj13(() => {
          game.box(0xb07950, x, .2, -8.25, 1.72, .35, 1.13, .055);
          game.box(p?.water ? 0x613b2c : 0x8f5e41, x, .39, -8.25, 1.57, .08, .98);
          if (!p) return;
          let h = game.ripe19(p) ? .57 : p.water ? .31 : .13;
          for (let j of [-1, 0, 1]) {
            let X = x + j * .46;
            game.cyl(0x527f3a, X, .42 + h / 2, -8.25, .05, h);
            for (let k of [-1, 1]) game.egg(0x6da84d, X + .094 * k, .41 + h, -8.25, .29, .17, .23, k * .6);
            if (game.ripe19(p)) game.egg(game.seeds19[p.kind][4], X, .42 + h, -8.13, .32, .31, .32);
            if (p.fert) game.egg(0xf7e39b, X, .45, -8.62, .07, .05, .07);
          }
        }, group19);
      });
      last = game.purse.plots.map(p => !!game.ripe19(p)).join();
    };
    game.refreshBed19();
    game.motions.push(() => {
      if (last !== game.purse.plots.map(p => !!game.ripe19(p)).join()) game.refreshBed19();
    });
    game.mark('菜园', 1.48, 1.32, -8.25, farm19, 6);
  }
  function phone19() {
    game.box(0x25353f, .21, 1.32, .66, .32, .56, .075, .034);
    game.box(0x3c7386, .21, 1.32, .619, .27, .49, .014);
    let heart = game.egg(0xfe6169, .22, 1.28, .606, .15, .14, .026);
    game.motions.push(() => heart.position.y = 1.18 + game.clock * .13 % .28);
  }
  Object.assign(game, {
    farm19,
    beds19,
    phone19
  });
}
