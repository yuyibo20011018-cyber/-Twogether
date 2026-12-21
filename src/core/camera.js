export function registerCoreCamera(game) {
  function updateCamera(p, dt) {
    const shop=game.level===7,mall=shop&&game.shop7==='mall',park=shop&&game.shop7==='park',road=shop&&game.shop7==='drive'
    if(game.level===4&&!game.wide11&&!game.E13.running&&!game.playing9){
      const street=p.x< -20&&p.x> -107&&p.z>((Math.abs(p.x+76)<7?14.8:19.8)-(game.shopStreet7?1.2:0))
      if(street&&!game.shopStreet7){
        game.shopStreet7=[game.rot,game.tilt,game.zoom]
        game.streetGoal=Math.PI+.19;game.tilt=.6;game.zoom=Math.max(1.14,game.zoom)
      }
      if(!street&&game.shopStreet7){
        ;[game.streetGoal,game.tilt,game.zoom]=game.shopStreet7
        game.shopStreet7=null
      }
      if(game.streetGoal!=null){
        const d=game.streetGoal-game.rot
        game.rot+=Math.atan2(Math.sin(d),Math.cos(d))*(1-Math.exp(-dt*9))
        if(Math.abs(Math.sin(d/2))<.001){game.rot=game.streetGoal;game.streetGoal=null}
      }
    }
    const atCounter=mall&&game.opts.assist&&game.opts.view!==3&&game.mallStops.some(([,x,z])=>Math.abs(p.x-x)<3.63&&p.z-z<3.7&&p.z-z>-.7)
    game.shopMix=mall?(game.shopMix||0)+(+atCounter-(game.shopMix||0))*(1-Math.exp(-dt*5)):0
    if(mall&&!game.manualView)game.tilt=.635-.165*game.shopMix
    const aerial=game.level===4&&!game.wide11&&!game.E13.running&&!game.playing9&&game.zoom===7
    game.scene.fog.density=game.level===4&&(aerial||game.wide11||game.northVista12()||game.E13.props?.wide)?.001:.009
    const bank = game.E13.props?.bank21;
    let fishing13 = game.E13.running && game.E13.props?.type === "fish",
      ratio = innerWidth / innerHeight,
      H = shop&&game.shop7==='cottage19'?Math.max(14.5,16.7/ratio)*game.zoom:aerial?Math.max(94,164/ratio):road?Math.max(15,11/ratio):park?Math.max(16,16/ratio)*game.zoom:game.E13.props?.id === 'pier19' ? (game.E13.props.wide ? Math.max(56, 52 / ratio) : Math.max(5.4, 6.8 / ratio)) : game.E13.props?.type === 'tennis' && !game.wide11 ? Math.max(10.6, 10 / ratio) : bank ? Math.max(6.2 + .57 * bank.rise, 7.1 / ratio) : fishing13 ? Math.max(5.3, 5.8 / ratio) : game.level === 4 && !game.playing9 ? (game.wide11 ? Math.max(175, 306 / ratio) : Math.max(13.2, 11.4 / ratio)) * game.zoom : game.level === 7 ? game.visiting()?Math.max(14.5,16/ratio)*game.zoom:mall ? Math.max(12-5.15*game.shopMix,(13-4.5*game.shopMix)/ratio)*game.zoom : Math.max(13.4,15/ratio)*game.zoom : game.level >= 5 ? (game.look10 ? Math.max(game.mini10 ? 5 : 8, 5 / ratio) : game.level === 5 ? Math.max(game.model10 ? 34 + Math.max(0, game.model10.levels - 3) * 4 : 28, 36 / ratio) : Math.max(game.model10.d * 1.39 + 3, (game.model10.w + game.model10.d * .28 + 2) / ratio)) * game.zoom : game.zoom >= 1.7 ? Math.max((game.layouts[game.level][3] + 2) * 1.37, (game.layouts[game.level][2] + 2) * 1.22 / ratio) : Math.max([13.4, 11.9, 10.65, 14.38, 10.8][game.level], 8.2 / ratio) * game.zoom,
      W = ratio * H;
    const vista=game.northVista12()
    game.focus.lerp(shop&&game.shop7==='cottage19'?game.v(0,1.33,0):aerial?game.v(68,1,-35):vista?game.v(p.x,10,p.z-19):road?game.v(0,.5,-2):park?game.v(p.x*.92,1.05,p.z-1.5):game.E13.props?.id === 'pier19' ? (game.E13.props.wide ? game.v(100, 8, -52) : game.v(p.x,p.y+.6,p.z)) : game.E13.props?.type === 'garden' && !game.wide11 ? game.v(13, .35, -2.1) : game.E13.props?.type === 'tennis' && !game.wide11 ? game.v(-22, .64, -11.5) : fishing13 ? game.v(p.x + 1.31, 1.12, game.E13.props.z) : game.level === 4 && !game.playing9 ? game.wide11 ? game.v(1, 1, -28) : game.v(p.x, p.x>5&&game.tilt<.52 ? 2.01 : .57, p.z+(game.shopStreet7?Math.min(4,Math.max(0,(30-p.z)*.44)):0)) : game.level === 7 ? game.visiting()?game.v(p.x*.24,.7,-.88+p.z*.14):mall ? game.v(p.x,1.1+.26*game.shopMix,Math.min(p.z-1.14-.74*game.shopMix,-1.5+game.shopMix*2)) : game.v(p.x*.27,.55,p.z*.43+.12) : game.level >= 5 ? game.look10 ? game.v(p.x, .78, p.z - .48) : game.level === 5 ? game.v(0, game.model10 ? 3 + Math.max(0, game.model10.levels - 3) * 1.6 : 1.55, -.6) : game.v(0, .35, 0) : game.playing9 ? game.people[game.playing9.actor].position.clone().add(game.v(0, innerHeight > 570 ? .86 : 1.1, 0)) : game.zoom >= 1.7 ? game.v(game.layouts[game.level][0] + game.layouts[game.level][2] / 2, 0, game.layouts[game.level][1] + game.layouts[game.level][3] / 2) : game.v(p.x, .74, p.z - .34), 1 - Math.exp(-dt * game.opts.pace));
    Object.assign(game.cam, {
      left: -W / 2,
      right: W / 2,
      top: H / 2,
      bottom: -H / 2
    });
    game.cam.updateProjectionMatrix();
    if (game.E13.props?.id === 'pier19') {
      game.rot = game.E13.props.wide ? .79 : -.22;
      // Clear the island rooftops on the lower arc, then level out at the crest.
      game.tilt = game.E13.props.wide ? .54 : game.E13.props.riding ? .16 + .4*Math.max(0,1-p.y/9) : .56;
      game.zoom = 3.3;
    }
    if (fishing13) {
      // Keep the cat, rod tip and longest cast framed on both sides of a bridge.
      if (bank) {
        game.focus.set(bank.x + 1.9*bank.dx, 1.25 + .5*bank.rise, bank.z + 1.9*bank.dz);
        game.rot = .37 - bank.angle;
        game.tilt = .64;
      } else {
        game.rot = -.44;
        game.tilt = .43;
      }
    }
    // Keep high roofs in front of the pet out of the view, without steering the keyboard.
    const pitch=game.level===4&&!game.wide11&&!game.E13.running&&!game.manualView&&p.z>21&&Math.cos(game.rot)>0
      ? Math.max(game.tilt, .64+Math.min(1,(p.z-21)/8)*.38) : game.tilt
    game.cam.position.copy(game.focus).add(game.v(Math.sin(game.rot) * Math.cos(pitch), Math.sin(pitch), Math.cos(game.rot) * Math.cos(pitch)).multiplyScalar(game.level===4 && game.wide11 ? 210 : aerial||vista||game.E13.props?.wide ? 110 : 34));
    game.cam.far = 440;
    game.cam.lookAt(game.focus);
    // Shadow camera follows the view and is sized to it: crisp shadows everywhere in the district,
    // snapped to the shadow-map texel grid so edges don't shimmer while the camera moves.
    if (game.r.isWebGLRenderer && game.sun.castShadow) {
      let half = Math.min(95, Math.max(11, Math.max(W, H) * .68 + 5)),
        sc = game.sun.shadow.camera,
        texel = 2 * half / game.sun.shadow.mapSize.x;
      if (Math.abs(sc.right - half) > .01) {
        Object.assign(sc, {
          left: -half,
          right: half,
          top: half,
          bottom: -half,
          far: half * 2.4 + 70
        });
        sc.updateProjectionMatrix();
      }
      game.snap7.set(Math.round(game.focus.x / texel) * texel, 0, Math.round(game.focus.z / texel) * texel);
      game.sun.target.position.copy(game.snap7);
      game.sun.position.copy(game.snap7).add(game.sunOff7.clone().normalize().multiplyScalar(half + 35));
      game.sun.target.updateMatrixWorld();
    }
    return ratio;
  }
  game.updateCamera = updateCamera;
}
