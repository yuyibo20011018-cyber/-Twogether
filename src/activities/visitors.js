export function registerActivitiesVisitors(game) {
  function spawn20() {
    let m = game.m20;
    if (m.guest != null || m.item != null || Date.now() < m.due) return;
    let next = Math.floor(Math.random() * game.places20.length);
    if (next === m.last) next = (next + 1) % game.places20.length;
    m.guest = m.last = next;
    if (!m.deck.length) m.deck = [0, 1, 2];
    m.gift = m.deck.splice(Math.floor(Math.random() * m.deck.length), 1)[0];
    game.save();
  }
  function guest20() {
    if (game.E13.running) return game.speak('先完成手上的活动吧');
    spawn20();
    let m = game.m20;
    if (m.item != null) {
      let [item, title, story, a, b] = game.tales20[m.item];
      game.show(item + ' · ' + title, story + '\n完成后消耗道具，途中结束可以再来。', [[a, () => begin(0)], [b, () => begin(1)], ['先留在背包里', () => game.speak('等你想出发时，到背包里找我。')]]);
      return;
    }
    function begin(n) {
      m.choice = n;
      game.save();
      game.quick13('tale20');
    }
    if (m.guest == null) return game.show('星邮差的留言', '下一班星邮车约 ' + Math.max(1, Math.ceil((m.due - Date.now()) / 1000)) + ' 秒后抵达。', [['看看背包', bag]]);
    game.show('星邮差阿遥', '「我在' + game.places20[m.guest][2] + '附近，带着一件有故事的东西。找找地图上的金色星星吧。」', [['去找阿遥', () => game.quick13('guest20')], ['我自己找', () => game.speak('点地图上的星星，或点戴紫帽的邮差。')]]);
  }
  function bag() {
    let m = game.m20;
    spawn20();
    if (game.E13.running) return game.show('随身背包', '活动结束后可以使用道具。\n金币 ' + game.purse.cash + ' · 鱼获 ' + game.purse.fish.length + ' · 罐头 ' + game.purse.food[0] + ' · 冻干 ' + game.purse.food[1], []);
    let msg = '金币 ' + game.purse.cash + '  ·  正穿着「' + game.suits19[game.purse.wear][0] + '」\n' + game.seeds19.map(([n], i) => n + ' × ' + game.purse.veg[i]).join('    ');
    game.show('Lion 的背包', msg, [['礼物袋与邀约', () => game.openGifts()], [m.item != null ? '✦ 使用 ' + game.tales20[m.item][0] : m.guest != null ? '✦ 寻找星邮差 · ' + game.places20[m.guest][2] : '✦ 下次奇遇', guest20], ['来喜罐头 × ' + game.purse.food[0], () => game.quick13(game.purse.food[0] ? 'can19' : 'store19')], ['冻干 × ' + game.purse.food[1], () => game.quick13(game.purse.food[1] ? 'dry19' : 'store19')], ['衣橱 · ' + game.purse.owned.length + ' 套', () => game.closet19()], ['鱼篓 · ' + game.purse.fish.length + ' 尾', () => game.show('鱼篓', game.purse.fish.map(f => f.name + ' · ' + f.len + ' cm · ' + f.price + ' 币').join('\n') || '还没有鱼获', [[game.purse.fish.length ? '去卖鱼 · ' + game.fishVal19() + ' 币' : '湖边钓鱼', () => game.quick13(game.purse.fish.length ? 'sell19' : 'fish')]])], ['菜篮 · ' + game.vegVal19() + ' 币', () => game.vegVal19() ? game.quick13('market19') : game.farm19()], ['爸爸的礼物 · ' + game.data.gifts.length, game.oldBag20], ['纪念册 · ' + m.collection.length + ' / 6', () => game.show('奇遇纪念册', (m.collection.join('、') || '星邮差会带来第一件道具。') + '\n\n' + m.history.join('\n'), [['回背包', bag]])], ['金币账本', game.ledger19]]);
  }
  function visitorBuild20() {
    let a = game.resident15(3, 1.03, {
      e78795: 0x7566a6
    });
    game.makeObj13(() => {
      game.cyl(0x755b99, 0, 2.31, 0, 1.04, .32);
      game.cyl(0x573d76, 0, 2.17, 0, 1.25, .08);
      game.box(0xb77b46, 0, 1.08, -.51, .98, .85, .49, .065);
      game.box(0xfff1c2, 0, 1.13, .42, .64, .39, .08);
      for (let i = 0; i < 4; i++) game.box(0xffce49, 0, 2.97, 0, .105, .65, .115, 0, i * .785);
    }, a);
    let entry = [a, 0, 0, guest20];
    game.targets.push(entry);
    game.motions.push(() => {
      if (!game.E13.running && game.m20.item == null && game.m20.guest == null && Date.now() >= game.m20.due) {
        spawn20();
        game.speak('星邮差到了' + game.places20[game.m20.guest][2] + '！去找地图上的金星。', 5);
      }
      let idx = game.m20.guest;
      a.visible = idx != null;
      let label = game.m20.item != null ? '背包 · 礼物' : idx != null ? '背包 ✦' : '背包';
      if (game.$('#bag20').textContent !== label) game.$('#bag20').textContent = label;
      if (idx == null) {
        a.position.y = -50;
        return;
      }
      let [x, z] = game.places20[idx];
      entry[1] = x;
      entry[2] = z;
      a.position.set(x - .86, .09, z - .89);
      a.rotation.y = .68;
      a.getObjectByName('Right3').rotation.x = -1.34 + .44 * Math.sin(game.clock * 4);
    });
  }
  function post20(p) {
    let gift = game.makeObj13(() => {
      game.box(0x8562ab, 0, 0, 0, .59, .41, .56, .065);
      game.box(0xffdd8a, 0, .027, 0, .12, .47, .58);
      game.box(0xffdd8a, 0, .03, 0, .61, .46, .12);
    });
    p.remove.push(gift);
    let [x, z] = game.places20[game.m20.guest];
    p.play = t => {
      let u = game.T.MathUtils.smoothstep(t / game.E13.queue[0].seconds, .18, .82);
      game.cat.rotation.y = -2.36;
      gift.position.set(x - .58 + .49 * u, 1.19 + .34 * Math.sin(u * Math.PI) - .5 * u, z - .62 + .21 * u);
      gift.rotation.y = u * 5;
      game.E13.summary = u < .17 ? '阿遥从邮包里取出一个紫色小盒子' : u < .86 ? 'Lion 伸爪接过礼物' : '打开看看，放进背包';
    };
    p.play(0);
  }
  function taleStage20(p) {
    let i = game.m20.item,
      k = game.m20.choice || 0,
      trip = i === 0,
      fire = i === 2;
    let obj = game.stage20(p, trip ? 0xfed093 : fire ? 0x8494a8 : 0x8a98bd, 8.4);
    let lion = game.actor20(p, -1, 0, 0);
    game.batch(obj(() => {
      game.box(trip ? 0x5ab2bf : 0xb1b7ad, 0, -.27, 0, 34, .5, 26);
      if (trip) {
        game.cyl(0xf6d897, .2, .02, -1, 10, .14, 6.5);
        game.cyl(0x92bd80, .3, .12, -1.33, 9, .11, 5.1);
        for (let j = 0; j < 30; j++) {
          let x = -4 + j * .85 % 3.8,
            z = -2.3 + j % 6 * .55;
          game.cyl(game.green, x, .39, z, .045, .48);
          game.egg(j % 2 ? 0xff9874 : 0xffdf81, x, .66, z, .36, .21, .35);
        }
        for (let j = 0; j < 5; j++) game.cyl(j % 2 ? 0xdb6347 : game.cream, 2.5, .61 + j * .8, -2.1, 1.64 - j * .14, .82);
        game.cyl(0x343f55, 2.5, 4.3, -2.1, 1.84, .17);
        game.light20(game.cyl(0xffdf74, 2.5, 4.77, -2.1, 1.17, .81));
        game.mesh(game.cap16, 0xc9553f, 2.5, 5.46, -2.1, 2, .66, 2);
        for (let j = 0; j < 9; j++) game.box(game.wood, .33, .09, 1.46 + .38 * j, 1.6, .13, .35);
      } else {
        game.box(fire ? 0x8bbfa9 : 0xedd6b1, 0, 1.67, -3.1, 8.8, 3.43, 2.7);
        game.box(fire ? 0x45655b : 0x347dac, 0, 3.45, -3.1, 9.25, .39, 3.1);
        for (let j = -3; j <= 3; j++) {
          game.box(0x437388, j * 1.16, 1.65, -1.69, 1.04, 2.18, .12);
          game.box(game.cream, j * 1.16, 1.6, -1.55, .055, 2.18, .07);
        }
        for (let j = -3; j < 4; j++) game.box(j % 2 ? game.cream : 0xeaa143, j * .91, .72, 1.14, .91, .14, .11);
        for (let j of [-1, 1]) game.cyl(game.dark, 2.72 * j, .46, 1.14, .096, .95);
        if (fire) {
          game.box(0xdb4f3d, -3.23, 1.02, -.62, 2.73, 1.81, 1.3, .08);
          game.box(0x89bdde, -2.36, 1.42, .06, .84, .74, .08);
          for (let j of [-1, 1]) game.egg(game.dark, -3.22 + j * .78, .38, .11, .74, .74, .22);
        }
      }
    }));
    let pieces = [],
      boat,
      staff,
      visitor,
      parcel,
      stream;
    if (trip) {
      boat = obj(() => {
        game.egg(0xbf744c, 0, 0, 0, 1.76, .53, 3.39);
        game.egg(0xf7ce8b, 0, .21, 0, 1.52, .22, 3.18);
      });
      for (let j = 0; j < 18; j++) pieces.push(obj(() => game.egg(k ? 0xffecd1 : 0xffe053, 0, 0, 0, .14, .14, .14)));
      parcel = obj(() => game.box(game.cream, 0, 0, 0, .57, .36, .07));
    } else {
      staff = game.actor20(p, 0, -1, 0, fire ? 0xdc5637 : 0x345480);
      game.makeObj13(() => {
        game.cyl(fire ? 0xffba3d : 0x304a78, 0, 2.29, 0, 1.09, .29);
        game.box(game.cream, 0, 1.19, .39, .6, .12, .05);
      }, staff);
      visitor = game.actor20(p, fire ? -1 : 1, 2, 0, 0x965b43);
      if (fire) {
        visitor.getObjectByName('outfit19')?.removeFromParent();
        visitor.scale.setScalar(.56);
        for (let j = 0; j < 14; j++) pieces.push(obj(() => game.egg(j < 7 ? 0xff9031 : 0x727785, 0, 0, 0, .8, 1, .83)));
        stream = obj(() => game.cyl(0x86d4f3, 0, 0, 0, 4, 1));
      } else parcel = obj(() => {
        game.box(0xc68e59, 0, 0, 0, .8, .52, .54);
        game.box(0x5693bf, 0, 0, 0, .2, .56, .56);
      });
    }
    let lines = trip ? ['剪开船票，坐船离开湖岸', '沿着木栈桥登上月湾岛', k ? '沿小径登上灯塔坡' : '穿过花田，萤火虫在脚边亮起', k ? '寄出盖好邮戳的明信片' : '带上萤火玻璃瓶，向小岛道别'] : fire ? ['花房冒烟，Lion 在集合点等待', k ? '霖霖和 Lion 清点后发现少了小猫' : 'Lion 把猫窝位置告诉消防员', '消防员扑灭火苗，抱出小猫', '小猫平安回到大家身边'] : ['驿站报案，Lion 留在岗亭旁', k ? '快递员核对收件信息' : '警员收到蓝羽包裹的线索', '警员找回包裹，带走嫌疑人', '失主领回了包裹，托阿遥送来谢礼'];
    p.play = t => {
      let u = t / game.E13.queue[0].seconds,
        s = game.T.MathUtils.smoothstep,
        A = s(u, .06, .36),
        B = s(u, .38, .76),
        C = s(u, .73, .95);
      game.E13.summary = lines[u < .24 ? 0 : u < .47 ? 1 : u < .78 ? 2 : 3];
      if (trip) {
        boat.position.set(.33, .08 + .06 * Math.sin(t * 3), 5.1 - 1.61 * A);
        lion.position.set(.33 + (k ? 1.48 : -1.65) * B, .38 - .18 * A + .08 * Math.abs(Math.sin(t * 6)), 5 - 3.38 * A - 2.26 * B);
        lion.rotation.y = Math.PI + (k ? -.54 : .54);
        parcel.visible = !!k && u > .62;
        parcel.position.copy(lion.position).add(game.v(.35, .74, .52));
        pieces.forEach((g, j) => {
          g.visible = u > .34;
          g.position.set((k ? 2 : -1.92) + 1.56 * Math.sin(j + t * .53), .9 + .64 * Math.cos(t + j) + C, 1.46 * Math.cos(j * 4 + t * .45) - .6);
        });
      } else {
        lion.position.set(.27, .08, 1.94);
        lion.rotation.y = 2.95;
        lion.getObjectByName('KittyHead').rotation.y = .3 * Math.sin(t * 3);
        staff.position.set(-1.7 + 1.25 * A + (fire ? 0 : 3.88 * B), .07, .2);
        staff.rotation.y = 1.43;
        game.stride14(staff, 0, t * 8, .36 * (1 - C));
        if (fire) {
          pieces.forEach((g, j) => {
            let q = (j * .31 + t * .9) % 1;
            g.position.set(.96 + .59 * Math.sin(j * 8), j < 7 ? .57 + q : 1.43 + q * 2.6, -1.43);
            g.scale.setScalar((1 - B) * (.7 + .42 * q));
          });
          stream.visible = u > .34 && u < .76;
          game.segment13(stream, game.v(-.19, 1.27, .26), game.v(.96, 1.1, -1.26));
          visitor.visible = u > .6;
          visitor.position.set(.64, 1.14 - .99 * C, .51 + 1.87 * C);
        } else {
          visitor.position.set(1.83 + 3.97 * B, .08, -.18);
          visitor.rotation.y = 1.57;
          game.stride14(visitor, 1, t * 9, .43);
          parcel.position.set(1.61 - 1.17 * B, .89 - .5 * B, .29 + 1.47 * C);
        }
      }
    };
    p.play(0);
  }
  Object.assign(game, {
    spawn20,
    guest20,
    bag,
    visitorBuild20,
    post20,
    taleStage20
  });
  return function initialize() {
    game.special19 = {
      guest20: ['寻找星邮差', '✦', '在金色星标处领取奇遇道具', -63, -23, '星邮差阿遥'],
      tale20: ['开启奇遇', '✉', '使用背包里的道具，选择故事走向', 3, -19, '星邮差阿遥'],
      visit19: ['去霖霖家', '🏡', '到 24 幢做客，和来喜击掌', -101, 9, '霖霖'],
      can19: ['喂来喜罐头', '🥫', '从背包取一罐，开罐后倒进食盆', -101, 9, '来喜'],
      dry19: ['奖励来喜冻干', '🦴', '请来喜坐好，再给一份冻干', -101, 9, '来喜'],
      ride19: ['一起兜风', '🛵', '白天和霖霖、来喜坐电动车看风景', -94, 16.25, '霖霖'],
      swing19: ['荡秋千', '🌿', '在儿童乐园荡秋千，慢慢停稳再下来', -56, -26, '乐园管理员'],
      dad19: ['陪爸爸刷抖音', '📱', '在沙发旁和爸爸一起看小动物视频', -1.4, 2.58, '爸爸'],
      store19: ['逛宠物店', '🛍', '到南门选零食、试新衣，结算后打开商店', -99, 28.5, '店长桃桃'],
      sell19: ['卖鱼给小王', '🐟', '卖出鱼篓里的全部鱼，按种类和长度结算', -54, 28.5, '鱼贩小王'],
      vet19: ['Lion 体检', '🩺', '北区称重、听诊，记录下次检查日期', -85, -92, '夏医生'],
      dogvet19: ['来喜体检', '🐕', '陪来喜到北区做例行检查', -85, -92, '夏医生'],
      bath19: ['Lion 洗澡', '🫧', '冲洗、搓泡泡，再吹干毛发', -66, -92, '美容师小米'],
      dogbath19: ['来喜洗澡', '🛁', '陪来喜洗澡，吹干蓬松的尾巴', -66, -92, '美容师小米'],
      harvest19: ['回院子收菜', '🥬', '采收所有成熟的蔬菜，放进菜篮', 1.5, -7, '妈妈'],
      market19: ['卖菜给林阿姨', '🧺', '送到菜摊，按品种结清整篮菜款', -11, 8.2, '林阿姨'],
      food19: ['接外卖', '🍱', '到院门核对订单，接过热饭', -22, 14.6, '骑手阿乐'],
      post19: ['签收快递', '📦', '到院门签收快递，和快递员道谢', -22, 14.6, '快递员大齐'],
      pier19: ['湖畔看摩天轮', '🎡', '走到观景台，看看湖面和远处的彩色吊舱', 3, -19, '湖畔导览员']
    };
    game.pay19 = {
      shop: 15,
      tennis: 10,
      garden: 6,
      dad: 7,
      mom: 7,
      ball: 8,
      fish: 6,
      cycle: 9,
      walk: 8,
      nap: 3,
      eat: 4,
      parcel: 14,
      fruit: 13,
      aid: 13,
      bread: 11,
      school: 16,
      clean: 15,
      lin: 9,
      kitten: 8,
      puppy: 9,
      flowers: 10,
      visit19: 8,
      can19: 6,
      dry19: 5,
      ride19: 10,
      swing19: 5,
      dad19: 7,
      food19: 10,
      post19: 12,
      pier19: 6,
      harvest19: 5
    };
    game.charges19 = {
      vet19: 22,
      dogvet19: 22,
      bath19: 14,
      dogbath19: 16
    };
  };
}
