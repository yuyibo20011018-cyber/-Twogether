export function registerVehicles(game) {
  function city7() {
    let R = () => game.rand(),
      segs = game.streets16;
    const onRoad = (x, z, m = 2.25) => segs.some(([a, b, A, B]) => x > Math.min(a, A) - m && x < Math.max(a, A) + m && z > Math.min(b, B) - m && z < Math.max(b, B) + m) || Math.abs(z - 24) < 3.3 && x > -140 && x < 8;
    const clear = (x, z, r = .6) => !game.blocks.some(([a, b, w, d]) => Math.abs(x - a) < w + r && Math.abs(z - b) < d + r);
    const ok = (x, z, r) => clear(x, z, r) && !onRoad(x, z, 1.95) && x > -133 && x < -14 && z > -90 && z < 22;
    function bench(x, z, ry) {
      let g = game.makeObj13(() => {
        for (let k = 0; k < 3; k++) game.box(0xb07a4f, 0, .46, -.12 + k * .13, 1.6, .05, .11, .02);
        for (let k = 0; k < 2; k++) game.box(0xb07a4f, 0, .66 + k * .15, .13, 1.6, .1, .04, .02);
        for (let s of [-1, 1]) {
          game.box(0x3d4744, s * .68, .23, 0, .07, .46, .42);
          game.box(0x3d4744, s * .68, .6, .14, .06, .4, .05);
        }
      });
      g.position.set(x, 0, z);
      g.rotation.y = ry;
      game.block(x, z, 1.4, 1.4);
    }
    function bin(x, z) {
      game.cyl(0x3f6b5a, x, .42, z, .46, .84);
      game.cyl(0x2f4f43, x, .86, z, .5, .06);
      game.box(0xe9e2cf, x, .55, z + .23, .18, .18, .01);
      game.block(x, z, .45, .45);
    }
    function hydrant(x, z) {
      game.cyl(0xd9453a, x, .33, z, .26, .62);
      game.egg(0xd9453a, x, .66, z, .27, .22, .27);
      for (let s of [-1, 1]) game.cyl(0xd9453a, x + s * .16, .42, z, .12, .12);
      game.cyl(0xc0392b, x, .05, z, .36, .08);
      game.block(x, z, .3, .3);
    }
    function bollard(x, z) {
      game.cyl(0x5b6463, x, .36, z, .16, .72);
      game.cyl(0xf2c94c, x, .62, z, .17, .06);
    }
    function planter(x, z, w = 1.6) {
      game.box(0xcfc6b2, x, .28, z, w, .56, .7, .06);
      game.box(0x6b4a33, x, .55, z, w - .16, .05, .56);
      for (let j = 0; j < Math.round(w * 3); j++) game.egg([0xf28b82, 0xffd36e, 0xffffff, 0xd98bc8, 0x7fb36e, 0x5f9a5a][j % 6], x - w / 2 + .25 + j * (w - .4) / Math.max(1, Math.round(w * 3) - 1), .68 + .05 * (j % 2), z + (j % 2 ? .12 : -.12), .24, .22, .24);
      game.block(x, z, w, .7);
    }
    // sidewalks: benches, bins and planters along every street, alternating sides
    let n = 0;
    for (let [x, z, X, Z] of segs) {
      let len = Math.hypot(X - x, Z - z),
        u = (X - x) / len,
        w = (Z - z) / len;
      for (let j = 8; j < len - 4; j += 10.6) {
        let side = (Math.floor(j / 10.6) + n) % 2 ? 1 : -1,
          d = 2.95,
          a = x + u * j - w * side * d,
          b = z + w * j + u * side * d;
        if (!clear(a, b, .9) || onRoad(a, b, 2.75) || a < -133 || a > -14 || b > 22 || b < -90) continue;
        let pick = (n + Math.floor(j)) % 4;
        if (pick === 0) bench(a, b, u ? side > 0 ? Math.PI : 0 : side > 0 ? -Math.PI / 2 : Math.PI / 2);else if (pick === 1) {
          bin(a, b);
          if (clear(a + u * 1.2, b + w * 1.2, .5)) bollard(a + u * 1.2, b + w * 1.2);
        } else if (pick === 2) planter(a, b, 1.6);else {
          bench(a, b, u ? side > 0 ? Math.PI : 0 : side > 0 ? -Math.PI / 2 : Math.PI / 2);
          if (clear(a + u * 1.5, b + w * 1.5, .5)) bin(a + u * 1.5, b + w * 1.5);
        }
        n++;
      }
    }
    // intersections: corner hydrants, street-name signs, zebra crossings and manholes
    let cross = [];
    for (let [x, z, X, Z] of segs) if (x === X) for (let [a, b, A, B] of segs) if (b === B && x >= Math.min(a, A) && x <= Math.max(a, A) && b >= Math.min(z, Z) && b <= Math.max(z, Z)) cross.push([x, b]);
    cross.forEach(([x, z], k) => {
      let cx = x + 2.75,
        cz = z + 2.75;
      if (clear(cx, cz, .5) && !onRoad(cx, cz, 1.95)) {
        game.cyl(0x52605c, cx, 1.3, cz, .08, 2.6);
        game.box(0x2f6f8f, cx + .36, 2.45, cz, .72, .22, .04);
        game.box(0x2f6f8f, cx, 2.2, cz + .36, .04, .22, .72);
        game.box(0xffffff, cx + .36, 2.45, cz + .025, .5, .05, .01);
        game.block(cx, cz, .2, .2);
      }
      let hx = x - 2.7,
        hz = z + 2.7;
      if (k % 2 === 0 && clear(hx, hz, .4) && !onRoad(hx, hz, 1.95)) hydrant(hx, hz);
      if (k % 3 === 0) for (let j = 0; j < 6; j++) game.box(0xf8f3e3, x - 1.4 + j * .56, .082, z + 2.6, .32, .012, 1.1);
      game.cyl(0x4b5150, x + .9, .075, z - .9, .7, .02);
      game.hoop(0x3c4241, x + .9, .085, z - .9, .33, .025);
    });
    // road arrows near the south gate and centre
    for (let [x, z, r] of [[-76, 10, 0], [-76, -30, Math.PI], [-108, -10, 0], [-49, -10, Math.PI]]) {
      let g = game.makeObj13(() => {
        game.box(0xf8f3e3, 0, .082, .4, .16, .012, 1.1);
        for (let s of [-1, 1]) game.box(0xf8f3e3, s * .16, .082, -.2, .16, .012, .5, 0, 0, s * .6);
      });
      g.position.set(x + .9, 0, z);
      g.rotation.y = r;
    }
    // bus stop on the south road
    let bx = -92,
      bz = 21.2;
    game.box(0x3d4744, bx, 1.25, bz - .55, 3.6, 2.5, .06);
    let gl = game.box(0xffffff, bx, 1.25, bz - .5, 3.4, 2.2, .04);
    gl.material = game.pane7;
    gl.castShadow = false;
    game.box(0x2775bb, bx, 2.55, bz, 3.9, .12, 1.3, .04);
    for (let s of [-1, 1]) game.cyl(0x3d4744, bx + s * 1.8, 1.25, bz + .5, .08, 2.5);
    game.box(0xb07a4f, bx, .48, bz - .25, 2.8, .07, .4, .02);
    for (let s of [-1, 1]) game.box(0x3d4744, bx + s * 1.2, .24, bz - .25, .06, .48, .36);
    game.cyl(0x52605c, bx + 2.4, 1.3, bz + .4, .08, 2.6);
    game.box(0x2775bb, bx + 2.4, 2.5, bz + .4, .6, .6, .06, .08);
    game.box(0xffffff, bx + 2.4, 2.5, bz + .44, .36, .18, .01);
    game.box(0xf2e9d8, bx - 1, 1.3, bz - .47, 1, 1.4, .02);
    game.box(0xe49657, bx - 1, 1.55, bz - .45, .8, .5, .01);
    game.block(bx, bz, 4, 1.4);
    // bike racks with parked bikes in front of the shop street
    for (let x of [-95, -85.5, -67.5, -58.5]) {
      for (let i = 0; i < 3; i++) {
        let X = x + i * .75,
          z = 27.6;
        game.hoop(0x8a959c, X, .42, z, .35, .03).rotation.set(0, Math.PI / 2, 0);
        let c = [0x3f8fbf, 0xe0703a, 0x6aa04a][i];
        for (let s of [-1, 1]) {
          let wh = game.hoop(0x2f3433, X, .33, z + s * .42, .3, .035);
          wh.rotation.set(0, Math.PI / 2, 0);
        }
        game.twig(game.v(X, .33, z - .42), game.v(X, .7, z), .05, c);
        game.twig(game.v(X, .7, z), game.v(X, .33, z + .42), .05, c);
        game.twig(game.v(X, .7, z), game.v(X, .8, z - .25), .04, c);
        game.box(0x2f3433, X, .86, z - .25, .12, .05, .25);
      }
      game.block(x + .75, 27.6, 2.4, 1);
    }
    // vending machines and a green post box
    for (let [x, z, c] of [[-86.4, 27.2, 0xd94a3a], [-59.3, 27.2, 0x2f7fbf]]) {
      game.box(c, x, 1, z, .9, 2, .7, .05);
      game.box(0xdff3f8, x, 1.35, z + .36, .7, .9, .02);
      for (let j = 0; j < 3; j++) for (let q = 0; q < 4; q++) game.cyl([0xffd36e, 0xf28b82, 0x8fd3c1][j], x - .24 + q * .16, 1.08 + j * .28, z + .3, .1, .2);
      game.box(0x2f3433, x, .4, z + .36, .5, .14, .03);
      game.block(x, z, .9, .7);
    }
    game.box(0x2c7a4b, -18, .62, 17.4, .6, 1.24, .5, .06);
    game.box(0x2c7a4b, -18, 1.3, 17.4, .66, .14, .56, .06);
    game.box(0x1d5a35, -18, .95, 17.66, .36, .06, .02);
    game.block(-18, 17.4, .6, .5);
    // a few cars parked along the west road
    for (let [x, z, c] of [[-122.3, -50, 0xe9e2d6], [-122.3, -28, 0x8fb3c9], [-79.7, -48, 0xd97b5f], [-45.3, -8, 0xf0d58c]]) {
      let g = game.makeObj13(() => {
        game.box(c, 0, .55, 0, 1.7, .7, 3.6, .18);
        game.box(c, 0, 1.05, -.2, 1.5, .5, 2, .16);
        game.box(0x40565e, 0, 1.06, -.2, 1.52, .38, 1.8, .1);
        for (let s of [-1, 1]) for (let t of [-1, 1]) {
          let wh = game.cyl(0x2f3433, s * .78, .33, t * 1.15, .62, .22);
          wh.rotation.z = 1.5708;
        }
        game.box(0xfff3c4, 0, .6, 1.8, 1.2, .14, .02);
        game.box(0xd9453a, 0, .65, -1.8, 1.2, .12, .02);
      });
      g.position.set(x, 0, z);
      if (clear(x, z, .2)) game.block(x, z, 1.8, 3.7);else g.removeFromParent();
    }
    // rooftops, AC units and balcony plants on every residential tower (hidden with the tower by cull16)
    for (let t of game.towers16) {
      let h = t.h,
        k = Math.round(Math.abs(t.x * 7 + t.z * 3));
      let g = game.makeObj13(() => {
        game.box(0xe8e1cf, 0, h + .5, 2.75, 7.6, .5, .18);
        game.box(0xe8e1cf, 0, h + .5, -2.75, 7.6, .5, .18);
        for (let s of [-1, 1]) game.box(0xe8e1cf, s * 3.75, h + .5, 0, .18, .5, 5.6);
        if (k % 2) for (let j = 0; j < 3; j++) {
          game.box(0x2e4a6b, -1.9 + j * 1.25, h + .55, -1, 1.1, .06, 1.6, 0, .25);
          game.box(0xbfc8cc, -1.9 + j * 1.25, h + .35, -1, .08, .4, .08);
        } else {
          game.cyl(0xd8d4c8, 2, h + 1.1, -1.2, 1.3, 1.6);
          game.cyl(0x9aa3a3, 2, h + 1.95, -1.2, 1.36, .1);
          for (let s of [-1, 1]) game.cyl(0x7d8585, 2 + s * .45, h + .4, -1.2, .08, .6);
        }
        for (let j = 0; j < 2; j++) {
          game.box(0xcfd4d2, -2.4 + j * 1.1, h + .55, 1.4, .9, .6, .7, .04);
          game.cyl(0x8a959c, -2.4 + j * 1.1, h + .86, 1.4, .5, .02);
        }
        game.cyl(0x7d8585, 2.9, h + 1.4, 1.8, .04, 2.2);
        for (let j = 0; j < 3; j++) game.box(0x7d8585, 2.9, h + 1.7 + j * .3, 1.8, .5 - j * .12, .03, .03);
        let floors = Math.round((h - .6) / 1.6);
        for (let j = 0; j < floors; j++) {
          let y = 1.14 + j * 1.6;
          if ((j + k) % 2 === 0) {
            game.box(0xe6e8e4, 3.98, y - .25, 1.2, .4, .48, .7, .04);
            game.box(0x9aa3a3, 4.19, y - .25, 1.2, .01, .36, .5);
          }
          if ((j + k) % 3 === 1) {
            game.box(0xe6e8e4, -3.98, y - .25, -1.4, .4, .48, .7, .04);
            game.box(0x9aa3a3, -4.19, y - .25, -1.4, .01, .36, .5);
          }
          for (let s of [-1, 1]) if ((j + k + s) % 3 !== 0) {
            game.cyl(0xb4643f, s * 2.25 + .8, y - .33, 3.25, .26, .24);
            game.egg((j + s) % 2 ? 0x6aa04a : 0xf28b82, s * 2.25 + .8, y - .12, 3.25, .32, .28, .32);
          }
        }
      }, t.g);
      game.batch(g);
    }
    // neighbourhood flowerbeds and lawn trim around the shop street and the gate
    for (let x of [-104, -94.5, -85.5, -76.5, -67.5, -58.5, -46.5]) planter(x + 2.9, 26.2, 1.4);
    for (let [x, z] of [[-36, 13], [-30, 13], [-46, -12], [-58, 4], [-88, -4], [-118, -12], [-96, -46], [-60, -58]]) if (ok(x, z, 1)) planter(x, z, 2);
  }
  function unpack7(m, Ctor) {
    let s = atob(m),
      u = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
    return Ctor === Uint8Array ? u : new Ctor(u.buffer);
  }
  function carModel7(mi, paint) {
    let key = mi + ':' + paint;
    if (game.carGeo7[key]) return game.carGeo7[key];
    let m = game.CARS7.models[mi],
      w = game.CARS7.wheels[m.w],
      pal = game.CARS7.pal.map(h => new game.T.Color(parseInt(h, 16)));
    let bp = game.unpack7(m.p, Int16Array),
      bc = game.unpack7(m.c, Uint8Array),
      bi = game.unpack7(m.i, Uint16Array),
      wp = game.unpack7(w.p, Int16Array),
      wc = game.unpack7(w.c, Uint8Array),
      wi = game.unpack7(w.i, Uint16Array);
    let nb = bc.length,
      nw = wc.length,
      n = nb + nw * m.ws.length,
      pos = new Float32Array(n * 3),
      col = new Float32Array(n * 3),
      idx = [];
    // car paint = the dominant saturated colour family of the body (taxi and delivery keep their livery)
    let hsl = {},
      cnt = {};
    bc.forEach(c => {
      let h = hsl[c] ??= pal[c].getHSL({});
      if (h.s > .35 && h.l > .25 && h.l < .8) cnt[c] = (cnt[c] || 0) + 1;
    });
    let top = +Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0],
      ref = hsl[top],
      keep = ['taxi', 'delivery'].includes(m.name) || paint < 0,
      tint = new game.T.Color(game.paints7[Math.max(0, paint) % game.paints7.length]),
      tmp = new game.T.Color();
    let isPaint = c => {
      let h = hsl[c] ??= pal[c].getHSL({}),
        d = Math.abs(h.h - ref.h);
      d = Math.min(d, 1 - d);
      return d < .06 && h.s > .3;
    };
    let put = (i, c, isBody) => {
      let k = pal[c];
      if (isBody && !keep && ref && isPaint(c)) {
        let f = Math.max(.55, Math.min(1.35, (hsl[c].l || .5) / ref.l));
        tmp.copy(tint).multiplyScalar(f);
        k = tmp;
      }
      let gl = hsl[c] ??= pal[c].getHSL({});
      if (gl.l > .82 && gl.h > .5 && gl.h < .7 && gl.s > .3) {
        tmp.copy(pal[c]).multiplyScalar(.62);
        k = tmp;
      }
      col[i * 3] = k.r;
      col[i * 3 + 1] = k.g;
      col[i * 3 + 2] = k.b;
    };
    for (let i = 0; i < nb; i++) {
      pos[i * 3] = bp[i * 3] * m.s;
      pos[i * 3 + 1] = bp[i * 3 + 1] * m.s;
      pos[i * 3 + 2] = bp[i * 3 + 2] * m.s;
      put(i, bc[i], true);
    }
    for (let i = 0; i < bi.length; i++) idx.push(bi[i]);
    m.ws.forEach(([x, y, z, side], k) => {
      let o = nb + k * nw;
      for (let i = 0; i < nw; i++) {
        pos[(o + i) * 3] = wp[i * 3] * w.s * side + x;
        pos[(o + i) * 3 + 1] = wp[i * 3 + 1] * w.s + y;
        pos[(o + i) * 3 + 2] = wp[i * 3 + 2] * w.s + z;
        put(o + i, wc[i], false);
      }
      for (let i = 0; i < wi.length; i += 3) side > 0 ? idx.push(o + wi[i], o + wi[i + 1], o + wi[i + 2]) : idx.push(o + wi[i], o + wi[i + 2], o + wi[i + 1]);
    });
    let g = new game.BG7();
    g.setAttribute('position', new game.FA7(pos, 3));
    g.setAttribute('color', new game.FA7(col, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    g.computeBoundingSphere();
    return game.carGeo7[key] = g;
  }
  function car7(i, x, z, yaw, parent = game.world) {
    let o = new game.T.Mesh(game.carModel7(game.carKinds7[i % game.carKinds7.length], (i * 5 + 2) % game.paints7.length), game.carMat7);
    o.castShadow = o.receiveShadow = true;
    let g = new game.T.Group();
    g.add(o);
    o.scale.setScalar(1.15);
    g.position.set(x, .06, z);
    g.rotation.y = yaw;
    parent.add(g);
    return g;
  }
  Object.assign(game, {
    city7,
    unpack7,
    carModel7,
    car7
  });
}
