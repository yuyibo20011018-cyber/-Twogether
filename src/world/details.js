export function registerWorldDetails(game) {
  function mark(label, x, y, z, run, range = 5.7) {
    const el = game.btn('#pins', label, run);
    el.hidden = true;
    game.pins.push({
      el,
      point: game.v(x, y, z),
      range,
      label,
      run
    });
  }
  function item(label, x, y, z, fn, make = () => {}, tx = x, tz = z, range) {
    let o = game.tag(tx, tz, fn, make);
    mark(label, x, y, z, () => game.move(tx, tz, fn), range);
    return o;
  }
  function labels() {
    let placed = [];
    for (let {
      el,
      point,
      range,
      label
    } of game.pins) {
      let q = point.clone().project(game.viewCam22||game.cam),
        x = (q.x + 1) * innerWidth / 2,
        y = (1 - q.y) * innerHeight / 2;
      let hot = label === ['', '自动饮水机', '逗猫棒', '换鞋', '连廊尽头', '向左进庭院', '进客厅'][game.stepNo];
      let far = Math.hypot(point.x - game.cat.position.x, point.z - game.cat.position.z) > range;
      let h = q.z>1 || q.z< -1 || game.level === 0 && label.startsWith("佛堂") && !game.opened || game.hideLabels && !hot || far && game.zoom < 1.65 && !hot && !(game.level === 4 && game.wide11) || x < 38 || (innerWidth <= 660 && innerHeight > 570 ? y < 205 : x < 310 && y < 209) || x > innerWidth - 67 || y < 85 || y > innerHeight - 98 || !hot && placed.some(([a, b]) => Math.abs(a - x) < 65 && Math.abs(y - b) < 35);
      el.hidden = h;
      if (!h) {
        placed.push([x, y]);
        el.className = hot ? 'hot' : '';
        el.style.left = x + 'px';
        el.style.top = y + 'px';
      }
    }
  }
  function panel(x, z, w, d, h = 2.45, c = 0xffdea5) {
    game.box(c, x, h / 2, z, w, h, d);
    game.box(game.wood, x, h + .025, z, w + .04, .085, d + .04);
    game.box(game.wood, x, .1, z, w + .04, .2, d + .04);
    game.block(x, z, w, d);
  }
  function jamb(x, z, side = false) {
    for (let j of [-1, 1]) {
      game.box(game.wood, x + (side ? 0 : j * .91), 1.2, z + (side ? j * .91 : 0), .14, 2.4, .14);
      game.box(game.pale, x + (side ? 0 : j * .91), 1.96, z + (side ? j * .91 : 0), .167, .15, .167);
    }
    game.box(game.wood, x, 2.44, z, side ? .18 : 2.04, .18, side ? 2.04 : .18);
    game.box(game.gold, x, .077, z, side ? .24 : 1.81, .05, side ? 1.81 : .24);
  }
  function bedAt(x, z, c, label, dir = 1) {
    let edge = z + dir * 2.06;
    item(label, x, 1.38, z, () => {
      game.returnSpot = [x, edge];
      game.cat.position.set(x, 1.15, z);
      game.nap(false);
    }, () => {
      game.box(game.wood, x, .351, z, 2.38, .61, 3.5, .095);
      game.box(game.wood, x, 1, z - dir * 1.77, 2.46, 1.68, .16, .079);
      game.box(game.white, x, .76, z, 2.31, .32, 3.45, .15);
      game.box(c, x, .955, z + dir * .56, 2.39, .3, 2.46, .146);
      game.box(game.cream, x, 1.093, z - dir * .45, 2.36, .139, .33, .06);
      for (let j of [-1, 1]) game.box(game.white, x + j * .53, 1.05, z - dir * 1.17, .961, .27, .69, .132);
      for (let j = -2; j <= 2; j++) game.box(game.cream, x + j * .39, 1.113, z + dir * 1.26, .15, .013, .16, .006, 0, .79);
    }, x, edge, 4.1);
    game.block(x, z, 2.34, 3.48);
  }
  function guest() {
    game.box(game.wood, -9.98, -.31, 0, 6, .62, 9.4);
    for (let i = 0; i < 20; i++) game.box(i % 2 ? 0xffdfaf : 0xffe8c8, -9.98, .012, i * .47 - 4.465, 5.94, .045, .46);
    panel(-12.93, -2.3, .15, 4.65);
    panel(-7, -3.98, .18, 1.25);
    panel(-7, -.04, .18, 3.12);
    panel(-7, 4.03, .18, 1.25);
    jamb(-7, -2.49, true);
    jamb(-7, 2.46, true);
    let x = -10.946,
      z = 1.52;
    item('客房小睡', x, 1.46, z, () => {
      game.returnSpot = [-8.68, z];
      game.cat.position.set(x, 1.15, z);
      game.cat.rotation.y = Math.PI / 2;
      game.nap(false);
    }, () => {
      game.box(game.wood, x, .35, z, 3.5, .61, 2.38, .096);
      game.box(game.wood, x - 1.77, .98, z, .16, 1.65, 2.46, .075);
      game.box(game.white, x, .76, z, 3.45, .32, 2.31, .146);
      game.box(0x85b7b5, x + .56, .957, z, 2.46, .3, 2.39, .14);
      game.box(game.cream, x - .45, 1.093, z, .33, .139, 2.36, .057);
      for (let j of [-1, 1]) game.box(game.white, x - 1.17, 1.05, z + j * .53, .69, .27, .961, .13);
      for (let j = -2; j <= 2; j++) game.box(game.cream, x + 1.26, 1.114, z + j * .39, .16, .014, .15, .006, 0, .79);
    }, -8.68, z, 4.8);
    game.block(x, z, 3.48, 2.34);
    game.cupboard(-11.14, -3.91, 2.89, '储物柜');
    game.plant(-12.21, 0, -2.27, 1.27, true);
    panel(-12.94, 2.33, .15, 4.64, 1.27);
    mark('一楼客房', -7, 2.65, -2.49, () => game.move(-8.61, -1.56), 6.6);
  }
  function outside() {
    // Upper floors stand on the storeys below: the garden sits one storey (3.3 m) lower per floor.
    const drop = game.level === 2 ? 3.3 : game.level === 3 ? 6.6 : 0;
    game.box([0xa4cb7a, 0x79b777, 0xcdae64, 0xd1e1eb][game.season], 0, -.69 - drop, 0, 110, .58, 110);
    if (game.level === 3) {
      for (let i = 0; i < 35; i++) {
        let x = i < 19 ? -13.2 : -12 + (i - 19) * 1.1,
          z = i < 19 ? -9.6 + i * 1.02 : -10.4;
        game.egg([[0x78ac69, 0x99bb65, 0x56945e, 0xffb09a], [0x388458, 0x499c5e, 0x6eac4c, 0x588e6f], [0xcf6733, 0xd4a243, 0x949444, 0xbb4134], [0xf8fdff, 0x9cbab7, 0xaecbc8, 0xdbe8ef]][game.season][i % 4], x, .39 - drop, z, 2.38, 1.61, 2.25);
      }
    }
    const ox = game.level === 3 ? -3 : 0,
      oz = game.level === 3 ? -.12 : 0;
    for (let k = 0; k < 46; k++) {
      let a = k * 2.4,
        d = 1.08 + game.rand() * .77,
        x = (game.level <= 1 ? 2 : ox) + (game.level <= 1 ? 18 : 11) * Math.sin(a) * d,
        z = (game.level === 1 ? 3 : oz) + (game.level === 1 ? 17 : 11) * Math.cos(a) * d,
        h = (z - oz > 3 ? 1 : 3.5) * game.rand() + .7;
      if (game.level <= 1 ? x > -15 && x < 20 && z > -13 && z < 20 : x - ox > -12 && x - ox < 11 && z - oz > -10 && z - oz < 12) continue;
      if (drop) h += drop * .55;
      game.cyl(game.wood, x, h * .38 - .5 - drop, z, .39, h);
      for (let i = -1; i < 2; i++) game.egg([0x74ae62, 0xaed071, 0xffb6a6, 0x8cc069, 0x589965][k % 5], x + i, h - .41 - .65 * Math.abs(i) - drop, z, 2.65, 2.85, 2.51);
    }
    if (drop) game.storeys7(drop);
  }
  Object.assign(game, {
    mark,
    item,
    labels,
    panel,
    jamb,
    bedAt,
    guest,
    outside
  });
}
