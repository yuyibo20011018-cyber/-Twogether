export function registerCorePerformance(game) {
  // Sample one second at a time. Require sustained pressure and slower recovery.
  let pressure = 0, bad = 0, good = 0, previous, samples = [];
  function resetTiming() {
    pressure = bad = good = game.frames = game.since = 0;
    previous = undefined;
    samples.length = 0;
    game.lastSunHD = -Infinity;
  }
  function trackFrame(time) {
    if (previous !== undefined && time > previous) samples.push(time - previous);
    previous = time;
    if (game.since == null || !samples.length) game.since = time;
    const elapsed = time - game.since;
    if (elapsed < 1000) return;
    const fps = samples.length * 1000 / elapsed;
    samples.sort((a,b) => a-b);
    const p95 = samples[Math.ceil(samples.length * .95)-1];
    bad = fps < 54 || p95 > 26 ? bad + 1 : 0;
    good = fps >= 58 && p95 <= 20 ? good + 1 : 0;
    if (bad >= 2 || good >= 4) {
      pressure = Math.max(0, Math.min(2, pressure + (bad >= 2 ? 1 : -1)));
      bad = good = 0;
    }
    game.frameStats = { fps, p95, pressure, shadowMs: [32, 50, 83][pressure] };
    if(game.r.isWebGLRenderer&&!game.bench&&game.canvas&&typeof game.resize==='function'){
      // Lower fill cost only under sustained load. Leave the selected quality
      // preset and localStorage untouched and avoid resize thrashing.
      const adaptive=game.adaptive22||0
      const next=fps<16&&pressure===2?2:fps<26&&pressure>=1?Math.max(1,adaptive):
        fps>44&&pressure<2?Math.max(0,adaptive-1):adaptive
      if(next!==adaptive){game.adaptive22=next;game.resizeNext22=true}
    }
    const meter = game.$('#fps');
    meter.textContent = fps.toFixed(1) + ' FPS';
    meter.title = '95% 帧耗时 ≤ ' + p95.toFixed(1) + ' ms';
    samples.length = 0;
    game.since = time;
  }
  function renderHomeHD(time) {
    if (game.r.isWebGLRenderer && game.tier > 0) {
      game.sun.shadow.autoUpdate = false;
      if (game.lastSceneHD !== game.world || time - game.lastSunHD >= [32, 50, 83][pressure] || game.sun.shadow.needsUpdate || !game.sun.shadow.map) {
        game.sun.shadow.needsUpdate = true;
        game.lastSunHD = time;
        game.lastSceneHD = game.world;
      }
    }
    game.r.render(game.scene, game.cam);
  }
  Object.assign(game, {
    renderHomeHD, trackFrame, resetTiming
  });
  return function initialize() {
    resetTiming();
    game.last = 0;
    game.nextAuto = 0;
    game.lastFloorHD = -99;
    game.lastSunHD = -Infinity;
    game.lastSceneHD = null;
    document.addEventListener('visibilitychange', () => {
      game.last = performance.now();
      resetTiming();
    });
  };
}
