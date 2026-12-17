export function registerActorsPlacement(game) {
  function installActors() {
    game.activeJobs = game.current();
    game.sceneKey = game.activeJobs.map(a => a[0]).join() + game.day();
    if (game.playing9) {
      let q = game.playing9,
        [place, f, x, z, a, u, w, skills] = game.rooms9[q.room],
        step = q.steps[q.index],
        [label, kind] = skills[step.index];
      game.activeJobs[q.actor] = [0, label, place, f, x, z, a, kind];
    }
    if (game.helpingActive()) {
      let [t, msg, f, x, z, a, b, k] = game.tasks[game.helping];
      if (f !== game.level) game.helping = -1;else {
        let index = game.helping;
        game.activeJobs[2 + (index >> 1)] = [0, t, '帮妈妈', f, a, b, index === 1 ? 2 : -1.43, k];
      }
    }
    game.spots = game.activeJobs.map(row => row.slice(3, 6));
    game.activeJobs.forEach((row, i) => {
      let [, name, loc, f, x, z, angle, k] = row;
      game.jobs[i] = name;
      if (i < 4) game.$('#family').children[i].querySelector('small').textContent = name;
      if (i === 4 && game.level === 4) return;
      if (f !== game.level || game.playing9 && i !== game.playing9.actor) return;
      let o = game.people[i],
        h = game.heights[i],
        A = o.getObjectByName('Right' + i),
        B = o.getObjectByName('Left' + i),
        R = o.getObjectByName('RLeg' + i),
        L = o.getObjectByName('LLeg' + i);
      let sit = ['scroll', 'stock', 'read', 'game', 'code', 'meal', 'tea'].includes(k),
        down = k === 'sleep' || k === 'tv';
      let y = down ? k === 'tv' ? 1.41 : 1.49 : sit ? (k === 'stock' ? .99 : k === 'tea' ? .53 : .79) - .59 * h : .081;
      game.world.add(o);
      o.position.set(x, y, z);
      o.rotation.set(down ? z > 4 ? 1.57 : -1.57 : 0, angle, 0);
      if (k === 'tv') o.rotateY(-1.19);
      R.rotation.x = L.rotation.x = sit ? -1.29 : 0;
      o.getObjectByName('gear')?.removeFromParent();
      let gear = game.holder = game.group(o);
      gear.name = 'gear';
      let hands = -1.29,
        rate = .13;
      if (k === 'scroll') {
        game.phone19();
        hands = -1.42;
        rate = .22;
      }
      if (k === 'sleep' || k === 'tv') {
        hands = -.36;
        rate = .035;
      }
      if (k === 'gift' || k === 'nest') {
        game.box(k === 'gift' ? game.pink : game.teal, 0, 1, .56, .78, .5, .57, .067);
        game.box(game.cream, 0, 1, .56, .116, .53, .592);
      }
      if (k === 'toy' || k === 'dust') {
        game.cyl(game.wood, .45, .78, .55, .044, .86);
        game.egg(k === 'toy' ? game.pink : game.cream, .45, .35, .55, .31, .43, .26);
      }
      if (k === 'cup' || k === 'meal' || k === 'tea') {
        game.cyl(game.cream, .29, 1.14, .53, .34, .27);
        game.cyl(k === 'cup' ? 0x7ac5dc : game.wood, .29, 1.28, .53, .29, .019);
      }
      if (k === 'incense' || k === 'cook') {
        if (k === 'incense') for (let a of [-.044, 0, .044]) {
          game.cyl(game.wood, a, 1.45, .59, .019, .79);
          game.egg(0xff4834, a, 1.85, .59, .04, .048, .042);
        } else {
          game.cyl(0x39495b, 0, 1.11, .67, .88, .21);
          game.cyl(game.gold, 0, 1.22, .67, .75, .03);
          game.twig(game.v(.21, 1.23, .72), game.v(.51, 1.71, .47), .065, game.wood);
        }
        for (let j = 0; j < 5; j++) {
          let puff = game.egg(game.cream, 0, 0, .72, .08, .096, .074);
          game.motions.push(() => {
            let t = (game.clock * .79 + j * .2) % 1;
            puff.position.set(Math.sin(t * 5) * .11, (k === 'cook' ? 1.25 : 1.91) + t * .78, .67);
            puff.scale.setScalar(.13 * (1 - t));
          });
        }
      }
      if (k === 'water') {
        game.cyl(game.teal, .03, 1, .55, .58, .54);
        game.twig(game.v(0, 1, .66), game.v(0, 1.23, 1.12), .139, game.teal);
        for (let j = 0; j < 6; j++) {
          let drop = game.egg(0x71caed, 0, 0, 0, .08, .13, .08);
          game.motions.push(() => {
            let a = (game.clock * 1.59 + j / 6) % 1;
            drop.position.set(.07 * Math.sin(j), 1.24 - a * a, 1.12 + a * .43);
          });
        }
      }
      if (k === 'stock' || k === 'read') {
        game.box(game.cream, 0, 1.01, .57, 1.07, .068, .68, .03);
        if (k === 'stock') {
          game.box(0x384256, 0, 1.36, .87, 1.07, .67, .062, .03);
          for (let j = 0; j < 11; j++) {
            let bar = game.box(j % 3 ? 0x54d599 : 0xf56260, -.42 + j * .082, 1.33 + .115 * Math.sin(j), .87, .052, .15, .073);
            game.motions.push(() => bar.scale.y = .1 + .15 * Math.abs(Math.sin(game.clock * 2 + j)));
          }
        } else for (let a of [-.25, .25]) for (let j = 0; j < 6; j++) game.box(game.wood, a, 1.048, .35 + j * .087, .38, .008, .014);
      }
      if (k === 'game' || k === 'code') {
        rate = .066;
        hands = -1.45;
        if (k === 'game') {
          game.box(0x343752, 0, 1.12, .57, .85, .33, .28, .11);
          for (let j of [-1, 1]) game.egg(j === 1 ? game.pink : game.teal, j * .24, 1.29, .57, .11, .07, .11);
        }
        game.holder = game.world;
        game.box(0x1c2840, 14.205, 1.77, 5.32, .067, .99, 1.67);
        for (let j = 0; j < 8; j++) {
          let line = game.box([game.teal, game.gold, game.pink][j % 3], 14.15, 1.4 + j * .105, k === 'game' ? 5.3 : 4.99 + j % 3 * .12, .02, .059, k === 'game' ? .22 : .48 + j % 4 * .15);
          if (k === 'game') game.motions.push(() => line.position.z = 5.3 + .55 * Math.sin(game.clock * 2 + j));
        }
        game.lightAt(13.4, 1.9, 5.3, 1.15);
      }
      if (k === 'fish') {
        hands = -1.1;
        rate = .07;
        game.twig(game.v(.45, 1, .45), game.v(.45, 2.05, 1.88), .055, 0x77513e);
        game.twig(game.v(.45, 2.05, 1.88), game.v(.45, .12, 2.35), .012, 0xccc2a7);
      }
      if (k === 'ball') {
        let ball = game.egg(0xe9752d, .57, 0, .4, .68, .68, .68);
        game.holder = game.group(gear);
        game.hoop(game.dark, 0, 0, 0, .339, .017);
        let stripe = game.holder;
        game.motions.push(() => {
          ball.position.y = .36 + .86 * Math.abs(Math.sin(game.clock * 4));
          stripe.position.copy(ball.position);
          stripe.rotation.z = game.clock * 2;
        });
      }
      if (k === 'jump') {
        let rope = game.hoop(0xf46544, 0, 1.18, 0, 1.33, .032);
        rope.scale.x = .48;
        game.motions.push(() => rope.rotation.x = game.clock * 7);
        hands = -.23;
      }
      if (k === 'tea') {
        A.rotation.x = B.rotation.x = -1.3;
        let guest = game.people[0].clone();
        guest.rotation.set(0, 0, 0);
        guest.getObjectByName('gear')?.removeFromParent();
        game.world.add(guest);
        guest.position.set(7, .53, -2);
        guest.scale.setScalar(.96);
        guest.rotation.y = -1.57;
        guest.traverse(n => {
          if (n.material?.name === '648ca7') {
            n.material = n.material.clone();
            n.material.color.setHex(0x7c9965);
          }
        });
        game.motions.push(() => guest.rotation.y = -1.57 + Math.sin(game.clock) * .12);
      }
      game.holder = game.world;
      if (!game.playing9 && (k === 'cup' && i === 0 || k === 'incense')) {
        game.opened = true;
        game.slide = 1;
        game.bookcase.position.x = 7.31;
      }
      let fn = () => i === 4 ? game.neighbor() : game.talk(i);
      game.targets.push([o, x, z + .85, fn]);
      if (!sit && !down) game.block(x, z, .57, .52);
      game.mark((game.helpingActive() && i === 2 + (game.helping >> 1) ? '完成 · ' : game.names[i] + ' · ') + name, x, y + (down ? .97 : h * 2.55), z, fn, 6.7);
      game.pins.unshift(game.pins.pop());
      game.motions.push(() => {
        if (o.userData.companion) return;
        let t = game.clock * 2.8 + i;
        A.rotation.set(hands + rate * Math.sin(t * 2), 0, 0);
        B.rotation.set(hands - rate * Math.sin(t * 2), 0, 0);
        if (!down) o.rotation.y = angle + .073 * Math.sin(t * .51);
        o.scale.y = h * (1 + .008 * Math.sin(t));
        if (k === 'dance') {
          A.rotation.x = -2 + Math.sin(t);
          B.rotation.x = -2 - Math.sin(t);
          o.rotation.z = .19 * Math.sin(t);
          o.position.y = y + .154 * Math.abs(Math.cos(t));
        }
        if (k === 'jump') {
          o.position.y = y + .42 * Math.pow(Math.cos(game.clock * 7), 8);
          A.rotation.z = .38;
          B.rotation.z = -.38;
        }
        if (k === 'chat') {
          A.rotation.x = -1.9 + .58 * Math.sin(t);
          B.rotation.x = -.27;
        }
        if (k === 'ball') A.rotation.x = -.82 - .83 * Math.abs(Math.sin(game.clock * 4));
      });
      if (i === 4) {
        game.world.add(game.dog);
        game.dog.scale.setScalar(.79);
        game.dog.rotation.y = -.38;
        let arrival = game.clock,
          tail = game.dog.getObjectByName('Curl'),
          head = game.dog.getObjectByName('Puppy'),
          legs = [0, 1, 2, 3].map(j => game.dog.getObjectByName('Shin' + j));
        let leash = game.box(0x7a9e43, 0, 0, 0, .032, .032, 1);
        game.targets.push([game.dog, x + .85, z + 1.4, game.neighbor]);
        game.mark('来喜 · 摸摸', x + .8, 1.38, z + 1, game.neighbor, 6);
        game.motions.push(() => {
          let t = game.clock * 1.4,
            walk = Math.sin(t),
            happy = game.clock < game.dog.userData.happy;
          let progress = Math.max(0, 1 - (game.clock - arrival) / 2.8),
            shift = -progress * 3.1;
          o.position.z = z + .24 * walk + shift;
          o.rotation.y = angle * (1 - progress) + .032 * walk;
          game.dog.position.set(x + .78 + .14 * walk, .09 + (happy ? .17 : 0) * Math.abs(Math.sin(6 * t)), z + .78 + .32 * walk + shift);
          if (happy) o.rotation.y = angle;
          tail.rotation.y = (happy ? 1.16 : .56) * Math.sin(t * 6);
          head.rotation.z = .19 * Math.cos(t);
          head.rotation.x = happy ? -.25 : .18 * Math.sin(t);
          legs.forEach((leg, j) => leg.rotation.x = (j === 1 || j === 2 ? 1 : -1) * .36 * Math.cos(t * 5));
          L.rotation.x = -(R.rotation.x = .22 * Math.cos(t * 5));
          let a = game.v(x - .14, 1.04, o.position.z + .51),
            b = game.dog.position.clone().add(game.v(.06, .65, -.11));
          leash.position.lerpVectors(a, b, .5);
          leash.scale.z = a.distanceTo(b);
          leash.lookAt(b);
        });
      }
    });
    if (game.level === 0 && game.chores()[1] === 3) for (let j = 0; j < 7; j++) game.plant(1.3 + j * .32, 0, -8.25 + Math.sin(j) * .19, .52, true);
    if (game.level === 2 && game.chores()[2] === 3) for (let j of [0, 2, 3, 5]) for (let d of [0, .07]) game.box(game.dark, -3.29 + 1.45 * Math.cos(j * Math.PI / 3) + .4 + d, 1.327, -1.73 + 1.45 * Math.sin(j * Math.PI / 3), .036, .039, .62);
    game.hud();
  }
  Object.assign(game, {
    installActors
  });
  return function initialize() {
    game.planLevel = 1;
    game.layouts = [[-6.9, -10.6, 24.3, 28.1], [-13, -9.3, 14.85, 17.1], [-7, -8, 14, 18], [-14, -10, 29, 18.75]];
    game.plans = [[['花园', -6.89, -10.58, 18.31, 5.98, 1.06, -6.52, 4], ['梅园', 11.42, -10.58, 5.98, 5.98, 14.39, -5.88, 5], ['进客厅', -6.89, -4.6, 2.74, 2.42, -5.37, -5.13, 1], ['茶室', 1.85, -4.6, 6.57, 5.85, 3.07, -1.44, 2], ['佛堂', 1.85, 1.25, 6.57, 4.33, 5.09, 3.74, 5], ['连廊', 8.42, -4.6, 3, 10.24, 9.96, 1.73, 3], ['鱼池', 11.42, -4.6, 5.98, 5.16, 10.7, -2.15, 6], ['活动区', 11.42, .56, 5.98, 2.68, 13.41, 1.89, 4], ['仓库', 11.42, 3.24, 5.98, 2.34, 14.06, 4.56, 1], ['玄关', 2.17, 5.58, 10.82, 3.61, 9.93, 6.84, 2], ['屏风', 12.99, 5.58, 4.41, 3.61, 14.76, 8.33, 3], ['停车区', 2.17, 9.19, 15.23, 8.31, 9.93, 13.65, 7]], [['阳光房', -13, -9.3, 6, 4.7, -8.65, -6.67, 6], ['客房', -13, -4.6, 6, 9.25, -8.71, .43, 1], ['楼梯', -7, 5.58, 3.45, 2.27, -5.69, 4.53, 3], ['客厅', -7, -4.6, 8.85, 10.18, -1.16, .68, 0]], [['洗菜池', -7, -8, 14, 3.16, -.68, -5.82, 6], ['圆桌餐厅', -7, -4.84, 11.8, 6.48, -.48, -.57, 2], ['厨房', 4.8, -4.84, 2.2, 6.48, 4.1, -2.21, 4], ['卫生间', -7, 1.64, 3.82, 4.46, -4.96, 4.11, 6], ['洗烘区', -7, 6.1, 3.82, 1.9, -5.16, 5.82, 4], ['过厅', -3.18, 1.64, 10.18, 3.35, 1.46, 3.42, 0], ['酒柜', -3.18, 4.99, 3.63, 3.01, -1.06, 5.92, 5], ['楼梯', 3.68, 4.99, 3.32, 3.01, 5.34, 4.39, 3], ['阳台', .45, 8, 3.23, 2, 2, 9.12, 4]], [['北阳台', -14, -10, 18, 4.5, -5.18, -6.68, 4], ['西阳台', -14, -5.5, 5, 13.38, -11.11, 1.94, 4], ['爸妈房', -9, -5.5, 10.2, 6.3, -5.5, -1.4, 0], ['爸妈洗手间', 1.2, -5.5, 2.8, 3.15, 1.97, -3.925, 6], ['爸妈衣帽间', 1.2, -2.35, 2.8, 3.15, 1.97, -.775, 1], ['小波房间', 6.54, -.4, 8.46, 8.28, 10.66, 2, 6], ['小波衣帽间', 6.54, -5.5, 5.16, 5.1, 10.05, -2.54, 1], ['小波洗手间', 11.7, -5.5, 3.3, 5.1, 13.35, -2.54, 7], ['走廊', -9, .8, 15.54, 2.35, -1.5, 2, 2], ['姐姐房', -9, 3.15, 8.5, 4.73, -7.16, 5.32, 5], ['弧形楼梯', -.5, 3.15, 4.5, 5.6, .45, 3.76, 3]]];
    game.badges = [[[-5.37, -4.6], [4.97, -4.6], [5.07, 1.25], [9.92, 5.58], [9.92, 9.19]], [[-5.37, -4.6], [-5.69, 5.57], [-8.2, -4.6]], [[2.99, 1.64]], [[10.05, -.4], [13.35, -.4], [-7.18, 3.15], [.5, 3.15]]];
    game.layouts.push([-6, -9, 16, 18]);
    game.badges.push([[-5, 0]]);
    game.plans.push([['家门外', -6, -2, 6.4, 4, -2, 0, 1], ['湖畔步道', .4, -9, 4.6, 18, 2, -2, 2], ['金鸡湖', 5, -9, 5, 18, 4, 1.03, 6], ['树荫', -6, -9, 6.4, 7, 1, -5, 4], ['花径', -6, 2, 6.4, 7, 1, 4, 4]]);
  };
}
