export function registerCoreBounds(game) {
  // Door extension only on the street side. Furniture uses game.blocks separately.
  function insideShop(x, z) {
    if(game.visiting())return Math.abs(x)<6.55&&z> -5.62&&z<4.1||Math.abs(x)<1&&z>=4.1&&z<5.34
    if(game.shop7==='park'&&game.parkInside12)return game.parkInside12(x,z)
    if(game.shop7==='mall'||game.shop7==='park')return Math.abs(x)<17.7&&z>-20.7&&z<4.1||Math.abs(x)<1.35&&z>=4.1&&z<5.35
    return (Math.abs(x) < 5.62 && z > -4.05 && z < 4.1) ||
      (Math.abs(x) < .78 && z >= 4.1 && z < 5.4);
  }
  function allowed13(x, z) {
    // Sidewalks, courts, house garden, public road junctions. Boundary prevents walking into lake and outside compound.
    if(z<=-38||x>10&&z< -25){
      if(x>=0&&game.onCauseway11(x,z))return true
      if(x>=-14&&x<.4&&[-44,-64,-84].some(road=>Math.abs(z-road)<1.23))return true
      if(x>=11.3&&x<12.8&&Math.abs(z+74)<1.5)return true
    }
    if (x >= 4.5 && x < 7.66 && z > -21.12 && z < -16.6) return true;
    if (x >= -95 && x <= -58 && z > -92.2 && z < -85) return true;
    if (x >= -103 && x <= -21 && z >= 27.1 && z <= 30.4 || x >= -78 && x <= -74 && z >= 17 && z <= 28) return true;
    if (x <= -127 && x >= -141.45 && Math.abs(z + 36) < 1.52 || x <= -139.1 && x >= -141.44 && Math.abs(z + 36) < 9) return true;
    if (x <= -132 || x >= 4.82 || z <= -89 || z >= 20) return false;
    if (z < -38.5 && x < -1.2 || x < -48.2 && z < 18.5 || z >= 14.35 && z <= 18.3 && x <= -39 || x < -28 && z >= -30.95 && z <= -27.15 || x < -10 && x > -15.4 && z <= -34 || x < -74 && x > -78 && z > 17) return true;
    const rect = (a, b, c, d) => x >= a && x <= b && z >= c && z <= d;
    return rect(.16, 4.79, -38.4, 19.3) || rect(-15.5, -10.5, -37, 19.6) || rect(-15.5, .4, -2.4, 2.4) || [-12, -24, -34].some(k => rect(-15.5, .4, k - 2.2, k + 2.2)) || rect(-40.8, -10.5, 14.1, 18.5) || rect(-27.7, -16.42, 10.72, 14.5) || rect(-24.0, -20.0, 12.7, 16.8) || rect(-11.4, 0, 9.4, 15.8) || rect(-13, -.1, 1.8, 10.8) || rect(-27, -17, -17.0, -6) || rect(-30.3, -17, -30.0, -20) || rect(-18.0, -10.5, -15.8, -10.0) || rect(-17.8, -10.5, -26.8, -23.4) || rect(-17.8, -10.5, -13, -10.3) || rect(-11.5, -2.2, -22.4, -13.6) || rect(-11.5, -2.2, -33.4, -24.6);
  }
  Object.assign(game, {
    allowed13, insideShop
  });
}
