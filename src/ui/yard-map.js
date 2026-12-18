export function registerUiYardMap(game) {
  function toDoor14() {
    game.through15(true, false);
  }
  function map15() {
    let el = game.$('#home15');
    let active = (game.level === 0 || game.level === 4 && (game.wide11 || game.cat.position.x < -19 && game.cat.position.x > -41 && game.cat.position.z > 10)) && !game.mini10 && !game.E13.running;
    if(!game.wide11){el.hidden=true;return}
    if (el.hidden === active) el.hidden = !active;
    if (!active) return;
    let inside = game.level === 0,
      b = game.$('#yard15');
    if (b.textContent !== (inside ? '逛庭院' : '进庭院')) b.textContent = inside ? '逛庭院' : '进庭院';
    b.onclick = () => inside ? game.show('庭院', '选择想去的地方。', [['锦鲤池', () => game.quick13('garden')], ['梅园', () => game.move(14.39, -5.88)], ['茶室', () => game.move(3.16, -2.88)], ['佛堂', game.shrine], ['月洞屏风', () => game.move(13.79, 8.51)], ['出门去小区', () => game.move(9.95, 15.84, () => game.go(4, ...game.gate13))]]) : game.through15(false, false);
    game.$('#door15').onclick = toDoor14;
    if (inside) {
      game.$('#trace15').style.display = 'none';
      return;
    }
    let svg = game.$('#trace15');
    svg.hidden = !game.wide11;
    svg.style.display = game.wide11 ? 'block' : 'none';
    if (!game.wide11) return;
    let points = [],
      x = game.cat.position.x,
      z = game.cat.position.z,
      key = [x, z, game.blocks.length].join();
    if (el.routeKey !== key && (!Array.isArray(el.path) || !el.lastRoute16 || performance.now() - el.lastRoute16 > 400 || !game.moving.length)) {
      el.lastRoute16 = performance.now();
      points.push([x, z]);
      for (let [a, b] of [[-22, 15.5], game.gate13]) {
        let leg = game.route(a, b, x, z);
        for (let j = 0; j < leg.length; j += 3) points.push(leg[j]);
        if (leg.length) {
          [x, z] = leg.at(-1);
          points.push([x, z]);
        }
      }
      points.push([-22, 10.35], [-22, 1.69], [-33.93, 1.69], [-33.93, 2.49]);
      el.path = points;
      el.routeKey = key;
    }
    function pixel([a, b]) {
      let q = game.v(a, .29, b).project(game.cam);
      return [(1 + q.x) * innerWidth / 2, (1 - q.y) * innerHeight / 2];
    }
    let line = el.path.map(p => pixel(p).join(',')).join(' ');
    if (svg.last === line) return;
    svg.last = line;
    let labels = [[[-22, 10.35], '院门', 25, 16], [[-26, 1.69], '庭院', 0, -26], [[-33.93, 2.49], '家门', -12, 17]];
    svg.innerHTML = '<polyline points="' + line + '" stroke="#235548" stroke-width="6" fill="none" stroke-linejoin="round"/><polyline points="' + line + '" stroke="#ffdf80" stroke-width="3" stroke-dasharray="5 4" fill="none"/>' + labels.map(([p, title, dx, dy]) => {
      let [u, w] = pixel(p);
      return '<circle cx="' + u + '" cy="' + w + '" r="5" fill="#ffdd75" stroke="#16483e" stroke-width="2"/><g transform="translate(' + Math.max(28, u + dx) + ' ' + (w + dy) + ')"><rect x="-23" y="-12" width="46" height="24" rx="10" fill="#fff9e9"/><text y="5" text-anchor="middle" font-size="14" font-weight="600" fill="#1a5143">' + title + '</text></g>';
    }).join('');
  }
  Object.assign(game, {
    toDoor14,
    map15
  });
}
