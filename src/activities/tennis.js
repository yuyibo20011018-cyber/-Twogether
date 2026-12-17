export function registerActivitiesTennis(game) {
  function tennis13() {
    let a = game.companion14(2, -22, -8.2, Math.PI);
    a.position.y = .16;
    let rak = game.racket13(),
      other = game.racket13(),
      b = game.makeObj13(() => game.egg(0xd5ee52, 0, 0, 0, .21, .21, .21));
    let p = game.E13.props = {
      type: 'tennis',
      actor: a,
      rak,
      other,
      b,
      remove: [rak, other, b],
      round: 0,
      u: 0,
      from: -21.5,
      to: -24.4,
      start: -22
    };
    game.cat.position.set(-22, .165, -14.8);
    game.cat.rotation.set(0, 0, 0);
    game.rot = .11;
    game.tilt = .92;
    game.E13.summary = '小波准备接发球';
    rally14(p, 0);
  }
  function rally14(p, dt) {
    let a = p.actor;
    if (!p.grip) {
      p.grip = game.makeObj13(() => {
        game.twig(game.v(-.35, -.26, -.43), game.v(0, .04, 0), .056, 0x9e6437);
        game.egg(game.white, -.23, -.16, -.29, .16, .18, .18);
      }, p.rak);
      p.fromZ = -14.21;
      p.toZ = -9.66;
      p.startZ = a.position.z;
      p.duration = 1.72;
    }
    p.u += Math.min(dt, .33) / p.duration;
    if (p.u >= 1) {
      p.u -= 1;
      p.round++;
      if (p.round % 2) game.bonus19++;
      p.from = p.to;
      p.fromZ = p.toZ;
      let recv = p.round % 2 ? game.cat : a,
        side = p.round % 2 ? -1 : 1;
      p.start = recv.position.x;
      p.startZ = recv.position.z;
      let [dx, depth] = [[1.9, 1.78], [.7, 3.76], [-2.25, 3.95], [2.24, 1.67], [.45, 2.32], [-1.47, 3.48], [2.16, 3.62], [.45, 1.82], [-1.6, 1.69], [-2.28, 3.67]][(p.round - 1) % 10];
      p.to = -22 + dx + (Math.random() - .5) * .36;
      p.toZ = -11.5 + side * (depth + .2 * Math.random());
      p.duration = 1.27 + .085 * Math.abs(p.toZ - p.fromZ) + .055 * Math.abs(p.to - p.start);
    }
    let u = p.u,
      back = p.round % 2,
      receiver = back ? game.cat : a,
      s = back ? 1 : -1,
      f = game.T.MathUtils.smoothstep(u, .03, .92);
    let tx = p.to - s * .5,
      tz = p.toZ - s * .59;
    receiver.position.x = game.T.MathUtils.lerp(p.start, tx, f);
    receiver.position.z = game.T.MathUtils.lerp(p.startZ, tz, f);
    let yaw = Math.atan2(tx - p.start, tz - p.startZ),
      swing = Math.sin(Math.PI * Math.min(1, u * 3)) * .67,
      prep = Math.sin(Math.PI * Math.max(0, u - .68) / .32) * .45;
    for (let [o, r, k, h] of [[game.cat, p.rak, 1, .61], [a, p.other, -1, 1.01]]) {
      let angle = o === receiver ? -prep : swing,
        base = k === 1 ? 0 : Math.PI;
      let turn = o === receiver ? Math.atan2(Math.sin(yaw - base), Math.cos(yaw - base)) * .74 * Math.sin(Math.PI * Math.min(1, u / .91)) : 0;
      o.rotation.y = base + turn;
      r.position.copy(o.position).add(game.v(.5, h - o.position.y, .59).applyAxisAngle(game.v(0, 1, 0), o.rotation.y));
      r.rotation.set(k * angle, turn, 0);
    }
    a.getObjectByName('Right2').rotation.x = -1.38 + (back ? swing : -prep);
    game.stride14(a, 2, game.E13.elapsed * 14, back ? 0 : .48 * Math.sin(Math.PI * u));
    game.feet.forEach((o, i) => o.position.y = .22 + (back ? .14 * Math.max(0, Math.sin(17 * game.E13.elapsed + i * 3)) : 0));
    let x = game.T.MathUtils.lerp(p.from, p.to, u),
      z = game.T.MathUtils.lerp(p.fromZ, p.toZ, u);
    let start = back ? 1.67 : 1.27,
      end = back ? 1.27 : 1.67;
    let net = (-11.5 - p.fromZ) / (p.toZ - p.fromZ),
      bounce = net + (1 - net) * .55,
      b = u / bounce,
      c = (u - bounce) / (1 - bounce);
    let y = u < bounce ? game.T.MathUtils.lerp(start, .26, b) + 1.85 * Math.sin(Math.PI * b) : game.T.MathUtils.lerp(.26, end, c) + .32 * Math.sin(Math.PI * c);
    p.b.position.set(x, y, z);
    game.head.rotation.y = Math.atan2(x - game.cat.position.x, z - game.cat.position.z) * .6;
    game.E13.summary = (back ? 'Lion ' : '小波') + (Math.abs(p.toZ + 11.5) < 2.45 ? '上前截短球' : '退后接深球') + ' · 回击 ' + p.round + ' 次';
  }
  Object.assign(game, {
    tennis13,
    rally14
  });
}
