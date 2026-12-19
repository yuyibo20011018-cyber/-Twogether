export function registerParkPostcard(game){
  // 「寄自风铃乐园」: the souvenir shop's 2-coin postcard becomes three original card faces
  // (昼间钟塔 / 月牙湖晚霞 / 夜场烟花) that can be previewed, bought once, stamped with a 风铃章,
  // given one line of plain text, and looked at again for free.
  // Save: the souvenir sub-object game.data.park9.bag12 gains cards12 = {scene:{day,stamp,text,kept}}.
  // Old saves have no cards12 (or a damaged one) and read as "no cards yet"; nothing else is touched.
  // Hand-off: game.shareParkCard18?.({scene,text}) is optional and owned by the home/letters side.
  // Only the scene id and the cleaned text are passed; never the art, location, account, family or save.
  const PRICE=2,MAX=60
  const SCENES=Object.freeze(['tower','lake','fireworks'])
  const NAMES=Object.freeze({tower:'昼间钟塔',lake:'月牙湖晚霞',fireworks:'夜场烟花'})
  const BLURB={
    tower:'晴天的风铃钟塔，风一吹，拱洞下的风铃一起响。',
    lake:'太阳落进月牙湖，栈桥尽头的小灯塔先亮了。',
    fireworks:'夜场最后一轮烟花，湖面也跟着开了花。'
  }
  const valid=s=>typeof s==='string'&&SCENES.includes(s)
  const plain=o=>!!o&&typeof o==='object'&&!Array.isArray(o)
  // read without touching the save; a damaged park9/bag12/cards12 reads as "no cards".
  // Only a confirmed purchase (fix=true) repairs the containers it needs, keeping every valid field.
  function store(fix){
    const d=game.data
    if(!fix){const c=d.park9?.bag12?.cards12;return plain(d.park9)&&plain(d.park9.bag12)&&plain(c)?c:{}}
    if(!plain(d.park9))d.park9={stamps:[],best:0}
    const p=d.park9
    if(!plain(p.bag12))p.bag12={log:[],owned:{},day:'',today:{}}
    if(!plain(p.bag12.cards12))p.bag12.cards12={}
    return p.bag12.cards12
  }
  function card(s){
    if(!valid(s))return null
    const c=store()
    if(!Object.prototype.hasOwnProperty.call(c,s))return null
    return plain(c[s])?c[s]:null
  }
  // one line of plain text: no control/format/bidi characters, whitespace collapsed, at most 60 characters
  // (counted by code point so an emoji is never cut in half)
  function clean(t){
    let s=''
    if(typeof t==='string')s=t
    else if(t!=null)try{s=String(t)}catch{s=''}
    s=s.replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu,' ')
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
      const day=game.day()
      store(true)[s]={day,stamp:false,text:'',kept:false}
      // same bookkeeping as the shop's other souvenirs: purchase log and today's count (ticks the guide)
      const b=game.data.park9.bag12
      if(Array.isArray(b.log)){b.log.unshift({id:'souvenir',item:'明信片 · '+NAMES[s],day});b.log.length=Math.min(b.log.length,40)}
      if(b.day!==day||!plain(b.today)){b.day=day;b.today={}}
      b.today.souvenir=(b.today.souvenir|0)+1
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
  const inPark=()=>game.shop7==='park'&&game.level===7
  const CSS='.pc12-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:8px 0 4px}'
    +'.pc12-pick{margin:0;padding:5px;background:#fffbed;border-radius:10px;display:flex;flex-direction:column;gap:4px;align-items:stretch;min-width:0}'
    +'.pc12-pick span{font-size:clamp(11px,2.9vw,13px);line-height:1.25;color:#244c42}'
    +'.pc12-pick.owned{background:#e4f2ea;box-shadow:0 0 0 2px #2f7d6b inset}'
    +'.pc12-card{position:relative;width:100%;aspect-ratio:3/2;border-radius:6px;overflow:hidden;box-shadow:0 2px 6px #3a2a1a33;background:#fdf4df}'
    +'.pc12-card svg{display:block;width:100%;height:100%}'
    +'.pc12-card.big{max-width:min(100%,440px);margin:6px auto 4px}'
    +'.pc12-line{max-width:min(100%,440px);margin:2px auto 4px;padding:6px 10px;border-radius:8px;background:#fffaf0;border:1.5px dashed #d9c49c;color:#4a3324;'
    +'font-size:clamp(13px,3.6vw,15px);line-height:1.4;text-align:left;white-space:normal;overflow-wrap:anywhere;word-break:break-word}'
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
    if(!big)return box
    // the message is a line on the back, shown under the face so it never covers the empty seat
    const wrap=document.createElement('div'),line=document.createElement('p')
    line.className='pc12-line'
    line.textContent=c?clean(c.text):''
    wrap.append(box,line)
    return wrap
  }
  function close(){ui={step:null,scene:null};if(game.dialog.open)game.dialog.close()}
  function open(){
    if(!inPark())return false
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
    // a confirm button from a dialog that is gone (another card, left the park, Esc) never charges
    if(!card(s)&&(ui.step!=='confirm'||ui.scene!==s||!inPark()))return 'stale'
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
    const el=frame('明信片 · '+NAMES[s],hint||(c.kept?'已收藏的明信片，可以免费重看。':'卡面上特意留了一块空位：下次和你一起。'))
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
  // three original faces (inline SVG, offline). Each keeps an empty dashed seat: 下次和你一起
  function cardArt12(scene, o) {
    var S = { tower: '昼间钟塔', lake: '月牙湖晚霞', fireworks: '夜场烟花' };
    var k = S[scene] ? scene : 'tower';
    var stampOn = !!(o && o.stamp === true);
    var P = 'pc12-' + k + '-';
    var f = function (v) { return Math.round(v * 10) / 10; };
    var C = { cream: '#f7eedc', red: '#c4433a', teal: '#1f8a86', gold: '#f6c453', coral: '#ee7f6d' };
  
    // the open-lattice wind-chime tower, local coords: base centre at 0,0
    var tower = function (x, y, s, dark) {
      var w = dark ? '#18214d' : '#fff4e2', b = dark ? '#121a40' : '#e3d2b4', r = dark ? '#18214d' : '#3e9a96';
      var band = dark ? '#18214d' : C.coral, face = dark ? '#ffe39a' : '#fff';
      var pier = 'M-22 0V-50H22V0H16V-32a6.5 6.5 0 0 0-13 0V0H-3V-32a6.5 6.5 0 0 0-13 0V0Z';
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
        '<path d="' + pier + '" fill="' + b + '" transform="translate(5 -3)"/>' +
        '<path d="' + pier + '" fill="' + w + '"/>' +
        (dark ? '' : '<path d="M-12 -38v8M-9.5 -38v11M-7 -38v8M7 -38v8M9.5 -38v11M12 -38v8" stroke="#b08a4a" stroke-width=".5"/>' +
          '<path d="M-12 -31v3M-9.5 -28v3M-7 -31v3M7 -31v3M9.5 -28v3M12 -31v3" stroke="' + C.gold + '" stroke-width="1.6"/>') +
        '<rect x="-24" y="-54" width="48" height="5" rx="1" fill="' + band + '"/>' +
        '<rect x="-18" y="-86" width="36" height="32" fill="' + w + '"/>' +
        (dark ? '' : '<path d="M-15 -60l3-4 3 4M9 -60l3-4 3 4" stroke="#3e9a96" fill="none"/>') +
        '<circle cy="-71" r="11" fill="' + face + '" stroke="' + r + '" stroke-width="2"/>' +
        (dark ? '' : '<path d="M0 -71V-78M0 -71l5 3" stroke="#2c3a5a" stroke-width="1.4" stroke-linecap="round"/>') +
        '<rect x="-21" y="-89" width="42" height="4" rx="1" fill="' + band + '"/>' +
        '<path d="M-25 -88L0 -110L25 -88Z" fill="' + r + '"/>' +
        '<path d="M0 -110v-4M-4 -114c0-5 2-8 4-8s4 3 4 8z" stroke="' + (dark ? r : '#b08a4a') + '" fill="' + (dark ? r : C.gold) + '"/></g>';
    };
  
    // bench with one seat left open for "next time, together with you"
    var bench = function (x, y, c, t, h) {
      return '<path d="M' + x + ' ' + y + 'h42M' + x + ' ' + (y - 6) + 'h42M' + x + ' ' + (y - 11) + 'h42" stroke="' + c + '" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path d="M' + (x + 3) + ' ' + (y - 11) + 'v19M' + (x + 39) + ' ' + (y - 11) + 'v19" stroke="' + c + '" stroke-width="2"/>' +
        '<g fill="' + t + '" fill-opacity=".16" stroke="' + t + '" stroke-dasharray="2.2 1.8" stroke-width="1.2"><circle cx="' + (x + 30.5) + '" cy="' + (y - 22) + '" r="4.6"/>' +
        '<path d="M' + (x + 23) + ' ' + (y - 1) + 'v-6a7.5 7 0 0 1 15 0v6z"/></g>' +
        '<path d="M' + (x + 30.5) + ' ' + (y - 4) + 'c-3-2-4-4-2.5-5.5s2.5 0 2.5 1c0-1 1-2.5 2.5-1s.5 3.5-2.5 5.5z" fill="' + t + '" opacity=".75"/>' +
        '<text x="' + (x + 21) + '" y="' + (y + 17) + '" font-size="9" font-family="sans-serif" text-anchor="middle" fill="' + t + '" stroke="' + h + '" stroke-width="2.2" stroke-linejoin="round" paint-order="stroke">下次和你一起</text>';
    };
  
    var paw = function (x, y, c, r) {
      return '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ')" fill="' + c + '"><ellipse rx="2.2" ry="1.8"/><circle cx="-2.4" cy="-2.6" r=".9"/><circle cx="0" cy="-3.4" r=".9"/><circle cx="2.4" cy="-2.6" r=".9"/></g>';
    };
    var flags = function (pts, cols) {
      var d = cols.map(function () { return ''; }), i, j, c;
      for (i = 0; i + 1 < pts.length; i++) {
        var a = pts[i].split(' '), b = pts[i + 1].split(' ');
        for (j = 1; j < 4; j++) {
          var px = f(+a[0] + (b[0] - a[0]) * j / 4), py = f(+a[1] + (b[1] - a[1]) * j / 4);
          c = (i * 3 + j) % cols.length;
          d[c] += 'M' + (px - 3) + ' ' + py + 'h6l-3 7z';
        }
      }
      return '<path d="M' + pts.join('L') + '" stroke="#8a6d50" stroke-width=".6" fill="none"/>' +
        d.map(function (v, n) { return '<path d="' + v + '" fill="' + cols[n] + '"/>'; }).join('');
    };
  
    var burst = function (cx, cy, r, c, n) {
      var p = '', d = '', i, a, f = Math.round;
      for (i = 0; i < n; i++) {
        a = i * 2 * Math.PI / n;
        var x = Math.cos(a), y = Math.sin(a);
        p += 'M' + f(cx + x * r * .3) + ' ' + f(cy + y * r * .3) + 'L' + f(cx + x * r * .8) + ' ' + f(cy + y * r * .8);
        d += 'M' + f(cx + x * r) + ' ' + f(cy + y * r) + 'h0';
      }
      return '<path d="' + p + '" stroke="' + c + '" stroke-width="1.5" stroke-linecap="round"/>' +
        '<path d="' + d + '" stroke="' + c + '" stroke-width="2.8" stroke-linecap="round"/><circle cx="' + cx + '" cy="' + cy + '" r="1.6" fill="#fff8e0"/>';
    };
  
    var stamp = function () {
      var s = '<rect x="238" y="16" width="46" height="46" rx="3" fill="#fbf6ea" stroke="#c4ad85" stroke-width=".9" stroke-dasharray="3 2"/>';
      if (!stampOn) return s;
      return s + '<g transform="rotate(-9 261 39)" opacity=".85">' +
        '<circle cx="261" cy="39" r="20" fill="none" stroke="' + C.red + '" stroke-width="2.6" stroke-dasharray="2.4 1.3"/>' +
        '<circle cx="261" cy="39" r="16.5" fill="none" stroke="' + C.red + '" stroke-width=".8"/>' +
        '<path d="M254.5 36c0-7 2.5-11 6.5-11s6.5 4 6.5 11l1.5 1.5h-16z" fill="' + C.teal + '"/><circle cx="261" cy="39.6" r="1.5" fill="' + C.teal + '"/>' +
        '<ellipse cx="261" cy="33" rx="2.3" ry="1.9" fill="#fbf6ea"/><path d="M258.3 30.2h0M260.2 28.8h0M262.2 28.8h0M264 30.2h0" stroke="#fbf6ea" stroke-width="1.8" stroke-linecap="round"/>' +
        '<path d="M246 44.2q2.5-2 5 0t5 0t5 0t5 0t5 0t5 0" fill="none" stroke="' + C.red + '" stroke-width=".9"/>' +
        '<text x="261" y="54" font-size="7.5" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="' + C.red + '">风铃</text></g>';
    };
  
    var g = '', defs = '';
    if (k === 'tower') {
      defs = '<linearGradient id="' + P + 'sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd3ec"/><stop offset="1" stop-color="#e9f6f1"/></linearGradient>';
      g = '<rect width="300" height="200" fill="url(#' + P + 'sky)"/>' +
        '<path d="M30 52a7 7 0 0 1 12-6a10 10 0 0 1 19 2a6 6 0 0 1 1 12H32a5 5 0 0 1-2-8zM176 34a5 5 0 0 1 9-4a7 7 0 0 1 13 2a4 4 0 0 1 0 8h-21a3.5 3.5 0 0 1-1-6z" fill="#fff"/>' +
        '<path d="M0 132Q40 112 80 124T160 120T240 118T300 126V200H0Z" fill="#8cc6a6"/>' +
        '<rect y="130" width="300" height="70" fill="#a9d68f"/>' +
        '<path d="M98 200L118 168H146L166 200Z" fill="#efe1c4"/>' +
        '<ellipse cx="132" cy="160" rx="72" ry="17" fill="#efe1c4"/>' +
        '<g transform="translate(132 160) scale(1 .36)">' +
        [0, 45, 90, 135, 180, 225, 270, 315].map(function (a, i) {
          return '<ellipse cx="38" rx="25" ry="15" transform="rotate(' + a + ')" fill="' + (i % 2 ? '#f4b2a6' : '#f7d27a') + '"/>';
        }).join('') +
        '<circle r="30" fill="#7fbf74"/></g>' +
        '<path d="M76 158h0M90 165h0M104 168h0M160 168h0M174 165h0M188 158h0M84 152h0M180 152h0" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' +
        '<g fill="#5e9e70"><circle cx="26" cy="128" r="12"/><circle cx="44" cy="134" r="9"/><circle cx="276" cy="134" r="10"/></g>' +
        '<path d="M26 140v8M44 143v6M276 144v6" stroke="#7a5a40" stroke-width="2"/>' +
        tower(132, 156, 1) + paw(140, 186, '#c9a77a', 10) + paw(150, 179, '#c9a77a', 30) + paw(170, 176, '#c9a77a', 60) + paw(186, 172, '#c9a77a', 70) +
        flags(['22 98', '66 96', '107 68'], [C.coral, C.gold, '#3e9a96', '#f4b2a6']) +
        flags(['157 68', '196 92', '232 96'], ['#3e9a96', C.coral, C.gold]) +
        bench(204, 166, '#a0704a', '#5b4a3a', '#d8efc6');
    } else if (k === 'lake') {
      defs = '<linearGradient id="' + P + 'sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a4a92"/><stop offset=".45" stop-color="#c9708f"/><stop offset=".8" stop-color="#f3a463"/><stop offset="1" stop-color="#f9d084"/></linearGradient>' +
        '<linearGradient id="' + P + 'water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2a47c"/><stop offset="1" stop-color="#7d5f9e"/></linearGradient>';
      var planks = '', y;
      for (y = 186; y > 125; y -= 5) {
        planks += 'M' + f(146 + (191 - y) * 22 / 67) + ' ' + y + 'H' + f(168 + (191 - y) * 7 / 67);
      }
      g = '<rect width="300" height="200" fill="url(#' + P + 'sky)"/>' +
        '<circle cx="150" cy="104" r="26" fill="#ffe6a6" opacity=".35"/><circle cx="150" cy="104" r="15" fill="#ffe6a6"/>' +
        '<path d="M0 108Q36 94 70 104T134 102T204 98T300 104V120H0Z" fill="#6c4f7e"/>' +
        '<circle cx="224" cy="80" r="7" fill="#ffe6a6" opacity=".35"/>' +
        '<g transform="translate(224 102)"><path d="M-4 0L-3 -20H3L4 0Z" fill="#fff4e2"/><path d="M-3.8 -4h7.6v-4h-7.2zM-3.3 -12h6.6v-4h-6.2z" fill="' + C.coral + '"/>' +
        '<rect x="-3.5" y="-24" width="7" height="4" fill="#ffe08a"/><path d="M-5 -24L0 -29L5 -24Z" fill="' + C.coral + '"/></g>' +
        '<rect y="110" width="300" height="90" fill="#7a6079"/>' +
        '<path d="M30 184C18 98 282 98 272 176C238 128 62 128 30 184Z" fill="url(#' + P + 'water)" stroke="#f3cfa8" stroke-width="1.2"/>' +
        '<path d="M139 115h22M142 119h16M144 123h12M146 127h8M148 131h4" stroke="#ffe6a6" stroke-width="1.6" stroke-linecap="round"/>' +
        '<path d="M48 152q4-2 8 0M66 140q3-1.6 6 0M220 128q4-2 8 0M254 148q4-2 8 0M98 124q3-1.6 6 0M200 121q3-1.6 6 0" stroke="#fde0d0" stroke-width=".8" fill="none" opacity=".8"/>' +
        '<path d="M168 128v10M175 126v8" stroke="#4a3040" stroke-width="1.4"/>' +
        '<path d="M146 191H168L175 124H168Z" fill="#c38c5c"/>' +
        '<path d="' + planks + '" stroke="#8e5f3e" stroke-width=".7"/>' +
        '<path d="M164 126h14v-3h-14z" fill="#a8744a"/><path d="M176 123v-12" stroke="#5a3d2c" stroke-width="1.2"/><circle cx="176" cy="110" r="2.4" fill="#ffe08a"/>' +
        '<path d="M56 186v-14M60 186v-18M64 186v-12M240 150v-12M244 150v-15" stroke="#3f3048" stroke-width="1.2"/><path d="M60 168v-5M244 135v-5M56 172v-4" stroke="#8a4a3a" stroke-width="2.4" stroke-linecap="round"/>' +
        bench(196, 168, '#3f2c38', '#fff3e0', '#5e4a68');
    } else {
      defs = '<linearGradient id="' + P + 'sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f1640"/><stop offset="1" stop-color="#34418a"/></linearGradient>' +
        '<linearGradient id="' + P + 'water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#23336e"/><stop offset="1" stop-color="#101a44"/></linearGradient>';
      var bulbs = ['', '', ''], i, t;
      for (i = 1; i < 12; i++) {
        t = i / 12;
        var bx = f((1 - t) * (1 - t) * 8 + 2 * (1 - t) * t * 80 + t * t * 170), by = f((1 - t) * (1 - t) * 16 + 2 * (1 - t) * t * 48 + t * t * 18);
        bulbs[i % 3] += 'M' + bx + ' ' + f(by + 2) + 'h0';
      }
      g = '<rect width="300" height="200" fill="url(#' + P + 'sky)"/>' +
        '<path d="M30 70h0M60 24h0M128 18h0M150 70h0M226 30h0M270 84h0M110 60h0M200 22h0" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/>' +
        burst(92, 58, 26, C.gold, 14) + burst(178, 44, 21, C.coral, 12) + burst(222, 92, 17, '#5fd6c8', 11) + burst(44, 100, 12, '#ffb36b', 10) +
        '<path d="M0 132Q60 122 110 128T200 125T300 130V146H0Z" fill="#121a40"/>' +
        tower(150, 134, .55, true) +
        '<rect y="142" width="300" height="58" fill="url(#' + P + 'water)"/>' +
        '<path d="M84 150h16M87 156h10M89 162h6M172 150h14M175 156h8M216 150h12M218 156h8M40 150h8" stroke="' + C.gold + '" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>' +
        '<path d="M172 150h14M216 150h12" stroke="#5fd6c8" stroke-width="1.4" stroke-linecap="round" opacity=".6"/>' +
        '<path d="M149 147h2M147.5 152h5" stroke="#ffe39a" stroke-width="1.2" stroke-linecap="round"/>' +
        '<path d="M120 168q4-2 8 0M200 172q4-2 8 0M240 160q3-1.6 6 0M70 176q4-2 8 0" stroke="#6f86c8" stroke-width=".8" fill="none"/>' +
        '<path d="M0 170Q60 160 120 168L128 200H0Z" fill="#0b1232"/>' +
        '<path d="M8 16Q80 48 170 18" stroke="#3a4680" stroke-width=".7" fill="none"/><g stroke-width="3.6" stroke-linecap="round">' +
        bulbs.map(function (v, n) { return '<path d="' + v + '" stroke="' + [C.gold, C.coral, '#5fd6c8'][n] + '"/>'; }).join('') + '</g>' +
        bench(30, 166, '#6a7cc0', '#f7eedc', '#0b1232');
    }
  
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200" width="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="风铃乐园明信片：' + S[k] + '">' +
      '<defs>' + defs + '<clipPath id="' + P + 'clip"><rect x="9" y="9" width="282" height="182" rx="4"/></clipPath></defs>' +
      '<rect width="300" height="200" rx="7" fill="' + C.cream + '"/>' +
      '<g clip-path="url(#' + P + 'clip)">' + g + '</g>' +
      '<rect x="9" y="9" width="282" height="182" rx="4" fill="none" stroke="#dccaa6" stroke-width=".8"/>' +
      stamp() + '</svg>';
  }
  game.parkCard12={SCENES,NAMES,PRICE,MAX,store,card,list,clean,buy,stamp,write,send,art,open,preview,confirm,view,close,ui:()=>({...ui})}
}
