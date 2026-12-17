export function registerUiHud(game) {
  function ding(f = 550) {
    if (!game.data.sound || !window.AudioContext) return;
    game.ac ??= new AudioContext();
    let o = game.ac.createOscillator(),
      g = game.ac.createGain();
    o.type = 'sine';
    o.frequency.value = f;
    o.frequency.exponentialRampToValueAtTime(f * 1.5, game.ac.currentTime + .15);
    g.gain.setValueAtTime(.068, game.ac.currentTime);
    g.gain.exponentialRampToValueAtTime(.001, game.ac.currentTime + .37);
    o.connect(g).connect(game.ac.destination);
    o.start();
    o.stop(game.ac.currentTime + .4);
  }
  function icon(k, c = 'none') {
    return '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="' + c + '"><path d="' + game.icons[k] + '"/></svg>';
  }
  function btn(el, t, fn, cl = '') {
    let b = document.createElement('button');
    b.innerHTML = t;
    b.className = cl;
    b.onclick = () => {
      ding();
      fn();
    };
    game.$(el).append(b);
    return b;
  }
  function stats() {
    game.$('#name').textContent = game.data.name;
    let needs = [],
      labels = ['饱腹', '饮水', '心情'],
      tips = ['去吃饭', '补点水', '陪它玩'];
    game.$('#meters').innerHTML = ['food', 'water', 'mood'].map((k, i) => {
      let color = ['#e39431', '#4fa6ce', '#e66f72'][i],
        n = game.data[k],
        low = n <= (i === 2 ? 40 : 35);
      if (low) needs.push(tips[i]);
      return '<i class="' + (low ? 'low' : '') + '"><span style="color:' + color + '">' + icon(k, 'currentColor') + '</span>' + labels[i] + '<span class="rail"><span style="width:' + n + '%;background:' + (low ? '#d8442a' : color) + '"></span></span><strong>' + n + '</strong></i>';
    }).join('');
    if (game.data.litter > 0) needs.push('猫砂待清理 × ' + game.data.litter);
    game.$('#monitor').textContent = needs.length ? '提醒 · ' + needs.join('，') : '状态良好 · 猫砂干净';
    game.save();
  }
  Object.assign(game, {
    ding,
    icon,
    btn,
    stats
  });
  return function initialize() {
    game.icons = {
      map: 'M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
      sound: 'M3 9h4l5-5v16l-5-5H3z M16 8q4 4 0 8M19 5q6 7 0 14',
      mute: 'M3 9h4l5-5v16l-5-5H3z M16 9l6 6m-6 0 6-6',
      help: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9 9a3 3 0 1 1 5 2l-2 2v1m0 3v.2',
      camera: 'M3 7h4l2-3h6l2 3h4v13H3zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
      bag: 'M9 6V4a3 3 0 0 1 6 0v2M4 12a8 7 0 0 1 16 0v8q0 2-2 2H6q-2 0-2-2z M8 21v-6h8v6M10 9h4',
      food: 'M2 11h20q-1 9-10 9T2 11 M5 8q1-4 4-2 3-5 6 0 3-1 4 2Z',
      water: 'M12 2Q4 12 5 15a7 7 0 0 0 14 0Q20 12 12 2Z',
      mood: 'M12 21 3 12C-2 4 8 1 12 7c4-6 14-3 9 5Z'
    };
    game.rooms9 = [['小波书桌', 3, 12.38, 4.97, 1.57, 11.23, 5.23, [['阅读', 'read'], ['写代码', 'code'], ['模拟操作', 'game']]], ['客厅', 1, -1.44, .36, .38, -.96, 1.65, [['清洁', 'dust'], ['收纳', 'nest'], ['陪猫', 'toy'], ['整理礼物', 'gift']]], ['花园', 0, 3.33, -7.26, 2.75, 3.96, -6.3, [['浇水', 'water'], ['清扫', 'dust'], ['采花', 'gift']]], ['厨房', 2, 4.34, -2.36, 1.57, 3, -1.18, [['清洁', 'dust'], ['烹饪', 'cook'], ['装盘', 'cup']]], ['湖畔', 4, 1.23, -1.03, .4, 2.17, .47, [['热身', 'dance'], ['跳绳', 'jump'], ['运球', 'ball']]], ['阳光房', 1, -10.27, -5.54, -1.25, -9.25, -5.67, [['清洁', 'dust'], ['收纳', 'nest'], ['陪猫', 'toy']]], ['茶室', 0, 3.22, -2.04, 1.57, 4.16, -3.64, [['擦桌', 'dust'], ['斟茶', 'cup'], ['会客', 'tea']]]];
    game.samples9 = [['做一个小游戏', '读懂规则', '编写逻辑', '运行测试'], ['给 Lion 整理小窝', '清理猫毛', '更换软垫', '邀请咪试睡'], ['照料小花圃', '给花浇水', '清理落叶', '收集花束'], ['晚餐的清蒸鱼', '清洗食材', '蒸熟鱼肉', '装盘上桌'], ['湖边体能课', '活动肩膀', '跳绳练习', '运球练习'], ['猫咪护理', '清理猫砂', '整理用品', '陪咪放松'], ['午后茶会', '擦净茶桌', '冲泡新茶', '招待客人']];
    game.esc9 = x => String(x).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
    game.plans9 = {
      items: [],
      awards: []
    };
    game.playing9 = null;
    game.queue9 = [];
    game.paused9 = false;
    game.saveFail9 = false;
    try {
      game.plans9 = JSON.parse(localStorage.getItem('lionStudio9')) || game.plans9;
    } catch {}
  };
}
