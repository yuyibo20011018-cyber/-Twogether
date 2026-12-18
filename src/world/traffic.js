export function registerWorldTraffic(game) {
  function traffic17() {
    function auto(i, x, z, yaw) {
      return game.car7(i, x, z, yaw);
    }
    let i = 0;
    for (let [x, z] of [[-101, -84], [-96, -84], [-88, -84], [-117, -15], [-112.6, -15], [-95, -15], [-69, -67], [-63, -67], [-69, 13], [-59, 13], [-114.6, 3.6], [-116, 27.8], [-107, 27.8], [-48, 27.8]]) {
      let g = z===27.8&&(x===-48||x===-107)?game.roadster8(x,z,Math.PI/2,x===-48?'shop':'cat'):auto(i++, x, z, 1.57);
      game.block(x, z, 3.28, 1.63);
    }
    let loops = [
    // Lanes checked against every collision box: they skirt the villa, street trees and parked cars.
    [[-126.4, -86], [-75.9, -86], [-75.9, -42], [-126.4, -42]], [[-108.8, -17.6], [-75.9, -17.6], [-75.9, 15], [-108.8, 15]], [[-49.4, -87.4], [-12.6, -87.4], [-12.6, -42], [-49.4, -42]], [[-135, -90], [-135, 23], [-4, 23], [-4, 25], [-137, 25], [-137, -90]]];
    for (let [k, path] of loops.entries()) {
      let convoy = [],
        n = k === 3 ? 5 : 3;
      for (let j = 0; j < n; j++) {
        let a = Math.floor(j * path.length / n),
          b = (a + 1) % path.length,
          g = j===0?game.roadster8(0,0,0):auto(i++, 0, 0, 0);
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
