function home18(){
  const api=letters18(),key='twogether.homes.v1', $=s=>document.querySelector(s)
  // FULL19-BEGIN
  window.lionDone()
  // FULL19-END
  document.title='Twogether · 为你留盏灯'
  document.querySelectorAll('style').forEach(s=>s.remove())
  document.body.innerHTML=`<style>
  *{box-sizing:border-box}body{margin:0;color:#354b43;background:white;font:15px/1.6 system-ui,"PingFang SC",sans-serif}
  main{max-width:1150px;margin:auto;padding: max(20px,env(safe-area-inset-top)) 5% 32px}
  header,nav,.line{display:flex;align-items:center;gap:10px;flex-wrap:wrap}header{justify-content:space-between;margin-bottom:24px}
  h1,h2,p{margin:0 0 12px}h1{font:normal clamp(46px,7vw,82px) Georgia;letter-spacing:-.04em}h2{font-size:26px;line-height:1.3}
  small,.dim{color:#647a73;font-size:13px;overflow-wrap:anywhere}em{font-style:normal;color:#ae6c35;font-size:12px;letter-spacing:2px}
  button,input,textarea,select{font:inherit;color:inherit;border-radius:16px;border:1px solid #dee6df;background:#fff;padding:10px 15px;max-width:100%;min-height:45px}
  button{font-weight:600;cursor:pointer;transition:background .18s}button:hover{background:#f1f6ed}
  .primary{background:#226354;color:white;border-color:transparent}.primary:hover{background:#134b3c}
  .plain{border:0;padding:6px 9px;background:transparent}.brand{font:25px Georgia;padding:0}
  input,textarea{width:100%;margin:4px 0 12px;border-radius:12px}textarea{resize:vertical;display:block}
  .launch{min-height:82vh;min-height:82svh;display:grid;justify-items:center;align-content:center;text-align:center;gap:10px}
  .launch>button,.launch>.resume{width:min(318px,87vw);border-radius:32px}.launch .primary{padding:14px}
  .launch nav{justify-content:center}.launch nav button{width:auto}
  .resume{display:grid;gap:6px}.resume button{border-radius:32px;overflow-wrap:anywhere}
  .world{display:grid;gap:6px;margin:6px 0 16px}
  .world button{display:flex;align-items:center;justify-content:space-between;text-align:left;padding:13px 17px}
  .world button::after{content:'›';font:24px/1 Georgia}.world small{text-align:center}
  button:focus-visible{outline:3px solid #d39c56;outline-offset:2px}
  .launch p{font-size:15px}.launch>small{margin-top:6px}
  @media(max-height:560px) and (min-width:640px){
    .launch{grid-template-columns:1fr 1fr;gap:4px 12px;min-height:88svh}
    .launch>button,.launch>.resume,.launch>nav,.launch>small{grid-column:2;width:min(310px,100%)}
    .launch .hero{grid-column:1;grid-row:1/3;max-height:29vh}
    .launch h1{grid-column:1;grid-row:3;font-size:clamp(36px,7vw,58px)}
    .launch p{grid-column:1;grid-row:4}
  }
  .launch h1{margin:0}.launch p{letter-spacing:3px;color:#758982;margin:0 0 18px}
  .hero{width:210px;max-height:22vh}.wink{transform-origin:100px 82px;animation:wink 5s infinite}@keyframes wink{0%,90%,96%,100%{transform:scaleY(1)}93%{transform:scaleY(.05)}}
  .split{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:22px;align-items:center}
  #scene svg{display:block;width:100%;height:auto;max-height:63vh}
  .panel{background:#faf8f1;border:1px solid #f0ede2;border-radius:28px;padding:24px;overflow-wrap:anywhere}
  .center{max-width:500px;margin:5vh auto}.note{background:white;border-radius:14px;padding:12px 16px;white-space:pre-line;overflow-wrap:anywhere}
  .row{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}.row>*{flex:1 0 auto}
  .on{border-color:#387660;background:#e5f2e9}.bar{display:flex;flex-wrap:wrap;gap:7px;justify-content:center}.bar button{font-size:14px}
  #msg{position:fixed;bottom:7%;left:50%;transform:translateX(-50%);padding:10px 18px;border-radius:18px;background:#263f38;color:white;max-width:90%;width:max-content;z-index:50;pointer-events:none}
  #msg:empty{display:none}label{font-size:14px}.item{border-bottom:1px solid #e1e7da;padding:14px 0;overflow-wrap:anywhere}
  @media(max-width:820px){.split{display:block}#scene svg{max-height:40vh}.panel{padding:18px;margin-top:12px}header{margin-bottom:8px}.brand{font-size:21px}main{padding-inline:4%}.center{margin-top:12px}h2{font-size:22px}.bar{gap:4px}.bar button{padding:7px 10px}}
  @media(prefers-reduced-motion:reduce){*{animation:none!important}}
  </style><main></main><div id="msg" role="status"></div>`
  const main=$('main'),esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
  let data={homes:[],active:''},p,inv,gift=1,timer,output='',volatile=false
  const uid=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('')
  const blank=()=>({id:uid(),name:'',title:'窗边的小家',note:'等你醒来，桌上有一杯热茶。',pet:true,cat:'团子',coat:0,theme:0,layout:0,spot:0,plant:0,night:false,inbox:[],friends:[]})
  function say(t){clearTimeout(timer);$('#msg').textContent=t;timer=setTimeout(()=>$('#msg').textContent='',3400)}
  function validate(h){
    const clean=api.read(api.invite(h)).home
    const inbox=[],friends=[]
    for(const r of h.inbox.slice().reverse())inbox.unshift(api.accept({...clean,inbox},r)[0])
    for(const c of h.friends){if(api.read(c).kind!=='invite'||friends.length>=60)throw Error('好友记录有误');friends.push(c)}
    return {...clean,inbox,friends}
  }
  try{
    const d=JSON.parse(localStorage.getItem(key)||'null')
    if(d)data={homes:d.homes.map(validate),active:d.active}
    p=data.homes.find(x=>x.id===data.active)||data.homes[0]
  }catch{volatile=true}
  function save(){
    data.active=p?.id||''
    try{if(volatile)throw Error();localStorage.setItem(key,JSON.stringify(data))}
    catch{volatile=true;say('未能写入本机，请从「我的小家」导出备份。')}
  }
  const b=(a,t,c='')=>`<button data-a="${a}" class="${c}">${t}</button>`
  function page(html,head=true){
    main.innerHTML=(head?`<header>${b('start','Twogether','plain brand')}<nav>${b('homes','我的小家','plain')}${b('friends','好友','plain')}${b('open','收卡片','plain')}</nav></header>`:'')+html+(volatile?'<p>临时模式，请导出备份后再离开。</p>':'')
    window.scrollTo(0,0)
  }
  let tourButton='',storyLink='',worldHint='',worldButton=()=>'',backupHint=''
  // FULL19-BEGIN
  storyLink=b('lion','去 29 幢找 Lion 玩  ›','plain')
  tourButton=b('tour','进屋看看 · 3D')
  worldHint='<small>出门去金鸡湖，逛累了随时回来。</small>'
  backupHint='小屋备份不含 3D 世界进度和 Lion 的故事。'
  worldButton=()=>p&&!volatile?b('world','进入 3D 小家','primary'):''
  // FULL19-END
  function start(){
    page(`<div class="launch"><svg class="hero" viewBox="0 0 210 144" fill="none" stroke="#536c61" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
    <ellipse cx="105" cy="131" rx="84" ry="7" fill="#eff3ef" stroke="none"/>
    <path d="M140 125Q199 135 186 88C174 62 206 66 202 99Q200 142 138 131" fill="#fff"/>
    <path fill="#fff" d="M52 103Q39 89 52 61L50 25Q51 14 61 20L85 36Q105 31 126 36L151 19Q160 16 158 30L156 61Q172 98 151 106Q169 132 140 131H66Q42 131 52 103Z"/>
    <path fill="#ffcfbf" stroke="none" d="M59 53L58 29L77 42M132 42L151 29L149 53"/>
    <g class="wink" stroke-width="9"><path d="M79 76v4M128 76v4"/></g>
    <path d="M98 85q6 5 12 0M104 89q-5 9-11 3M104 89q5 9 11 3M62 86l-27 -5M62 94l-23 6M146 86l27 -5M146 94l23 6"/>
    <rect x="73" y="102" width="62" height="32" rx="3" fill="#ffedc8" stroke="#bf884a"/><path d="M74 104l30 19 30-19" stroke="#bf884a"/>
    <circle cx="104" cy="122" r="5" fill="#cd795e" stroke="none"/><path fill="#fff" d="M58 119q9-20 24-9q10 11-3 17H63M149 119q-9-20-24-9q-10 11 3 17h16"/>
    </svg><h1>Twogether</h1><p>给远方的你，留一盏灯</p>
    <div class="resume">${p?worldButton()+b('home','回到「'+esc(p.title)+'」',worldButton()?'':'primary'):b('new','布置我的第一间小家','primary')+worldHint}</div>
    ${b('open','收到朋友的邀请或回信')}${storyLink}
    <nav>${b('homes','我的小家','plain')}${b('friends','好友与来信','plain')}</nav><small>Beta 19　·　本机存档</small></div>`,false)
  }
  const center=html=>page('<div class="panel center">'+html+'</div>')
  function edit(fresh){
    let h=fresh?blank():p
    center(`<em>MY HOME</em><h2>${fresh?'从一间小屋开始':'小家档案'}</h2>
      <label>怎么称呼你？<input id="nick" maxlength="12" placeholder="给朋友看的昵称" value="${esc(h.name)}"></label>
      <label>家的名字<input id="title" maxlength="16" value="${esc(h.title)}"></label>
      <label>谁住在这里？<select id="pet"><option value="y">和猫咪一起</option><option value="n" ${h.pet?'':'selected'}>先不养宠物</option></select></label>
      <div id="catrow" ${h.pet?'':'hidden'}><label>猫咪名字<input id="cat" maxlength="12" value="${esc(h.cat)}"></label></div>
      <label>给访客的便签<textarea id="note" maxlength="60">${esc(h.note)}</textarea></label>
      <small>档案存在此浏览器。分享时以上内容会出现在卡片中，请使用昵称。</small>
      <div class="row">${b('cancel','返回')}${b('finish','进屋布置','primary')}</div>`)
    $('#pet').onchange=()=>$('#catrow').hidden=$('#pet').value==='n'
    $('[data-a=finish]').onclick=()=>guard(()=>{
      const next={...h,name:$('#nick').value.trim(),title:$('#title').value.trim(),pet:$('#pet').value==='y',cat:$('#pet').value==='y'?$('#cat').value.trim()||'团子':'团子',note:$('#note').value.trim()}
      if(!next.name||!next.title)throw Error('先写下昵称和家的名字吧。')
      api.invite(next)
      if(fresh)data.homes.push(next);else Object.assign(p,next)
      if(fresh)p=next
      save();home()
    })
  }
  const scenes=['奶油绿','杏花粉','晴空蓝'],coats=['白猫','橘猫','黑猫','灰猫'],gifts=['','一束花','一封信','小蛋糕']
  function room(h,g){return '<div id="scene">'+room18({...h,gift:g})+'</div>'}
  function defaults(){return [400,p.layout===2?388:364,655,339,'']}
  function arrange(){
    const svg=$('#scene svg')
    for(const obj of svg.querySelectorAll('[data-move]')){
      const pot=obj.dataset.move==='plant',i=pot?2:0
      obj.style.cssText='cursor:grab;touch-action:none'
      obj.onpointerdown=e=>{
        if(!e.isPrimary)return
        e.preventDefault()
        const matrix=obj.parentNode.getScreenCTM().inverse(),pos=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix)
        const from=pos(e),d=(p.decor||defaults()).slice(),x=d[i],y=d[i+1]
        obj.setPointerCapture(e.pointerId)
        obj.onpointermove=e=>{
          if(!e.isPrimary)return
          const to=pos(e)
          d[i]=Math.min(pot?681:485,Math.max(pot?565:315,Math.round(x+to.x-from.x)))
          d[i+1]=Math.min(pot?373:396,Math.max(pot?305:320,Math.round(y+to.y-from.y)))
          obj.setAttribute('transform','translate('+d[i]+' '+d[i+1]+')')
        }
        obj.onlostpointercapture=()=>{obj.onpointermove=null;p.decor=d;save()}
      }
    }
  }
  function photo(){
    center(`<h2>从照片里选毛色</h2><p>选一张照片，点一下猫咪身上想要的颜色。再点可以重选。</p>
    <input id="pic" type="file" accept="image/jpeg,image/png,image/webp">
    <canvas hidden id="sample" style="width:100%;cursor:crosshair;border-radius:16px"></canvas>
    <label>也可以直接选颜色　<input type="color" id="swatch" style="width:80px;padding:4px" value="#${p.decor?.[4]||'edd2b1'}"></label>
    <p class="dim">只保存和分享选中的颜色，照片留在设备上。保留当前花纹，可在屋里换回预设毛色。</p>
    <div class="row">${b('home','取消')}${b('apply','用这个颜色','primary')}</div>`)
    const canvas=$('#sample'),swatch=$('#swatch'),ctx=canvas.getContext('2d')
    $('#pic').onchange=async e=>{
      const f=e.target.files[0];if(!f)return
      if(f.size>16*1024*1024||!['image/png','image/jpeg','image/webp'].includes(f.type))return say('请选择 16 MB 内的 JPG、PNG 或 WebP。')
      const img=new Image(),url=URL.createObjectURL(f)
      try{
        img.src=url;await img.decode()
        const k=Math.min(1,800/Math.max(img.naturalWidth,img.naturalHeight))
        canvas.width=Math.max(1,Math.round(img.naturalWidth*k));canvas.height=Math.max(1,Math.round(img.naturalHeight*k))
        ctx.drawImage(img,0,0,canvas.width,canvas.height);canvas.hidden=false
      }catch{say('这张图无法读取，试试 JPG。')}finally{URL.revokeObjectURL(url)}
    }
    canvas.onclick=e=>{
      const r=canvas.getBoundingClientRect()
      const rgb=ctx.getImageData((e.clientX-r.left)*canvas.width/r.width,(e.clientY-r.top)*canvas.height/r.height,1,1).data
      swatch.value='#'+Array.from(rgb.slice(0,3),v=>v.toString(16).padStart(2,'0')).join('')
      say('已取色 '+swatch.value)
    }
    $('[data-a=apply]').onclick=()=>{p.decor=p.decor||defaults();p.decor[4]=swatch.value.slice(1);save();home()}
  }
  function home(){
    if(!p)return edit(true)
    let r=p.inbox[0]
    page(`<div class="split"><div>${room(p,r?.gift||0)}
    <div class="bar">${b('night',p.night?'打开晨光':'点亮夜灯')}${b('theme','色调 · '+scenes[p.theme])}${b('layout','换家具布局')}${b('plant','换绿植')}${p.pet?b('coat',p.decor?.[4]?'换回预设':coats[p.coat])+b('photo','照片取色')+b('spot','叫'+esc(p.cat)+'过来'):''}</div></div>
    <div class="panel"><em>${esc(p.name)} 的房间</em><h2>${esc(p.title)}</h2>
    ${worldButton()?'<div class="world">'+worldButton()+worldHint+'</div>':''}
    <p class="note">${esc(p.note)||'桌上还有一张空便签。'}</p>
    ${r?'<p>来自 '+esc(r.from)+' 的'+gifts[r.gift]+'</p><p class="note">'+esc(r.text)+'</p>':'<p class="dim">点亮夜灯，写下便签，把此刻的小屋发给朋友。你睡着以后，朋友也能来坐坐。</p>'}
    <div class="row">${b('edit','改便签和档案')}${b('invite','邀请串门',worldButton()?'on':'primary')}</div>
    <div class="row">${b('inbox','信箱 · '+p.inbox.length)}${b('friends','好友 · '+p.friends.length)}</div>
    <small>拖动茶几和大盆栽微调位置。布置自动保存在本机。</small></div></div>`)
    arrange()
  }
  function homes(){
    center(`<h2>我的小家</h2>${data.homes.map((h,i)=>`<div class="item">${b('pick'+i,esc(h.title))}　${esc(h.name)} · ${h.inbox.length} 封信</div>`).join('')}
    <div class="row">${b('new','新建小家','primary')}${p?b('export','备份当前小家'):''}</div>
    <label>从备份新增小家<input type="file" accept=".json" id="file"></label>
    <small>备份含私人信件与好友，换设备时请自己保管。同一间屋不能重复导入。${backupHint}</small>`)
    $('#file').onchange=async()=>{
      const f=$('#file').files[0];if(!f)return
      try{
        if(f.size>500000)throw Error()
        const h=validate(JSON.parse(await f.text()))
        if(data.homes.some(x=>x.id===h.id))return say('已有这个家，未覆盖本机进度。')
        data.homes.push(h);p=h;save();home()
      }catch{say('备份格式有误或文件过大。')}
    }
  }
  function share(code,answer){
    output=/^https?:$/.test(location.protocol)?location.origin+location.pathname+'#'+code:code
    center(`<em>TWOGETHER POST</em><h2>${answer?'把回信交给朋友':'请朋友来坐坐'}</h2>
    <p>${answer?'复制后发给屋主。对方打开并收下，礼物才会出现在桌上。':'复制后发给朋友。对方打开后，可以收藏小屋、留下礼物并回信。'}</p>
    <textarea readonly id="out" rows="4"></textarea><div class="row">${b('copy','复制'+(output===code?'卡片码':'链接'),'primary')}${b('code','只复制卡片码')}</div>
    <small>卡片可转发，未加密。仅发给信任的人。离线版可在「收卡片」粘贴卡片码。不会自动送达。</small>
    <div class="row">${b(answer?'visit':'home','返回')}</div>`)
    $('#out').value=output
  }
  function mail(raw){
    const card=api.read(raw.trim().split('#').pop())
    if(card.kind==='invite'){
      inv=card;gift=1;visit()
      // FULL19-BEGIN
      try{
        const [code,name,note,item]=JSON.parse(sessionStorage.getItem('twogether.draft19')||'[]')
        if(code===api.invite(inv.home)){
          sessionStorage.removeItem('twogether.draft19')
          $('#from').value=name;$('#text').value=note
          if([1,2,3].includes(item))$('[data-a=gift'+item+']').click()
        }
      }catch{}
      // FULL19-END
      return
    }
    const target=data.homes.find(h=>h.id===card.to)
    if(!target)throw Error('找不到收件小屋。请用当初发邀请的设备打开，或先导入备份。')
    if(target.inbox.some(x=>x.id===card.id)){p=target;inbox();say('这封信已经收下啦。');return}
    center(`<em>寄往 · ${esc(target.title)}</em><h2>${esc(card.from)} 留下了${gifts[card.gift]}</h2>
    <p class="note">${esc(card.text)}</p><small>昵称由来访者填写，未验证身份。</small>
    <div class="row">${b('start','稍后再看')}${b('take','收下礼物','primary')}</div>`)
    $('[data-a=take]').onclick=()=>guard(()=>{target.inbox=api.accept(target,card);p=target;save();home()})
  }
  function visit(){
    const h=inv.home
    page(`<div class="split"><div>${room(h,gift)}<div class="bar">${gifts.slice(1).map((t,i)=>b('gift'+(i+1),t,gift===i+1?'on':'')).join('')}</div></div>
    <div class="panel"><em>来访 · ${esc(h.name)} 的邀请</em><h2>${esc(h.title)}</h2>
    <div class="row">${tourButton}</div><p class="note">${esc(h.note)||'请进来坐坐。'}</p>
    ${h.pet?'<p>和'+esc(h.cat)+'一起坐一会儿。</p>':''}
    <label>来访昵称<input id="from" maxlength="12" value="${esc(p?.name||'')}" placeholder="可直接回信，无需建家"></label>
    <label>留给对方的话<textarea id="text" maxlength="60" placeholder="你睡着的时候，我来过啦。"></textarea></label>
    <div class="row">${b('add','收藏小屋')}${b('reply','生成回信','primary')}</div><small>选择桌上的礼物，再把回信链接发给对方。收藏仅保留这次的布置。</small></div></div>`)
  }
  function friends(){
    if(!p)return center('<h2>远方的朋友</h2><p>先创建自己的小家，就可以收藏朋友发来的小屋。</p>'+b('new','建一个家','primary')+b('open','直接来访'))
    center(`<h2>好友小屋</h2><p class="dim">保存在「${esc(p.title)}」里的邀请快照，收到新邀请后可重新收藏。</p>${p.friends.map((c,i)=>{const h=api.read(c).home;return '<div class="item">'+b('friend'+i,esc(h.title))+'　'+esc(h.name)+b('del'+i,'移除','plain')+'</div>'}).join('')}
    <div class="row">${b('open','收邀请')}${b('invite','邀请朋友','primary')}${b('inbox','信箱')}</div>`)
  }
  function inbox(){
    center(`<h2>${esc(p.title)} · 来信</h2>${p.inbox.map(r=>'<div class="item"><b>'+esc(r.from)+'</b>　'+gifts[r.gift]+'<p>'+esc(r.text)+'</p></div>').join('')||'第一封信，会来自谁呢？'}
    <div class="row">${b('home','回家')}${b('open','收卡片')}</div>`)
  }
  function guard(fn){try{fn()}catch(e){say(e.message||'请检查卡片。')}}
  const actions={
    refresh:()=>location.reload(),photo,start,home,homes,inbox,friends,visit,new:()=>edit(true),edit:()=>edit(false),cancel:()=>p?home():start(),
    // FULL19-BEGIN
    tour:()=>{
      const code=api.invite(inv.home)
      try{sessionStorage.setItem('twogether.draft19',JSON.stringify([code,$('#from').value,$('#text').value,gift]))}catch{}
      location.hash='tour19-'+code
      location.reload()
    },
    lion:()=>{location.hash='lion';location.reload()},
    world:()=>{
      if(!p||volatile)throw Error('请先备份小屋，恢复本机存档后再进入。')
      const current=JSON.parse(localStorage.getItem(key)||'null')
      if(!current?.homes?.some(h=>h.id===p.id))throw Error('本机未找到这个家，请先恢复备份。')
      location.hash='world-'+p.id
      location.reload()
    },
    // FULL19-END
    export:()=>{const a=document.createElement('a');a.download='Twogether-'+p.id.slice(0,6)+'.json';a.href=URL.createObjectURL(new Blob([JSON.stringify(p)],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)},
    invite:()=>share(api.invite(p),false),
    reply:()=>share(api.reply(inv,{name:$('#from').value.trim()},gift,$('#text').value.trim()),true),
    open:()=>center('<h2>收卡片</h2><p>粘贴朋友发来的完整链接或 TW18_ 开头的卡片码。</p><textarea id="raw" rows="5" maxlength="2048"></textarea>'+b('read','打开卡片','primary')+b('start','返回','plain')),
    read:()=>mail($('#raw').value),
    add:()=>{
      if(!p){const first=blank();first.name=$('#from').value.trim();if(!first.name)throw Error('先填昵称，将为你创建一间本机小屋。');api.invite(first);p=first;data.homes.push(p)}
      if(p.id===inv.id)throw Error('这是自己的小家。')
      const rest=p.friends.filter(c=>api.read(c).id!==inv.id)
      if(rest.length>=60)throw Error('收藏已满，请先移除旧卡片。')
      p.friends=[api.invite(inv.home),...rest];save();say('已收藏在「'+p.title+'」的好友里。')
    }
  }
  main.addEventListener('click',e=>guard(()=>{
    const a=e.target.closest('button')?.dataset.a
    if(!a)return
    if(Object.hasOwn(actions,a))return actions[a]()
    if(a==='copy'||a==='code'){
      const field=$('#out');field.value=a==='code'?output.split('#').pop():output;field.select()
      if(!navigator.clipboard)return say('请长按选中文字复制。')
      navigator.clipboard.writeText(field.value).then(()=>say('已复制，发给朋友吧。'),()=>say('请长按选中文字复制。'));return
    }
    if(a.startsWith('pick')){p=data.homes[+a.slice(4)];save();home()}
    else if(a.startsWith('friend'))mail(p.friends[+a.slice(6)])
    else if(a.startsWith('del')){p.friends.splice(+a.slice(3),1);save();friends()}
    else if(a.startsWith('gift')){
      gift=+a.slice(4);$('#scene').outerHTML=room(inv.home,gift)
      main.querySelectorAll('[data-a^=gift]').forEach(x=>x.classList.toggle('on',x.dataset.a===a))
    }else if(['night','theme','plant','spot','coat','layout'].includes(a)){
      if(a==='coat'&&p.decor?.[4]){p.decor[4]='';save();home();return}
      if(a==='layout'&&p.decor)p.decor=[400,(p.layout+1)%3===2?388:364,655,339,p.decor[4]]
      p[a]=a==='night'?!p.night:(p[a]+1)%(a==='coat'?4:3);save();home()
    }
  }))
  function receive(){
    const target=/^#home-([a-f0-9]{32})$/.exec(location.hash)
    if(target){
      const selected=data.homes.find(h=>h.id===target[1])
      if(selected){p=selected;return home()}
      say('本机找不到这间小家，请在「我的小家」中恢复备份。')
    }
    start()
    if(location.hash.startsWith('#TW18_'))guard(()=>mail(location.hash.slice(1)))
  }
  window.addEventListener('hashchange',()=>{if(/^#(TW18_|home-)/.test(location.hash))receive()})
  window.addEventListener('storage',e=>{if(e.key===key){volatile=true;center('<h2>另一页更新了小家</h2><p>请刷新后继续，避免覆盖进度。</p>'+b('refresh','刷新进度','primary'));main.querySelector('header').remove()}})
  receive()
}

