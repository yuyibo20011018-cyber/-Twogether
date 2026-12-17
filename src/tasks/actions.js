export function registerTasksActions(game) {
  function beginAction13(id) {
    game.E13.stage = 'action';
    game.E13.elapsed = 0;
    game.E13.lastWall = performance.now();
    game.E13.phaseAt = game.clock;
    game.E13.summary = '开始活动';
    game.zoom = game.level === 4 ? .78 : .9;
    game.wide11 = false;
    if (id === 'fish') game.startFish13();else if (id === 'cycle') {
      game.bike13();
      game.E13.summary = '沿湖骑行';
    } else if (id === 'tennis') game.tennis13();else if (['dad', 'mom', 'ball', 'garden'].includes(id)) game.social14(id);else if (id === 'nap') {
      game.action = 'nap';
      game.end = Infinity;
      game.returnSpot = [game.cat.position.x, game.cat.position.z];
      game.cat.position.set(-3.48, .42, 3.45);
      game.E13.summary = '窝里睡着了';
    } else if (id === 'eat') {
      game.action = 'eat';
      game.end = Infinity;
      game.cat.rotation.y = -Math.PI / 2;
      game.E13.summary = '在自动喂食器旁吃饭';
    } else if (id === 'shop') game.shop15();else {
      game.E13.summary = '沿栈道散步';
      game.E13.props = {
        type: 'walk',
        remove: [],
        routeIndex: 0
      };
      walkLeg13();
    }
    game.update13();
  }
  function ballLeg13() {
    if (!game.E13.running || game.E13.stage !== 'action') return;
    let pts = [[-1.36, 1.79], [-.77, .18], [-.71, -1.64], [-1.36, 1.79]];
    let p = game.E13.props,
      x = pts[(p.n = (p.n || 0) + 1) % pts.length];
    game.move13(x[0], x[1], ballLeg13);
    game.action = 'play';
  }
  function walkLeg13() {
    if (!game.E13.running || game.E13.stage !== 'action') return;
    let p = game.E13.props,
      pts = [[2.5, -12], [2.5, -30], [2.5, 0], [2.5, 13], [2.5, 0]];
    game.move13(...pts[p.routeIndex++ % pts.length], walkLeg13);
  }
  function activityTick13(dt) {
    if (!game.E13.running) return;
    let q = game.E13.queue[game.E13.index];
    if (!q) return game.stop13();
    let now = performance.now(),
      delta = Math.min(2, Math.max(0, (now - game.E13.lastWall) / 1000));
    game.E13.lastWall = now;
    if (game.E13.paused || game.dialog.open || document.hidden) {
      if (game.E13.props?.type === 'tennis') game.rally14(game.E13.props, 0);
      return;
    }
    if (game.E13.cue) {
      let c = game.E13.cue;
      c.t += delta;
      c.frame?.(Math.min(1, c.t / c.d));
      if (c.t >= c.d) {
        game.E13.cue = null;
        c.next();
      }
      game.update13();
      return;
    }
    if (game.E13.stage === 'action') {
      let p = game.E13.props;
      game.E13.elapsed += p?.type === 'district' || p?.type === 'fish' || p?.type === 'tennis' || p?.type === 'shop' ? Math.min(dt, .33) : delta;
      if (p?.type === 'fish') {
        game.fishTick13(p);
      }
      if (p?.type === 'tennis') game.rally14(p, delta);
      if (p?.play) p.play(game.E13.elapsed);
      if (game.E13.elapsed >= q.seconds && !(p?.type === 'fish' && (['lift', 'land', 'release', 'miss', 'inspect', 'bait'].includes(p.stage) || p.stage === 'cast' && p.recast))) {
        if (p?.type === 'district') return game.end17(p);
        if (q.id === 'shop') return game.groceries14(p);
        if (q.id === 'tennis' || q.id === 'walk') return game.drink14(q.id === 'tennis');
        if (q.id === 'eat') {
          game.data.food = Math.min(100, game.data.food + 35);
          game.stats();
        }
        if (q.id === 'nap') {
          game.data.mood = Math.min(100, game.data.mood + 15);
          game.stats();
        }
        if (q.id === 'cycle') {
          game.E13.stage = 'return';
          game.E13.summary = '还车';
          game.move13(-4, 11.7, () => game.drink14(false));
          return;
        }
        game.finish13();
        return;
      }
    }
    game.update13();
  }
  function poseTick13() {
    if (game.E13.props?.type === 'carry') {
      let g = game.E13.props.gift;
      if (g.parent !== game.world) game.world.add(g);
      g.position.copy(game.cat.position).add(game.v(.45, .56, .13));
      g.rotation.y = game.cat.rotation.y;
    }
    if (!game.E13.running) return;
    let p = game.E13.props,
      up = game.E13.pose === 'upright' || game.E13.pose === 'natural' && (p?.type === 'fish' || p?.type === 'tennis' || p?.type === 'shop' && !p.placed || p?.type === 'cycle');
    if (game.E13.stage === 'action' && p?.type === 'fish') {
      game.cat.rotation.y = Math.PI / 2;
      up = true;
    }
    if (p?.type === 'tennis') {
      game.cat.position.y = .165;
      game.cat.rotation.x = 0;
      return;
    }
    if (p?.type === 'shop' && !p.placed) {
      if (p.basket.parent !== game.world) game.world.add(p.basket);
      p.basket.position.copy(game.cat.position).add(game.E13.stage === 'action' ? game.v(.49, .48, -.04) : game.v(.45, .44, .24));
    }
    if (p?.type === 'cycle' && game.level === 4) {
      p.bike.position.copy(game.cat.position);
      p.bike.position.y = .035;
      p.bike.rotation.y = game.cat.rotation.y;
      p.wheels.forEach(w => w.rotateZ(game.walk ? -.16 : 0));
      game.cat.position.y = .69;
      up = true;
    } else if (up && game.action !== 'nap' && game.action !== 'eat') game.cat.position.y = .32 + (game.walk ? .04 * Math.sin(game.clock * 12) : 0);
    game.cat.rotation.x = up && game.action !== 'nap' && game.action !== 'eat' ? -.67 : 0;
  }
  function more13() {
    game.show('更多', '', [['口袋小镇', game.town19], ['家人', () => game.show('和谁一起玩？', '', game.names.slice(0, 4).map((n, i) => [n, () => game.family14(i)]))], ['去庭院', () => {
      if (game.E13.running) game.stop13();
      game.through15(false, false);
    }], ['回客厅', () => {
      if (game.E13.running) game.stop13();
      if (game.level === 4 || game.level === 0) game.toDoor14();else game.go(1, ...game.arrival13);
    }], ['楼层与庭院', () => game.show('去哪里？', '', ['庭院', '一楼客厅', '二楼厨房', '三楼卧室', '小区'].map((n, i) => [n, () => {
      if (game.E13.running) game.stop13();
      if (i === 0) {
        game.through15(false, false);
      } else if (i === 4) game.coast11();else if (i === 1 && (game.level === 0 || game.level === 4)) game.toDoor14();else game.go(i);
    }]))], [game.hideLabels ? '显示互动提示' : '收起互动提示', () => {
      game.hideLabels = !game.hideLabels;
      game.labels();
    }], ['湖畔手记', game.journal12], ['成就墙', game.wall9], ['鱼获记录', () => {
      let s = game.social12();
      game.show('鱼获记录', game.fishNames13.map(f => f + ' ' + (s.fish[f] || 0) + ' 尾').join('\n') + '\n最近钓获\n' + (s.lengths || []).join('\n'), []);
    }], ['四季与时间', () => {
      if (game.E13.running) game.stop13();
      game.timeMenu();
    }], ['音效', () => {
      game.data.sound = !game.data.sound;
      game.save();
    }], ['精简小窗', () => game.miniMode10(1)]]);
  }
  Object.assign(game, {
    beginAction13,
    ballLeg13,
    walkLeg13,
    activityTick13,
    poseTick13,
    more13
  });
  return function initialize() {
    game.streets16 = [[-126, -87, -126, 16], [-106, -87, -106, 16], [-76, -87, -76, 19], [-49, -87, -49, 16], [-13, -87, -13, -34], [-128, -87, -9, -87], [-128, -64, -13, -64], [-128, -41, -13, -41], [-128, -18, -49, -18], [-128, 1, -49, 1], [-126, 16, -36, 16], [-132, -36, -106, -36], [-49, -29, -29, -29], [-45, 16, -45, 11], [-76, -52, -49, -52]];
    game.homes16 = [[28, -116, -76, 12], [21, -92, -76, 14], [15, -63, -76, 10], [12, -34, -76, 13], [11, -21, -76, 10], [20, -116, -52, 10], [14, -94, -52, 13], [13, -84, -52, 11], [7, -35, -52, 10], [42, -22, -52, 9], [41, -6, -52, 8], [27, -116, -27, 11], [19, -91, -29, 10], [36, -37, -35, 8], [35, -24, -35, 9], [34, -6, -37, 7], [26, -116, -8, 9], [23, -97, -8, 8], [18, -84, -8, 9], [25, -116, 8, 6], [22, -91, 8, 7], [17, -81, 8, 6], [10, -63, 8, 6], [9, -55, 8, 5], [24, -101, 8, 4]];
    game.sights16 = [['南门', -76, 16], ['西门', -128, -36], ['儿童乐园', -63, -23], ['花园', -62, -8], ['网球', -22, -14.8], ['菜店', -11, 8.2], ['湖畔', 2.5, -9], ['29 幢', -22, 14.6]];
    game.towers16 = [];
    game.grid16 = null;
  };
}
