export function registerCoreQuality(game) {
  function resize() {
    let original = Math.min(devicePixelRatio, innerWidth < 820 ? 1.24 : 1.65);
    let ratio = Math.min(original, [.76, 1, original][game.tier], Math.sqrt([680000, 1450000, Infinity][game.tier] / (innerWidth * innerHeight)));
    if (game.r.isWebGLRenderer && game.tier === 2 && innerWidth >= 820 && devicePixelRatio === 1)
      ratio = Math.max(1, Math.min(1.6, Math.sqrt(5600000 / (innerWidth * innerHeight))));
    if (game.adaptive22 && game.r.isWebGLRenderer && !game.bench)
      ratio=Math.min(ratio,Math.sqrt((game.adaptive22===2?410000:780000)/(innerWidth*innerHeight)))
    const key = [innerWidth, innerHeight, ratio, game.tier].join('/');
    if (game.lastViewport !== key || game.lastRenderer !== game.r) {
      game.r.setPixelRatio(ratio);
      game.r.setSize(innerWidth, innerHeight);
      game.lastViewport = key;
      game.lastRenderer = game.r;
    }
    game.$('#backend').textContent = (game.r.isWebGLRenderer ? 'WebGL 2' : '软件渲染') + ' · ' + game.canvas.width + ' × ' + game.canvas.height + ' · ' + game.rates[game.tier];
  }
  function choose(i) {
    game.tier = i;
    game.adaptive22 = 0;
    game.mode.value = String(i);
    let size = [512, 1024, innerWidth < 820 ? 1024 : 2048][i];
    if (game.sun.shadow.mapSize.x !== size && game.sun.shadow.map) {
      game.sun.shadow.map.dispose();
      game.sun.shadow.map = null;
    }
    game.sun.shadow.mapSize.set(size, size);
    game.r.shadowMap.enabled = i !== 0;
    game.sun.castShadow = i !== 0;
    game.sun.shadow.needsUpdate = true;
    game.frames = 0;
    game.since = 0;
    game.resetTiming();
    resize();
  }
  function finishBench(msg) {
    if (game.bench) choose(game.bench.old);
    game.bench = null;
    game.mode.disabled = false;
    game.run.textContent = '对比三档';
    game.results.textContent = msg;
  }
  function sample(time) {
    game.trackFrame(time);
    if (!game.bench) return;
    if (game.bench.scene !== game.world || game.bench.wide !== game.wide11 || game.dialog.open) return finishBench('场景变化，请重新测试。');
    if (!game.bench.start) game.bench.start = time;
    let t = time - game.bench.start;
    if (time - game.shown > 300) {
      game.shown = time;
      game.results.textContent = game.rates[game.tier] + ' · ' + (game.tier + 1) + '/3　剩余 ' + Math.max(0, Math.ceil((7000 - t) / 1000)) + ' 秒';
    }
    if (t < 1000) return;
    if (!game.bench.mark) {
      game.bench.mark = time;
      return;
    }
    game.bench.count++;
    if (time - game.bench.mark < 6000) return;
    game.bench.values.push(1000 * game.bench.count / (time - game.bench.mark));
    if (game.tier < 2) {
      choose(game.tier + 1);
      game.bench.start = game.bench.mark = game.bench.count = 0;
      return;
    }
    let values = game.bench.values,
      rec = values[2] >= 30 ? 2 : values[1] >= 30 ? 1 : 0;
    finishBench(values.map((v, i) => game.rates[i] + '　' + v.toFixed(1) + ' FPS').join('\n') + '\n建议选择「' + game.rates[rec] + '」' + (Math.max(...values) < 30 ? '，可再缩小窗口' : ''));
  }
  Object.assign(game, {
    resize,
    choose,
    finishBench,
    sample
  });
  return function initialize() {
    game.mode = game.$('#quality');
    game.run = game.$('#compare');
    game.results = game.$('#result');
    game.rates = ['流畅', '均衡', '原画质'];
    game.tier = 1;
    game.bench = null;
    game.frames = 0;
    game.since = 0;
    game.shown = 0;
    game.mode.onchange = () => {
      choose(+game.mode.value);
      try {
        localStorage.lionQuality = game.mode.value;
        localStorage.lionSoftQuality = game.r.isWebGLRenderer?"no":"yes";
      } catch {}
    };
    game.run.onclick = () => {
      if (game.bench) return finishBench('已停止，恢复测试前的画质。');
      if (!game.r.isWebGLRenderer) {
        game.results.textContent = '当前为软件渲染，建议先检查浏览器图形加速。';
        return;
      }
      game.bench = {
        old: game.tier,
        values: [],
        start: 0,
        count: 0,
        scene: game.world,
        wide: game.wide11
      };
      game.mode.disabled = true;
      game.run.textContent = '停止测试';
      game.results.textContent = '请保持视角和窗口大小不变';
      choose(0);
    };
    game.resizeHD = 0;
    window.onresize = () => {
      if (game.bench) finishBench('窗口大小变化，请重新测试。');
      cancelAnimationFrame(game.resizeHD);
      game.resizeHD = requestAnimationFrame(resize);
    };
    document.addEventListener('visibilitychange', () => {
      game.since = 0;
      if (game.bench) finishBench('窗口切换，请重新测试。');
    });
  };
}
