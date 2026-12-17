export function registerWorldTraffic(game) {
  function traffic17() {
    function auto(i, x, z, yaw) {
      let c = [0xb4533f, 0x357884, 0xe8decc, 0x465771, 0xa1b2b7, 0xd29941][i % 6];
      let g = game.makeObj13(() => {
        game.box(c, 0, .57, 0, 1.56, .71, 3.21, .18);
        game.box(0x446075, 0, 1.09, -.12, 1.4, .67, 1.94, .16);
        game.box(c, 0, 1.43, -.14, 1.32, .1, 1.65, .04);
        for (let k of [-1, 1]) {
          game.box(c, k * .7, 1.1, -.14, .06, .65, .09);
          game.box(0xffedaa, .51 * k, .65, 1.59, .39, .21, .08);
          game.box(0xcb3422, .5 * k, .67, -1.59, .41, .18, .08);
          for (let j of [-1, 1]) {
            game.cyl(0x32393c, k * .76, .4, j * 1.04, .66, .22).rotation.z = 1.57;
            game.cyl(0xa9acab, k * .88, .4, j * 1.04, .34, .03).rotation.z = 1.57;
          }
        }
      });
      g.position.set(x, .06, z);
      g.rotation.y = yaw;
      game.batch(g);
      return g;
    }
    let i = 0;
    for (let [x, z] of [[-101, -84], [-96, -84], [-88, -84], [-116, -15], [-110, -15], [-95, -15], [-69, -67], [-63, -67], [-57, -67], [-69, 13], [-59, 13], [-114, 4], [-109, 4], [-116, 27.8], [-107, 27.8], [-48, 27.8]]) {
      let g = auto(i++, x, z, 1.57);
      game.block(x, z, 3.28, 1.63);
    }
    let loops = [[[-125, -86], [-77, -86], [-77, -42], [-125, -42]], [[-105, -17], [-77, -17], [-77, 15], [-105, 15]], [[-48, -86], [-14, -86], [-14, -42], [-48, -42]], [[-135, -90], [-135, 23], [-4, 23], [-4, 25], [-137, 25], [-137, -90]]];
    for (let [k, path] of loops.entries()) {
      let convoy = [],
        n = k === 3 ? 5 : 3;
      for (let j = 0; j < n; j++) {
        let a = Math.floor(j * path.length / n),
          b = (a + 1) % path.length,
          g = auto(i++, 0, 0, 0);
        let pt = idx => game.v(path[idx][0], .06, path[idx][1]);
        convoy.push(g);
        g.position.lerpVectors(pt(a), pt(b), j * path.length / n - a);
        let last = game.clock;
        game.motions.push(() => {
          let dt = Math.min(.15, game.clock - last);
          last = game.clock;
          let dest = pt(b),
            dir = dest.clone().sub(g.position),
            len = dir.length();
          dir.normalize();
          let rel = game.cat.position.clone().sub(g.position),
            ahead = rel.dot(dir);
          g.visible = game.wide11 || rel.lengthSq() < 1600;
          if (convoy.some(car => {
            if (car === g) return false;
            let x = car.position.x - g.position.x,
              z = car.position.z - g.position.z;
            return x * x + z * z < 16 && x * dir.x + z * dir.z > 0 && Math.abs(x * dir.z - z * dir.x) < 1.62;
          })) return;
          if (ahead > 0 && ahead < 4.2 && Math.abs(dir.z * rel.x - dir.x * rel.z) < 1.27) return;
          if (len < .12) {
            b = (b + 1) % path.length;
            return;
          }
          g.rotation.y = Math.atan2(dir.x, dir.z);
          g.position.addScaledVector(dir, Math.min(len, dt * (k === 3 ? 5.5 : 3.45)));
        });
      }
    }
  }
  Object.assign(game, {
    traffic17
  });
}
