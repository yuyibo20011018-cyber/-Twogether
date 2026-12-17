export function registerCorePerformance(game) {
  function renderHomeHD(time) {
    if (game.r.isWebGLRenderer && game.tier > 0) {
      game.sun.shadow.autoUpdate = false;
      if (game.lastSceneHD !== game.world || time - game.lastSunHD >= (game.slowHD ? 76 : 32) || game.sun.shadow.needsUpdate || !game.sun.shadow.map) {
        game.sun.shadow.needsUpdate = true;
        game.lastSunHD = time;
        game.lastSceneHD = game.world;
      }
    }
    game.r.render(game.scene, game.cam);
  }
  Object.assign(game, {
    renderHomeHD
  });
  return function initialize() {
    game.slowHD = false;
    game.last = 0;
    game.nextAuto = 0;
    game.lastFloorHD = -99;
    game.lastSunHD = -Infinity;
    game.lastSceneHD = null;
    document.addEventListener('visibilitychange', () => {
      game.last = performance.now();
      game.lastSunHD = -Infinity;
    });
  };
}
