export function registerCoreBoot(game) {
  function unpackFamily(encoded) {
    const block = atob(encoded),
      out = new Uint8Array(2599604);
    let i = 0,
      j = 0;
    function lengthOf(n) {
      if (n === 15) {
        let x;
        do {
          x = block.charCodeAt(i++);
          n += x;
        } while (x === 255);
      }
      return n;
    }
    while (i < block.length) {
      const tag = block.charCodeAt(i++),
        literal = lengthOf(tag >>> 4);
      if (i + literal > block.length || j + literal > out.length) throw Error('模型数据残缺');
      for (let k = 0; k < literal; k++) out[j++] = block.charCodeAt(i++);
      if (i === block.length) break;
      const back = block.charCodeAt(i++) + (block.charCodeAt(i++) << 8),
        count = 4 + lengthOf(tag & 15);
      if (!back || back > j || j + count > out.length) throw Error('模型数据异常');
      for (let k = 0; k < count; k++) {
        out[j] = out[j - back];
        j++;
      }
    }
    if (j !== out.length || new DataView(out.buffer).getUint32(8, true) !== j) throw Error('模型长度异常');
    return out.buffer;
  }
  async function boot11() {
    await lionStep(game.profile19?'正在打开你的小家':'正在唤醒 Lion', 36);
    let raw = unpackFamily(window.LionModel);
    window.LionModel = null;
    await lionStep('正在读取家庭模型', 54);
    let g = await new game.GLTFLoader().parseAsync(raw, '');
    game.family = g.scene;
    game.family.traverse(o => {
      if (o.isMesh) {
        o.castShadow = o.receiveShadow = true;
        if (o.name.startsWith('Blink')) game.eyes.push(o);
        if (o.name.startsWith('Paw')) game.feet.push(o);
      }
    });
    game.cat = game.family.getObjectByName('Lion');
    game.head = game.family.getObjectByName('KittyHead');
    game.tail = game.family.getObjectByName('Tail');
    game.scene.add(game.cat);
    game.people = ['Dad', 'Mom', 'Boy', 'Girl'].map(n => game.family.getObjectByName(n));
    game.spots = [[0, 13.12, 1.07], [1, -3.83, -1.93], [1, -1.61, -.78], [2, 2.58, -2.72]];
    game.people.forEach((o, i) => {
      o.scale.set(game.heights[i] * (i === 0 ? .95 : i === 1 ? .935 : 1), game.heights[i], game.heights[i]);
      game.btn('#family', game.names[i] + '<small>' + game.jobs[i] + '</small>', () => game.visit(i));
    });
    game.cat.scale.setScalar(game.size);
    game.avatar19();
    game.pairStart();
    game.animateFamily();
    game.stats();
    game.$('#pet').onclick = game.settings;
    game.$('#bag').innerHTML = game.icon('bag') + '背包';
    game.$('#bag').onclick = game.bag;
    game.$('#weather').onclick = game.timeMenu;
    for (let i of [3, 2, 1, 0, 4]) game.btn('#floors', i === 4 ? '湖畔' : i ? i + 'F' : '庭院', () => { if (game.E13.running) return game.speak("请先停止当前活动再换楼层"); if(game.level===7){game.shop7=null;game.keeper7=null;game.arm7=false} i === 0 ? game.go(0, 10.11, -5.69) : game.go(i) });
    game.btn("#tools", "手机", game.phone16, "card round").id = "open16";
    let audio = game.btn('#tools', game.icon(game.data.sound ? 'sound' : 'mute'), () => {
      game.data.sound = !game.data.sound;
      audio.innerHTML = game.icon(game.data.sound ? 'sound' : 'mute');
      game.save();
    }, 'card round');
    audio.title = '音效';
    game.btn('#tools', game.icon('camera'), () => {
      if (game.zoom === 1) {
        game.zoom = 2;
        game.rot = 0;
        game.tilt = 1.569;
        game.focus.set(0, 0, 0);
      } else {
        game.zoom = 1;
        game.rot = game.level === 1 ? .405 : .088;
        game.tilt = game.level === 1 ? .57 : .95;
      }
    }, 'card round').title = '俯瞰 / 跟随';
    game.btn('#tools', '◉', () => {
      game.hideLabels = !game.hideLabels;
      game.speak(game.hideLabels ? '隐藏互动标签' : '显示互动标签', 1);
    }, 'card round').title = '互动标签';
    game.btn('#tools', game.icon('help'), game.help, 'card round').title = '玩法';
    game.$('#where').style.cursor = 'pointer';
    game.$('#where').onclick = () => {};
    game.$('#where').title = '';
    let pref = 2;
    try {
      if (['0', '1', '2'].includes(localStorage.lionQuality)) pref = +localStorage.lionQuality;game.softPreference=localStorage.lionSoftQuality==="yes";
    } catch {}
    if (game.social12().ties['小霖']) {
      game.social12().ties['霖霖'] = (game.social12().ties['霖霖'] || 0) + game.social12().ties['小霖'];
      delete game.social12().ties['小霖'];
    }
    game.spawn20();
    game.$('#bag20').onclick = game.bag;
    game.$('#wallet19').onclick = game.town19;
    game.$('#wallet19').textContent = '● ' + game.purse.cash + '  ·  小镇';
    game.initMap16();
    game.choose(game.r.isWebGLRenderer || game.softPreference ? pref : 0);
    await lionStep('正在布置客厅', 76);
    if(game.profile19)game.enter19();else game.go(1);
    game.initPreferences()
    game.hideLabels = true;
    if(!game.profile19)game.dress19();
    await lionStep('正在绘制第一帧', 92);
    game.miniMode10(0);
    game.bind13();
    game.run.disabled = false;
    game.$('#load').remove();
    if(!game.profile19)game.speak(game.purse.check.Lion && Date.now() - game.purse.check.Lion >= 604800000 ? 'Lion 该去北区复查啦' : game.purse.check['来喜'] && Date.now() - game.purse.check['来喜'] >= 604800000 ? '来喜该去北区复查啦' : game.quest21().step===0?'爸爸换好池水啦，去柳堤钓一尾鱼吧！':'点「家里的心愿」，看看下一件事。', 5);
    if (['#summer','#soft-summer'].includes(location.hash))game.summerWalk()
    game.initForecast()
    const demo=location.hash.replace('#soft-','#')
    if(demo==='#rain'||demo==='#snow'){
      game.previewWeather(demo==='#rain'?'雨':'雪')
      game.summerWalk()
      if(demo==='#snow'){game.summerDay=false;game.go(0,9.9,-6.6)}
    }
    if(demo==='#shops'){game.jumpTo('mall');game.cat.position.set(-4.4,.08,-11.4);game.focus.set(-4.4,1,-14);game.tilt=.66;game.preferredView()}
    if (["#mall","#soft-mall"].includes(location.hash))game.jumpTo("mall")
    if(demo==='#fish')game.firstCast21()
    if(demo==='#pond21')game.afterStart9=()=>game.pondView21()
    if(demo==='#spots21'||demo==='#waters23')game.afterStart9=()=>game.waterMap23()
    if(demo==='#shop23')game.afterStart9=()=>game.openTackle23()
    const expedition={'#bay23':5,'#sea23':7,'#pit23':6,'#river23':2,'#lake23':3}[demo]
    if(expedition!=null){
      game.summerDay=true
      game.previewWeather('晴')
      game.firstCast21(game.banks21[expedition])
    }
    if(demo==='#bridge21')game.go(4,13,-44)
    // The direct sightseeing links are summer previews. Never change the saved climate.
    if(['#lotus22','#walk22','#bridge22','#causeway22','#pavilion22','#willow22'].includes(demo)){
      game.summerDay=true
      game.previewWeather('晴')
    }
    if(demo==='#willow22')game.firstCast21()
    if(demo==='#bridge22')game.firstCast21(game.banks21[2])
    if(demo==='#causeway22')game.firstCast21(game.banks21[3])
    if(demo==='#pavilion22')game.firstCast21(game.banks21[4])
    if(demo==='#walk22'){game.go(4,11.6,-46); game.eye22(true,-Math.PI/2)}
    if(demo==='#lotus22'){game.go(4,23.72,-40);game.eye22(true,-Math.PI-.26,.292,.259)}
    if(demo==='#home22')game.eye22(true)
    if(demo==='#market'){game.summerDay=true;game.go(4,-11.85,9.15);game.rot=-.53;game.tilt=.56;game.zoom=.94;game.preferredView()}
    if(demo==='#quay'||demo==='#album'){game.go(4,23,-46);game.afterStart9=demo==='#album'?game.lakeStory13:game.quayIndex13}
    if(/^#quay[0-5]$/.test(demo))game.openQuayDemo13(+demo.slice(-1))
    if(demo==='#summer15'){game.summerDay=true;game.summerLane15()}
    if(demo==='#artist15'){game.summerDay=true;game.lakeLens15(36.34,-43.24,-.19,.45,.63)}
    if(demo==='#vista15'){game.summerDay=true;game.go(4,50,-46);game.northView12()}
    if(demo==='#supper15'){game.summerDay=true;game.restaurant15()}
    if(demo==='#banks15'){game.summerDay=true;game.lakeLens15(54,-46,.37,.42,.84)}
    if(demo==='#lake14'){game.go(4,50,-46);game.aerial14()}
    if(demo==='#north'){game.go(4,50,-46);game.northView12()}
    if(demo==='#overview14'){game.go(4,50,-46);game.afterStart9=()=>game.overview14()}
    if(demo==='#pavilion')game.afterStart9=()=>game.jumpTo('pavilion')
    if(demo==='#wheel')game.afterStart9=()=>game.jumpTo('wheel')
    if(demo==='#marina')game.afterStart9=()=>game.jumpTo('marina')
    if(demo==='#car')game.go(4,-23.45,12.72)
    if(demo==='#guide'){game.arrive9('park');game.afterStart9=()=>game.parkGuide9?.()}
    if(demo==='#plan')game.afterStart9=game.panel13
    if(demo==='#atlas')game.afterStart9=()=>game.atlas10()
    if(demo==='#dinner')game.afterStart9=()=>game.dinner10()
    if(demo==='#chance'||demo==='#fire'){
      game.go(4,-76,14)
      game.afterStart9=()=>game.encounter10(demo==='#fire'?'fire':undefined)
    }
    if(demo==='#bag')game.afterStart9=game.bag
    if(demo==='#story')game.afterStart9=game.quest9
    if(demo==='#portrait'){game.enterHouse(24);game.petPortrait9?.()}
    if(demo==='#drive')game.afterStart9=()=>game.jumpTo('park')
    if(demo==='#park')game.arrive9('park')
    if(demo==='#bath')game.jumpTo('bath')
    if(demo==='#lin')game.enterHouse(24)
    if(demo==='#carry')game.go(4,-102.9,28.6)
    if(demo==='#cars')game.go(4,-51.6,28.6)
    if(demo==='#gate')game.go(4,-76,21)
    if(demo==='#walk'){game.previewWeather('晴');game.go(4,-76,14);game.join8('小波',2)}
    if(demo==='#rainwalk'){game.previewWeather('晴');game.go(4,-96,13.6);setTimeout(()=>game.previewWeather('雨'),3800)}
    if(demo==='#clinic'||demo==='#spa')game.openCare8(demo.slice(1))
    if(demo==='#pets')game.enterHouse(10)
    if(demo==='#street'){game.previewWeather('雨');game.go(4,-81,27.8)}
    if(demo==='#neighbors')game.directory()
    if(demo==="#smart16")game.phone16()
    if(demo==="#book17")game.book17()
    if(demo==="#race17")game.garage17()
    if(demo==="#bonds17")game.bonds17()[0].go()
    if(demo==="#visit17")game.enterHouse(17)
    if(demo==='#aquarium20')game.afterStart9=()=>game.aquarium20()
    if(demo==='#compare20')game.afterStart9=()=>game.compare20()
    if(demo==='#mischief20')game.afterStart9=()=>game.mischief20()
    const card=demo.replace(/^#world-[0-9a-f]{32}~fish20-/,'#fish20-')
    if(card.startsWith('#fish20-'))game.afterStart9=()=>game.openCatchLink20(card)
    requestAnimationFrame(game.tick);
    setInterval(() => {
      if (document.hidden || game.dialog.open || game.compareOpen20 || game.playing9 || game.level >= 5) return;
      game.data.time++;
      if (game.data.time % 60 === 0) {
        game.data.litter++;
        if (game.level === 1) game.poop.visible = true;
      }
      for (let k of ['water', 'food', 'mood']) game.data[k] = Math.max(0, game.data[k] - (k === 'water' ? 3 : 2));
      game.stats();
      let n = game.data.water <= 35 ? 'water' : game.data.food <= 35 ? 'food' : game.data.litter ? 'litter' : 'play';
    }, 60000);
  }
  Object.assign(game, {
    unpackFamily,
    boot11
  });
}
