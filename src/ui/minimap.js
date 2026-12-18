export function registerUiMinimap(game) {
  function initMap16() {
    let area = game.$('#district'),
      map = game.$('#localMap'),
      bg = '';
    // Round minimap: a disc that follows Lion (north up), with magnifier +/− and a 回家 button underneath.
    let st = document.createElement('style');
    st.textContent = game.MAP7_CSS;
    document.head.append(st);
    let disc = document.createElement('div');
    disc.id = 'disc7';
    map.before(disc);
    disc.append(map);
    let north = document.createElement('b');
    north.id = 'north7';
    north.textContent = '北';
    disc.append(north);
    disc.append(game.$('#where16'));
    let foot = game.$('#district footer');
    foot.innerHTML = '';
    let fold = document.createElement('button');
    fold.id = 'zoomout7';
    fold.innerHTML = game.ICON7.minus;
    fold.title = fold.ariaLabel = '收起地图';
    let home = document.createElement('button');
    home.id = 'home16';
    home.innerHTML = game.ICON7.home + '<span>回家</span>';
    home.title = '回庭院换拖鞋的地方';
    let grow = document.createElement('button');
    grow.id = 'resize16';
    grow.innerHTML = game.ICON7.plus;
    grow.title = grow.ariaLabel = '放大地图';
    foot.append(fold, home, grow);
    fold.onclick = () => {
      area.classList.remove('large');
      area.classList.add('folded');
      grow.innerHTML = game.ICON7.plus;
    };
    game.$('#fold18').innerHTML = game.ICON7.map;
    game.$('#fold18').onclick = () => area.classList.remove('folded');
    if (innerHeight < 510) area.classList.add('folded');
    let rect = (x, z, w, d, c, r = .6) => '<rect x="' + (x - w / 2) + '" y="' + (z - d / 2) + '" width="' + w + '" height="' + d + '" fill="' + c + '" rx="' + r + '"/>';
    let txt = (x, z, t, c = '#314e45', size = 3.4) => '<text x="' + x + '" y="' + z + '" font-size="' + size + '" fill="' + c + '" text-anchor="middle" stroke="#f5f5e5" stroke-width=".8" paint-order="stroke">' + t + '</text>';
    bg += rect(-72, -26, 181, 148, '#bad2ad') + rect(21, -35, 33, 133, '#83bfcb') + rect(2.35, -10, 4.9, 60, '#d2ad81');
    let streets = [...game.streets16, [-13, -34, -13, 19], [-39, 16, -13, 16], [-13, 0, 0, 0], [-13, -12, 0, -12], [-13, -24, 0, -24], [-13, -34, 0, -34]];
    for (let [x, z, a, b] of streets) bg += rect((x + a) / 2, (z + b) / 2, Math.abs(x - a) + 3.25, Math.abs(z - b) + 3.25, '#f8f6e7', 1.4);
    for (let [n, x, z] of game.homes16) bg += rect(x, z + .78, 8.6, 7, '#8d9a87') + rect(x, z, 8.6, 7, '#f2e4d4') + txt(x, z + 1.07, n, '#72685b', 2.92);
    for (let [x, z, w, h] of [[-22, -11.5, 8, 11], [-24, -25, 12, 8], [-7, -18, 9, 8], [-7, -29, 9, 8]]) bg += rect(x, z, w, h, '#629c88') + rect(x, z, w, .37, '#fff');
    bg += rect(-63, -30, 18, 14, '#df995e', 4) + rect(-63, -8, 19, 11, '#82b674', 4) + rect(-34, -6, 12, 10, '#eece9f') + rect(-26, 7, 19, 13, '#96ba80') + rect(-9, 6, 5, 4, '#ec9264');
    bg += '<path d="M-22 16 V2 H-34 V-3" stroke="#fff7da" stroke-width="1.8" fill="none"/>';
    for (let [name, x, z] of [['乐园', -63, -29], ['花园', -63, -7], ['西门', -130, -34], ['南门', -76, 21], ['球场', -20, -19], ['菜店', -8, 9], ['湖畔', 5, -4]]) bg += txt(x, z, name);
    bg += '<circle cx="-32" cy="5" r="4.8" fill="#3585ee" stroke="white" stroke-width="1.2"/><path fill="white" d="M-35 5 L-32 2 L-29 5 H-30 V7 H-34 V5Z"/>' + txt(-33, 13, '29幢', '#15549f', 4) + txt(32, -89, '北');
    bg += rect(-77, 24, 113, 5, '#a9aaa0') + rect(-136, -36, 5, 110, '#a9aaa0') + rect(-145, -36, 10, 20, '#f0b658') + txt(-145, -35, '幼儿园');
    for (let [id, name, c] of game.shops17) {
      let x = game.errands17[id][3];
      bg += rect(x, 32, 8.9, 8, '#' + c.toString(16).padStart(6, '0')) + txt(x, 33, {
        aid: '药房',
        fruit: '水果',
        parcel: '驿站',
        bread: '面包'
      }[id], '#214337', 3.16);
    }
    for (let [a, b, label] of [[-85, -90, '宠物医院'], [-66, -90, '美容院'], [-100, 33, '宠物店'], [-53, 33, '鱼铺'], [-101, 5, '霖霖家'], [9, -18, '水上码头'], [-55, -25, '秋千']]) bg += txt(a, b, label, '#863f21', 3.06);
    bg+=rect(-35,35,26,10,'#568880',2)+txt(-35,36,'晴湾商场','#214337',3.6)
    bg += '<g id="star20" style="display:none"><circle r="4.1" fill="#663d6c" stroke="white" stroke-width=".55"/><path fill="#ffd767" d="M0 -3.7 L1 -1.2 L3.6 -1.1 L1.52 .64 L2.23 3.1 L0 1.74 L-2.23 3.1 L-1.52 .64 L-3.6 -1.1 L-1 -1.2Z"/></g>';
    bg += '<g id="lin17"><circle r="2.8" fill="#834bb5" stroke="white" stroke-width=".8"/>' + txt(0, -4, '霖霖', '#613591') + '</g>';
    bg += rect(-23.6,12,8,6,'#30695b',2)+txt(-23.6,13,'车','#fff6d9',3.6)
    bg += rect(2.4,-61,4.8,46,'#d2ad81')
    for(const z of [-44,-64,-84])bg+=rect(-6,z,13,3,'#fff5df')
    for(const [z,end] of game.spans12)bg+=rect((end+5)/2,z,end-5,3.7,'#f6dfae')
    for(const [l,r,a,b] of game.quays12)bg+=rect((l+r)/2,(a+b)/2,r-l,a-b,'#bdd69d',0)
    bg+='<path d="M15 -27 L18 -33 V-50 L17 -58 L17 -64 L23 -67" stroke="#fff8df" stroke-width="1.65" fill="none"/>'
    for(const [x,z,w] of [[15,-31,3],[20,-35,3],[21,-43,4],[21,-50,4],[22,-61,6],[26,-65,3]])
      bg+=rect(x,z,w,2.3,'#52606a')
    bg+=txt(21,-54,'李公堤一期','#30534b',3.25)+txt(22,-57.5,'茶街','#994921',2.6)+txt(9,-45,'廊桥','#813f24',2.7)+txt(18,-30,'听潮埠','#30534b',3)
    bg += '<circle cx="20" cy="-74" r="6" fill="#fff5df" stroke="#e4694c" stroke-width="1.2"/>'
    for(let i=0;i<8;i++)bg+='<path d="M20 -74l'+6*Math.cos(i*Math.PI/4)+' '+6*Math.sin(i*Math.PI/4)+'" stroke="#e4694c" stroke-width=".55"/>'
    bg += txt(20,-82,'摩天轮','#813f24',3.5)
    map.innerHTML = bg + '<polyline id="walk16" fill="none" stroke="#aa532c" stroke-width="1.3" stroke-linecap="round" stroke-dasharray="2 2"/><g id="marker16"><circle r="5.4" fill="#f2763d" opacity=".25"/><path d="M0 5.6 L-2.6 1.2 L2.6 1.2Z" fill="#e75b2c" stroke="white" stroke-width=".7" stroke-linejoin="round"/><circle r="2.65" fill="#e75b2c" stroke="white" stroke-width="1"/></g>';
    grow.title=grow.ariaLabel='放大地图'
    game.map8=grow.onclick=()=>{
      area.classList.toggle('large')
      const big=area.classList.contains('large')
      grow.innerHTML=big?game.ICON7.minus:game.ICON7.plus
      grow.title=grow.ariaLabel=big?'收起地图':'放大地图'
    }
    home.onclick = () => {
      if (game.E13.running || game.playing9) return game.speak('活动进行中，结束后可自由走动');
      area.classList.remove('large');
      grow.innerHTML = game.ICON7.plus;
      game.goHome7();
    };
    map.onclick = e => {
      if (game.E13.running || game.playing9) return game.speak('活动进行中，结束后可自由走动');
      let pt = map.createSVGPoint();
      pt.x = e.clientX;
      pt.y = e.clientY;
      pt = pt.matrixTransform(map.getScreenCTM().inverse());
      let x = pt.x,
        z = pt.y;
      if (game.level !== 4) {
        if (game.level === 0) return game.speak('从庭院出门后可在小区走动');
        return game.speak('先出门，再点击地图散步');
      }
      area.classList.remove('large');
      grow.innerHTML = game.ICON7.plus;
      if(x>0&&Math.abs(z+74)<6)return game.jumpTo('wheel')
      if((x>4.8&&z<=-26&&z>=-68)||(x>0&&z<=-41&&z>=-64))return game.jumpTo('north')
      if(Math.hypot(x+24,z-12)<4)return game.jumpTo('park')
      const addr=game.homes16.find(([n,a,b])=>Math.abs(a-x)<4.4&&Math.abs(b-z)<3.8)
      if(addr)return game.neighborMenu(addr[0])
      if (game.m20.guest != null && Math.hypot(x - game.places20[game.m20.guest][0], z - game.places20[game.m20.guest][1]) < 4.2) return game.guest20();
      if (z < -86 && x > -96 && x < -58) return game.openCare8(x< -75?'clinic':'spa');
      if (Math.hypot(x + 101, z - 7) < 5) return game.villaMenu19();
      if(z>26&&x>-48&&x<-22)return game.goShop7('mall')
      if (z > 26 && x < -94 && x > -106) return game.goShop7('store19');
      if (z > 26 && x > -58 && x < -48) return game.goShop7('sell19');
      if (Math.hypot(x + 55, z + 25) < 3.9) return game.quick13('swing19');
      if (x > 0 && Math.abs(z + 18) < 4) return game.jumpTo('marina');
      if (z > 26) for (let [id] of game.shops17) if (Math.abs(x - game.errands17[id][3]) < 4.5) return game.goShop7(id);
      if (x < -138 && Math.abs(z + 36) < 11) return game.invite17('school');
      if (game.lin17 && Math.hypot(game.lin17.position.x - x, game.lin17.position.z - z) < 4.3) return game.invite17('lin');
      if (x > -41 && x < -17 && z > -5 && z < 14) return game.through15(false, false);
      let point = game.sights16.find(([n, a, b]) => Math.hypot(x - a, z - b) < 5);
      if (Math.abs(x + 63) < 9 && Math.abs(z + 30) < 7) point = game.sights16[2];
      let building = game.homes16.find(([n, a, b]) => Math.abs(x - a) < 4.4 && Math.abs(z - b) < 3.6);
      if (building) point = [building[0] + ' 幢', building[1], building[2] + 5.35];
      if (point) {
        let [n, a, b] = point;
        game.move(a, b);
        game.speak('去' + n);
        return;
      }
      game.move(x, z);
    };
  }
  function drawMap16() {
    let area = game.$('#district');
    area.hidden = game.wide11 || game.mini10 || game.level >= 5 || !!game.E13.props?.room;
    if (area.hidden || game.clock - game.lastMap16 < .09) return;
    game.lastMap16 = game.clock;
    let x = game.cat.position.x,
      z = game.cat.position.z;
    if (game.level === 0) {
      x = x * .78 - 29.7376;
      z = z * .55 + 5.2955;
    } else if (game.level !== 4) {
      x = -34;
      z = -6;
    }
    let g20 = game.m20.guest;
    game.$('#star20').style.display = g20 == null ? 'none' : '';
    if (g20 != null) game.$('#star20').setAttribute('transform', 'translate(' + game.places20[g20].slice(0, 2).join(' ') + ')');
    game.$('#lin17').style.display = game.lin17 ? '' : 'none';
    if (game.lin17) game.$('#lin17').setAttribute('transform', 'translate(' + game.lin17.position.x + ' ' + game.lin17.position.z + ')');
    game.$('#marker16').setAttribute('transform', 'translate(' + x + ' ' + z + ') rotate(' + (game.level === 4 || game.level === 0 ? -game.cat.rotation.y * 57.3 : 180) + ')');
    // The small disc is a moving window centred on Lion; the enlarged map shows the whole compound.
    let R = 26,
      vb = game.$("#district").classList.contains("large")?"-157 -101 194 148":x - R + ' ' + (z - R) + ' ' + 2 * R + ' ' + 2 * R;
    let map = game.$("#localMap");
    if (map.getAttribute("viewBox") !== vb) map.setAttribute("viewBox", vb);
    game.$('#walk16').setAttribute('points', game.level === 4 && game.moving.length ? [[x, z], ...game.moving.filter((p, i) => i % 5 === 0), game.moving.at(-1)].map(a => a.join(',')).join(' ') : '');
    game.$('#where16').textContent = game.level === 0 ? '庭院' : game.level !== 4 ? game.level + ' 楼' : z > 20 ? '南门街' : x < -132 ? '幼儿园' : x < -106 ? '西区' : x>=0&&z<-68?'北岸摩天轮':x>=0&&(z<-38||x>11&&z<=-26)?'李公堤':z < -41 ? '北区' : x < -49 ? z < -18 ? '儿童乐园' : '中心花园' : x > 0 ? '湖畔' : z < -6 ? '运动区' : '南区';
  }
  Object.assign(game, {
    initMap16,
    drawMap16
  });
  return function initialize() {
    game.lastMap16 = -1;
  };
}
