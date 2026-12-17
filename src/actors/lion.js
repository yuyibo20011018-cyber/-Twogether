export function registerActorsLion(game) {
  function updateLionPose(p, dt) {
    if (game.level === 1 && game.action === 'play' && game.moving.length) {
      let t = game.moving[Math.min(4, game.moving.length - 1)];
      game.ball.position.set(t[0], .34 + .32 * Math.abs(Math.sin(game.clock * 7)), t[1]);
    } else if (game.level === 1) game.ball.position.lerp(game.v(-1.36, .32, 1.79), dt * 8);
    let napTime = game.action === 'nap',
      bounce = game.walk ? .064 * Math.abs(Math.sin(game.clock * 13)) : game.action === 'hop' ? .31 * Math.abs(Math.sin(game.clock * 7)) : .014 * Math.sin(game.clock * 3);
    if (!napTime) p.y = (game.level === 4 && Math.abs(p.x + 22) < 4.32 && Math.abs(p.z + 11.5) < 5.43 ? .16 : .09) + bounce;
    game.cat.scale.y = game.size * (napTime ? .54 + .019 * Math.sin(game.clock * 2) : 1);
    game.head.rotation.x = napTime ? .4 : game.action === 'eat' ? .63 + .21 * Math.sin(game.clock * 8) : -.13 + Math.sin(game.clock * 3) * .037;
    game.head.rotation.z = .045 * Math.sin(game.clock * 1.82);
    game.head.rotation.y = game.level === 4 && !game.walk && !game.action ? .24 * Math.sin(game.clock * .79) : 0;
    game.tail.rotation.y = Math.sin(game.clock * 2.8) * .56;
    game.tail.rotation.x = napTime ? 1 : .11 * Math.sin(game.clock * 3);
    for (let o of game.eyes) o.visible = !napTime && game.clock % 4.3 > .12;
    game.feet.forEach((o, i) => {
      o.position.y = .22 + (game.walk ? .124 * Math.max(0, Math.sin(game.clock * 13 + (i === 0 || i === 3 ? 0 : Math.PI))) : 0);
    });
    return napTime;
  }
  Object.assign(game, {
    updateLionPose
  });
}
