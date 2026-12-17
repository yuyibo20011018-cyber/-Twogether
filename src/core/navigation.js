export function registerCoreNavigation(game) {
  function go(l, x = l === 4 ? 3.55 : l === 0 ? 9.91 : l === 2 ? 5.21 : l === 3 ? .49 : -1.53, z = l === 4 ? .36 : l === 0 ? 13.4 : l === 2 ? 4.32 : l === 3 ? 3.57 : 1) {
    const parking = l === 0 && z > 10;
    game.resetTiming();
    game.clearRegions();
    game.grid16 = null;
    game.towers16 = [];
    game.cast17 = {};
    game.lin17 = null;
    for (let n of Object.values(game.signs17)) n.hidden = true;
    if (game.world) {
      game.dog.removeFromParent();
      for (let o of game.people) {
        o.userData.companion = false;
        o.removeFromParent();
      }
      game.world.traverse(o => {
        if (o.isInstancedMesh) o.dispose();
      });
      game.scene.remove(game.world);
    }
    game.$('#pins').replaceChildren();
    game.pins = [];
    game.motions = [];
    game.returnSpot = null;
    game.level = l;
    game.wide11 = false;
    game.seed = 128;
    game.moving = [];
    game.done = null;
    game.prop = null;
    game.action = '';
    game.until = 0;
    game.idle = game.clock;
    game.crumbs = [];
    game.blocks = [];
    game.targets = [];
    game.world = game.holder = game.group(game.scene);
    game.lamps = [];
    game.weather();
    if (l < 4) game.outside();
    if (l === 5) game.terrace10();else if (l === 6) game.interior10();else if (l === 4) game.community13();else if (l === 0) {
      game.yard();
      game.beds19();
      game.mark("出门去小区", 9.95, 1, 15.84, () => move(9.95, 15.84, () => go(4, -22, 14.6)), 12);
    } else if (l === 1) {
      game.room();
      game.living();
    } else if (l === 2) game.dining();else game.beds();
    if (l) game.lightAt(x, 3.25, z, 1.31);
    game.batch(game.world, l === 4);
    if (game.data.tidy === game.day()) game.crumbs.forEach(o => o.visible = false);
    if (l === 4) game.hideLabels = true;
    if (l === 0 && !game.E13.running) game.hideLabels = false;
    if (l < 5) {
      game.walk10 = game.look10 = false;
      game.installActors();
      if (!game.playing9 && !game.E13.running && l !== 4) game.trip9();
    }
    game.prepare10();
    game.cat.position.set(x, .083, z);
    game.cat.rotation.y = parking ? Math.PI : .34;
    game.rot = l === 4 ? -.84 : l === 1 && !parking ? .62 : .06;
    game.tilt = l === 4 ? .48 : l === 1 && !parking ? .84 : l === 3 ? 1.032 : .93;
    game.zoom = 1;
    game.focus.set(x, .71, z);
    game.locate();
  }
  function visit(i) {
    if (game.spots[i][0] < 0) return game.detail(i);
    if (game.helpingActive() && i === 2 + (game.helping >> 1)) return game.taskPage(game.helping);
    game.watch(i);
    game.done = () => game.talk(i);
  }
  function route(X, Z, a = game.cat.position.x, b = game.cat.position.z) {
    if (game.level === 4) return game.route16(X, Z, a, b);
    let q = [[Math.round(a * 4), Math.round(b * 4), null]],
      seen = new Set(),
      best = q[0],
      min = 1e5;
    for (let i = 0; i < q.length; i++) {
      let n = q[i],
        [x, z] = n,
        d = Math.hypot(x / 4 - X, z / 4 - Z);
      if (d < min) {
        min = d;
        best = n;
      }
      if (d < .18) break;
      for (let [u, v] of [[0, 1], [1, 0], [-1, 0], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
        let k = (x + u) * 512 + z + v;
        if (!seen.has(k) && game.free((x + u) / 4, (z + v) / 4) && (!u || !v || game.free(x / 4, (z + v) / 4) && game.free((x + u) / 4, z / 4))) {
          seen.add(k);
          q.push([x + u, z + v, n]);
        }
      }
    }
    let arr = [];
    while (best[2]) {
      arr.unshift([best[0] / 4, best[1] / 4]);
      best = best[2];
    }
    return arr;
  }
  function wake() {
    if (game.returnSpot) {
      game.cat.position.set(game.returnSpot[0], .09, game.returnSpot[1]);
      game.returnSpot = null;
    }
    if (game.action === 'nap' && !game.free(game.cat.position.x, game.cat.position.z)) game.cat.position.z = .4;
    game.action = '';
    game.idle = game.clock;
    game.until = 0;
    game.moving = [];
    game.done = null;
  }
  function move(x, z, fn) {
    if (game.level === 4 && game.wide11) {
      game.wide11 = false;
      game.rot = -.5;
      game.tilt = .7;
      game.zoom = 1.22;
      game.hud10();
    }
    wake();
    let a = game.cat.position.x,
      b = game.cat.position.z;
    const way = [];
    if (game.level === 0 && x > 1.85 && x < 8.4 && z > 1.29 && z < 5.5 && game.slide < 1) return game.shrine();
    if (game.level === 0 && a > 8.33 && b > -4.44 && x < 8.36 && z < 5.53 && game.free(x, z)) {
      way.push([9.92, -6.59]);
      if (x < 1.84) way.push([x, -6.57]);else if (z > -4.58) way.push([5, -6.5]);
    }
    for (let [u, v] of [...way, [x, z]]) {
      let leg = route(u, v, a, b);
      game.moving.push(...leg);
      if (leg.length) [a, b] = leg.at(-1);
    }
    game.done = fn;
  }
  function follow(ar, fn) {
    wake();
    let {
      x,
      z
    } = game.cat.position;
    for (let [a, b] of ar) {
      game.moving.push(...route(a, b, x, z));
      x = a;
      z = b;
    }
    game.done = fn;
    game.action = 'play';
  }
  Object.assign(game, {
    go,
    visit,
    route,
    wake,
    move,
    follow
  });
  return function initialize() {
    game.ray = new game.T.Raycaster();
    game.plane = new game.T.Plane(game.v(0, 1, 0), 0);
  };
}
