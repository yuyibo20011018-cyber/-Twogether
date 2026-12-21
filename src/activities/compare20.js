export function registerCompare20(game) {
  // Only a single manual catch, a game-specific random player tag and a chosen
  // nickname travel in an invitation. No save IDs, inventories, addresses or URL queries.
  const fail = (message='鱼获码不完整，请复制完整链接或 F20_ 开头的鱼获码。') => { throw Error(message) }
  const tag = x => typeof x==='string' && /^[a-f0-9]{16}$/.test(x)
  const goodAlias = x => typeof x==='string' && x.length<=24 && x.trim()===x && x.length>0 &&
    [...x].length<=12 && !/[<>\p{Cc}\p{Cs}\p{Cf}]/u.test(x)
  const f20 = /^F20_[0-9a-zA-Z_-]{12,300}$/
  const same = (a,b) => a.owner===b.owner && a.id===b.id
  function checked([owner,alias,id,kind,mm,grams,spot,at]){
    const s = Number.isInteger(kind) && game.species10[kind]
    if(!s || !tag(owner) || !goodAlias(alias) || typeof id!=='string' || !/^[a-z0-9]{1,32}$/.test(id) ||
       !Number.isInteger(mm) || mm<s[1]*10 || mm>s[2]*10 || !Number.isInteger(grams) || grams<1 ||
       grams>20000 || game.weigh20(kind,mm/10)!==grams || s[3]!==spot ||
       !Number.isSafeInteger(at) || at<1 || at>8640000000000000) fail()
    return {owner,alias,id,kind,name:s[0],cm:mm/10,grams,spot,at}
  }
  function encode(f){
    const fields=[f.owner,f.alias,f.id,f.kind,Math.round(f.cm*10),f.grams,f.spot,f.at]
    checked(fields)
    const bytes=new TextEncoder().encode(JSON.stringify(fields))
    return 'F20_'+btoa(String.fromCharCode(...bytes)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
  }
  function decode(raw){
    if(typeof raw!=='string'||raw.length>2048)fail()
    const code=raw.trim().split('#fish20-').pop()
    if(!f20.test(code))fail()
    try{
      const data=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(
        Uint8Array.from(atob(code.slice(4).replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0))))
      if(!Array.isArray(data)||data.length!==8)fail()
      const f=checked(data)
      if(encode(f)!==code)fail()
      return f
    }catch{fail()}
  }
  const mine=()=>game.pond20().records.filter(x=>x.manual===true)
  function peers(){
    const list=game.data.duel20?.best
    const valid=[]
    if(Array.isArray(list))for(const code of list.slice(0,180)){
      try{const f=decode(code);if(!valid.some(x=>same(x,f)))valid.push(f)}catch{}
    }
    return valid
  }
  function write(next){
    const old=game.data.duel20
    game.data.duel20=next
    if(!game.save()){
      game.data.duel20=old
      fail('本机没有存储空间，暂时无法保存。')
    }
  }
  function share(id,alias){
    if(!goodAlias(alias))fail('请填写 1 至 12 个字的比赛昵称，不含特殊控制符。')
    const f=mine().find(x=>x.id===id)
    if(!f)fail('先亲手钓到一条鱼，再发起挑战吧。')
    const prev=game.data.duel20
    const owner=tag(prev?.owner)?prev.owner:Array.from(crypto.getRandomValues(new Uint8Array(8)),v=>v.toString(16).padStart(2,'0')).join('')
    const code=encode({...f,owner,alias})
    if(prev?.owner!==owner||prev.alias!==alias)write({owner,alias,best:peers().map(encode)})
    return code
  }
  function accept(raw){
    const f=decode(raw),all=peers(),prev=game.data.duel20
    if(f.owner===prev?.owner)fail('这是你自己的记录，请粘贴好友发来的鱼获码。')
    if(all.some(x=>same(x,f)))return '这条鱼已经记过啦。'
    const matches=x=>x.owner===f.owner&&x.kind===f.kind
    const old=all.find(matches)
    if(old&&old.cm>=f.cm&&old.grams>=f.grams)return '已保留好友这个鱼种的最佳成绩。'
    if(!old&&all.length>=180)fail('本地记录已满，先移除一条旧记录吧。')
    write({owner:prev?.owner,alias:prev?.alias,best:[f,...all.filter(x=>!matches(x))].map(encode)})
    return old?'好友刷新了同种鱼纪录！':'已收进好友榜。'
  }
  const best=(list,kind,by)=>list.filter(x=>kind==null||x.kind===kind)
    .sort((a,b)=>b[by]-a[by]||b.grams-a.grams||b.cm-a.cm)
  function board(kind,by){
    const players=new Map()
    for(const f of best([...mine().map(x=>({...x,owner:'me',alias:'我'})),...peers()],kind,by)){
      if(!players.has(f.owner))players.set(f.owner,f)
    }
    return Array.from(players.values())
  }
  game.match20={share,decode,accept,peers,board}
  let active
  game.closeCompare20=()=>{
    if(!active)return
    const d=active
    active=null
    game.compareOpen20=false
    d.close();d.remove()
  }
  game.compare20=(raw='',initialId)=>{
    game.closeAquarium20?.()
    game.closeCompare20()
    if(game.dialog?.open)game.dialog.close()
    const d=active=document.createElement('dialog')
    game.compareOpen20=true
    d.id='duel20'
    d.setAttribute('aria-label','水域鱼友赛')
    d.onclose=()=>{if(active===d)game.closeCompare20()}
    d.onkeydown=e=>e.stopPropagation()
    document.body.append(d)
    const q=s=>d.querySelector(s)
    d.innerHTML=`<style>
      #duel20{width:min(558px,96vw);max-width:96vw;max-height:94dvh;overscroll-behavior:contain;color:#28474a;background:#fff9e9;padding:0 0 15px;border:3px solid #fff9ea;box-shadow:0 4px #debf83,0 16px 60px #002f4055;text-align:left;font:600 14px/1.5 system-ui,sans-serif}
      #duel20::backdrop{background:#09252799;backdrop-filter:blur(3px)}
      #duel20 *{box-sizing:border-box}
      #duel20 header{display:flex;align-items:center;gap:10px;color:#fff8d8;padding:13px 18px;background:radial-gradient(circle at 92% -50%,#e6c990 4%,transparent 22%),linear-gradient(135deg,#085164,#338a86)}
      #duel20 header b{display:block;font-size:21px;letter-spacing:1px}
      #duel20 header small{color:#d8f6e7}
      #duel20 header svg{width:55px;flex-shrink:0}
      #duel20 main{padding:14px 16px 0}
      #duel20 button,#duel20 input,#duel20 select{font:inherit;padding:9px 11px;border-radius:14px;color:inherit;background:#f3e5ca;margin:0;min-height:42px;max-width:100%;min-width:0;border:0}
      #duel20 button{cursor:pointer;white-space:nowrap}
      #duel20 button:hover{transform:none;filter:brightness(.96)}
      #duel20 input,#duel20 select{background:#fffdfa;border:1px solid #dad6bf;width:100%;user-select:text;font-size:16px}
      #duel20 .green,#duel20 button[aria-pressed=true]{background:#186865;color:white}
      #duel20 .sun{background:#edaf58;color:#523318}
      #duel20 button[data-c=close]{background:#ffffff24;color:white;border-radius:50%;margin-left:auto;width:42px;font-size:21px;padding:0}
      #duel20 .pair{display:grid;grid-template-columns:1fr 1fr;gap:8px}
      #duel20 article{background:#dbf0e7;color:#185855;border-radius:17px;padding:10px;min-width:0;overflow-wrap:anywhere}
      #duel20 article+article{background:#ffe9c2;color:#7b411e}
      #duel20 .specimen20{height:54px;display:grid;place-items:center;background:radial-gradient(ellipse at center,#fff9,transparent 70%);margin:2px 0}
      #duel20 .specimen20 svg{width:100%;height:54px;filter:drop-shadow(0 3px 2px #634d202f)}
      #duel20 article:first-child .specimen20 svg{transform:scaleX(-1)}
      #duel20 article b{font-size:clamp(17px,5vw,21px);display:block}
      #duel20 article span{display:block;font-size:15px}
      #duel20 small,#duel20 label{font-size:12px;display:block;line-height:1.5}
      #duel20 label{margin:9px 0 5px}
      #duel20 .row20{display:flex;gap:6px;align-items:center;margin:6px 0}
      #duel20 .row20>*{flex:1}
      #duel20 .row20>button{flex:0 0 auto}
      #duel20 .verdict{color:#125d57;text-align:center;font-size:15px;padding:8px 1px}
      #duel20 .msg{font-size:13px;color:#914522;margin:6px 0}
      #duel20 .rule{color:#74654f;font-weight:500}
      #duel20 .result{display:flex;align-items:center;gap:8px;padding:6px 3px;border-bottom:1px dashed #dbcda9}
      #duel20 .result span{flex:1;overflow-wrap:anywhere}
      #duel20 .result button{font-size:12px;min-height:36px;padding:6px 8px}
      #duel20 [hidden]{display:none!important}
      #duel20 details{border-top:1px dashed #cdbd99;padding-top:9px;margin:10px 0}
      #duel20 summary{cursor:pointer;font-size:15px}
      @media(max-width:400px){#duel20 main{padding:10px 10px 0}#duel20 header{padding:10px}#duel20 .row20{flex-wrap:wrap}#duel20 button{padding-inline:8px}#duel20 header svg{width:39px}}
    </style>
    <header><svg viewBox="0 0 64 50" fill="none" aria-hidden="true"><path d="M3 30Q15 5 45 21L60 12L56 26L61 38L45 32Q19 49 3 30Z" fill="#ffcf72"/><path d="M17 18Q31 17 24 37M30 22Q44 25 32 31M6 45Q17 41 26 45T46 44" stroke="#fff5d7" stroke-width="3"/><circle cx="12" cy="26" r="2.6" fill="#19525a"/><circle cx="5" cy="15" r="3" stroke="#fff"/><circle cx="17" cy="7" r="4" fill="#fffb"/></svg>
      <div><b>水域鱼友赛</b><small>亲手钓的鱼，按上岸时的大小比</small></div><button data-c="close" aria-label="关闭鱼友赛">×</button></header>
    <main>
      <div class="pair"><article></article><article></article></div>
      <div class="verdict"></div>
      <div class="pair"><button data-c="grams">比重量</button><button data-c="cm">比长度</button></div>
      <label for="mine20">我的参赛鱼</label><select id="mine20"></select>
      <div class="row20" id="send20"><input id="nick20" maxlength="24" placeholder="比赛昵称" aria-label="比赛昵称"><button class="sun" data-c="share">复制挑战链接</button><button data-c="code">复制码</button></div>
      <input id="out20" readonly hidden aria-label="分享内容">
      <small class="rule">只分享昵称和这一条鱼的捕获数据。好友打开链接或粘贴鱼获码，再发回自己的成绩。</small>
      <div class="row20"><input id="in20" placeholder="粘贴好友链接或鱼获码" aria-label="好友鱼获码" maxlength="2048"><button data-c="accept" class="green">收下比一比</button></div>
      <div role="status" class="msg"></div>
      <details><summary>好友榜</summary><div class="pair" style="margin:8px 0"><button data-c="all">总榜</button><button data-c="one">同种鱼榜</button></div><div id="scores20"></div></details>
      <small class="rule">本机友谊赛 · 成绩由朋友分享，未经联网认证。每位好友每个鱼种保留最佳成绩。</small>
      <div class="row20"><button data-c="tank">我的鱼缸</button><button data-c="fish" class="green">去手钓</button></div>
    </main>`
    const status=t=>q('.msg').textContent=t
    const metric=(fish,field)=>field==='grams'?fish.grams+' 克':fish.cm.toFixed(1)+' 厘米'
    const add=(root,element,text)=>{
      const node=document.createElement(element)
      node.textContent=text;root.append(node)
      return node
    }
    const own=mine(), input=q('#in20'), nick=q('#nick20'), select=q('#mine20'), out=q('#out20')
    let rival=peers()[0], mode='grams', speciesOnly=false
    const pressed=(name,v)=>q('[data-c="'+name+'"]').setAttribute('aria-pressed',String(v))
    function hideShare(){out.hidden=true;out.value='';status('')}
    function ticket(index,f){
      const root=d.querySelectorAll('article')[index]
      root.replaceChildren()
      add(root,'small',index===0?'我的鱼获':'好友 · '+(f?.alias||'等你来赛'))
      if(!f){
        add(root,'b',index===0?'还没开竿':'等待来信')
        add(root,'small',index===0?'自动钓和旧纪录不计入':'粘贴好友鱼获码')
        return
      }
      const picture=add(root,'div','')
      picture.className='specimen20'
      picture.innerHTML=game.aquaticArt10(f.name)
      add(root,'b',metric(f,mode))
      add(root,'span',f.name+' · '+metric(f,mode==='cm'?'grams':'cm'))
      add(root,'small',(index===1&&f.kind<18?'好友鱼获':game.catchArea23(f))+' · '+new Date(f.at).toLocaleDateString('zh-CN',{month:'numeric',day:'numeric'}))
    }
    function update(){
      const f=own.find(x=>x.id===select.value)
      ticket(0,f);ticket(1,rival)
      const diff=f&&rival?f[mode]-rival[mode]:null
      q('.verdict').textContent=diff===null?(f?'发给朋友，等对方回一条鱼':'先手钓一条鱼，再来比成绩'):
        diff===0?'平手！再比一竿？':(diff>0?'你领先 ':'好友领先 ')+Math.abs(diff).toFixed(mode==='grams'?0:1)+(mode==='grams'?' 克':' 厘米')+(f.kind===rival.kind?' · 同种鱼':' · 跨鱼种')
      const kind=speciesOnly?(rival?.kind??f?.kind):null
      pressed('grams',mode==='grams');pressed('cm',mode==='cm')
      pressed('all',!speciesOnly);pressed('one',speciesOnly)
      const scores=q('#scores20')
      scores.replaceChildren()
      const list=board(kind,mode)
      q('summary').textContent='好友榜 · '+(kind==null?'全部鱼种':game.species10[kind][0])+' · '+list.length+' 人'
      if(!list.length)add(scores,'small','暂无成绩')
      list.forEach((entry,i)=>{
        const line=add(scores,'div','')
        line.className='result'
        add(line,'span',(i+1)+'  '+entry.alias+' · '+entry.name)
        add(line,'b',metric(entry,mode))
        if(entry.owner!=='me'){
          add(line,'button','对比').onclick=()=>{rival=entry;choose();d.scrollTop=0}
          add(line,'button','移除').onclick=()=>{
            try{
              const list=peers().filter(x=>!same(x,entry))
              write({...game.data.duel20,best:list.map(encode)})
              if(rival&&same(rival,entry))rival=list[0]
              update();status('已从本机移除这条好友成绩。')
            }catch(e){status(e.message)}
          }
        }
      })
    }
    function choose(){
      hideShare()
      select.value=(best(own,rival?.kind,mode)[0]||best(own,null,mode)[0])?.id||''
      update()
    }
    if(goodAlias(game.data.duel20?.alias))nick.value=game.data.duel20.alias
    if(!own.length){
      q('#send20').hidden=true
      select.hidden=true
      q('label').hidden=true
    }
    own.forEach(f=>{
      const option=add(select,'option',f.name+' · '+metric(f,'grams')+' · '+metric(f,'cm')+' · '+new Date(f.at).toLocaleDateString('zh-CN'))
      option.value=f.id
    })
    select.onchange=()=>{hideShare();update()}
    nick.oninput=hideShare
    if(own.some(f=>f.id===initialId)){
      select.value=initialId
      update()
    }else choose()
    async function copy(asLink){
      hideShare()
      try{
        const code=share(select.value,nick.value.trim())
        const web=asLink&&/^https?:$/.test(location.protocol)
        const value=web?location.origin+location.pathname+'#fish20-'+code:code
        out.value=value;out.hidden=false
        try{
          await navigator.clipboard.writeText(value)
          if(out.value===value)status(web?'已复制链接，发给好友吧。':'已复制鱼获码，发给好友粘贴。')
        }catch{
          if(out.value===value){out.select();status('请长按选中的内容复制。')}
        }
      }catch(e){status(e.message)}
    }
    q('[data-c=share]').textContent=/^https?:$/.test(location.protocol)?'复制挑战链接':'复制鱼获码'
    if(!/^https?:$/.test(location.protocol))q('[data-c=code]').hidden=true
    const actions={
      close:game.closeCompare20,
      fish:()=>{game.closeCompare20();rival?game.waterMap23(game.speciesWater23(rival.kind)):game.startFishing20()},
      tank:()=>{game.closeCompare20();game.aquarium20()},
      accept:()=>{
        try{
          const result=accept(input.value)
          rival=decode(input.value)
          input.value='';choose();status(result);d.scrollTop=0
        }catch(e){status(e.message)}
      },
      grams:()=>{mode='grams';update()},
      cm:()=>{mode='cm';update()},
      one:()=>{speciesOnly=true;update()},
      all:()=>{speciesOnly=false;update()},
      share:()=>copy(true),code:()=>copy(false)
    }
    for(const btn of d.querySelectorAll('[data-c]'))btn.onclick=actions[btn.dataset.c]
    if(typeof raw==='string'&&raw){
      try{
        rival=decode(raw)
        input.value=encode(rival)
        choose()
        status('正在预览，点「收下比一比」后记入本机好友榜。')
      }catch(e){status(e.message)}
    }
    d.showModal()
  }
}
