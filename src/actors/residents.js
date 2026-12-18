export function registerActorsResidents(game) {
  function residents14() {
    game.market15();
    game.hoops15(-18, 9.5, 0);
    game.hoops15(-29, 9, 1);
    for (let a of [['周叔', 'angler', 3.38, -33, 0], ['晨跑的小夏', 'runner', 1.1, 5, 3], ['陈阿姨', 'aunt', -6, 2.9, 1], ['散步的邻居', 'runner', -17, 17, 5]]) game.outdoorPerson12(...a);
    for (let a of [['橘子', 0xefaa52, -5.8, 9.9, 2], ['团团', 0x899aaa, 1.25, -4, 3], ['雪糕', 0xfff4da, -19, 15, 4]]) game.stray12(...a);
    for (let [x, z, n] of [[2, 13, '豆包'], [-14, -6, '煤球']]) {
      let g = game.dog.clone();
      game.world.add(g);
      g.visible = true;
      g.scale.setScalar(.68);
      g.rotation.set(0, 0, 0);
      let happy = 0;
      game.motions.push(()=>g.visible=!game.raining())
      game.targets.push([g, x + .92, z, () => {
        happy = game.clock + 4;
        game.memory12(n, '和 Lion 碰了碰鼻子');
        game.show(n,'它摇着尾巴，领你去找它的主人。',[['看看它的家',()=>game.neighborMenu(n==='豆包'?17:25)],['摸摸脑袋',()=>game.effect(n+' 摇摇尾巴。','mood',6)]])
      }]);
      game.motions.push(() => {
        let t = game.clock * .85,
          h = game.clock < happy;
        g.position.set(x + (h ? .24 : 0), .08 + (h ? .13 * Math.abs(Math.sin(7 * t)) : 0), z + (h ? 0 : .95 * Math.sin(t)));
        g.rotation.y = h ? 1.57 : Math.PI * .5 * (1 - Math.tanh(5 * Math.cos(t)));
        g.getObjectByName('Curl').rotation.y = Math.sin(game.clock * 8) * (h ? 1.2 : .5);
        for (let j = 0; j < 4; j++) g.getObjectByName('Shin' + j).rotation.x = .34 * Math.sin(8 * t + j * 3);
      });
    }
    game.mark('菜店', -11, 2, 7.4, () => game.quick13('shop'), 6);
    game.mark('看锦鲤', -18.5, 1, 4.15, () => game.quick13('garden'), 6);
  }
  function spot14({
    x,
    z
  }) {
    if (z > 28.8 && z < 36) for (let [id, s] of Object.entries(game.shops7)) if (Math.abs(x - s.x) < 4.4) {
      game.goShop7(id);
      return true;
    }
    if (x < -141.45 && Math.abs(z + 36) < 10) {
      game.invite17('school');
      return true;
    }
    let near = (X, Z, w, d) => Math.abs(x - X) < w && Math.abs(z - Z) < d;
    let id = near(-22, -11.5, 4.35, 5.4) ? 'tennis' : near(-9.5, 5.6, 2.3, 2.3) ? 'shop' : near(-4, 13, 2.9, 2.4) ? 'cycle' : near(-18.5, 4.15, 2.1, 1.33) ? 'garden' : near(4, -9, 1, 1.5) ? 'fish' : null;
    if (id) {
      game.show(game.job13(id).name, game.notes14[id], [['现在出发', () => game.quick13(id)], ['再逛逛', () => {}]]);
      return true;
    }
    if (near(-34, -6.55, 6, 5.1)) {
      game.toDoor14();
      return true;
    }
    if (near(-25.8, 5.1, 9.75, 5.8) || near(-22, 12, 1.4, 2.2)) {
      game.through15(false, false);
      return true;
    }
    return false;
  }
  function through15(home, task, cb, fish = false) {
    game.wide11 = false;
    game.rot = .03;
    game.tilt = 1;
    game.zoom = 1;
    game.hud10();
    let goLeg = task ? game.move13 : game.move;
    function walkPath(pts, finish) {
      if (!pts.length) return finish();
      let [x, z, title] = pts.shift();
      if (task) game.E13.summary = title;
      goLeg(x, z, () => {
        if (Math.hypot(game.cat.position.x - x, game.cat.position.z - z) > .83) return game.speak('前面有障碍，换个位置试试。');
        walkPath(pts, finish);
      });
    }
    function inside() {
      let pts = [],
        p = game.cat.position;
      if (p.z > 9.25) pts.push([9.92, 7.15, '穿过南门，经过月洞屏风']);
      if (p.z > 5.55) pts.push([9.92, 4.37, '从玄关进小门']);
      if (fish === 'farm') {
        if (p.x > 8.33 && p.z > -4.6) pts.push([9.92, -6.55, '穿过连廊去菜园']);
        pts.push([1.5, -7, '走到菜畦前']);
      } else if (fish) {
        if (p.x < 8.4 && p.z > -4.6) pts.push([4.98, -6.55, '从茶室北门走出来']);
        if (p.x < 8.4) pts.push([9.92, -6.55, '沿花径走向连廊']);
        pts.push([10.69, -2.13, '去连廊东边的锦鲤池']);
      } else {
        if (p.z > -4.6 && p.x > 8.38) pts.push([9.92, -6.55, '沿连廊向北走']);
        if (p.x < 8.4 && p.z > -4.6) pts.push([4.98, -6.55, '从茶室北门走出来']);
        if (!home || p.x > -4) pts.push([home ? -5.37 : 5, -6.55, '沿花径经过茶室北门']);
        if (home) pts.push([...game.front13, '走到红色门垫，进客厅']);
      }
      walkPath(pts, () => {
        if (home) {
          game.go(1, ...game.arrival13);
          cb?.();
        } else if (fish) {
          cb?.();
        } else {
          game.rot = .035;
          game.tilt = 1.15;
          game.zoom = 1.32;
          game.hideLabels = false;
          game.hud10();
          game.speak('到庭院了，左边是家门，右边是梅园。');
        }
      });
    }
    if (game.level === 0) return inside();
    if (game.level !== 4) {
      if (game.level === 1) return game.move(...game.arrival13, () => {
        game.go(0, ...game.front13);
        inside();
      });
      game.go(0, ...game.front13);
      return inside();
    }
    walkPath([[-22, 15.5, game.E13.follow === 2 ? '和小波走向院门' : game.E13.props?.type === 'shop' ? '提着菜篮走向院门' : '沿小区道路回家'], [-22, 14.6, '经过停车位']], () => {
      game.go(0, 9.92, 15.84);
      if (game.E13.follow === 2) {
        game.companion14(2, 9.92, 17, Math.PI);
        game.E13.trail = [game.cat.position.clone()];
      }
      inside();
    });
  }
  Object.assign(game, {
    residents14,
    spot14,
    through15
  });
}
