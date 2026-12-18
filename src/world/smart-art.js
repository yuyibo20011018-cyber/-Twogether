export function registerSmartArt(game) {
  // Each visit rebuilds the world. Keep model references local to that visit.
  const visits = new WeakMap();
  function lamp(key, x, y, z) {
    const shade = game.mesh(game.cone, 0xbd9063, x, y, z, .83, .42, .83);
    const unlit = shade.material;
    shade.userData.dynamic = true;
    game.cyl(0x704124, x, y + .35, z, .049, .37);
    game.cyl(0x88533b, x, y + .54, z, .28, .06);
    game.cyl(0x996539, x, y - .21, z, .84, .034);
    const bulb = game.egg(0xffeb9b, x, y - .2, z, .42, .29, .42);
    bulb.userData.dynamic = true;
    bulb.material = game.glow20;
    // The entrance has an existing night lamp. Share both renderer handles.
    const hall = key === 'hall';
    let soft = hall && game.lamps.find(a => a[0] === 9.97 && a[2] === 6.97);
    let point = soft && game.world.children.find(a => a.isPointLight && a.position.x === 9.97 && a.position.z === 6.97);
    if (!soft) {
      soft = [x, y - .3, z, 1];
      game.lamps.push(soft);
    }
    if (!point) {
      point = new game.T.PointLight(0xffc067, 0, 7.5, 1.75);
      point.position.set(x, y - .34, z);
      game.holder.add(point);
    }
    return s => {
      bulb.visible = s[key];
      shade.material = s[key] ? game.glow20 : unlit;
      point.intensity = s[key] ? (game.night ? 12 : 7) : 0;
      soft[3] = s[key] ? 1.27 : 0;
    };
  }
  function living(s) {
    // Draw from both sides of the existing north window behind the flower pots.
    const rail = game.holder;
    const curtains = [-1, 1].map(side => {
      const panel = game.holder = game.group(rail);
      panel.position.set(-2.03 + side * 2.19, 0, -4.464);
      for (let i = 0; i < 12; i++) {
        const x = -side * (i + .5) * .183;
        game.box(i % 2 ? 0xe99d62 : 0xf5bc78, x, 2.28, i % 2 * .034, .185, 2.72, .06);
        game.box(0xffdfaa, x, 1.12, .06, .185, .09, .021);
      }
      game.batch(panel);
      game.holder = rail;
      return panel;
    });
    game.box(0xfffbec, -6.69, 3.87, -.08, .43, .56, 2.15, .09);
    game.box(0x5a7374, -6.471, 3.72, -.08, .02, .085, 1.87);
    const vane = game.box(0xc0e4de, -6.431, 3.72, -.08, .086, .09, 1.9);
    vane.userData.dynamic = true;
    const air = game.holder = game.group(rail);
    game.box(0x1fcaaa, -6.463, 3.945, .696, .04, .061, .162);
    const gusts = [-1, 0, 1].map(i => game.egg(0x9fe6eb, -6.1, 3.48, -.08 + i * .5, .41, .043, .08, -.4));
    game.holder = rail;
    let width = s.curtain ? .12 : 1;
    return (state, dt) => {
      const target = state.curtain ? .12 : 1;
      width += Math.max(-dt, Math.min(dt, target - width));
      for (const c of curtains) c.scale.x = width;
      air.visible = state.ac;
      vane.rotation.z = state.ac ? -.68 : 0;
      if (air.visible) gusts.forEach((o, i) => {
        const t = (game.clock * .94 + i * .29) % 1;
        o.position.set(-6.26 + t, 3.62 - t * .54, o.position.z);
        o.scale.x = .48 * Math.sin(Math.PI * t);
      });
    };
  }
  game.smartArt16 = (dt = 0) => {
    const s = game.smart16?.state;
    if (!s || !game.world || game.level < 0 || game.level > 2) return;
    let effects = visits.get(game.world);
    if (!effects) {
      const original = game.holder;
      game.holder = game.group(game.world);
      try {
        if (game.level === 0) effects = [lamp('hall', 11.34, 2.62, 6.04)];
        if (game.level === 1) effects = [lamp('light', -2.92, 3.64, .3), living(s)];
        if (game.level === 2) effects = [lamp('dining', -3.29, 3.7, -1.73)];
        game.batch(game.holder);
        visits.set(game.world, effects);
      } finally {
        game.holder = original;
      }
    }
    for (const effect of effects) effect(s, dt);
  };
}
