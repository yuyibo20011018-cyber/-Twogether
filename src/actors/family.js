export function registerActorsFamily(game) {
  function guide(n) {
    n = 0;
    game.stepNo = n;
    let el = game.$('#coach');
    el.hidden = !n;
    if (!n) {
      game.data.guided2 = true;
      game.save();
      return;
    }
    let [title, msg, cta, fn] = [[], ['先给咪添点水', '轻点走动，单指拖动视角，双指缩放。左上三项满分都是 100。饱腹低了要喂食，饮水低了要喝水，心情低了就陪玩。去西墙电视下方，试试蓝色自动饮水机。', '带咪喝水', () => {
      if (game.level !== 1) game.go(1);
      drink();
    }], ['认识家人', '饮水值已经更新。点下方小波的头像，选「一起追球」，看看心情有什么变化。', '找小波玩', () => game.visit(2)], ['从玄关出发', '家人头像下写着他们正在做什么。从停车区进大门，在屏风旁踩一下换鞋垫。', '去换鞋', () => {
      game.go(0);
      game.move(9.92, 6.91, game.shoes);
    }], ['穿过连廊', '顺着铺石路一直走到尽头。拖动可以环顾四周，点击地面就能走过去。', '走到转角', turn], ['向左转', '面朝北，向左进入花园。经过茶室北门，沿庭院向西走。滑开茶室的书柜，就能进佛堂。', '向左进庭院', leftTurn], ['从庭院回家', '沿花园走到红色门垫。穿过客房就能去北侧阳光房。', '进客厅', enterHome]][n];
    el.innerHTML = '<header>回家初体验　' + n + ' / 6<button>跳过</button></header><h3>' + title + '</h3><article>' + msg + '</article><button class="action">' + cta + '</button>';
    el.querySelector('header button').onclick = () => guide(0);
    el.querySelector('.action').onclick = fn;
  }
  function drink() {
    if (game.level !== 1) game.go(1);
    game.move(-4.83, -.77, () => {
      game.cat.rotation.y = -Math.PI / 2;
      game.eat(1);
    });
  }
  function turn() {
    if (game.level !== 0) game.go(0);
    game.move(9.86, -6.58, () => {
      game.cat.rotation.y = -1.57;
      game.speak('到庭院啦，沿花径向左走。');
      if (game.stepNo === 4) guide(5);
    });
  }
  function leftTurn() {
    if (game.level !== 0) game.go(0);
    game.move(-5.39, -6.55, () => {
      game.speak('前面红垫子通往客厅。');
      if (game.stepNo === 5) guide(6);
    });
  }
  function enterHome() {
    if (game.level === 0) return game.move(-5.37, -5.04, () => {
      game.go(1, -5.37, -4);
      enterHome();
    });
    if (game.level !== 1) game.go(1);
    game.move(-5.34, -2.43, () => {
      if (game.stepNo >= 3) guide(0);
      game.speak('到家啦！客房在西边，猫窝旁边可以上楼。', 5);
    });
  }
  function help() {
    game.show('在家里逛逛', '阳光房在客房北侧，猫砂盆在按摩椅旁。电视下方的机器会自动补水、补粮。Lion 在客厅附近饿了或渴了，会自己去吃喝。\n\n点顶部「平面图」切换楼层查看房间，点击房间自动寻路。点相机俯瞰本层，再点一次回到跟随视角。点击地面或用 WASD 移动，拖动旋转，滚轮缩放。\n\n饱腹、饮水不高于 35，心情不高于 40 时会提醒。', [['打开平面图', () => game.plan()], ['从停车区出发', () => game.go(0)], ['重玩引导', () => {
      game.go(1);
      guide(1);
    }]]);
  }
  function variations() {
    if (game.varietyDate === game.day()) return;
    game.varietyDate = game.day();
    if (game.data.random9?.date !== game.day()) {
      game.data.random9 = {
        date: game.day(),
        picks: Array.from({
          length: 4
        }, () => Math.floor(Math.random() * 3))
      };
      game.save();
    }
    const choices = [[[915, '整理猫玩具', '客厅', 1, -2.15, 1.81, .7, 'toy'], [915, '赏梅园', '梅园', 0, 14.55, -6.13, 2.6, 'cup'], [915, '泡第二壶茶', '茶室', 0, 3.22, -2.04, 1.57, 'tea']], [[885, '给花浇水', '花园', 0, .76, -7.38, 2, 'water'], [885, '看湖景', '金鸡湖', 4, 3.6, 2.74, 1.57, 'cup'], [885, '整理猫窝', '客厅', 1, -3.72, 2.78, -.71, 'nest']], [[990, '加练跳绳', '庭院', 0, 13.23, 12.2, -.33, 'jump'], [990, '练投篮运球', '活动区', 0, 12.89, 1.9, .32, 'ball'], [990, '回房打游戏', '小波房间', 3, 12.38, 4.97, 1.57, 'game']], [[1290, '整理礼物', '姐姐房', 3, -6.83, 4.12, .68, 'gift'], [1290, '逗咪玩', '客厅', 1, -1.37, 1.32, -.73, 'toy'], [1290, '夜游花园', '花园', 0, 4, -6.3, -.2, 'cup']]];
    choices.forEach((rows, i) => {
      game.routines[i] = game.routines[i].filter(a => a[0] !== rows[0][0]);
      game.routines[i].push(rows[game.data.random9.picks[i]]);
      game.routines[i].sort((a, b) => a[0] - b[0]);
    });
  }
  function chores() {
    if (game.data.choreDay !== game.day()) {
      game.data.choreDay = game.day();
      game.data.orders = [1, 0, 1, 0];
      game.save();
    }
    return game.data.orders;
  }
  function hud() {
    game.$('#daily').innerHTML = '<span>' + game.hm(game.nowMin()) + '</span> 家庭日程';
    game.$('#orders').textContent = '妈妈的任务  ' + chores().filter(n => n === 3).length + '/4';
  }
  function agenda() {
    let rows = game.current();
    game.show('家庭日程', (game.timerMode ? '快进中，关窗后每秒走 5 分钟' : game.data.minute == null ? '跟随设备时间' : '时间已固定') + ' · 点名字查看一整天', []);
    let s = game.$('section');
    s.insertAdjacentHTML('beforeend', '<div class="hours"><input type="time" id="watch" value="' + game.hm(game.nowMin()) + '"></div><div class="moments"></div><div class="lines"></div>');
    game.btn('.hours', '前往', () => {
      let a = game.$('#watch').value;
      if (a) jumpTime(+a.slice(0, 2) * 60 + +a.slice(3));
    }, 'action');
    game.btn('.hours', game.timerMode ? '暂停' : '快进', () => {
      let on = !game.timerMode;
      jumpTime(game.nowMin());
      game.timerMode = on;
    });
    for (let [n, t, i] of [[360, '换水', 0], [380, '上香', 0], [450, '遇霖霖', 4], [590, '看盘', 1], [855, '喝茶', 0], [960, '跳绳', 2], [1120, '团圆饭', 3], [1225, '写代码', 2], [1410, '熬夜', 2]]) game.btn('.moments', game.hm(n) + ' ' + t, () => jumpTime(n, i));
    rows.forEach(([m, a, l, f], i) => {
      let line = document.createElement('div');
      line.id = 'row' + i;
      game.$('.lines').append(line);
      game.btn('#row' + i, game.names[i] + '<small>' + l + ' · ' + a + '</small>', () => detail(i));
      game.btn('#row' + i, f < 0 ? '看日程' : '去看看', () => {
        if (f < 0) return detail(i);
        game.dialog.close();
        watch(i);
      });
    });
    game.btn('section', '妈妈的任务', orders, 'action');
    game.btn('section', '恢复本地时间', () => jumpTime(null));
    game.dialog.scrollTop = 0;
  }
  function detail(i) {
    game.show(game.names[i] + '的一天', '点一个时段，直接去看当时的场景。', [['返回家庭日程', agenda]]);
    game.$('section').insertAdjacentHTML('beforeend', '<div class="lines"></div>');
    game.routines[i].forEach(row => {
      let [m, a, l, f] = row;
      game.btn('.lines', game.hm(m) + '　' + a + '<small>' + l + '</small>', () => {
        if (f < 0) return game.show(a, game.names[i] + '正在外面，家里看不到。', [['返回日程', () => detail(i)]]);
        jumpTime(m, i);
      }, game.current()[i] === row ? 'action' : '');
    });
    game.dialog.scrollTop = 0;
  }
  function jumpTime(n, i) {
    game.dialog.close();
    game.timerMode = false;
    game.helping = -1;
    delete game.data.phase;
    if (n == null) delete game.data.minute;else game.data.minute = n;
    game.save();
    if (game.stepNo) guide(0);
    if (i != null) watch(i);else game.refreshTime();
  }
  function watch(i) {
    let [, a, l, f, x, z] = game.current()[i];
    if (f < 0) return detail(i);
    game.helping = -1;
    let [u, w] = i === 4 || a === '和霖霖聊天' ? [x + .8, z + 1.3] : {
      爸妈房: [-5.99, -1.82],
      姐姐房: [-6.25, 3.82],
      小波房间: [x > 10 ? 11.25 : 10.22, 4.28],
      餐厅: [.49, -.29],
      客厅: [-2, .78],
      佛堂: [4.04, 2.58],
      茶室: [4.16, -3.64],
      厨房: [3, -1.18]
    }[l] || [x, z + 1.35];
    game.go(f, u, w);
    game.zoom = f === 4 ? .75 : .79;
    game.tilt = f === 4 ? .46 : .71;
    game.rot = f === 4 ? -.42 : f === 3 ? -.54 : .15;
    if (!game.free(u, w)) {
      for (let d = .25; d < 5; d += .25) {
        let ok = false;
        for (let j = 0; j < 16; j++) {
          let X = u + d * Math.sin(j * 2.4),
            Z = w + d * Math.cos(j * 2.4);
          if (game.free(X, Z)) {
            game.cat.position.set(X, .08, Z);
            ok = true;
            break;
          }
        }
        if (ok) break;
      }
    }
    game.speak(game.hm(game.nowMin()) + ' · ' + game.names[i] + '在' + l + '，' + a, 2.1);
  }
  function orders() {
    let states = chores();
    game.show('妈妈的任务', '每天刷新，两人各有一件待办。替妈妈加派家务，或带咪到现场帮忙。', []);
    game.$('section').insertAdjacentHTML('beforeend', '<div class="lines"></div>');
    game.tasks.forEach(([t, msg], i) => game.btn('.lines', game.names[2 + (i >> 1)] + ' · ' + t + '<small>' + ['派给TA', '待接单', '去帮忙', '已完成 ✓'][states[i]] + '</small>', () => taskPage(i)));
    game.btn('section', '家庭日程', agenda);
    game.btn('section', '小游戏任务', game.club, 'action');
    game.dialog.scrollTop = 0;
  }
  function taskPage(i) {
    let [t, msg, f, x, z, a, b, k, m] = game.tasks[i],
      state = chores()[i],
      who = 2 + (i >> 1);
    let opts = [['返回任务单', orders]];
    function change(n) {
      chores()[i] = n;
      game.save();
      hud();
      taskPage(i);
    }
    if (state === 0) opts.unshift(['妈妈派给' + game.names[who], () => change(1)]);
    if (state === 1) opts.unshift([game.names[who] + '接下任务', () => change(2)]);
    if (state === 2) opts.unshift(['一起去做 · ' + game.hm(m), () => {
      jumpTime(m);
      game.helping = i;
      game.go(f, x, z);
      game.zoom = .74;
      game.speak('点「完成 · ' + t + '」完成妈妈的任务', 2.4);
    }]);
    game.show(t, state === 3 ? '妈妈说「辛苦啦，今晚给咪加餐！」' : msg + (state === 2 ? '\n会切到 ' + game.hm(m) + ' 的空闲时段。' : ''), opts, 1);
  }
  function finishTask(i) {
    if (chores()[i] !== 2 || game.helping !== i || game.level !== game.tasks[i][2]) return orders();
    if (Math.hypot(game.cat.position.x - game.tasks[i][3], game.cat.position.z - game.tasks[i][4]) > 1.2) return game.move(game.tasks[i][3], game.tasks[i][4], () => finishTask(i));
    game.award9('chore' + game.day() + '_' + i, game.tasks[i][0], game.names[2 + (i >> 1)] + ' · 家务');
    chores()[i] = 3;
    game.helping = -1;
    if (i === 0) {
      game.data.litter = 0;
      game.data.sand = (game.data.sand || 0) + 1;
    }
    if (i === 3) game.data.bed = ((game.data.bed || 0) + 1) % 3;
    game.save();
    game.go(game.level, game.cat.position.x, game.cat.position.z);
    game.effect('妈妈：谢谢' + game.names[2 + (i >> 1)] + '！咪也很开心。', 'mood', 12);
  }
  function neighbor() {
    return game.neighbor12();
    /* legacy */
    let known = game.data.met === game.day();
    game.show('霖霖和来喜', known ? '霖霖笑着说「它认得你了，刚才一路都在往这边跑。」' : '「早呀，小波！今天起这么早？它一出门就往你家拐，看来是在等咪。」', [['昨晚又写代码了', () => reply('那今天早点睡呀。明早还在这儿见？')], ['聊聊金鸡湖', () => reply('湖边起风了，沿着树荫走，能看到白帆。')], ['和来喜打招呼', () => {
      game.data.met = game.day();
      game.effect('来喜摇起卷尾巴，凑过来嗅了嗅。');
      game.dog.userData.happy = game.clock + 5;
    }]]);
    function reply(msg) {
      game.data.met = game.day();
      game.save();
      game.show('霖霖', msg, [['明早见！', () => game.effect('来喜轻轻叫了两声。')], ['去湖边看看', () => game.move(3.91, 1.03)]]);
    }
  }
  function animateFamily() {
    game.people.push(game.family.getObjectByName('Lin'));
    game.dog = game.family.getObjectByName('Shiba');
    game.names.push('霖霖');
    game.heights.push(.94);
    delete game.data.phase;
    game.$('#daily').onclick = agenda;
    game.$('#orders').onclick = orders;
    setInterval(() => {
      if (game.dialog.open || document.hidden || !game.world || game.playing9 || game.auto10 || game.E13.running || game.level >= 5) return;
      variations();
      if (game.timerMode && !game.moving.length && !game.done && !helpingActive()) {
        game.data.minute = (game.nowMin() + 5) % 1440;
        game.save();
      }
      hud();
      let key = game.current().map(a => a[0]).join() + game.day(),
        old = game.$('#weather').dataset.key;
      game.calendar();
      if ((key !== game.sceneKey || old !== game.season + ' ' + game.phase) && !game.moving.length && !game.done && !helpingActive()) {
        game.refreshTime(true);
      }
    }, 1000);
  }
  function helpingActive() {
    return game.helping >= 0 && chores()[game.helping] === 2;
  }
  function familyTick() {
    game.motions.forEach(f => f());
  }
  Object.assign(game, {
    guide,
    drink,
    turn,
    leftTurn,
    enterHome,
    help,
    variations,
    chores,
    hud,
    agenda,
    detail,
    jumpTime,
    watch,
    orders,
    taskPage,
    finishTask,
    neighbor,
    animateFamily,
    helpingActive,
    familyTick
  });
  return function initialize() {
    game.routines = [[[0, '熟睡', '爸妈房', 3, -4.78, -2.11, 0, 'sleep'], [360, '换净水', '佛堂', 0, 5, 3.32, 0, 'cup'], [375, '上香', '佛堂', 0, 5, 3.32, 0, 'incense'], [400, '吃早餐', '餐厅', 2, -5.72, -1.73, 1.57, 'meal'], [450, '出门上班', '公司', -1], [840, '招待茶友', '茶室', 0, 3.22, -2.04, 1.57, 'tea'], [975, '找猫玩具', '街边小店', -1], [1065, '带礼物回家', '玄关', 0, 10.1, 7, -.5, 'gift'], [1110, '吃晚饭', '餐厅', 2, -5.72, -1.73, 1.57, 'meal'], [1155, '刷抖音', '客厅', 1, -1.6, 4, 3.14, 'scroll'], [1200, '躺着看电视', '客厅', 1, .7, 1.89, 0, 'tv'], [1350, '睡觉', '爸妈房', 3, -4.78, -2.11, 0, 'sleep']], [[0, '熟睡', '爸妈房', 3, -3.76, -2.16, 0, 'sleep'], [350, '做早饭', '厨房', 2, 4.34, -2.36, 1.57, 'cook'], [435, '吃早饭', '餐厅', 2, -4.505, -3.83, .52, 'meal'], [480, '清理猫毛', '客厅', 1, -3.76, 2, .58, 'dust'], [570, '抱电脑看盘', '客厅', 1, -1.74, -3.18, 0, 'stock'], [690, '准备午餐', '厨房', 2, 4.34, -2.36, 1.57, 'cook'], [730, '吃午饭', '餐厅', 2, -4.505, -3.83, .52, 'meal'], [780, '午休', '爸妈房', 3, -3.76, -2.16, 0, 'sleep'], [840, '浇花', '花园', 0, .76, -7.38, 2, 'water'], [945, '湖边跳舞', '金鸡湖', 4, 1, -2.16, .24, 'dance'], [1035, '烧晚饭', '厨房', 2, 4.34, -2.36, 1.57, 'cook'], [1110, '吃晚饭', '餐厅', 2, -4.505, -3.83, .52, 'meal'], [1170, '收拾餐桌', '餐厅', 2, -1, -1.14, -1.85, 'dust'], [1230, '给猫铺窝', '客厅', 1, -3.72, 2.78, -.71, 'nest'], [1335, '睡觉', '爸妈房', 3, -3.76, -2.16, 0, 'sleep']], [[0, '熬夜打游戏', '小波房间', 3, 12.38, 4.97, 1.57, 'game'], [90, '补觉', '小波房间', 3, 8.51, 4.93, 0, 'sleep'], [405, '吃早饭', '餐厅', 2, -.86, -1.73, -1.57, 'meal'], [420, '和霖霖聊天', '家门外', 4, -1.36, -.55, .9, 'chat'], [510, '书桌自修', '小波房间', 3, 12.38, 4.97, 1.57, 'read'], [670, '打会儿游戏', '小波房间', 3, 12.38, 4.97, 1.57, 'game'], [720, '吃午饭', '餐厅', 2, -.86, -1.73, -1.57, 'meal'], [765, '陪猫玩', '客厅', 1, -2.41, -.5, .54, 'toy'], [840, '院里打球', '活动区', 0, 12.89, 1.9, .32, 'ball'], [945, '跳绳锻炼', '庭院', 0, 13.23, 12.2, -.33, 'jump'], [1035, '铲猫砂', '阳光房', 1, -10.29, -5.69, -1.24, 'dust'], [1110, '吃晚饭', '餐厅', 2, -.86, -1.73, -1.57, 'meal'], [1155, '写作业', '小波房间', 3, 12.38, 4.97, 1.57, 'read'], [1215, '写代码', '小波房间', 3, 12.38, 4.97, 1.57, 'code'], [1350, '熬夜打游戏', '小波房间', 3, 12.38, 4.97, 1.57, 'game']], [[0, '熟睡', '姐姐房', 3, -5.51, 4.98, 0, 'sleep'], [420, '吃早饭', '餐厅', 2, -2.075, .37, -2.62, 'meal'], [480, '上班中', '公司', -1], [1065, '买猫罐头', '宠物店', -1], [1100, '回家换鞋', '玄关', 0, 9.93, 6.69, -.62, 'gift'], [1110, '吃晚饭', '餐厅', 2, -2.075, .37, -2.62, 'meal'], [1170, '开猫罐头', '客厅', 1, -4.64, 1.22, -1.81, 'cup'], [1230, '陪猫玩', '客厅', 1, -1.37, 1.32, -.73, 'toy'], [1350, '休息', '姐姐房', 3, -5.51, 4.98, 0, 'sleep']], [[0, '还没出门', '邻居家', -1], [420, '遛来喜', '家门外', 4, .64, -.66, -.74, 'walk'], [510, '散步结束', '已离开', -1]]];
    game.varietyDate = '';
    variations();
    game.activeJobs = [];
    game.sceneKey = '';
    game.timerMode = false;
    game.helping = -1;
    game.nowMin = () => game.data.minute ?? new Date().getHours() * 60 + new Date().getMinutes();
    game.hm = n => String(Math.floor(n / 60)).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0');
    game.current = () => game.routines.map(r => r.filter(a => a[0] <= game.nowMin()).at(-1));
    game.tasks = [['清理猫砂', '小波，去阳光房把猫砂铲干净，记得补一层新砂。', 1, -9.25, -5.66, -10.22, -5.49, 'dust', 1040], ['浇花', '小波，运动完顺手浇浇花，靠石头的那几株也别漏了。', 0, 1.75, -7.13, 1, -7.4, 'water', 960], ['摆碗筷', '姐姐，回来帮忙摆四副碗筷，马上开饭了。', 2, .42, -1.27, -.49, -.99, 'meal', 1105], ['换猫窝', '姐姐，把新买的猫窝换上，旧的我来洗。', 1, -3.14, 2.54, -3.92, 2.69, 'nest', 1180]];
  };
}
