export function registerWorldShops(game) {
  function wheelPlaza(x,z) {
    const {box:b,cyl:c,egg:e,block}=game
    const red=0xd35f44, cream=0xffefc9, jade=0x32766d, brass=0xe7aa52
    // Keep the bridge landing and the west approach clear. The kiosk faces south.
    const k=x-16, t=z-3.2
    b(jade,k,1.16,t,3.15,2.25,2.2,.17)
    b(cream,k,1.72,t+1.09,2.63,1.12,.08)
    b(0x315058,k,1.73,t+1.15,2.39,.94,.07)
    b(brass,k,1.71,t+1.2,.075,1,.07)
    b(0xf2c27e,k,1.18,t+1.24,3.32,.13,.58,.045)
    b(red,k,2.43,t,3.6,.34,2.64,.13)
    for(let i=-4;i<=4;i++){
      const color=i%2?red:cream
      b(color,k+i*.39,2.36,t+1.45,.39,.12,.81).rotation.x=.32
      b(color,k+i*.39,2.14,t+1.8,.39,.21,.09,.044)
    }
    c(brass,k,2.65,t,.75,.18)
    const badge=game.hoop(cream,k,3.32,t,.68,.075)
    badge.rotation.x=0
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4, X=k+.68*Math.cos(a),Y=3.32+.68*Math.sin(a)
      game.twig(game.v(k,3.32,t),game.v(X,Y,t),.052,brass)
      e(i%2?red:jade,X,Y,t,.25,.25,.25)
    }
    e(brass,k,3.32,t,.34,.34,.34)
    block(k,t+.22,3.35,2.64)
    // The axle and safety barriers remain inaccessible outside a supervised ride.
    block(x,z,16.8,7.86)
    for(let i=0;i<17;i++){
      const X=x-16.75+i*.5
      b(i%2?0xe3bf8e:0xd9ae7a,X,.049,z,.49,.047,2.65)
      if(i%4===0)for(const s of [-1,1]){
        c(jade,X,.43,z+s*1.38,.14,.77)
        e(0xffdd8a,X,.89,z+s*1.38,.28,.32,.28)
        block(X,z+s*1.38,.25,.25)
      }
    }
    // Paired seating bays frame the clear sightline from the southern footbridge.
    for(const side of [-1,1]){
      const X=x-2+side*10, Z=z+15
      for(const s of [-1,1]){
        b(jade,X+s*.91,.31,Z,.12,.48,.66)
        b(jade,X+s*.91,.68,Z-.29,.09,.86,.08)
        const bx=X+s*2.12
        b(cream,bx,.35,Z,1.16,.58,1.02,.1)
        e(0x669655,bx,.7,Z,1.11,.56,.94)
        for(let j=-1;j<=1;j++)game.flower(bx+j*.31,.94,Z+j*.13,.86,j+2)
        block(bx,Z,1.15,1.02)
      }
      for(let j=0;j<3;j++)b(0xbb7546,X,.54,Z-.21+j*.21,2.42,.1,.19)
      b(0xcc8755,X,.94,Z-.31,2.42,.31,.09)
      block(X,Z,2.44,.73)
    }
  }
  function wheel19() {
    const x = 108,
      z = -58;
    wheelPlaza(x,z);
    game.box(0x648975, x, -.52, z, 18, 1.04, 8, .35);
    for (let k of [-1, 1]) for (let j of [-1, 1]) game.twig(game.v(x + 6 * k, 0, z + j * 2), game.v(x, 14, z), .54, 0xf9e5bd);
    let pivot = game.makeObj13(() => {}),
      cabins = [];
    pivot.position.set(x, 14, z);
    game.makeObj13(() => {
      for (let rad of [10.6, 11.3]) game.hoop(0xfce4b6, 0, 0, 0, rad, .16).rotation.x = 0;
      for (let i = 0; i < 16; i++) {
        let a = i * Math.PI / 8,
          u = Math.cos(a) * 11.3,
          b = Math.sin(a) * 11.3,
          c = [0xe96950, 0xffbc4c, 0x46a79b, 0x7096da][i % 4];
        game.twig(game.v(0, 0, 0), game.v(u, b, 0), .094, 0xffeee1);
        game.egg(0xffdc8c, u, b, .14, .42, .42, .42);
        let g = game.makeObj13(() => {
          game.cyl(c, 0, -2.13, 0, 2.16, .26);
          game.cyl(c, 0, -.36, 0, 2.2, .18);
          game.cyl(game.white, 0, -.15, 0, .12, .3);
          for (const side of [-1,1]) {
            game.cyl(game.white, side*.89, -1.23, 0, .07, 1.65);
            game.box(c,side*.88,-1.76,0,.1,.46,.95);
          }
          game.box(c,0,-1.56,-.72,1.36,.86,.12);
        }, pivot);
        g.position.set(u, b, 0);
        game.batch(g);
        cabins.push(g);
      }
      game.egg(0xf68f54, 0, 0, 0, 3, 3, 1.8);
    }, pivot);
    game.batch(pivot);
    game.wheelMotion(pivot, cabins);
    for (let j = 0; j < 8; j++) {
      let Z = -35 + j * 7;
      if (Math.abs(Z + 9) < 3 || Math.abs(Z - 10) < 2) continue;
      for (let i = 0; i < 10; i++) {
        let a = 6 + Math.sin(i * 2 + j) * .86,
          b = Z + i * .28;
        game.cyl(0x67945c, a, -.198, b, .74, .049);
        if (i % 3 === 0) for (let k = 0; k < 5; k++) game.egg(0xf6a5ae, a + .12 * Math.sin(k * 1.257), -.06, b + .12 * Math.cos(k * 1.257), .19, .21, .19);
      }
      game.cyl(0x5c5141, 4.68, 1.09, Z, .13, 2.22);
      game.egg(0xffda85, 4.68, 2.31, Z, .47, .63, .47);
    }
    for (let j = 0; j < 35; j++) game.box(0xbd9367, 6.25, .025, -21.4 + j * .15, 3.4, .11, .14);
    for (let Z of [-21.4, -16.3]) {
      for (let x of [5.1, 6.45, 7.8]) game.cyl(game.wood, x, .63, Z, .14, 1.27);
      game.box(0x865a42, 6.48, 1.27, Z, 3.17, .14, .15);
    }
    for (let k of [-1, 1]) {
      let g = game.makeObj13(() => {
        game.egg(0xf3e6bc, 0, 0, 0, 1.4, .64, 3.9);
        game.cyl(game.wood, 0, 1.66, 0, .086, 3.4);
        game.mesh(game.cap16, k < 0 ? 0xf69572 : 0x65b4bd, 0, 1.78, 0, .25, 3.1, 2.84, 0, .78);
      });
      game.motions.push(() => g.position.set(12 + 3 * k, .03 + .075 * Math.sin(game.clock * 2), (k < 0 ? -12 : 10) + 4 * Math.sin(game.clock * .15)));
    }
  }
  function build19() {
    game.world19 = {};
    game.wheel19();
    let P = game.world19;
    // Villa with a removable roof and a ground-floor living room.
    let x = -101,
      z = 8;
    game.box(0xf7d9ad, x, .025, z, 8.6, .12, 6.9);
    game.box(0xf7ead7, x, 2, z - 3.4, 8.6, 4, .22);
    for (let k of [-1, 1]) {
      game.box(0xf5e0c3, x + k * 4.2, 1.85, z, .19, 3.7, 6.9);
      game.box(0x74a9ae, x + 2.1 * k, 2.3, z - 3.24, 2.47, 1.76, .18);
      game.box(0xfff4dc, x + 2.1 * k, 2.3, z - 3.1, .12, 1.8, .18);
      game.block(x + k * 4.2, z, .2, 6.9);
    }
    game.block(x, z - 3.4, 8.6, .22);
    game.box(0x89b6a2, x - 2, .53, z - 1.9, 2.7, .82, 1.15, .17);
    game.box(0x649787, x - 2, .95, z - 2.47, 2.7, 1.18, .36, .15);
    game.cyl(0xeec796, x, .117, z + .47, 4, .043, 2.88);
    game.cyl(0xbc674a, x + 2.62, .28, z - 1.65, 1.82, .39);
    game.cyl(game.cream, x + 2.62, .49, z - 1.65, 1.55, .12);
    game.block(x-2,z-1.91,2.67,1.19)
    game.block(x+2.62,z-1.65,1.64,1.64)
    for(const s of [-1,1]){
      game.box(0xfcd590,x-2+s*.88,1.19,z-2,.64,.55,.35,.12,s*.11)
      for(const j of [-1,1])game.box(0xd28356,x+2.1*s+j*1.21,2.24,z-2.97,.38,2.12,.17,.07)
    }
    game.box(0x774729,x+3.58,.67,z+.84,.79,1.32,2.24)
    for(let i=0;i<8;i++)game.box([0xa7492c,0xffce73,0x3f8471][i%3],x+3.48,1.59,z+.02+i*.226,.44,.58,.18)
    game.block(x+3.58,z+.84,.79,2.24)
    game.plant(x-3.44,.11,z+1.81,1.21,true)
    game.block(x-3.44,z+1.81,.73,.73)
    game.villa20(x, z);
    let scoot = P.scoot = game.makeObj13(() => {
      for (let k of [-1, 1]) {
        let w = game.hoop(game.dark, 0, .36, k * .76, .26, .085);
        w.rotation.set(0, 1.57, 0);
        game.egg(game.cream, 0, .36, k * .76, .23, .35, .35);
      }
      game.box(0x59b8ae, 0, .57, 0, .69, .28, 1.92, .1);
      game.box(0x398878, 0, .8, -.39, .73, .54, 1.07, .13);
      game.box(game.wood, 0, 1.12, -.4, .77, .17, 1.21, .07);
      game.box(0x83d4c0, 0, 1, .72, .69, .95, .28, .11);
      game.egg(0xffed9c, 0, 1.34, .91, .38, .38, .2);
      game.twig(game.v(-.55, 1.43, .71), game.v(.55, 1.43, .71), .092, game.dark);
      game.box(0xdfab64, 0, 1.13, 1.28, .95, .58, .87, .08);
      game.box(0xdfab64, 0, 1.1, -1.23, 1.06, .47, .86, .06);
    });
    game.batch(scoot);
    game.block(-94.2, 13.05, 3.3, .95);
    let swing = P.swing = game.makeObj13(() => {
      for (let k of [-1, 1]) game.cyl(0x966039, k * .73, -1.4, 0, .06, 2.8);
      game.box(0xee9360, 0, -2.8, 0, 1.72, .17, 1.32, .06);
      game.box(0xf9b766, 0, -2.38, -.58, 1.72, .84, .13);
    });
    swing.position.set(-56, 3.6, -26);
    for (let k of [-1, 1]) for (let j of [-1, 1]) game.twig(game.v(-56 + k * 1.39, 0, -26 + j * 1.2), game.v(-56 + k * 1.39, 3.66, -26), .17, game.teal);
    game.box(game.teal, -56, 3.62, -26, 3.34, .21, .21);
    game.targets.push([swing, -56, -25, () => game.quick13('swing19')]);
    game.motions.push(() => {
      if (game.E13.props?.id !== 'swing19') swing.rotation.x = .055 * Math.sin(game.clock * 1.8);
    });
    for (let [id, title, c, north, w, i] of [['store19', '桃桃宠物店', 0xe49657, false, 8, 3], ['sell19', '小王鲜鱼铺', 0x338695, false, 8, 0], ['vet19', '北岸宠物医院', 0x309c8d, true, 16, 1], ['bath19', '泡泡宠物美容', 0xb37298, true, 11, 3]]) {
      let [,,, a, b] = game.special19[id],
        k = north ? 1 : -1,
        h = id === 'vet19' ? 10 : 4.8,
        Z = b - 4.7 * k;
      game.box(0xe8ddc2, a, .01, b - k * 2, w + .54, .14, 9);
      game.box(0xf9f0dc, a, h / 2, Z, w, h, 5);
      game.block(a, Z, w, 5);
      game.box(c, a, h + .1, Z, w + .46, .32, 5.32);
      for (let j = 0; j < Math.floor(w / 2); j++) {
        for (let y = 1.6; y < h; y += 3.2) game.pane20(game.box(0x77a6ac, a - w / 2 + 1 + j * 2, y, Z + k * 2.55, 1.77, 2.11, .12), -a, Math.floor(y), j);
      }
      game.box(c, a, 3.43, b - 1.87 * k, w, .96, .48);
      if (id === 'vet19') {
        game.box(game.white, a, 7.34, Z + 2.7, 4.5, 4.55, .2);
        game.box(c, a, 7.34, Z + 2.88, 3.37, .91, .16);
        game.box(c, a, 7.34, Z + 2.88, .91, 3.37, .16);
      } else for (let j = -3; j <= 3; j++) game.box(j % 2 ? c : game.cream, a + j, 2.79, b - k * 1.57, 1, .16, 1.48);
      if(!game.shops7[id])game.label17(title, a, 3.49, b - 1.5 * k, 6);
      if (north) {
        let o = P[id] = game.resident15(i, .92, {
          ef9266: 0xe2faf8,
          '648ca7': c,
          e78795: c
        });
        o.position.set(a - .72, .09, b - 1.17 * k);
        o.rotation.y = north ? .55 : 2.63;
        game.motions.push(() => {
          o.visible = game.wide11 || o.position.distanceToSquared(game.cat.position) < 600;
        });
        let fn = id === 'vet19' || id === 'bath19' ? ()=>game.openCare8(id==='vet19'?'clinic':'spa') : () => game.quick13(id);
        game.targets.push([o, a, b, fn]);
      } else P[id] = null;
      if (north) {
        game.box(0x466e76, a, 1.36, b - 2.06, 2.42, 2.67, .19);
        game.box(0x9ed5d6, a, 1.58, b - 1.95, 2.1, 2.12, .06);
        game.box(game.cream, a, 1.38, b - 1.88, .1, 2.74, .09);
        game.box(c, a, 2.86, b - 1.68, 3.5, .24, 1.58);
        game.box(c, a, .093, b - .94, 2.2, .04, 1.16);
      }
      if (!north) for (let s of [-1, 1]) {
        // window displays either side of the walk-in door
        let X = a + s * 2.45;
        game.box(0x77a6ac, X, 1.45, 30.66, 2.4, 1.9, .06);
        game.box(game.cream, X, 1.45, 30.62, .06, 1.9, .05);
        game.box(game.wood, X, .32, 30.38, 2.6, .64, .5, .04);
        game.box(game.cream, X, .66, 30.38, 2.7, .06, .56);
        game.block(X, 30.38, 2.6, .5);
        for (let j = 0; j < 4; j++) {
          let A = X - .9 + j * .6;
          if (id === 'store19') {
            game.cyl(j % 2 ? 0xf49a50 : game.teal, A, .9, 30.36, .36, .4);
            game.cyl(game.cream, A, 1.11, 30.36, .37, .05);
          } else {
            game.egg(0x83bbbe, A, .82, 30.36, .3, .18, .62);
            game.egg(game.dark, A + .1, .88, 30.17, .06, .07, .07);
          }
        }
        game.cyl(0x6f7b72, X + s * 1.3, .35, 29.8, .5, .7);
        for (let j = 0; j < 5; j++) game.egg(j % 2 ? 0x5f9a5a : 0x7fb36e, X + s * 1.3 + .15 * Math.sin(j * 1.3), .82 + .06 * j, 29.8 + .15 * Math.cos(j * 1.3), .36, .34, .36);
      }
    }
    for (let [i, id, c] of [[0, 'post19', 0x275e97], [1, 'food19', 0xf3b742]]) {
      let o = P[id] = game.resident15(i, i ? .89 : 1.03, {
        '648ca7': c,
        ef9266: c,
        '673f34': 0x342e24
      });
      game.makeObj13(() => {
        game.egg(c, 0, 2.24, 0, 1.13, .59, 1.04);
        game.box(c, 0, 2.16, .45, .88, .083, .55, .04);
        game.box(c, 0, 1.2, -.52, 1.03, .98, .67, .09);
        game.box(game.white, 0, 1.19, -.87, 1, .14, .03);
        game.box(game.white, 0, 1.01, .35, .74, .087, .12);
      }, o);
      let target = [o, -21, 15, () => game.quick13(id)];
      game.targets.push(target);
      game.motions.push(() => {
        if (game.E13.props?.id === id) {
          o.visible = true;
          return;
        }
        if(o.position.x!==0&&game.homeward8(o,i,i?9:10,target))return
        o.visible = (game.wide11 || o.position.distanceToSquared(game.cat.position) < 650);
        let t = game.clock * .24 + i * 3.14,
          d = Math.cos(t);
        o.position.set(-24 + 6 * Math.sin(t), .09, 14.65 + i * 2.68);
        o.rotation.y = d > 0 ? 1.57 : -1.57;
        game.stride14(o, i, game.clock * 7, .46);
        target[1] = o.position.x;
        target[2] = o.position.z + .47;
      });
    }
  }
  function motor19(a, b, u) {
    let {
        scoot
      } = game.world19,
      {
        o,
        shiba
      } = game.cast17.lin;
    let t = u * 2 * Math.PI,
      dir = Math.atan2(7.4 * Math.cos(t), 1.12 * Math.sin(t));
    let x = a + 7.4 * Math.sin(t),
      z = b + 1.12 * (1 - Math.cos(t));
    scoot.position.set(x, .08, z);
    scoot.rotation.y = dir;
    o.position.set(x, .64, z);
    o.rotation.y = dir;
    shiba.position.set(x + Math.sin(dir) * 1.24, 1.25, z + Math.cos(dir) * 1.24);
    shiba.rotation.y = dir;
    for (let n of ['RLeg4', 'LLeg4', 'Right4', 'Left4']) o.getObjectByName(n).rotation.x = -1.36;
    return [x - Math.sin(dir) * 1.25, z - Math.cos(dir) * 1.25, dir];
  }
  Object.assign(game, {
    wheel19,
    build19,
    motor19
  });
}
