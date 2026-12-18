export function registerTasksPlanner(game) {
  function update13() {
    let p = game.$('#activity13');
    if (!p) return;
    let q = game.E13.queue[game.E13.index],
      j = q && game.job13(q.id);
    p.hidden = !game.E13.running;
    if (game.E13.running && j) {
      game.$('#activityName13').textContent = j.name + (game.E13.queue.length > 1 ? ' · 待办 ' + (game.E13.queue.length - 1) : '');
      game.$('#activityInfo13').textContent = (game.E13.paused ? '已暂停 · ' : game.E13.stage === 'travel' ? '正在前往 · ' : '') + (game.E13.summary || '') + (game.E13.stage === 'action' ? '  ' + game.time13(q.seconds - game.E13.elapsed) : '');
      game.$('#pause13').textContent = game.E13.paused ? '继续' : '暂停';
    }
  }
  function bind13() {
    game.$("#pause13").onclick = () => {
      game.E13.paused = !game.E13.paused;
      game.E13.lastWall = performance.now();
      if (!game.E13.paused && game.E13.retry) {
        let r = game.E13.retry;
        game.E13.retry = null;
        r();
      }
      update13();
    };
    game.$("#skip13").onclick = () => {
      if (game.E13.running) {
        game.E13.paused = false;
        finish13(true);
      }
    };
    game.$("#stop13").onclick = stop13;
  }
  function panel13() {
    const p = game.$('#planner13');
    p.hidden = !p.hidden;
    if (!p.hidden) drawPlanner13();
  }
  function drawPlanner13() {
    const p = game.$('#planner13');
    p.innerHTML = '<header><strong>Lion 的活动安排</strong><button id="hidePlanner13" aria-label="收起">×</button></header><div id="choices13"></div><label class="duration13">持续时间 <select id="duration13"><option value="default">按活动默认</option><option value="10">10 秒体验</option><option value="60">1 分钟</option><option value="300">5 分钟</option><option value="1200">20 分钟</option><option value="1800">30 分钟</option><option value="3000">50 分钟</option><option value="custom">自定义</option></select><input id="custom13" type="number" min="10" max="14400" value="90" aria-label="自定义秒数" hidden></label><div id="queue13"></div><div class="row13"><label><input type="checkbox" id="loop13"> 循环</label><label>姿态 <select id="pose13"><option value="natural">按活动自动切换</option><option value="four">四足行走</option><option value="upright">直立行走</option></select></label></div><div class="row13"><button id="clear13">清空</button><button id="start13" class="solid13">开始执行</button></div>';
    let filters = document.createElement('nav');
    filters.id = 'filter17';
    game.$('#choices13').before(filters);
    for (let [label, k] of [['全部', 0], ['小镇', 4], ['街坊', 1], ['家庭', 2], ['户外', 3]]) {
      let b = game.btn('#filter17', label, () => {
        game.$('#choices13').scrollTop = 0;
        Array.from(game.$('#choices13').children).forEach((el, i) => {
          let id = game.jobs13[i].id;
          el.hidden = !!k && k !== (game.special19[id] ? 4 : game.errands17[id] ? 1 : ['dad', 'mom', 'ball', 'eat', 'nap', 'garden'].includes(id) ? 2 : 3);
        });
        for (let o of filters.children) o.classList.toggle('solid13', o === b);
      });
      if (!k) b.className = 'solid13';
    }
    game.$('#hidePlanner13').onclick = () => p.hidden = true;
    game.$('#duration13').onchange = () => game.$('#custom13').hidden = game.$('#duration13').value !== 'custom';
    game.jobs13.forEach(j => {
      let b = game.btn('#choices13', j.icon + ' ' + j.name + '<small>' + game.notes14[j.id] + (game.charges19[j.id] ? ' · 花费 ' + game.charges19[j.id] + ' 币' : game.pay19[j.id] ? ' · +' + game.pay19[j.id] + ' 币' : '') + '</small>', () => {
        let val = game.$('#duration13').value,
          seconds = val === 'default' ? j.seconds : val === 'custom' ? Math.max(10, Math.min(14400, +game.$('#custom13').value || 60)) : +val;
        game.E13.queue.push({
          id: j.id,
          seconds
        });
        game.persist13();
        drawQueue13();
        game.$('#start13').textContent = game.E13.running ? '继续观看' : '开始执行 (' + game.E13.queue.length + ')';
      });
      b.className = 'choice13';
    });
    game.$('#loop13').checked = game.E13.loop;
    game.$('#loop13').onchange = e => {
      game.E13.loop = e.target.checked;
      game.persist13();
    };
    game.$('#pose13').value = game.E13.pose;
    game.$('#pose13').onchange = e => {
      game.E13.pose = e.target.value;
      game.persist13();
    };
    game.$('#clear13').onclick = () => {
      stop13();
      game.E13.queue = [];
      game.persist13();
      drawQueue13();
    };
    game.$('#start13').onclick = () => {
      if (game.E13.queue.length) {
        p.hidden = true;
        if (!game.E13.running) startTasks13();
      }
    };
    drawQueue13();
  }
  function drawQueue13() {
    let q = game.$('#queue13');
    if (!q) return;
    game.$('#start13').textContent = game.E13.running ? '继续观看' : '开始执行';
    q.replaceChildren();
    if (!game.E13.queue.length) {
      q.textContent = '清单为空，点上面的活动添加。';
      return;
    }
    game.E13.queue.forEach((a, i) => {
      let line = document.createElement('div');
      line.className = 'queueRow13';
      let t = document.createElement('span');
      t.textContent = (i === 0 && game.E13.running ? '进行中 · ' : '') + game.job13(a.id).name + ' · ' + game.time13(a.seconds);
      let detail = document.createElement('small');
      detail.textContent = game.notes14[a.id];
      t.append(detail);
      line.append(t);
      let del = document.createElement('button');
      del.textContent = '×';
      del.ariaLabel = '移除 ' + game.job13(a.id).name;
      del.onclick = () => {
        if (game.E13.running && i === 0) stop13();
        game.E13.queue.splice(i, 1);
        game.persist13();
        drawQueue13();
      };
      line.append(del);
      q.append(line);
    });
  }
  function startTasks13() {
    stop13();
    game.pins.forEach(p => p.el.hidden = true);
    game.auto10 = false;
    game.hideLabels = true;
    game.E13.running = true;
    game.E13.paused = false;
    game.cat.rotation.order = 'YXZ';
    game.E13.index = 0;
    game.E13.stage = 'travel';
    nextTask13();
    game.hud10();
  }
  function stop13() {
    if (!game.E13.running) return;
    game.E13.running = false;
    game.E13.paused = false;
    game.E13.retry = null;
    cleanProps13();
    game.wake();
    game.cat.rotation.x = 0;
    game.cat.rotation.z = 0;
    game.E13.summary = '';
    update13();
    game.hud10();
  }
  function finish13(skipped = false) {
    game.E13.retry = null;
    let q = game.E13.queue[game.E13.index];
    if (q && !skipped) {
      game.settle19(q.id);
      let who = game.errands17[q.id]?.[5] || {
        dad: '爸爸',
        mom: '妈妈',
        tennis: '小波',
        ball: '姐姐',
        shop: '妈妈'
      }[q.id];
      if (who) {
        game.memory12(who, game.notes14[q.id]);
        game.data.mood = Math.min(100, game.data.mood + 6);
        game.stats();
      }
      game.award9('activity13' + q.id, game.job13(q.id).name, 'Lion 的日常');
      game.data.history13 ??= [];
      game.data.history13.unshift({
        name: game.job13(q.id).name,
        date: game.day(),
        seconds: q.seconds
      });
      game.data.history13 = game.data.history13.slice(0, 60);
      game.save();
    }
    cleanProps13();
    game.wake();
    game.E13.queue.shift();
    if (game.E13.loop && !skipped && !['guest20', 'tale20'].includes(q.id) && !game.charges19[q.id] && q.id !== 'store19') game.E13.queue.push({
      ...q
    });
    game.E13.index = 0;
    game.persist13();
    if (!game.E13.queue.length) {
      game.E13.running = false;
      if (game.level === 0) game.hideLabels = false;
      game.E13.summary = '';
      update13();
      game.hud10();
    } else nextTask13();
    drawQueue13();
    game.speak(game.job13(q.id).name + (skipped ? ' · 已跳过' : ' · 已完成' + game.result19), 3);
    if (!skipped && ['guest20', 'tale20'].includes(q.id)) {
      if (!game.E13.running && !game.dialog.open) game.show(q.id === 'guest20' ? '星邮差的礼物' : '奇遇完成' + game.result19, game.m20.lastText, [[q.id === 'guest20' ? '现在使用' : '查看背包', q.id === 'guest20' ? game.guest20 : game.bag], ['收好', () => {}]]);else game.speak(game.m20.lastText, 4);
    }
    if (!skipped && q.id === 'store19' && !game.dialog.open) game.closet19(true);
  }
  function cleanProps13() {
    game.E13.cue = null;
    game.E13.follow = null;
    game.E13.after = null;
    game.zoom = 1;
    const p = game.E13.props;
    if (!p) return;
    p.reset?.();
    if (p.npc) {
      let o = p.npc.o;
      o.rotation.x = 0;
      if (p.id === 'puppy') for (let j = 0; j < 4; j++) o.getObjectByName('Shin' + j).rotation.x = 0;
      if (p.id === 'kitten') o.getObjectByName('KittyHead').rotation.x = 0;
      if (game.errands17[p.id]?.[6] != null) o.rotation.y = Math.PI;
    }
    for (let g of p.remove || []) g.removeFromParent();
    game.E13.props = null;
    game.cat.rotation.x = 0;
    game.cat.rotation.z = 0;
    game.cat.rotation.order = 'YXZ';
    if (game.level === 1 && game.ball) game.ball.position.set(-1.36, .32, 1.79);
  }
  function move13(x, z, cb) {
    // Collidable grid route. It refuses to play the next action unless the destination was reached.
    game.move(x, z, () => {
      if (!game.E13.running) return;
      if (Math.hypot(game.cat.position.x - x, game.cat.position.z - z) > .8) {
        game.E13.summary = '前方有障碍，任务已暂停';
        game.E13.retry = () => move13(x, z, cb);
        game.E13.paused = true;
        update13();
        return;
      }
      cb?.();
    });
  }
  function toHome13(cb) {
    if (game.level === 1) return cb();
    if (game.level === 7) return game.leave7(() => game.toHome13(cb));
    if (game.level === 4) return game.through15(true, true, cb);
    if (game.level === 0) return game.through15(true, true, cb);
    // Stairs in the original house remain accessible through the existing interior.
    game.E13.summary = '走到楼梯口，回一楼';
    let down = () => {
      game.go(1, -5.69, 4.53);
      cb();
    };
    if (game.level === 2) return game.move13(5.21, 4.32, down);
    if (game.level === 3) return game.move13(.45, 3.76, down);
    down();
  }
  function toOutside13(x, z, cb) {
    if (game.level === 7) return game.leave7(() => game.toOutside13(x, z, cb));
    if (game.level === 4) {
      game.E13.summary = '沿小区道路前往' + (z === -14.8 ? '网球场' : z === 8.15 ? '菜店' : z === 14.6 ? '庭院' : '湖畔');
      game.move13(x, z, cb);
      return;
    }
    if (game.level === 0) {
      let leave = () => game.move13(9.95, 15.84, () => {
        game.go(4, ...game.gate13);
        game.move13(x, z, cb);
      });
      if (game.cat.position.x < 8.4 && game.cat.position.z < -4.6) return game.move13(9.92, -6.56, leave);
      return leave();
    }
    if (game.level !== 1) return game.toHome13(() => game.toOutside13(x, z, cb));
    game.E13.summary = '从客厅推门出去';
    game.move13(...game.arrival13, () => {
      game.go(0, ...game.front13);
      game.E13.summary = '沿花径穿过连廊出门';
      game.move13(9.92, -6.56, () => game.toOutside13(x, z, cb));
    });
  }
  function nextTask13() {
    if (!game.E13.running) return;
    let q = game.E13.queue[game.E13.index];
    if (!q) return stop13();
    game.E13.stage = 'travel';
    game.E13.elapsed = 0;
    game.E13.summary = '准备出发';
    game.E13.lastWall = performance.now();
    game.E13.phaseAt = game.clock;
    game.wide11 = false;
    game.hideLabels = true;
    game.bonus19 = 0;
    let reason = game.gate19(q.id);
    if (reason) {
      game.E13.running = false;
      game.E13.queue.shift();
      game.persist13();
      update13();
      game.hud10();
      drawQueue13();
      game.show(game.job13(q.id).name, reason, [['打开背包', game.bag], ...(q.id === 'ride19' ? [['切到上午 10 点', () => {
        game.data.minute = 600;
        game.refreshTime(true);
        game.quick13('ride19');
      }]] : []), ['小镇', game.town19], ['活动清单', () => {
        game.$('#planner13').hidden = false;
        drawPlanner13();
      }]]);
      return;
    }
    if (q.id === 'tale20' && game.m20.choice == null) {
      game.E13.running = false;
      game.E13.queue.shift();
      game.persist13();
      update13();
      game.hud10();
      drawQueue13();
      game.guest20();
      return;
    }
    if (game.errands17[q.id]) {
      game.travel17(q.id);
      update13();
      return;
    }
    let start = () => game.beginAction13(q.id);
    if (q.id === 'ball' || q.id === 'dad' || q.id === 'mom') toHome13(() => move13(-1.3, 1.8, start));else if (q.id === 'garden') game.garden14(start);else if (q.id === 'nap') toHome13(() => move13(-3.29, 3.45, start));else if (q.id === 'eat') toHome13(() => move13(-4.83, .66, start));else if (q.id === 'fish') toOutside13(3.75, -9, start);else if (q.id === 'tennis') toOutside13(-22, -14.8, start);else if (q.id === 'cycle') toOutside13(-4, 11.7, start);else if (q.id === 'shop') toOutside13(-11, 8.15, start);else toOutside13(2.45, -1.25, start);
    update13();
  }
  Object.assign(game, {
    update13,
    bind13,
    panel13,
    drawPlanner13,
    drawQueue13,
    startTasks13,
    stop13,
    finish13,
    cleanProps13,
    move13,
    toHome13,
    toOutside13,
    nextTask13
  });
  return function initialize() {
    game.gate13 = [-22, 14.6];
    game.front13 = [-5.37, -5.1];
    game.arrival13 = [-5.37, -4.02];
  };
}
