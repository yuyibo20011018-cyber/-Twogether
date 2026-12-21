export function registerWorldWeather(game) {
  function calendar() {
    let now = new Date(),
      h = game.nowMin() / 60;
    game.season = game.data.season ?? Math.floor((now.getMonth() + 10) % 12 / 3);
    game.phase = game.data.phase ?? (h < 5 || h >= 19 ? 3 : h < 9 ? 0 : h < 17 ? 1 : 2);
    if(game.summerDay&&game.level===4){game.phase=1;game.season=1}
    if(game.level===4&&Number.isInteger(game.fishPhase23))game.phase=game.fishPhase23
    if(game.level===7&&game.shop7==='cottage19'&&game.profile19)game.phase=game.profile19.night?3:1
    game.night = game.phase === 3;
  }
  function weather() {
    game.calendar();
    let button = game.$('#weather');
    button.dataset.key = game.season + ' ' + game.phase;
    button.innerHTML = '<span>' + ['❀', '☀', '✤', '❄'][game.season] + '</span> ' + game.seasons[game.season] + '季 · ' + game.phases[game.phase] + '　' + game.blooms[game.season][game.phase] + '  ▾';
    button.classList.toggle('dark', game.night);
    game.sun.color.setHex([0xffddba, 0xffefd6, 0xff9952, 0x9fbbff][game.phase]);
    game.sun.intensity = [1.72, 2.1, 1.53, .71][game.phase];
    game.sun.position.set([23, -14, -25, -12][game.phase], [17, 28, 12, 25][game.phase], 12);
    game.sunOff7.copy(game.sun.position);
    let sky = game.scene.children.find(o => o.isHemisphereLight);
    sky.intensity = [1.63, 1.85, 1.21, game.level === 0 ? .63 : 1.04][game.phase];
    sky.color.setHex([0xffebef, 0xfff9f4, 0xffcca8, 0xa1bfff][game.phase]);
    sky.groundColor.setHex(game.night ? 0x7780bc : 0xffdec7);
    game.scene.fog.color.setHex([0xffeee6, 0xeaf3dd, 0xffcea8, 0x26325c][game.phase]);
  }
  function refreshTime(quiet = false) {
    game.wake();
    let x = game.cat.position.x,
      z = game.cat.position.z,
      view = [game.rot, game.zoom, game.tilt],
      wasOpen = game.opened;
    if (!game.free(x, z)) {
      x = game.cat.position.x;
      z = game.cat.position.z;
    }
    if (game.level === 0 && z > 1.21 && x < 8.4 && x > 1.85 && z < 5.55) wasOpen = true;
    game.go(game.level, x, z);
    [game.rot, game.zoom, game.tilt] = view;
    if (wasOpen && game.level === 0) {
      game.opened = true;
      game.slide = 1;
    }
    game.save();
    if (!quiet) game.speak(game.seasons[game.season] + '天的' + game.phases[game.phase] + '，' + game.blooms[game.season][game.phase] + '开了。');
  }
  function timeMenu() {
    let box = game.$('section');
    box.innerHTML = '<h2>庭院花时</h2><div id="choices"></div>';
    function line(title, key, items) {
      let row = document.createElement('div');
      game.$('#choices').append(row);
      let t = document.createElement('strong');
      t.textContent = title;
      row.append(t);
      items.forEach((name, i) => {
        let el = document.createElement('button');
        el.textContent = name;
        el.className = (key === 'phase' ? game.phase : game.season) === i ? 'action' : '';
        el.onclick = () => {
          game.fishPhase23=null;game.summerDay=false
          if (key === 'phase') {
            game.data.minute = [450, 690, 1080, 1260][i];
            game.timerMode = false;
            game.helping = -1;
          } else game.data[key] = i;
          refreshTime();
          timeMenu();
        };
        row.append(el);
      });
    }
    line('季节', 'season', ['春', '夏', '秋', '冬']);
    line('时段', 'phase', game.phases);
    let info = document.createElement('p');
    info.textContent = game.seasons[game.season] + '季 · ' + game.phases[game.phase] + '，花径上盛开着' + game.blooms[game.season][game.phase] + '。' + (game.data.minute == null && game.data.season == null ? '当前跟随设备日期与时间。' : '手动选择会保留，未调整的项目仍跟随设备。');
    box.append(info);
    game.btn('section', '沿用本地时间', () => {
      game.fishPhase23=null;game.summerDay=false
      delete game.data.season;
      delete game.data.minute;
      game.timerMode = false;
      game.helping = -1;
      refreshTime();
      timeMenu();
    });
    if (game.level < 5) game.btn('section', '去看花', () => {
      game.dialog.close();
      refreshTime();
      if (game.level !== 0) game.go(0, 2, -6.65);
      game.move(1.79, -8.02);
    }, 'action');
    game.btn('section', '完成', () => {
      game.dialog.close();
      refreshTime();
    }, 'action');
    if (!game.dialog.open) game.dialog.showModal();
  }
  function lightAt(x, y, z, power = 1) {
    if (game.phase < 2) return;
    game.lamps.push([x, y, z, power]);
    if (game.lamps.length <= 9) {
      let l = new game.T.PointLight(0xffae54, (game.night ? 10 : 4) * power, 7.8, 1.75);
      l.position.set(x, y, z);
      game.world.add(l);
    }
  }
  Object.assign(game, {
    calendar,
    weather,
    refreshTime,
    timeMenu,
    lightAt
  });
}
