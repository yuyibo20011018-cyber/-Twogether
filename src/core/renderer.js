export function registerCoreRenderer(game) {
  function createRenderer() {
    if (!window.lionSoft) try {
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('webgl2', {
        alpha: true,
        failIfMajorPerformanceCaveat: true,
        antialias: true,
        preserveDrawingBuffer: false
      }) || canvas.getContext('webgl2', {
        alpha: true,
        failIfMajorPerformanceCaveat: true,
        antialias: false,
        preserveDrawingBuffer: false
      });
      if (context) {
        const renderer = new game.T.WebGLRenderer({
          canvas,
          context,
          alpha: true,
          antialias: !!context.getContextAttributes()?.antialias,
          preserveDrawingBuffer: false
        });
        canvas.addEventListener('webglcontextlost', e => {
          e.preventDefault();
          lionFail(new Error('图形加速中断，请切换兼容模式'));
        });
        return renderer;
      }
    } catch (error) {
      console.warn(error);
    }
    return game.software();
  }
  function lights(s) {
    let l = new game.T.DirectionalLight(0xffefd6, 2.1);
    l.position.set(-14, 28, 14);
    s.add(l, new game.T.HemisphereLight(0xfff9f4, 0xffdec7, 1.85));
    return l;
  }
  Object.assign(game, {
    createRenderer,
    lights
  });
  return function initialize() {
    Object.assign(game, window.LionVendor);
    game.$ = x => document.querySelector(x);
    game.v = (...x) => new game.T.Vector3(...x);
    game.scene = new game.T.Scene();
    game.cam = new game.T.OrthographicCamera(-8, 8, 5, -5, .1, 95);
    game.r = createRenderer();
    game.dialog = game.$('dialog');
    document.body.prepend(game.r.domElement);
    game.r.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 820 ? 1.24 : 1.65));
    game.r.shadowMap.enabled = true;
    game.r.shadowMap.type = game.T.PCFSoftShadowMap;
    game.sun = lights(game.scene);
    game.sun.castShadow = true;
    Object.assign(game.sun.shadow.camera, {
      left: -25,
      right: 25,
      top: 25,
      bottom: -25,
      far: 78
    });
    game.sun.shadow.mapSize.set(innerWidth < 820 ? 1024 : 2048, innerWidth < 820 ? 1024 : 2048);
    game.sun.shadow.bias = -.00038;
    game.sun.shadow.normalBias = .025;
    game.scene.background = new game.T.Color(0xc8e4e5);
    game.scene.fog = new game.T.FogExp2(0xeaf3dd, .009);
  };
}
