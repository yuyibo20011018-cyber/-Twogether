export function registerAquarium20(game){
  // The view owns no fish. Every action deals in the original catch ID.
  const style=`
    dialog:has(#aqua20){width:min(880px,96vw);max-width:96vw;padding:14px;background:#fff6df;color:#285c57;overscroll-behavior:contain}
    dialog:has(#aqua20) #close{background:#f2e2bd;color:#8d5732;margin:0;z-index:2}
    #aqua20{font:600 14px/1.4 system-ui,"PingFang SC",sans-serif;text-align:left;min-width:0}
    #aqua20 header,#aqua20 footer,#aqua20 nav,#aqua20 form{display:flex;gap:8px;align-items:center}
    #aqua20 header{padding:0 42px 12px 6px}
    #aqua20 h2{margin:0 auto 0 0;color:#205a56;font-size:22px}
    #aqua20 button{font-size:14px;min-height:38px;background:#f1deb7;color:#754823;border-radius:14px;margin:0;padding:8px 13px;box-shadow:0 2px #c8955c;white-space:nowrap}
    #aqua20 button:focus-visible{outline:3px solid #f79d4b;outline-offset:-2px}
    #aqua20 .deep,#aqua20 [aria-pressed=true]{color:#fffdf3;background:#237974;box-shadow:0 2px #135347}
    #aqua20 .peach{color:white;background:#ce582e;box-shadow:0 2px #933921}
    #aqua20 .layout{display:grid;grid-template-columns:minmax(0,1fr) min(28vw,238px);gap:12px}
    #aqua20 .pool{background:#298891;position:relative;overflow:hidden;border-radius:20px;height:clamp(235px,41dvh,360px);isolation:isolate;border-bottom:5px solid #236664}
    #aqua20 .water{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
    #aqua20 .pool:after{content:'';position:absolute;inset:0;pointer-events:none;border-radius:inherit;box-shadow:inset 0 0 25px #14466366,inset 0 0 0 3px #e3fffd77}
    #aqua20 .air{animation:aquaAir20 6s linear infinite}
    #aqua20 .reed{transform-origin:bottom center;transform-box:fill-box;animation:aquaSway20 4s ease-in-out infinite alternate}
    #aqua20 .swimmer{position:absolute;top:var(--lane);width:var(--size);left:calc(50% - var(--size)/2);animation:aquaSwim20 var(--period) ease-in-out infinite;animation-delay:var(--phase)}
    #aqua20 .swimmer button{background:transparent;display:block;position:relative;box-shadow:none;border:none;padding:0;width:100%;min-height:0;animation:aquaTurn20 var(--period) linear infinite;animation-delay:var(--phase)}
    #aqua20 .swimmer svg{display:block;width:100%;animation:aquaFloat20 3s ease-in-out infinite alternate;filter:drop-shadow(0 3px 3px #09384455)}
    #aqua20 .swimmer .fin{transform-box:fill-box;transform-origin:left center;animation:aquaFin20 .58s ease-in-out infinite alternate}
    #aqua20 .swimmer b{position:absolute;bottom:99%;left:50%;transform:translateX(-50%);font-size:12px;border-radius:10px;background:#16454cd4;color:#fff8df;padding:2px 8px;white-space:nowrap;max-width:130px;overflow:hidden;text-overflow:ellipsis;pointer-events:none}
    #aqua20 .flake{position:absolute;width:7px;height:7px;border-radius:50%;background:#ffb758;border:1px solid #be581b;animation:aquaFlake20 1.8s linear both}
    #aqua20 .empty{position:absolute;top:43%;left:50%;transform:translate(-50%,-50%);text-align:center;width:92%;color:white;text-shadow:0 1px 5px #094247;font-size:16px}
    #aqua20 .empty button{display:block;margin:12px auto 0}
    #aqua20 aside{display:flex;flex-direction:column;min-width:0}
    #aqua20 nav{margin:1px 0 9px}#aqua20 nav button{flex:1;padding:6px 3px}
    #aqua20 .catchList{overflow:auto;max-height:calc(clamp(235px,41dvh,360px) - 49px);overscroll-behavior:contain;padding:0 3px 3px 0}
    #aqua20 .catchList button{display:flex;align-items:center;gap:5px;width:100%;margin:0 0 6px;text-align:left;background:#fffdf4;box-shadow:none;border:2px solid transparent;color:#365d57;padding:5px}
    #aqua20 .catchList button[aria-pressed=true]{border-color:#dc7a35;background:#ffe1a9}
    #aqua20 .catchList button:hover{transform:none;border-color:#eeaa65}
    #aqua20 .catchList svg{width:32%;flex:none}
    #aqua20 .catchList span{overflow:hidden;text-overflow:ellipsis}
    #aqua20 small{display:block;font-size:12px;font-weight:500;color:#805939}
    #aqua20 article{padding:10px 3px 4px;display:grid;gap:9px}
    #aqua20 .facts{overflow-wrap:anywhere;font-size:15px}
    #aqua20 footer{flex-wrap:wrap}#aqua20 footer button{flex:auto}
    #aqua20 output{color:#825733;font-weight:500;font-size:13px;display:block;margin:6px 3px 0}
    #aqua20 input{font-size:16px;min-width:0;width:100%;border-radius:12px;padding:7px;margin:0}
    @keyframes aquaSwim20{0%,100%{left:5%}50%{left:calc(95% - var(--size))}}
    @keyframes aquaTurn20{0%,48%{transform:scaleX(-1)}50%,98%{transform:scaleX(1)}100%{transform:scaleX(-1)}}
    @keyframes aquaFloat20{from{transform:rotate(-3deg) translateY(-4%)}to{transform:rotate(3deg) translateY(4%)}}
    @keyframes aquaFin20{to{transform:scale(.73,.88) skewY(4deg)}}
    @keyframes aquaSway20{from{transform:skew(-2deg)}to{transform:skew(3deg)}}
    @keyframes aquaAir20{from{transform:translate(0,10px);opacity:0}15%,85%{opacity:.8}to{transform:translate(14px,-325px);opacity:0}}
    @keyframes aquaFlake20{from{top:7%;opacity:1}to{top:75%;transform:translateX(-16px);opacity:0}}
    @media(max-width:640px){
      dialog:has(#aqua20){padding:9px}#aqua20 .layout{display:block}#aqua20 h2{font-size:18px}
      #aqua20 header{padding:0 36px 9px 1px}#aqua20 header button,#aqua20 footer button{padding:7px;font-size:13px}
      #aqua20 .pool{height:clamp(185px,35dvh,285px)}
      #aqua20 nav{margin:9px 0 7px}#aqua20 .catchList{display:flex;gap:6px;padding:0 0 3px;max-height:none}
      #aqua20 .catchList button{flex:0 0 164px;min-width:0;margin:0;font-size:13px}
      #aqua20 .catchList svg{width:37px}
    }
    @media(max-height:480px) and (min-width:641px){
      #aqua20 .pool{height:45dvh}#aqua20 .catchList{max-height:calc(45dvh - 49px)}
      #aqua20 article{grid-template-columns:1fr auto;align-items:center}#aqua20 form{grid-column:1/-1}
    }
    @media(prefers-reduced-motion:reduce){#aqua20 *{animation:none!important;transition:none!important}#aqua20 .swimmer{left:var(--still)}}
  `
  function water(){
    const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
    const plant=(x,y,k,shade)=>`<g transform="translate(${x} ${y}) scale(${k})"><g class="reed" style="animation-delay:-${x%5}s">`+
      repeat(7,i=>`<g transform="rotate(${i*14-42}) scale(1 ${1-((i*7+x)%9)*.055})">
        <path d="M0 0 Q-24 -42 -4 -90 Q17 -145 -3 -170 C37 -131 -6 -99 10 -66 Q23 -35 0 0" fill="${shade[i%shade.length]}"/>
        <path d="M0 -5Q-12 -43 -1 -82T6 -150" stroke="#faffb9" stroke-opacity=".32" stroke-width="2" fill="none"/>
      </g>`)+`</g></g>`
    const jade=['#196c67','#2c9380','#43b386'],lime=['#54af6e','#a3d965','#7fc758']
    return `<svg aria-hidden="true" class="water" viewBox="0 0 600 330" preserveAspectRatio="none">
      <defs>
        <linearGradient id="aquaSea20" x1="0" y1="0" x2="0" y2="1">
          <stop stop-color="#a7f4df"/><stop offset=".4" stop-color="#41b5bc"/><stop offset="1" stop-color="#125069"/>
        </linearGradient>
        <linearGradient id="aquaLight20" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffffda" stop-opacity=".45"/><stop offset="1" stop-color="#ffffeb" stop-opacity="0"/></linearGradient>
      </defs>
      <rect width="600" height="330" fill="url(#aquaSea20)"/>
      <path d="M0 8Q80 18 150 8T320 9T491 9T650 8V0H0Z" fill="#ffffecaa"/>
      <path d="M100 0H113L73 211H36ZM151 0H245L39 336H-18ZM266 0H290L175 248H111ZM442 0H517L279 260H198Z" fill="url(#aquaLight20)"/>
      ${repeat(55,i=>`<ellipse cx="${(89*i)%598}" cy="${14+(13*i)%19}" rx="${2+i%9}" ry=".9" fill="#fffed4aa"/>`)}
      ${repeat(44,i=>`<circle cx="${(41*i)%598}" cy="${(79*i)%286}" r="${.7+i%3*.4}" fill="#fcffc066"/>`)}
      ${plant(128,291,.55,jade)}${plant(477,298,.71,jade)}
      <path d="M0 259Q166 292 314 278T600 252V330H0Z" fill="#bcb284"/>
      <path d="M0 269Q104 305 315 283T600 264V330H0Z" fill="#f4d390"/>
      <path d="M0 312Q150 286 314 305T600 277V330H0Z" fill="#dfae6c"/>
      ${repeat(155,i=>`<ellipse cx="${(53*i)%600}" cy="${287+(i*13)%44}" rx="${i%4+1}" ry="${1+i%2}" fill="${i%2?'#aa743945':'#fffbc183'}"/>`)}
      ${plant(20,296,1.32,jade)}${plant(572,289,1.49,jade)}
      <path d="M377 290C441 261 478 226 457 189Q483 203 475 227Q525 189 512 146Q545 203 477 249L511 245Q483 267 437 278L432 298Z" fill="#794e3b"/>
      <path d="M398 287Q521 223 515 169Q534 209 459 261Z" fill="#ae7350"/>
      ${plant(90,305,.72,lime)}${plant(561,304,.8,lime)}
      ${repeat(14,i=>`<g transform="translate(${i%2?600-i*10:i*11} ${299+i%5*6}) scale(${1-i%4*.14})"><path d="M-41 3Q-39 -36 -13 -41Q33 -45 46 4Q21 15 -41 3" fill="#496575"/><path d="M-38 -5Q-33 -38 -10 -41Q24 -40 30 -21L-13 -8Z" fill="#81a49f"/><path d="M-24 -30L-10 -40L17 -34L-6 -34Z" fill="#bbd1b8"/></g>`)}
      ${plant(137,329,.37,lime)}${plant(434,329,.29,jade)}
      ${repeat(19,i=>`<g class="air" style="animation-duration:${4+i%4}s;animation-delay:-${i*.61}s"><circle cx="${(i%2?110:455)+i*23%56}" cy="305" r="${2+i%5}" fill="#defff124" stroke="#dcfffaac" stroke-width="1.2"/></g>`)}
    </svg>`
  }
  const el=(parent,tag,text,cls)=>{
    const node=document.createElement(tag)
    if(cls)node.className=cls
    if(text!=null)node.textContent=text
    parent.append(node)
    return node
  }
  const button=(parent,text,action,cls)=>{
    const node=el(parent,'button',text,cls)
    node.type='button'
    node.onclick=action
    return node
  }
  const weight=n=>n>=1000?(n/1000).toFixed(3)+' kg':n+' g'
  game.aquariumOpen20=false
  game.closeAquarium20=()=>{
    const root=game.$('#aqua20')
    if(!root)return
    game.aquariumOpen20=false
    root.remove()
    if(game.dialog.open)game.dialog.close()
  }
  game.aquarium20=(selected)=>{
    game.resetKeys?.()
    const dialog=game.dialog
    game.show('我的鱼缸','',[])
    const section=dialog.querySelector('section')
    section.replaceChildren()
    const root=el(section,'div')
    root.id='aqua20'
    game.aquariumOpen20=true
    // Old close events can arrive after moving from another dialog.
    function cleanup(){
      if(root.isConnected&&dialog.open)return
      dialog.removeEventListener('close',cleanup)
      root.remove()
      if(!game.$('#aqua20'))game.aquariumOpen20=false
    }
    dialog.addEventListener('close',cleanup)
    const exit=fn=>()=>{game.closeAquarium20();fn()}
    el(root,'style',style)
    const header=el(root,'header')
    el(header,'h2','我的鱼缸')
    button(header,'好友比鱼',exit(()=>game.compare20()),'deep')
    const layout=el(root,'div',null,'layout'), pool=el(layout,'div',null,'pool')
    pool.innerHTML=water()
    const side=el(layout,'aside'), details=el(root,'article'), notice=el(root,'output')
    notice.setAttribute('role','status')
    const label=f=>f.nickname||f.name
    function render(id,message='',fed=false,tab=''){
      const {bag,tank}=game.pond20()
      const inside=tab?tab==='tank':tank.some(f=>f.id===id)||(!bag.some(f=>f.id===id)&&(tank.length>0||!bag.length))
      const items=inside?tank:bag
      const fish=items.find(f=>f.id===id)||items[0]
      side.replaceChildren()
      details.replaceChildren()
      pool.querySelectorAll('.swimmer,.empty,.flake').forEach(node=>node.remove())
      const nav=el(side,'nav')
      for(const [t,list,title] of [['tank',tank,'缸中'],['bag',bag,'鱼篓']]){
        const btn=button(nav,title+' '+list.length+(t==='tank'?'/6':''),()=>render(list[0]?.id,'',false,t))
        btn.setAttribute('aria-pressed',inside===(t==='tank'))
      }
      const choose=id=>()=>render(id)
      tank.forEach((f,i)=>{
        const wrap=el(pool,'div',null,'swimmer')
        const size=Math.min(31,15+f.cm*.16+f.feeds*.6+Math.max(0,4-tank.length)*2)
        const bottom=['河蟹','小龙虾','河虾'].includes(f.name)
        const lane=bottom?72-i%2*6:tank.length===1?40:[18,52,35,63,24,44][i]
        wrap.style.cssText='--size:'+size+'%;--lane:'+lane+'%;--period:'+(bottom?34:16+i*1.9)+'s;--phase:-'+[3,12,1,21,17,6][i]+'s;--still:'+(tank.length===1?36:7+i%3*27)+'%'
        const swimmer=button(wrap,'',choose(f.id))
        swimmer.setAttribute('aria-label','查看'+label(f))
        swimmer.innerHTML=game.aquaticArt10(f.name)
        const tail=swimmer.querySelector('svg>defs+g[transform^="translate(0 63)"]')
        if(tail){
          const fin=document.createElementNS('http://www.w3.org/2000/svg','g')
          fin.classList.add('fin')
          tail.replaceWith(fin)
          fin.append(tail)
        }
        if(f.id===fish?.id)el(wrap,'b',(fed?'♥ ':'')+label(f))
      })
      if(fed)for(let i=0;i<14;i++){
        const pellet=el(pool,'span',null,'flake')
        pellet.style.left=(34+i*19%42)+'%'
        pellet.style.animationDelay=(i*.06)+'s'
      }
      if(!tank.length){
        const empty=el(pool,'div',bag.length?'挑一尾鱼，给它安个家':'还没有鱼住进来','empty')
        if(!bag.length)button(empty,'去湖边钓鱼',exit(()=>game.startFishing20()),'peach')
        else if(inside)button(empty,'看看鱼篓',choose(bag[0].id),'peach')
      }
      const list=el(side,'div',null,'catchList')
      let highlighted
      for(const f of items){
        const pick=button(list,'',choose(f.id))
        pick.innerHTML=game.aquaticArt10(f.name)
        const title=el(pick,'span',label(f))
        el(title,'small',f.cm+' cm · '+weight(game.grown20(f)))
        pick.setAttribute('aria-pressed',fish?.id===f.id)
        if(fish?.id===f.id)highlighted=pick
      }
      if(!items.length)el(list,'small',inside?'可养 6 尾鱼，从鱼篓挑一尾放入吧。':'鱼篓空了，钓到的鱼会出现在这里。')
      if(highlighted){
        list.scrollTop=Math.max(0,highlighted.getBoundingClientRect().top-list.getBoundingClientRect().top-48)
        list.scrollLeft=Math.max(0,highlighted.getBoundingClientRect().left-list.getBoundingClientRect().left-48)
      }
      if(!fish){
        if(tank.length)button(details,'去湖边钓鱼',exit(()=>game.startFishing20()),'deep')
        notice.textContent=message||'好友赛按上岸时的重量或长度比较。'
        return
      }
      const f=fish
      const place=f.spot>=0?game.fishSpots10[f.spot]:'旧鱼篓'
      const stats=el(details,'div',(f.nickname?label(f)+' · ':'')+f.name+'　'+weight(game.grown20(f))+'　成长 '+f.feeds+'/6','facts')
      el(stats,'small',place+'　捕获 '+weight(f.grams)+' · '+f.cm+' cm'+(f.at?' · '+new Date(f.at).toLocaleDateString('zh-CN'):''))
      const footer=el(details,'footer')
      if(inside)button(footer,'喂食',()=>{
        const tip=game.feedFish20(f.id)
        const grown=game.pond20().tank.find(item=>item.id===f.id)?.feeds>f.feeds
        if(grown)game.ding?.(830)
        render(f.id,tip,grown)
      },'peach')
      button(footer,inside?'放回鱼篓':'放入鱼缸',()=>render(f.id,game.moveFish20(f.id)),inside?'':'deep')
      if(inside)button(footer,'改名',()=>{
        if(details.querySelector('form'))return
        const form=el(details,'form'), field=el(form,'input')
        field.maxLength=12
        field.value=f.nickname||''
        field.placeholder='取个名字吧'
        field.setAttribute('aria-label','鱼的名字')
        el(form,'button','保存','deep').type='submit'
        button(form,'取消',()=>form.remove())
        form.onsubmit=e=>{e.preventDefault();render(f.id,game.nameFish20(f.id,field.value))}
        field.focus()
      })
      button(footer,'庭院鱼塘',exit(()=>game.pondView21(f.id)))
      button(footer,'去钓鱼',exit(()=>game.startFishing20()))
      notice.textContent=message||(inside?'每尾鱼每分钟可喂一次，成长不改变比赛成绩。':'放进鱼缸后可以喂养，长大后仍保留原始纪录。')
    }
    render(selected)
    dialog.scrollTop=0
  }
}
