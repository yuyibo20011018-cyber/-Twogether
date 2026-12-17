export function registerActivitiesArcade(game) {
  function resetArc() {
    clearInterval(game.session?.timer);
    game.session = null;
  }
  function journal() {
    if (game.data.book9?.date !== game.day()) {
      game.data.book9 = {
        date: game.day(),
        done: [],
        bonus: game.pick9([0, 1, 2]),
        trip: game.pick9([0, 1, 2, 3])
      };
      game.save();
    }
    return game.data.book9;
  }
  function reward9(i) {
    let b = journal();
    if (b.done.includes(i)) return '今天已领过，继续挑战！';
    game.award9('game' + game.day() + '_' + i, i === 3 ? game.trips[b.trip][0] : game.titles[i], i === 3 ? '每日寻宝' : game.goals[i]);
    b.done.push(i);
    let n = i === b.bonus ? 2 : 1;
    game.data.stamps = (game.data.stamps || 0) + n;
    game.data.mood = Math.min(100, game.data.mood + 10);
    game.stats();
    game.ding(885);
    return '完成！爪印 +' + n + ' · 心情 +10（上限 100）';
  }
  function trip9() {
    let b = journal(),
      i = b.trip,
      [name, h, f, x, z, u, w] = game.trips[i];
    if (game.level !== f || b.done.includes(3)) return;
    let thing = game.item('拾取 · ' + ['小鱼', '纸船', '蝴蝶结', '风铃'][i], u, 1.69, w, () => {
      if (b.trip !== i || b.done.includes(3)) return;
      let msg = reward9(3);
      game.go(f, x, z);
      game.show(name, msg, [['回到活动册', club], ['继续逛逛', () => {}]]);
    }, () => {
      game.hoop(game.gold, 0, 0, 0, .48, .041);
      if (i === 0) {
        game.egg(game.gold, 0, 0, 0, .64, .36, .31);
        game.egg(game.dark, -.16, .04, .146, .064, .064, .064);
        game.egg(game.pink, .31, 0, 0, .17, .38, .14);
      }
      if (i === 1) {
        game.egg(game.white, 0, -.09, 0, .79, .17, .28);
        game.mesh(game.cone, game.cream, 0, .12, 0, .32, .39, .076);
      }
      if (i === 2) {
        for (let j of [-1, 1]) game.egg(game.pink, j * .23, 0, 0, .42, .43, .23);
        game.egg(game.cream, 0, 0, 0, .19, .19, .21);
      }
      if (i === 3) {
        game.mesh(game.cone, game.gold, 0, 0, 0, .46, .41, .46);
        game.egg(game.pink, 0, -.25, 0, .16, .16, .16);
      }
    }, x, z, 4);
    thing.position.set(u, 1, w);
    game.motions.push(() => {
      thing.position.y = 1 + .11 * Math.sin(game.clock * 3);
      thing.rotation.y = game.clock;
    });
  }
  function club() {
    resetArc();
    let b = journal();
    game.show('家庭活动册', '今日 ' + b.done.length + ' / 4　 ·　累计 ' + (game.data.stamps || 0) + ' 枚爪印', []);
    game.$('section').insertAdjacentHTML('beforeend', '<div class="book9"></div>');
    game.titles.forEach((t, i) => game.btn('.book9', '<strong>' + t + '</strong><small>' + game.goals[i] + '</small><em>' + (b.done.includes(i) ? '✓ 已完成' : i === b.bonus ? '双倍爪印' : '开始 ›') + '</em>', () => start9(i)));
    let [name, h, f, x, z] = game.trips[b.trip],
      won = b.done.includes(3);
    game.btn('.book9', '<strong>' + name + '</strong><small>' + h + '</small><em>' + (won ? '✓ 已找到' : '去寻宝 ›') + '</em>', () => {
      if (won) return;
      game.dialog.close();
      if (game.stepNo) game.guide(0);
      game.go(f, x, z);
      game.zoom = .76;
      game.speak(h);
    });
    game.btn('section', '成就墙', game.wall9);
    game.btn('section', '随机活动', surprise, 'action');
    game.btn('section', '换个挑战', () => start9(game.pick9([0, 1, 2])));
    game.dialog.scrollTop = 0;
  }
  function surprise() {
    let [t, fn] = game.pick9([['带咪去赏花', () => {
      game.go(0, 6.28, -7.31);
      game.zoom = .72;
      game.effect('小鼻子闻到了花香。');
    }], ['去湖边吹风', () => {
      game.go(4, 2.3, 6);
      game.effect('听，风吹过了湖心。');
    }], ['和咪一起追球', game.play], ['开一局小游戏', () => start9(game.pick9([0, 1, 2]))], ['去找霖霖', () => game.jumpTime(450, 4)], ['去茶室做客', () => game.jumpTime(860, 0)], ['陪爸爸看电视', () => game.jumpTime(1170, 0)], ['陪妈妈做鱼', () => game.jumpTime(1060, 1)]]);
    game.show('抽到的活动', t, [['出发', () => {
      if (game.stepNo) game.guide(0);
      fn();
    }], ['再抽一次', surprise], ['活动册', club]]);
  }
  function start9(i) {
    resetArc();
    let obj = game.session = {
        i
      },
      hint = ['滑动或按方向键，穿过边界会从另一头回来。', '每行、每列、每个 2×3 宫都填 1 至 6。', '滑动或按方向键合并相同数字，目标 2048。'][i];
    game.show(game.titles[i], hint, []);
    game.$('section').insertAdjacentHTML('beforeend', '<div id="arc9"><div id="score9"></div><div id="play9"></div><div id="ctl9"></div><div id="prize9"></div></div>');
    let board = game.$('#play9'),
      score = game.$('#score9'),
      message = game.$('#prize9');
    message.textContent = journal().done.includes(i) ? '今日任务已完成，可以继续玩。' : '今日任务 · ' + game.goals[i];
    function won() {
      if (!obj.won) {
        message.textContent = reward9(i);
        obj.won = true;
      }
    }
    let start;
    if (i !== 1) {
      board.onpointerdown = e => {
        board.setPointerCapture(e.pointerId);
        start = [e.clientX, e.clientY];
      };
      board.onpointerup = e => {
        if (!start) return;
        let a = e.clientX - start[0],
          b = e.clientY - start[1];
        start = null;
        if (Math.max(Math.abs(a), Math.abs(b)) > 10) obj.dir(Math.abs(a) > Math.abs(b) ? a > 0 ? 1 : 3 : b > 0 ? 2 : 0);
      };
      ['↑', '→', '↓', '←'].forEach((t, j) => game.btn('#ctl9', t, () => obj.dir(j)));
    }
    if (i === 0) {
      let snake = [76, 75, 74],
        fish = 79,
        d = 1,
        next = 1,
        dead = false,
        running = false;
      board.className = 'fish9';
      board.innerHTML = '<i></i>'.repeat(144);
      let cells = [...board.children];
      function paint() {
        cells.forEach((c, n) => {
          c.className = n === fish ? 'bait' : n === snake[0] ? 'eye' : snake.includes(n) ? 'scale' : '';
          c.textContent = n === fish ? '🐟' : n === snake[0] ? '•' : '';
        });
        score.textContent = (dead ? '本局结束' : running ? '追小鱼' : '已暂停') + '　小鱼 ' + (snake.length - 3) + '　最佳 ' + (game.data.bestFish || 0);
      }
      function tick9() {
        if (!running || dead || !game.dialog.open || document.hidden) return;
        d = next;
        let x = snake[0] % 12,
          y = Math.floor(snake[0] / 12),
          pos = (x + [0, 1, 0, -1][d] + 12) % 12 + 12 * ((y + [-1, 0, 1, 0][d] + 12) % 12);
        if (snake.slice(0, pos === fish ? snake.length : -1).includes(pos)) {
          dead = true;
          pause.textContent = '再玩';
          return paint();
        }
        snake.unshift(pos);
        if (pos !== fish) snake.pop();else {
          game.ding();
          game.data.bestFish = Math.max(game.data.bestFish || 0, snake.length - 3);
          game.save();
          if (snake.length >= 8) won();
          fish = game.pick9(cells.map((_, n) => n).filter(n => !snake.includes(n)));
          if (fish == null) {
            dead = true;
            pause.textContent = '再玩';
          }
        }
        paint();
      }
      let pause = game.btn('#ctl9', '开始', () => {
        if (dead) return start9(i);
        running = !running;
        pause.textContent = running ? '暂停' : '继续';
        paint();
      }, 'action');
      obj.dir = n => {
        if (dead) return;
        if ((d + 2) % 4 !== n) next = n;
        running = true;
        pause.textContent = '暂停';
      };
      obj.timer = setInterval(tick9, 265);
      paint();
    } else if (i === 1) {
      let {
          grid,
          sol
        } = sudoku9(),
        given = grid.slice(),
        at = grid.indexOf(0);
      board.className = 'sdk9';
      let cells = grid.map((n, j) => game.btn('#play9', '', () => {
        if (!given[j]) {
          at = j;
          paint();
        }
      }));
      function paint() {
        let errors = 0;
        grid.forEach((v, j) => {
          let bad = v && grid.some((w, k) => j !== k && v === w && related9(j, k));
          if (bad) errors++;
          cells[j].textContent = v || '';
          cells[j].className = given[j] ? 'given' : (j === at ? 'sel ' : '') + (bad ? 'bad' : '');
        });
        let remain = grid.filter(x => !x).length;
        score.textContent = errors ? '红色数字有重复' : remain ? '还差 ' + remain + ' 格' : '全部正确！';
        if (!errors && !remain) won();
      }
      obj.fill = n => {
        if (obj.won) return;
        grid[at] = n;
        paint();
      };
      for (let n = 1; n <= 6; n++) game.btn('#ctl9', n, () => obj.fill(n));
      game.btn('#ctl9', '擦除', () => obj.fill(0));
      game.btn('#ctl9', '提示', () => obj.fill(sol[at]));
      paint();
    } else {
      let a = Array(25).fill(0),
        pts = 0,
        over = false;
      board.className = 'merge9';
      function spawn() {
        let free = a.map((n, j) => n ? -1 : j).filter(j => j >= 0);
        if (free.length) a[game.pick9(free)] = Math.random() < .85 ? 2 : 4;
      }
      function paint() {
        board.innerHTML = a.map(n => '<i style="background:' + ['#f3e0c6', '#ffe8a9', '#ffcd7b', '#f2a453', '#e67b46', '#be5841', '#8fb59c', '#579988', '#407a73', '#576490', '#804f78', '#c39433'][n ? Math.min(11, Math.log2(n)) : 0] + ';color:' + (n >= 16 ? 'white' : '#684734') + '">' + (n || '') + '</i>').join('');
        score.textContent = (over ? '棋盘满了' : Math.max(...a) >= 2048 ? '达成 2048！' : '积分 ' + pts) + '　最高 ' + (game.data.bestMerge || 0);
      }
      obj.dir = d => {
        if (over) return;
        let [b, add] = merge9(a, d);
        if (b.join() === a.join()) return;
        a = b;
        pts += add;
        spawn();
        over = [0, 1, 2, 3].every(j => merge9(a, j)[0].join() === a.join());
        game.data.bestMerge = Math.max(pts, game.data.bestMerge || 0);
        game.save();
        if (Math.max(...a) >= 64) won();
        paint();
      };
      spawn();
      spawn();
      paint();
    }
    game.btn('section', '重新开始', () => start9(i));
    game.btn('section', '返回活动册', club, 'action');
    game.dialog.scrollTop = 0;
  }
  function merge9(a, d) {
    let b = Array(25).fill(0),
      score = 0;
    for (let j = 0; j < 5; j++) {
      let ids = Array.from({
          length: 5
        }, (_, k) => [k * 5 + j, j * 5 + 4 - k, (4 - k) * 5 + j, j * 5 + k][d]),
        line = ids.map(n => a[n]).filter(Boolean),
        at = 0;
      for (let k = 0; k < line.length; k++) {
        let n = line[k];
        if (line[k + 1] === n) {
          n *= 2;
          score += n;
          k++;
        }
        b[ids[at++]] = n;
      }
    }
    return [b, score];
  }
  function related9(j, k) {
    return j % 6 === k % 6 || Math.floor(j / 6) === Math.floor(k / 6) || Math.floor(j / 12) === Math.floor(k / 12) && Math.floor(j % 6 / 3) === Math.floor(k % 6 / 3);
  }
  function sudoku9() {
    let digits = [1, 2, 3, 4, 5, 6].sort(() => Math.random() - .5),
      sol = Array.from({
        length: 36
      }, (_, j) => digits[(j % 6 + Math.floor(j / 12) + 3 * (Math.floor(j / 6) % 2)) % 6]),
      grid = sol.slice();
    function count() {
      let j = grid.indexOf(0);
      if (j < 0) return 1;
      let total = 0;
      for (let n of digits) {
        if (grid.some((v, k) => v === n && related9(j, k))) continue;
        grid[j] = n;
        total += count();
        grid[j] = 0;
        if (total >= 2) break;
      }
      return total;
    }
    for (let j of grid.map((_, j) => j).sort(() => Math.random() - .5)) {
      grid[j] = 0;
      if (count() !== 1) grid[j] = sol[j];
      if (grid.filter(n => !n).length === 17) break;
    }
    return {
      grid,
      sol
    };
  }
  Object.assign(game, {
    resetArc,
    journal,
    reward9,
    trip9,
    club,
    surprise,
    start9,
    merge9,
    related9,
    sudoku9
  });
  return function initialize() {
    game.dialog.addEventListener('close', () => {
      if (!game.dialog.open) resetArc();
    });
    game.trips = [['爸爸藏的鱼干', '客厅里，找到电视旁的小鱼。', 1, -4.51, 1.71, -5.95, 1.83], ['花园里的纸船', '去鱼池边找一艘小纸船。', 0, 10.31, -1, 11.79, -1.04], ['姐姐的蝴蝶结', '在姐姐房间里找粉色蝴蝶结。', 3, -7.12, 4.13, -7.52, 5.63], ['湖畔的风铃', '到湖边找挂在木栏旁的风铃。', 4, 3.36, 3.61, 4.75, 3.42]];
    document.addEventListener('keydown', e => {
      if (!game.dialog.open || !game.session || !game.$('#arc9')) return;
      let d = ['ArrowUp', 'ArrowRight', 'ArrowDown', 'ArrowLeft'].indexOf(e.key);
      if (d >= 0) {
        e.preventDefault();
        game.session.dir?.(d);
      }
      if (/^[0-6]$/.test(e.key)) game.session.fill?.(+e.key);
    });
    game.$('#fun9').onclick = club;
  };
}
