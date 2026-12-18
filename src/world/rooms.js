export function registerWorldRooms(game) {
  function plan(l = game.level) {
    if (l === 4) return game.panel13();
    game.planLevel = l;
    game.dialog.classList.add('atlas');
    let el = game.$('section');
    el.innerHTML = '<h2>家的平面图</h2><nav></nav><div class="north">北</div><div id="map3"></div><div class="south">南</div><footer><span>●</span> 当前位置　点击房间带咪过去</footer>';
    for (let i = 0; i <= 4; i++) game.btn('section nav', ['庭院', '一楼', '二楼', '三楼', '湖畔'][i], () => game.plan(i), i === l ? 'action' : '');
    let [X, Z, W, H] = game.layouts[l],
      board = game.$('#map3');
    board.style.aspectRatio = W + '/' + H;
    board.style.width = 'min(100%, ' + 49 * W / H + 'dvh)';
    let pos = (x, z) => 'left:' + 100 * (x - X) / W + '%;top:' + 100 * (z - Z) / H + '%;';
    for (let [name, x, z, w, h, a, b, c] of game.plans[l]) {
      let o = game.btn('#map3', name, () => {
        game.dialog.close();
        if (game.level !== l) game.go(l);
        if (name === '进客厅') return game.enterHome();
        if (name === '佛堂') return game.shrine();
        game.move(a, b);
      });
      o.style.cssText = pos(x, z) + 'width:' + 100 * w / W + '%;height:' + 100 * h / H + '%;background:' + ['#f6d4a1', '#e5c7a7', '#f9e3b7', '#e0c8a9', '#c7dfbb', '#efbfab', '#b8dedd', '#d9dcd6'][c];
      if (l === 1 && ['客厅', '客房', '阳光房'].includes(name)) {
        o.setAttribute('aria-label', name);
        o.textContent = '';
        if (name !== '阳光房') {
          let lab = document.createElement('span');
          lab.textContent = name;
          lab.style.cssText = 'position:absolute;transform:translate(-50%,-50%);white-space:nowrap;font-size:clamp(10px,1.5vw,14px);' + (name === '客厅' ? 'left:50%;top:72%' : 'left:51%;top:36%');
          o.append(lab);
        }
      }
      if (l === 3) {
        let tag = document.createElement('span');
        tag.textContent = name.replace(/^(小波|爸妈)(?=洗手间|衣帽间)/, '');
        o.setAttribute('aria-label', name);
        if (name.includes('小波') && name != '小波房间') tag.style.fontSize = 'clamp(8px,1.15vw,12px)';
        o.textContent = '';
        o.append(tag);
        tag.style.top = {
          爸妈房: '73%',
          姐姐房: '23%',
          小波房间: '72%',
          楼梯: '17%'
        }[name] || '50%';
        if (name === '姐姐房') tag.style.left = '72%';
        if (name === '小波房间') tag.style.cssText += ';top:64%;left:44%;font-size:clamp(8px,1vw,10px);background:#b8deddee;border-radius:4px;padding:0 2px;z-index:2';
        if (name === '西阳台') tag.style.writingMode = 'vertical-rl';
      }
      if (h / w > 2 && l !== 3) o.style.writingMode = 'vertical-rl';
      if (name === '连廊') o.style.paddingLeft = '5%';
      if (name === '进客厅') {
        o.style.fontSize = 'clamp(9px,1.23vw,12px)';
        o.style.whiteSpace = 'nowrap';
      }
    }
    for (let [x, z] of game.badges[l]) board.insertAdjacentHTML('beforeend', '<em style="' + pos(x, z) + '"></em>');
    if (l === 0) {
      let gate = game.btn('#map3', '去阳光房', () => {
        game.dialog.close();
        if (game.level !== 0) game.go(0, -5.38, -6.49);
        game.enterSun();
      });
      gate.style.cssText = pos(-6.57, -9.98) + 'width:24%;height:7.5%;font-size:clamp(9px,1.5vw,13px);background:#ffefd0;z-index:4';
    }
    if (l === 1) {
      board.classList.add('interior');
      board.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 148.5 171" fill="#fff2d7" stroke="#895c41" stroke-width=".65" stroke-linejoin="round">
   <rect x="4" y="48" width="29" height="11" rx="1"/><g transform="translate(0 38)"><rect x="3" y="58" width="35" height="24" rx="2"/><path d="M14 58V82"/><rect x="5" y="60" width="7" height="8" rx="1.5"/><rect x="5" y="71" width="7" height="8" rx="1.5"/>
   </g><rect x="4" y="33" width="19" height="10" rx="2"/><rect x="5" y="11" width="17" height="15" rx="3" fill="#b69980"/><rect x="26" y="3" width="17" height="9" rx="1"/>
   <g fill="#7cb5a0"><rect x="98" y="53" width="30" height="16" rx="2"/><rect x="98" y="126" width="30" height="16" rx="2"/><rect x="130" y="72" width="16" height="52" rx="2"/></g>
   <path d="M99 57H127M99 138H127M142 73V123M113 57V69M113 126V138M130 85H142M130 98H142M130 111H142"/>
   <rect x="61" y="77" width="4" height="31" rx="1" fill="#354353"/><circle cx="74" cy="85" r="5" fill="#9ed9ed"/><circle cx="74" cy="100" r="5" fill="#ffc083"/>
   <rect x="94" y="86" width="13" height="21" rx="2"/><circle cx="85" cy="129" r="9"/>
   <g fill="#573827" stroke="none" text-anchor="middle" font-size="4.6"><text x="13.5" y="40">猫砂盆</text><text x="71" y="76">电视</text><text x="74" y="86.5">水</text><text x="74" y="101.5">粮</text><text x="85" y="131">窝</text><text x="44" y="19">阳光房</text><text x="47" y="24" font-size="3.6">东门去花园</text></g>
   </svg>`);
    }
    if (l === 0) board.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 243 281" preserveAspectRatio="none"><path d="M168 221V201L158 193V166L160 161V40H15V59" fill="none" stroke="#bd5c31" stroke-width="2.2" stroke-dasharray="4 4"/><path d="M9 52l6 8 6-8" fill="none" stroke="#bd5c31" stroke-width="2.8"/></svg>');
    if (l === 0) {
      for (let [name, z] of [['大门', 9.19], ['小门', 5.58]]) board.insertAdjacentHTML('beforeend', '<span class="gateLabel" style="' + pos(11.25, z) + '">' + name + '</span>');
    }
    if (l === 0 || l === 1) for (let [x, z] of l ? [[-7, -7.28], [-7, -2.49], [-7, 2.46]] : [[-6.78, -7.28], [11.4, 1.86], [11.4, 4.61]]) board.insertAdjacentHTML('beforeend', '<em style="' + pos(x, z) + 'transform:translate(-50%,-50%) rotate(90deg)"></em>');
    if (l === 2) board.insertAdjacentHTML('beforeend', '<div style="position:absolute;height:2%;width:64%;left:0;top:52.8%;background:#885e41"></div>');
    if (l === 3) {
      for (let [xx, z] of [[-9, -1.86], [-9, 1.97], [-9, 6.28], [-2.6, -3.925], [-2.6, -.775]]) board.insertAdjacentHTML('beforeend', '<em style="' + pos(xx, z) + 'transform:translate(-50%,-50%) rotate(90deg)"></em>');
      board.classList.add('third');
      board.insertAdjacentHTML('beforeend', `<svg class="blueprint" viewBox="0 0 162 175" preserveAspectRatio="none" fill="none" stroke="#815b42" stroke-width=".82" stroke-linejoin="round"><g transform="translate(-23 -9)">
   <path d="M50 45H180 M114 45V50M114 71V82M114 101V108M114 76.5H142 M142 45V108" stroke-width="2.2"/><path d="M28.5 172V14.4H179.8V40M32.5 172V18.4H175.8V40" stroke="#67936d"/>
   <g fill="#70a369" stroke="#448461"><circle cx="169" cy="21" r="3.4"/><circle cx="169" cy="29" r="2.6"/><circle cx="169" cy="37" r="3.4"/></g>
   <g fill="#fff2d9"><rect x="75" y="48" width="24" height="33" rx="2"/><rect x="78" y="50" width="8" height="6" rx="1"/><rect x="88" y="50" width="8" height="6" rx="1"/><path d="M75 59h24"/>
   <rect x="73" y="142" width="23" height="33" rx="2"/><rect x="77" y="166" width="15" height="6" rx="1"/><path d="M73 163h23"/>
   <rect x="142.6" y="47" width="24" height="35" rx="2"/><rect x="145.6" y="49" width="18" height="6" rx="1"/><path d="M142.6 58h24"/>
   <rect x="168" y="46" width="11" height="11" rx="1"/>
   <rect x="167" y="81.5" width="12" height="26" rx="2"/>
   <rect x="108" y="153" width="24" height="22" rx="2"/></g>
   <g fill="#704a33" stroke="none" font-size="6" text-anchor="middle"><text x="120" y="166">卫</text><text transform="translate(173 94.5) rotate(90)">书桌</text></g>
   <path stroke="#a9632d" stroke-width="1.3" d="M109 61h-6l3 -3m-3 3 3 3 M109 92h-6l3 -3m-3 3 3 3 M45 81h-6l3 -3m-3 3 3 3 M154 102v6l-3 -3m3 3 3 -3"/>
   <path d="M179.2 81v27M181.2 81v27" stroke="#377fa4" stroke-width="1.2"/>
   <g stroke="#8a5b36" stroke-width=".7"><rect x="135" y="147.8" width="45" height="31" fill="#ffe8bf"/>
   <path d="M157.5 147.8V167M135.8 167H179.2 M135.8 150.2H152.3M162.7 150.2H179.2M135.8 152.6H152.3M162.7 152.6H179.2M135.8 155.0H152.3M162.7 155.0H179.2M135.8 157.4H152.3M162.7 157.4H179.2M135.8 159.8H152.3M162.7 159.8H179.2M135.8 162.2H152.3M162.7 162.2H179.2M135.8 164.6H152.3M162.7 164.6H179.2M135.8 167.0H152.3M162.7 167.0H179.2"/>
   <path stroke="#a9632d" stroke-width="1.1" d="M171 150v13l-2.5 -2.5m2.5 2.5 2.5 -2.5 M144 163v-13l-2.5 2.5m2.5 -2.5 2.5 2.5"/></g>
   </g>
   </svg>`);
    }
    if (l === game.level) board.insertAdjacentHTML('beforeend', '<ins style="' + pos(game.cat.position.x, game.cat.position.z) + '"></ins>');
    el.querySelector('footer').innerHTML = (l === game.level ? '<span>●</span> 咪在这里　' : '') + '点击房间带咪过去' + (l === 3 ? '<br>白线是门口，箭头指向门外，蓝线是东窗。' : l === 0 ? '<br>虚线为回家路线，门口用短线标出。' : l === 1 ? '<br>电视下方自动补水、补粮。猫砂盆在阳光房。' : '');
    if (!game.dialog.open) game.dialog.showModal();
  }
  function locate() {
    if (game.level >= 5) return;
    if (game.level === 4) {
      let {
        x,
        z
      } = game.cat.position;
      let spot = game.spots12.slice().sort((a, b) => Math.hypot(x - a[1], z - a[2]) - Math.hypot(x - b[1], z - b[2]))[0];
      let t = "小区 · " + spot[0];
      if (game.$("#where").dataset.t !== t) {
        game.$("#where").dataset.t = t;
        game.$("#where").innerHTML = game.icon("map") + " " + t + "<small>地图</small>";
      }
      return;
    }
    let {
      x,
      z
    } = game.cat.position;
    let name = game.plans[game.level].find(([n, a, b, w, h]) => x >= a && x < a + w && z >= b && z < b + h)?.[0] || ['花径', '门厅', '过厅', '走廊'][game.level];
    if (game.level === 0) {
      if (z > 9.13 && z < 9.6) name = '大门';
      if (x > 8.42 && x < 11.42 && Math.abs(z - 5.64) < .54) name = '小门';
      if (!game.moving.length && z < -5.3 && game.stepNo === 4) game.guide(5);
      if (!game.moving.length && z < -5.3 && x < 2 && game.stepNo === 5) game.guide(6);
    }
    if (game.level === 3 && x > 2.6 && x < 4 && z > -2.1 && z < .8) name = '小波房间 · 东窗';
    let text = (game.level === 4 ? '湖畔　' : game.level ? game.level + 'F　' : '庭院　') + name;
    if (game.$('#where').dataset.t !== text) {
      game.$('#where').dataset.t = text;
      game.$('#where').innerHTML = '<span style="color:#df8042">' + game.icon('map') + '</span> ' + text + '<small>平面图</small>';
    }
    game.$('#hint').textContent = game.level === 0 && x > 8.4 ? '穿过小门　·　沿连廊向北　·　左转进庭院' : '点击走动　·　拖动视角　·　滚轮缩放';
  }
  function free(x, z) {
    let ok = game.level === 7 ? game.insideShop(x, z) : game.level === 5 ? Math.abs(x) < 12.4 && z >= -3.18 && z < 15.5 : game.level === 6 ? Math.abs(x) < game.model10.w / 2 - .22 && Math.abs(z) < game.model10.d / 2 - .22 : game.level === 4 ? game.allowed13(x, z) : game.level === 0 ? x > 1.91 && x < 17.11 && z > -4.76 && z < 5.42 || x > -6.46 && x < 17.02 && z >= -9.01 && z <= -4.57 || x > 2.53 && x < 17.01 && z > 5.35 && z < 17.16 : game.level === 1 ? x > -12.65 && x < -7.33 && z > -8.97 && z < -4.19 || x > -12.65 && x < 1.52 && z > -4.31 && z < (x < -7 ? 4.36 : 5.24) || x > -6.68 && x < -3.83 && z > 4.5 && z < 7.45 : game.level === 2 ? Math.abs(x) < 6.66 && z > -7.68 && z < 7.79 || x > .66 && x < 3.37 && z > 7.6 && z < 9.72 : x > -10.85 && x < 3.67 && z > -8.25 && z < 7.58;
    if (game.level === 0 && Math.abs(z - 1.22) < .58 && Math.abs(x - (5.07 + game.slide * 2.24)) < 1.29) return false;
    return ok && !game.blocks.some(([a, b, w, d]) => Math.abs(x - a) < w && Math.abs(z - b) < d);
  }
  Object.assign(game, {
    plan,
    locate,
    free
  });
  return function initialize() {
    game.dialog.addEventListener('close', () => {
      game.dialog.classList.remove('atlas');
      if (game.$('#choices') && game.$('#weather').dataset.key !== game.season + ' ' + game.phase) game.refreshTime();
    });
    game.eyes = [];
    game.feet = [];
    game.portraits = [];
    game.colors = ['#b2d9e4', '#ffcfad', '#ffe29a', '#f8c7ce', '#ffe0a6'];
    game.names = ['爸爸', '妈妈', '小波', '姐姐'];
    game.floors = ['庭院', '客厅', '餐厅', '卧室'];
    game.level = 1;
    game.seed = 1;
    game.crumbs = [];
    game.spots = [];
    game.moving = [];
    game.clock = 0;
    game.until = 0;
    game.action = '';
    game.end = 0;
    game.idle = 0;
    game.rot = .405;
    game.tilt = .57;
    game.zoom = 1;
    game.focus = game.v();
    game.keys = {};
    game.walk = false;
    game.rand = () => (game.seed = game.seed * 16807 % 2147483647) / 2147483647;
    game.cream = 0xfff0cb;
    game.wood = 0xb97546;
    game.dark = 0x784430;
    game.pale = 0xffce8b;
    game.white = 0xfffaf0;
    game.green = 0x609758;
    game.teal = 0x60ab99;
    game.pink = 0xfa9085;
    game.gold = 0xffbb42;
    game.geo = {};
    game.cache = {};
  };
}
