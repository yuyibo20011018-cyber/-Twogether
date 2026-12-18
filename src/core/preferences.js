export function registerPreferences(game){
  const defaults={fps:0,meter:1,direction:0,reverse:0,speed:1,drag:1,invert:0,assist:1,doors:1,story:1,view:0,pace:6}
  const opts=game.opts={...defaults}
  let views={}
  try{
    const data=JSON.parse(localStorage.lionPreferences6)
    for(const k in defaults)if(Number.isFinite(data.opts[k]))opts[k]=data.opts[k]
    views=data.views||{}
  }catch{}
  const key=()=>game.level===7?game.shop7:String(game.level)
  const save=()=>{
    try{localStorage.lionPreferences6=JSON.stringify({opts,views});return true}catch{return false}
  }
  function setView(mode){
    if(game.playing9||game.E13.running||game.wide11||[5,6].includes(game.level))return
    const shop=game.level===7,street=game.level===4
    const values=mode===3?views[key()]:[
      [street?.06:shop?0:.39,street?.64:shop?.76:.88,1],
      [street?-.21:shop?0:.24,street?.5:shop?.63:.74,.85],
      [0,1.18,shop?1.12:1.29]
    ][mode]
    if(!values)return setView(0)
    ;[game.rot,game.tilt,game.zoom]=values
    game.manualView=mode!==0;game.shopStreet7=null;game.streetGoal=null
    game.storeView=false
  }
  game.preferredView=()=>{if(opts.view)setView(opts.view)}
  game.initPreferences=()=>{
    const $=game.$,panel=$('#bench'),note=$('#saved6')
    const groups=[
      ['画面',[['fps','帧率上限','0 跟随屏幕','30 30 FPS','45 45 FPS','60 60 FPS','90 90 FPS','120 120 FPS'],['meter','帧率显示','1 显示','0 隐藏']]],
      ['镜头',[['view','常用视角','0 舒适','1 近景','2 俯视','3 我的机位'],['pace','跟随速度','3 柔和','6 标准','11 快速'],['assist','进店自动拉近','1 开启','0 关闭'],['drag','旋转灵敏度','0 锁定','0.55 低','1 标准','1.5 高'],['invert','上下拖动','0 常规','1 反向']]],
      ['操作',[['direction','前进方向','0 跟随屏幕','1 地图北方','2 小猫朝向'],['reverse','前后键','0 W 前进 · S 后退','1 S 前进 · W 后退'],['speed','键盘步速','0.6 散步','1 正常','1.32 快跑']]],
      ['玩法',[['doors','走到门口','1 自动进入','0 点按进入'],['story','天气故事入口','1 显示','0 隐藏']]]
    ]
    const controls={}
    function status(msg){note.textContent=save()?msg:'本次生效，浏览器未允许保存'}
    function sync(){
      for(const k in controls)controls[k].value=String(opts[k])
      $('#fps').hidden=!opts.meter
      $('#recall6').disabled=!views[key()]
      $('#save6').textContent=views[key()]?'更新本场景机位':'记住本场景机位'
      $('#moveHint6').textContent=['W 朝屏幕上方，A 和 D 横移。','镜头转动后，W 仍指向地图北方。','A 和 D 转身，W 向前，S 倒退。'][opts.direction].replace(/W|S/g,k=>opts.reverse?(k==='W'?'S':'W'):k)
    }
    groups.forEach(([title,rows],i)=>{
      const tab=document.createElement('button'),page=$('#page6'+i)
      tab.textContent=title
      $('#tabs6').append(tab)
      tab.onclick=()=>{groups.forEach((_,j)=>$('#page6'+j).hidden=i!==j)
        for(const t of document.querySelectorAll('#tabs6 button'))t.classList.toggle('chosen',t===tab)}
      if(!i)tab.classList.add('chosen')
      for(const [k,name,...choices] of rows){
        const row=document.createElement('label'),s=document.createElement('select')
        row.textContent=name;row.append(s);$('#rows6'+i).append(row);controls[k]=s
        for(const item of choices){
          const o=document.createElement('option'),n=item.indexOf(' ')
          o.value=item.slice(0,n);o.textContent=item.slice(n+1);s.append(o)
        }
        s.onchange=()=>{
          opts[k]=Number(s.value)
          if(k==='view')setView(opts.view)
          if(k==='fps'){game.nextFrame=0;game.resetTiming()}
          if(k==='assist'&&!opts.assist)game.shopMix=0
          sync();status(k==='view'&&opts.view===3&&!views[key()]?'当前场景还没有机位，请先记住机位':'已保存到本机')
        }
      }
    })
    panel.ontoggle=()=>{game.resetKeys();if(panel.open){sync();note.textContent='更改自动保存到本机'}}
    $('#save6').onclick=()=>{
      if(game.wide11||game.playing9||game.E13.running||[5,6].includes(game.level))return status('请回到自由行走画面')
      views[key()]=[game.rot,game.tilt,game.zoom];opts.view=3;setView(3);sync();status('已记住角度和距离，按 R 可恢复')
    }
    $('#recall6').onclick=()=>{opts.view=3;setView(3);sync();status('已恢复本场景机位')}
    $('#close6').onclick=()=>panel.open=false
    $('#reset6').onclick=()=>{
      if(game.bench)game.finishBench('测试已停止')
      Object.assign(opts,defaults);setView(0)
      game.mode.value=game.r.isWebGLRenderer?'2':'0';game.mode.onchange()
      sync();status('设置已重置，保留机位和游戏进度')
    }
    sync()
    if(location.hash.endsWith('settings'))panel.open=true
  }
}
