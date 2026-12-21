const fs = require('fs'),
  assert = require('assert'),
  vm = require('vm');
const file = process.argv[2] || 'dist/index.html';
const src = [...fs.readFileSync(file, 'utf8').matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1]);
for (let s of src) new Function(s);
global.window = global.self = global;
const crypto = require('node:crypto');
let frame,
  seed = 937;
Math.random = () => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296;
const NativeDate = Date;
global.Date = class extends NativeDate {
  constructor(...args) {
    super(...(args.length ? args : [Date.UTC(2026, 7, 9, 4, 30)]));
  }
  static now() {
    return +new Date();
  }
};
let refs = {},
  noop = () => {},
  queue = [];
function el() {
  let t = {
    style: {},
    dataset: {},
    children: [],
    classList: {
      add: noop,
      remove: noop,
      toggle: noop,
      contains: () => false
    },
    append(...args) {
      t.children.push(...args);
    },
    querySelector: get,
    querySelectorAll: () => [],
    textContent: '',
    hidden: false,
    open: false,
    value: '',
    getContext: k => k === '2d' ? el() : null,
    putImageData: image => {
      frame = Buffer.from(image.data);
    },
    createImageData: (w, h) => ({
      data: new Uint8ClampedArray(w * h * 4)
    }),
    createRadialGradient: el,
    createLinearGradient: el,
    toDataURL: () => '',
    getBoundingClientRect: () => ({
      left: 0,
      top: 0,
      width: 800,
      height: 600
    })
  };
  return new Proxy(t, {
    get: (o, k) => k in o ? o[k] : noop
  });
}
function get(k) {
  return refs[k] ??= el();
}
Object.assign(global, {
  MutationObserver: el,
  ResizeObserver: el,
  document: {
    createElement: el,
    body: el(),
    head: el(),
    documentElement: el(),
    querySelector: get,
    querySelectorAll: () => [],
    getElementById: k => get('#' + k),
    addEventListener: noop,
    createElementNS: el
  },
  localStorage: {
    getItem: () => null,
    setItem: noop
  },
  location: {
    hash: '#soft'
  },
  innerWidth: 1280,
  innerHeight: 720,
  devicePixelRatio: 1,
  addEventListener: noop,
  requestAnimationFrame: f => queue.push(f),
  cancelAnimationFrame: noop,
  setInterval: noop,
  Image: el,
  matchMedia: () => ({
    matches: false
  })
});
(async () => {
  for (let i = 0; i < 4; i++) vm.runInThisContext(src[i]);
  global.lionStep = async () => {};
  global.lionFail = e => {
    throw e;
  };
  const runner = src[4].replace('game.boot11().catch(lionFail)', 'global.runtime=game;global.readyHD=game.boot11()');
  vm.runInThisContext(runner);
  await readyHD;
  let t = 0;
  function step() {
    runtime.tick(t += 16);
    assert(frame?.length > 100000);
    return crypto.createHash('sha256').update(frame).digest('hex');
  }
  for (const i of [0, 1, 2]) {
    runtime.choose(i);
    step();
    assert.equal(runtime.canvas.width, [820, 960, 1280][i]);
    console.log('quality', get('#backend').textContent);
  }
  runtime.choose(0);
  for (let i of [1, 2, 3, 0, 4, 1]) {
    runtime.go(i);
    step();
    assert.equal(runtime.level, i);
    if(process.env.CAPTURE && [2,3].includes(i))fs.writeFileSync("/tmp/floor"+i+".raw",frame);
    if (i === 4) {
      const {total,active} = runtime.regionStats;
      assert(active > 0 && active < total);
      const revision = runtime.regionRevision;
      runtime.updateRegions();
      assert.equal(runtime.regionRevision, revision);
      const blocks = runtime.blocks;
      runtime.wide11 = true;
      step();
      assert.equal(runtime.regionStats.active, total);
      const simplified = runtime.regionStats.simplified;
      assert(simplified > 0);
      const overview = runtime.world.children.filter(o=>o.isInstancedMesh);
      runtime.wide11 = false;
      runtime.focus.set(-135,.57,-24);
      runtime.cat.position.set(-135,.083,-24);
      runtime.rot = 2;
      step();
      assert(runtime.regionStats.active < total);
      assert(overview.some(o=>!o.parent));
      assert.equal(runtime.regionStats.simplified,0);
      assert.strictEqual(runtime.blocks,blocks);
      console.log({total,active,simplified,remote:runtime.regionStats.active});
    } else assert.equal(runtime.regionStats.total,0);
    assert(Number.isFinite(runtime.cam.position.x));
  }
  runtime.go(4);
  {
    const blocked = [];
    for (const x of [-99,-90,-81,-72,-63,-54]) {
      const path = runtime.route16(x,30.2,-22,14.6);
      const [a,b] = path.at(-1) || [-22,14.6];
      const distance = Math.hypot(a-x,b-30.2);
      console.log('shop',x,'distance',distance.toFixed(2));
      if (distance > .8) blocked.push(x);
    }
    assert.deepEqual(blocked,[], 'Unreachable storefronts at X = '+blocked.join(', '));
  }
  require("./scenes.cjs")(runtime,step,name=>{if(process.env.CAPTURE)fs.writeFileSync("/tmp/"+name+".raw",frame)});
  runtime.startFish13();
  assert.equal(runtime.E13.props.type, 'fish');
  runtime.E13.running = true;
  runtime.stop13();
  assert.equal(runtime.E13.props,null);
  assert.equal(runtime.done,null);
  assert.equal(runtime.moving.length,0);
  assert.equal(runtime.E13.running,false);
  runtime.tennis13();
  assert.equal(runtime.E13.props.type, 'tennis');
  runtime.cleanProps13();
  runtime.go(1);
  runtime.save();
  assert.equal(JSON.parse(localStorage.lionFamily8).name, 'Lion');
  for (const [w, h] of [[390, 844], [844, 390]]) {
    global.innerWidth = w;
    global.innerHeight = h;
    runtime.resize();
    step();
    assert(runtime.canvas.width > 0 && runtime.canvas.height > 0);
  }
  console.log('Scene changes, fishing, tennis, save and mobile layout sizes passed');
  require("./town.cjs")(runtime);
  Object.defineProperty(performance,"now",{value:()=>t,configurable:true});
  require("./routes.cjs")(runtime,()=>runtime.tick(t+=160));
  require("./portals.cjs")(runtime,()=>runtime.tick(t+=100));
  require("./life.cjs")(runtime,()=>runtime.tick(t+=100));
  require("./supper.cjs")(runtime);
  require("./north.cjs")(runtime);
  require("./supper15.cjs")(runtime)
  require("./lake15.cjs")(runtime)
  require("./verify17.cjs")(runtime,step)
  require("./mischief20.cjs")(runtime,step)
  require("./park-layout.cjs")(runtime);
  require("./park-rides.cjs")(runtime);
  require("./park-games.cjs")(runtime);
  require("./park-life.cjs")(runtime);
  require("./park-events.cjs")(runtime);
  require("./park-night.cjs")(runtime);
  require("./park-postcard.cjs")(runtime);
  process.exit(0);
})().catch(e => {
  console.error(e.stack.slice(-900));
  process.exit(1);
});
