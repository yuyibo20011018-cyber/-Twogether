export function registerBook17(game) {
  // Stamped illustrations, all drawn at the same scale for the tray and close-up.
  const drawings = {
    gear:'<path fill="#83bcb9" d="M25 5H39L40 13L46 16L54 13L60 25L53 30V35L60 40L53 51L45 48L40 51L39 59H25L24 51L18 48L10 51L4 39L11 34V29L4 24L11 13L18 16L24 13Z"/><circle cx="32" cy="32" r="14" fill="#c7e5dc"/><circle cx="32" cy="32" r="8" fill="#fff9e9"/>',
    tire:'<circle cx="32" cy="32" r="26" fill="#465261"/><circle cx="32" cy="32" r="17" fill="#afcaca"/><path d="M32 17V47M17 32H47M22 22L42 42M22 42L42 22"/><circle cx="32" cy="32" r="7" fill="#ffcb65"/><path stroke="#95aaaa" d="M14 21L18 16M23 12L28 10M43 51L49 46" fill="none"/>',
    spring:'<g transform="rotate(28 32 32)" fill="none"><path stroke-width="8" stroke="#669499" d="M20 12L43 22L20 29L43 37L20 45L43 53"/><path stroke-width="5" stroke="#b5ded6" d="M20 12L43 22L20 29L43 37L20 45L43 53"/><path stroke-width="6" d="M16 11H48M16 53H48"/></g>',
    ribbon:'<path fill="#db7663" d="M29 24L12 50L22 48L25 57L32 37L42 56L44 47L54 48L35 24Z"/><path fill="#f49c83" d="M31 25Q5 -3 6 21T31 31Q59 49 57 23T31 25Z"/><rect x="25" y="20" width="14" height="15" rx="5" fill="#ffcd81"/>',
    shell:'<path fill="#ffbea2" d="M23 51Q1 31 8 23Q8 16 18 16Q23 6 32 12Q41 6 46 16Q56 16 56 24Q63 31 41 51Q32 56 23 51Z"/><path fill="none" d="M18 16L28 47M32 12V43M46 16L36 47M8 23L25 46M56 24L39 46"/><ellipse cx="32" cy="50" rx="10" ry="5" fill="#ffe6b8"/>',
    leaf:'<path fill="#85b67a" d="M15 47Q3 16 54 7Q58 53 15 47Z"/><path fill="none" d="M8 56L45 18M29 34L28 21M25 39L41 38M37 26L43 26"/>',
    bell:'<circle cx="32" cy="13" r="8" fill="#f49570"/><circle cx="32" cy="49" r="7" fill="#e99444"/><path fill="#ffcf54" d="M9 46Q16 40 16 30Q16 13 32 13Q48 13 48 30Q48 40 55 46V49H9Z"/><path d="M14 41H50"/><path stroke="#fff4b5" stroke-width="5" fill="none" d="M23 29Q23 24 28 21"/>',
    ticket:'<g transform="rotate(-21 32 32)"><path fill="#f6a67a" d="M6 16H58V26Q47 32 58 38V48H6V38Q17 32 6 26Z"/><path d="M42 17V47" stroke-dasharray="3 5"/><path fill="#fff6d4" d="M27 21L31 28L38 29L32 35L33 42L27 38L20 42L22 35L16 29L23 28Z"/></g>',
    button:'<circle cx="32" cy="32" r="25" fill="#7caecc"/><circle cx="32" cy="32" r="18" fill="#bce3e7"/><path d="M26 26L38 38M26 38L38 26" stroke="#ab6143" stroke-width="5"/>',
    star:'<path d="M32 5L41 22L59 26L45 39L48 56L32 48L16 56L19 39L5 26L23 22Z" fill="#ffd763"/><path fill="none" stroke="#fff7d8" stroke-width="4" d="M19 29L27 27L31 19"/>'
  }
  const css = `
  dialog:has(#journal17){padding:0;overflow:hidden;border:0;border-radius:23px;width:min(840px,95vw);max-height:96dvh;background:#fff7e3;color:#483626}
  dialog:has(#journal17) #close{background:#f3e7d2;z-index:1;top:8px;right:8px;width:38px;height:38px;margin:0}
  #journal17{height:min(560px,93vh);height:min(560px,93dvh);display:grid;grid-template-rows:auto 1fr auto;font-size:15px;text-align:left}
  #journal17 button{margin:0;padding:9px 12px;background:transparent;border-radius:12px;min-height:40px;line-height:1.35;font-size:inherit;touch-action:manipulation;transform:none}
  #journal17 button:active{filter:brightness(.92)}
  #journal17 button:focus-visible{outline:3px solid #36799e;outline-offset:-3px}
  #journal17 header,#journal17 footer{display:flex;align-items:center;gap:6px;padding:8px 14px;flex-wrap:nowrap}
  #journal17 header{padding-right:54px;background:#f3e6cc}
  #journal17 header strong{margin-right:auto;font-size:17px}
  #journal17 header button{color:#534231}
  #journal17 header button[aria-pressed=true]{background:var(--accent);color:white;box-shadow:0 2px #59381730}
  #journal17 footer{justify-content:center;border-top:1px dashed #dcceb5}
  #journal17 footer button{flex:1;background:#f6eacf}
  #journal17 main{display:grid;grid-template-columns:42% 58%;min-height:0}
  #journal17 .pages,#journal17 article,#journal17 .goals{min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#b8a888 transparent;padding:14px}
  #journal17 .pages{background:#fbf1dc;border-right:1px dashed #d8c6a6}
  #journal17 .pages>button{display:flex;align-items:center;width:100%;text-align:left;gap:8px;margin-bottom:6px;background:#fffaf0;border:2px solid transparent}
  #journal17 .pages button[aria-pressed=true]{border-color:var(--accent);background:#fffef7;box-shadow:0 3px 0 #ac85541f}
  #journal17 small{display:block;font-weight:600;font-size:12px;color:#856848}
  #journal17 .stamp{margin-left:auto;font-size:12px;white-space:nowrap;color:var(--accent)}
  #journal17 article{background:linear-gradient(90deg,#e7d8b843,transparent 12px),#fffaf0;padding:clamp(14px,3vw,28px);overflow-wrap:anywhere}
  #journal17 h3{font-size:20px;line-height:1.3;margin:8px 0;color:#433125}
  #journal17 p{font-size:15px;margin:9px 0;line-height:1.6}
  #journal17 article img{width:58px;float:right;margin-left:8px}
  #journal17 .seal{display:block;color:var(--accent);font-size:13px;letter-spacing:.06em}
  #journal17 .needs{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0}
  #journal17 .needs span{display:flex;align-items:center;gap:5px;background:#f5e8d4;padding:5px 10px;border-radius:12px;font-size:13px}
  #journal17 .needs svg{width:30px;height:30px}
  #journal17 .needs em{font-style:normal;color:#19735a}
  #journal17 .needs .short{color:#ae412b}
  #journal17 .go{background:var(--accent);color:white;margin:10px 0 3px;width:100%}
  #journal17 .tray{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:10px}
  #journal17 .tray button{padding:5px 1px;background:#fffaf1;border:2px solid transparent}
  #journal17 .tray svg{display:block;width:100%;height:clamp(36px,7vh,64px)}
  #journal17 .hiddenArt{filter:brightness(.42) sepia(.35);opacity:.34}
  #journal17 .largeArt{margin:auto;display:block;height:clamp(72px,18vh,144px);width:100%;background:radial-gradient(closest-side,#fee6ab9c,transparent)}
  #journal17 .goals{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,1fr);align-content:start;gap:10px}
  #journal17 .goal{padding:14px;background:#fffdf6;border:1px solid #e5cfac;border-radius:17px;text-align:center}
  #journal17 .goal svg{width:58px;height:58px;display:block;margin:0 auto 9px}
  #journal17 progress{display:block;width:100%;height:12px;accent-color:var(--accent);margin:10px 0}
  @media(max-width:580px){
    #journal17{font-size:14px}
    #journal17 header strong{display:none}
    #journal17 header button{flex:1;padding:7px 3px}
    #journal17 main{grid-template-columns:1fr;grid-template-rows:40% 60%}
    #journal17 .pages{border:0;border-bottom:1px dashed #d8c6a6;padding:9px}
    #journal17 .pages>button{min-height:44px}
    #journal17 .pages>button small{display:inline;margin-left:8px}
    #journal17 .tray{grid-template-columns:repeat(5,minmax(0,1fr));gap:4px}
    #journal17 .goals{grid-template-columns:repeat(2,1fr);grid-row:1/-1}
    #journal17 .goal{padding:9px}
    #journal17 .largeArt{height:72px}
    #journal17 footer{padding:7px}
    #journal17 footer button{padding:8px 2px}
  }
  @media(max-height:500px){
    #journal17{font-size:13px}
    #journal17 header,#journal17 footer{padding-top:4px;padding-bottom:4px}
    dialog:has(#journal17) #close{top:5px}
    #journal17 article{padding:12px}
    #journal17 p{font-size:13px;line-height:1.45}
    #journal17 .largeArt{height:60px}
  }`
  function el(parent,tag,txt,cls){
    const e=document.createElement(tag)
    if(txt!=null)e.textContent=txt
    if(cls)e.className=cls
    parent.append(e)
    return e
  }
  function draw(parent,id,cls='',known=true){
    const slot=el(parent,'span')
    slot.innerHTML='<svg viewBox="0 0 64 64" class="'+cls+(known?'':' hiddenArt')+'" aria-hidden="true" stroke="#654934" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">'+(drawings[id]||drawings.star)+'</svg>'
  }
  function btn(parent,label,act,cls){
    const node=el(parent,'button',label,cls)
    node.onclick=act
    return node
  }
  game.book17=(tab='tasks')=>{
    if(game.E13.running||game.playing9||game.dining10)return game.speak('先结束活动再翻手账吧')
    game.$('#planner13').hidden=true
    game.resetKeys?.()
    game.show('Lion 的手账','',[])
    const section=game.$('section')
    section.replaceChildren()
    const root=el(section,'div')
    root.id='journal17'
    el(root,'style',css)
    const header=el(root,'header'),body=el(root,'main'),footer=el(root,'footer')
    el(header,'strong','Lion 的手账')
    const exit=fn=>()=>{game.dialog.close();fn()}
    btn(footer,'空间任务',exit(()=>game.desk9()))
    btn(footer,'我的背包',exit(()=>game.bag()))
    btn(footer,'爸爸的车库',exit(()=>game.garage17()))
    const family=game.jobs17(), friends=game.bonds17(),items=game.items17()
    const jobs=[...family,...friends]
    const seen=items.filter(x=>x.seen)
    const palettes={tasks:'#386e91',items:'#a75422',goals:'#a14661'}
    const tabs={}
    let task=Math.max(0,jobs.findIndex(j=>!j.done)),item=Math.max(0,items.findIndex(i=>i.seen))
    for(const [id,name] of [['tasks','委托'],['items','藏品'],['goals','足迹']]){
      tabs[id]=btn(header,name,()=>render(id))
    }
    function detailTask(d,j,i){
      const portrait=game.portraits?.[game.names?.indexOf(j.who)]
      if(portrait){const img=el(d,'img');img.src=portrait;img.alt=j.who}
      el(d,'span',(i<family.length?'家庭委托':'街坊故事')+'  /  '+j.who,'seal')
      el(d,'h3',j.title)
      el(d,'p',j.hint)
      if(j.needs?.length){
        el(d,'small','材料  ·  持有 / 所需')
        const tray=el(d,'div',null,'needs')
        for(const n of j.needs){
          const row=el(tray,'span'),art=items.find(x=>x.name===n.name)
          if(art)draw(row,art.id)
          el(row,'strong',n.name)
          el(row,'em',n.have+' / '+n.need,n.have<n.need?'short':'')
        }
      }
      if(j.go && (!j.done||j.action))btn(d,j.action||'带我去找'+j.who,exit(()=>j.go()),'go')
      if(j.needs?.some(n=>n.have<n.need))btn(d,'沿西岸找材料',exit(()=>game.scout17()),'go')
      if(j.done)el(d,'span','✓  已完成','seal')
    }
    function detailItem(d,j){
      draw(d,j.id,'largeArt',j.seen)
      el(d,'span',(j.rare?'稀有藏品':'日常拾物')+'  /  '+(j.seen?'持有 '+j.count:'尚未发现'),'seal')
      el(d,'h3',j.seen?j.name:'未知的宝物')
      if(j.seen)el(d,'p',j.desc)
      el(d,'p','线索 · '+j.source)
      if(j.id==='bell'&&j.seen)btn(d,'去 17 幢找小禾',exit(()=>game.enterHouse(17)),'go')
    }
    function goals(){
      const list=el(body,'div',null,'goals')
      const rare=items.filter(x=>x.rare)
      for(const [name,art,num,total] of [
        ['家里的小帮手','button',family.filter(j=>j.done).length,family.length],
        ['听完他们的故事','bell',friends.filter(j=>j.done).length,friends.length],
        ['收集一整个夏天','leaf',seen.length,items.length],
        ['第一件稀有藏品','shell',Math.min(1,seen.filter(i=>i.rare).length),1],
        ['寻宝专家','star',rare.filter(i=>i.seen).length,rare.length],
        ['车库寻零件','gear',seen.filter(i=>['tire','gear','spring'].includes(i.id)).length,3]
      ]){
        const card=el(list,'div',null,'goal')
        draw(card,art,'',num>0)
        el(card,'strong',name)
        const p=el(card,'progress')
        p.max=total||1;p.value=num
        el(card,'small',(num===total&&total?'已达成  ·  ':'')+num+' / '+total)
      }
    }
    function render(id){
      body.replaceChildren()
      for(const [key,node] of Object.entries(tabs))node.setAttribute('aria-pressed',String(key===id))
      root.style.setProperty?.('--accent',palettes[id])
      if(id==='goals')return goals()
      const treasure=id==='items'
      const left=el(body,'div',null,'pages'),right=el(body,'article')
      right.setAttribute('aria-live','polite')
      if(treasure)el(left,'small','发现 '+seen.length+' / '+items.length+' 种')
      const list=treasure?el(left,'div',null,'tray'):left
      const rows=treasure?items:jobs
      let selected
      function pick(row,node,i){
        selected?.setAttribute('aria-pressed','false')
        selected=node
        node.setAttribute('aria-pressed','true')
        right.replaceChildren()
        right.scrollTop=0
        if(treasure){item=i;detailItem(right,row)}
        else{task=i;detailTask(right,row,i)}
      }
      rows.forEach((row,i)=>{
        const node=btn(list,null,()=>pick(row,node,i))
        node.setAttribute('aria-pressed','false')
        if(treasure){
          draw(node,row.id,'',row.seen)
          el(node,'small',row.seen?'× '+row.count:'？')
          node.setAttribute('aria-label',row.seen?row.name:'藏品线索 '+(i+1))
        }else{
          const text=el(node,'span',row.title)
          el(text,'small',row.who)
          el(node,'span',row.done?'✓ 已完成':i<family.length?'家人':'街坊','stamp')
        }
        if(i===(treasure?item:task))pick(row,node,i)
      })
      if(selected)left.scrollTop=Math.max(0,selected.getBoundingClientRect().top-left.getBoundingClientRect().top-40)
    }
    render(Object.hasOwn(tabs,tab)?tab:'tasks')
  }
}
