export function registerActivitiesMarket(game) {
  function family14(i) {
    const id = ['dad', 'mom', 'tennis', 'ball'][i];
    game.show(game.names[i], game.notes14[id], [...(i === 0 ? [['一起刷抖音', () => game.quick13('dad19')]] : []), [game.job13(id).name, () => game.quick13(id)], ['看看日程', () => {
      if (!game.E13.running) game.detail(i);else game.speak(game.jobs[i]);
    }], ['稍后再来', () => {}]]);
  }
  function resident15(i, scale, colors) {
    let o = game.people[i].clone();
    o.getObjectByName('gear')?.removeFromParent();
    o.visible = true;
    o.rotation.set(0, 0, 0);
    o.scale.setScalar(scale);
    for (let n of ['Right', 'Left', 'RLeg', 'LLeg']) o.getObjectByName(n + i).rotation.set(0, 0, 0);
    o.traverse(m => {
      if (m.isMesh && colors[m.material.name]) {
        m.material = m.material.clone();
        m.material.color.setHex(colors[m.material.name]);
      }
    });
    game.world.add(o);
    return o;
  }
  function market15() {
    const vendor=game.inkPerson(4,true)
    vendor.scale.setScalar(.89)
    const shade=game.makeObj13(()=>{game.cyl(0x573624,.49,1.9,.35,.04,1.91);game.egg(0x267776,.49,2.68,.35,2.2,.51,2.18)},vendor)
    game.motions.push(()=>shade.visible=game.raining())
    vendor.position.set(-9.85, .09, 8.1);
    vendor.rotation.y = -1.56;
    let arm = vendor.getObjectByName('Wave'),
      left = vendor.getObjectByName('Rest');
    let bag = game.makeObj13(() => {
      game.box(0xf6e0b6, 0, 1, .26, .54, .56, .13, .04);
      game.box(0xc69561, 0, .94, .34, .34, .19, .025);
      game.egg(0x719850, 0, 1.12, .35, .13, .12, .04);
    }, vendor);
    let scale = game.makeObj13(() => {
      game.box(0x476766, 0, .41, 0, .54, .8, .49);
      game.box(0xe8e5d3, 0, .87, 0, .64, .11, .53);
      game.box(0xacc8ad, 0, .67, .25, .36, .14, .03);
    });
    scale.position.set(-10.1, 0, 7.74);
    let fn = () => game.show('菜摊的林阿姨', 'Lion，今天有新鲜的青菜和番茄。要给妈妈带一篮吗？', [['挑菜装篮', () => game.quick13('shop')], ['下次再来', () => game.speak('林阿姨挥挥手，等你下次来。')]]);
    game.targets.push([vendor, -11, 8.25, fn]);
    game.mark('林阿姨', -9.85, 2.65, 8.1, fn, 5);
    game.motions.push(() => {
      let p = game.E13.props,
        active = p?.type === 'shop' && game.E13.stage === 'action';
      if (!active) {
        vendor.rotation.y = -.78 + .2 * Math.sin(game.clock);
        arm.rotation.x = -.36 + .24 * Math.sin(game.clock * 2);
        arm.rotation.z = 0;
        left.rotation.x = -.32;
        vendor.rotation.x = 0;
        return;
      }
      let u = Math.min(1, game.E13.elapsed / game.E13.queue[0].seconds),
        w = Math.min(3.999, Math.max(0, (u - .10) / .20)),
        i = Math.floor(w),
        a = w - i;
      let picking = u >= .1 && u < .9;
      vendor.rotation.y = -1.5 - (picking ? .8 * (1 - a) : 0);
      vendor.rotation.x = picking ? .16 * Math.sin(Math.PI * a) : 0;
      arm.rotation.z = u < .1 ? .4 * Math.sin(game.clock * 7) : 0;
      arm.rotation.x = u < .1 ? -2.45 : picking ? -1.02 - .42 * Math.sin(a * Math.PI) : -.7;
      left.rotation.x = -.55 - .28 * Math.sin(game.clock * 3);
      game.cat.rotation.y = 1.55;
      game.head.rotation.x = -.23 + .19 * Math.sin(game.clock * 4);
      game.head.rotation.y = -(1 - a) * .53;
      p.goods.forEach((o, j) => {
        o.visible = u >= .1 && j <= i;
        if (j < i || u >= .9) o.position.copy(p.slots[j]);else if (j === i) {
          let dest = p.slots[j],
            start = game.v(-11.2 + j * .51, .92, 7.42),
            mid = game.v(-10.12, 1.06, 7.74),
            end = p.basket.localToWorld(dest.clone());
          let b = Math.min(1, a / .36),
            c = game.T.MathUtils.smoothstep(a, .56, 1);
          let point = start.lerp(mid, b).lerp(end, c);
          point.y += .29 * Math.sin(Math.PI * b) + .37 * Math.sin(Math.PI * c);
          o.position.copy(p.basket.worldToLocal(point));
        }
      });
      game.E13.summary = u < .1 ? '林阿姨招手，Lion 走近挑菜' : u >= .9 ? '林阿姨把菜递给 Lion，准备回家' : (a < .36 ? '林阿姨挑出' : a < .56 ? '上秤称一称 · ' : '递给 Lion 装篮 · ') + ['青菜', '胡萝卜', '甜椒', '番茄'][i];
    });
  }
  function shop15() {
    let g = game.makeObj13(() => {
      game.box(0xb68453, 0, .13, 0, .61, .26, .44, .03);
      game.hoop(0xc79862, 0, .27, 0, .27, .025).rotation.x = 0;
    });
    let slots = [],
      goods = [];
    for (let i = 0; i < 4; i++) {
      let o = game.makeObj13(() => {
        game.egg([0x8caf54, 0xe89b43, 0xedd36b, 0xd9573b][i], 0, 0, 0, .18, i < 2 ? .32 : .2, .18);
        game.egg(0x62943b, 0, .105, 0, .1, .12, .07);
      }, g);
      o.visible = false;
      goods.push(o);
      slots.push(game.v(-.2 + i * .135, .33, i % 2 ? .07 : -.07));
    }
    game.E13.props = {
      type: 'shop',
      remove: [g],
      basket: g,
      slots,
      goods
    };
    game.cat.rotation.y = 1.55;
    game.rot = .35;
    game.tilt = .6;
    game.zoom = .56;
    game.E13.summary = '林阿姨向 Lion 招手';
  }
  Object.assign(game, {
    family14,
    resident15,
    market15,
    shop15
  });
}
