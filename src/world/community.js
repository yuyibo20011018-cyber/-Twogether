export function registerWorldCommunity(game) {
  function community13() {
    game.startInk()
    let grass = [0x96c965, 0x83bc43, 0xc3b67a, 0xacc4a0][game.season],
      blue = [0x86c2cd, 0x39a8bb, 0x83aabe, 0x3f648c][game.phase],
      asphalt = 0x788996,
      curb = 0xe4ddca,
      wood13 = 0xb38f6c;
    game.box(grass, -144.99, -.29, -32, 300, .52, 346);
    game.box(blue, 130, -.44, -32, 250, .35, 346);
    game.box(0x846348, 4.95, -.15, -10, .16, .43, 59.5);
    function road(x, z, w, d) {
      game.box(curb, x, .005, z, w + .65, .08, d + .65);
      game.box(asphalt, x, .028, z, w, .075, d);
    }
    road(-13, 0, 26, 4.1);
    road(-13, -11, 4.3, 22);
    road(-13, 10.1, 4.3, 20.2);
    road(-26, 16.0, 26, 3.25);
    road(-13, -28, 4.3, 13);
    road(-6.4, -12, 12.8, 3.8);
    road(-6.4, -24, 12.8, 3.8);
    road(-6.4, -34, 12.8, 3.8);
    for (let z = -34; z < 19; z += 2.4) game.box(0xf5e8bd, -13, .079, z, .07, .016, 1.1);
    for (let z of [0, -12, -24, -34]) for (let x = -10; x < -.2; x += 2.7) game.box(0xf5e8bd, x, .079, z, 1.2, .016, .07);
    for (let z of [0, -12, -24]) for (let j = 0; j < 7; j++) game.box(game.white, -.65, .09, z - 1.45 + j * .48, 1.07, .015, .23);
    for (let x = -26; x < -15.5; x += 2.4) game.box(0xf5e8bd, x, .084, 16, 1.1, .012, .07);
    // Actual entrance to the gated community, gatehouse, sliding gate and fencing.
    const frame = 0x6c7066;
    for (let x of [-16.1, -9.9]) {
      game.box(0xe5d8be, x, 1.62, 19.15, .7, 3.25, .7);
      game.box(0x68766e, x, 3.27, 19.15, 1.05, .21, 1.05);
      game.egg(0xffd58d, x, 3.49, 19.15, .32, .33, .32);
    }
    game.box(0x58605c, -13, 3.4, 19.15, 6.6, .23, .73);
    game.box(0xede2ca, -13, 3.57, 19.15, 6.95, .18, .85);
    game.box(0xd8ccae, -8.3, 1.22, 18.7, 2.3, 2.44, 2.4);
    game.box(0x576f72, -8.3, 1.83, 17.43, 1.65, .74, .09);
    game.box(frame, -8.3, 2.52, 18.7, 2.64, .18, 2.8);
    game.block(-8.3, 18.7, 2.3, 2.4);
    for (let x = -40; x < -16.6; x += 1.4) {
      game.box(0x73796e, x, .58, 19.15, .075, 1.15, .11);
      game.box(0x73796e, x, .97, 19.15, 1.42, .07, .09);
    }
    for (let x = -9.3; x < -.7; x += 1.4) {
      game.box(frame, x, .58, 19.15, .075, 1.15, .11);
      game.box(frame, x, .97, 19.15, 1.42, .07, .09);
    }
    game.block(-29, 19.15, 25, .15);
    game.block(-4.6, 19.15, 10, .15);
    // Continuous lakeside boardwalk and rail, three fishing openings.
    game.box(wood13, 2.5, -.13, -10, 5, .26, 59);
    for (let z = -39; z < 20; z += .5) game.box([0xb9936a, 0xd3af83, 0xc6a279][Math.floor(game.rand() * 3)], 2.5, .018, z, 4.94, .075, .487);
    for (let z = -38; z < 19; z += 2.2) {
      if (![-33, -9, 10].some(a => Math.abs(z - a) < 1.9)) {
        game.cyl(frame, 4.96, .58, z, .12, 1.13);
        game.box(0xa8bbb1, 4.96, .87, z, .09, .09, 2.25);
        game.box(0xa8bbb1, 4.96, .43, z, .07, .07, 2.25);
      }
      if (Math.round((z + 38) / 2.2) % 4 === 0) {
        game.cyl(frame, .21, 1.3, z, .11, 2.6);
        game.egg(0xf9dec1, .21, 2.65, z, .35, .25, .35);
        if (game.night) game.lightAt(.21, 2.5, z, .8);
      }
    }
    for (let i = 0; i < 110; i++) {
      let x = 5.9 + game.rand() * 21,
        z = -38 + game.rand() * 56;
      let o = game.box(i % 4 === 0 ? 0xc4e0de : 0x8bbdc6, x, -.245, z, .27 + game.rand() * 2.2, .012, .03 + game.rand() * .05);
      o.castShadow = false;
    }
    // Villa façade derived from the existing warm stucco, walnut beams, dark hip roof style.
    function facade(x, z, w, d, h, kind = 0) {
      let c = [0xe8dbc2, 0xd4c3a5, 0xb9a49a, 0xcbd1cc][kind % 4],
        trim = kind === 3 ? 0x81918e : 0x795c47,
        roof = kind === 1 ? 0x736d67 : 0x515b60;
      game.box(c, x, h / 2, z, w, h, d);
      game.box(trim, x, .19, z, w + .15, .38, d + .1);
      let tower = h > 10,
        levels = tower ? Math.floor(h / 1.5) : 2;
      for (let j = 0; j < levels; j++) {
        let y = tower ? .95 + j * 1.5 : 1.6 + j * (h * .49);
        for (let k = -1; k <= 1; k++) {
          let X = x + w * .28 * k,
            W = w * (tower ? .19 : .21);
          game.box(trim, X, y, z + d / 2 + .035, W + .14, tower ? .91 : 1.52, .13);
          game.pane20(game.box(0x74979d, X, y, z + d / 2 + .11, W, tower ? .82 : 1.42, .055), Math.abs(x), j, k + 1);
          game.box(0xe4dccc, X, y, z + d / 2 + .145, .045, tower ? .82 : 1.42, .03);
          if (!tower || j % 3 === 1) game.box(0xe1d5c1, X, y - (tower ? .54 : .91), z + d / 2 + .36, W + .34, .14, .66);
        }
        if (tower) {
          game.box(0xa8b4ae, x, y - .73, z + d / 2 + .055, w, .085, .14);
          for (let side of [-1, 1]) {
            game.box(0x6d9296, x + side * (w / 2 + .04), y, z, .085, .78, d * .58);
          }
        } else for (let side of [-1, 1]) game.box(0x836d55, x + side * (w / 2 - .15), y, z + d / 2 + .05, .23, 2.24, .16);
      }
      if (!tower) {
        game.box(trim, x, h + .02, z, w + .45, .16, d + .42);
        for (let k = 0; k < 6; k++) game.box(roof, x, h + .14 + k * .16, z, w + .52 - k * .39, .19, d + .48 - k * .62);
        game.box(0x958374, x, h + .98, z + d * .07, w * .30, .16, d * .30);
      } else {
        game.box(roof, x, h + .10, z, w + .25, .26, d + .25);
        game.box(c, x + w * .19, h + .66, z, w * .33, 1.1, d * .42);
        game.box(0x647371, x + w * .19, h + 1.25, z, w * .37, .19, d * .46);
      }
      game.block(x, z, w, d);
    }
    // The district and walkable view share the original courtyard geometry.
    facade(-34, -6.55, 12, 10, 6.1, 0);
    // South entrance to the living room, aligned with the red mat in the original garden.
    game.box(0x6c4737, -33.93, 1.36, -1.29, 2.12, 2.72, .16);
    game.box(0xc68c58, -33.93, 1.26, -1.19, 1.81, 2.46, .08);
    game.box(0x795039, -33.93, 1.26, -1.12, .06, 2.45, .06);
    for (let sign of [-1, 1]) game.cyl(game.gold, -33.93 + sign * .14, 1.2, -1.06, .055, .43);
    game.box(0x5c6564, -33.93, 2.83, -1, 2.85, .16, 1.22);
    game.box(0xdccdaf, -33.93, .06, -.83, 2.3, .14, 1.48);
    facade(-44, -.8, 6, 8.4, 5.8, 1);
    facade(-42, -13.7, 7.3, 7.4, 5.9, 1);
    facade(-35, -22, 8.5, 7.2, 6.6, 3);
    let parent = game.world,
      oldBlocks = game.blocks,
      oldTargets = game.targets,
      oldPins = game.pins,
      oldLamps = game.lamps;
    game.world = game.holder = game.group(parent);
    game.blocks = [];
    game.targets = [];
    game.pins = [];
    game.lamps = [];
    game.yard();
    game.batch(game.world);
    game.world.scale.set(.78, .74, .55);
    game.world.position.set(-29.7376, .095, 5.2955);
    for (let pin of game.pins) pin.el.remove();
    game.world = game.holder = parent;
    game.blocks = oldBlocks;
    game.targets = oldTargets;
    game.pins = oldPins;
    game.lamps = oldLamps;
    game.box(0xc9b897, -22, .05, 15.55, 2.2, .077, 1.6);
    for (let i = 0; i < 4; i++) game.box(0xf7dbab, -22, .105, 15.02 + i * .38, 1.88, .03, .33);
    game.block(-25.28, 12.72, 2.02, 2.63);
    game.mark('进庭院', -22, 2.3, 10.35, () => game.through15(false, false), 7);
    game.district16(road);
    function court(x, z, w, d, tennis = false) {
      game.box(0xc0c6b2, x, .045, z, w + .6, .085, d + .6);
      game.box(tennis ? 0x668d7f : 0x65989b, x, .098, z, w, .03, d);
      game.box(tennis ? 0x7caa9c : 0xb37e68, x, .125, z, w - .7, .014, d - .7);
      for (let s of [-1, 1]) {
        game.box(game.white, x + s * (w / 2 - .38), .14, z, .062, .017, d - .74);
        game.box(game.white, x, .14, z + s * (d / 2 - .38), w - .74, .017, .06);
      }
      if (tennis) {
        game.box(game.white, x, .14, z, w - .75, .018, .065);
        for (let s of [-1, 1]) {
          game.box(game.white, x, .14, z + s * d * .24, w * .74, .018, .055);
          game.box(game.white, x + s * w * .37, .14, z, .05, .018, d - .75);
          game.cyl(frame, x + s * (w * .5 - .38), .6, z, .09, 1.20);
        }
        game.box(0x4e6461, x, .58, z, w - .9, 1.02, .045);
        for (let i = 0; i < 24; i++) game.box(0xb2c4ac, x - w / 2 + .44 + i * (w - .88) / 23, .58, z + .027, .018, 1.02, .02);
        game.box(game.cream, x, 1.09, z, w - .9, .05, .08);
        game.block(x, z, w - .9, .08);
      } else {
        game.box(game.white, x, .14, z, .065, .016, d - .75);
        game.hoop(game.white, x, .14, z, .8, .028);
        for (let s of [-1, 1]) {
          game.cyl(frame, x + s * (w / 2 - .58), 1.26, z, .15, 2.52);
          game.box(game.cream, x + s * (w / 2 - .77), 2.51, z, .13, .80, 1.32);
          game.hoop(0xd87348, x + s * (w / 2 - 1.15), 2.23, z, .32, .036);
        }
      }
    }
    court(-7, -18, 9.5, 8, false);
    court(-7, -29, 9, 8, false);
    court(-22, -11.5, 8.6, 10.8, true);
    // football pitch
    game.box(0x63976d, -24, -.005, -25, 12.0, .10, 8.5);
    for (let s of [-1, 1]) {
      game.box(game.cream, -24 + s * 5.8, .055, -25, .065, .024, 8.2);
      game.box(game.cream, -24, .055, -25 + s * 4.1, 11.6, .024, .065);
      let x = -24 + s * 5.5;
      for (let z of [-26.4, -23.6]) game.cyl(game.cream, x, .8, z, .07, 1.6);
      game.twig(game.v(x, 1.6, -26.4), game.v(x, 1.6, -23.6), .065, game.cream);
    }
    game.box(game.cream, -24, .055, -25, .06, .024, 8.2);
    game.hoop(game.cream, -24, .055, -25, .95, .025);
    // Small store and bike station have visibly different structures.
    // Timber greengrocer, with a recessed display and scalloped canvas shade.
    const {box:B,egg:E}=game, walnut=0x663e2e,cedar=0xab6037,butter=0xffe0a0
    B(0xf1c18b,-9.5,1.24,5.3,4,2.48,3.4)
    game.block(-9.5,5.3,4,3.4)
    B(walnut,-9.5,1.37,7.02,3.85,2.09,.11)
    for(let i=0;i<4;i++){
      const x=-10.86+i*.903
      B(i===3?0x306860:0x528578,x,1.41,7.089,.828,1.84,.035)
      B(0x97c4a6,x,1.92,7.12,.814,.46,.024)
      B(0x463025,x,1.66,7.14,.84,.066,.05)
      B(cedar,x,1.01,7.17,.87,.08,.18)
      for(let j=0;j<4;j++){
        B([0xd4883a,0xffca65,0xa4472f,0x7a9c54][(i+j)%4],x-.3+j*.195,1.17,7.14,.133,.235,.112,.023)
        B(butter,x-.3+j*.195,1.31,7.14,.118,.044,.115)
      }
    }
    for(const k of [-1,1]){
      B(walnut,-9.5+k*1.98,1.23,7,.16,2.5,.16)
      for(let j=0;j<5;j++)B(cedar,-9.5+k*2.015,1.22,3.77+j*.738,.09,2.43,.11)
      B(walnut,-9.5+k*2.02,.32,5.3,.1,.48,3.44)
      B(0x295a55,-9.5+k*1.11,2.96,5.3,2.46,.17,3.99,0,-k*.32)
      for(let j=0;j<19;j++)B(j%3?0x39766b:0x437d72,-9.5+k*1.11,3.055,3.4+j*.211,2.42,.073,.067,0,-k*.32)
      B(walnut,-9.5+k*1.11,2.94,7.32,2.5,.19,.17,0,-k*.32)
      game.cyl(walnut,-9.5+k*1.79,2.14,7.57,.042,.52)
      E(0xffaf3d,-9.5+k*1.79,1.94,7.57,.33,.42,.33)
      game.cyl(walnut,-9.5+k*1.79,1.736,7.57,.18,.052)
    }
    B(0xda9852,-9.5,2.595,5.3,4.03,.25,3.4)
    B(walnut,-9.5,3.38,5.3,.19,.135,4.14)
    for(let j=0;j<13;j++){
      const x=-11.45+j*.325,c=j%2?0xffedbe:0xd75232
      B(c,x,2.45,7.46,.326,.083,.99).rotation.x=.34
      E(c,x,2.281,7.918,.33,.275,.092)
    }
    for(let i=0;i<4;i++){
      const x=-11.2+i*.51
      B(walnut,x,.36,7.32,.496,.66,.52)
      for(let k=0;k<4;k++)B(k%2?cedar:0xc48148,x,.135+.165*k,7.59,.495,.125,.058)
      for(let j=0;j<7;j++){
        const y=j<6?.78:.91,u=x+(j%3-1)*.15,v=7.21+(j%2)*.205
        E([0x85c445,0xff9128,0xedd146,0xe44028][i],u,y,v,.167,i===1?.32:.19,.19)
        E(0x42803b,u+.032,y+(i===1?.17:.098),v,.143,.052,.068,.42)
      }
      B(0xffefcd,x,.56,7.63,.246,.128,.024,0,i%2?.14:-.1)
    }
    game.block(-10.437,7.29,2,.52)
    game.block(-9.85,8.1,.64,.61)
    for(const x of [-8.27,-7.78]){
      game.cyl(0xb85232,x,.269,7.4,.4,.46)
      for(let j=0;j<9;j++){
        const u=x+.17*Math.cos(j*2.4),v=7.4+.17*Math.sin(j*2.4)
        E(0x538941,u,.597,v,.29,.42,.29)
        E(j%2?0xffdb46:0xfffaf1,u,.765+.11*Math.sin(j),v,.15,.14,.15)
      }
    }
    game.block(-8,7.35,1,.52)
    game.box(curb, -4, .033, 13, 5.9, .08, 5.2);
    game.box(0x9baa9a, -4, 1.16, 15.07, 4.5, 2.32, 1.15);
    game.box(0x517b79, -4, 2.40, 14.85, 5.15, .19, 1.9);
    game.block(-4, 15.07, 4.5, 1.15);
    for (let i = 0; i < 2; i++) {
      let x = -5.3 + i * 2.1;
      for (let d of [-1, 1]) {
        let wheel = game.hoop(0x465454, x + d * .48, .37, 13, .34, .047);
        wheel.rotation.x = 0;
      }
      game.twig(game.v(x - .48, .37, 13), game.v(x + .08, .86, 13), .067, 0x7e9e91);
      game.twig(game.v(x + .08, .86, 13), game.v(x + .48, .37, 13), .067, 0x7e9e91);
    }
    // Groves, separate species and shrubs.
    for (let [x, z] of [[-39, 16.8], [-33, 18], [-18, -4], [-15.95, -7.9], [-16.5, -19.6], [-32, -29], [-26, -5], [-7, -5], [-2, 5], [-2, -20], [-2, -32], [-4, -7], [-18, -31], [-30, -16.5]]) {
      let h = 3 + game.rand() * 1.5;
      game.inkTree(x,z,h)
      for(let i=0;i<5;i++)game.rand()
      game.block(x, z, .35, .35);
    }
    for (let z = -32; z < 15; z += 4) {
      game.box(0xbc9a70, -.71, .5, z, 1.35, .11, .46);
      game.box(0x98795c, -.71, .77, z - .22, 1.35, .46, .1);
      game.block(-.71, z, 1.35, .5);
    }
    for (let z of [-33, -9, 10]) {
      let x = 4.15;
      game.cyl(0x966943, x - .12, .23, z, .41, .44);
      game.block(x - .12, z, .42, .42);
    }
    game.residents14();
    game.life17();
    game.build19();
    game.mallFront();game.doors7();
    game.avenues20();
    game.visitorBuild20();
    game.city7();game.finishInk();
    game.outdoorPerson12('散步的林奶奶', 'aunt', -68, -25, 1);
    game.outdoorPerson12('晨跑的小晴', 'runner', -57, -6, 3);
    game.stray12('小麦', 0xedb77c, -61.6, -24.8, 5);
  
    // Activity targets are hidden labels by default. The task director handles navigation.
    game.mark('湖边钓鱼', 3.75, .9, -9, () => game.quick13('fish'), 5);
    game.mark('网球场', -22, 1.2, -14.8, () => game.quick13('tennis'), 6);
    game.mark('租自行车', -4, 1, 11.7, () => game.quick13('cycle'), 5);
  }
  Object.assign(game, {
    community13
  });
}
