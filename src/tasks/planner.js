export function registerTasksPlanner(game) {
  function update13() {
    let p = game.$('#activity13');
    if (!p) return;
    let q = game.E13.queue[game.E13.index],
      j = q && game.job13(q.id);
    p.hidden = !game.E13.running;
    if (game.E13.running && j) {
      game.$('#activityName13').textContent = j.name + (!q.instant10 && game.E13.queue.length > 1 ? ' · 待办 ' + (game.E13.queue.length - 1) : '');
      game.$('#activityInfo13').textContent = (game.E13.paused ? '已暂停 · ' : game.E13.stage === 'travel' ? '正在前往 · ' : '') + (game.E13.summary || '') + (game.E13.stage === 'action' && !game.E13.props?.bank21 ? '  ' + game.time13(q.seconds - game.E13.elapsed) : '');
      game.$('#stop13').textContent = q.id==='fish'&&q.manual?'收竿':'结束';
      game.$('#pause13').textContent = game.E13.paused ? '继续' : '暂停';
    }
  }
  function bind13() {
    game.$("#pause13").onclick = () => {
      game.E13.paused = !game.E13.paused;
      game.E13.lastWall = performance.now();
      if (!game.E13.paused && game.E13.retry) {
        let r = game.E13.retry;
        game.E13.retry = null;
        r();
      }
      update13();
    };
    game.$("#skip13").onclick = () => {
      if (game.E13.running) {
        game.E13.paused = false;
        finish13(true);
      }
    };
    game.$("#stop13").onclick = stop13;
  }
  function panel13() {
    const p = game.$('#planner13');
    p.hidden = !p.hidden;
    if (!p.hidden) {
      if (!game.E13.queue.length) schedule10 = false;
      drawPlanner13();
    }
  }
  // Location groups are independent of the subsystem that happens to run the job.
  const places10=[
    ['29 幢',['park','dinner','dad','mom','ball','dad19','eat','nap']],
    ['庭院与院门',['garden','harvest19','food19','post19']],
    ['北岸李公堤',['north','pier19']],
    ['湖畔栈道',['marina','fish','atlas','walk','cycle','tale20']],
    ['小区花园',['encounter','lin','kitten','puppy','flowers','clean','guest20']],
    ['24 幢',['visit19','can19','dry19','ride19']],
    ['球场与儿童乐园',['tennis','swing19']],
    ['菜市场',['shop','market19']],
    ['南门街',['store19','sell19','parcel','fruit','aid','bread']],
    ['北街宠物中心',['vet19','dogvet19','bath19','dogbath19']],
    ['西门',['bath','school']]
  ]
  const colors10=['#fae7cf','#dceee9','#e4eed2','#d9eef0','#e2eddf','#f7e0d4','#f9e7bd','#fae2c5','#f6e1d8','#dae8ef','#ebe3f4']
  const art10={
    pet:'<path fill="#fff4db" d="M10 26L12 8L25 17Q31 15 37 17L49 8L51 31Q51 48 30 48Q9 48 10 26Z"/><path d="M21 29V31M39 29V31M26 36Q30 41 34 36" stroke-width="3"/><path stroke="#e99277" d="M14 35H19M41 35H46" stroke-width="3"/>',
    home:'<path fill="#fff4da" d="M11 23H49V50H11Z"/><path fill="#e68b6b" d="M5 25L30 6L55 25L52 29L30 14L8 29Z"/><path fill="#8cc2a4" d="M18 50V33Q25 26 31 33V50ZM37 31H44V39H37Z"/>',
    flower:'<path d="M30 48V24M30 43Q16 44 12 33Q27 31 30 43M30 46Q35 32 48 36Q44 45 30 46" fill="#70ac77"/><path fill="#fa9281" d="M17 11L25 16L30 8L36 16L44 11Q47 30 31 30Q14 31 17 11Z"/>',
    letter:'<rect x="7" y="13" width="46" height="32" rx="5" fill="#fff2cc"/><path d="M10 15L30 33L50 15M10 42L22 28M50 42L38 28"/><circle cx="30" cy="31" r="6" fill="#e78365"/>',
    bowl:'<path d="M9 28Q29 6 51 28" fill="#fffcdf"/><path d="M7 27H53Q47 47 30 47Q12 47 7 27Z" fill="#56af9f"/><path d="M22 49H38M13 33H47M34 20L49 5M39 22L56 11"/>',
    sleep:'<path d="M40 37Q20 36 24 10C-8 20 15 62 40 37Z" fill="#ffca5a"/><path d="M44 10L47 18L54 21L47 24L44 31L41 24L34 21L41 18Z" fill="#fff5cd"/>',
    fish:'<path fill="#74b5c6" d="M15 27Q35 6 54 29Q34 51 15 33L6 42V19Z"/><path d="M39 18Q30 28 39 40M16 26L22 30L16 34"/><circle cx="43" cy="27" r="1.5" fill="#31574d"/><path d="M13 48Q19 44 25 48T37 48T49 48" stroke="#428d9f"/>',
    wheel:'<path d="M16 52L30 24L44 52M9 52H51M30 6V42M12 24H48M17 11L43 37M43 11L17 37"/><circle cx="30" cy="24" r="18"/><circle cx="30" cy="24" r="5" fill="#ffca5a"/><g fill="#e68a6c"><circle cx="30" cy="6" r="4"/><circle cx="12" cy="24" r="4"/><circle cx="48" cy="24" r="4"/><circle cx="30" cy="42" r="4"/></g>',
    ball:'<circle cx="30" cy="29" r="20" fill="#c4da65"/><path d="M12 21Q35 22 27 48M32 10Q26 32 48 37" stroke="#fff9de" stroke-width="4"/>',
    bath:'<path fill="#fff4dc" d="M8 25H52L47 45H13Z"/><path fill="#87cbc8" d="M7 21Q7 14 18 17Q22 4 31 17Q40 13 41 20Q53 16 54 25H6Z"/><path d="M16 46V49M44 46V49M12 31H48"/><circle cx="39" cy="9" r="4" fill="#fff"/>',
    vet:'<rect x="7" y="16" width="46" height="34" rx="7" fill="#fff7dc"/><path d="M20 16V9H40V16"/><path fill="#ed8269" d="M26 22H34V29H41V37H34V44H26V37H19V29H26Z"/>',
    basket:'<path fill="#8db982" d="M17 29Q2 3 25 16Q28 1 37 20Q55 10 47 27Z"/><path fill="#ffbf6b" d="M6 24H54L47 48H13Z"/><path d="M17 24Q30 -8 43 24M19 31L21 41M30 31V41M41 31L39 41"/>',
    book:'<path fill="#fff5d9" d="M7 12Q24 10 30 17Q36 10 53 12V44Q37 42 30 49Q23 42 7 44Z"/><path d="M30 17V49M12 20L23 22M12 27L23 29M36 33L48 31"/><path d="M38 13V26L42 23L46 25V12" fill="#ef8b6b"/>',
    car:'<path fill="#76bcb7" d="M6 28L14 13H44L52 28V43H6Z"/><path d="M11 26L17 17H41L46 26Z" fill="#fff9de"/><path d="M12 42V47H19V42M39 42V47H46V42" fill="#4f5850"/><circle cx="15" cy="34" r="4" fill="#ffe393"/><circle cx="43" cy="34" r="4" fill="#ffe393"/>'
  }
  const byIcon10={
    home:'north visit19 dad19 school post19',flower:'flowers garden clean walk',letter:'guest20 tale20 parcel',
    bowl:'dinner eat food19 can19 dry19 bread',sleep:'nap',fish:'fish marina sell19',wheel:'pier19 swing19',ball:'ball tennis puppy',
    bath:'bath bath19 dogbath19',vet:'aid vet19 dogvet19',basket:'shop market19 harvest19 fruit store19',book:'atlas',car:'park ride19 cycle'
  }
  function picture10(id,color){
    const key=Object.keys(byIcon10).find(k=>byIcon10[k].split(' ').includes(id))||'pet'
    return '<svg aria-hidden="true" viewBox="0 0 60 56" style="background:'+color+'" fill="none" stroke="#416055" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">'+art10[key]+'</svg>'
  }
  const styles10=`
    body #planner13{top:50%;bottom:auto;transform:translate(-50%,-50%);width:min(900px,95vw);height:min(680px,89dvh);max-height:93dvh;padding:20px;display:flex;flex-direction:column;gap:12px;overflow:hidden;border:3px solid #fffef8;background:#fffaf0;z-index:53}
    body #planner13 header{position:static;gap:8px;background:none;margin:0;font-size:20px}
    #planner13 header strong{margin-right:auto}
    #planner13 button{font-size:14px;min-height:36px}
    #planner13 button:hover{transform:none;filter:brightness(.966)}
    #planner13 #hidePlanner13{background:#f4e8d5;border-radius:50%;font-size:21px;width:36px;height:36px;padding:0}
    #planner13 #filter17{display:flex;overflow:auto;gap:6px;flex-shrink:0;margin:0;padding:0 0 4px;scrollbar-width:thin;scrollbar-color:#a7beb1 transparent}
    #planner13 #filter17 button{flex:0 0 auto;padding:8px 13px;border-radius:20px;font-size:13px}
    #planner13 #choices13{min-height:0;max-height:none;flex:1;display:block;overflow:auto;scrollbar-width:thin;padding-right:4px}
    #choices13 .cards10{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;padding-bottom:15px}
    #choices13 h3{font-size:14px;letter-spacing:1px;margin:0 0 8px;color:#467767}
    #planner13 #choices13 button{min-height:104px;display:grid;grid-template-columns:58px 1fr;align-items:center;column-gap:10px;row-gap:3px;border-radius:17px;background:white;box-shadow:inset 0 0 0 1px #e9e3d4,0 2px 0 #eddfc7;padding:11px;color:#224b41;line-height:1.35;font-size:15px}
    #planner13 #choices13 button:hover{box-shadow:inset 0 0 0 2px #699887}
    #planner13 #choices13 button svg{width:100%;height:auto;aspect-ratio:1;grid-row:1/4;border-radius:18px;padding:5px}
    #planner13 #choices13 button b{font-size:16px;line-height:1.3}
    #planner13 #choices13 small{font-size:12px;line-height:1.42;margin:0;color:#65726a}
    #choices13 i{font-style:normal;color:#99552b;font-size:12px}
    #planner13 .tools10{display:flex;align-items:center;flex-wrap:wrap;gap:8px;font-size:13px}
    #planner13 .tools10 label{display:flex;gap:4px;align-items:center;font-size:13px}
    #planner13 .tools10 select,#planner13 .tools10 input{font-size:13px;padding:4px}
    #planner13 .tools10 #custom13{width:75px}
    #planner13 .tools10 #clear13{margin-left:auto}
    #planner13 [hidden]{display:none!important}
    #planner13 #queue13{max-height:15dvh;font-size:13px;padding:5px 0;min-height:30px;scrollbar-width:thin;overscroll-behavior:contain}
    #planner13 .queueRow13{margin:3px 0;padding:2px 5px}
    #planner13 #queue13 button{min-height:30px}
    #planner13 #start13{background:#ecca83;color:#593f22}
    @media(max-width:770px){
      #choices13 .cards10{grid-template-columns:repeat(2,minmax(0,1fr))}
      body #planner13{padding:12px;gap:8px}
      #planner13 #choices13 button{grid-template-columns:44px 1fr;font-size:14px;column-gap:7px;padding:8px}
      #planner13 #choices13 button svg{padding:3px;border-radius:14px}
    }
    @media(max-width:530px){
      body #planner13 header{font-size:16px;gap:4px}
      #planner13 header button{padding:6px;font-size:12px}
      #planner13 #choices13 button{grid-template-columns:38px 1fr;align-content:start}
      #planner13 #choices13 button svg{grid-row:1/2;border-radius:11px}
      #planner13 #choices13 small,#planner13 #choices13 i{grid-column:span 2}
      #planner13 #choices13 i{margin-top:2px}
      #planner13 .tools10{gap:4px}
    }
    @media(max-height:510px){
      body #planner13{height:95dvh;padding:8px 12px;gap:4px;overflow:auto}
      #planner13 #choices13{flex:1 0 122px}
      #planner13 #queue13{flex:0 0 52px}
      #planner13 #filter17 button{padding:4px 10px;min-height:30px}
    }`
  const clock10=s=>[Math.floor(s/60)?Math.floor(s/60)+' 分':'',s%60?s%60+' 秒':''].filter(Boolean).join(' ')
  let activePlace10=-1,schedule10=false
  function drawPlanner13(){
    const p=game.$('#planner13')
    p.innerHTML='<style>'+styles10+'</style><header><strong>活动安排</strong><button id="multi10"></button><button id="start13">出发</button><button id="hidePlanner13" aria-label="收起">×</button></header><nav id="filter17" aria-label="活动地点"></nav><div class="tools10" id="controls10"><label>时长<select id="duration13"><option value="default">卡片默认</option><option value="10">10 秒</option><option value="60">1 分钟</option><option value="300">5 分钟</option><option value="1200">20 分钟</option><option value="1800">30 分钟</option><option value="3000">50 分钟</option><option value="custom">自定义秒数</option></select><input id="custom13" type="number" min="10" max="14400" value="90" aria-label="自定义秒数" hidden></label><label>姿态<select id="pose13"><option value="natural">自动切换</option><option value="four">四足行走</option><option value="upright">直立行走</option></select></label><label><input type="checkbox" id="loop13">循环</label><button id="clear13">清空</button></div><div id="queue13" aria-live="polite"></div><div id="choices13"></div>'
    const $=game.$,q=game.E13,choices=$('#choices13'),custom=$('#custom13'),duration=$('#duration13')
    const extras={
      dinner:['团圆晚餐','和家人一起围桌吃饭',()=>game.dinner10()],
      encounter:['小区巧遇','出门找街坊，遇见一段新故事',()=>game.encounter10()],
      atlas:['渔获图鉴','看看湖里还有哪些鱼等你发现',()=>game.atlas10()],
      north:['李公堤漫游','逛双桥，去湖心岛走走',()=>game.jumpTo('north')],
      marina:['水上码头','划船、桨板或去钓鱼',()=>game.jumpTo('marina')],
      park:['西郊乐园','在家门口选家人，坐车去风铃乐园',()=>game.jumpTo('park')],
      bath:['松风澡堂','找苏姨，帮忙调一池热汤',()=>game.jumpTo('bath')]
    }
    const seconds=j=>{
      if(!schedule10||duration.value==='default')return j.id==='fish'?60:j.seconds
      return duration.value==='custom'?Math.max(10,Math.min(14400,Math.round(+custom.value)||60)):+duration.value
    }
    function launch(j,id){
      if(game.playing9||game.shop7==='drive'){game.speak('先结束当前游戏或行程吧');p.hidden=true;return}
      if(schedule10){
        q.queue.push({id,seconds:seconds(j),manual:id==='fish'})
        game.persist13();drawQueue13();$('#queue13').scrollTop=$('#queue13').scrollHeight
        return
      }
      p.hidden=true
      if(q.running){game.speak('请先结束当前活动，或使用多项安排。');return}
      if(extras[id])return extras[id][2]()
      game.quick13(id,id==='fish')
    }
    function cards(){
      choices.replaceChildren()
      const known=new Set(places10.flatMap(row=>row[1]))
      const other=game.jobs13.filter(j=>!known.has(j.id)).map(j=>j.id)
      const sections=other.length?[...places10,['其他地点',other]]:places10
      sections.forEach(([name,ids],idx)=>{
        if(activePlace10!==-1&&idx!==activePlace10)return
        const group=document.createElement('div')
        group.className='cards10'
        for(const id of ids){
          const j=game.job13(id),special=extras[id]
          if(!j&&(!special||schedule10))continue
          const desc=special?.[1]||game.notes14[id]||''
          const delay=special?(id==='park'?'车程 14 秒':'自由体验'):clock10(seconds(j))
          const price=game.charges19[id]?'花费 '+game.charges19[id]+' 币':game.pay19[id]?'+'+game.pay19[id]+' 币':''
          const button=document.createElement('button')
          button.innerHTML=picture10(id,colors10[idx%colors10.length])+'<b>'+(special?.[0]||j.name)+'</b><small>'+desc+'</small><i>'+(schedule10?'＋ ':'')+[delay,id==='fish'?'手动':'',price].filter(Boolean).join(' · ')+'</i>'
          button.onclick=()=>{game.ding();launch(j,id)}
          group.append(button)
        }
        if(!group.children.length)return
        const heading=document.createElement('h3')
        heading.textContent=name
        choices.append(heading,group)
      })
    }
    function filters(){
      const nav=$('#filter17')
      nav.replaceChildren()
      for(const [i,[name,ids]] of [[-1,['全部']],...places10.entries()]){
        if(schedule10&&i!==-1&&!ids.some(id=>game.job13(id)))continue
        const b=game.btn('#filter17',name,()=>{
          activePlace10=i
          for(const el of nav.children){
            el.classList.toggle('solid13',el===b)
            el.setAttribute('aria-pressed',String(el===b))
          }
          cards();choices.scrollTop=0
        },activePlace10===i?'solid13':'')
        b.setAttribute('aria-pressed',String(activePlace10===i))
      }
      nav.querySelector('.solid13')?.scrollIntoView?.({inline:'nearest',block:'nearest'})
    }
    function layout(){
      $('#controls10').hidden=$('#queue13').hidden=!schedule10
      $('#multi10').classList.toggle('solid13',schedule10)
      filters();cards();drawQueue13()
    }
    $('#multi10').onclick=()=>{schedule10=!schedule10;layout()}
    $('#hidePlanner13').onclick=()=>p.hidden=true
    duration.onchange=()=>{custom.hidden=duration.value!=='custom';cards()}
    custom.oninput=cards
    $('#loop13').checked=q.loop
    $('#loop13').onchange=e=>{q.loop=e.target.checked;game.persist13()}
    $('#pose13').value=q.pose
    $('#pose13').onchange=e=>{q.pose=e.target.value;game.persist13()}
    $('#clear13').onclick=()=>{stop13();q.queue=[];game.persist13();drawQueue13()}
    $('#start13').onclick=()=>{
      if(q.queue.length){
        p.hidden=true
        if(!q.running)startTasks13()
      }
    }
    layout()
  }
  function drawQueue13() {
    let q = game.$('#queue13');
    if (!q) return;
    const count=game.E13.queue.length
    game.$('#start13').hidden=!schedule10||!count
    game.$('#start13').textContent=game.E13.running?'返回活动':'出发 · '+count
    game.$('#multi10').textContent=schedule10?'点选即玩':'多项安排'+(count?' · '+count:'')
    q.replaceChildren();
    if (!game.E13.queue.length) {
      q.textContent = '点下方卡片添加，按选择顺序出发。';
      return;
    }
    game.E13.queue.forEach((a, i) => {
      let line = document.createElement('div');
      line.className = 'queueRow13';
      let t = document.createElement('span');
      t.textContent = (i === 0 && game.E13.running ? '进行中 · ' : '') + game.job13(a.id).name + ' · ' + game.time13(a.seconds);
      let detail = document.createElement('small');
      detail.textContent = game.notes14[a.id];
      t.append(detail);
      line.append(t);
      let del = document.createElement('button');
      del.textContent = '×';
      del.ariaLabel = '移除 ' + game.job13(a.id).name;
      del.onclick = () => {
        if (game.E13.running && i === 0) stop13();
        if(game.E13.queue[i]===a)game.E13.queue.splice(i, 1);
        game.persist13();
        drawQueue13();
      };
      line.append(del);
      q.append(line);
    });
  }
  function startTasks13() {
    stop13();
    game.pins.forEach(p => p.el.hidden = true);
    game.auto10 = false;
    game.hideLabels = true;
    game.E13.running = true;
    game.E13.paused = false;
    game.cat.rotation.order = 'YXZ';
    game.E13.index = 0;
    game.E13.stage = 'travel';
    nextTask13();
    game.hud10();
  }
  function stop13() {
    if (!game.E13.running) return;
    if(game.E13.queue[0]?.instant10){game.fishingRecap20(game.E13.props);game.E13.queue.shift();game.persist13()}
    game.E13.running = false;
    game.E13.paused = false;
    game.E13.retry = null;
    cleanProps13();
    game.wake();
    game.cat.rotation.x = 0;
    game.cat.rotation.z = 0;
    game.E13.summary = '';
    update13();
    game.hud10();
  }
  function finish13(skipped = false) {
    game.E13.retry = null;
    let q = game.E13.queue[game.E13.index];
    if (q && !skipped) {
      game.settle19(q.id);
      let who = game.errands17[q.id]?.[5] || {
        dad: '爸爸',
        mom: '妈妈',
        tennis: '小波',
        ball: '姐姐',
        shop: '妈妈'
      }[q.id];
      if (who) {
        game.memory12(who, game.notes14[q.id]);
        game.data.mood = Math.min(100, game.data.mood + 6);
        game.stats();
      }
      game.award9('activity13' + q.id, game.job13(q.id).name, 'Lion 的日常');
      game.data.history13 ??= [];
      game.data.history13.unshift({
        name: game.job13(q.id).name,
        date: game.day(),
        seconds: q.seconds
      });
      game.data.history13 = game.data.history13.slice(0, 60);
      game.save();
    }
    if(q.instant10)game.fishingRecap20(game.E13.props)
    cleanProps13();
    game.wake();
    game.E13.queue.shift();
    if (!q.instant10 && game.E13.loop && !skipped && !['guest20', 'tale20'].includes(q.id) && !game.charges19[q.id] && q.id !== 'store19') game.E13.queue.push({
      ...q
    });
    game.E13.index = 0;
    game.persist13();
    if (q.instant10 || !game.E13.queue.length) {
      game.E13.running = false;
      if (game.level === 0) game.hideLabels = false;
      game.E13.summary = '';
      update13();
      game.hud10();
    } else nextTask13();
    drawQueue13();
    game.speak(game.job13(q.id).name + (skipped ? ' · 已跳过' : ' · 已完成' + game.result19), 3);
    if (!skipped && ['guest20', 'tale20'].includes(q.id)) {
      if (!game.E13.running && !game.dialog.open) game.show(q.id === 'guest20' ? '星邮差的礼物' : '奇遇完成' + game.result19, game.m20.lastText, [[q.id === 'guest20' ? '现在使用' : '查看背包', q.id === 'guest20' ? game.guest20 : game.bag], ['收好', () => {}]]);else game.speak(game.m20.lastText, 4);
    }
    if (!skipped && q.id === 'store19' && !game.dialog.open) game.closet19(true);
  }
  function cleanProps13() {
    game.E13.cue = null;
    game.E13.follow = null;
    game.E13.after = null;
    game.zoom = 1;
    const p = game.E13.props;
    if (!p) return;
    p.reset?.();
    if (p.npc) {
      let o = p.npc.o;
      o.rotation.x = 0;
      if (p.id === 'puppy') for (let j = 0; j < 4; j++) o.getObjectByName('Shin' + j).rotation.x = 0;
      if (p.id === 'kitten') o.getObjectByName('KittyHead').rotation.x = 0;
      if (game.errands17[p.id]?.[6] != null) o.rotation.y = Math.PI;
    }
    for (let g of p.remove || []) g.removeFromParent();
    game.E13.props = null;
    game.cat.rotation.x = 0;
    game.cat.rotation.z = 0;
    game.cat.rotation.order = 'YXZ';
    if (game.level === 1 && game.ball) game.ball.position.set(-1.36, .32, 1.79);
  }
  function move13(x, z, cb) {
    // Collidable grid route. It refuses to play the next action unless the destination was reached.
    game.move(x, z, () => {
      if (!game.E13.running) return;
      if (Math.hypot(game.cat.position.x - x, game.cat.position.z - z) > .8) {
        game.E13.summary = '前方有障碍，任务已暂停';
        game.E13.retry = () => move13(x, z, cb);
        game.E13.paused = true;
        update13();
        return;
      }
      cb?.();
    });
  }
  function toHome13(cb) {
    if (game.level === 1) return cb();
    if (game.level === 7) return game.leave7(() => game.toHome13(cb));
    if (game.level === 4) return game.through15(true, true, cb);
    if (game.level === 0) return game.through15(true, true, cb);
    // Stairs in the original house remain accessible through the existing interior.
    game.E13.summary = '走到楼梯口，回一楼';
    let down = () => {
      game.go(1, -5.69, 4.53);
      cb();
    };
    if (game.level === 2) return game.move13(5.21, 4.32, down);
    if (game.level === 3) return game.move13(.45, 3.76, down);
    down();
  }
  function toOutside13(x, z, cb) {
    if (game.level === 7) return game.leave7(() => game.toOutside13(x, z, cb));
    if (game.level === 4) {
      game.E13.summary = '沿小区道路前往' + (z === -14.8 ? '网球场' : z === 8.15 ? '菜店' : z === 14.6 ? '庭院' : '湖畔');
      game.move13(x, z, cb);
      return;
    }
    if (game.level === 0) {
      let leave = () => game.move13(9.95, 15.84, () => {
        game.go(4, ...game.gate13);
        game.move13(x, z, cb);
      });
      if (game.cat.position.x < 8.4 && game.cat.position.z < -4.6) return game.move13(9.92, -6.56, leave);
      return leave();
    }
    if (game.level !== 1) return game.toHome13(() => game.toOutside13(x, z, cb));
    game.E13.summary = '从客厅推门出去';
    game.move13(...game.arrival13, () => {
      game.go(0, ...game.front13);
      game.E13.summary = '沿花径穿过连廊出门';
      game.move13(9.92, -6.56, () => game.toOutside13(x, z, cb));
    });
  }
  function nextTask13() {
    if (!game.E13.running) return;
    let q = game.E13.queue[game.E13.index];
    if (!q) return stop13();
    game.E13.stage = 'travel';
    game.E13.elapsed = 0;
    game.E13.summary = '准备出发';
    game.E13.lastWall = performance.now();
    game.E13.phaseAt = game.clock;
    game.wide11 = false;
    game.hideLabels = true;
    game.bonus19 = 0;
    let reason = game.gate19(q.id);
    if (reason) {
      game.E13.running = false;
      game.E13.queue.shift();
      game.persist13();
      update13();
      game.hud10();
      drawQueue13();
      game.show(game.job13(q.id).name, reason, [['打开背包', game.bag], ...(q.id === 'ride19' ? [['切到上午 10 点', () => {
        game.data.minute = 600;
        game.refreshTime(true);
        game.quick13('ride19');
      }]] : []), ['小镇', game.town19], ['活动清单', () => {
        game.$('#planner13').hidden = false;
        drawPlanner13();
      }]]);
      return;
    }
    if (q.id === 'tale20' && game.m20.choice == null) {
      game.E13.running = false;
      game.E13.queue.shift();
      game.persist13();
      update13();
      game.hud10();
      drawQueue13();
      game.guest20();
      return;
    }
    if (game.errands17[q.id]) {
      game.travel17(q.id);
      update13();
      return;
    }
    let start = () => game.beginAction13(q.id);
    if(q.id==='fish' && q.instant10 && q.manual && game.startBank21?.(start)){update13();return}
    if (q.id === 'ball' || q.id === 'dad' || q.id === 'mom') toHome13(() => move13(-1.3, 1.8, start));else if (q.id === 'garden') game.garden14(start);else if (q.id === 'nap') toHome13(() => move13(-3.29, 3.45, start));else if (q.id === 'eat') toHome13(() => move13(-4.83, .66, start));else if (q.id === 'fish') toOutside13(3.75, -9, start);else if (q.id === 'tennis') toOutside13(-22, -14.8, start);else if (q.id === 'cycle') toOutside13(-4, 11.7, start);else if (q.id === 'shop') toOutside13(-11, 8.15, start);else toOutside13(2.45, -1.25, start);
    update13();
  }
  Object.assign(game, {
    update13,
    bind13,
    panel13,
    drawPlanner13,
    drawQueue13,
    startTasks13,
    stop13,
    finish13,
    cleanProps13,
    move13,
    toHome13,
    toOutside13,
    nextTask13
  });
  return function initialize() {
    game.gate13 = [-22, 14.6];
    game.front13 = [-5.37, -5.1];
    game.arrival13 = [-5.37, -4.02];
  };
}
