export function registerWorldDistrict(game) {
  function district16(road) {
    game.towers16 = [];
    game.grid16 = null;
    const tree=game.inkTree
    for (let [x, z, X, Z] of game.streets16) {
      let dx = X - x,
        dz = Z - z,
        len = Math.hypot(dx, dz);
      road((x + X) / 2, (z + Z) / 2, Math.abs(dx) + 3.8, Math.abs(dz) + 3.8);
      for (let j = 3; j < len - 1; j += 3.25) {
        let a = x + dx * j / len,
          b = z + dz * j / len;
        game.box(0xffefc2, a, .072, b, dx ? 1.35 : .09, .012, dx ? .09 : 1.35);
        if (j % 13 === 3 && len > 20) {
          let l = a + (dx ? 0 : 2.62),
            k = b + (dx ? 2.62 : 0);
          if (k < 14 && k > -85 && l < -15 && !(l > -106.4 && l < -95.6 && k > 3.6)) {
            tree(l, k);
            game.block(l, k, .32, .32);
          }
        }
      }
    }
    // Extend the neighborhood beyond the playable edges.
    road(-66, 24, 147, 6);
    road(-136, -35, 6, 125);
    road(-66, -94, 140, 6);
    for (let j = 0; j < 34; j++) {
      let x = -131 + j * 4;
      game.box(0xffefba, x, .082, 24, 2, .013, .12);
      if (x < -95 || x > -58) tree(x, -91, 3 + j % 3);
      if (j % 3 !== 0 && (x < -104 || x > -20)) tree(x, 28, 4);
    }
    for (let i = 0; i < 14; i++) {
      let x = -131 + i * 10,
        h = 8 + i * 11 % 16;
      game.box(0xbebfb5, x, h / 2, -104, 8, h, 6);
      game.box(0x879c9c, x, h + .25, -104, 7, .5, 5);
      for (let k = 1; k < h; k += 2) for (let v of [-1, 0, 1]) game.pane20(game.box(0x7c9092, x + v * 2.25, k, -100.94, 2.05, .72, .1), i, k, v + 4);
    }
    for (let [num, x, z, n] of game.homes16) {
      if (num === 24) continue;
      let prev = game.holder,
        g = game.holder = game.group(game.world),
        h = 1.6 * n + .6,
        w = 7.4,
        round = num % 2 === 0;
      g.position.set(x, 0, z);
      let stone = [0xf3cd99, 0xffedc5, 0xe2dbc2][num % 3],
        glass = [0x347783, 0x4b90a1, 0x609f9c][num % 3];
      game.box(stone, 0, h / 2, 0, w, h, 5.5);
      game.box(0xf4edda, 0, h + .13, 0, w + .22, .26, 5.7);
      game.box(0xae7353, 0, h / 2 + .48, .1, 1.66, h + .96, 5.86);
      game.box(0xf4edda, 0, h + 1, 0, 1.86, .13, 6.1);
      for (let j = 0; j < n; j++) {
        let y = 1.14 + j * 1.6,
          col = glass;
        game.box(0x536365, 0, y, 3.07, .46, 1.02, .06);
        for (let r = -1; r < 2; r++) game.pane20(game.box(col, r * 2.29, y, -2.79, 2.07, .88, .12), num, j, r + 8);
        for (let k of [-1, 1]) {
          let a = 2.25 * k;
          game.pane20(game.box(col, a, y, 2.99, 2.65, 1.18, .69), num, j, k + 2);
          game.box(0xf6eedc, a, y - .57, 3, 2.84, .17, .87);
          game.box(0xe3e1d5, a, y, 3.36, .06, 1.05, .055);
          game.box(0x364f58, a, y + .2, 3.36, 2.7, .06, .05);
          game.pane20(game.box(glass, k * 3.74, y, -.25, .09, .94, 2.24), num, j, k + 5);
          if (round) {
            game.pane20(game.mesh(game.drum16, col, k * 3.54, y, 3, .83, 1.15, .82), num, j, k + 2);
            game.mesh(game.drum16, 0xfaf4e3, k * 3.54, y - .57, 3, .9, .18, .91);
          }
        }
      }
      const roof=[0x445c76,0xa55239,0x3f756e,0x754f50][num%4]
      for(const k of [-1,1]){
        game.box(roof,k*1.95,h+.63,0,4.28,.22,6.32,0,-k*.26)
        game.box(0x684638,k*3.94,h+.04,0,.14,.22,6.38)
        for(let u=0;u<n;u+=2){
          game.box(0xab6345,k*2.27,1+u*1.6,3.51,1.6,.26,.25)
          for(let t=-2;t<=2;t++)game.egg(t%2?0x448446:[0xe6504a,0xfab252,0xfff4c1][num%3],k*2.27+t*.28,1.18+u*1.6,3.53,.31,.29,.32)
        }
      }
      game.box(0x486368, 0, .81, 3.13, 1.22, 1.62, .17);
      game.box(0x635d54, 0, 1.8, 3.56, 2.74, .19, 1.48);
      game.box(0xd4c8b2, 0, .1, 3.63, 2.7, .2, 1.24);
      game.batch(g);
      game.holder = prev;
      game.block(x, z, 8, 7);
      game.targets.push([g,x,z+4.93,()=>game.neighborMenu(num)])
      game.towers16.push({
        g,
        x,
        z,
        h
      });
      for (let s of [-1, 1]) {
        game.box(0x537955, x + s * 2.84, .35, z + 4.1, 2.48, .66, .78);
        tree(x + s * 3.5, z - 3.6, 2.9 + game.rand());
        game.block(x + s * 3.5, z - 3.6, .4, .4);
      }
    }
    function portal(x, z, yaw) {
      let prev = game.holder,
        g = game.holder = game.group(game.world);
      g.position.set(x, 0, z);
      g.rotation.y = yaw;
      if(z===19)game.motions.push(()=>g.visible=!(Math.abs(game.cat.position.x+76)<8&&game.cat.position.z>9.5&&game.cat.position.z<29))
      game.box(0x564f46, 0, 4.08, 0, 12, .4, 3.7);
      game.box(0xd1bfa5, 0, 4.29, 0, 12.24, .1, 3.86);
      for (let k of [-1, 1]) {
        game.box(0x534a41, k * 4.6, 2, 0, 2.3, 4, 3);
        for (let i = 0; i < 12; i++) game.box(0xa4957f, k * 4.6 - 1.1 + i * .2, 2, 1.52, .065, 4, .08);
        game.box(0xfee9ae, k * 3.47, 1.98, 1.53, .08, 3.96, .09);
        game.cyl(0x8f562e, k * 1.48, 3.56, .73, .044, .74);
        game.egg(0xd2392f, k * 1.48, 3.14, .73, 1.37, .98, 1.05);
        game.cyl(0xf4b850, k * 1.48, 2.53, .73, .11, .42);
        game.block(x + (yaw ? 0 : k * 4.6), z + (yaw ? k * 4.6 : 0), yaw ? 3 : 2.3, yaw ? 2.3 : 3);
      }
      game.box(0x86a3a2, 4.6, 1.87, 1.62, 1.82, 1.25, .12);
      game.box(0x403f38, 4.6, 1.16, 1.72, 2.06, .13, .34);
      for (let j = 0; j < 9; j++) game.box(0xf1ecd8, -2.56 + j * .64, .08, 2.5, .31, .026, 1.25);
      game.batch(g);
      game.holder = prev;
    }
    portal(-76, 19, 0);
    portal(-130, -36, Math.PI / 2);
    for (let [x, z] of [[-101, -62], [-81, -62], [-46, -70], [-70, -60], [-116, -39], [-95, -22], [-89, 12], [-30, -66], [-26, -80], [-57, -45], [-74, -74], [-49, -34], [-40, -45]]) {
      for (let i = 0; i < 4; i++) {
        let a = x + i * 1.7,
          b = z + Math.cos(i) * .38;
        game.egg(i % 2 ? 0x608353 : 0x85a868, a, .53, b, 2.08, 1.16, 1.52);
        if (i === 1) {
          tree(a, b, 4);
          game.block(a, b, .36, .36);
        }
      }
    }
    for (let [x, z] of [[-104, -34], [-78, -15.2], [-119, 2.6], [-47, -55], [-33, -85], [-67, -85], [-15, -70], [-58, -65.9]]) {
      game.car7(Math.round(x * 7 + z * 3) & 255, x, z, (x + z) % 2 ? 0 : Math.PI);
      game.block(x, z, 1.75, 3.16);
    }
    // Children's park with twin towers, bridge, ladder and curved chute.
    game.box(0x77b5aa, -63, .017, -30, 18, .12, 14, .32);
    game.cyl(0xf2c891, -63, .091, -30, 12, .052, 11);
    for (let k of [-1, 1]) {
      let x = -63 + k * 2.35;
      for (let a of [-1, 1]) for (let b of [-1, 1]) game.cyl(0x396357, x + a * .97, 1.78, -31 + b * .97, .15, 3.56);
      game.box(0xc07b48, x, 1.88, -31, 2.22, .2, 2.22);
      game.mesh(game.cap16, k === 1 ? 0x398dce : 0xf8b236, x, 4, -31, 3.6, 1.56, 3.6, 0, .785);
      game.cyl(0x69795a, x, 4.93, -31, .07, .68);
      game.egg(0x5caa71, x + .34, 5.16, -31, .98, .18, .45, .44);
    }
    game.box(0x8b6549, -63, 1.83, -31, 3, .16, 1.65);
    for (let j = 0; j < 10; j++) for (let k of [-1, 1]) game.cyl(0x238470, -64.41 + j * .31, 2.34, -31 + k * .81, .085, 1);
    for (let j = 0; j < 8; j++) game.box(0x46816f, -60.65, 1.78 - j * .22, -29.81 + j * .3, 1.56, .22, .33);
    for (let j = 0; j < 21; j++) {
      let f = j / 20,
        x = -65.35 + 1.68 * (1 - Math.cos(f * 2.5)),
        z = -29.96 + 4.35 * f,
        y = .23 + .85 * (1 + Math.cos(f * Math.PI)),
        yaw = Math.atan(.97 * Math.sin(f * 2.5));
      game.box(0xe84b45, x, y, z, 1.15, .19, .49, 0, 0, yaw);
      for (let k of [-1, 1]) game.box(0xc63741, x + .56 * k * Math.cos(yaw), y + .18, z - .56 * k * Math.sin(yaw), .13, .46, .46, 0, 0, yaw);
    }
    game.block(-63, -29, 7.5, 7.4);
    for (let j = 0; j < 9; j++) {
      tree(-71, -37 + j * 1.85, 3 + j % 3 * .48);
      game.block(-71, -37 + j * 1.85, .32, .32);
      game.box(0x85505e, -70.2, .39, -37 + j * 1.85, .83, .72, 1.86);
    }
    for (let j = 0; j < 40; j++) {
      let x = -73 + j * .55,
        z = -8.6 + 2.66 * Math.sin(j * .16);
      game.box(0xffdda3, x, .019, z, .85, .095, 2.44, 0, 0, -Math.atan(.77 * Math.cos(j * .16)));
      if (j % 5 === 2) {
        tree(x, z - 3.8);
        game.block(x, z - 3.8, .37, .37);
      }
    }
    for (let x of [-68, -57]) {
      game.box(0xaf7048, x, .51, -3, 2.4, .16, .69);
      game.box(0xaf7048, x, .9, -2.68, 2.4, .68, .1);
      for (let k of [-1, 1]) game.box(0x505d56, x + k, .25, -3, .15, .5, .5);
      game.block(x, -3, 2.4, .68);
    }
  }
  Object.assign(game, {
    district16
  });
  return function initialize() {
    game.drum16 = new game.T.CylinderGeometry(.5,.5,1,window.lionSoft?10:24);
    game.cap16 = new game.T.CylinderGeometry(.04, .5, 1, 4);
  };
}
