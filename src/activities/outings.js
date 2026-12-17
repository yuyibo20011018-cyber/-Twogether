export function registerActivitiesOutings(game) {
  function play19(id, x, z) {
    let w = game.world19,
      d = game.cast17.lin?.shiba,
      l = game.cast17.lin?.o;
    let p = game.E13.props = {
      id,
      type: 'district',
      remove: [],
      u: 0
    };
    let chats = {
      visit19: '霖霖说「来喜，看看谁来啦！」',
      food19: '阿乐说「刚出锅，还热着呢！」',
      post19: '大齐说「小爪印也算签收啦！」',
      sell19: '小王说「这一篓我给你算 ' + game.fishVal19() + ' 金币。」',
      market19: '林阿姨说「这篮菜能卖 ' + game.vegVal19() + ' 金币。」',
      store19: '桃桃说「新到的草莓兔要试试吗？」',
      dad19: '爸爸说「这只猫怎么这么像你呀？」',
      ride19: '霖霖说「出发喽！」'
    };
    if (chats[id]) game.speak(chats[id], 3);
    game.E13.stage = 'action';
    game.E13.elapsed = 0;
    game.E13.lastWall = performance.now();
    game.rot = .24;
    game.tilt = .59;
    game.zoom = .69;
    if (game.charges19[id]) return game.clinic20(p, id);
    if (id === 'guest20') return game.post20(p);
    if (id === 'tale20') return game.taleStage20(p);
    let prop = (fn, parent) => {
      let g = game.makeObj13(fn, parent);
      p.remove.push(g);
      return g;
    };
    let smooth = game.T.MathUtils.smoothstep;
    let fn = () => {},
      parts = [];
    if (id === 'swing19') {
      parts = ['爬上木秋千', '越荡越高', '慢慢停下来'];
      fn = (u, t) => {
        let a = Math.sin(t * 2.05) * Math.sin(u * Math.PI) * .79;
        w.swing.rotation.x = a;
        game.cat.position.set(x, .9 + 2.8 * (1 - Math.cos(a)), z - 2.8 * Math.sin(a));
        game.cat.rotation.x = a;
        game.cat.rotation.y = 0;
      };
      p.reset = () => {
        w.swing.rotation.x = 0;
        game.cat.position.set(x, .09, z);
      };
    } else if (id === 'pier19') {
      parts = ['沿花灯走向水边', '看看远处的摩天轮', '等帆船从莲花旁经过'];
      game.rot = -.91;
      game.tilt = .28;
      game.zoom = 2;
      fn = u => {
        game.cat.rotation.y = 2;
        game.cat.position.x = x + 3.4 * Math.sin(u * Math.PI);
      };
      p.reset = () => {
        game.cat.position.x = x;
        game.rot = .19;
        game.tilt = .74;
      };
    } else if (id === 'dad19') {
      let a = p.actor = game.companion14(0, -1.52, 4, Math.PI);
      a.position.y = .25;
      for (let n of ['RLeg0', 'LLeg0']) a.getObjectByName(n).rotation.x = -1.46;
      prop(game.phone19, a);
      parts = ['爸爸在沙发上打开抖音', '爸爸划到一段小猫视频', '爸爸把手机转给 Lion 看'];
      game.rot = 2.38;
      fn = (u, t) => {
        a.rotation.y = Math.PI - .35 * smooth(u, .6, .86);
        a.getObjectByName('Right0').rotation.x = -1.37 + .28 * Math.sin(4 * t);
        game.cat.rotation.y = 0;
        game.head.rotation.x = -.38;
      };
      p.reset = () => {
        a.userData.companion = false;
        for (let n of ['RLeg0', 'LLeg0', 'Right0']) a.getObjectByName(n).rotation.x = 0;
        a.position.set(-1.55, .09, 2.68);
      };
    } else if (id === 'ride19') {
      game.zoom = 1.15;
      parts = ['坐稳啦，戴好头盔', '霖霖带着来喜和 Lion 兜风', '回到家门口停好车'];
      fn = u => {
        let [X, Z, dir] = game.motor19(x, z, u);
        game.cat.position.set(X, 1.31, Z);
        game.cat.rotation.y = dir;
      };
      p.reset = () => {
        game.cat.position.set(x, .09, z);
      };
    } else if (['can19', 'dry19', 'visit19'].includes(id)) {
      let visit = id === 'visit19',
        dry = id === 'dry19';
      let dish = prop(() => {
        game.cyl(dry ? 0x4da6af : 0xf5b04f, 0, 0, 0, .71, .22);
        game.cyl(game.cream, 0, .12, 0, .61, .03);
      });
      dish.position.set(x + .08, .22, z - .59);
      dish.visible = !visit;
      let pack = prop(() => {
        if (dry) {
          game.box(0xf4ba59, 0, 0, 0, .4, .48, .2, .045);
          game.box(game.cream, 0, 0, .106, .26, .21, .02);
        } else {
          game.cyl(0xe28054, 0, 0, 0, .39, .38);
          game.cyl(0xdedacb, 0, .19, 0, .41, .032);
          game.hoop(game.white, 0, .217, 0, .082, .019);
        }
      });
      pack.visible = !visit;
      let treats = prop(() => {
        for (let i = -1; i <= 1; i++) game.egg(dry ? 0xf3d29c : 0xbb7553, i * .16, 0, 0, .19, .15, .19);
      });
      parts = visit ? ['霖霖打开客厅迎接 Lion', '伸出小爪和来喜击掌', '来喜开心地摇尾巴'] : ['霖霖拿出' + (dry ? '冻干' : '罐头'), '把食物倒入小碗', '来喜低头吃光啦'];
      fn = (u, t) => {
        let a = smooth(u, .18, .47),
          b = smooth(u, .55, .88);
        l.position.set(x - 1.17, .09, z - 1.42);
        l.rotation.y = .51;
        d.position.set(x + .22, .09, z - 1.67 + .48 * a);
        d.rotation.y = 0;
        d.rotation.x = visit ? 0 : .37 * (a - b) * Math.abs(Math.sin(t * 5));
        d.getObjectByName('Curl').rotation.y = .9 * Math.sin(t * 8);
        d.getObjectByName('Shin0').rotation.x = visit ? -1.2 * (a - b) : 0;
        game.cat.rotation.y = Math.PI;
        game.feet[0].position.y = .22 + .38 * (a - b);
        pack.position.set(x - .68 + .46 * a, 1.08 - .24 * a, z - .69);
        pack.rotation.z = -a * 1.98;
        pack.visible = !visit && u < .64;
        treats.visible = !visit && u > .27;
        treats.position.set(x - .72 + .81 * a, 1.05 - .65 * a, z - .65);
        treats.scale.setScalar(1 - b);
      };
      p.reset = () => {
        d.rotation.x = 0;
        d.getObjectByName('Shin0').rotation.x = 0;
      };
    } else if (id === 'harvest19') {
      let g = prop(() => {
        game.box(game.wood, 0, 0, 0, .91, .37, .66);
        for (let j = 0; j < 3; j++) game.egg(game.seeds19[j][4], j * .26 - .26, .23, 0, .34, .34, .34);
      });
      parts = ['看看哪些成熟了', '低头摘菜', '把新鲜蔬菜装进篮子'];
      fn = (u, t) => {
        game.cat.rotation.y = Math.PI;
        game.head.rotation.x = .4 * Math.sin(t * 4);
        g.position.set(x + .52, .31 + .29 * u, z - .52);
        g.scale.setScalar(.2 + .8 * u);
      };
    } else {
      let courier = id === 'food19' || id === 'post19',
        sale = id === 'sell19' || id === 'market19',
        store = id === 'store19';
      let o = w[id],
        k = sale ? -1 : 1;
      if (!courier && !id.includes('market')) game.rot = Math.PI + .21;
      let bag = prop(() => {
        game.box(id === 'sell19' ? 0x468ea6 : id === 'food19' ? 0xe6a344 : 0xb78257, 0, 0, 0, .83, .47, .53, .045);
        game.box(game.cream, 0, .24, 0, .15, .03, .53);
        if (sale) for (let j = -1; j <= 1; j++) game.egg(id === 'sell19' ? 0x9fcad2 : 0x9fc454, j * .24, .28, 0, .23, .24, .39);
      });
      parts = courier ? ['确认收件人', '接过' + (id === 'food19' ? '外卖' : '包裹'), '签收，向小哥道谢'] : sale ? ['把货物放上秤', '核对数量和价格', '收好货款'] : ['进店和桃桃打招呼', '看看零食与新衣', '打开宠物店货架'];
      fn = (u, t) => {
        let a = smooth(u, .21, .77);
        game.cat.rotation.y = id === 'market19' ? 2.47 : courier ? 1.57 : 0;
        if (courier) {
          o.position.set(x + 1.3, .09, z);
          o.rotation.y = -1.57;
        }
        if (o) {
          o.rotation.x = .24 * Math.sin(Math.PI * u);
          let arm = o.getObjectByName('Right' + (id === 'food19' ? 1 : id === 'store19' ? 3 : 0));
          if (arm) arm.rotation.x = -.38 - 1.04 * Math.sin(Math.PI * u);
        }
        bag.position.set(x + (courier ? .93 - .58 * a : id === 'market19' ? .79 * a : 0), .59 + .46 * (sale ? a : 1 - a), z + (courier ? 0 : id === 'market19' ? -.84 * a : .37 + .64 * (sale ? a : 1 - a)));
        if (store) bag.rotation.y = t;
      };
      p.reset = () => {
        if (o) {
          o.rotation.x = 0;
          let arm = o.getObjectByName('Right' + (id === 'food19' ? 1 : id === 'store19' ? 3 : 0));
          if (arm) arm.rotation.x = -.38;
        }
      };
    }
    p.play = t => {
      let u = p.u = Math.min(1, t / game.E13.queue[0].seconds);
      game.E13.summary = parts[u < .25 ? 0 : u < .75 ? 1 : 2];
      fn(u, t);
    };
    p.play(0);
  }
  Object.assign(game, {
    play19
  });
  return function initialize() {
    game.errands17 = {
      ...game.special19,
      parcel: ['取快递', '📦', '驿站核对取件码，领回包裹交给姐姐', -72, 28.5, '驿站小哥', 3],
      fruit: ['买水果', '🍊', '挑橙子、称重，送回家给妈妈', -81, 28.5, '水果店阿姨', 1],
      aid: ['补充急救包', '✚', '在药房领取创可贴，回家交给爸爸收好', -90, 28.5, '药房店员', 0],
      bread: ['带回早餐', '🥐', '面包房装袋，把早餐带给小波', -63, 28.5, '面包师', 2],
      school: ['幼儿园送绘本', '📚', '在西门外把绘本递给老师，听孩子们读故事', -141, -36, '幼儿园老师'],
      clean: ['清扫街道', '🍂', '和环卫师傅清扫落叶、捡纸屑，装进绿桶', -67, -15, '环卫师傅'],
      lin: ['找霖霖散步', '🐾', '在地图上找到霖霖，和来喜结伴走一段', 0, 0, '霖霖'],
      kitten: ['给小猫添水', '💧', '放下水碗，等花卷走近喝水再收碗', -57, -10, '花卷'],
      puppy: ['陪狗狗捡球', '🎾', '把球滚出去，等松饼追上叼回来', -89, -22, '松饼'],
      flowers: ['照料花坛', '🌷', '向园丁借水壶，浇花后归还', -64, -4, '园丁']
    };
    game.shops17 = [['aid', '安心药房', 0x298776], ['fruit', '四季果铺', 0xd16a34], ['parcel', '菜鸟驿站', 0x2775bb], ['bread', '麦香面包房', 0xb16d46]];
    game.cast17 = {};
    game.lin17 = null;
    game.signs17 = {};
    game.linSites17 = [[-59, -14], [-87, -38], [-70, -21], [-58, -12], [-92, -62], [1.3, -24], [-124, -32], [-65, 14]];
  };
}
