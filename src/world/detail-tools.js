export function registerDetailTools(game) {
  function coreStair(W, E, N, S, y0, cut = 99) {
    const r = 3.3 / 18,
      t = .24,
      fw = 1.65,
      xa = E - .08 - fw / 2,
      xb = W + .08 + fw / 2,
      zl = N + 8 * t,
      zs = S - .08,
      a = Math.atan(r / t);
    const step = (x, z, h) => {
      game.box(0x74412e, x, (y0 + h) / 2, z, fw, h - y0, t + .01);
      game.box(0xa35c38, x, h, z, fw + .05, .07, t + .02, .03);
    };
    for (let k = 0; k < 8; k++) {
      let h = y0 + r * (k + 1),
        z = N + t * (k + .5);
      step(xa, z, h);
      game.box(game.dark, xa - fw / 2, h + .32, z, .068, .635, .069);
    }
    game.box(game.wood, xa - fw / 2, y0 + r * 4.5 + .67, N + 4 * t, .104, .11, Math.hypot(8 * t, 8 * r) + .05).rotation.x = -a;
    game.box(0x74412e, (W + E) / 2, y0 + .825, (zl + zs) / 2, E - W - .16, 1.65, zs - zl);
    game.box(0xa35c38, (W + E) / 2, y0 + 1.65, (zl + zs) / 2, E - W - .12, .07, zs - zl + .02);
    for (let x = xb + fw / 2 + .04; x < xa - fw / 2; x += .26) game.box(game.dark, x, y0 + 1.65 + .32, zl + .04, .06, .635, .06);
    game.box(game.wood, (xa + xb) / 2, y0 + 1.65 + .67, zl + .04, xa - xb - fw, .1, .1);
    let top = 0;
    for (let m = 0; m < 8; m++) {
      let h = y0 + 1.65 + r * (m + 1);
      if (h - y0 > cut) break;
      let z = zl - t * (m + .5);
      step(xb, z, h);
      game.box(game.dark, xb + fw / 2, h + .32, z, .068, .635, .069);
      top = m + 1;
    }
    if (top === 8) game.box(game.wood, xb + fw / 2, y0 + 1.65 + r * 4.5 + .67, zl - 4 * t, .104, .11, Math.hypot(8 * t, 8 * r) + .05).rotation.x = a;
  }
  function storeys7(drop) {
    const H = 3.3,
      n = Math.round(drop / H),
      base = -.4 - drop,
      top = -.42,
      wall = 0xf1e3cb,
      trim = 0xb98a5e,
      glass = 0x8fb5c4,
      frame = 0xfff7ea;
    let rects = game.level === 2 ? [[-6.66, 6.66, -7.68, 7.79]] : [[-9.66, 3.66, -7.8, 7.67]];
    rects = rects.map(([a, b, c, d]) => [a - .32, b + .32, c - .32, d + .32]);
    let inside = (x, z) => rects.some(([a, b, c, d]) => x > a && x < b && z > c && z < d);
    for (let [a, b, c, d] of rects) {
      let cx = (a + b) / 2,
        cz = (c + d) / 2,
        w = b - a,
        l = d - c;
      // 3F: leave the stair well open so the U-shaped stair below shows through
      let hole = game.level === 3 ? [-.43, b, 4.78, d] : null,
        slab = (x0, x1, z0, z1, y0, y1) => game.box(wall, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0);
      if (hole) {
        let [p, q, r, s] = hole,
          f = -3.52;
        slab(a, p, c, d, base, top);
        slab(p, b, c, r, base, top);
        slab(p, b, r, d, base, f);
        slab(b - .04, b, r, d, f, top);
        slab(p, b, d - .04, d, f, top);
      } else game.box(wall, cx, (base + top) / 2, cz, w, top - base, l);
      game.box(0x9a8b7b, cx, base + .22, cz, w + .12, .44, l + .12);
      for (let s = 1; s <= n; s++) {
        let y = base + s * H - .06;
        game.box(trim, cx, y, c, w + .1, .16, .1);
        game.box(trim, cx, y, d, w + .1, .16, .1);
        game.box(trim, a, y, cz, .1, .16, l + .1);
        game.box(trim, b, y, cz, .1, .16, l + .1);
      }
      // windows on every outward face, a door-height opening on the ground storey facing the street
      for (let [fx, fz, len, ux, uz] of [[cx, d, w, 1, 0], [cx, c, w, 1, 0], [a, cz, l, 0, 1], [b, cz, l, 0, 1]]) {
        let nx = uz ? fx === a ? -1 : 1 : 0,
          nz = ux ? fz === c ? -1 : 1 : 0,
          k = Math.max(1, Math.floor(len / 2.6));
        for (let j = 0; j < k; j++) {
          let t = -len / 2 + (j + .5) * len / k,
            x = fx + ux * t,
            z = fz + uz * t;
          if (inside(x + nx * .5, z + nz * .5)) continue;
          for (let s = 0; s < n; s++) {
            let y = base + s * H + 1.75,
              ry = ux ? 0 : Math.PI / 2,
              ox = nx * .04,
              oz = nz * .04;
            game.box(frame, x + ox, y, z + oz, 1.36, 1.62, .08, 0, 0, ry);
            game.box(glass, x + ox * 2, y, z + oz * 2, 1.14, 1.4, .06, 0, 0, ry);
            game.box(frame, x + ox * 2.5, y, z + oz * 2.5, ux ? .07 : .07, 1.4, .07, 0, 0, ry);
            game.box(trim, x + nx * .12, y - .86, z + nz * .12, ux ? 1.5 : .26, .09, ux ? .26 : 1.5);
          }
        }
      }
    }
  }
  function grid7(X, Z, a, b, ok) {
    let q = [[Math.round(a * 4), Math.round(b * 4), null]],
      seen = new Set(),
      best = q[0],
      min = 1e5;
    for (let i = 0; i < q.length; i++) {
      let n = q[i],
        [x, z] = n,
        d = Math.hypot(x / 4 - X, z / 4 - Z);
      if (d < min) {
        min = d;
        best = n;
      }
      if (d < .18) break;
      for (let [u, v] of [[0, 1], [1, 0], [-1, 0], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
        let k = (x + u) * 512 + z + v;
        if (!seen.has(k) && ok((x + u) / 4, (z + v) / 4) && (!u || !v || ok(x / 4, (z + v) / 4) && ok((x + u) / 4, z / 4))) {
          seen.add(k);
          q.push([x + u, z + v, n]);
        }
      }
    }
    let arr = [];
    while (best[2]) {
      arr.unshift([best[0] / 4, best[1] / 4]);
      best = best[2];
    }
    return {
      path: arr,
      d: min
    };
  }
  function strip19(o) {
    let a = [];
    o.traverse(m => {
      if (m.name === 'outfit19' || m.name === 'outfit19h') a.push(m);
      let e = game.ears19[m.name];
      if (e && m.isMesh) {
        m.material = e.mat;
        m.scale.copy(e.scale);
        m.position.copy(e.pos);
      }
    });
    a.forEach(m => m.removeFromParent());
    return o;
  }
  function head7(i) {
    if (game.heads7[i]) return game.heads7[i];
    let f = game.people[i].getObjectByName('Face' + i),
      R = 0,
      c = game.v(),
      top = -9,
      front = 0,
      best = 0;
    for (let m of f.children) {
      if (!m.isMesh) continue;
      m.geometry.computeBoundingBox();
      let b = m.geometry.boundingBox,
        lo = b.min.clone().applyMatrix4(m.matrix),
        hi = b.max.clone().applyMatrix4(m.matrix);
      let w = Math.abs(hi.x - lo.x) / 2;
      if (['ffcc9e', 'ffcfad'].includes(m.material.name) && w > best) {
        best = w;
        R = w;
        c.set((lo.x + hi.x) / 2, (lo.y + hi.y) / 2, (lo.z + hi.z) / 2);
        front = Math.max(lo.z, hi.z);
      }
      if (m.material.name === game.hairs7[i]) top = Math.max(top, lo.y, hi.y);
    }
    return game.heads7[i] = {
      R,
      c,
      top: Math.max(top, c.y + R),
      front
    };
  }
  function vary7(o, i, n) {
    let r = k => {
        let s = Math.sin(n * 12.9898 + k * 78.233) * 43758.5453;
        return s - Math.floor(s);
      },
      pick = (a, k) => a[Math.floor(r(k) * a.length) % a.length];
    let hair = pick([0x1f1a1c, 0x2d2320, 0x4a3328, 0x6d4630, 0x9a6a3e, 0xc9a56e, 0xb9b4ae, 0x7d2f2a], 1),
      skin = pick([0xffdcbd, 0xffcc9e, 0xf2bb8f, 0xdca277, 0xb87d58, 0x94603f], 2);
    let shirt = pick([0x4f86c6, 0xe06a5a, 0x6fb28a, 0xf2c14e, 0x8e6fbf, 0xf29eb8, 0x3e5a6e, 0xe8e1d0, 0xd9823b, 0x5bb6c4, 0x9c3d4f, 0x7d8b3a], 3),
      pant = pick([0x2f3a4a, 0x4b5a73, 0x6b5b4b, 0x2b2b2e, 0x8a7356, 0x3f6b5b, 0xc9bfa8, 0x5a4a6b], 4),
      shoe = pick([0x804d3b, 0x2b2b2e, 0xf3efe6, 0xc0563e, 0x3f5f86], 5);
    let map = {
        [game.hairs7[i]]: hair,
        ffcc9e: skin,
        ffcfad: skin,
        [game.shirts7[i]]: shirt,
        [game.pants7[i]]: pant,
        '804d3b': shoe,
        '378d87': shirt,
        '31847c': pant
      },
      mats = {};
    o.traverse(m => {
      if (!m.isMesh) return;
      let k = m.material.name;
      if (i === 1 && k === 'fff1ce' && m.parent === o) {
        m.visible = r(6) < .3;
        return;
      }
      if (map[k] != null) {
        m.material = mats[k] ??= m.material.clone();
        m.material.color.setHex(map[k]);
      }
    });
    o.scale.multiplyScalar(.9 + r(7) * .2);
    let face = o.getObjectByName('Face' + i),
      h = game.head7(i),
      {
        R,
        c,
        top,
        front
      } = h,
      dark7 = 0x2c2a2e;
    let hat = Math.floor(r(8) * 7),
      hatC = pick([0xe8d6a8, 0x2f3a4a, 0xd9564a, 0x5b8bd0, 0xf4f0e6, 0x6f9b6a, 0xe9b44c], 9);
    if (i === 2 && hat < 4) hat = 9; // the boy keeps his own cap, recoloured
    for (let m of face.children) if (i === 2 && hat !== 9 && m.isMesh && ['378d87', '31847c', 'ffbf41'].includes(m.material.name)) m.visible = false;
    game.makeObj13(() => {
      if (hat === 0) {
        game.egg(hatC, c.x, top - .18 * R, c.z - .04 * R, 2.16 * R, 1.25 * R, 2.16 * R);
        game.hoop(hatC, c.x, top - .42 * R, c.z - .04 * R, 1.02 * R, .11 * R);
        game.egg(game.white, c.x, top + .42 * R, c.z - .04 * R, .42 * R, .42 * R, .42 * R);
      }
      if (hat === 1) {
        game.cyl(0xe4c98c, c.x, top - .3 * R, c.z, 3 * R, .06 * R);
        game.cyl(0xe4c98c, c.x, top - .05 * R, c.z, 1.9 * R, .55 * R);
        game.cyl(hatC === 0xe8d6a8 ? 0xc0563e : hatC, c.x, top - .18 * R, c.z, 1.94 * R, .14 * R);
      }
      if (hat === 2) {
        game.egg(hatC, c.x, top - .22 * R, c.z - .02 * R, 2.12 * R, 1.1 * R, 2.12 * R);
        game.box(hatC, c.x, top - .42 * R, c.z + 1.05 * R, 1.25 * R, .07 * R, .85 * R, .03 * R);
      }
      if (r(10) < .32) {
        let y = c.y + .05 * R,
          z = front + .05 * R;
        for (let k of [-1, 1]) {
          let g = game.hoop(dark7, c.x + k * .36 * R, y, z, .22 * R, .035 * R);
          g.rotation.x = 0;
        }
        game.box(dark7, c.x, y + .04 * R, z, .26 * R, .05 * R, .04 * R);
      }
      if (hat >= 5 && hat < 7 && r(11) < .6) {
        game.mesh(game.geo.arc7 ??= new game.T.TorusGeometry(1, .06, 8, 28, Math.PI), dark7, c.x, c.y, c.z, 1.1 * R, top - c.y + .08 * R, 1.1 * R);
        for (let k of [-1, 1]) game.cyl(hatC, c.x + k * 1.06 * R, c.y - .05 * R, c.z, .42 * R, .38 * R).rotation.z = 1.57;
      }
    }, face);
    let kit = Math.floor(r(12) * 6),
      bagC = pick([0x7a5236, 0xd9a441, 0x34495e, 0xc0563e, 0x6f9b6a, 0xe8e1d0], 13);
    game.makeObj13(() => {
      if (kit === 0) {
        game.box(bagC, 0, 1.03, -.36, .56, .62, .26, .07);
        game.box(bagC, 0, .86, -.5, .42, .24, .06, .03);
        for (let k of [-1, 1]) game.box(dark7, k * .2, 1.22, -.2, .06, .42, .1, 0, k * .08);
      }
      if (kit === 1) {
        game.box(bagC, .4, .74, .04, .12, .34, .42, .04);
        game.twig(game.v(.36, .92, .04), game.v(-.2, 1.32, .06), .025, bagC);
      }
      if (kit === 2) {
        game.hoop(pick([0xc0563e, 0xe9b44c, 0x5b8bd0, 0xf4f0e6], 14), 0, 1.3, 0, .25, .075);
        game.box(pick([0xc0563e, 0xe9b44c, 0x5b8bd0], 14), .12, 1.08, .25, .13, .36, .05, .02, .1);
      }
    }, o);
    if (kit === 3 || kit === 4) {
      let arm = o.getObjectByName('Right' + i);
      o.updateMatrixWorld(true);
      let p = arm.worldToLocal(o.localToWorld(game.v(.47, .5, .06)));
      let g = game.makeObj13(() => {
        if (kit === 3) {
          game.box(pick([0xf4f0e6, 0xe9c07a, 0x9fd0c0], 15), 0, -.16, 0, .1, .34, .32, .02);
          game.twig(game.v(0, .02, -.08), game.v(0, .12, 0), .012, 0x8c6a4a);
          game.twig(game.v(0, .12, 0), game.v(0, .02, .08), .012, 0x8c6a4a);
          game.egg(0x8bb65a, 0, .02, .04, .1, .12, .1);
        } else {
          game.box(0x3c3a40, 0, -.2, 0, .06, .24, .08);
          game.cyl(0x3c3a40, 0, -.5, 0, .04, .6);
        }
      }, arm);
      g.position.copy(p);
      g.scale.setScalar(1 / arm.getWorldScale(game.v()).x * o.getWorldScale(game.v()).x);
    }
    return o;
  }
  Object.assign(game, {
    coreStair,
    storeys7,
    grid7,
    strip19,
    head7,
    vary7
  });
}
