export function registerCorePathfinding(game) {
  function cull16() {
    if (game.level !== 4) return;
    const lakeView=game.northVista12()
    let d = game.v(Math.sin(game.rot), 0, Math.cos(game.rot));
    for (let {
      g,
      x,
      z,
      h
    } of game.towers16) {
      if(game.walkEye22||game.E13.props?.type==='fish'){g.visible=true;continue}
      if(lakeView&&x<0){g.visible=false;continue}
      let a = x - game.cat.position.x,
        b = z - game.cat.position.z,
        along = a * d.x + b * d.z;
      g.visible = game.wide11 || !(along > 0 && Math.abs(a * d.z - b * d.x) < (game.summerDay?9.8:6.35) && along * Math.tan(game.tilt) < h + 6);
    }
  }
  function route16(X, Z, a, b) {
    // Rasterize static collision boundaries once per scene.
    const W = 1280,
      H = 544,
      K = (x, z) => (z + 376) * W + x + 640;
    if (!game.grid16 || game.grid16.count !== game.blocks.length) {
      let pass = new Uint8Array(W * H);
      for (let j = -369; j <= 152; j++) for (let i = -619; i <= 620; i++) pass[K(i, j)] = +game.allowed13(i / 4, j / 4);
      for (let [x, z, w, d] of game.blocks) for (let i = Math.floor((x - w) * 4) + 1; i < (x + w) * 4; i++) for (let j = Math.floor((z - d) * 4) + 1; j < (z + d) * 4; j++) pass[K(i, j)] = 0;
      // A second grid keeps one extra cell (.25) of clearance around solid objects so Lion's head
      // does not sink into walls, counters or tree trunks while walking past them.
      let wide = new Uint8Array(pass);
      for (let [x, z, w, d] of game.blocks) for (let i = Math.floor((x - w) * 4); i <= (x + w) * 4 + 1; i++) for (let j = Math.floor((z - d) * 4); j <= (z + d) * 4 + 1; j++) {
        let k = K(i, j);
        if (k >= 0 && k < W * H) wide[k] = 0;
      }
      game.grid16 = {
        pass,
        wide,
        count: game.blocks.length,
        prev: new Int32Array(W * H),
        q: new Int32Array(W * H)
      };
    }
    let {
        prev,
        q
      } = game.grid16,
      src = K(Math.round(a * 4), Math.round(b * 4)),
      best = src,
      min = Infinity,
      end = 1;
    let pass = game.grid16.wide,
      dst = K(Math.round(X * 4), Math.round(Z * 4));
    if (!pass[src] || !game.grid16.wide[dst] && game.grid16.pass[dst]) pass = game.grid16.pass;
    prev.fill(-1);
    q[0] = src;
    prev[src] = src;
    for (let i = 0; i < end; i++) {
      let k = q[i],
        dx = k % W - 640 - X * 4,
        dz = Math.floor(k / W) - 376 - Z * 4,
        dist = dx * dx + dz * dz;
      if (dist < min) {
        best = k;
        min = dist;
        if (dist < .52) break;
      }
      for (let m of [W, 1, -W, -1, W + 1, W - 1, 1 - W, -1 - W]) {
        let u = k + m;
        if (!pass[u] || prev[u] !== -1) continue;
        if (Math.abs(m) > 1 && Math.abs(m) !== W) {
          let j = m > 0 ? W : -W;
          if (!pass[k + j] || !pass[u - j]) continue;
        }
        q[end++] = u;
        prev[u] = k;
      }
    }
    let path = [];
    while (best !== src) {
      path.push([(best % W - 640) / 4, (Math.floor(best / W) - 376) / 4]);
      best = prev[best];
    }
    return path.reverse();
  }
  Object.assign(game, {
    cull16,
    route16
  });
}
