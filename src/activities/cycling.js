export function registerActivitiesCycling(game) {
  function bike13() {
    let p = game.E13.props = {
      remove: [],
      type: 'cycle',
      wheels: [],
      routeIndex: 0
    };
    let bike = game.makeObj13(g => {
      for (let z of [-.58, .58]) {
        let wheel = game.makeObj13(w => {
          let ring = game.hoop(0x333d40, 0, 0, 0, .33, .043);
          ring.rotation.x = 0;
          for (let i = 0; i < 6; i++) {
            let a = i * Math.PI / 3;
            game.twig(game.v(0, 0, 0), game.v(Math.cos(a) * .30, Math.sin(a) * .30, 0), .019, 0xa7b5b4);
          }
          game.egg(0xddd8ca, 0, 0, 0, .09, .09, .1);
        }, g);
        wheel.position.set(0, .34, z);
        wheel.rotation.y = Math.PI / 2;
        p.wheels.push(wheel);
      }
      for (let [a, b] of [[[0, .34, -.58], [0, .8, -.15]], [[0, .8, -.15], [0, .34, .57]], [[0, .34, -.58], [0, .34, .57]], [[0, .48, .35], [0, 1.03, .47]]]) game.twig(game.v(...a), game.v(...b), .073, 0x3d8274);
      game.box(0x4f4b43, 0, .84, -.15, .31, .10, .32, .04);
      game.box(0x665548, 0, 1.04, .47, .62, .08, .09);
      game.box(0xb28a60, 0, .75, .68, .41, .27, .31, .04);
    });
    p.remove.push(bike);
    p.bike = bike;
    cycleLeg13();
  }
  function cycleLeg13() {
    if (!game.E13.running || game.E13.stage !== 'action') return;
    let p = game.E13.props,
      pts = [[2.35, 12], [2.35, 1], [2.35, -17], [2.35, -32], [2.35, -18], [2.35, 2], [2.35, 12], [-4, 11.7]],
      pt = pts[p.routeIndex++ % pts.length];
    game.move13(...pt, cycleLeg13);
  }
  function racket13(parent = game.world) {
    return game.makeObj13(g => {
      game.twig(game.v(0, 0, 0), game.v(0, .43, 0), .065, 0x86634d);
      let o = game.hoop(0xf4e1bd, 0, .66, 0, .24, .034);
      o.rotation.x = 0;
      o.scale.y = 1.25;
      for (let i = -2; i <= 2; i++) {
        game.box(0xc3d2c4, i * .073, .66, 0, .012, .40, .014);
        game.box(0xc3d2c4, 0, .66 + i * .082, 0, .40, .012, .014);
      }
    }, parent);
  }
  Object.assign(game, {
    bike13,
    cycleLeg13,
    racket13
  });
}
