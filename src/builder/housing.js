export function registerBuilderHousing(game) {
  function terrace10() {
    let levels = game.model10?.levels || 3,
      [style, plaster, slate, oak, glass] = game.themes10[game.model10?.style || 0],
      light = game.night ? 0xffc066 : glass;
    let grass = [0x9fc572, 0x70ac63, 0xc5ab5c, 0xd3e5e9][game.season],
      stone = 0xd3b99d;
    game.box(grass, 0, -.62, 0, 115, 1, 115);
    game.box(0x957458, 0, -.37, 0, 26, .65, 24);
    game.box(grass, 0, -.12, 0, 25.9, .24, 23.92);
    game.box(0xa9a7a0, 0, -.09, 14.38, 110, .19, 4.75);
    for (let j = -24; j <= 24; j++) game.box(0xe9dfc9, j * 1.16, .01, 12.61, 1.12, .084, 1.27);
    for (let k = -14; k <= 14; k++) game.box(game.cream, k * 3, .021, 15.2, 1.5, .021, .087);
    function roof(x, y, z, w, d, h) {
      let step = 12;
      if (game.model10?.style === 1 && w > 5.15) {
        game.box(slate, x, y, z, w, .29, d);
        game.box(plaster, x, y + .19, z, w - .39, .16, d - .39);
        for (let t of [-1, 1]) game.box(slate, x + t * (w / 2 - .15), y + .32, z, .24, .35, d);
        return;
      }
      let shrink = Math.min(w * .83, d * .77) * (game.model10?.style === 3 ? .08 : 1);
      if (game.model10?.style === 3) h *= 1.38;
      game.box(oak, x, y - .12, z, w - .26, .31, d - .26);
      for (let k = 0; k < step; k++) {
        let t = k / step;
        game.box(k % 2 ? slate : new game.T.Color(slate).multiplyScalar(1.19).getHex(), x, y + h * t, z, w - shrink * t, h / step + .069, d * (1 - .92 * t));
      }
      game.box(slate, x, y + h, z, w - shrink + .6, .28, .45, .09);
      for (let a of [-1, 1]) for (let b of [-1, 1]) game.twig(game.v(x + a * w / 2, y, z + b * d / 2), game.v(x + a * (w - shrink) / 2, y + h, z), .176, slate);
    }
    function glassPane(x, y, z, w, side = false, h = 2.02, dir = 1) {
      function slab(c, u, vv, out, b, t, d) {
        out *= dir;
        game.box(c, x + (side ? out : u), y + vv, z + (side ? u : out), side ? d : b, t, side ? b : d);
      }
      slab(oak, 0, 0, 0, w + .21, h + .2, .12);
      slab(light, 0, 0, .084, w, h, .09);
      slab(game.night ? 0xffda8c : 0x91b7b4, 0, .29 * h, .133, w, .4 * h, .024);
      for (let a of [-1, 0, 1]) slab(game.cream, w * .49 * a, 0, .169, .066, h, .066);
      for (let a of [-.5, .105, .5]) slab(game.cream, 0, h * a, .16, w, .062, .066);
      slab(game.cream, 0, -h * .53, .16, w + .39, .14, .37);
    }
    function wing(x, w, front, depth, n, bay) {
      let z = front - depth / 2,
        y = n * 3.74;
      game.box(plaster, x, y / 2, z, w, y, depth);
      game.box(stone, x, .34, z, w + .1, .68, depth + .1);
      for (let k = 0; k < n; k++) {
        let Y = k * 3.74;
        game.box(game.cream, x, Y + .16, z, w + .24, .26, depth + .25);
        game.box(oak, x, Y + 3.52, z, w + .22, .165, depth + .21);
        for (let j of [-1, 1]) game.box(game.cream, x + j * (w / 2 - .21), Y + 1.88, front, .36, 3.54, .32);
        if (!bay) for (let j of [-1, 0, 1]) {
          let s = x > 0 ? 1 : -1;
          glassPane(x + s * (w / 2 + .019), Y + 1.9, z + depth * .294 * j, depth * .194, true, 2.02, s);
        }
        for (let j of [-1, 1]) glassPane(x + j * w * .22, Y + 1.9, z - depth / 2 - .018, w * .26, false, 1.82, -1);
        if (bay && k === 0) {
          game.box(oak, x, 1.53, front + .084, 2.82, 3.06, .19);
          game.door10 = [];
          for (let j of [-1, 1]) {
            let old = game.holder,
              g = game.holder = game.group();
            g.position.set(x + j * 1.27, 0, front + .27);
            game.box(0x673628, -j * .62, 1.44, 0, 1.24, 2.84, .14);
            for (let r of [.75, 2.05]) game.box(r > 1 ? light : oak, -j * .62, r, .088, .94, 1.06, .049);
            game.box(game.gold, -j * 1.09, 1.24, .17, .073, .62, .066);
            game.holder = old;
            game.door10.push(g);
            game.cyl(game.cream, x + j * 1.7, 1.63, front + 1.12, .33, 3.26);
            game.cyl(stone, x + j * 1.7, .24, front + 1.12, .56, .48);
            game.egg(0xffbf54, x + j * 1.78, 2.29, front + .37, .39, .63, .39);
          }
          game.box(game.cream, x, 3.23, front + .8, 4.42, .3, 2.22);
          game.lightAt(x, 2.27, front + 1.3, 1.3);
        } else {
          glassPane(x, Y + 1.87, front + .07, bay ? 2.63 : w * .59, false, bay ? 2.54 : 2.08);
          if (bay || k === 1) {
            game.box(game.cream, x, Y + .14, front + .78, w + .15, .29, 1.77);
            for (let j = 0; j <= 12; j++) game.box(oak, x + (j / 12 - .5) * w, Y + .72, front + 1.55, .068, 1.04, .068);
            game.box(oak, x, Y + 1.26, front + 1.55, w + .14, .106, .15);
            for (let j of [-1, 1]) {
              game.box(oak, x + j * w / 2, Y + 1.26, front + .78, .12, .106, 1.56);
              game.plant(x + j * (w / 2 - .61), Y + .29, front + .78, .79, true);
            }
          } else {
            game.box(oak, x, Y + .69, front + .34, w * .66, .39, .63);
            for (let j = -3; j <= 3; j++) game.egg(j % 2 ? 0x649554 : 0xe78672, x + j * .41, Y + .97, front + .36, .59, .48, .55);
          }
        }
      }
      roof(x, y, z, w + 1.04, depth + .94, bay ? 1.41 : 1.93);
    }
    if (!game.model10) game.row11();else {
      let depth = game.model10 ? 4 + game.model10.d * .26 : 6.52,
        sw = game.model10 ? 2.8 + game.model10.w * .16 : 6;
      wing(-4.53 - sw / 2, sw, -4.65, depth, levels, false);
      wing(.43 + (sw - .25) / 2, sw - .25, -4.65, depth, levels, false);
      wing(-2.05, 4.96, -3.31, depth + 1.45, levels, true);
      game.box(0x805443, -4.53 - sw * .68, levels * 3.74 + .85, -8, 1.05, 3.49, .92);
      game.box(game.cream, -4.53 - sw * .68, levels * 3.74 + 2.55, -8, 1.29, .22, 1.17);
    }
    for (let j = 0; j < 7; j++) {
      let a = 7.12 + j * .71;
      game.box(oak, a, 1.57, -4.83, .106, 3.18, .13);
      game.box(j % 2 ? light : 0x89b5b0, a + .33, 1.52, -4.91, .66, 2.99, .1);
    }
    for (let j = 0; j < 6; j++) game.box(game.cream, 11.81, 1.57, -5 - j * 1.05, .12, 3.18, .12);
    game.box(oak, 9.43, 3.19, -7.64, 5.33, .19, 6.01);
    for (let j = 0; j < 7; j++) game.box(light, 7.24 + j * .72, 3.3, -7.66, .655, .1, 5.88);
    for (let i = 0; i < 11; i++) game.box(i % 2 ? 0xe3c8a5 : 0xf2d8ae, 7, .057, 12 - i, 2.52, .14, .961);
    for (let i = 0; i < 10; i++) game.box(i % 2 ? game.cream : 0xefcca0, 7 - i, .058, 1.61, .949, .14, 2.37);
    for (let i = 0; i < 5; i++) game.box(game.cream, -2, .065, .63 - i, 2.6, .15, .94);
    game.box(0xa84831, -2, .154, -2.11, 2.23, .035, .96);
    for (let a of [-1, 1]) {
      game.box(plaster, a * 12.83, .76, 0, .34, 1.52, 24);
      game.box(slate, a * 12.83, 1.53, 0, .46, .14, 24);
      for (let i = 0; i <= 8; i++) game.box(game.cream, a * 12.81, .9, 11.74 - i * 2.93, .49, 1.8, .51);
      for (let i = 0; i < 4; i++) {
        let z = 3.06 + i * 1.99;
        game.cyl(oak, 7 + a * 1.46, 1.47, z, .18, 2.94);
        game.box(game.cream, 7 + a * 1.46, .29, z, .29, .58, .29);
      }
      game.box(oak, 7 + a * 1.46, 3, 6.03, .21, .21, 6.73);
    }
    let canopy = game.holder = game.group();
    for (let i = 0; i < 14; i++) game.box(0xa56842, 7, 3.14, 2.88 + i * .48, 3.71, .126, .13);
    game.holder = game.world;
    for (let [x, w] of [[-3.71, 18.42], [10.71, 4.43]]) {
      game.box(plaster, x, .84, 11.66, w, 1.68, .32);
      game.box(slate, x, 1.72, 11.66, w + .16, .21, .49);
      game.box(stone, x, .24, 11.66, w, .48, .46);
      for (let i = 0; i < w - 1.2; i += 2.18) {
        let u = x - w / 2 + 1 + i;
        game.box(oak, u, 1, 11.84, 1.28, .78, .065);
        for (let j = -2; j <= 2; j++) game.box(game.pale, u + j * .22, 1, 11.9, .04, .69, .063);
      }
    }
    game.gate10 = [];
    for (let a of [-1, 1]) {
      let u = 7 + a * 1.52;
      game.box(oak, u, 1.75, 11.65, .35, 3.49, .4);
      let old = game.holder,
        g = game.holder = game.group();
      g.position.set(u, 0, 11.64);
      game.box(0x803d2d, -a * .765, 1.46, 0, 1.5, 2.87, .14);
      for (let i = 0; i < 6; i++) game.box(0xb05c39, -a * (.18 + i * .235), 1.54, .084, .18, 2.52, .064);
      game.egg(game.gold, -a * 1.29, 1.43, .16, .23, .23, .17);
      game.holder = old;
      game.gate10.push(g);
      game.egg(0xdb4b31, u + a * .39, 2.55, 12.08, .62, .81, .62);
      game.cyl(game.gold, u + a * .39, 2.09, 12.08, .14, .24);
    }
    game.holder = canopy;
    roof(7, 3.34, 11.66, 5.12, 2.23, .79);
    game.holder = game.world;
    game.motions.push(() => canopy.visible = !game.look10);
    game.lightAt(7, 2.25, 12, 1.25);
    let water = 0x559da2;
    game.cyl(stone, 10.41, .096, 2.11, 4.31, .36, 8.61);
    game.cyl(water, 10.41, .28, 2.11, 4, .073, 8.29);
    for (let j = 0; j < 12; j++) {
      let a = j * 2.4;
      game.egg(j % 2 ? 0x569457 : 0x39705a, 10.36 + Math.cos(a) * 1.29, .34, 2 + 3.3 * Math.sin(a), .71, .067, .58);
      if (j % 3 === 0) game.egg(game.pink, 10.36 + Math.cos(a) * 1.29, .43, 2 + 3.3 * Math.sin(a), .31, .22, .32);
    }
    for (let j = 0; j < 4; j++) {
      let fish = game.egg(j % 2 ? game.gold : 0xf47d4d, 0, .36, 0, .23, .12, .63);
      fish.userData.dynamic = true;
      game.motions.push(() => {
        let a = game.clock * .68 + j * 1.56;
        fish.position.set(10.4 + Math.sin(a), .36, 2 + Math.cos(a) * 2.59);
        fish.rotation.y = a + 1.57;
      });
    }
    function grove(x, z, s, i) {
      let c = [0xeaa999, 0x619250, 0xb77936, 0x55795c][game.season];
      game.cyl(0x704331, x, s * 1.2, z, .43 * s, 2.6 * s);
      for (let k = 0; k < 6; k++) {
        let a = k * 2.4,
          X = x + Math.sin(a) * s,
          Z = z + Math.cos(a) * s,
          Y = (2.3 + k * .26) * s;
        game.twig(game.v(x, 1.35 * s, z), game.v(X, Y, Z), .12 * s);
        game.egg(i % 3 ? [c, c, 0x78a56b][k % 3] : 0x497954, X, Y, Z, 2.45 * s, 1.88 * s, 2.34 * s);
        if (game.season === 3 && k % 3 === 1) game.egg(0xf8ffff, X, Y + .51 * s, Z, 2.25 * s, 1.04 * s, 2.22 * s);
      }
    }
    for (let j = 0; j < 30; j++) {
      let a = j * 2.4;
      if (Math.sin(a) < 0) grove(22 * Math.cos(a), -13.27 + 1.18 * Math.sin(a), .91 + game.rand() * .31, j);else if (Math.abs(Math.cos(a)) > .72) grove(20 * Math.cos(a), 2 + 11 * Math.sin(a), 1.19 + game.rand() * .5, j);
    }
    for (let [x, z, s] of [[-10, 5, 1.32], [-9, -1, 1.21], [-12, -2, 1.53], [2, 8, .84], [10, -2, 1.17], [11, 9, .91], [12, -3, 1.6], [14, 1, 1.5], [-14, 6, 1.61]]) grove(x, z, s, 1);
    for (let j = 0; j < 110; j++) {
      let a = j * 2.4,
        x = -4 + Math.sin(a) * (6.4 + game.rand()),
        z = 6 + Math.cos(a) * (2.4 + game.rand());
      game.egg(j % 3 ? 0x588654 : 0x8ab25c, x, .38, z, 1.09, .85, 1.06);
      game.egg([game.pink, game.gold, game.white, 0xbf94d4][j % 4], x, .81, z, .43, .35, .42);
    }
    for (let j = 0; j < 30; j++) {
      let x = -11 + j * .55;
      game.egg(game.green, x, .38, -1.92, .93, .82, .95);
      if (Math.abs(x + 2) < 1.88) game.holder.remove(game.holder.children.at(-1));
    }
    for (let x of [-4.4, .4, 5.03, 9.32]) {
      for (let z of [-.4, 9.44]) {
        game.cyl(slate, x, .49, z, .18, 1);
        game.box(0xffd473, x, 1.11, z, .4, .53, .4);
        game.box(slate, x, 1.42, z, .57, .113, .57);
        game.lightAt(x, 1.18, z, .8);
      }
    }
    for (let [x, z, w, d] of [[-3.89, 11.65, 18.84, .44], [10.8, 11.65, 4.62, .44], [10.45, 2.1, 4.01, 8.3], [-4.1, 6.16, 16.4, 6.45], [-8.17, -2.03, 8, .94], [2.59, -2.03, 5.63, .94]]) game.block(x, z, w, d);
    game.motions.push(() => {
      for (let [arr, x, z] of [[game.gate10, 7, 11.65], [game.door10, -2, -3.31]]) arr.forEach((g, i) => {
        let a = (Math.hypot(game.cat.position.x - x, game.cat.position.z - z) < 3.35 ? 1.52 : 0) * (i ? 1 : -1);
        g.rotation.y += (a - g.rotation.y) * .18;
      });
    });
  }
  function grid10(w, d, i) {
    let a = Math.round(w * (.38 + .24 * Math.random()) * 10) / 10,
      b = Math.round(d * (.38 + .24 * Math.random()) * 10) / 10;
    return [[0, 0, a, b, i ? 2 : 1], [a, 0, w - a, b, i ? 1 : 3], [0, b, a, d - b, game.pick10([2, 4, 5])], [a, b, w - a, d - b, i ? 1 : 0]].map(r => r.map(x => +x.toFixed(2)));
  }
  function make10(n) {
    let w = 8 + n % 8,
      d = 8 + n % 7,
      levels = n % 5 + 1;
    return {
      id: game.uid10(),
      name: '庭院 ' + String(n + 1).padStart(3, '0'),
      pet: game.pick10(['汤圆', '年糕', '布丁', '糯米', '可乐']) + (n || ''),
      animal: n % 4,
      style: Math.floor(n / 5) % 4,
      w,
      d,
      levels,
      plans: Array.from({
        length: levels
      }, (_, i) => grid10(w, d, i))
    };
  }
  function clean10(q) {
    let {
      name,
      pet,
      w,
      d,
      levels,
      style,
      animal,
      plans
    } = q;
    if (![levels, animal, style].every(Number.isInteger) || levels < 1 || levels > 5 || animal < 0 || animal > 3 || style < 0 || style > 3 || ![w, d].every(t => Number.isFinite(t) && t >= 6 && t <= 24) || !Array.isArray(plans) || plans.length !== levels) throw Error('户型参数超出范围');
    for (let list of plans) {
      if (!Array.isArray(list) || !list.length || list.length > 32) throw Error('每层需有 1 至 32 个房间');
      list.forEach((r, i) => {
        if (!Array.isArray(r) || r.length !== 5 || !r.every(Number.isFinite)) throw Error('房间参数错误');
        let [x, z, a, b, k] = r;
        if (x < 0 || z < 0 || a < 2 || b < 2 || x + a > w + .001 || z + b > d + .001 || !Number.isInteger(k) || !game.kinds10[k]) throw Error('房间宽深至少 2 米，且需在底图内');
        if (list.slice(0, i).some(([u, v, c, e]) => x < u + c - .001 && x + a > u + .001 && z < v + e - .001 && z + b > v + .001)) throw Error('房间重叠，请调整边界');
      });
    }
    return {
      name: String(name || '我的家').slice(0, 28),
      pet: String(pet || '汤圆').slice(0, 14),
      w,
      d,
      levels,
      style,
      animal,
      plans,
      id: game.uid10()
    };
  }
  function persist10(arr) {
    try {
      if (arr.length > 500) throw Error();
      game.store19.setItem('homes10', JSON.stringify(arr));
      game.homes10 = arr;
      return true;
    } catch {
      alert('存储空间不足或超过 500 套，请先导出备份。');
      return false;
    }
  }
  function download10(name, text) {
    let a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], {
      type: 'application/octet-stream'
    }));
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  }
  function library10() {
    game.pane9('我的小区');
    game.$('#studio').innerHTML = '<div id="new10"></div><article><strong>Lion 的小家</strong>　原版三层别墅<br>家庭日程、空间任务与勋章保留在这里。<div id="base10"></div></article><div id="total10"></div><select size="4" id="list10"></select><div id="act10"></div><small>档案保存在本机浏览器。导出包含户型和宠物参数，不含底图、照片和家庭任务。</small><input hidden type=file id="upload10" accept=".json" style="display:none">';
    game.btn('#base10', '回到原宅', () => select10(null));
    game.btn('#new10', '＋ 设计新家', () => edit10(make10(game.homes10.length), true), 'action');
    game.btn('#new10', '批量生成', () => game.show('生成示例住宅', '将新增 100 套参数化样例，随机调整隔间与宠物。只在打开时渲染一栋。', [['生成 100 套', () => {
      if (persist10(game.homes10.concat(Array.from({
        length: 100
      }, (_, i) => make10(i + game.homes10.length))))) library10();
    }], ['返回', library10]]));
    let list = game.$('#list10');
    game.$('#total10').textContent = '自建住宅 · ' + game.homes10.length + ' 套';
    game.homes10.forEach(q => list.add(new Option(q.name + ' · ' + q.levels + ' 层 · ' + game.animals10[q.animal] + ' ' + q.pet)));
    list.selectedIndex = Math.max(0, game.homes10.indexOf(game.model10));
    let chosen = () => game.homes10[list.selectedIndex];
    if (game.homes10.length) {
      game.btn('#act10', '入住', () => select10(chosen()), 'action');
      game.btn('#act10', '改户型', () => edit10(chosen()));
      game.btn('#act10', '复制', () => {
        let a = clean10(chosen());
        a.name = a.name.slice(0, 24) + ' 副本';
        if (persist10([...game.homes10, a])) edit10(a);
      });
      game.btn('#act10', '删除', () => {
        let q = chosen();
        game.show('移除住宅', q.name + ' 的户型将被删除。', [['保留', library10], ['确认删除', () => {
          if (persist10(game.homes10.filter(x => x !== q)) && q === game.model10) select10(null);
          library10();
        }]]);
      });
      game.btn('#studio', '导出全部', () => download10('LionHomes.json', JSON.stringify(game.homes10)));
    }
    game.btn('#studio', '导入 JSON', () => game.$('#upload10').click());
    game.$('#upload10').onchange = async e => {
      try {
        let f = e.target.files[0];
        if (!f || f.size > 5000000) throw Error('请选择 5 MB 内的文件');
        let a = JSON.parse(await f.text());
        if (persist10([...game.homes10, ...a.map(clean10)])) library10();
      } catch (err) {
        alert('无法导入。' + err.message);
      }
    };
  }
  function edit10(orig, isNew = false) {
    let q = clean10(orig),
      i = 0,
      refs = [],
      urls = [],
      sel = -1;
    game.pane9('户型工作台');
    let ui = game.$('#studio'),
      ops = a => a.map((x, j) => '<option value="' + j + '">' + x + '</option>').join('');
    ui.innerHTML = '<div class="pair9"><label>住宅名<input maxlength=28 id=hname></label><label>宠物名<input maxlength=14 id=pname></label><label>宠物<select id=animal10>' + ops(game.animals10) + '</select></label><label>风格<select id=style10>' + ops(game.themes10.map(a => a[0])) + '</select></label></div><div class=row10><label>楼层数<select id=count10><option>1<option>2<option>3<option>4<option>5</select></label><label>宽 / 米<input type=number min=6 max=24 step=.01 id=w10></label><label>进深 / 米<input type=number min=6 max=24 step=.01 id=d10></label></div><small>请先裁好朝北的平面图，填入整层实际宽深（6 至 24 米）。修改尺寸会等比调整各层分区。没有实测值时仅供估算。</small><div id=lev10></div><label>当前层底图 · 仅本次编辑<input type=file accept="image/*" id=trace10></label><div id=board10></div><div id=xy10></div><div id=ed10></div><div id=mod10></div><small>选好房型后，在空白处拖出矩形。点已有房间可改尺寸。西北角为原点，向东和向南为正。</small><label>内外景参考照 · 仅本次对照<input type=file accept="image/*" multiple id=photo10></label><div id=ref10></div><div id=save10></div>';
    for (let [id, key] of Object.entries({
      hname: 'name',
      pname: 'pet',
      animal10: 'animal',
      style10: 'style',
      count10: 'levels',
      w10: 'w',
      d10: 'd'
    })) game.$('#' + id).value = q[key];
    let board = game.$('#board10'),
      list = () => q.plans[i],
      tmp = null,
      start = null,
      kind = 0;
    function paint() {
      board.style.aspectRatio = q.w + '/' + q.d;
      board.style.backgroundImage = refs[i] ? 'url("' + refs[i] + '")' : 'none';
      board.innerHTML = '';
      [...list(), ...(tmp ? [tmp] : [])].forEach(([x, z, a, b, k], n) => {
        let o = document.createElement('div');
        o.textContent = game.kinds10[k];
        o.style.cssText = 'left:' + 100 * x / q.w + '%;top:' + 100 * z / q.d + '%;width:' + 100 * a / q.w + '%;height:' + 100 * b / q.d + '%;background:' + (sel === n ? '#f9b35e99' : '#6bbfa557');
        o.dataset.index = n;
        board.append(o);
      });
    }
    function render() {
      game.$('#lev10').replaceChildren();
      q.plans.forEach((a, j) => game.btn('#lev10', j + 1 + 'F', () => {
        i = j;
        sel = -1;
        game.$('#trace10').value = '';
        render();
      }, j === i ? 'action' : ''));
      let row = list()[sel];
      if (row) kind = row[4];
      game.$('#ed10').innerHTML = '<select id=kind10>' + ops(game.kinds10) + '</select>' + (row ? '<div class=row10>' + ['东距', '南距', '宽', '深'].map((s, j) => '<label>' + s + '<input type=number id=pt' + j + ' value="' + row[j] + '" step=.01></label>').join('') + '</div>' : '');
      game.$('#kind10').value = kind;
      game.$('#kind10').onchange = e => {
        kind = +e.target.value;
        if (row) row[4] = kind;
        paint();
      };
      if (row) for (let j = 0; j < 4; j++) game.$('#pt' + j).onchange = e => {
        let old = row[j];
        row[j] = +e.target.value;
        try {
          validate();
        } catch (err) {
          alert(err.message);
          row[j] = old;
          e.target.value = old;
        }
        paint();
      };
      game.$('#mod10').replaceChildren();
      if (row) game.btn('#mod10', '移除选中', () => {
        list().splice(sel, 1);
        sel = -1;
        render();
      });
      game.btn('#mod10', '清空本层', () => {
        q.plans[i] = [];
        sel = -1;
        render();
      });
      game.btn('#mod10', '换个布局', () => {
        q.plans[i] = grid10(q.w, q.d, i);
        sel = -1;
        render();
      });
      paint();
    }
    function validate() {
      clean10({
        ...q,
        levels: 1,
        plans: [list()]
      });
    }
    function pt(e) {
      let b = board.getBoundingClientRect();
      return [+(q.w * game.clip10((e.clientX - b.x) / b.width, 0, 1)).toFixed(2), +(q.d * game.clip10((e.clientY - b.y) / b.height, 0, 1)).toFixed(2)];
    }
    board.onpointerdown = e => {
      if (e.target !== board) {
        sel = +e.target.dataset.index;
        render();
        return;
      }
      board.setPointerCapture(e.pointerId);
      start = pt(e);
      sel = -1;
    };
    board.onpointermove = e => {
      if (!start) return;
      let [x, z] = pt(e),
        [a, b] = start;
      tmp = [Math.min(x, a), Math.min(z, b), +Math.abs(x - a).toFixed(2), +Math.abs(z - b).toFixed(2), kind];
      game.$('#xy10').textContent = tmp[2] + ' × ' + tmp[3] + ' 米';
      paint();
    };
    board.onpointercancel = () => {
      tmp = start = null;
      render();
    };
    board.onpointerup = () => {
      if (!start) return;
      if (tmp) {
        list().push(tmp);
        try {
          validate();
          sel = list().length - 1;
        } catch (err) {
          list().pop();
          alert(err.message);
        }
      }
      board.onpointercancel();
    };
    game.$('#count10').onchange = e => {
      q.levels = +e.target.value;
      while (q.plans.length < q.levels) q.plans.push(grid10(q.w, q.d, q.plans.length));
      q.plans.length = q.levels;
      i = Math.min(i, q.levels - 1);
      sel = -1;
      render();
    };
    for (let k of ['w', 'd']) game.$('#' + k + '10').onchange = e => {
      let val = game.clip10(e.target.value, 6, 24);
      e.target.value = val;
      for (let r of q.plans.flat()) for (let j of k === 'w' ? [0, 2] : [1, 3]) r[j] = +(r[j] * val / q[k]).toFixed(4);
      q[k] = val;
      render();
    };
    function url(f) {
      let s = URL.createObjectURL(f);
      urls.push(s);
      return s;
    }
    game.$('#trace10').onchange = e => {
      if (e.target.files[0]) refs[i] = url(e.target.files[0]);
      paint();
    };
    game.$('#photo10').onchange = e => {
      for (let f of Array.from(e.target.files).slice(0, 8)) {
        let img = new Image();
        img.src = url(f);
        game.$('#ref10').append(img);
      }
    };
    game.dialog.addEventListener('close', () => urls.forEach(x => URL.revokeObjectURL(x)), {
      once: true
    });
    game.btn('#save10', '保存并进入', () => {
      try {
        let a = clean10({
          ...q,
          name: game.$('#hname').value,
          pet: game.$('#pname').value,
          animal: +game.$('#animal10').value,
          style: +game.$('#style10').value
        });
        if (persist10(isNew ? [...game.homes10, a] : game.homes10.map(o => o === orig ? a : o))) select10(a);
      } catch (err) {
        alert(err.message);
      }
    }, 'action');
    game.btn('#save10', '取消', library10);
    render();
  }
  function interior10() {
    let {
        w,
        d,
        plans,
        style
      } = game.model10,
      [, wall, roof, trim, accent, floor] = game.themes10[style];
    game.box(0x9ab87a, 0, -.54, 0, 140, .5, 140);
    game.box(trim, 0, -.13, 0, w + .3, .22, d + .3);
    for (let j = 0; j < Math.ceil(d * 2); j++) game.box(j % 2 ? floor : game.pale, 0, -.04, -d / 2 + .25 + j * .5, w, .087, .495);
    game.box(wall, 0, 1, -d / 2, w, 2, .16);
    game.box(wall, -w / 2, .7, 0, .16, 1.4, d);
    game.box(trim, w / 2, .22, 0, .13, .44, d);
    game.box(trim, 0, .22, d / 2, w, .44, .14);
    for (let [u, t, a, b, k] of plans[game.floor10]) {
      let x = u - w / 2,
        z = t - d / 2,
        X = x + a / 2,
        Z = z + b / 2,
        c = [accent, 0xde9782, 0x629caa, 0xebbd79, 0x8fc4bc, 0x68965e][k];
      game.box(k === 4 ? 0xb2d5d0 : c, X, .013, Z, a - .22, .021, b - .22);
      game.box(k === 4 ? 0xb2d5d0 : game.cream, X, .026, Z, a - .34, .014, b - .34);
      for (let j of [-1, 1]) {
        game.box(trim, X + j * (a + 1.2) / 4, .36, z, (a - 1.2) / 2, .72, .11);
        game.box(wall, x, .45, Z + j * (b + 1.2) / 4, .11, .9, (b - 1.2) / 2);
      }
      if (t < .1) {
        game.box(trim, X, 1.23, z + .1, a * .68, 1.36, .11);
        game.box(0x94cacc, X, 1.23, z + .17, a * .63, 1.19, .07);
        game.box(game.cream, X, 1.23, z + .23, .06, 1.19, .07);
      }
      let f = Math.min(1, (a - .28) / 3, (b - .25) / 3),
        Y = z + .76 * f;
      if (k === 1) {
        game.box(trim, X, .29, Y + .4 * f, 1.87 * f, .5, 2.06 * f, .07);
        game.box(c, X, .58, Y + .41 * f, 1.91 * f, .19, 2.06 * f, .09);
        game.box(game.white, X, .75, Y - .25 * f, 1.43 * f, .19, .52 * f, .08);
      } else if (k === 5) {
        for (let j of [-1, 0, 1]) {
          let h = X + j * .78 * f;
          game.cyl(trim, h, .26, Y, .52 * f, .49);
          game.egg(game.green, h, .79, Y, .71 * f, 1.22, .63 * f);
          game.egg(game.pink, h, 1.41, Y, .35, .36, .36);
        }
      } else if (k === 0) {
        game.box(c, X, .34, Y, 2.53 * f, .55, .94 * f, .13);
        game.box(c, X, .83, Y - .39 * f, 2.53 * f, .85, .26, .11);
        for (let j of [-1, 1]) game.box(game.pale, X + j * .74 * f, .81, Y, .49 * f, .49, .24, .08);
        game.cyl(trim, X, .29, Y + 1.23 * f, .95 * f, .53);
      } else {
        game.box(trim, X, .45, Y, 2.27 * f, .83, .78 * f, .05);
        game.box(game.white, X, .91, Y, 2.37 * f, .11, .88 * f);
        if (k === 2) {
          game.box(roof, X, 1.31, Y, 1.19 * f, .72, .1);
          game.box(accent, X, 1.31, Y + .056, 1.1 * f, .63, .02);
          game.cyl(c, X, .39, Y + .93 * f, .7 * f, .71);
        } else {
          game.cyl(k === 4 ? game.white : roof, X, 1.07, Y, .67 * f, .24);
          game.cyl(k === 4 ? accent : trim, X, 1.2, Y, .56 * f, .04);
        }
      }
      game.block(X, Y, 1.68 * f, .61 * f);
    }
  }
  function select10(q) {
    game.index10 = 0;
    game.dialog.close();
    game.model10 = q;
    game.floor10 = 0;
    front10();
  }
  function front10() {
    if (!game.model10) {
      game.coast11();
      return;
    }
    game.auto10 = false;
    game.walk10 = false;
    game.look10 = false;
    game.status10 = '';
    game.stepNo = 0;
    game.$('#coach').hidden = true;
    game.go(5, 7, 14.45);
    game.rot = .37;
    game.tilt = .59;
    game.focus.set(0, 1.55, -.6);
  }
  function enter10() {
    if (game.model10) {
      game.go(6, 0, game.model10.d / 2 - .6);
      game.rot = .21;
      game.tilt = .97;
      game.focus.set(0, .43, 0);
    } else {
      game.go(1, -5.37, -3.95);
      game.move(-1.53, 1.16);
    }
    game.walk10 = game.look10 = false;
    game.status10 = '到家啦';
    game.hop10 = game.clock + 3;
    game.hud10();
  }
  function walkin10() {
    if (game.walk10) {
      front10();
      return;
    }
    game.cat.position.set(7, .09, 14.45);
    game.walk10 = game.look10 = true;
    game.status10 = '穿过院门';
    game.zoom = 1;
    game.rot = .13;
    game.tilt = .87;
    game.follow([[7, 11.5], [7, 1.5], [-2, 1.5], [-2, -3]], enter10);
    game.hud10();
  }
  function miniMode10(n) {
    game.mini10 = n;
    document.title = 'Lion 的小家 · 电脑版 ' + (game.native10 || '') + ['', '[mini]', '[tiny]'][n];
    document.body.classList.toggle('mini10', !!n);
    if (n && !game.E13.running && !game.E13.queue.length) {
      game.E13.queue = [{
        id: "walk",
        seconds: 120
      }, {
        id: "nap",
        seconds: 1200
      }];
      game.E13.loop = true;
      game.startTasks13();
    }
    game.hud10();
  }
  function toggle10() {
    game.auto10 = !game.auto10;
    if (!game.auto10) {
      if (game.playing9) {
        game.auto10 = false;
        game.leave9(false);
        game.dialog.close();
      } else if (game.walk10) front10();else game.wake();
      game.status10 = '已暂停陪伴';
    } else if (game.level === 5 && !game.walk10) walkin10();else game.hop10 = game.clock;
    game.hud10();
  }
  Object.assign(game, {
    terrace10,
    grid10,
    make10,
    clean10,
    persist10,
    download10,
    library10,
    edit10,
    interior10,
    select10,
    front10,
    enter10,
    walkin10,
    miniMode10,
    toggle10
  });
  return function initialize() {
    game.animals10 = ['雪白猫', '橘猫', '蓝灰猫', '黑柴'];
    game.kinds10 = ['客厅', '卧室', '书房', '厨房', '浴室', '花房'];
    game.pick10 = a => a[Math.floor(Math.random() * a.length)];
    game.clip10 = (n, a, b) => Math.min(b, Math.max(a, Number(n) || a));
    game.uid10 = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
    game.homes10 = [];
    try {
      game.homes10 = JSON.parse(game.store19.getItem('homes10') || '[]').map(clean10);
    } catch {}
    game.status10 = '';
    game.index10 = 0;
    game.wide11 = false;
    game.glyph11 = {
      paw: '<g fill="currentColor" stroke="none"><ellipse cx="5" cy="10" rx="2.3" ry="3.1" transform="rotate(-23 5 10)"/><ellipse cx="9.5" cy="6" rx="2.2" ry="3"/><ellipse cx="15.3" cy="6" rx="2.2" ry="3"/><ellipse cx="20" cy="10" rx="2.2" ry="3.1" transform="rotate(23 20 10)"/><path d="M6 16Q12 5 18 16C22 23 15 21 12 20.4S2 23 6 16"/></g>',
      home: '<path d="m2 11 10-8 10 8M5 9v10q0 2 2 2h3v-7h4v7h3q2 0 2-2V9"/>',
      wide: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
      near: '<path d="M9 4v5H4M15 4v5h5M20 15h-5v5M4 15h5v5"/>',
      play: '<path d="M7 4.5q0-1.5 1.5-.65l12 7.35q1.2.8 0 1.6l-12 7.35Q7 21 7 19.5Z"/>',
      pause: '<path d="M8 5v14m8-14v14" stroke-width="3"/>',
      more: '<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="4"/>',
      back: '<path d="m10 5-7 7 7 7M3 12h18"/>',
      window: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M12 12h6v5h-6z"/>'
    };
  };
}
