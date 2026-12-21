export function registerDayView(game){
  let next=0,enabled=true,focus=0,stamp='',root,el
  const levels=['庭院','一楼','二楼','三楼']
  const css=`
  #dayView[hidden],#dayView [hidden]{display:none!important}
  #dayView{--x:max(14px,env(safe-area-inset-left));--r:max(14px,env(safe-area-inset-right));--y:calc(14px + env(safe-area-inset-top));--b:calc(16px + env(safe-area-inset-bottom));font:600 14px/1.4 system-ui;color:#324e44}
  #dayView button,body.lionDay #nav10,body.lionDay #bench:not([open]){background:#fffbebf7;color:#304d42;border:1px solid #fffbed;box-shadow:0 4px 0 #69431a18,0 6px 23px #633b1a1a;border-radius:24px}
  #dayView button{font:inherit;min-height:44px;cursor:pointer;display:flex;align-items:center;gap:8px;padding:8px 14px}
  #dayView button:focus-visible{outline:3px solid #ba6533}
  #dayView :is(.morning,.corner,.companion,.wish){position:fixed;z-index:24;display:flex;align-items:center;gap:8px}
  #dayView .morning{left:var(--x);top:var(--y)}
  #dayView .corner{right:var(--r);top:var(--y)}
  #dayView .companion{left:var(--x);bottom:var(--b)}
  #dayView .wish{right:var(--r);top:calc(var(--y) + 57px);background:#fffbedf7;padding:12px 14px;border-radius:20px;display:block;text-align:left;width:226px;box-shadow:0 6px 20px #49321825}
  #dayView .wish button{padding:0;background:none;box-shadow:none;border:0;min-height:44px;text-align:left;width:100%;justify-content:space-between}
  #dayView .wish .flip{font-size:12px;color:#98602f;letter-spacing:1px}
  #dayView .wish .visit{font-size:15px}
  #dayView .visit b{font:inherit;font-weight:700;white-space:nowrap}
  #dayView .visit i{font-style:normal;background:#307460;color:#fffbe4;font-size:16px;border-radius:50%;width:28px;justify-content:center;flex:none;text-align:center;line-height:28px}
  #dayView .wish small{display:block;font-size:12px;color:#62776a;margin-top:4px}
  #dayView .morning strong{font-size:19px;font-variant-numeric:tabular-nums}
  #dayView .sun{color:#c87326;font-size:22px;line-height:1}
  #dayView .coin{border-radius:50%;width:18px;background:#f5bf58;border:2px solid #db8b2e;color:#fff6c3;font-size:12px;line-height:14px}
  #dayView .companion button{border-radius:28px;padding:9px 14px 10px 9px;gap:12px}
  #dayView .companion svg{width:54px;height:54px;background:#f4da9d;border-radius:50%;object-fit:cover}
  #dayView .mood{text-align:left;min-width:145px;font-size:13px}
  #dayView .mood b{font-size:16px}
  #dayView .mood small{float:right;color:#6e7764;line-height:22px}
  #dayView .meters{display:flex;gap:10px;font-size:11px;margin-top:4px}
  #dayView .meters span{flex:1;white-space:nowrap}
  #dayView .meters em{display:block;height:5px;border-radius:8px;background:#e8e4d6;margin-top:3px}
  #dayView .meters i{display:block;height:100%;border-radius:inherit}
  #dayView #classic{font-size:12px}
  body.lionDay :is(#district,#fold18,#wallet19,#bag20,#destinations,#story5,#forecast,#pcTools,#bench:not([open])){display:none!important}
  body.lionDay:not(.mini10) #nav10{gap:3px;padding:5px;left:auto;right:max(14px,env(safe-area-inset-right));bottom:calc(16px + env(safe-area-inset-bottom));transform:none;border-radius:30px}
  body.lionDay:not(.mini10) #nav10 .d11{display:grid;align-content:center;gap:3px;width:70px;height:58px;border-radius:26px}
  body.lionDay:not(.mini10) #nav10 .d11:after{content:attr(aria-label);font:600 13px system-ui}
  body.lionDay:not(.mini10) #nav10 .paw{display:none}
  #dayView #backDay{position:fixed;z-index:23;right:var(--r);bottom:calc(var(--b) + 85px)}
  @media(max-width:770px),(max-height:510px){
    #dayView{--x:max(9px,env(safe-area-inset-left));--r:max(9px,env(safe-area-inset-right));--y:calc(8px + env(safe-area-inset-top));--b:calc(8px + env(safe-area-inset-bottom));font-size:12px}
    #dayView .corner,#dayView .morning{gap:4px}
    #dayView .morning strong{font-size:16px}
    #dayView button{padding:5px 10px;gap:5px}
    #dayView .wish{width:192px;top:calc(var(--y) + 50px);padding:3px 12px 8px}
    #dayView .wish .visit{font-size:13px}
    #dayView .companion button{gap:6px;padding:6px 10px 6px 6px}
    #dayView .companion svg{width:42px;height:42px}
    body.lionDay:not(.mini10) #nav10{right:max(9px,env(safe-area-inset-right));bottom:calc(8px + env(safe-area-inset-bottom));padding:4px;gap:1px}
    body.lionDay:not(.mini10) #nav10 .d11{width:58px;height:50px}
    body.lionDay:not(.mini10) #nav10 .d11:after{font-size:11px}
    #dayView #classic,#dayView #cash{display:none}
  }
  @media(max-width:520px){
    #dayView .companion{bottom:calc(var(--b) + 69px)}
    body.lionDay:not(.mini10) #nav10{left:var(--day-safe,9px);justify-content:space-around}
    body.lionDay:not(.mini10) #nav10 .d11{width:23%}
    #dayView #loc{position:fixed;left:var(--x);top:calc(var(--y) + 50px);max-width:calc(100vw - 218px);font-size:12px}
    #dayView .wish{width:min(192px,56vw)}
    #dayView #backDay{bottom:calc(var(--b) + 160px)}
  }
  @media(max-height:510px){
    #dayView .wish{width:196px}
    #dayView .wish .flip{min-height:32px}
    #dayView .wish .visit{min-height:43px}
  }
  `
  function wishes(){
    const q=game.quest21(), jobs=game.jobs17()
    const waiting=game.purse.fish?.some?.(f=>f?.manual&&!q.species.includes(f.kind))
    const job={
      title:['带一尾鱼回家','鱼塘的三位邻居','六种鱼的小画板','金鸡湖水族图鉴'][q.step],
      hint:q.short,who:['爸爸','妈妈','小波','Lion'][q.step],needs:[],
      fishing: (q.step?q.species.length+'/'+q.target+' 种':'手钓 1 尾')+(waiting?' · 去入塘':q.reward?' · +'+q.reward+' 金币':' · 去钓鱼'),
      go:()=>waiting?game.pondView21(game.pond20().bag.find(f=>f.manual&&!q.species.includes(f.kind))?.id):q.step?game.spots21():game.firstCast21()
    }
    return [job,...jobs]
  }
  function mount(){
    root=document.createElement('div')
    root.id='dayView'
    root.innerHTML='<style>'+css+'</style>'+ `
      <div class="morning"><button id="clockDay" title="家庭日程"><span class="sun"></span><strong></strong><span class="season"></span></button><button id="loc" title="去哪里"></button></div>
      <div class="corner"><button id="cash"><span class="coin">✦</span><span></span></button><button id="packDay">背包</button><button id="prefsDay">设置</button><button id="classic">原界面</button></div>
      <div class="wish"><button class="flip"><span>✦　家里的心愿</span><span></span></button><button class="visit"><span><b></b><small></small></span><i>›</i></button></div>
      <div class="companion"><button id="catDay"><svg viewBox="0 0 60 60" aria-hidden="true"><path fill="ivory" stroke="#bc8958" stroke-width="1.5" d="M10 28Q8 13 12 9Q15 8 23 17Q30 15 37 17Q46 8 49 9Q52 17 50 28C63 58 -3 58 10 28Z"/><path fill="#efa59b" d="M13 23L13 13L20 19M47 23L47 13L40 19M26 34Q30 31 34 34L30 37Z"/><g fill="#57473e"><circle cx="20" cy="31" r="3"/><circle cx="40" cy="31" r="3"/></g><path fill="none" stroke="#745946" stroke-width="1.4" d="M24 38Q27 42 30 37Q33 42 36 38M15 36L4 35M15 39L5 41M45 36L56 35M45 39L55 41"/></svg><div class="mood"><small></small><b></b><div class="meters"></div></div></button></div>
      <button id="backDay" hidden>试用新界面</button>`
    document.body.append(root)
    el=s=>root.querySelector(s)
    el('.meters').innerHTML=['饱腹','饮水','心情'].map((n,i)=>'<span>'+n+' <b style="font-size:11px"></b><em><i style="background:'+['#e39a48','#55a7b5','#d97476'][i]+'"></i></em></span>').join('')
    el('#catDay').onclick=()=>game.pet11()
    el('#clockDay').onclick=()=>game.agenda()
    el('#loc').onclick=()=>game.$('#destinations').click()
    el('#cash').onclick=()=>game.town19()
    el('#packDay').onclick=()=>game.bag()
    el('.flip').onclick=()=>{focus=(focus+1)%wishes().length;refresh()}
    el('.visit').onclick=()=>wishes()[focus].go()
    el('#classic').onclick=()=>toggle(false)
    el('#backDay').onclick=()=>toggle(true)
    el('#prefsDay').onclick=()=>game.show('小家设置','',[
      ['画质与操作',()=>game.$('#bench').open=true],['小镇 · '+game.purse.cash+' 金币',()=>game.town19()],
      ['四季与时间',()=>game.timeMenu()],['智能空间',()=>game.phone16()],['小区地图',()=>{game.$('#district').classList.remove('folded');game.$('#resize16').click()}],
      ['返回首页',()=>{location.hash='home';location.reload()}],['原界面',()=>toggle(false)],['返回',()=>{}]])
  }
  function toggle(v){enabled=v;next=0;game.dayViewTick()}
  function refresh(){
    const s=game.data,list=wishes(),j=list[focus],room=game.$('#where').dataset.t||levels[game.level]
    const time=game.hm(game.nowMin()),season=game.seasons[game.season]
    const key=[focus,j.done,j.hint,j.fishing,JSON.stringify(j.needs),s.name,s.food,s.water,s.mood,time,room,season,game.purse.cash,game.phase].join('|')
    if(stamp===key)return
    stamp=key
    el('.sun').textContent=game.night?'☾':'☀'
    el('.season').textContent=season+'日'
    el('strong').textContent=time
    el('#loc').textContent='29 幢 · '+room.replace(/^\dF\s*/,'').split(' · ')[0]+' ›'
    el('#cash span:last-child').textContent=game.purse.cash
    el('.flip span:last-child').textContent=(focus+1)+' / '+list.length+'　›'
    el('.visit b').textContent=j.title
    el('.visit small').textContent=j.who+' · '+(j.fishing||(j.done?'再去看看':j.needs.map(n=>n.name+' '+n.have+'/'+n.need).join('  ')))
    el('.mood b').textContent=s.name
    el('.mood small').textContent=s.water<=35?'想喝水':s.food<=35?'肚子饿了':s.mood<=45?'陪我玩吧':'自在'
    root.querySelectorAll('.meters span').forEach((span,i)=>{
      const v=Math.round([s.food,s.water,s.mood][i])
      span.querySelector('b').textContent=v
      span.querySelector('i').style.width=v+'%'
    })
  }
  game.dayViewTick=()=>{
    if(document.body?.nodeType!==1)return
    if(!root)mount()
    const ok=game.level>0&&!game.$('#district').classList.contains('large')&&!document.getElementById('phone16')&&game.level<4&&!game.mini10&&!game.playing9&&!game.E13.running&&!game.dining10&&!game.auto10&&!game.walk10&&!game.pcKeys.open&&!game.$('#bench').open&&game.$('#planner13').hidden&&!document.body.classList.contains('inShot9')
    if(root.hidden===ok)root.hidden=!ok
    const active=ok&&enabled
    if(document.body.classList.contains('lionDay')!==active)document.body.classList.toggle('lionDay',active)
    if(!ok)return
    if(el('#backDay').hidden!==enabled){
      el('#backDay').hidden=enabled
      for(const group of root.querySelectorAll('.morning,.companion,.corner,.wish'))group.hidden=!enabled
    }
    if(active&&game.clock>=next){next=game.clock+.5;refresh()}
  }
}
