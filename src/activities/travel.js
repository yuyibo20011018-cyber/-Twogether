export function registerActivitiesTravel(game) {
  function gift17(id) {
    return game.makeObj13(() => {
      if (id === 'fruit') {
        game.box(0xbb8650, 0, 0, 0, .63, .25, .44);
        for (let j = -1; j <= 1; j++) game.egg(0xff9c32, j * .2, .16, 0, .23, .24, .24);
      }
      if (id === 'parcel') {
        game.box(0xd7a464, 0, 0, 0, .73, .54, .52);
        game.box(0xefc894, 0, 0, 0, .13, .55, .54);
        game.box(game.white, .19, .28, 0, .21, .01, .19);
      }
      if (id === 'bread') {
        game.box(0xe3b674, 0, 0, 0, .52, .56, .29);
        for (let j of [-1, 1]) game.egg(0xc5823d, j * .12, .31, 0, .19, .56, .19, j * .23);
      }
      if (id === 'aid') {
        game.box(0xf4faf6, 0, 0, 0, .51, .43, .21);
        for (let k of [-1, 1]) {
          game.box(0x3c9b73, 0, 0, k * .11, .3, .08, .02);
          game.box(0x3c9b73, 0, 0, k * .11, .08, .32, .02);
        }
      }
      if (id === 'school') {
        game.box(0x4877ac, 0, 0, 0, .59, .13, .46);
        game.box(game.white, 0, .09, 0, .55, .07, .44);
        let lid = game.makeObj13(() => game.box(0xe9ac3c, .295, 0, 0, .59, .03, .46), game.holder);
        lid.name = 'cover17';
        lid.position.set(-.295, .14, 0);
      }
      if (id === 'puppy') {
        game.egg(0xe87547, 0, 0, 0, .29, .29, .29);
        game.hoop(game.white, 0, 0, 0, .14, .016);
      }
      if (id === 'kitten') {
        game.cyl(0xecad64, 0, 0, 0, .58, .17);
        game.cyl(0x83d2e2, 0, .091, 0, .51, .024);
      }
      if (id === 'flowers') {
        game.cyl(0x61a394, 0, 0, 0, .39, .42);
        game.twig(game.v(0, 0, 0), game.v(.41, .24, 0), .07, 0x61a394);
        game.hoop(0x61a394, 0, .2, 0, .17, .028).rotation.x = 0;
      }
    });
  }
  function travel17(id) {
    let info = game.errands17[id];
    if (id === 'dad19') return game.toHome13(() => game.move13(-1.4, 2.58, () => game.play19(id, -1.4, 2.58)));
    if (id === 'harvest19') {
      let collect = () => game.move13(1.5, -7, () => game.play19(id, 1.5, -7));
      if (game.level === 0) return collect();
      if (game.level === 4) return game.through15(false, true, collect, "farm");
      return game.toHome13(() => game.move13(...game.arrival13, () => {
        game.go(0, ...game.front13);
        collect();
      }));
    }
    if (game.level === 7) {
      if (game.shops7[id] && game.shop7 === id) return game.act7(id);
      return game.leave7(() => game.travel17(id));
    }
    if (game.level !== 4) {
      if (game.level === 0) return game.move13(9.95, 15.84, () => {
        game.go(4, ...game.gate13);
        game.travel17(id);
      });
      if (game.level !== 1) return game.toHome13(() => game.travel17(id));
      return game.move13(...game.arrival13, () => {
        game.go(0, ...game.front13);
        game.travel17(id);
      });
    }
    let [x, z] = id === 'guest20' ? game.places20[game.m20.guest] : id === 'tale20' ? game.tales20[game.m20.item].slice(8, 10) : id === 'lin' ? [game.cast17.lin.x, game.cast17.lin.z] : info.slice(3, 5);
    game.E13.summary = id === 'lin' ? '去地图上紫色的标记找霖霖' : info[6] != null ? '穿过南门，去找' + info[5] : id === 'school' ? '从西门去幼儿园' : '去找' + info[5];
    if (id === 'guest20') game.E13.summary = '在' + game.places20[game.m20.guest][2] + '寻找阿遥';
    if (id === 'tale20') game.E13.summary = game.tales20[game.m20.item][1];
    if (game.shops7[id]) {
      let s = game.shops7[id];
      game.E13.summary = '走到' + s.name + '门口，推门进去';
      return game.move13(s.x, 30.2, () => {
        game.enter7(id);
        game.act7(id);
      });
    }
    if (id === 'school') {
      let book = game.gift17(id);
      game.E13.props = {
        type: 'carry',
        gift: book,
        remove: [book]
      };
    }
    game.move13(x, z, () => game.special19[id] ? game.play19(id, x, z) : game.start17(id, x, z));
  }
  function start17(id, x, z) {
    let info = game.errands17[id],
      npc = game.cast17[id],
      o = npc.o,
      goods = info[6] != null,
      gift = game.E13.props?.gift || gift17(id);
    let p = game.E13.props = {
      type: 'district',
      id,
      gift,
      npc,
      u: 0,
      remove: [gift]
    };
    game.E13.stage = 'action';
    game.E13.elapsed = 0;
    game.E13.lastWall = performance.now();
    game.rot = goods ? Math.PI + .16 : id === 'school' ? 1.24 : .29;
    game.tilt = .64;
    game.zoom = .67;
    if (id === 'lin') p.lane = game.lane17(x, z);
    let messages = {
      parcel: ['姐姐发来了取件码', '小哥扫码，在货架上查找', '核对包裹，交给 Lion'],
      fruit: ['挑三个橙子', '阿姨把橙子放上秤', '装好果篮，接稳啦'],
      aid: ['递上家庭用品清单', '店员取出创可贴', '核对好包装，带回家'],
      bread: ['挑两根刚烤好的面包', '面包师装进纸袋', '带给小波当早餐'],
      school: ['和老师打招呼', '把绘本递给老师', '老师翻开绘本，大家围过来听'],
      clean: ['找到地上的纸屑', '捡起纸屑，和师傅把落叶聚拢', '把纸屑和落叶收进绿桶'],
      lin: ['霖霖招招手，一起出发', '跟着霖霖和来喜散步', '陪来喜慢慢走回来，打个招呼'],
      kitten: ['在树荫下放水碗', '等花卷低头喝水', '喝饱了，收好水碗'],
      puppy: ['把球滚给松饼', '松饼跑过去捡球', '松饼叼着球跑回来了'],
      flowers: ['园丁借给 Lion 一把小水壶', '倾斜水壶，浇一排花', '把小水壶还给园丁']
    }[id];
    let stream;
    if (id === 'flowers') {
      let water = game.makeObj13(() => {
        stream = game.cyl(0x72cdea, 0, 0, 0, .04, .54);
      });
      p.remove.push(water);
    }
    p.play = t => {
      let u = p.u = Math.min(1, t / game.E13.queue[0].seconds),
        s = game.T.MathUtils.smoothstep;
      game.E13.summary = messages[u < .26 ? 0 : u < .72 ? 1 : 2];
      game.cat.rotation.y = Math.atan2(o.position.x - game.cat.position.x, o.position.z - game.cat.position.z);
      game.head.rotation.x = -.1 + .21 * Math.sin(t * 4);
      if (npc.arm && id !== 'clean') {
        npc.arm.rotation.x = -.56 - 1.07 * Math.sin(Math.PI * u);
        npc.other.rotation.x = -.49 - .64 * Math.sin(Math.PI * u);
        o.rotation.x = .22 * s(u, .55, .88);
      }
      if (goods) {
        let a = s(u, .14, .55),
          b = s(u, .65, .94);
        gift.visible = u > .13;
        gift.position.set(x + 1.56 * (1 - a), 1.31 + .36 * Math.sin(Math.PI * a) + .31 * Math.sin(Math.PI * b) - .64 * b, 29.38 - .46 * b);
        o.rotation.y = Math.PI - .82 * Math.sin(Math.PI * a);
        game.cat.rotation.y = 0;
      } else if (id === 'school') {
        let a = s(u, .18, .63);
        gift.position.set(x - .41 - a * .48, .56 + .57 * a + .06 * Math.sin(t * 4), z);
        gift.rotation.z = -a * .16;
        gift.getObjectByName('cover17').rotation.z = 2.95 * s(u, .6, .81);
      } else if (id === 'lin') {
        let [dx, dz] = p.lane,
          a = game.stroll17(u);
        game.cat.position.x = x + dx * a;
        game.cat.position.z = z + dz * a;
        game.cat.rotation.y = a ? Math.atan2(dx, dz) + (u > .5 ? Math.PI : 0) : u < .5 ? Math.PI : 2.1;
        game.feet.forEach((f, j) => f.position.y = .22 + .09 * Math.sin(j * 3 + t * 10));
      } else if (id === 'puppy') {
        let a = s(u, .06, .46),
          b = s(u, .18, .54) - s(u, .56, .94);
        o.position.set(x + .98 + 3.2 * b, .09 + .09 * Math.abs(Math.sin(t * 9)), z);
        o.rotation.y = u < .54 ? 1.57 : -1.57;
        gift.position.set(x + .47 + 3.3 * (a - s(u, .56, .94)), .23 + .27 * s(u, .48, .56) + .12 * Math.abs(Math.sin(18 * u)) * (1 - a), z);
        for (let k = 0; k < 4; k++) o.getObjectByName('Shin' + k).rotation.x = .45 * Math.sin(t * 10 + k * 3);
      } else if (id === 'kitten') {
        let a = s(u, 0, .25) - s(u, .77, 1);
        gift.position.set(x, .62 - .44 * a, z - .55);
        o.position.set(x, .09, z - 1.47 + .38 * a);
        o.rotation.y = 0;
        o.getObjectByName('KittyHead').rotation.x = a * (.61 + .14 * Math.sin(t * 7));
      } else if (id === 'flowers') {
        let a = s(u, .04, .32) - s(u, .7, .96);
        gift.position.set(x - .72 + 1.42 * a, 1.13 + .21 * a, z - .73);
        gift.rotation.z = -a * 1.03;
        stream.visible = a > .7;
        stream.position.copy(gift.position).add(game.v(.41, -.34, 0));
      } else if (id === 'clean') {
        game.head.rotation.x = .4;
        game.feet[0].position.y = .26 + .17 * Math.sin(t * 6);
      }
    };
    p.play(0);
  }
  function end17(p) {
    if (game.special19[p.id]) return game.finish13();
    let info = game.errands17[p.id],
      i = info[6];
    if (i == null) return game.finish13();
    p.type = 'carry';
    p.play = null;
    p.gift.visible = true;
    game.E13.stage = 'return';
    game.zoom = 1;
    game.rot = .08;
    game.tilt = .98;
    game.toHome13(() => {
      game.E13.summary = '送到客厅，交给' + game.names[i];
      game.move13(-1.32, 1.75, () => {
        let a = p.actor = game.companion14(i, -1.34, .48, 0);
        p.type = 'handover';
        game.cat.rotation.y = Math.PI;
        game.zoom = .66;
        game.rot = .14;
        game.tilt = .72;
        game.cue14(game.names[i] + '接过' + {
          parcel: '快递，向 Lion 道谢',
          fruit: '橙子，放进果篮',
          aid: '创可贴，收好备用',
          bread: '早餐，向 Lion 道谢'
        }[p.id], 3.2, () => game.finish13(), u => {
          a.getObjectByName('Right' + i).rotation.x = -.64 - .9 * Math.sin(Math.PI * u);
          p.gift.position.set(-1.23, .62 + .56 * u, 1.31 - .55 * u);
          p.gift.rotation.y = .64 * u;
        });
      });
    });
  }
  Object.assign(game, {
    gift17,
    travel17,
    start17,
    end17
  });
  return function initialize() {
    for (let [id, [name, icon, desc]] of Object.entries(game.errands17)) game.notes14[id] = desc;
    game.jobs13 = [...Object.entries(game.errands17).map(([id, [name, icon]]) => ({
      id,
      name,
      icon,
      seconds: id === "pier19" ? 36 : 15
    })), {
      id: 'dad',
      name: '陪爸爸玩',
      icon: '🪶',
      seconds: 30
    }, {
      id: 'mom',
      name: '找妈妈撒娇',
      icon: '♡',
      seconds: 30
    }, {
      id: 'garden',
      name: '庭院观鱼',
      icon: '🌸',
      seconds: 30
    }, {
      id: 'ball',
      name: '和姐姐玩球',
      icon: '●',
      seconds: 60
    }, {
      id: 'fish',
      name: '湖边钓鱼',
      icon: '🎣',
      seconds: 1200
    }, {
      id: 'tennis',
      name: '和小波打网球',
      icon: '🎾',
      seconds: 300
    }, {
      id: 'cycle',
      name: '骑自行车',
      icon: '🚲',
      seconds: 300
    }, {
      id: 'shop',
      name: '去买菜',
      icon: '🥬',
      seconds: 60
    }, {
      id: 'nap',
      name: '回家小睡',
      icon: '☾',
      seconds: 1200
    }, {
      id: 'walk',
      name: '湖边散步',
      icon: '♧',
      seconds: 120
    }, {
      id: 'eat',
      name: '回家吃饭',
      icon: '◉',
      seconds: 30
    }];
    game.E13 = {
      queue: [],
      index: 0,
      running: false,
      paused: false,
      loop: false,
      stage: '',
      elapsed: 0,
      phaseAt: 0,
      lastWall: 0,
      props: null,
      summary: '',
      pose: 'natural'
    };
    try {
      let t = JSON.parse(game.store19.lionTasks13 || 'null');
      if (t) {
        game.E13.queue = (t.queue || []).filter(q => game.jobs13.some(j => j.id === q.id) && q.seconds >= 10);
        game.E13.loop = !!t.loop;
        game.E13.pose = t.pose || 'natural';
      }
    } catch {}
    game.job13 = id => game.jobs13.find(j => j.id === id);
    game.persist13 = () => {
      try {
        game.store19.lionTasks13 = JSON.stringify({
          queue: game.E13.queue.filter(item=>!item.instant10),
          loop: game.E13.loop,
          pose: game.E13.pose
        });
      } catch {}
    };
    game.time13 = s => {
      s = Math.max(0, Math.ceil(s));
      return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
    };
  };
}
