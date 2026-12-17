export function registerTasksGroceries(game) {
  function cue14(msg, d, next, frame) {
    game.E13.stage = 'return';
    game.E13.summary = msg;
    game.E13.cue = {
      t: 0,
      d,
      next,
      frame
    };
    game.update13();
  }
  function groceries14(p) {
    game.E13.stage = 'return';
    game.E13.summary = '提着菜篮回家';
    game.toHome13(() => {
      game.E13.summary = '提菜上二楼';
      game.move13(-5.69, 4.53, () => {
        game.go(2, 5.21, 4.32);
        game.E13.summary = '把菜送到洗菜池';
        game.move13(-.68, -5.83, () => {
          p.placed = true;
          p.goods.forEach(o => o.visible = false);
          game.cat.rotation.y = Math.PI;
          game.rot = .1;
          game.tilt = .79;
          game.zoom = .68;
          game.E13.after = 'wash';
          p.basket.position.set(.66, 1.37, -7);
          let veg = game.makeObj13(() => {
            for (let i = 0; i < 4; i++) game.egg(i % 2 ? 0x81b759 : 0xf09b51, i * .16 - .25, 0, 0, .19, .22, .39);
          });
          p.remove.push(veg);
          cue14('Lion 在水龙头下冲洗蔬菜', 4, () => {
            game.E13.after = 'carry';
            p.goods.forEach(o => o.visible = true);
            p.placed = false;
            veg.visible = false;
            game.E13.summary = '把洗好的菜交给妈妈';
            let a = p.actor = game.companion14(1, 4.37, -2, 1.57);
            game.move13(3.26, -2.56, () => {
              p.placed = true;
              p.goods.forEach(o => o.visible = false);
              game.cat.rotation.y = 1.57;
              p.basket.position.set(5.65, 1.32, -4.05);
              game.E13.after = 'cook';
              veg.visible = true;
              veg.position.set(5.75, 1.45, -3.1);
              let spoon = game.makeObj13(() => {
                game.twig(game.v(0, 0, 0), game.v(.67, -.11, 0), .055, game.wood);
                game.egg(game.wood, .67, -.11, 0, .25, .055, .18);
              });
              p.remove.push(spoon);
              cue14('妈妈在灶台炒菜，Lion 在旁边等', 6, () => {
                veg.position.set(5.78, 1.36, -4.65);
                game.E13.after = 'served';
                a.rotation.y = -1.95;
                a.rotation.x = .32;
                cue14('妈妈装好盘，弯腰夸了夸 Lion', 2.5, () => {
                  game.data.mood = Math.min(100, game.data.mood + 8);
                  game.stats();
                  game.finish13();
                });
              }, u => {
                a.getObjectByName('Right1').rotation.x = -1.62 + .32 * Math.sin(27 * u);
                spoon.position.set(5.02, 1.64, -2.77);
                spoon.rotation.y = .47 + .23 * Math.sin(u * 27);
                veg.position.y = 1.45 + .21 * Math.abs(Math.sin(20 * u));
              });
            });
          }, u => {
            veg.position.set(-.68 + .15 * Math.cos(17 * u), 1.43, -6.96);
            game.head.rotation.x = -.38;
            game.feet.filter(o => o.position.z > 0).forEach(o => o.position.y = .48 + .13 * Math.sin(u * 21));
          });
        });
      });
    });
  }
  function drink14(withBoy) {
    game.E13.stage = 'return';
    game.cleanProps13();
    game.wake();
    game.rot = -.26;
    game.tilt = .86;
    if (withBoy) {
      let a = game.people[2];
      game.E13.follow = 2;
      game.E13.trail = game.route(game.cat.position.x, game.cat.position.z, a.position.x, a.position.z).map(([x, z]) => game.v(x, .1, z));
      game.E13.trail.push(game.cat.position.clone());
    }
    game.toHome13(() => {
      if (withBoy) {
        game.companion14(2, -5.37, -3.94, 0);
        game.E13.trail = [game.cat.position.clone()];
      }
      game.E13.summary = '去电视柜旁的饮水机';
      game.move13(-4.83, -.77, () => {
        game.E13.follow = null;
        game.cat.rotation.y = -Math.PI / 2;
        game.action = 'eat';
        game.end = Infinity;
        game.zoom = .65;
        game.rot = .51;
        cue14(withBoy ? '小波陪 Lion 喝水' : '运动后喝水', 4, () => {
          game.data.water = Math.min(100, game.data.water + 35);
          game.stats();
          game.finish13();
        });
      });
    });
  }
  Object.assign(game, {
    cue14,
    groceries14,
    drink14
  });
}
