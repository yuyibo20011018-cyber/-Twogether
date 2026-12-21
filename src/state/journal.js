export function registerStateJournal(game) {
  game.collection10=()=>{
    const caught=social12().fish
    const complete=entries=>entries.length&&entries.every(([name])=>caught[name]>0)
    game.fishSpots10.forEach((spot,index)=>{
      if(complete(game.species10.slice(0,18).filter(row=>row[3]===index)))
        game.award9('lakeCollection'+index,['柳影初夏','芦间来信','晚风入潭'][index],spot+' · 收集全部六种渔获')
    })
    if(complete(game.species10.slice(0,18)))game.award9('allWaters10','小小博物家','三处水域的十八种渔获已收齐')
    if(complete(game.species10))game.award9('allWaters23','水域博物家',game.species10.length+' 种渔获全部收齐')
  }
  function social12() {
    return game.data.social12 ??= {
      ties: {},
      log: [],
      fish: {},
      best: 0,
      rides: 0,
      shots: 0,
      cats: [],
      talks: {}
    };
  }
  function memory12(who, msg, inc = 1) {
    let s = social12();
    s.ties[who] = (s.ties[who] || 0) + inc;
    s.log.unshift({
      who,
      msg,
      time: game.hm(game.nowMin()),
      date: game.day()
    });
    s.log = s.log.slice(0, 80);
    game.save();
  }
  function atlas12() {
    let s = social12();
    game.pane9('小区地图');
    game.$('#studio').innerHTML = '<div style="position:relative;width:100%;height:min(56dvh,450px);background:#c9dbad;border:4px solid #fff4dc;border-radius:15px;overflow:hidden" id="atlas12"><div style="position:absolute;right:0;top:0;width:19%;height:100%;background:#81b9c3;color:#285968;writing-mode:vertical-rl;display:grid;place-items:center;font-weight:700">金鸡湖</div><div style="position:absolute;right:19%;width:7%;height:100%;background:#bb956f"></div><div style="position:absolute;left:9%;top:66%;width:65%;height:6%;background:#efe4cb"></div><div style="position:absolute;left:14%;top:68%;width:6%;height:23%;background:#efe4cb"></div><div style="position:absolute;left:8%;top:5%;font-size:11px;color:#587e55">北 ↑　高层住宅区</div><div style="position:absolute;left:7%;top:88%;font-size:11px;color:#587e55">联排别墅区</div></div><small>点选地点后，Lion 会沿连接道路走过去。</small>';
    const coords = (x, z) => [100 * (x + 40) / 55, 100 * (z + 38) / 57];
    // Gate and main road accurately follow map coordinates.
    let b = game.$('#atlas12');
    b.children[1].style.cssText = 'position:absolute;left:73%;width:8%;height:100%;background:#bb956f';
    b.children[2].style.cssText = 'position:absolute;left:30%;top:64%;width:47%;height:7%;background:#efe4cb';
    b.children[3].style.cssText = 'position:absolute;left:30%;top:65%;width:5%;height:24%;background:#efe4cb';
    for (let [name, x, z] of game.spots12) {
      let [u, w] = coords(x, z);
      let el = game.btn('#atlas12', name, () => {
        game.dialog.close();
        if (game.level !== 4) game.go(4, -25, 12);
        game.hideLabels = false;
        game.move(x, z, () => {
          if (name.includes('钓点')) fish12();else if (name.includes('篮球场')) shot12();else if (name.includes('租车')) rental12();else if (name === '家门口') game.go(0, 9.91, 15.6);else game.speak(name, 2);
        });
        game.hud10();
      });
      el.style.cssText = 'position:absolute;left:' + u + '%;top:' + w + '%;transform:translate(-50%,-50%);padding:4px 6px;font-size:11px;white-space:nowrap;z-index:2;border-radius:7px;background:#fff8e8;color:#345b4c;box-shadow:0 2px 5px #44594330';
    }
    if (game.level === 4) {
      let [u, w] = coords(game.cat.position.x, game.cat.position.z);
      b.insertAdjacentHTML('beforeend', '<span style="position:absolute;z-index:3;pointer-events:none;left:' + u + '%;top:' + w + '%;transform:translate(-50%,-50%);background:#e77d40;color:white;padding:4px;border-radius:50%;font-size:10px">咪</span>');
    }
    game.btn('#studio', '关系与湖畔手记', journal12);
    game.btn('#studio', '放大小区地图', () => {
      game.dialog.close();if(game.level!==4)game.jumpTo('town');game.$('#district').classList.remove('folded');game.$('#district').classList.add('large')
    });
  }
  function journal12() {
    let s = social12();
    game.pane9('湖畔手记');
    let q = game.$('#studio'),
      fishes = Object.entries(s.fish);
    q.innerHTML = '<article><strong>钓鱼图鉴 ' + fishes.length + ' / '+game.species10.length+'</strong><div>' + game.species10.map(([n])=>n).filter(f=>s.fish[f]).map(f => game.esc9(f) + ' ' + (s.fish[f] || 0) + ' 尾').join('　') + '</div><small>最大记录 ' + s.best.toFixed(1) + ' cm · 投篮 ' + s.shots + ' 球 · 认识 ' + s.cats.length + ' 只流浪猫</small></article><article><strong>邻里与家人</strong><div>' + Object.entries(s.ties).map(([n, k]) => game.esc9(n) + ' · ' + k + ' 次相处').join('<br>') + '</div><small>每次相遇都会留下新的记录。</small></article>';
    game.btn('#studio','翻开渔获图鉴',()=>{game.dialog.close();game.atlas10()})
    s.log.slice(0, 20).forEach(l => {
      let a = document.createElement('article');
      a.innerHTML = '<strong>' + game.esc9(l.who) + ' · ' + game.esc9(l.time) + '</strong><small>' + game.esc9(l.date) + '</small><div>' + game.esc9(l.msg) + '</div>';
      q.append(a);
    });
    game.btn('#studio', '去庭院观鱼', () => {
      game.dialog.close();
      game.quick13('garden');
    });
  }
  function neighbor12() {
    let m = game.nowMin(),
      s = social12(),
      n = s.ties['霖霖'] || 0,
      stage = m < 540 ? 0 : m < 1020 ? 1 : 2;
    let topics = [[['早呀，来喜刚刚追着一只鸟，差点把我带跑。', '来喜今天又在你家那条路口等 Lion。', '你也起这么早？湖边刚有几个钓友。'], ['一起绕湖走一段', '聊聊来喜', '说说今天的安排']], [['今天北边球场好热闹，你也去玩吗？', '湖面起了一点风，今天看起来适合钓鱼。', '刚遇到花园的小橘，它偷偷跟了我一路。'], ['约球', '聊钓鱼', '找小橘']], [['刚散步回来，足球场那边正在放音乐。', '夜里的湖面特别安静，来喜倒是一直在摇尾巴。', '你看，路灯下那只猫又出来了。'], ['一起看看夜景', '聊聊小猫', '明天再见']]][stage],
      msg = game.pick12(topics[0]);
    if (n >= 4 && Math.random() < .36) msg = game.pick12(['怎么又遇到你了！来喜已经认得你家的路了。', '上次你说要钓鱼，今天有没有收获？', 'Lion 好像很喜欢我们散步时停在树下。']);
    let answers = [['好呀，来喜最喜欢沿着湖边走。', '它今天乖多了，见到咪就摇尾巴。', '那晚上有空再见吧。'], ['可以呀，北边两个场地都有篮架。', '我刚看到有人钓上了餐条！', '它经常藏在那排树后面。'], ['走吧，灯全亮了。', '好像是那只常在花园晒太阳的猫。', '晚安，来喜也该回家休息啦。']][stage];
    game.show('霖霖 · 来喜', msg, topics[1].map((t, i) => [t, () => {
      let variants = [['湖上今天有白帆，要不要去看看？', '好啊，来喜刚好也想往那边走。', '我们从树荫下面慢慢走过去吧。'], ['它刚才还围着树转了好几圈。', 'Lion 今天看起来很有精神。', '你说的那只猫我也碰见过，下次一起看看。'], ['好的，等有空再一起出来。', '今天的' + game.seasons[game.season] + '日湖景挺漂亮的。', '说定了，改天再聊！']];
      let answer = Math.random() < .55 ? answers[i] : game.pick12(variants[i]);
      if (i === 1 && Object.keys(s.fish).length && Math.random() < .6) answer = '你上次钓到的' + Object.keys(s.fish).at(-1) + '，今天还能看到吗？';
      memory12('霖霖', msg + ' ' + answer);
      game.dog.userData.happy = game.clock + 5;
      game.show('霖霖', answer, [['继续聊聊', neighbor12], ['摸摸来喜', () => game.effect('来喜欢快地摇尾巴。')], ['回到散步', () => game.effect('一起看了会儿湖。', 'mood', 8)]]);
    }]).concat([['摸摸来喜', () => {
      memory12('霖霖', '来喜摇着尾巴来打招呼。');
      game.dog.userData.happy = game.clock + 5;
      game.effect('来喜亲昵地蹭蹭咪。');
    }]]));
  }
  function encounter12(name, kind) {
    let morning = game.nowMin() < 540,
      late = game.nowMin() >= 1080,
      s = social12();
    let rows = {
      angler: [morning ? '早口不错，刚上了一尾鲫鱼。' : late ? '夜钓的人少，湖边就剩风声了。' : '今天的餐条很活跃，还是得耐心等口。', '你看那个浮漂，小鱼试探后才会沉。', '北边有钓友在用路亚找翘嘴。'],
      runner: ['今天的湖风特别舒服，来散步吗？', '北面的足球场一到晚上就热闹起来。', '树荫下面有只猫，别吓到它。'],
      aunt: ['来啦！这首歌跳起来特别有劲。', '晚上约老朋友来活动活动。', '走两圈再回去，今天真舒服。'],
      player: ['来投几个球？今天两个场都有人。', '我刚练完三分，手感不错！', '休息一下，过一会儿再来一局。']
    }[kind];
    let m = game.pick12(rows);
    game.show(name, m, [[kind === 'angler' ? '聊聊鱼情' : kind === 'player' ? '一起投篮' : kind === 'aunt' ? '一起活动' : '一起散步', () => {
      memory12(name, m);
      if (kind === 'angler') fish12();else if (kind === 'player') shot12();else game.effect('和' + name + '在湖边活动了一会儿。', 'mood', 9);
    }], ['打声招呼', () => {
      memory12(name, m);
      game.effect('今天又认识了一个邻居。', 'mood', 5);
    }], ['下次再见', () => game.speak('回头见！')]]);
  }
  function fish12() {
    let s = social12();
    game.show('湖边钓鱼', '手动搏鱼要控制线的松紧，也可选两种短局练习。', [['湖畔搏鱼 · 手动',()=>game.quick13('fish',true)],['台钓 · 浮漂', () => timing12('float')], ['路亚 · 拟饵', () => timing12('lure')], ['查看渔获图鉴', ()=>game.atlas10()]]);
  }
  function shot12() {
    timing12('shot');
  }
  function timing12(kind) {
    let shot = kind === 'shot',
      float = kind === 'float',
      label = shot ? '投篮练习' : float ? '台钓 · 等待鱼口' : '路亚 · 等待咬口';
    game.pane9(label);
    let target = shot ? .55 : 0.26 + Math.random() * .48,
      width = shot ? .24 : .23;
    game.$('#studio').innerHTML = '<div style="text-align:center;font-size:48px;margin:10px">' + (shot ? '🏀' : float ? '🎣' : '🐟') + '</div><p id="fishState12" style="text-align:center">准备中…</p><div style="height:22px;background:#d3dfdc;border-radius:15px;overflow:hidden;position:relative;margin:14px 1px"><div style="position:absolute;left:' + 100 * (target - width / 2) + '%;width:' + 100 * width + '%;height:100%;background:#69ba89"></div><div id="fishPin12" style="position:absolute;left:0;width:5px;height:100%;background:#dd8041;border-radius:3px"></div></div><small>在绿色区域点击' + (shot ? '出手' : '收竿') + '。可重复尝试。</small>';
    let start = performance.now(),
      wait = shot ? 0 : 700 + Math.random() * 1000,
      p = 0,
      finished = false;
    let action = game.btn('#studio', shot ? '出手' : '收竿', () => {
      if (finished) return;
      finished = true;
      clearInterval(timer);
      let ok = performance.now() - start >= wait && Math.abs(p - target) < width / 2;
      if (!ok) {
        game.show(shot ? '差一点！' : '鱼跑掉啦', shot ? '调整出手时机，再试一球。' : '收竿的时机还差一点，重新抛竿吧。', [[shot ? '再投一次' : '再抛一次', () => timing12(kind)], ['休息一下', () => game.speak('湖边的风很舒服。')]]);
        return;
      }
      let s = social12();
      if (shot) {
        s.shots++;
        memory12('篮球场', '命中一球！', 0);
        game.award9('firstShot12', '湖畔神投手', '篮球场第一次进球');
        game.show('漂亮！进球了', '累计命中 ' + s.shots + ' 球。', [['再投一次', shot12], ['回到球场', () => game.effect('好球！', 'mood', 9)]]);
      } else {
        let f = game.pick12(float ? ['白鲢', '鲫鱼', '餐条', '餐条'] : ['翘嘴', '翘嘴', '餐条']),
          len = +((f === '白鲢' ? 25 : f === '鲫鱼' ? 12 : f === '餐条' ? 6 : 18) + Math.random() * (f === '餐条' ? 9 : 25)).toFixed(1);
        s.fish[f] = (s.fish[f] || 0) + 1;
        game.logPractice10(f,len);game.collection10();
        s.best = Math.max(s.best, len);
        memory12('钓鱼', f + ' · ' + len + ' cm', 0);
        game.award9('fish12' + f, '初遇' + f, '湖畔鱼类图鉴');
        game.show('钓到' + f + '！', '长度 ' + len + ' cm · 已记录到鱼类图鉴。', [['收入鱼篓', () => {
          game.keep19(f, len);
          game.speak('收好啦');
        }], ['放流这条鱼', () => game.effect('鱼儿游回湖里了。', 'mood', 10)], ['继续钓鱼', fish12]]);
      }
      game.save();
    }, 'action');
    let timer = setInterval(() => {
      let pin = game.$('#fishPin12');
      if (!game.dialog.open || !pin || finished) {
        clearInterval(timer);
        return;
      }
      let d = performance.now() - start;
      p = d < wait ? 0 : (d - wait) / 1350 % 2;
      p = p > 1 ? 2 - p : p;
      pin.style.left = 100 * p + '%';
      game.$('#fishState12').textContent = d < wait ? '静静等待…' : Math.abs(p - target) < width / 2 ? shot ? '现在出手！' : '咬钩了！' : shot ? '观察出手范围' : '浮漂正在动';
      action.disabled = d < wait;
    }, 25);
  }
  function rental12() {
    game.show('南端租车小站', '小小的自行车停靠点。租一辆车，沿湖边骑行一会儿。', [['骑行 2 分钟', () => {
      game.rideUntil12 = game.clock + 120;
      social12().rides++;
      memory12('骑行', '从南岸出发环湖。', 0);
      game.speak('骑行模式已开启，移动更快', 4);
    }], ['还车', () => {
      game.rideUntil12 = 0;
      game.speak('自行车已归还。');
    }], ['看看地图', atlas12]]);
  }
  function stray12(name, coat, x, z, id) {
    const num=({橘子:22,团团:10,雪糕:9,小麦:23,小灰:26,小黑:25,小橘:35,斑斑:20})[name],g=game.pet8(num)
    g.position.set(x,.07,z)
    g.rotation.set(0, id * 1.8, 0);
    let meet = () => {
      let s = game.social12(),
        known = s.cats.includes(name);
      game.show(name, known ? game.pick12(['它已经记得你了，在你脚边转了一圈。', '它闭上眼睛，静静晒太阳。', '它从树后走出来，试探着靠近 Lion。']) : '它从邻居家溜达出来，远远看着 Lion。', [['拜访它的家',()=>game.neighborMenu(({橘子:22,团团:10,雪糕:9,小麦:23,小灰:26,小黑:25,小橘:35,斑斑:20})[name])],['安静地打招呼', () => {
        if (!s.cats.includes(name)) s.cats.push(name);
        game.memory12(name, '在小区花园遇见它。');
        game.effect('猫咪慢慢眨了眨眼。', 'mood', 6);
      }], ['保持距离，观察它', () => {
        game.memory12(name, '远远看了一会儿。');
        game.speak('它在这里安心休息。');
      }], ['留一份猫粮', () => {
        if (!s.cats.includes(name)) s.cats.push(name);
        game.memory12(name, '放下一份猫粮。');
        game.effect('它闻了闻，慢慢靠近。', 'mood', 8);
      }]]);
    };
    game.mark(name, x, .8, z, () => game.move(x + .8, z, meet), 5);
    game.targets.push([g, x + .8, z, meet]);
    game.motions.push(() => {
      if(game.homeward8(g,-1,num))return
      g.rotation.y = id * 1.8 + .36 * Math.sin(game.clock * .7 + id);
      g.position.y = .07 + .02 * Math.sin(game.clock * 3 + id);
    });
  }
  Object.assign(game, {
    social12,
    memory12,
    atlas12,
    journal12,
    neighbor12,
    encounter12,
    fish12,
    shot12,
    timing12,
    rental12,
    stray12
  });
  return function initialize() {
    game.spots12 = [['院门', -22, 10.35], ['庭院', -26, 1.68], ['家门口', -34, 2.51], ['栈道入口', 2.4, 0], ['北边篮球场 A', -7, -18], ['北边篮球场 B', -7, -29], ['足球场', -24, -25], ['南端租车点', -4, 13], ['北湾钓点', 3.7, -33], ['树荫钓点', 3.7, -9], ['南岸钓点', 3.7, 10], ['猫咪花园', -19, -5], ['邻里小广场', -16, 3]];
    game.pick12 = a => a[Math.floor(Math.random() * a.length)];
    game.rideUntil12 = 0;
  };
}
