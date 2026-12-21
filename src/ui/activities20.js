export function registerActivities20(game) {
  let dock,receipt
  const away=()=>game.tourCode19||game.playing9||game.mini10||game.walk10||game.auto10||game.dining10||
    game.mischiefActive20||game.E13.running||game.dialog.open||game.pcKeys.open||game.compareOpen20||
    game.profileError19||game.wide11||game.$('#bench').open||!game.$('#planner13').hidden||
    game.$('#district').classList.contains('large')||document.getElementById('phone16')||document.body.classList.contains('inShot9')
  game.startFishing20=spot=>{
    if(game.tourCode19||game.E13.running||game.mischiefActive20||game.playing9)return
    game.resetKeys()
    if(Number.isInteger(spot))return game.firstCast21(game.banks21.find(b=>b.spot===spot))
    const bank=game.bank21()
    if(bank)return game.castHere21(bank)
    if(game.level===4&&game.bridgeRise12(game.cat.position.x,game.cat.position.z)>0)
      return game.castHere21(game.banks21.find(b=>b.name==='石拱桥'))
    return game.firstCast21()
  }
  // Only quick manual sessions get a recap. Never interrupt an activity queue.
  game.fishingRecap20=p=>{
    if(p?.skipReceipt21||p?.type!=='fish'||!p.manual||!p.caught||document.body?.nodeType!==1)return
    const catches=p.catches21||[]
    if(catches.length)receipt=catches
  }
  function openReceipt(){
    const items=receipt
    receipt=null
    const fish=items.reduce((a,b)=>a.grams>=b.grams?a:b)
    game.show('今天带什么回家？','这趟钓到 '+items.length+' 尾，最重的是'+fish.name+'。\n'+game.catchArea23(fish)+' · '+fish.cm+' 厘米 · '+fish.grams+' 克',[
      ['送进庭院鱼塘',()=>game.pondView21(fish.id)],['带去鱼缸',()=>game.aquarium20(fish.id)],['和好友比鱼',()=>game.compare20('',fish.id)],['再钓一轮',game.startFishing20],['收进鱼篓',()=>{}]
    ])
    const picture=document.createElement('div')
    picture.innerHTML=game.aquaticArt10(fish.name)
    picture.style.cssText='width:175px;margin:0 auto;max-width:65%'
    game.dialog.querySelector('h2').after(picture)
  }
  function mount(){
    dock=document.createElement('div')
    dock.id='play20'
    dock.setAttribute('role','group')
    dock.setAttribute('aria-label','垂钓与捣蛋')
    const options=[
      ['钓鱼',game.startFishing20,'<path d="M4 25L18 5Q24 1 26 8V18" fill="none"/><path d="M26 12q-5 4 0 10q5-6 0-10" fill="#f87d42"/><circle cx="10" cy="20" r="3" fill="#ffbf50"/><path d="M14 26q3-3 7 0t7 0" fill="none"/>'],
      ['钓位',()=>game.spots21(),'<path d="M4 10L12 6L21 10L28 6V23L21 26L11 23L4 26Z" fill="#93d9c6"/><path d="M11 7V23M21 10V26"/><path d="M17 18Q5 4 17 3Q29 4 17 18Z" fill="#fe9c6d"/><circle cx="17" cy="9" r="2" fill="white"/>'],
      ['鱼塘',()=>game.pondView21(),'<ellipse cx="16" cy="19" rx="14" ry="8" fill="#8ad5dc"/><path fill="#68b978" d="M17 19C-5 28 0 6 16 14L9 17Z"/><path fill="#ffa49b" d="M20 18Q12 17 11 9L16 11L20 4L24 11L29 9Q28 18 20 18Z"/>'],
      ['鱼缸',()=>game.aquarium20(),'<path d="M7 6H25Q34 18 23 26H9Q-2 18 7 6Z" fill="#ace8eb"/><path d="M6 6H26M4 12q5-2 12 0t12 0" fill="none"/><path d="M8 18q6-7 12 0l4-3v6l-4-3q-6 7-12 0" fill="#fa9b56"/>'],
      ['比鱼',()=>game.compare20(),'<path d="M8 8H3Q3 16 12 16M24 8H29Q29 16 20 16M16 20V26M10 27H22" fill="none"/><path d="M8 5H24V12a8 8 0 0 1-16 0Z" fill="#ffcc55"/><path d="M16 7l2 4 4 1-4 1-2 4-2-4-4-1 4-1Z" stroke="none" fill="#fffce0"/>'],
      ['拆家',()=>game.mischief20(),'<g fill="#fa9b71"><ellipse cx="6" cy="14" rx="3" ry="4"/><ellipse cx="12" cy="8" rx="3" ry="4"/><ellipse cx="20" cy="8" rx="3" ry="4"/><ellipse cx="26" cy="14" rx="3" ry="4"/><path d="M7 22Q16 6 25 22Q27 29 16 26Q5 29 7 22"/></g>']
    ]
    for(const [label,fn,art] of options){
      if(label==='拆家'&&game.profile19)continue
      const b=document.createElement('button')
      b.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true" stroke="#36534e" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">'+art+'</svg>'+label
      b.onclick=()=>{if(!away()){game.resetKeys();fn()}}
      dock.append(b)
    }
    document.body.append(dock)
  }
  game.activitiesTick20=()=>{
    if(document.body?.nodeType!==1||game.tourCode19)return
    if(!dock)mount()
    const hide=!(game.level===4||game.level===0||game.level===1||game.shop7==='cottage19')||!!away()
    if(dock.hidden!==hide)dock.hidden=hide
    if(!hide&&receipt)openReceipt()
  }
  // Resolve an invitation locally. Never put the recipient's private home ID in the shared card.
  game.openCatchLink20=raw=>{
    if(game.profile19)return game.compare20(raw)
    let homes=[]
    try{
      game.match20.decode(raw)
      const db=JSON.parse(localStorage.getItem('twogether.homes.v1'))
      homes=db.homes.filter(h=>/^[a-f0-9]{32}$/.test(h?.id))
    }catch{}
    if(!homes.length)return game.compare20(raw)
    game.show('用哪份鱼获应战？','不同小家的鱼获分开保存。',[
      ['Lion 的小家',()=>game.compare20(raw)],
      ...homes.map(h=>['个人小屋',()=>{
        location.hash='world-'+h.id+'~'+raw.slice(1)
        location.reload()
      }])
    ])
    const buttons=game.dialog.querySelectorAll('section button')
    homes.forEach((h,i)=>buttons[i+1].textContent=h.title+' · '+h.name)
  }
}
