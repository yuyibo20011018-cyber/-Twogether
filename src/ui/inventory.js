export function registerInventory(game) {
  // Tiny original vector illustrations, shared by the slots and the selected item.
  const art={
    yarn:'<circle cx="30" cy="32" r="21" fill="#ec9170"/><path d="M10 34Q23 35 36 12M12 41Q32 32 41 15M16 47Q22 38 48 25M30 12Q37 23 47 22M25 39Q40 38 49 30M22 43Q30 54 39 52Q59 47 55 56" fill="none"/>',
    feather:'<path d="M9 56L47 13" stroke-width="5" stroke="#a3643d"/><path d="M23 42Q18 11 51 6Q56 22 46 28L39 29L41 33Q34 41 23 42Z" fill="#70c6a9"/><path d="M22 43L45 16M37 25L36 17M32 32L40 30" fill="none"/><circle cx="19" cy="45" r="5" fill="#ffcb48"/>',
    bell:'<path d="M8 17Q30 28 55 13L52 25Q32 36 11 28Z" fill="#e98367"/><circle cx="32" cy="38" r="15" fill="#ffd266"/><circle cx="32" cy="42" r="3" fill="#564636"/><path d="M32 45V53M24 36Q25 31 30 30" fill="none"/>',
    rod:'<path d="M8 52L24 29Q39 10 52 11L52 40" stroke-width="3" fill="none"/><path d="M8 52L21 35" stroke="#af6634" stroke-width="7"/><circle cx="23" cy="43" r="7" fill="#7dbaad"/><circle cx="23" cy="43" r="2" fill="#fff6d0"/><ellipse cx="52" cy="39" rx="4" ry="9" fill="#f2886b"/><path d="M52 46V55Q44 59 45 50" fill="none"/>',
    sun:'<ellipse cx="32" cy="32" rx="18" ry="18" fill="#c2a8df"/><ellipse cx="32" cy="32" rx="29" ry="6" transform="rotate(-22 32 32)" fill="none"/><circle cx="39" cy="19" r="3" fill="#fff5db" stroke="none"/>',
    star:'<path d="M32 6L40 23L58 25L45 38L48 56L32 47L16 56L19 38L6 25L24 23Z" fill="#ffce64"/><path d="M26 31V34M38 31V34M29 39Q32 42 35 39" fill="none"/>',
    duck:'<ellipse cx="31" cy="40" rx="22" ry="15" fill="#ffda76"/><circle cx="36" cy="24" r="15" fill="#ffda76"/><circle cx="39" cy="21" r="2"/><path d="M48 23L58 27L48 30ZM14 36Q22 32 33 38Q24 52 14 36Z" fill="#f29c4a"/>',
    shroom:'<rect x="23" y="24" width="18" height="31" rx="8" fill="#fff2cc"/><path d="M8 31C8 4 53 2 56 30Q54 39 9 35Z" fill="#f28570"/><circle cx="21" cy="25" r="4" fill="#fff7c9"/><circle cx="38" cy="18" r="5" fill="#fff7c9"/>',
    donut:'<circle cx="32" cy="33" r="22" fill="#e6a051"/><circle cx="32" cy="30" r="21" fill="#eb9ba8"/><circle cx="32" cy="31" r="8" fill="#fff7d9"/><path d="M18 26L21 23M31 17L34 19M43 25L46 29M39 42L42 40M24 41L21 39" stroke="#fff8da" fill="none"/>',
    frog:'<ellipse cx="32" cy="33" rx="22" ry="17" fill="#9ccd7b"/><circle cx="20" cy="20" r="9" fill="#c8e597"/><circle cx="44" cy="20" r="9" fill="#c8e597"/><circle cx="20" cy="20" r="2"/><circle cx="44" cy="20" r="2"/><path d="M20 34Q32 46 44 34M32 50V57" fill="none"/>',
    fish:'<path d="M16 32Q36 6 56 31Q40 55 16 37L6 45V22Z" fill="#7bc4c7"/><circle cx="44" cy="30" r="2"/><path d="M39 20Q30 31 39 43M20 29L24 33L20 37" fill="none"/>',
    can:'<path d="M12 17V47Q31 57 52 47V17" fill="#faad84"/><ellipse cx="32" cy="17" rx="20" ry="7" fill="#c3e1cf"/><ellipse cx="32" cy="17" rx="6" ry="2" fill="#fff9ea"/><path fill="#fff9ea" d="M20 32L26 35Q36 26 44 36Q37 45 26 39L20 42Z"/>',
    dry:'<path d="M14 9H51L48 17L53 54H11L16 17Z" fill="#f5cb70"/><path d="M16 17H48M22 9V13M31 9V13M40 9V13"/><path d="M19 36L26 28L34 35L27 44ZM35 30L41 25L46 32L40 37Z" fill="#fff2d2"/>',
    coat:'<path d="M23 11L9 17L4 29L15 34L19 29V52H46V29L50 34L60 29L54 17L41 11Q32 25 23 11Z" fill="#82bbbc"/><path d="M23 11L31 29L41 11M20 44H45" fill="none"/><circle cx="32" cy="34" r="4" fill="#ffd66c"/>',
    mail:'<rect x="7" y="15" width="50" height="35" rx="5" fill="#ffebc9"/><path d="M8 18L32 37L56 18M9 48L24 31M55 48L40 31" fill="none"/><circle cx="32" cy="34" r="7" fill="#ec775a"/>',
    album:'<rect x="13" y="8" width="39" height="47" rx="5" fill="#90bfa4"/><path d="M21 9V55M12 20H16M12 32H16M12 43H16"/><path d="M36 19L40 26L48 28L42 34L43 42L36 38L29 42L30 34L25 28L33 26Z" fill="#ffda79"/>',
    gift:'<path d="M31 23Q8 21 15 11Q23 4 31 23Q37 4 47 11Q53 21 31 23Z" fill="#eb755e"/><rect x="12" y="27" width="40" height="27" rx="4" fill="#ffcd76"/><rect x="8" y="21" width="48" height="11" rx="3" fill="#f8ac6d"/><path d="M28 21H36V54H28Z" fill="#e97460"/>',
    leaf:'<path d="M27 54Q0 18 15 18Q13 8 25 13Q33 2 41 14Q57 10 51 25Q64 31 39 52Z" fill="#8fbe68"/><path d="M31 52L20 29L30 36L32 19L35 37L47 27L38 53Z" fill="#eef3cf"/>',
    pumpkin:'<path d="M33 21Q28 15 38 7" stroke-width="6" stroke="#628b57" fill="none"/><ellipse cx="32" cy="35" rx="24" ry="17" fill="#fcaa4e"/><ellipse cx="32" cy="35" rx="12" ry="18" fill="#ffd478"/>',
    fruit:'<circle cx="32" cy="35" r="19" fill="#ee8266"/><path d="M29 20L23 13L32 14L41 5L39 14L48 18Z" fill="#7eb366"/><path d="M19 33L22 28" stroke="#ffeedc" stroke-width="4"/>',
    bread:'<path d="M15 31Q2 15 22 11H42Q62 15 49 31V49Q49 54 43 54H21Q15 54 15 49Z" fill="#e99f55"/><path d="M21 29Q10 17 23 17H41Q54 17 43 29V47H21Z" fill="#fff0b8"/>'
  }
  function icon(id){
    const [key,tone]=id.split('.')
    const shape=tone?art[key].replace('#82bbbc','#'+tone):art[key]
    return '<svg aria-hidden="true" focusable="false" viewBox="0 0 64 64" stroke="#704833" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.3">'+shape+'</svg>'
  }
  const toys=[
    ['yarn','珊瑚毛线球','跟着 Lion 一路弹跳，毛线头也跟着转。'],
    ['feather','薄荷羽毛棒','晃一晃，小羽毛会在 Lion 耳边打转。'],
    ['bell','金铃铛','响三声小铃，叫 Lion 一起出去玩。']
  ]
  let last=-Infinity
  function play(id){
    if(game.prop)game.prop.removeFromParent()
    const e=game.egg,h=game.hoop
    const toy=game.prop=game.makeObj13(g=>{
      g.userData.pocket=id
      if(id==='yarn'){
        e(0xe97461,0,0,0,.59,.59,.59)
        for(let j=0;j<5;j++)h(0xffbc87,0,0,0,.286,.017).rotation.set(j*.72,.1*j,.45)
        e(0xee8762,.31,-.11,0,.38,.052,.05,-.31)
      }else if(id==='feather'){
        game.cyl(0x98683c,0,0,0,.055,.75).rotation.z=-.58
        for(let i=0;i<3;i++)e([0x4eac8d,0x99dfc0,0xffaa80][i],.22+.076*i,.43,0,.135,.51,.12,-i*.56)
        e(0xffbd34,.15,.25,0,.19,.19,.19)
      }else{
        h(0xe27557,0,.13,0,.32,.059)
        e(0xffca47,0,-.06,.28,.45,.45,.45)
        e(0x694139,0,-.13,.48,.075,.087,.058)
        for(const [j,tone] of [880,1108,1318].entries())setTimeout(()=>{if(game.prop===g)game.ding(tone)},j*170)
      }
    })
    toy.position.copy(game.cat.position)
    const gain=game.clock-last>12?5:0
    if(gain)last=game.clock
    game.effect(['毛线球，别跑！','爪子一伸，抓到啦！','叮，叮，叮！'][toys.findIndex(t=>t[0]===id)],'mood',gain)
    game.save()
  }
  function items(){
    const rows=[],wallet=game.purse,mail=game.m20,market=game.shopping
    const add=(category,art,name,n,hint,verb,run,active=false)=>rows.push({category,art,name,n,hint,verb,run,active})
    const shop=()=>game.quick13('store19')
    for(const [id,title,desc] of toys){
      const on=game.prop?.userData?.pocket===id
      add('玩具',id,title,1,desc,on?'收回玩具':'拿出来玩',()=>{if(on){game.prop?.removeFromParent();game.prop=null}else play(id)},on)
    }
    add('玩具','rod','湖畔鱼竿',1,'去湖边试试手气。钓到的鱼会放进鱼篓。','手动钓鱼',()=>game.quick13('fish',true))
    if(game.quayCount13())add('纪念','album','北岸手作册',game.quayCount13(),'已带回 '+game.quayCount13()+' / 6 件手作纪念品。','翻开手作册',game.quayIndex13)
    add('纪念','fish','渔获图鉴',1,'按钓点查阅水中居民，记录每一种渔获的最大尺寸。','翻开图鉴',()=>game.atlas10())
    add('纪念','mail',mail.item!=null?game.tales20[mail.item][0]:'星邮差',mail.item!=null?1:null,mail.item!=null?'做个选择，开启这一段奇遇。':mail.guest!=null?'阿遥在'+game.places20[mail.guest][2]+'等你。':'下一班星邮车在路上。',mail.item!=null?'开启奇遇':'查看留言',game.guest20)
    for(const [i,name] of ['来喜罐头','鸡肉冻干'].entries()){
      const n=wallet.food[i]
      add('食物',i?'dry':'can',name,n,n?'带去 24 幢，和来喜一起分享。':'桃桃宠物店有售，每份 '+(i?3:5)+' 金币。',n?'去喂来喜':'去宠物店',n?()=>game.quick13(i?'dry19':'can19'):shop)
    }
    add('食物','fish','鱼篓',wallet.fish.length,'鱼获共值 '+game.fishVal19()+' 金币。可按长度和价格查看。','查看鱼获',()=>game.show('鱼篓',wallet.fish.map(f=>f.name+' · '+f.len+' cm · '+f.price+' 币').join('\n')||'还没有鱼获',[[wallet.fish.length?'去卖鱼 · '+game.fishVal19()+' 币':'湖边钓鱼',()=>game.quick13(wallet.fish.length?'sell19':'fish',!wallet.fish.length)],['渔获图鉴',()=>game.atlas10()],['回背包',game.bag]]))
    for(const [i,[name]] of game.seeds19.entries())add('食物',['leaf','fruit','pumpkin'][i],name,wallet.veg[i],'菜篮共值 '+game.vegVal19()+' 金币。成熟后可以去市集出售。',wallet.veg[i]?'出售整篮':'去菜园',()=>wallet.veg[i]?game.quick13('market19'):game.farm19())
    for(const i of wallet.owned){
      const on=i===wallet.wear
      add('装扮','coat.'+(game.suits19[i][2]??0x82bbbc).toString(16).padStart(6,'0'),game.suits19[i][0],1,on?'这是 Lion 现在穿着的衣服。':'已经收在衣橱里，可以随时换上。',on?'打开衣橱':'立即换装',()=>{if(on)return game.closet19();wallet.wear=i;game.dress19();game.save();game.speak('换上了'+game.suits19[i][0])},on)
    }
    for(const i of game.data.gifts)add('玩具',['fish','sun','duck','shroom','donut','star','frog'][i]||'gift',game.toys[i],1,'爸爸带回的小礼物，可以跟着 Lion 一起飞。','带上它',()=>game.equip(i))
    add('纪念','gift','爸爸的礼物',game.data.gifts.length,'已经收集 '+game.data.gifts.length+' / 7。去看看爸爸今天带了什么。','去看看',game.oldBag20)
    add('纪念','album','奇遇纪念册',mail.collection.length,'收集进度 '+mail.collection.length+' / 6，记下每一次奇遇。','翻开纪念册',()=>game.show('奇遇纪念册',(mail.collection.join('、')||'星邮差会带来第一件道具。')+'\n\n'+mail.history.join('\n'),[['回背包',game.bag]]))
    for(const p of market.catalog){
      const n=market.count(p.id)
      add('礼物',({水果:'fruit',面包:'bread',茶饮:'leaf',文具:'mail'})[p.category]||'gift',p.name,n,p.friend+'喜欢这份礼物。'+(n?'每天每人可送一份。':'街坊小铺售 '+p.price+' 金币。'),n?'送给'+p.friend:'去街坊小铺',()=>{if(!n)return game.openMarket();game.openGifts(market.give(p.id,p.friend).message)})
    }
    return rows.sort((a,b)=>Number(a.n===0)-Number(b.n===0))
  }
  const css=`
  dialog:has(#pack9){width:min(786px,95vw);max-width:none;padding:20px;background:#fff9e9;border:3px solid #fffef8;border-radius:25px}
  dialog:has(#pack9) #close{z-index:2;background:#eee4d2;color:#295548}
  dialog:has(#pack9) section>h2{margin:0 110px 15px 0;text-align:left;color:#234d42;font-size:22px}
  dialog:has(#pack9) section>button:not(#close){margin:14px 5px 0;padding:8px 15px;background:#efe5cf;color:#4e5b48;border-radius:12px;font-size:14px;box-shadow:none}
  #pack9{color:#285648;font-size:15px;text-align:left}
  #pack9 button{color:inherit;font-size:inherit;line-height:1.3;margin:0;padding:0;font-weight:bold}
  #pack9 .gold9{position:absolute;right:58px;top:14px;border-radius:24px;background:#ffedb3;color:#85551d;padding:6px 14px}
  #pack9 .cats9{display:flex;gap:4px;margin-bottom:14px;padding:4px;background:#ede8d5;border-radius:16px}
  #pack9 .cats9 button{flex:1;white-space:nowrap;padding:9px 0;background:transparent;border-radius:13px}
  #pack9 .cats9 [aria-pressed=true],#pack9 .detail9 button{background:#296652;color:white}
  #pack9 .body9{display:grid;grid-template-columns:1fr 213px;gap:14px}
  #pack9 .grid9{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:7px;align-content:start;max-height:min(51dvh,342px);overflow:auto;scrollbar-width:thin;padding:2px 4px 2px 2px;overscroll-behavior:contain}
  #pack9 .grid9 button{position:relative;background:#f3e7ce;border-radius:15px;border:2px solid transparent;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:3px;min-height:95px;font-size:13px;overflow-wrap:anywhere;padding:6px 2px}
  #pack9 .grid9 button:hover{transform:none;background:#e4eedb}
  #pack9 .grid9 button[aria-pressed=true]{background:#d9eddd;border-color:#327761;box-shadow:0 2px #85b394}
  #pack9 .grid9 svg{width:54px;max-width:88%;filter:drop-shadow(0 2px #84563622)}
  #pack9 .grid9 small{position:absolute;top:3px;right:3px;background:#fffaf0;color:#705337;border-radius:12px;padding:1px 5px;font-size:11px}
  #pack9 .grid9 [data-on=true] small{color:white;background:#36725e}
  #pack9 .grid9 [data-empty=true] svg{opacity:.5}
  #pack9 .detail9{display:flex;flex-direction:column;align-items:center;text-align:center;background:#e4efdf;padding:18px 15px;border-radius:19px;gap:6px}
  #pack9 .detail9 svg{width:106px;background:#fff9e8;border-radius:50%;padding:9px;margin-bottom:4px}
  #pack9 .detail9 strong{font-size:19px}
  #pack9 .detail9 span{font-size:13px;color:#42725f}
  #pack9 .detail9 p{font-size:14px;margin:4px 0 8px;color:#4c5b50;line-height:1.5}
  #pack9 .detail9 button{width:100%;padding:11px 4px;border-radius:13px;margin-top:auto}
  #pack9 button:disabled,dialog:has(#pack9) section>button:disabled{opacity:.63;cursor:default}
  @media(max-width:700px){
    dialog:has(#pack9){padding:16px 10px 12px}
    #pack9{font-size:13px}
    #pack9 .cats9{gap:0;margin-bottom:10px}
    #pack9 .grid9{grid-template-columns:repeat(4,minmax(0,1fr));max-height:41dvh;gap:5px}
    #pack9 .grid9 button{font-size:12px;min-height:78px}
    #pack9 .body9{grid-template-columns:1fr;gap:8px}
    #pack9 .detail9{display:grid;grid-template-columns:60px 1fr;gap:4px 8px;text-align:left;padding:11px}
    #pack9 .detail9 svg{width:58px;grid-row:1/4}
    #pack9 .detail9 strong{font-size:16px}
    #pack9 .detail9 p{font-size:13px;margin:0}
    #pack9 .detail9 button{grid-column:1/-1;padding:9px 4px}
    dialog:has(#pack9) section>button:not(#close){margin:9px 3px 0;font-size:13px}
  }
  @media(max-height:515px) and (min-width:521px){
    dialog:has(#pack9){padding:10px}
    #pack9 .cats9{margin-bottom:6px}
    #pack9 .body9{grid-template-columns:1fr 178px;gap:6px}
    #pack9 .grid9{max-height:46dvh}
    #pack9 .detail9{display:flex;gap:2px;padding:8px;text-align:center}
    #pack9 .detail9 svg{display:none}
    #pack9 .detail9 p{font-size:12px}
  }`
  function el(tag,parent,text,cls){
    const node=document.createElement(tag)
    if(text!=null)node.textContent=text
    if(cls)node.className=cls
    parent?.append(node)
    return node
  }
  game.inventory9=()=>{
    const busy=game.E13.running||game.playing9
    game.show('Lion 的背包','',busy?[]:[['拾物藏品',()=>game.book17('items')],['礼物袋与邀约',()=>game.openGifts()],['金币账本',game.ledger19]])
    const panel=game.$('section'),root=el('div')
    root.id='pack9';el('style',root,css)
    panel.insertBefore(root,panel.querySelector('button'))
    el('span',root,'● '+game.purse.cash,'gold9')
    const tabs=el('div',root,null,'cats9'),body=el('div',root,null,'body9')
    const grid=el('div',body,null,'grid9'),detail=el('div',body,null,'detail9')
    detail.setAttribute('aria-live','polite')
    const all=items(),filters=['全部','玩具','食物','装扮','礼物','纪念']
    let prev,tab
    function pick(item,node){
      prev?.setAttribute('aria-pressed','false');prev=node;prev.setAttribute('aria-pressed','true')
      detail.innerHTML=icon(item.art)
      el('strong',detail,item.name)
      el('span',detail,item.category+(item.n!=null?'  ·  持有 '+item.n:'')+(item.active?'  ·  使用中':''))
      el('p',detail,item.hint)
      const use=el('button',detail,busy?'活动结束后使用':item.verb)
      use.disabled=!!busy
      use.onclick=()=>{if(!busy){game.dialog.close();item.run()}}
    }
    function filter(category,btn){
      tab?.setAttribute('aria-pressed','false');tab=btn;btn.setAttribute('aria-pressed','true')
      grid.replaceChildren();grid.scrollTop=0
      for(const item of all.filter(row=>category==='全部'||row.category===category)){
        const button=el('button',grid)
        button.innerHTML=icon(item.art)
        el('span',button,item.name)
        if(item.n!=null)el('small',button,item.active?'✓':'×'+item.n)
        button.dataset.on=String(item.active);button.dataset.empty=String(item.n===0)
        button.setAttribute('aria-pressed','false')
        button.onclick=()=>pick(item,button)
        if(grid.children.length===1)pick(item,button)
      }
    }
    for(const category of filters){
      const button=el('button',tabs,category)
      button.setAttribute('aria-pressed','false')
      button.onclick=()=>filter(category,button)
      if(category==='全部')button.onclick()
    }
    game.dialog.scrollTop=0
  }
}
