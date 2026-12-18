export function registerActivitiesBasketball(game) {
  function hoops15(z, w, idx) {
    let kids = idx ? [[3, .81, '小禾', {
      e78795: 0x476cb6,
      b65f76: 0x243760,
      '804936': 0x30221f
    }], [2, .72, '阿哲', {
      efb63f: 0xc7613a,
      '378d87': 0xf6f0ce,
      '31847c': 0xb44635,
      '397886': 0x463b54
    }]] : [[2, .86, '阿南', {
      efb63f: 0x398873,
      '378d87': 0x234574,
      '31847c': 0x2e6293,
      '397886': 0x223556
    }], [3, .75, '小桃', {
      e78795: 0xf49a4e,
      b65f76: 0x774351,
      '804936': 0x90512e
    }]];
    let players = kids.map(([i, h, n, c], j) => {
      let o = game.resident15(i, h, c);
      game.targets.push([o, -7 + j * 2, z + 2.15, () => game.encounter12(n, 'player')]);
      return o;
    });
    let ball = game.makeObj13(() => {
      game.egg(0xe6742f, 0, 0, 0, .4, .4, .4);
      for (let j = 0; j < 3; j++) {
        let ring = game.hoop(0x603b2c, 0, 0, 0, .199, .009);
        ring.rotation.set(j === 0 ? 1.57 : 0, j === 1 ? 1.57 : 0, 0);
      }
    });
    let hoopX = -7 + w / 2 - 1.15;
    game.motions.push(() => {
      if(players[0].position.x!==0){
        const going=players.map((o,j)=>game.homeward8(o,kids[j][0],[[41,34],[17,42]][idx][j]))
        ball.visible=!going.some(Boolean)
      }
      if(!ball.visible)return
      let t = (game.clock + idx * 3.25) % 9;
      let A = players[0],
        B = players[1],
        go = game.T.MathUtils.smoothstep(t, 0, 2.7),
        reset = game.T.MathUtils.smoothstep(t, 7.38, 9);
      let lift = t > 4 && t < 5.2 ? Math.sin((t - 4) * Math.PI / 1.2) : 0;
      A.position.set(-9.25 + 2.44 * (go - reset), .16, z + 1.4 - 1.34 * (go - reset));
      B.position.set(-6.02 + 1.76 * (game.T.MathUtils.smoothstep(t, 5, 6.45) - reset), .16 + .42 * lift, z - 1.53 + 1.55 * (game.T.MathUtils.smoothstep(t, 5, 6.45) - reset));
      let pts = players.map((o, j) => {
        let i = kids[j][0],
          aim = j ? t < 3.46 || t > 6.8 ? A.position : game.v(hoopX, 0, z) : B.position;
        o.rotation.y = Math.atan2(aim.x - o.position.x, aim.z - o.position.z);
        let arm = o.getObjectByName('Right' + i),
          other = o.getObjectByName('Left' + i);
        game.stride14(o, i, game.clock * 11, (j ? t > 5 && t < 6.45 || t > 7.38 : t < 2.7 || t > 7.38) ? .52 : 0);
        arm.rotation.x = j ? -1.27 - 1.23 * game.T.MathUtils.smoothstep(t, 3.8, 4.56) + 1.5 * game.T.MathUtils.smoothstep(t, 4.9, 5.6) : t < 2.7 ? -.71 - .44 * Math.cos(t * Math.PI * 8 / 2.7) : -1.41;
        other.rotation.x = j && t > 3.6 && t < 5.37 ? arm.rotation.x : -.53;
        return arm.localToWorld(game.v(.11, -.51, .1));
      });
      let [a, b] = pts,
        P = ball.position,
        rim = game.v(hoopX, 2.23, z);
      if (t < 2.7) {
        P.copy(a);
        P.y = .36 + (a.y - .36) * Math.abs(Math.cos(t * Math.PI * 4 / 2.7));
      } else if (t < 3.65) {
        let f = (t - 2.7) / .95;
        P.copy(a).lerp(b, f);
        P.y += .39 * Math.sin(Math.PI * f);
      } else if (t < 4.58) P.copy(b);else if (t < 5.85) {
        let f = (t - 4.58) / 1.27;
        P.copy(b).lerp(rim, f);
        P.y += 1.31 * Math.sin(Math.PI * f);
      } else if (t < 6.31) P.copy(rim).lerp(game.v(hoopX, .36, z), (t - 5.85) / .46);else if (t < 6.99) {
        let f = (t - 6.31) / .68;
        P.set(hoopX, .36, z).lerp(b, f);
        P.y += .48 * Math.sin(Math.PI * f);
      } else if (t < 7.91) {
        let f = (t - 6.99) / .92;
        P.copy(b).lerp(a, f);
        P.y += .61 * Math.sin(Math.PI * f);
      } else P.copy(a);
      ball.rotation.x = game.clock * 4;
      ball.rotation.z = game.clock * 1.7;
    });
  }
  Object.assign(game, {
    hoops15
  });
}
