(function () {
  const screen = document.getElementById('startScreen'),
    msg = document.getElementById('stageText'),
    bar = document.getElementById('startMeter'),
    retry = document.getElementById('retryLion'),
    hint = document.getElementById('renderState');
  window.lionSoft = location.hash.startsWith('#soft');
  let stopped = false,
    ready = false;
  retry.textContent = lionSoft ? '以普通模式重试' : '兼容模式启动';
  retry.onclick = () => {
    const home=location.hash.match(/^#(?:soft-)?(fish|(?:walk|home|bridge|willow|causeway|pavilion|lotus)22|(?:waters|shop|bay|river|pit|sea|lake)23|world-[0-9a-f]{32}|tour19-TW18_[a-zA-Z0-9_-]+)$/)
    location.hash = home ? (lionSoft?'':'soft-')+home[1] : lionSoft ? 'normal' : 'soft';
    location.reload();
  };
  window.lionFail = function (e) {
    if (stopped) return;
    stopped = true;
    screen.hidden = false;
    bar.hidden = true;
    retry.hidden = false;
    msg.textContent = '游戏未能继续运行。' + String(e && e.message || e || '请重新打开文件').slice(0, 165);
    hint.textContent = '请确认文件已完整下载，或尝试切换模式。';
    console.error(e);
  };
  addEventListener('error', e => {
    if (e.message) lionFail(e.error || e.message);
  });
  addEventListener('unhandledrejection', e => lionFail(e.reason));
  window.lionStep = function (label, n) {
    if (!stopped) {
      msg.textContent = label;
      bar.value = n;
    }
    return new Promise(resolve => setTimeout(resolve, 16));
  };
  window.lionDone = function () {
    if (!stopped) {
      ready = true;
      screen.hidden = true;
    }
  };
  lionStep('正在准备本地游戏', 12);
  setTimeout(() => {
    if (!ready && !stopped) {
      retry.hidden = false;
      hint.textContent = '等待时间较长，可以切换渲染模式。';
    }
  }, 7500);
})();
