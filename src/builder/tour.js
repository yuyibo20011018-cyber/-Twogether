export function registerBuilderTour(game) {
  function dock11(label, key, fn) {
    let b = game.btn('#nav10', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + game.glyph11[key] + '</svg>', fn, 'd11 ' + key);
    b.title = label;
    b.setAttribute('aria-label', label);
  }
  function halt11() {
    game.auto10 = false;
    game.walk10 = false;
    game.status10 = '';
    game.wake();
    hud10();
  }
  function coast11() {
    game.model10 = null;
    game.auto10 = false;
    game.go(4, -63, -23);
    game.hideLabels = true;
    game.wide11 = false;
    game.rot = -.34;
    game.tilt = .68;
    game.zoom = 1.48;
    game.focus.set(-63, .7, -26);
    hud10();
  }
  function overview11() {
    if(game.level===7)return game.shop7==='mall'?game.mallPlan():game.resetView()
    if(game.level===4){
      if(!game.wide11)game.beforePan=[game.rot,game.tilt,game.zoom]
      game.wide11=!game.wide11
      ;[game.rot,game.tilt,game.zoom]=game.wide11?[0,1.38,1]:game.beforePan||[0,.73,1]
      game.resetKeys();game.hud10();return
    }
    game.wide11 = !game.wide11;
    if (game.level === 5) {
      game.look10 = !game.look10;
      game.wide11 = !game.look10;
      game.rot = game.look10 ? .08 : .49;
      game.tilt = game.look10 ? .75 : .59;
      game.zoom = 1;
    } else if (game.level === 6) {
      game.look10 = !game.look10;
      game.wide11 = !game.look10;
      game.rot = .17;
      game.tilt = game.look10 ? .72 : 1.05;
      game.zoom = 1;
    } else {
      game.rot = game.wide11 ? 0 : .38;
      game.tilt = game.wide11 ? 1.35 : .71;
      game.zoom = game.wide11 ? 2 : .77;
    }
    hud10();
  }
  function pet11() {
    let custom = (game.level === 5 || game.level === 6) && game.model10;
    if (custom) return game.show(game.model10.pet, game.animals10[game.model10.animal] + ' · ' + (game.status10 || '在等你'), [['摸摸', () => {
      halt11();
      game.action = 'hop';
      game.end = game.clock + 1.1;
    }], ['一起逛逛', () => {
      if (!game.auto10) game.toggle10();
    }]]);
    let call = fn => () => {
      halt11();
      fn();
    };
    game.show(game.data.name, game.$('#monitor').textContent, [['我的背包', game.bag], ['摸摸头', call(() => {
      game.cat.rotation.y = game.rot;
      game.effect('呼噜呼噜…', 'mood', 10, 'hop', .8);
    })], ['陪玩', () => game.quick13('ball')], ['喝水', call(game.drink)], ['吃饭', call(() => {
      if (game.level !== 1) game.go(1);
      game.move(-4.83, .66, () => game.eat(0));
    })], ['清猫砂', call(game.visitLitter)], ['档案', game.settings]], 4);
    let e = document.createElement('div');
    e.id = 'pet11';
    e.innerHTML = game.$('#meters').innerHTML;
    game.$('section p').before(e);
  }
  function places11() {
    let change = f => () => {
      halt11();
      f();
    };
    if (game.model10 && (game.level === 5 || game.level === 6)) return game.show(game.model10.name, game.level === 6 ? game.floor10 + 1 + 'F' : '住宅外景', [['看外观', game.front10], ['跟随进门', () => {
      game.front10();
      game.walkin10();
    }], ...game.model10.plans.map((list, j) => [j + 1 + 'F', change(() => {
      game.floor10 = j;
      game.enter10();
    })]), ...(game.level === 6 ? [['逛房间', () => game.show('逛房间', '', game.model10.plans[game.floor10].map((a, i) => [game.kinds10[a[4]] + ' ' + (i + 1), change(() => visit10(a))]))]] : []), ['我的小区', game.library10]]);
    game.show('去哪里？', '', [['跟随进门', () => {
      game.front10();
      game.walkin10();
    }], ['联排全景', game.front10], ['小区地图', game.atlas12], ['湖边栈道', coast11], ['关系与湖畔手记', game.journal12], ['庭院', change(() => game.go(0, 10, -5.7))], ['客厅', change(() => game.go(1))], ['餐厨', change(() => game.go(2))], ['卧室', change(() => game.go(3))], ['平面图', change(() => game.plan(game.level === 5 ? 1 : game.level))], ['我的小区', game.library10]]);
  }
  function more11() {
    let options = [];
    if (game.level < 5 || !game.model10) options.push(['空间任务', () => {
      halt11();
      game.desk9();
    }], ['成就墙', game.wall9], ['家庭日程', () => {
      halt11();
      if (game.level === 5) game.go(1);
      game.agenda();
    }], ['家人', () => {
      halt11();
      if (game.level === 5) game.go(1);
      game.show('家人', '', game.names.slice(0, 4).map((n, i) => [n + ' · ' + game.jobs[i], () => game.visit(i)]));
    }], ['妈妈的任务', () => {
      halt11();
      if (game.level === 5) game.go(1);
      game.orders();
    }], ['活动册', () => {
      halt11();
      if (game.level === 5) game.go(1);
      game.club();
    }]);
    if (game.level < 5) options.push([game.hideLabels ? '显示互动点' : '收起互动点', () => {
      game.hideLabels = !game.hideLabels;
      if (game.hideLabels) game.pins.forEach(p => p.el.hidden = true);
    }]);
    if (game.level === 5) options.push([game.auto10 ? '暂停陪伴' : '自动陪伴', game.toggle10]);
    options.push(['季节和时间', () => {
      if (game.walk10) game.front10();
      game.timeMenu();
    }], [game.data.sound ? '静音' : '打开音效', () => {
      game.data.sound = !game.data.sound;
      game.save();
    }], ['我的小区', game.library10], [game.native10 ? '桌面小窗' : '精简模式', () => game.miniMode10(1)]);
    game.show('更多', '', options);
  }
  function hud10() {
    document.body.classList.toggle('ex10', game.level === 5 || game.level === 6);
    let ui = game.$('#nav10');
    ui.replaceChildren();
    if (game.mini10) {
      game.btn('#nav10', '还原', () => game.miniMode10(0));
      game.btn('#nav10', '活动', game.panel13);
    } else {
      game.dock11('小猫状态', 'paw', () => {
        if (!game.E13.running) game.pet11();else game.show('Lion', game.E13.summary, [['关闭', () => {}]]);
      });
      let b = game.btn('#nav10', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>', game.panel13, 'd11 task13');
      b.title = '安排活动';
      b.setAttribute('aria-label', '安排活动');
      const journal=game.btn('#nav10','<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none"><path d="M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20"/></svg>',()=>game.book17(),'d11 journal17')
      journal.title='任务手账';journal.setAttribute('aria-label','手账')
      if(game.inQuay13())game.dock11('逛小店','wide',game.quayIndex13)
      else if(game.shop7==='park')game.dock11('乐园导览','wide',game.parkGuide9)
      else if(game.shop7==='bath')game.dock11('调汤温','wide',game.tub9)
      else game.dock11(game.shop7==='mall'?'导览图':game.buddy8?'同行中':'找伙伴', 'wide', game.shop7==='mall'?game.overview11:game.invite8);
      game.dock11('更多', 'more', game.more13);
    }
    let t = document.createElement('span');
    t.id = 'tiny10';
    ui.append(t);
    game.update13();
  }
  function prepare10() {
    game.petObj10 = null;
    game.cat.visible = true;
    let k = (game.level === 5 || game.level === 6) && game.model10 ? game.model10.animal : game.data.skin;
    if(game.profile19)k=0;
    if (k === 3) {
      game.petObj10 = game.dog.clone();
      game.petObj10.scale.setScalar(.72);
      game.world.add(game.petObj10);
      game.cat.visible = false;
    }
    game.cat.traverse(o => {
      if (o.material?.name === 'fffaf5') o.material.color.setHex([0xfffaf5, 0xf6a455, 0x8594ab][k] || 0xfffaf5);
    });
    hud10();
  }
  function visit10([x, z, a, b, k]) {
    game.look10 = true;
    game.status10 = '去' + game.kinds10[k];
    game.move(x + a / 2 - game.model10.w / 2, z + b * .8 - game.model10.d / 2, () => {
      game.status10 = ['在沙发边打滚', '午睡片刻', '陪你读书', '寻找零食', '喝点清水', '闻闻花香'][k];
      game.action = k === 1 ? 'nap' : k === 3 || k === 4 ? 'eat' : 'hop';
      game.end = game.clock + 2.5;
      game.hop10 = game.clock + 5;
    });
  }
  function tourTick10(dt) {
    if (game.walk10) game.status10 = game.cat.position.z > 10 ? '穿过院门' : game.cat.position.z > 2 ? '沿连廊向北' : game.cat.position.x > -.8 ? '向左转进花园' : '推门回家';
    let caption = game.$('#caption10'),
      msg = game.playing9 ? game.$('#doing9').textContent : game.status10;
    if (caption) caption.textContent = game.walk10 || game.level === 6 && game.look10 ? msg : '拖动旋转视角　·　滚轮或双指缩放';
    game.$('#tiny10').textContent = msg || '悠闲散步';
    if (!game.auto10 || game.playing9 || game.walk10 || game.moving.length || game.done || game.clock < game.hop10 || !dt) return;
    game.hop10 = game.clock + 7;
    if (game.level === 6) {
      if (game.index10 && game.index10 % game.model10.plans[game.floor10].length === 0 && game.model10.levels > 1) {
        game.floor10 = (game.floor10 + 1) % game.model10.levels;
        game.enter10();
        game.index10 = 0;
      }
      let list = game.model10.plans[game.floor10];
      game.visit10(list[game.index10++ % list.length]);
      return;
    }
    let tasks = game.plans9.items.filter(q => q.date === game.day() && !q.done);
    if (tasks.length) {
      game.run9(tasks);
      return;
    }
    let [l, x, z, X, Z, msg2, k] = [[1, -1.53, 1, -4.83, -.77, '去饮水机喝水', 'water'], [0, 9.92, -6.59, 3.33, -7.26, '去花园赏花', 'mood'], [3, 1.1, -.4, 2.3, -.65, '陪小波写代码', 'mood'], [1, -1.53, 1, -4.83, .66, '去吃猫粮', 'food'], [4, 2.17, .47, 1.23, -1.03, '湖边散步', 'mood']][game.index10++ % 5];
    if (game.level !== l) game.go(l, x, z);
    game.zoom = .75;
    game.status10 = msg2;
    game.move(X, Z, () => {
      game.effect(msg2, k, 8, k === 'mood' ? 'hop' : 'eat');
      game.hop10 = game.clock + 6;
    });
  }
  function office10(date) {
    game.pane9('小波的整理台');
    game.$('#studio').innerHTML = '<small>粘贴几行笔记，每行一项。小波会在书桌前去掉空行和重复项，分出待办与已完成，生成本地清单。以 ✓ 或 [x] 开头表示已完成。原文保存在当前浏览器。</small><textarea id="note10" maxlength="12000" placeholder="准备周会材料&#10;✓ 给 Lion 加水&#10;准备周会材料"></textarea><div id="jobs10"></div>';
    game.btn('#studio', '安排到 ' + date, () => {
      let raw = game.$('#note10').value.trim();
      if (!raw) return game.$('#note10').focus();
      let q = {
        id: game.uid10(),
        title: '整理笔记 · ' + date,
        actor: 2,
        room: 0,
        date,
        steps: ['读取笔记', '合并重复行', '生成待办清单'].map((text, index) => ({
          index,
          text,
          seconds: 4
        })),
        spent: 0,
        index: 0,
        done: false,
        raw
      };
      game.plans9.items.push(q);
      game.save9();
      if (date === game.day()) game.run9([q]);else game.desk9(date);
    }, 'action');
    game.btn('#studio', '返回任务', () => game.desk9(date));
    for (let q of game.plans9.items.filter(q => q.raw && q.done).reverse()) {
      let ar = document.createElement('article');
      game.$('#jobs10').append(ar);
      ar.id = 'result' + game.plans9.items.indexOf(q);
      let pre = document.createElement('pre');
      pre.textContent = q.result10 || organize10(q);
      ar.append(pre);
      game.btn('#' + ar.id, '下载清单', () => game.download10('Notes-' + q.date + '.md', pre.textContent));
    }
  }
  function organize10(q) {
    let items = new Map();
    for (let l of q.raw.split(/\r?\n/)) {
      let v = l.trim().replace(/^[-*]\s+/, '').trim(),
        ok = /^(✓|\[x\])/i.test(v),
        t = v.replace(/^(✓|\[[x ]\])\s*/i, '').trim().replace(/\s+/g, ' ');
      if (t) items.set(t, ok || items.get(t) || false);
    }
    return '# ' + q.date + '\n' + [false, true].map(done => '\n## ' + (done ? '已完成' : '待办') + '\n' + ([...items].filter(x => x[1] === done).map(([t]) => '* [' + (done ? 'x' : ' ') + '] ' + t).join('\n') || '暂无')).join('\n');
  }
  Object.assign(game, {
    dock11,
    halt11,
    coast11,
    overview11,
    pet11,
    places11,
    more11,
    hud10,
    prepare10,
    visit10,
    tourTick10,
    office10,
    organize10
  });
}
