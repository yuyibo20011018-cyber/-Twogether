export function registerActorsCompanions(game) {
  function garden14(start) {
    if (game.level === 2 || game.level === 3) return game.toHome13(() => garden14(start));
    if (game.level === 1) return game.move13(...game.arrival13, () => {
      game.go(0, ...game.front13);
      garden14(start);
    });
    game.through15(false, true, start, true);
  }
  function companion14(i, x, z, yaw) {
    let a = game.people[i];
    game.world.add(a);
    a.visible = true;
    a.getObjectByName('gear')?.removeFromParent();
    a.userData.companion = true;
    a.rotation.set(0, yaw, 0);
    a.position.set(x, .09, z);
    a.scale.setScalar(game.heights[i]);
    for (let k of ['RLeg', 'LLeg', 'Right', 'Left']) a.getObjectByName(k + i).rotation.set(0, 0, 0);
    game.spots[i] = [game.level, x, z];
    return a;
  }
  function stride14(a, i, t, s) {
    a.getObjectByName('RLeg' + i).rotation.x = s * Math.sin(t);
    a.getObjectByName('LLeg' + i).rotation.x = -s * Math.sin(t);
  }
  function companions14(dt) {
    for (let i = 0; i < 4; i++) {
      let a = game.people[i];
      if (a.parent !== game.world || !a.userData.companion) continue;
      if (game.E13.follow === i) {
        let path = game.E13.trail,
          last = path.at(-1),
          p = game.cat.position;
        if (Math.hypot(last.x - p.x, last.z - p.z) > .12) path.push(p.clone());
        let step = dt * 9;
        while (path.length > 1 && step > 0 && a.position.distanceTo(game.cat.position) > 1.15) {
          let b = path[0],
            d = Math.hypot(b.x - a.position.x, b.z - a.position.z);
          if (d < .04) {
            path.shift();
            continue;
          }
          let yaw = Math.atan2(b.x - a.position.x, b.z - a.position.z);
          a.rotation.y = yaw;
          let ds = Math.min(step, d, Math.max(.005, a.position.distanceTo(game.cat.position) - 1.1));
          a.position.x += Math.sin(yaw) * ds;
          a.position.z += Math.cos(yaw) * ds;
          step -= ds;
          if (ds === d) path.shift();
        }
        stride14(a, i, game.clock * 10, game.walk ? .42 : 0);
      } else if (!game.E13.running || game.E13.props?.actor !== a) {
        a.rotation.x *= Math.exp(-dt * 4);
        a.position.y += (.09 - a.position.y) * Math.min(1, dt * 4);
        a.getObjectByName('Right' + i).rotation.x = -.34 + .14 * Math.sin(game.clock * 2);
        a.getObjectByName('Left' + i).rotation.x = -.25;
        stride14(a, i, 0, 0);
        if (a.position.distanceTo(game.cat.position) < 4) a.rotation.y = Math.atan2(game.cat.position.x - a.position.x, game.cat.position.z - a.position.z);
      }
    }
  }
  function social14(id) {
    let p = game.E13.props = {
      type: id,
      remove: []
    };
    game.E13.summary = game.notes14[id];
    if (id === 'garden') {
      game.cat.rotation.y = Math.PI / 2;
      game.zoom = .69;
      game.tilt = 1.03;
      game.rot = .07;
      game.E13.summary = '在连廊边看锦鲤游过来';
      p.play = t => {
        game.head.rotation.y = .45 * Math.sin(t);
        game.head.rotation.x = .36;
        game.tail.rotation.y = .7 * Math.sin(t * 3);
      };
      return;
    }
    let i = {
        dad: 0,
        mom: 1,
        ball: 3
      }[id],
      a = p.actor = companion14(i, id === 1 ? -1.67 : -1.32, id === 'ball' ? -.95 : .64, 0),
      arm = a.getObjectByName('Right' + i);
    game.cat.rotation.y = Math.PI;
    game.rot = .24;
    game.tilt = .73;
    game.zoom = .64;
    let wand;
    if (!i) {
      wand = game.makeObj13(() => {
        game.twig(game.v(0, 0, 0), game.v(-.32, -.52, .74), .036, game.wood);
        game.egg(game.pink, -.32, -.57, .74, .18, .22, .19);
      });
      p.remove.push(wand);
    }
    p.play = t => {
      let u = (1 - Math.cos(t * 2.5)) / 2;
      arm.rotation.x = -.62 - .62 * u;
      if (wand) {
        wand.position.set(-.99, 1.06 + u * .36, 1.03);
        wand.rotation.y = .38 * Math.cos(t * 2.5);
        game.cat.position.y = .09 + .33 * u ** 4;
        game.head.rotation.y = -wand.rotation.y;
        game.feet.filter(o => o.position.z > 0).forEach(o => o.position.y = .22 + u * .32);
      } else if (i === 1) {
        a.rotation.x = .47 + .08 * u;
        a.position.y = .09;
        arm.rotation.x = -.94;
        stride14(a, 1, Math.PI / 2, -.48);
        game.head.rotation.z = .28 * Math.sin(t * 3);
        game.head.rotation.y = -.45;
        game.cat.position.x = -1.26 + .13 * Math.sin(t * 3);
      } else {
        let f = (1 - Math.cos(t * 1.65)) / 2;
        game.ball.position.set(-1.28 + .32 * Math.sin(t * 1.65), .32 + .33 * Math.abs(Math.sin(t * 3.3)), -.32 + 2.45 * f);
        game.cat.position.z = .4 + 2.45 * f;
        game.cat.position.x = game.ball.position.x;
        game.cat.rotation.y = Math.PI;
        game.feet.forEach((o, j) => o.position.y = .22 + .11 * Math.max(0, Math.sin(t * 11 + j * 3)));
      }
    };
  }
  Object.assign(game, {
    garden14,
    companion14,
    stride14,
    companions14,
    social14
  });
}
