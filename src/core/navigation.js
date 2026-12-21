export function registerCoreNavigation(game) {
  function go(l, x = l === 4 ? 3.55 : l === 0 ? 9.91 : l === 2 ? 5.21 : l === 3 ? .49 : -1.53, z = l === 4 ? .36 : l === 0 ? 13.4 : l === 2 ? 4.32 : l === 3 ? 3.57 : l === 1 ? .78 : 1) {
    game.closeDinner10?.()
    game.closePortrait9?.()
    game.clearDrive9()
    const parking = l === 0 && z > 10;
    game.resetTiming();
    game.viewCam22=null; game.walkEye22=false;
    game.clearRegions();
    game.grid16 = null;
    game.towers16 = [];
    game.cast17 = {};
    game.lin17 = null;
    for (let n of Object.values(game.signs17)) n.hidden = true;
    if (game.world) {
      if(game.level===4) game.world19.wheel=null;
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
    game.streetGoal=null;game.heldHeading=null;game.shopStreet7=null;game.level = l;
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
    if(game.profile19)game.scene.background.setHex(l===7&&game.shop7==='cottage19'?(game.night?0x283654:0xfff3dc):0xc8e4e5)
    if (l < 4) game.outside();
    if (l === 5) game.terrace10();else if (l === 6) game.interior10();else if (l === 7) game.shopRoom7();else if (l === 4) game.community13();else if (l === 0) {
      game.yard();
      game.beds19();
    } else if (l === 1) {
      game.room();
      game.living();
    } else if (l === 2) game.dining();else game.beds();
    if (l) game.lightAt(x, 3.25, z, 1.31);
    if(l===4){
      for(const z of [-44,-64,-84]){
        game.box(0xe7dcc0,-6.5,.023,z,13,.066,2.8)
        for(let x=-12;x<=-1;x++)game.box(0xc7bba2,x,.058,z,.025,.006,2.74)
      }
      game.buildCauseway11()
      game.buildPavilion14()
      game.buildBanks15()
      game.buildChannels23()
      game.buildCoast23()
      game.buildFishery23()
      game.buildAnglers23()
      game.buildTerrace15()
      game.buildStrollers15()
      game.buildMarina11()
      game.shore19()
    }
    if(l===0||l===4)game.parkedCar11()
    game.batch(game.world, l === 4);
    if(l===0)game.buildPond21?.()
    if(l===1||l===7&&game.shop7==="cottage19")game.buildTank20?.()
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
    game.rot = l === 4 ? (z>20.4?Math.PI+.26:.06) : l === 1 && !parking ? .62 : .06;
    game.tilt = l === 4 ? .64 : l === 1 && !parking ? .84 : l === 3 ? 1.032 : .93;
    game.zoom = 1;
    game.focus.set(x, .71, z);
    game.manualView=false;game.storeView=false;game.locate();
    game.setupDoors();game.preferredView()
  }
  function visit(i) {
    if (game.spots[i][0] < 0) return game.detail(i);
    if (game.helpingActive() && i === 2 + (game.helping >> 1)) return game.taskPage(game.helping);
    game.watch(i);
    game.done = () => game.talk(i);
  }
  function route(X, Z, a = game.cat.position.x, b = game.cat.position.z) {
    if (game.level === 4) return game.route16(X, Z, a, b);
    // Prefer paths that keep Lion's whole body (not just its centre) clear of furniture and walls;
    // fall back to the tight path only when the roomy one cannot get close to the target.
    let memo = new Map(),
      roomy = (x, z) => {
        let k = x * 7919 + z,
          r = memo.get(k);
        if (r == null) {
          r = game.free(x, z) && game.free(x + .2, z) && game.free(x - .2, z) && game.free(x, z + .2) && game.free(x, z - .2);
          memo.set(k, r);
        }
        return r;
      };
    let r = game.grid7(X, Z, a, b, roomy);
    if (r.d > .3) {
      let f = game.grid7(X, Z, a, b, game.free);
      if (f.d < r.d - .2) r = f;
    }
    return r.path;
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
      game.overview11();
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
