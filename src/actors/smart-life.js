export function registerSmartLife(game) {
  let nextCheck = 0, atDoor = false, greeted = false, nextRequest = 0, nextCold = 0, nextSun = 0;

  // A new keyboard or pointer command calls wake(), cancelling both the route and its callback.
  function approach(x, z, valid, finish) {
    game.move(x, z, () => {
      const p = game.cat.position;
      if (Math.hypot(p.x - x, p.z - z) < .62 && valid() && !busy()) finish();
    });
  }

  function busy() {
    return game.E13.running || game.E13.paused || game.auto10 || game.walk10 ||
      game.playing9 || game.dining10 || game.dialog.open || game.pcKeys.open ||
      !game.$('#planner13').hidden || game.stepNo || game.helpingActive() || game.bench;
  }

  function seek(i, greeting) {
    const [floor, x, z] = game.spots[i];
    const p = game.cat.position;
    const facing = Math.atan2(p.x - x, p.z - z);
    for (const turn of [0, .8, -.8, 1.6, -1.6, 3.14]) {
      const u = x + Math.sin(facing + turn) * 1.12, v = z + Math.cos(facing + turn) * 1.12;
      if (!game.free(u, v)) continue;
      approach(u, v, () => game.level === floor && game.spots[i][1] === x &&
        game.spots[i][2] === z && (greeting ? atDoor : game.smart16.state.food === 0), () => {
        game.cat.rotation.y = Math.atan2(x - p.x, z - p.z);
        game.action = 'hop';
        game.end = game.clock + .68;
        game.speak(greeting ? '姐姐蹲下来，把手伸到 Lion 鼻尖。「今天也听出我的脚步啦？」' :
          game.names[i] + '，跟我来。小橙盒今天没响。去手机里添点粮吧。', 5);
      });
      return true;
    }
    return false;
  }

  game.smartLife16 = function smartLife16(dt) {
    if (!(dt > 0) || game.clock < nextCheck) return;
    nextCheck = game.clock + .4;
    const smart = game.smart16, s = smart.state;
    // The existing schedule places sister at the entrance from 18:20 until dinner.
    const minute = game.nowMin(), arriving = minute >= 1100 && minute < 1110;
    if (arriving && !atDoor) {
      smart.event('arrival');
      greeted = false;
    }
    atDoor = arriving;
    if (game.level > 1 || game.moving.length || game.done || game.action || game.walk ||
        game.until > game.clock || game.clock - game.idle < 2.2 || busy()) return;
    if (game.level === 0) {
      if (atDoor && !greeted && game.activeJobs[3][0] === 1100) greeted = seek(3, true);
      return;
    }
    if (game.data.water <= 35 || game.clock - game.idle < 6) return;
    if (s.food === 0) {
      if (game.clock < nextRequest) return;
      nextRequest = game.clock + 60;
      for (const i of [3, 1, 2, 0]) {
        if (game.spots[i][0] === 1 && seek(i, false)) return;
      }
      game.speak('Lion 扒了扒空空的喂食器。打开手机，给他添点粮吧。');
      return;
    }
    if (game.data.food <= 35 || game.clock - game.idle < 10) return;
    const cold = () => smart.state.ac && smart.metrics().temp <= 20;
    const sunny = () => smart.state.curtain && !game.night && smart.metrics().lux >= 300;
    if (cold()) {
      if (game.clock < nextCold) return;
      nextCold = game.clock + 120;
      approach(-4.46, 3.56, cold, () => {
        game.nap(true);
        game.speak('空调吹得耳朵凉凉的。Lion 把鼻尖藏进了尾巴里。');
      });
    } else if (sunny()) {
      if (game.clock < nextSun) return;
      nextSun = game.clock + 120;
      approach(-8.65, -6.67, sunny, () => {
        game.nap(false);
        game.speak('阳光房里，Lion 翻了个身。另一边也要晒暖。');
      });
    }
  };
}
