export function registerActivitiesStudio(game) {
  function save9() {
    try {
      game.store19.setItem('lionStudio9', JSON.stringify(game.plans9));
    } catch {
      game.saveFail9 = true;
    }
  }
  function award9(key, title, detail) {
    if (game.plans9.awards.some(a => a.key === key)) return;
    game.plans9.awards.unshift({
      key,
      title,
      detail,
      date: game.day()
    });
    save9();
    game.ding(940);
  }
  function date9(d, offset) {
    let t = new Date(d + 'T12:00:00');
    t.setDate(t.getDate() + offset);
    return t.toLocaleDateString('sv-SE');
  }
  function pane9(title) {
    game.show(title, '', []);
    game.dialog.scrollTop = 0;
    game.$('section p').remove();
    game.$('section').insertAdjacentHTML('beforeend', '<div id="studio"></div>');
  }
  function desk9(date = game.day()) {
    pane9('空间任务');
    let list = game.plans9.items.filter(q => q.date === date),
      todo = list.filter(q => !q.done);
    game.$('#studio').innerHTML = '<div id="dates9"><button>‹</button><input aria-label="任务日期" type="date"><button>›</button></div><div id="tabs9"></div><div id="list9"></div>';
    let input = game.$('#dates9 input');
    input.value = date;
    input.onchange = () => {
      if (input.value) desk9(input.value);
    };
    game.$('#dates9 button').onclick = () => desk9(date9(date, -1));
    game.$('#dates9 button:last-child').onclick = () => desk9(date9(date, 1));
    game.btn('#tabs9', '整理笔记', () => game.office10(date));
    game.btn('#tabs9', '＋ 新任务', () => editor9(date), 'action');
    game.btn('#tabs9', '成就墙 · ' + game.plans9.awards.length, wall9);
    if (date !== game.day()) game.btn('#tabs9', '今天', () => desk9());
    if (!list.length) {
      game.$('#list9').innerHTML = '<article>这天还没有任务。选择角色和房间，再把目标拆成几步，角色会逐步演示。</article>';
      game.btn('#list9', '试试「做一个小游戏」', () => editor9(date));
    }
    list.forEach(q => {
      let id = 'box' + game.plans9.items.indexOf(q),
        box = document.createElement('article');
      box.id = id;
      game.$('#list9').append(box);
      box.innerHTML = '<strong>' + game.esc9(q.title) + '</strong><small>' + game.names[q.actor] + ' · ' + game.rooms9[q.room][0] + ' · ' + (q.done ? '已获勋章' : q.index + ' / ' + q.steps.length + ' 步') + '</small><div>' + q.steps.map((a, i) => (i < q.index ? '✓ ' : '') + game.esc9(a.text)).join(' › ') + '</div>';
      if (!q.done) {
        game.btn('#' + id, q.index || q.spent ? '继续观看' : '开始观看', () => run9([q]), 'action');
        if (!q.raw) game.btn('#' + id, '编辑', () => editor9(date, q));
      }
      if (q.raw) {
        if (q.done) game.btn('#' + id, '查看清单', () => game.office10(date));
        game.btn('#' + id, '删除笔记', () => game.show('删除本地笔记', '会移除这条任务、原文和整理结果，已解锁的勋章会保留。', [['取消', () => desk9(date)], ['删除', () => {
          game.plans9.items.splice(game.plans9.items.indexOf(q), 1);
          save9();
          desk9(date);
        }]]));
      } else game.btn('#' + id, '复制到明天', () => editor9(date9(date, 1), q, true));
    });
    game.btn('#studio', '导出当日清单', () => game.download10('Lion-' + date + '.md', '# ' + date + '\n\n' + list.map(q => '* [' + (q.done ? 'x' : ' ') + '] ' + q.title + ' · ' + game.names[q.actor] + ' · ' + game.rooms9[q.room][0] + '\n' + q.steps.map((s, i) => '  * [' + (q.done || q.index > i ? 'x' : ' ') + '] ' + s.text).join('\n')).join('\n')));
    if (todo.length) game.btn('#studio', '连续观看 · ' + todo.length + ' 项', () => run9(todo), 'action');
    game.$('#studio').insertAdjacentHTML('beforeend', '<small>' + (game.saveFail9 ? '浏览器未允许存储，当前进度仅在本次有效。' : '进度保存在此浏览器。观看模拟时请保持页面可见。') + '</small>');
  }
  function editor9(date, q, copy = false) {
    pane9(q && !copy ? '编辑任务' : '新建空间任务');
    let room = q?.room ?? 0,
      steps = q ? q.steps.map(a => ({
        ...a
      })) : [];
    game.$('#studio').innerHTML = '<label>任务名称<input id="title9" maxlength="26" placeholder="给这次挑战取个名字"></label><label>安排日期<input id="date9" type="date"></label><div class="pair9"><label>角色<select id="actor9">' + game.names.slice(0, 4).map((n, i) => '<option value="' + i + '">' + n + '</option>').join('') + '</select></label><label>空间<select id="room9">' + game.rooms9.map((a, i) => '<option value="' + i + '">' + a[0] + '</option>').join('') + '</select></label></div><small>技能拆分 · 选择动作、填写步骤与时长（秒）</small><div id="parts9"></div><div id="editNav"></div><small id="warn9"></small>';
    game.$('#date9').value = date;
    game.$('#actor9').value = q?.actor ?? 2;
    game.$('#room9').value = room;
    game.$('#title9').value = q?.title || '';
    function template() {
      let [title, ...items] = game.samples9[room];
      game.$('#title9').value = title;
      steps = items.map((text, index) => ({
        text,
        index,
        seconds: 8
      }));
      draw();
    }
    function draw() {
      game.$('#parts9').replaceChildren();
      steps.forEach((step, i) => {
        let line = document.createElement('div');
        line.className = 'step9';
        game.$('#parts9').append(line);
        line.innerHTML = '<select aria-label="动作 ' + (i + 1) + '">' + game.rooms9[room][7].map(([t], j) => '<option value="' + j + '">' + t + '</option>').join('') + '</select><input aria-label="步骤 ' + (i + 1) + '" maxlength="24" placeholder="步骤 ' + (i + 1) + '"><input aria-label="秒数 ' + (i + 1) + '" type="number" min="3" max="3600"><button aria-label="移除步骤 ' + (i + 1) + '">×</button>';
        let [sel, title, dur, del] = line.children;
        sel.value = step.index;
        title.value = step.text;
        dur.value = step.seconds;
        sel.onchange = () => step.index = +sel.value;
        title.oninput = () => step.text = title.value;
        dur.oninput = () => step.seconds = +dur.value;
        del.onclick = () => {
          if (steps.length > 1) {
            steps.splice(i, 1);
            draw();
          }
        };
      });
    }
    if (q) draw();else template();
    game.$('#room9').onchange = () => {
      let old = room;
      room = +game.$('#room9').value;
      if (game.$('#title9').value === game.samples9[old][0] && steps.every((a, i) => a.text === game.samples9[old][i + 1] && a.seconds === 8)) template();else {
        steps.forEach(a => a.index = Math.min(a.index, game.rooms9[room][7].length - 1));
        draw();
      }
    };
    game.btn('#editNav', '＋ 步骤', () => {
      if (steps.length < 12) {
        steps.push({
          text: '',
          index: 0,
          seconds: 8
        });
        draw();
      } else game.$('#warn9').textContent = '每项任务最多 12 步。';
    });
    game.btn('#editNav', '套用空间示例', template);
    function commit(start) {
      let title = game.$('#title9').value.trim(),
        actor = +game.$('#actor9').value,
        d = game.$('#date9').value;
      if (!title || !d || steps.some(a => !a.text.trim() || a.seconds < 3 || a.seconds > 3600 || !Number.isInteger(a.seconds))) {
        game.$('#warn9').textContent = '请填写日期、任务和全部步骤，每步 3 至 3600 整秒。';
        return;
      }
      let target = q && !copy ? q : {
        id: Date.now() + '_' + Math.random()
      };
      if (!q || copy) game.plans9.items.push(target);
      Object.assign(target, {
        actor,
        title,
        room,
        date: d,
        steps,
        index: 0,
        spent: 0,
        done: false
      });
      save9();
      if (start) run9([target]);else desk9(d);
    }
    game.btn('#studio', '返回', () => desk9(date));
    game.btn('#studio', '保存', () => commit(false));
    game.btn('#studio', '保存并观看', () => commit(true), 'action');
    if (q && !copy && (q.spent || q.index)) game.$('#warn9').textContent = '编辑后保存会从第一步重新开始。';
  }
  function wall9() {
    pane9('成就墙');
    game.$('#studio').innerHTML = '<small>共 ' + game.plans9.awards.length + ' 枚勋章 · 空间任务、家务和每日挑战</small><div id="medals9"></div>';
    if (!game.plans9.awards.length) game.$('#medals9').innerHTML = '<article>完成第一项任务，点亮你的第一枚勋章。</article>';
    for (let [i, a] of game.plans9.awards.entries()) {
      let el = document.createElement('div');
      el.innerHTML = '<span style="--ribbon:' + ['#458775', '#c26150', '#536da1', '#905990'][i % 4] + '">' + ['★', '✤', '✦', '❀'][i % 4] + '</span><strong>' + game.esc9(a.title) + '</strong><small>' + game.esc9(a.detail) + '<br>' + game.esc9(a.date) + '</small>';
      game.$('#medals9').append(el);
    }
    game.btn('#studio', '空间任务', () => desk9(), 'action');
    game.btn('#studio', '活动册', game.club);
  }
  function run9(items) {
    game.dialog.close();
    game.keys = {};
    game.queue9 = items.slice();
    game.timerMode = false;
    game.helping = -1;
    game.guide(0);
    game.paused9 = false;
    document.body.classList.add('watch9');
    next9();
  }
  function next9() {
    game.playing9 = game.queue9.shift();
    stage9();
  }
  function stage9() {
    let q = game.playing9,
      [place, f, x, z, a, u, w] = game.rooms9[q.room];
    game.go(f, u, w);
    game.zoom = .69;
    game.rot = [-.6, .23, .15, -.55, -.32, .19, .1][q.room];
    game.tilt = .63;
    let bar = game.$('#live9');
    bar.innerHTML = '<small>' + game.names[q.actor] + ' · ' + place + '　待播 ' + game.queue9.length + '</small><strong>' + game.esc9(q.title) + '</strong><div id="doing9"></div><progress></progress><div class="ctrl9"></div>';
    game.btn('.ctrl9', '暂停', () => {
      game.paused9 = !game.paused9;
      game.$('.ctrl9 button').textContent = game.paused9 ? '继续' : '暂停';
      save9();
    });
    game.btn('.ctrl9', '退出并保存', () => leave9(false));
    game.$('#doing9').textContent = q.index + 1 + ' / ' + q.steps.length + '　' + q.steps[q.index].text;
    renderProgress9();
  }
  function renderProgress9() {
    let q = game.playing9,
      step = q.steps[q.index],
      bar = game.$('#live9 progress');
    bar.max = step.seconds;
    bar.value = q.spent;
    game.$('#doing9').textContent = q.index + 1 + ' / ' + q.steps.length + '　' + step.text + ' · ' + Math.ceil(step.seconds - q.spent) + ' 秒';
  }
  function leave9(finished) {
    let q = game.playing9;
    game.playing9 = null;
    game.queue9 = [];
    save9();
    document.body.classList.remove('watch9');
    game.$('#live9').replaceChildren();
    game.go(game.level, game.cat.position.x, game.cat.position.z);
    if (game.auto10 && finished) {
      game.hop10 = game.clock + 3;
      game.status10 = '勋章已解锁';
      game.hud10();
      return;
    }
    if (!finished) {
      game.auto10 = false;
      game.hud10();
      return desk9(q.date);
    }
    if (q.raw) return game.office10(q.date);
    game.show('勋章已解锁', q.title + ' · ' + game.names[q.actor] + '完成了 ' + q.steps.length + ' 个步骤。', [['查看成就墙', wall9], ['回到任务', () => desk9(q.date)], ['继续逛逛', () => {}]]);
  }
  function advance9(dt) {
    let q = game.playing9;
    if (!q || game.paused9 || document.hidden) return;
    let last = Math.floor(q.spent);
    q.spent += dt;
    if (q.spent >= q.steps[q.index].seconds) {
      q.index++;
      q.spent = 0;
      game.ding(700);
      if (q.index === q.steps.length) {
        if (q.raw) q.result10 = game.organize10(q);
        q.done = true;
        award9('space' + q.id, q.title, game.names[q.actor] + ' · ' + game.rooms9[q.room][0] + ' · ' + q.steps.length + ' 步');
        if (game.queue9.length) next9();else leave9(true);
      } else stage9();
      save9();
    } else if (last !== Math.floor(q.spent)) {
      renderProgress9();
      save9();
    }
  }
  Object.assign(game, {
    save9,
    award9,
    date9,
    pane9,
    desk9,
    editor9,
    wall9,
    run9,
    next9,
    stage9,
    renderProgress9,
    leave9,
    advance9
  });
  return function initialize() {
    game.$('#tasks9').onclick = () => desk9();
    window.addEventListener('pagehide', () => {
      if (game.playing9) save9();
    });
    game.titles = ['小鱼贪吃蛇', '六宫数独', '猫爪合成 · 2048'];
    game.goals = ['一局吃到 5 条鱼', '填满一盘数独', '合成一块 64'];
    game.pick9 = a => a[Math.floor(Math.random() * a.length)];
    game.session = null;
  };
}
