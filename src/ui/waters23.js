export function registerWaters23(game){
  const names={lake:'湖泊',river:'河道',bay:'洄水湾',pit:'黑坑',sea:'近海'}
  const labels=['柳堤浅湾','湖边栈道','石拱桥','李公堤','湖心亭','听潮埠','南岸钓场','望湖角']
  const positions=[[15,19],[15,72],[19,39],[37,50],[42,14],[66,53],[48,78],[81,22]]
  const notes=['岸边水浅，第一次来先看浮漂。','顺着岸线抛到缓流，找一找鲫鱼。','石拱桥下两股水流交汇，江团爱贴底。','荷梗下常有鲤鱼，试试嫩玉米。','亭外湖面开阔，水温高时找草鱼。','盯住打转的泡沫，试试贴边搜黑鱼。','三尾称重，每天能领一次奖。','越过苏州城，去虚构的外海找灯塔。石斑鱼爱鲜虾。']
  const type=game.waterType23=b=>{
    if(!b)return 'lake'
    if(b.x>=88&&b.z<=-37)return 'sea'
    if(b.x>=42&&b.x<=62&&b.z>=-5.25&&b.z<0)return 'pit'
    if(b.x>=5&&b.x<=21&&Math.abs(b.z+46)<=3.12||b.name==='石拱桥')return 'river'
    if(b.name==='湖边栈道'||b.name==='听潮埠')return 'bay'
    if(b.name==='望湖角'&&b.x>121)return 'sea'
    return 'lake'
  }
  const format=(g)=>(g/1000).toFixed(2)+' kg'
  const pitProgress=()=>{
    const a=game.purse?.pit23
    return a?.day===game.day()&&Array.isArray(a.weigh)&&a.weigh.every(f=>Number.isSafeInteger(f.grams)&&f.grams>0&&f.grams<=20000&&typeof f.id==='string')?a:{day:game.day(),weigh:[]}
  }
  const pitHint=()=>{
    const a=pitProgress()
    return a.won?'今日达标 · '+format(a.total):'三尾称重 '+a.weigh.length+'/3 · '+format(a.weigh.reduce((v,r)=>v+r.grams,0))
  }
  game.scorePit23=(p,r)=>{
    p.pitNote23=''
    if(type(p.bank21)!=='pit'||!r.manual||!p.manual||game.tourCode19||!r.id||r.water23!=='pit')return
    const a=pitProgress()
    if(a.won||a.weigh.some(f=>f.id===r.id))return
    const weigh=[...a.weigh,{id:r.id,grams:r.grams}].slice(-3)
    const total=weigh.reduce((v,f)=>v+f.grams,0)
    const won=weigh.length===3&&total>=2000
    const changes={pit23:{day:game.day(),weigh,total,won}}
    if(won){
      changes.cash=game.purse.cash+16
      changes.log=[game.hm(game.nowMin())+'  南岸三尾赛 · '+format(total)+' +16',...(game.purse.log||[])].slice(0,30)
    }
    if(!game.commitCatch21(changes)){p.pitNote23='称重未保存';return}
    if(won)game.$('#wallet19').textContent='● '+changes.cash+'  ·  小镇'
    p.pitNote23=won?'三尾达标 · +16 金币':pitHint()
  }
  const top=b=>game.forecast23(b).slice(0,3)
  const perc=r=>Math.round(r.prob*100)+'%'
  function goTo(b){
    if(game.dialog.open)game.dialog.close()
    game.firstCast21(b)
  }
  // A schematic of the current quays. Pins go to the actual in-world banks.
  const chart=`<svg viewBox="0 0 510 355" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="inlet23" x1="0%" x2="100%" y1="90%" y2="0%"><stop stop-color="#98d1bd"/><stop offset=".65" stop-color="#5cabb5"/><stop offset="1" stop-color="#287695"/></linearGradient>
      <pattern id="chop23" width="78" height="47" patternUnits="userSpaceOnUse"><path d="M12 16q7 5 15 0t15 0M43 39l15 -1" stroke="#d9ffed" stroke-width="1.5" fill="none" opacity=".42"/></pattern>
      <g id="tree23"><ellipse cx="3" cy="3" rx="8" ry="6" fill="#6a9d70"/><circle r="7" fill="#94bf69"/><circle cx="-1" cy="-2" r="4" fill="#bfce73"/></g>
    </defs><rect width="510" height="355" fill="url(#inlet23)"/><rect width="510" height="355" fill="url(#chop23)"/>
    <g fill="#d2dca0" stroke="#f4e5b8" stroke-width="7" stroke-linejoin="round">
      <path d="M-8 -6H40L53 43L33 92L59 166L39 199L52 265L138 299L268 290L327 320L525 319V371H-9Z"/>
      <path d="M148 143Q148 118 190 130T270 129L321 143L312 189Q283 185 260 166L234 165Q210 155 188 158Q152 170 148 143Z"/>
      <path d="M522 82L477 84L421 106L367 110L354 173L379 200L332 227L309 260L381 285L493 271L521 283Z"/>
      <path d="M388 19q-6-14-24-9t-32 17q20 13 56-8zM476 44q-26 5-10 16t29-6z"/></g>
    <g stroke="#fff0c9" fill="none"><path d="M6 23L22 150L21 256Q20 312 118 321T251 322M180 141L300 151M367 253L453 255L471 191L442 124" stroke-width="9"/>
      <path d="M34 145Q90 110 158 141M221 139L217 83M161 298L212 257L293 262L311 302" stroke-width="5"/>
      <path d="M259 71Q309 49 328 94T432 45M147 254Q110 186 210 193T322 225" stroke-width="2.3" stroke-dasharray="4 8"/></g>
    <g fill="#b86546" stroke="#fff1d5" stroke-width="2"><path d="M203 83V62H231V83Z"/><path d="M193 68Q207 63 217 52Q226 64 240 68Z"/><path d="M408 130L415 100H423L429 130Z"/><path d="M404 102L419 93L434 102Z"/></g>
    <g fill="#52735c" font-size="13" font-weight="600" text-anchor="middle"><text x="126" y="341">苏州城</text><text x="434" y="214">风铃乐园方向</text></g>
    <g fill="#ecfff6" font-size="17" letter-spacing="4" text-anchor="middle"><text x="149" y="99">金鸡湖</text><text x="287" y="44">外海</text></g>
    ${[[13,44],[23,65],[13,112],[19,206],[12,222],[41,281],[75,297],[198,143],[275,151],[386,150],[408,157],[440,149],[462,119],[454,236],[407,251],[375,260],[265,316],[242,312]].map(([x,y])=>'<use href="#tree23" x="'+x+'" y="'+y+'"/>').join('')}
  </svg>`
  game.waterMap23=(where)=>{
    if(game.E13.running||game.tourCode19||game.playing9||game.mischiefActive20)return
    game.resetKeys()
    const here=game.bank21(), banks=game.banks21, wallet=game.purse
    let index=typeof where==='number'?where:banks.findIndex(b=>type(b)===where)
    if(!banks[index])index=Math.max(0,banks.findIndex(b=>b.name===here?.name))
    if(game.dialog.open)game.dialog.close()
    game.show('水域图','',[])
    const body=game.dialog.querySelector('section')
    body.innerHTML=`<div id="waters23"><header><strong>江湖钓行</strong><span></span><button>渔具店</button></header><div class="sheet23"><div class="chart23">${chart}</div><article><h3></h3><p></p><div class="catch23"></div><small></small><div class="when23"><button></button><button></button></div><button class="depart23"></button></article></div><footer></footer></div>`
    const root=body.firstChild,q=s=>root.querySelector(s),chartEl=q('.chart23')
    const live=()=>game.dialog.open&&root.isConnected&&wallet===game.purse&&!game.E13.running
    function cmd(el,fn){el.onclick=()=>{if(live()){game.dialog.close();fn()}}}
    cmd(q('header button'),game.openTackle23)
    const pins=banks.map((bank,i)=>{
      const el=document.createElement('button')
      el.style.left=positions[i][0]+'%';el.style.top=positions[i][1]+'%'
      el.textContent=labels[i];el.onclick=()=>{index=i;draw()};chartEl.append(el);return el
    })
    const choose=(label,fn)=>{
      const e=document.createElement('button');e.textContent=label;cmd(e,fn);q('footer').append(e)
    }
    if(here)choose('原地抛竿',()=>game.castHere21(here))
    choose('庭院鱼塘',()=>game.pondView21())
    choose('鱼获图鉴',()=>game.atlas10())
    choose('收起',()=>{})
    const [sky,hour]=q('.when23').querySelectorAll('button')
    sky.onclick=()=>{
      if(!live())return
      const options=['晴','多云','雾','雨','雷雨','雪']
      game.previewWeather(options[(options.indexOf(game.weatherKind())+1)%options.length]);draw()
    }
    hour.onclick=()=>{
      if(!live())return
      game.summerDay=false;game.fishPhase23=((game.fishPhase23??game.phase)+1)%4
      if(game.level===4)game.refreshTime(true)
      draw()
    }
    function draw(){
      const b=banks[index],t=type(b)
      pins.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===index)))
      q('header span').textContent=game.baitName23()
      q('h3').textContent=labels[index]+' · '+names[t]
      q('p').textContent=t==='pit'?pitHint()+'。最近三尾满 2 kg，今日首次达标奖励 16 金币。':notes[index]
      const rows=q('.catch23')
      rows.innerHTML=''
      for(const fish of top(b)){
        const r=document.createElement('div'),tag=document.createElement('b'),rate=document.createElement('span')
        tag.textContent=fish.name;rate.textContent=perc(fish)
        r.append(tag,rate);r.style.setProperty('--chance',perc(fish));rows.append(r)
      }
      q('small').textContent='常规抛竿的前三种鱼情。点下方按钮模拟天气和时段，本次有效。'
      const time=game.fishClock23().split(' · ')
      sky.textContent='天气 · '+time[0];hour.textContent='时段 · '+time[1]
      const go=q('.depart23')
      go.textContent='去'+labels[index]+'抛竿'
      cmd(go,()=>goTo(b))
    }
    draw()
    game.dialog.scrollTop=0
  }
  game.shoreBar23=p=>{
    const bar=p.row,h=p.hud21,bank=p.bank21,t=type(bank)
    if(!bar||!h)return
    for(const tab of p.tabs)tab.hidden=true
    bar.classList.add('bar23')
    const active=()=>game.E13.running&&game.E13.props===p&&!game.E13.paused&&p.stage==='aim'&&p.chargeAt==null&&!game.dialog.open
    const action=(title,fn)=>{
      const e=document.createElement('button');e.textContent=title
      e.onclick=()=>{if(active())fn()};bar.append(e);return e
    }
    const leave=fn=>{p.skipReceipt21=true;game.stop13();fn()}
    action('水域图',()=>leave(()=>game.waterMap23(game.banks21.findIndex(b=>b.name===bank.name))))
    action('换饵',()=>leave(game.openTackle23))
    const bait=action('打窝',()=>{
      const fresh=!game.chumActive23(bank)
      const result=game.chum23(bank)
      if(fresh&&game.chumActive23(bank))p.chumTime23=game.clock
      notify(result);last=''
    })
    const read=document.createElement('div');read.className='fishInfo23'
    h.place.append(read)
    let last='',until=0,notice='',next=-1
    function notify(msg){notice=msg;until=game.clock+3;next=-1}
    const brief=action('鱼情',()=>{
      const near=game.nearAngler23(bank.x,bank.z)
      notify(near?near.name+'说，'+near.tip:top(bank).map(f=>f.name+' '+perc(f)).join(' · '))
    })
    h.bar23=aim=>{
      read.hidden=!aim
      if(!aim||game.clock<next)return
      next=game.clock+.28
      const left=game.chumLeft23(bank),clock=game.fishClock23(),name=game.baitName23()
      const key=name+left+clock+p.caught
      if(key!==last){
        last=key;bait.textContent=left?'窝余 '+left:'打窝'
        const best=top(bank)[0]
        brief.textContent=best?best.name+' '+perc(best):'鱼情'
        brief.setAttribute('aria-label','鱼情 · '+brief.textContent)
      }
      const str=game.clock<until?notice:clock+' · '+name
      if(read.textContent!==str)read.textContent=str
      if(t==='pit'){
        h.bank.textContent='南岸钓场'
        const tip=pitHint()+' · 目标 2 kg'
        if(h.quest.textContent!==tip)h.quest.textContent=tip
      }
    }
  }
}
