export function registerActorsTown(game) {
  function label17(name, x, y, z, w) {
    let node = game.signs17[name];
    if (!node) {
      node = document.createElement('span');
      node.textContent = name;
      node.style.cssText = 'position:fixed;pointer-events:none;z-index:2;color:white;background:#254f44e8;border-radius:8px;padding:4px 8px;font:bold 13px sans-serif;transform:translate(-50%,-50%)';
      document.body.append(node);
      game.signs17[name] = node;
    }
    node.hidden = true;
    let pos = game.v(x, y, z);
    game.motions.push(() => {
      node.hidden = game.wide11 || pos.distanceToSquared(game.cat.position) > 160;
      if (!node.hidden) {
        let a = pos.clone().project(game.cam);
        node.style.left = (a.x + 1) * 50 + '%';
        node.style.top = (1 - a.y) * 50 + '%';
      }
    });
  }
  function invite17(id) {
    let [title, icon, desc,,, name] = game.errands17[id];
    game.show(name, desc, [[title, () => game.quick13(id)], ['加入清单', () => {
      game.E13.queue.push({
        id,
        seconds: 15
      });
      game.persist13();
      game.drawQueue13();
      game.speak('已加入活动清单');
    }], ...(id === 'lin' ? [['聊聊天', game.neighbor12]] : []), ['稍后再来', () => {}]]);
  }
  function lane17(x, z) {
    let best = [0, 0],
      max = 0;
    for (let [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      for (let d = .25; d <= 5.5; d += .25) {
        let a = x + d * dx,
          b = z + d * dz;
        if (!game.free(a, b) || !game.free(a, b - .98) || !game.free(a + .86, b - .44)) break;
        if (d > max) {
          max = d;
          best = [dx * d, dz * d];
        }
      }
    }
    return best;
  }
  function stroll17(u) {
    return game.T.MathUtils.smoothstep(u, .1, .48) - game.T.MathUtils.smoothstep(u, .51, .9);
  }
  function life17() {
    game.cast17 = {};
    function person(id, i, x, z, c, angle = Math.PI, scale = .92) {
      let o = game.resident15(i, scale, !c ? {} : {
        '648ca7': c,
        ef9266: c,
        efb63f: c,
        e78795: c
      });
      o.position.set(x, .09, z);
      o.rotation.y = angle;
      let arm = o.getObjectByName('Right' + i),
        other = o.getObjectByName('Left' + i);
      if (id) {
        let g = game.cast17[id] = {
          o,
          arm,
          other,
          i,
          x,
          z
        };
        game.targets.push([o, ...game.errands17[id].slice(3, 5), () => invite17(id)]);
        game.motions.push(() => {
          if (game.E13.props?.npc === g) return;
          arm.rotation.x = -.42 + .21 * Math.sin(game.clock * 2 + x);
          other.rotation.x = -.35;
          o.rotation.x = 0;
        });
      }
      return o;
    }
    // South street
    game.box(0xd4c9b1, -76, .012, 30, 40, .14, 11);
    game.box(0xcdbfa8, -76, .017, 20.4, 5, .084, 3.2);
    for (let i = -3; i <= 3; i++) game.box(0xf7f0d1, -76 + i * .59, .092, 24, .39, .02, 6.2);
    for (let [id, name, c] of game.shops17) {
      let x = game.errands17[id][3];
      game.box(0xe1d6bd, x, 1.95, 33, 8.62, 3.9, 4.4);
      game.block(x, 33, 8.62, 4.4);
      game.box(0x597777, x, 1.51, 30.74, 7.9, 2.56, .13);
      for (let j = -3; j <= 3; j++) game.box(0xede4d1, x + j * 1.13, 1.56, 30.65, .076, 2.44, .11);
      game.box(0x534d43, x, 3.97, 33, 8.78, .21, 4.78);
      game.box(c, x, 3.37, 30.61, 8.56, 1.04, .33);
      label17(name, x, 3.39, 30.37, 5.94);
      for (let j = 0; j < 14; j++) game.box(j % 2 ? 0xfff3d7 : c, x - 3.91 + j * .6, 2.67, 30.1, .6, .14, 1.33);
      game.box(0x8c603c, x, .49, 29.34, 2.65, .86, .61);
      game.box(0xe7bf83, x, .97, 29.34, 2.8, .1, .73);
      game.block(x, 29.34, 2.65, .7);
      person(id, id === 'parcel' || id === 'bread' ? 0 : 1, x, 30.03, c);
      for (let k of [-1, 1]) {
        let X = x + k * 2.57;
        game.box(0x896449, X, .85, 30.03, 1.7, 1.62, .77);
        game.block(X, 30, 1.7, .8);
        for (let a = 0; a < 3; a++) {
          game.box(0xe7ba86, X, .51 + a * .57, 29.95, 1.77, .084, 1.01);
          for (let j = 0; j < 4; j++) {
            let u = X - .6 + j * .4,
              y = .76 + a * .57;
            if (id === 'fruit' || id === 'bread') game.egg(id === 'fruit' ? [0xec9b34, 0xbdd36c, 0xd95238][a] : 0xe6ac5a, u, y - .03, 29.68, .38, .34, .48);else {
              game.box(id === 'aid' ? a % 2 ? 0x99d6c3 : 0xfff6df : 0xbe8c57, u, y, 29.65, .36, .4, .38);
              game.box(id === 'aid' ? c : 0xf1dfbb, u, y, 29.45, .13, .32, .02);
            }
          }
        }
      }
      if (id === 'fruit') {
        game.box(0x4c625d, x, 1.09, 29.34, .86, .14, .58);
        game.box(0xb5edab, x, 1.11, 29.04, .41, .093, .025);
      }
      if (id === 'parcel') {
        game.box(0x394450, x - .64, 1.2, 29.37, .35, .37, .18);
        game.box(0xa1e7db, x - .64, 1.21, 29.264, .26, .24, .04);
      }
      if (id === 'aid') {
        game.box(game.white, x + 3.48, 3.39, 30.39, .76, .21, .08);
        game.box(game.white, x + 3.48, 3.39, 30.39, .21, .76, .08);
      }
    }
    // Kindergarten outside west gate
    game.box(0xe3c892, -144, .01, -36, 12, .13, 21);
    game.box(0xe8d9b1, -147, 2.7, -36, 5.7, 5.4, 18);
    for (let i = 0; i < 9; i++) {
      let z = -44 + i * 2,
        c = [0xf7b244, 0x52aba4, 0xdb705b, 0x609aca][i % 4];
      for (let y of [1.7, 4.08]) {
        game.box(c, -144.13, y, z, .24, 1.89, 1.8);
        game.box(0xaad7d8, -143.98, y, z, .12, 1.55, 1.49);
        game.box(game.white, -143.89, y, z, .07, 1.56, .096);
      }
      if (i % 3 === 1) game.mesh(game.cap16, c, -147, 6.29, z, 8.4, 2.2, 8.4, 0, .785);
    }
    for (let k of [-1, 1]) {
      for (let j = 0; j < 17; j++) game.box([0xe28164, 0xffd570, 0x73b5ab][j % 3], -142, .63, -36 + k * (1.8 + j * .46), .17, 1.21, .32);
      game.cyl(0x5a9f9a, -142, 1.67, -36 + k * 1.65, .31, 3.3);
      let child = person(null, k === 1 ? 2 : 3, -143, -36 + k * 1.26, k === 1 ? 0xda735d : 0x77aea0, 1.57, .59);
      game.motions.push(() => {
        let a = game.E13.props?.id === 'school' ? game.T.MathUtils.smoothstep(game.E13.props.u, .46, .8) : 0;
        child.position.set(-143 + a * .89, .09 + a * .038 * Math.abs(Math.sin(game.clock * 6)), -36 + k * (1.26 - .45 * a));
        child.rotation.y = 1.57 + .95 * k * a;
      });
    }
    game.box(0xd38643, -142, 3.18, -36, .46, .96, 5.8);
    label17('向日葵幼儿园', -141.68, 3.24, -36, 5.1);
    person('school', 1, -142.25, -36, 0xe19162, 1.57);
    for (let j = -3; j <= 3; j++) game.box(game.white, -136, .088, -36 + j * .6, 6.1, .015, .36);
    // Garden, sanitation and walking neighbors
    let worker = person('clean', 0, -66, -15.8, 0xf18a2e, -.9);
    game.makeObj13(() => {
      game.cyl(0xf08d2a, 0, 2.12, 0, 1.04, .21);
      game.box(0xeafa87, 0, 1.11, .375, .78, .1, .07);
      game.box(0xeafa87, 0, .93, .36, .78, .09, .07);
    }, worker);
    let brush = game.makeObj13(() => {
      game.twig(game.v(0, 0, 0), game.v(0, -.91, .44), .052, game.wood);
      game.box(0xb3864d, 0, -.93, .45, .62, .18, .18);
    }, worker);
    brush.position.set(.35, 1.09, .46);
    game.box(0x388269, -64.75, .56, -15.5, .86, 1.11, .76);
    game.box(0x225643, -64.75, 1.17, -15.5, .95, .14, .88);
    game.block(-64.75, -15.5, .9, .8);
    let swept = -20,
      leaves = Array.from({
        length: 13
      }, (_, i) => game.makeObj13(() => i % 4 === 0 ? game.box(0xfaf3d9, 0, 0, 0, .26, .036, .18, 0, .1, i) : game.egg(i % 2 ? 0xd49d36 : 0xbe6437, 0, 0, 0, .22, .06, .13, i)));
    game.motions.push(() => {
      let p = game.E13.props,
        u = p?.id === 'clean' ? p.u : game.clock % 12 / 12;
      brush.rotation.z = .68 * Math.sin(game.clock * 4);
      worker.rotation.x = .14 + .1 * Math.sin(game.clock * 4);
      game.cast17.clean.arm.rotation.x = -1.14 + .38 * Math.cos(game.clock * 4);
      leaves.forEach((g, j) => {
        let t = game.T.MathUtils.smoothstep(u, .08 + j * .028, .68),
          h = game.T.MathUtils.smoothstep(u, .69, .93);
        if (p?.id === 'clean' && u > .93) swept = game.clock;
        g.visible = u < .94 && (p?.id === 'clean' || game.clock - swept > 12);
        let pick = j % 4 === 0 && p?.id === 'clean',
          a = pick ? game.T.MathUtils.smoothstep(u, .14, .35) : 0;
        g.position.set(-66.7 + (pick ? -.11 : Math.sin(j * 4) * 1.16) * (1 - t) + 1.95 * h, .1 + .45 * a * (1 - h) + 1.18 * h + .44 * Math.sin(h * Math.PI), -15.5 + (pick ? .25 : Math.cos(j) * .64) * (1 - t));
      });
    });
    person('flowers', 1, -65, -4.85, 0x72965a, .95);
    for (let j = 0; j < 8; j++) {
      let x = -64 + j * .37;
      game.cyl(0xa06941, x, .26, -5.1, .36, .5);
      game.cyl(game.green, x, .64, -5.1, .046, .42);
      game.egg(j % 2 ? 0xff8e87 : 0xffcb57, x, .89, -5.1, .35, .33, .36);
    }
    for (let [n, x, z, d, vertical] of [['春', -72, -20, 19, false], ['禾', -72, -15.55, 16, false], ['枫', -120, -43.4, 36, false], ['秋', -119, -38.6, 32, false], ['雪', -106, 13.64, 28, false], ['山', -70, 18.42, 20, false], ['海', -78.44, -61, 18, true], ['橙', -73.63, -61, 19, true], ['杉', -56, -85, 22, false], ['夏', -86, 27.8, 18, false], ['冬', -105, 3.45, 25, false], ['云', -120, -66.35, 33, false]]) {
      let i = n.charCodeAt(0) % 4,
        o = person(null, i, x, z, [0x357d8a, 0xbc745a, 0x8c97b3, 0xd3924d][i], 0, .84 + i * .034),
        start = game.rand() * 2 * Math.PI;
      let target = [o, x, z, () => game.show('散步的邻居', '今天去哪里逛逛？', [['去南门取快递', () => game.quick13('parcel')], ['找霖霖', () => game.quick13('lin')], ['打招呼', () => game.effect('邻居笑着挥了挥手。', 'mood', 3)]])];
      game.targets.push(target);
      game.motions.push(() => {
        let a = game.clock * 1.65 / d + start,
          t = (.5 + .49 * Math.sin(a)) * d,
          s = Math.tanh(Math.cos(a) * 7);
        o.position.set(x + (vertical ? 0 : t), .09, z + (vertical ? t : 0));
        o.rotation.y = vertical ? (1 - s) * 1.57 : s * 1.57;
        target[1] = o.position.x;
        target[2] = o.position.z + .68;
        o.visible = game.wide11 || o.position.distanceToSquared(game.cat.position) < 530;
        if (o.visible) {
          game.stride14(o, i, game.clock * 6 + start, s * .42);
          o.getObjectByName('Right' + i).rotation.x = -.22 + s * .43 * Math.sin(game.clock * 6 + start);
          o.getObjectByName('Left' + i).rotation.x = -.22 - s * .43 * Math.sin(game.clock * 6 + start);
        }
      });
    }
    for (let [id, x, z, isDog] of [['kitten', -57, -11.27, false], ['puppy', -88, -22, true], ['cat2', -115, -40, false], ['cat3', -69, 12, false], ['dog2', -53, -48, true], ['dog3', -101, -11, true]]) {
      let o = (isDog ? game.dog : game.cat).clone();
      o.getObjectByName("outfit19")?.removeFromParent();
      game.world.add(o);
      o.rotation.set(0, 0, 0);
      o.scale.setScalar(isDog ? .62 : .48);
      o.visible = true;
      o.traverse(m => {
        if (m.isMesh && m.material.name === 'fffaf5') {
          m.material = m.material.clone();
          m.material.color.setHex(id === 'cat2' ? 0x8f928b : 0xeab56f);
        }
      });
      game.cast17[id] = {
        o,
        x,
        z
      };
      game.targets.push([o, x, z + 1.3, () => game.errands17[id] ? invite17(id) : game.effect(isDog ? '小狗摇着尾巴绕了一圈。' : '小猫朝 Lion 眨了眨眼。', 'mood', 4)]);
      game.motions.push(() => {
        o.visible = game.wide11 || o.position.distanceToSquared(game.cat.position) < 550;
        if (game.E13.props?.id === id) return;
        o.position.set(x + .52 * Math.sin(game.clock * .85), .09, z + .27 * Math.cos(game.clock * .85));
        o.rotation.y = Math.cos(game.clock * .85) * 1.55;
        o.getObjectByName(isDog ? 'Curl' : 'Tail').rotation.y = .6 * Math.sin(game.clock * 5);
      });
    }
    game.lin17 = person(null, 4, 0, 0, null, 0, .94);
    let shiba = game.dog.clone();
    shiba.scale.setScalar(.73);
    game.world.add(shiba);
    shiba.visible = true;
    let meet = game.villaMenu19,
      t = [game.lin17, 0, 0, meet],
      t2 = [shiba, 0, 0, meet];
    game.targets.push(t, t2);
    let prev = -1,
      until = 0,
      leash = game.makeObj13(() => {}),
      line;
    game.makeObj13(() => {
      line = game.cyl(0x638651, 0, 0, 0, 1, 1);
    }, leash);
    function relocate() {
      let i = Math.floor(Math.random() * game.linSites17.length);
      if (i === prev) i = (i + 1) % game.linSites17.length;
      prev = i;
      let [x, z] = game.linSites17[i];
      t[1] = t2[1] = x;
      t[2] = t2[2] = z;
      until = game.clock + 55 + Math.random() * 40;
      game.cast17.lin = {
        o: game.lin17,
        shiba,
        x,
        z
      };
      game.lin17.position.set(x, .09, z - .98);
    }
    relocate();
    game.motions.push(() => {
      let currentId = game.E13.queue[0]?.id,
        here = game.E13.running && ['visit19', 'dry19', 'can19', 'ride19'].includes(currentId);
      let home = here || (Math.hypot(game.cat.position.x + 101, game.cat.position.z - 8) < 5 || !game.light19()) && !(game.E13.running && currentId === 'lin');
      if (game.clock % 85 < 20 && !home && !game.world19.ridePhase && !game.E13.running && game.light19() && game.cat.position.distanceTo(game.lin17.position) > 5) game.world19.ridePhase = true;
      if (game.clock % 85 >= 20 || home || game.E13.running || !game.light19()) game.world19.ridePhase = false;
      let autoRide = game.world19.ridePhase;
      let sc = game.world19.scoot;
      if (sc) {
        sc.visible = true;
        sc.position.set(-103.5, .08, 12.16);
        sc.rotation.y = 1.12;
        if (autoRide) {
          game.motor19(-94, 16.4, game.clock % 85 / 20);
          t[1] = t2[1] = game.lin17.position.x;
          t[2] = t2[2] = game.lin17.position.z;
          leash.visible = false;
          return;
        }
        if (game.E13.props?.id === 'ride19') {
          leash.visible = false;
          return;
        }
        if (game.E13.props?.id?.startsWith('dog')) {
          leash.visible = false;
          game.lin17.position.set(-102.18, .09, 6.86);
          return;
        }
      }
      game.lin17.getObjectByName('Left4').rotation.x = -.35;
      leash.visible = !home && !game.E13.props?.id?.startsWith('dog');
      if (home) {
        t[1] = t2[1] = -101;
        t[2] = t2[2] = 9;
        game.lin17.position.set(-102.18, .09, 6.86);
        game.lin17.rotation.y = .52;
        shiba.position.set(-98.4, .52, 6.45);
        shiba.rotation.y = -.82;
        game.stride14(game.lin17, 4, game.clock, 0);
        return;
      }
      t[1] = t2[1] = game.cast17.lin.x;
      t[2] = t2[2] = game.cast17.lin.z;
      if (game.clock > until && !game.wide11 && game.lin17.position.distanceTo(game.cat.position) > 16 && !game.E13.running && !game.moving.length) relocate();
      let {
          x,
          z
        } = game.cast17.lin,
        p = game.E13.props,
        u = p?.id === 'lin' ? p.u : 0;
      let [dx, dz] = u ? p.lane : [0, 0],
        a = stroll17(u),
        d = u ? a * dx : .25 * Math.sin(game.clock);
      z += a * dz;
      let heading = Math.atan2(dx, dz) + (u > .5 ? Math.PI : 0);
      game.lin17.position.set(x + d, .09, z - .98);
      shiba.position.set(x + d + .86, .09, z - .44);
      game.lin17.rotation.y = a ? heading : d * .72;
      shiba.rotation.y = a ? heading : -1.04;
      shiba.getObjectByName('Curl').rotation.y = .8 * Math.sin(game.clock * 7);
      game.stride14(game.lin17, 4, game.clock * 7, u ? .42 : .15);
      game.lin17.getObjectByName('Right4').rotation.x = u ? -1.12 : -.61;
      game.segment13(line, game.lin17.position.clone().add(game.v(.35, .93, .2)), shiba.position.clone().add(game.v(0, .55, 0)));
    });
    game.traffic17();
  }
  Object.assign(game, {
    label17,
    invite17,
    lane17,
    stroll17,
    life17
  });
}
