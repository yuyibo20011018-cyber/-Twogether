export function registerUiMinimap(game) {
  const sheets14 = {all:'-157 -101 312 148',town:'-157 -101 169 148',lake:'-4 -95 155 124'}
  let sheet14='all'
  function initMap16() {
    let area = game.$('#district'),
      map = game.$('#localMap'),
      bg = '';
    // Round minimap: a disc that follows Lion (north up), with magnifier +/− and a 回家 button underneath.
    let st = document.createElement('style');
    st.textContent = game.MAP7_CSS + `
      #district.large #disc7{width:min(95vw,calc((100dvh - 102px)*2.108),1160px);aspect-ratio:312/148;border-radius:21px}
      #district.large.town14 #disc7{width:min(95vw,calc((100dvh - 102px)*1.14),920px);aspect-ratio:169/148}
      #district.large.lake14 #disc7{width:min(95vw,calc((100dvh - 102px)*1.25),980px);aspect-ratio:155/124}
      body #district.large #where16,body #district.large #zoomout7,#district:not(.large) #regions14,#district #regional14{display:none!important}
      #district.large:not(.town14):not(.lake14) #localMap text{display:none}
      #district.large:not(.town14):not(.lake14) #regional14{display:inline!important}
      #district.large:not(.town14):not(.lake14) #localMap #regional14 text{display:inline;font-weight:800}
      #regions14{display:flex;background:#fffdf1;border-radius:22px;padding:3px;gap:2px}
      body #district #regions14 button{border-radius:20px;background:none;color:#315646;padding:6px 14px;font-size:14px;min-height:32px;font-weight:700}
      body #district #regions14 button[aria-pressed=true]{background:#266658;color:#fffdec}
      @media(max-width:560px){#district.large:not(.town14):not(.lake14) #regional14 text{font-size:8.8px}}
    `;
    document.head.append(st);
    let disc = document.createElement('div');
    disc.id = 'disc7';
    map.before(disc);
    disc.append(map);
    const tabs=document.createElement('div')
    tabs.id='regions14'
    disc.before(tabs)
    const regions=[]
    function select14(key){
      sheet14=key
      area.classList.toggle('town14',key==='town')
      area.classList.toggle('lake14',key==='lake')
      for(const [k,b] of regions)b.setAttribute('aria-pressed',String(k===key))
      if(area.classList.contains('large'))map.setAttribute('viewBox',sheets14[key])
    }
    for(const [key,title] of [['all','全域'],['town','小区'],['lake','李公堤']]){
      const button=document.createElement('button')
      button.textContent=title
      button.onclick=()=>select14(key)
      tabs.append(button)
      regions.push([key,button])
    }
    select14('all')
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
    home.title = game.profile19?'回小家':'回庭院换拖鞋的地方';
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
    bg += rect(0,-26,410,244,'#8bcad0',0)+rect(-100,-26,200,244,'#bad2ad',0)+rect(2.5,-33.5,5,105,'#d2ad81',0);
    let streets = [...game.streets16, [-13, -34, -13, 19], [-39, 16, -13, 16], [-13, 0, 0, 0], [-13, -12, 0, -12], [-13, -24, 0, -24], [-13, -34, 0, -34]];
    for (let [x, z, a, b] of streets) bg += rect((x + a) / 2, (z + b) / 2, Math.abs(x - a) + 3.25, Math.abs(z - b) + 3.25, '#f8f6e7', 1.4);
    for (let [n, x, z] of game.homes16) bg += rect(x, z + .78, 8.6, 7, '#8d9a87') + rect(x, z, 8.6, 7, '#f2e4d4') + txt(x, z + 1.07, n, '#72685b', 2.92);
    for (let [x, z, w, h] of [[-22, -11.5, 8, 11], [-24, -25, 12, 8], [-7, -18, 9, 8], [-7, -29, 9, 8]]) bg += rect(x, z, w, h, '#629c88') + rect(x, z, w, .37, '#fff');
    bg += rect(-63, -30, 18, 14, '#df995e', 4) + rect(-63, -8, 19, 11, '#82b674', 4) + rect(-34, -6, 12, 10, '#eece9f') + rect(-26, 7, 19, 13, '#96ba80') + rect(-9, 6, 5, 4, '#ec9264');
    bg += '<path d="M-22 16 V2 H-34 V-3" stroke="#fff7da" stroke-width="1.8" fill="none"/>';
    for (let [name, x, z] of [['乐园', -63, -29], ['花园', -63, -7], ['西门', -130, -34], ['南门', -76, 21], ['球场', -20, -19], ['菜店', -8, 9], ['湖畔', 5, -4]]) bg += txt(x, z, name);
    bg += '<circle cx="-32" cy="5" r="4.8" fill="#3585ee" stroke="white" stroke-width="1.2"/><path fill="white" d="M-35 5 L-32 2 L-29 5 H-30 V7 H-34 V5Z"/>' + txt(-33, 13, '29幢', '#15549f', 4);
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
    bg += '<g id="lin17"><circle r="2.8" fill="#834bb5" stroke="white" stroke-width=".8"/>' + '</g>';
    bg += rect(-23.6,12,8,6,'#30695b',2)+txt(-23.6,13,'车','#fff6d9',3.6)
    // Use the same shoreline slices as walking and rendering. No inferred north shortcut.
    for(const z of [-44,-64,-84])bg+=rect(-6,z,13,3,'#fff5df')
    for(let i=0;i<74;i++){
      const x=10+(i*59)%148,z=-100+(i*41)%144
      bg+='<path d="M'+x+' '+z+'q1 1 2 0t2 0" stroke="#b1e2df" stroke-width=".5" fill="none"/>'
    }
    for(const [l,r,a,b] of game.quays12)bg+=rect((l+r)/2,(a+b)/2,r-l,a-b,'#bdd69d',0)
    bg+=rect(13,-46,16,6,'#d9ac75',0)+rect(50,-55,3,12,'#d9ac75',0)+rect(50,-64,10,8,'#f6dfae',0)
    bg+='<path d="M2 -46H79V-17H111 M106 -17V-44H91V-58 M50 -46V-64 M2 -1.5H128 M79 -17V-1.5 M111 -17V-1.5" fill="none" stroke="#fff7da" stroke-linejoin="round" stroke-width="1.9"/>'
    bg+='<path d="M46 -62h8v-3l-4 -2 -4 2Z" fill="#876045"/><path d="M45 -65Q48 -65 50 -68Q52 -65 55 -65Z" fill="#374e56"/>'
    for(const [x,z,t] of [[50,-70,'湖心亭'],[13,-51,'石拱桥'],[31,-35,'李公堤'],[125,-24,'枇杷小馆'],[78,-30,'听潮埠'],[106,-43,'望湖角'],[65,-58,'望湖台'],[108,-69,'摩天轮'],[48,5,'南岸步道']])bg+=txt(x,z,t,'#30534b',3.5)
    for(let j=0;j<12;j++){
      const a=j*Math.PI/6,u=108+Math.cos(a)*7.2,v=-58+Math.sin(a)*7.2
      bg+='<path d="M108 -58L'+u+' '+v+'" stroke="#fffae4" stroke-width=".55"/>'+rect(u,v,2,2,['#bc5844','#245e6a','#dc9635'][j%3],.8)
    }
    bg+='<circle cx="108" cy="-58" r="7.2" fill="none" stroke="#e87352" stroke-width=".75"/><circle cx="108" cy="-58" r="1.6" fill="#e87352"/>'
    const stops=game.quayShops13.map(([,x,z],i)=>[x,z,['茶楼','绣坊','船点','书屋','评弹','照相'][i]])
    for(const [x,z,label] of stops){
      bg+=rect(x,z-3,7.6,4.6,'#476866',.7)+txt(x,z-2,label,'#603415',3.35)
      bg+='<circle cx="'+x+'" cy="'+z+'" r=".95" fill="#b85335" stroke="white" stroke-width=".4"/>'
    }
    bg+='<g id="regional14">'
    for(const [x,z,t,key] of [[-76,-87,'北街','town'],[-66,-31,'小区','town'],[-31,6,'我家','town'],[-75,35,'南门街','town'],[49,-73,'湖心亭','pavilion'],[108,-73,'摩天轮','wheel'],[40,-36,'李公堤','lake'],[94,-8,'东街','lake'],[40,13,'南岸步道','lake']]){
      const w=t.length*9+4
      bg+='<g data-zone="'+key+'">'+rect(x,z-2,w,12,'#fff9e4',5)+txt(x,z,t,'#235548',6.2)+'</g>'
    }
    bg+='</g>'
    map.innerHTML = bg + '<polyline id="walk16" fill="none" stroke="#aa532c" stroke-width="1.3" stroke-linecap="round" stroke-dasharray="2 2"/><g id="marker16"><circle r="5.4" fill="#f2763d" opacity=".25"/><path d="M0 5.6 L-2.6 1.2 L2.6 1.2Z" fill="#e75b2c" stroke="white" stroke-width=".7" stroke-linejoin="round"/><circle r="2.65" fill="#e75b2c" stroke="white" stroke-width="1"/></g>';
    grow.title=grow.ariaLabel='放大地图'
    game.overview14=()=>{
      area.classList.remove('folded')
      area.classList.add('large')
      select14('all')
      grow.innerHTML=game.ICON7.minus
      grow.title=grow.ariaLabel='收起地图'
    }
    game.map8=grow.onclick=()=>{
      if(!area.classList.contains('large'))return game.overview14()
      area.classList.toggle('large')
      const big=area.classList.contains('large')
      grow.innerHTML=big?game.ICON7.minus:game.ICON7.plus
      grow.title=grow.ariaLabel=big?'收起地图':'放大地图'
    }
    home.onclick = () => {
      if (game.E13.running || game.playing9) return game.speak('活动进行中，结束后可自由走动');
      area.classList.remove('large');
      grow.innerHTML = game.ICON7.plus;
      if(game.profile19)return game.enter19();
      game.goHome7();
    };
    map.onclick = e => {
      if (game.E13.running || game.playing9) return game.speak('活动进行中，结束后可自由走动');
      const zone=e.target?.closest?.('[data-zone]')?.dataset.zone
      if(zone==='town'||zone==='lake')return select14(zone)
      let pt = map.createSVGPoint();
      pt.x = e.clientX;
      pt.y = e.clientY;
      pt = pt.matrixTransform(map.getScreenCTM().inverse());
      let x = pt.x,
        z = pt.y;
      if(!zone&&area.classList.contains('large')&&sheet14==='all'&&innerWidth<560)
        return select14(x<=0?'town':'lake')
      if (game.level !== 4) {
        if (game.level === 0) return game.speak('从庭院出门后可在小区走动');
        return game.speak('先出门，再点击地图散步');
      }
      area.classList.remove('large');
      grow.innerHTML = game.ICON7.plus;
      if(zone==='wheel'||(Math.abs(x-108)<=9&&z>=-73&&z<=-49)||Math.hypot(x-91,z+58)<4)return game.jumpTo('wheel')
      if(zone==='pavilion'||(Math.abs(x-50)<=6&&z>=-74&&z<=-60))return game.jumpTo('pavilion')
      const shop=stops.findIndex(([u,v])=>Math.abs(x-u)<=4.3&&z>=v-6&&z<=v+1)
      if(shop>=0)return game.visitQuay13(shop)
      if(x>5){
        if(x<17&&Math.abs(z+18)<4)return game.jumpTo('marina')
        if(Math.abs(x-13)<6&&Math.abs(z+51)<3||Math.abs(x-31)<6&&Math.abs(z+35)<3)return game.jumpTo('north')
        if(Math.abs(x-125)<8&&Math.abs(z+24)<4)return game.jumpTo('supper15')
        if(Math.abs(x-78)<5.5&&Math.abs(z+30)<3)return game.move(78,-29)
        if(Math.abs(x-65)<6&&Math.abs(z+58)<3)return game.move(65,-53)
        if(Math.abs(x-48)<8&&Math.abs(z-5)<3)return game.move(48,-1.5)
        if(!game.onCauseway11(x,z))return game.speak('这里是湖面，请点堤岸或码头')
        return game.move(x,z)
      }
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
      vb = game.$("#district").classList.contains("large")?sheets14[sheet14]:x - R + ' ' + (z - R) + ' ' + 2 * R + ' ' + 2 * R;
    let map = game.$("#localMap");
    if (map.getAttribute("viewBox") !== vb) map.setAttribute("viewBox", vb);
    game.$('#walk16').setAttribute('points', game.level === 4 && game.moving.length ? [[x, z], ...game.moving.filter((p, i) => i % 5 === 0), game.moving.at(-1)].map(a => a.join(',')).join(' ') : '');
    game.$('#where16').textContent = game.level === 0 ? '庭院' : game.level !== 4 ? game.level + ' 楼' : z > 20 ? '南门街' : x < -132 ? '幼儿园' : x < -106 ? '西区' : x>=88&&z<=-37?'望湖角':x>=45&&x<=55&&z<=-60?'湖心亭':x>5&&z>=-5?'南岸步道':x>=71&&z>=-28?'东街':x>5?'李公堤':x>=0?'湖畔':z < -41 ? '北区' : x < -49 ? z < -18 ? '儿童乐园' : '中心花园' : z < -6 ? '运动区' : '南区';
  }
  Object.assign(game, {
    initMap16,
    drawMap16
  });
  return function initialize() {
    game.lastMap16 = -1;
  };
}
