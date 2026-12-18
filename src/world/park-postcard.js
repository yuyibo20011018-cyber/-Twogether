export function registerParkPostcard(game){
  // 「寄自风铃乐园」: the souvenir shop's 2-coin postcard becomes three original card faces
  // (昼间钟塔 / 月牙湖晚霞 / 夜场烟花) that can be previewed, bought once, stamped with a 风铃章,
  // given one line of plain text, and looked at again for free.
  // Save: the souvenir sub-object game.data.park9.bag12 gains cards12 = {scene:{day,stamp,text,kept}}.
  // Old saves have no cards12 (or a damaged one) and read as "no cards yet"; nothing else is touched.
  // Hand-off: game.shareParkCard18?.({scene,text}) is optional and owned by the home/letters side.
  // Only the scene id and the cleaned text are passed; never the art, location, account, family or save.
  const PRICE=2,MAX=60
  const SCENES=['tower','lake','fireworks']
  const NAMES={tower:'昼间钟塔',lake:'月牙湖晚霞',fireworks:'夜场烟花'}
  const BLURB={
    tower:'晴天的风铃钟塔，风一吹，拱洞下的风铃一起响。',
    lake:'太阳落进月牙湖，栈桥尽头的小灯塔先亮了。',
    fireworks:'夜场最后一轮烟花，湖面也跟着开了花。'
  }
  const valid=s=>SCENES.includes(s)
  function store(){
    const p=game.data.park9??={stamps:[],best:0}
    const b=p.bag12??={log:[],owned:{},day:'',today:{}}
    const c=b.cards12
    if(!c||typeof c!=='object'||Array.isArray(c))b.cards12={}
    return b.cards12
  }
  function card(s){
    if(!valid(s))return null
    const c=store()[s]
    return c&&typeof c==='object'&&!Array.isArray(c)?c:null
  }
  // one line of plain text: no control/format/bidi characters, whitespace collapsed, at most 60 characters
  // (counted by code point so an emoji is never cut in half)
  function clean(t){
    const s=String(t??'').replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u061c\u180e\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff\ufff9-\ufffb]/g,' ')
    return Array.from(s.replace(/\s+/g,' ').trim()).slice(0,MAX).join('').trim()
  }
  let paying=false
  // Charge only here, only once per card: an owned card, a re-entrant call or a short purse never spends coins.
  function buy(s){
    if(!valid(s))return 'bad'
    if(card(s))return 'owned'
    if(paying)return 'busy'
    paying=true
    try{
      if(!game.cash19(-PRICE,'风铃纪念品店 · 明信片「'+NAMES[s]+'」'))return 'broke'
      store()[s]={day:game.day(),stamp:false,text:'',kept:false}
      const b=game.data.park9.bag12
      if(Array.isArray(b.log)){b.log.unshift({id:'souvenir',item:'明信片 · '+NAMES[s],day:game.day()});b.log.length=Math.min(b.log.length,40)}
      game.save()
      return 'ok'
    }finally{paying=false}
  }
  function stamp(s){
    const c=card(s);if(!c)return false
    if(!c.stamp){c.stamp=true;game.save()}
    return true
  }
  function write(s,t){
    const c=card(s);if(!c)return null
    const v=clean(t)
    if(c.text!==v){c.text=v;game.save()}
    return v
  }
  // keep the card in the album; if the home side offers a mailbox, hand it the scene and the text only
  function send(s){
    const c=card(s);if(!c)return null
    let handed=false
    const share=game.shareParkCard18
    if(typeof share==='function'){
      try{
        const r=share({scene:s,text:clean(c.text)})
        handed=r!==false&&r!==null
        if(r&&typeof r.then==='function')r.then(null,e=>console.warn(e))
      }catch(e){console.warn(e);handed=false}
    }
    if(!c.kept){c.kept=true;game.save()}
    return handed?'handed':'kept'
  }
  const list=()=>SCENES.filter(s=>card(s))

  // ── art: static inline SVG (no user text ever goes into the markup) ──
  const art=(s,o={})=>cardArt12(valid(s)?s:'tower',{stamp:!!o.stamp})

  // ── dialog UI: gallery → confirm (unowned) → card view with stamp, message and keep ──
  let ui={step:null,scene:null}
  const CSS='.pc12-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:8px 0 4px}'
    +'.pc12-pick{margin:0;padding:5px;background:#fffbed;border-radius:10px;display:flex;flex-direction:column;gap:4px;align-items:stretch;min-width:0}'
    +'.pc12-pick span{font-size:clamp(11px,2.9vw,13px);line-height:1.25;color:#244c42}'
    +'.pc12-pick.owned{background:#e4f2ea;box-shadow:0 0 0 2px #2f7d6b inset}'
    +'.pc12-card{position:relative;width:100%;aspect-ratio:3/2;border-radius:6px;overflow:hidden;box-shadow:0 2px 6px #3a2a1a33;background:#fdf4df}'
    +'.pc12-card svg{display:block;width:100%;height:100%}'
    +'.pc12-card.big{max-width:min(100%,440px);margin:6px auto 4px}'
    +'.pc12-line{position:absolute;left:5%;right:24%;bottom:5%;margin:0;padding:3px 7px;border-radius:6px;background:#fffaf0e0;color:#4a3324;'
    +'font-size:clamp(11px,3.3vw,15px);line-height:1.3;text-align:left;white-space:normal;overflow-wrap:anywhere;word-break:break-word;max-height:42%;overflow:hidden}'
    +'.pc12-line:empty{display:none}'
    +'.pc12-write{display:flex;gap:6px;align-items:center;max-width:440px;margin:4px auto}'
    +'.pc12-write input{flex:1;min-width:0;font:inherit;font-size:16px;padding:7px 9px;border-radius:8px;border:1.5px solid #c9b48f;background:#fffdf6;color:#3b2a1d}'
    +'.pc12-write small{color:#7a6650;font-variant-numeric:tabular-nums}'
    +'@media(max-width:480px),(max-height:500px){.pc12-grid{gap:5px}.pc12-pick{padding:3px}}'
  function frame(title,msg){
    if(game.dialog.open)game.dialog.close()
    game.show(title,msg,[])
    const el=game.$('section'),st=document.createElement('style')
    st.textContent=CSS;el.append(st)
    return el
  }
  function face(s,big){
    const c=card(s),box=document.createElement('div')
    box.className='pc12-card'+(big?' big':'')
    box.innerHTML=art(s,{stamp:!!c?.stamp})
    if(big){
      const line=document.createElement('p')
      line.className='pc12-line'
      line.textContent=c?clean(c.text):''
      box.append(line)
    }
    return box
  }
  function close(){ui={step:null,scene:null};if(game.dialog.open)game.dialog.close()}
  function open(){
    if(game.shop7!=='park')return false
    ui={step:'gallery',scene:null}
    const own=list().length
    const el=frame('寄自风铃乐园','三款原创明信片，每张 '+PRICE+' 金币。买下后盖风铃章、写一句话，以后随时免费重看。'+(own?'已收藏 '+own+' 张。':'')+'余额 '+game.purse.cash+' 金币。')
    const grid=document.createElement('div')
    grid.className='pc12-grid'
    for(const s of SCENES){
      const has=!!card(s),b=document.createElement('button')
      b.type='button';b.className='pc12-pick'+(has?' owned':'')
      b.setAttribute('aria-label',NAMES[s]+(has?'，已收藏':'，'+PRICE+' 金币'))
      const cap=document.createElement('span')
      cap.textContent=NAMES[s]+(has?' · 已收藏':' · '+PRICE+' 金币')
      b.append(face(s,false),cap)
      b.onclick=()=>{game.ding?.();has?view(s):preview(s)}
      grid.append(b)
    }
    el.append(grid)
    game.btn('section','只是看看',close)
    return true
  }
  function preview(s){
    if(!valid(s))return false
    if(card(s))return view(s)
    ui={step:'confirm',scene:s}
    frame('明信片 · '+NAMES[s],BLURB[s]+'确认购买后才扣 '+PRICE+' 金币，现有 '+game.purse.cash+' 金币。').append(face(s,true))
    game.btn('section','确认购买 · '+PRICE+' 金币',()=>confirm(s),'action')
    game.btn('section','换一张',open)
    game.btn('section','取消',close)
    return true
  }
  function confirm(s){
    if(ui.scene!==s&&!card(s))return 'stale'
    const r=buy(s)
    if(r==='broke'){
      ui={step:'broke',scene:s}
      frame('金币不够','这张明信片要 '+PRICE+' 金币，现在只有 '+game.purse.cash+' 金币，没有扣款。')
      game.btn('section','回到明信片',open,'action')
      game.btn('section','好的',close)
    }else if(r==='ok'||r==='owned'){
      if(r==='ok')game.ding?.(1046)
      view(s,r==='ok'?'买好啦。盖一枚风铃章，再写一句话吧。':null)
    }
    return r
  }
  function view(s,hint){
    const c=card(s);if(!c)return preview(s)
    ui={step:'card',scene:s}
    const el=frame('明信片 · '+NAMES[s],hint||(c.kept?'已收藏的明信片，可以免费重看。':'右下角留着一块空位：下次和你一起。'))
    el.append(face(s,true))
    const row=document.createElement('div'),input=document.createElement('input'),count=document.createElement('small')
    row.className='pc12-write'
    input.type='text';input.maxLength=MAX*2;input.value=clean(c.text)
    input.placeholder='写一句话（最多 '+MAX+' 字）';input.setAttribute('aria-label','明信片留言')
    input.autocomplete='off';input.enterKeyHint='done'
    const upd=()=>{const n=Array.from(input.value).length;count.textContent=Math.min(n,MAX)+'/'+MAX;if(n>MAX)input.value=Array.from(input.value).slice(0,MAX).join('')}
    input.oninput=upd;upd()
    row.append(input,count);el.append(row)
    const keep=()=>write(s,input.value)
    game.btn('section',c.stamp?'风铃章已盖好':'盖风铃章',()=>{keep();const first=!c.stamp;stamp(s);if(first)game.ding?.(1318);view(s,first?'咚——风铃章盖好了。':'风铃章已经在右上角啦。')},c.stamp?'':'action')
    game.btn('section','保存留言',()=>{const v=keep();view(s,v?'留言已保存。':'留言已清空。')})
    const mail=typeof game.shareParkCard18==='function'
    game.btn('section',mail?'收藏并交给信箱':'收藏',()=>{keep();const r=send(s);view(s,r==='handed'?'已收藏，并交给小屋信箱。':'已收藏。')},c.stamp?'action':'')
    game.btn('section','看看其他卡面',open)
    game.btn('section','关闭',close)
    return true
  }
  // placeholder until the illustrated faces land
  function cardArt12(scene,o){
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200" width="100%" role="img" aria-label="'+scene+'"><rect width="300" height="200" fill="#fdf4df"/>'+(o&&o.stamp?'<circle cx="262" cy="36" r="20" fill="none" stroke="#c8453c" stroke-width="3"/>':'')+'</svg>'
  }
  game.parkCard12={SCENES,NAMES,PRICE,MAX,store,card,list,clean,buy,stamp,write,send,art,open,preview,confirm,view,close,ui:()=>({...ui})}
}
