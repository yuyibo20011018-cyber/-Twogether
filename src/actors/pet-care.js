export function registerActorsPetCare(game) {
  function show(t, msg, options, i) {
    if (i != null && !game.portraits[i]) game.portrait(i);
    let el = game.$('section');
    el.classList.remove('dialogue7')
    el.innerHTML = i == null ? '' : '<img style="background:' + game.colors[i] + '" src="' + game.portraits[i] + '">';
    let h = document.createElement('h2'),
      p = document.createElement('p');
    h.textContent = t;
    p.textContent = msg;
    el.append(h, p);
    options.forEach(([n, f], k) => game.btn('section', n, () => {
      game.dialog.close();
      f();
    }, k ? '' : 'action'));
    game.dialog.showModal();
  }
  function speak(t, d = 4) {
    game.$('#say').textContent = t;
    game.until = game.clock + d;
  }
  function need(k) {
    return (game.data.address ? game.data.address + '，' : '') + game.speech[k][Math.floor(Math.random() * game.speech[k].length)];
  }
  function effect(t, k = 'mood', n = 19, mode = 'hop', d = 2) {
    game.data[k] = Math.min(100, game.data[k] + n);
    game.stats();
    speak(t);
    game.action = mode;
    game.end = game.clock + d;
    game.idle = game.clock;
    game.ding(760);
  }
  function eat(w) {
    if (w && game.stepNo === 1) game.guide(2);
    effect(w ? '咕噜咕噜，好清甜！' : '喵呜，罐头一口都不剩！', w ? 'water' : 'food', 50, 'eat', 2.7);
  }
  function visitLitter() {
    if (game.level !== 1) game.go(1);
    game.move(-10.34, -5.49, clean);
  }
  function clean() {
    game.data.litter = 0;
    if (game.level === 1) game.poop.visible = false;
    effect('铲干净啦，爪爪也干净了！');
  }
  function nap(inBed, x) {
    if (inBed) game.cat.position.set(-4.46, .4, 3.56);else if (x != null) game.cat.position.set(x, 1.15, -1.47);
    effect('呼噜噜…  Z z z', 'mood', 21, 'nap', 15);
  }
  function waterTree() {
    if (game.data.tree.includes(game.day()) || game.data.tree.length >= 10) return speak(game.data.tree.length >= 10 ? '圣诞树长大了！' : '今天已经浇过水啦');
    game.data.tree.push(game.day());
    game.tree.scale.setScalar(.66 + .04 * game.data.tree.length);
    effect('圣诞树长高啦！ ' + game.data.tree.length + ' / 10');
  }
  function shoes() {
    game.data.shoes = true;
    effect('换好拖鞋，走到连廊尽头向左转！');
    if (game.stepNo === 3) game.guide(4);
  }
  function stairs() {
    show('楼梯', '去几楼？', game.floors.map((f, i) => [i + 'F ' + f, () => i === 1 ? game.go(1, -5.69, 4.53) : game.go(i)]).filter((_, i) => i > 0 && i !== game.level));
  }
  function gift() {
    if (game.data.last !== game.day()) {
      game.data.last = game.day();
      game.data.pick = (game.data.pick ?? -1) + 1;
      game.data.pick %= 7;
      if (!game.data.gifts.includes(game.data.pick)) game.data.gifts.push(game.data.pick);
    }
    equip(game.data.pick);
  }
  function equip(i) {
    if (game.prop) game.prop.removeFromParent();
    game.holder = game.prop = game.group();
    let c = [game.teal, 0x9b88e4, game.gold, game.pink, game.pink, game.gold, game.green][i];
    if (i === 0) {
      game.egg(c, 0, 0, 0, .79, .5, .35);
      game.egg(c, -.39, .02, 0, .29, .53, .21);
      game.egg(game.dark, .21, .06, .15, .081, .081, .08);
    }
    if (i === 1) {
      game.egg(c, 0, 0, 0, .57, .57, .57);
      game.hoop(game.gold, 0, 0, 0, .456, .042);
    }
    if (i === 2 || i === 6) {
      game.egg(c, 0, 0, 0, .68, .61, .56);
      for (let j of [-1, 1]) game.egg(game.dark, .14 * j, .09, .248, .07, .083, .06);
      game.egg(game.pink, 0, -.025, .286, .188, .081, .082);
    }
    if (i === 3) {
      game.cyl(game.cream, 0, -.16, 0, .29, .42);
      game.egg(c, 0, .095, 0, .72, .43, .72);
      game.egg(game.white, .12, .13, .294, .13, .124, .09);
    }
    if (i === 4) game.hoop(c, 0, 0, 0, .28, .126).rotation.x = 0;
    if (i === 5) for (let k = 0; k < 5; k++) game.egg(c, 0, 0, 0, .19, .87, .21, k * .628);
    game.holder = game.world;
    effect('获得了「' + game.toys[i] + '」！它会跟着咪飞～');
  }
  function play() {
    if (game.level !== 1) game.go(1);
    game.follow([[-1.36, 1.79], [-.77, .18], [-.71, -1.64], [-1.36, 1.79]], () => {
      effect('抓住了！再来一局？', 'mood', 35);
      if (game.stepNo === 2) game.guide(3);
    });
    speak('快追上小球！');
  }
  function talk(i) {
    if (i === 4) return game.neighbor();
    if (game.helpingActive() && i === 2 + (game.helping >> 1)) return game.finishTask(game.helping);
    let list = [[['领取今日礼物', gift], ['看看收藏', game.bag]], [['清理猫毛', () => {
      if (game.level !== 1) game.go(1);
      game.crumbs.forEach(o => o.visible = false);
      game.data.tidy = game.day();
      effect('妈妈把地毯打扫干净了！');
    }], ['铺好猫窝', () => {
      if (game.level !== 1) game.go(1);
      nap(true);
    }]], [['一起追球', play], ['铲猫砂 · ' + game.data.litter + ' 团', visitLitter]], [['开个罐头', () => eat(0)], ['换个猫窝', () => {
      game.data.bed = (game.data.bed + 1) % 3;
      game.go(1, -3.29, 3.45);
      effect('新窝好软呀！');
    }], ['补充猫砂', () => {
      game.data.sand = (game.data.sand || 0) + 1;
      visitLitter();
    }]]];
    let activity = ['dad', 'mom', 'tennis', 'ball'][i];
    list[i].unshift([game.job13(activity).name, () => game.quick13(activity)]);
    list[i].push([['来一局数独', '家庭活动册', '玩贪吃蛇', '玩数字合成'][i], [() => game.start9(1), game.club, () => game.start9(0), () => game.start9(2)][i]]);
    if (i === 0 && game.activeJobs[0][7] === 'tv') list[i].unshift(['窝在爸爸旁边', () => {
      game.wake();
      game.returnSpot = [-1.12, .61];
      game.cat.position.set(.22, 1.01, -1.23);
      game.cat.rotation.y = -1.52;
      nap(false);
    }]);
    if (i > 0) list[i].push([i === 1 ? '给孩子派任务' : '妈妈的任务', game.orders]);
    if (i === 2 && game.level === 4 && game.stepNo !== 2) list[i].unshift(['一起钓鱼', game.fish12], ['练习投篮', game.shot12], ['找霖霖', () => {
      let row = game.current()[4];
      if (row[3] !== 4) return show('霖霖', '她现在已经回家了，早上或傍晚出来时再见。', [['看看她的日程', () => game.detail(4)]]);
      game.move(row[4] + .8, row[5] + 1, game.neighbor12);
    }]);
    list[i].push(['查看全天作息', () => game.detail(i)]);
    let [, a, l,,,, k] = game.activeJobs[i];
    let msg = {
      game: '再打一局就睡，真的就一局。',
      code: '这个报错我刚修好，咪又踩到键盘了。',
      incense: '换好水了，等这炷香点好就出门。',
      stock: '别踩键盘，妈妈正看盘呢。',
      tea: '茶刚泡好，来闻闻香气。',
      tv: '遥控器呢？是不是又让咪压住了？',
      sleep: '嘘，轻一点，正在睡觉。',
      chat: '你看，来喜又来找咱们啦！',
      meal: '今天一起吃饭，咪也有自己的小碗。'
    }[k];
    let chats = [['今天湖边有人钓上白鲢了。', '有空一起去看看鱼池。', '看看我今天给咪带了什么。'], ['今天花开得很好，要不要出去走走？', '晚上足球场边很热闹。', '咪，别钻进刚晒好的衣服里。'], ['今天想钓会儿鱼，去湖边吗？', '北面篮球场有人约球。', '写完代码，想和咪一起走走。'], ['下班回来看到好多猫。', '今天给 Lion 买了好吃的。', '晚上想去湖边散散步。']];
    let extra = game.pick12(chats[i]);
    list[i].unshift(['聊聊今天', () => {
      game.memory12(game.names[i], extra);
      show(game.names[i], extra, [['一起去湖边', game.coast11], ['陪陪咪', () => effect('一家人又多了一点相处的时光。', 'mood', 9)]], i);
    }]);
    show(game.names[i] + ' · ' + a, game.hm(game.nowMin()) + '　' + l + '\n' + (Math.random() < .55 ? extra : msg || ['今天也给咪准备了小礼物。', '怎么又粘了一身毛，来，给你铺个软垫子。', '等下一起追球好不好？', '新罐头和猫窝，先拆哪一个？'][i]), list[i], i);
  }
  function oldBag20() {
    show('爸爸的礼物', '爸爸的礼物 ' + game.data.gifts.length + ' / 7　·　换砂 ' + (game.data.sand || 0) + ' 次　·　浇水 ' + game.data.tree.length + ' / 10', [['找爸爸领礼物', () => game.visit(0)], ...game.data.gifts.map(i => [game.toys[i], () => equip(i)]), ['去给树浇水', () => {
      if (game.level !== 0) game.go(0, 1, -6.65);
      game.move(-2.54, -7.41, waterTree);
    }]]);
  }
  function settings() {
    show(game.data.name + ' 的档案', '饱腹 ' + game.data.food + '　饮水 ' + game.data.water + '　心情 ' + game.data.mood + '　猫砂 ' + game.data.litter + ' 团', [['保存', () => {
      game.data.name = game.$('#nick').value.trim() || 'Lion';
      game.data.address = game.$('#addr').value.trim();
      game.data.skin = +game.$('#coat').value;
      skin();
      game.stats();
      speak('喵～我是' + game.data.name);
    }]], 4);
    let p = game.$('section p');
    p.insertAdjacentHTML('afterend', '<div><input id="nick" placeholder="小猫的名字" maxlength="9"><input id="addr" placeholder="小猫怎么称呼你？" maxlength="8"><p>毛色　<select id="coat" style="font:inherit"><option value="0">云朵白</option><option value="1">奶油橘</option><option value="2">烟灰蓝</option></select></p></div>');
    game.$('#nick').value = game.data.name;
    game.$('#addr').value = game.data.address;
    game.$('#coat').value = game.data.skin;
  }
  function skin() {
    game.cat.traverse(o => {
      if (o.material?.name === 'fffaf5') o.material.color.setHex([0xfffaf5, 0xf6a455, 0x8594ab][game.data.skin]);
    });
    game.portrait(4);
    game.$('#avatar').src = game.portraits[4];
  }
  Object.assign(game, {
    show,
    speak,
    need,
    effect,
    eat,
    visitLitter,
    clean,
    nap,
    waterTree,
    shoes,
    stairs,
    gift,
    equip,
    play,
    talk,
    oldBag20,
    settings,
    skin
  });
  return function initialize() {
    game.$('#close').onclick = () => game.dialog.close();
    game.dialog.onclick = e => {
      if (e.target === game.dialog) game.dialog.close();
    };
    game.toys = ['飞天小鱼', '迷你土星', '小鸡不倒翁', '弹跳蘑菇', '粉红甜甜圈', '魔法星星', '青蛙气球'];
    game.themes10 = [['湖畔暖宅', 0xffe6bd, 0x505563, 0x975439, 0x608e91, 0xe7b979], ['江南白墙', 0xfffbec, 0x344556, 0x694033, 0x478b84, 0xd2ae8b], ['赤陶花园', 0xffd6b2, 0xaa4937, 0x803b30, 0x428688, 0xe99755], ['森林木屋', 0xe8b477, 0x315d54, 0x664633, 0x609284, 0xc4915e]];
    game.model10 = null;
    game.floor10 = 0;
    game.auto10 = false;
    game.hop10 = 0;
    game.mini10 = 0;
    game.look10 = false;
    game.walk10 = false;
    game.view10 = 0;
    game.site10 = false;
    game.arrived10 = false;
    game.native10 = location.hash.match(/^#(LionHome[0-9]+)$/)?.[1];
  };
}
