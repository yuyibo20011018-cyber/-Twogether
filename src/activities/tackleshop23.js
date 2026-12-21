export function registerTackleShop23(game) {
  const goods = {
    worm:   ['蚯蚓',     5, 0, '鲫鱼、黄颡鱼、泥鳅、江团', '#b65b3f'],
    corn:   ['嫩玉米',   6, 3, '鲤鱼、草鱼、镜鲤、团头鲂', '#e4a732'],
    shrimp: ['鲜虾',     4, 6, '鳜鱼、鲈鱼、黑鲷、石斑鱼', '#e37762'],
    paste:  ['商品搓饵', 6, 4, '白鲢、鳙鱼、鳊鱼、罗非鱼', '#986346'],
    lure:   ['路亚假饵', 5, 8, '翘嘴、黑鱼、加州鲈、鲅鱼', '#36788c'],
    chum:   ['窝料',     2, 5, '原地中鱼 3 次有效', '#537752']
  }
  const ids = Object.keys(goods)
  const valid = v => v && typeof v === 'object' && !Array.isArray(v)
  const count = n => Number.isSafeInteger(n) && n >= 0 && n <= 999 ? n : 0
  const locationOK = b => valid(b) && Number.isFinite(b.x) && Number.isFinite(b.z) &&
    typeof b.name === 'string' && b.name.length > 0 && b.name.length <= 64
  const at = (a,b) => a && locationOK(b) && a.name === b.name && Math.hypot(a.x-b.x,a.z-b.z) <= 1
  const guest = '串门时不能动用鱼饵或金币，回自己家再来吧。'
  const failed = '保存失败，库存和金币没有变动。'
  const owner = () => !game.tourCode19 && valid(game.purse)
  let writing = false
  // Keep even a malformed legacy save untouched until the first real transaction.
  function read(){
    const raw = valid(game.purse?.tackle23) ? game.purse.tackle23 : {}
    const stock = {}
    for(const id of ids)stock[id] = count(valid(raw.stock) ? raw.stock[id] : null)
    if(!valid(raw.stock))stock.worm = goods.worm[1]
    const equipped = ids.includes(raw.equipped) && raw.equipped !== 'chum' && stock[raw.equipped] ? raw.equipped : 'worm'
    const c = raw.chum
    const chum = locationOK(c) && count(c.left) && c.left <= 3 ?
      {name:c.name,x:c.x,z:c.z,left:c.left} : null
    return {stock,equipped,chum}
  }
  function write(tackle23,id){
    if(!owner() || writing)return false
    const diff = {tackle23}
    const price = id ? goods[id][2] : 0
    if(price){
      const {cash,log} = game.purse
      if(!Number.isSafeInteger(cash) || cash < price)return false
      diff.cash = cash-price
      diff.log = [game.hm(game.nowMin()) + '  小王渔具 · ' + goods[id][0] + '  -' + price,
        ...(Array.isArray(log) ? log : [])].slice(0,30)
    }
    writing = true
    try {
      if(!game.commitCatch21(diff))return false
      const wallet = price && game.$?.('#wallet19')
      if(wallet)wallet.textContent = '● ' + diff.cash + '  ·  小镇'
      return true
    } finally {writing=false}
  }
  function bait23(){return read().equipped}
  function baitName23(){
    const {stock,equipped:id}=read()
    return goods[id][0] + ' · ' + (stock[id] ? '余 '+stock[id]+' 份' : '余 0 · 免费续饵')
  }
  function buyTackle23(id){
    if(!owner())return guest
    if(!ids.includes(id))return '没有这种货。'
    const t=read(), [name,n,price]=goods[id]
    if(price && (!Number.isSafeInteger(game.purse.cash) || game.purse.cash < price))return '金币不够，柜台也收鱼。'
    if(t.stock[id]+n>999)return '袋子满了，先用掉一些吧。'
    t.stock[id]+=n
    if(id!=='chum')t.equipped=id
    if(!write(t,id))return failed
    return name+' +'+n+'，'+(id==='chum'?'到水边点「打窝」。':'已挂上鱼钩。')
  }
  function equipBait23(id){
    if(!owner())return guest
    const t=read()
    if(!ids.includes(id) || id==='chum' || !t.stock[id])return '请先补充鱼饵。'
    t.equipped=id
    return write(t) ? '已经换上'+goods[id][0]+'。' : failed
  }
  function consumeBait23(){
    if(!owner())return false
    const t=read(), id=t.equipped
    // Never strand a player without coins on the bank.
    if(!t.stock.worm && id==='worm')t.stock.worm=goods.worm[1]
    if(--t.stock[id]===0)t.equipped='worm'
    return write(t)
  }
  function chumLeft23(bank){
    const c=read().chum
    return at(c,bank) ? c.left : 0
  }
  function chum23(bank){
    if(!owner())return guest
    if(!locationOK(bank))return '请先选好钓位。'
    const t=read()
    if(at(t.chum,bank))return '这里已经打窝，还能钓 '+t.chum.left+' 竿。'
    if(!t.stock.chum)return '没有窝料，去小王渔具补货吧。'
    t.stock.chum--
    const moved=!!t.chum
    t.chum={x:bank.x,z:bank.z,name:bank.name,left:3}
    return write(t) ? (moved?'旧窝已散，':'')+'打窝成功，原地生效 3 竿。' : failed
  }
  function tickChum23(bank){
    if(!owner())return false
    const t=read()
    if(!at(t.chum,bank))return false
    if(--t.chum.left===0)t.chum=null
    return write(t)
  }
  function tip(t){
    const records=game.pond20?.().records?.filter(f=>f.manual) || []
    const daily=[
      '天刚亮，带上路亚去追翘嘴，水面起了碎波就留神。',
      '太阳出来了。嫩玉米留两粒，白天钓草鱼正合适。',
      '天擦黑那会儿，我会挂上鲜虾等鲈鱼。',
      '夜里要是下了雨，换蚯蚓守黄颡鱼。'
    ][game.fishPhase23??game.phase] || '湾里是淡水，想钓海鱼得出海。'
    const secret = t.stock.chum || t.chum ? '我打窝会等青鱼、镜鲤或江团。出海换鲜虾，打窝后也能守石斑鱼。' :
      records.length>=3 ? '我收来的镜鲤都是黑坑出的。拿嫩玉米，带一袋窝料，在同一个位置守三竿。' :
      records.length ? '湾里是淡水。想找黑鲷和石斑鱼，带着鲜虾去海里试。' :
      '先钓一尾回来给我瞧瞧，我给你指条找海鱼的路。'
    return daily+' '+secret
  }
  function openTackle23(){
    if(!owner())return game.speak(guest)
    if(game.E13?.running)return game.speak('先收竿或结束当前活动再来补货吧。')
    const purse=game.purse
    if(game.dialog.open)game.dialog.close()
    game.resetKeys?.()
    game.show('南门街 · 小王渔具','',[])
    const section=game.dialog.querySelector('section')
    section.innerHTML=''
    const root=document.createElement('div')
    root.id='tackle23'
    section.append(root)
    function draw(msg=''){
      root.innerHTML='<style>'+
        'dialog:has(#tackle23){width:min(510px,96vw);padding:14px;background:#fff8e7}'+
        '#tackle23{text-align:left;color:#173f41;font-size:14px}'+
        '#tackle23 h2{margin:3px 33px 9px 0;font-size:20px}'+
        '#tackle23 p{font-size:13px;margin:4px 0;line-height:1.5}'+
        '#tackle23 article,#tackle23 footer{display:flex;align-items:center;gap:5px;padding:7px 0;border-top:1px solid #d5cbb5}'+
        '#tackle23 article div{flex:1}#tackle23 small{display:block;font:500 12px/1.5 sans-serif;color:#4e645e}'+
        '#tackle23 button{padding:8px 10px;margin:0;min-height:40px;font-size:13px;border-radius:11px;background:#eeddbb;color:#553720}'+
        '#tackle23 button:last-child{background:#20685a;color:white}#tackle23 button:disabled{opacity:.6;cursor:default}'+
        '#tackle23 footer{justify-content:space-between;padding-bottom:0}'+
        '#tackle23 output{display:block;background:#e4eedf;border-radius:10px;padding:8px;font-size:13px;line-height:1.5;margin:8px 0}'+
        '@media(max-width:390px){#tackle23 button{padding:5px;font-size:12px}#tackle23 article{gap:3px}#tackle23 article div{font-size:13px}}'+
        '</style>'
      function el(parent,tag,text){
        const n=document.createElement(tag)
        if(text)n.textContent=text
        parent.append(n)
        return n
      }
      function btn(parent,label,fn){
        const b=el(parent,'button',label)
        b.onclick=()=>{
          if(!game.dialog.open || !b.isConnected || !owner() || game.purse!==purse || game.E13?.running)return
          fn()
        }
        return b
      }
      const t=read()
      el(root,'h2','小王渔具 · '+(Number.isSafeInteger(purse.cash)?purse.cash:0)+' 金币')
      el(root,'p','南门街鲜鱼铺　'+baitName23()+'　·　买饵即装备')
      el(root,'small','提竿中鱼才用饵，蚯蚓免费续。新窝替换旧窝，每窝生效三次。')
      const status=el(root,'output',msg || '小王：刚进的鲜虾！你今天打算钓什么？')
      status.setAttribute('aria-live','polite')
      for(const id of ids){
        const [name,n,price,line,color]=goods[id]
        const row=el(root,'article'), info=el(row,'div'), title=el(info,'strong',name+' × '+t.stock[id])
        title.style.borderLeft='5px solid '+color
        title.style.paddingLeft='5px'
        el(info,'small',line)
        if(id!=='chum' && t.stock[id]){
          const using=id===t.equipped
          btn(row,using?'已装':'换上',()=>draw(equipBait23(id))).disabled=using
        }
        const buy=btn(row,(price?price+' 币':'免费')+' / '+n+' 份',()=>draw(buyTackle23(id)))
        buy.setAttribute('aria-label','购买'+name+' '+n+' 份，'+price+' 金币')
      }
      const footer=el(root,'footer')
      btn(footer,'问小王鱼情',()=>{status.textContent='小王：'+tip(read());game.dialog.scrollTop=0})
      if(game.waterMap23)btn(footer,'选钓点',()=>{game.dialog.close();game.waterMap23()})
      btn(footer,'收好',()=>game.dialog.close())
      game.dialog.scrollTop=0
    }
    draw()
  }
  let enamel,face
  function rack23(outside){
    const {box:B,cyl:C,T}=game
    const rack=game.makeObj13(()=>{
      const cedar=0x955e38, ink=0x203c43, brass=0xe9b465
      B(cedar,0,.035,0,2.22,.07,.41)
      B(ink,0,.67,-.15,2.21,1.3,.07)
      for(const x of [-1.08,1.08])B(cedar,x,.69,-.06,.06,1.36,.26)
      for(const y of [.43,1.11])B(cedar,.55,y,0,.98,.045,.35)
      for(let i=0;i<4;i++){
        const x=-.88+i*.226, h=1.1+(i%3)*.086
        C(brass,x,.205,.08,.054,.29)
        C(0x4b8396,x,.34+(h-.34)/2,.08,.025,h-.34)
        for(const y of [.39,h-.04])C(0xf19c53,x,y,.08,.031,.045)
        C(0xc7d1ce,x,.305,.13,.128,.08).rotation.x=Math.PI/2
        C(ink,x,.305,.18,.084,.035).rotation.x=Math.PI/2
        B(brass,x+.03,.305,.215,.09,.019,.03)
        C(brass,x+.075,.305,.23,.036,.04).rotation.x=Math.PI/2
      }
      for(let i=0;i<3;i++){
        const x=.22+i*.32
        C([0xe49055,0xc8a650,0x739868][i],x,.218,0,.246,.297)
        C(0xf6eacb,x,.37,0,.26,.04)
        C(0xf6eacb,x,.66,0,.032,.405)
        C(0xf86a38,x,.91,0,.036,.105)
        game.egg([0xe06046,0xe3b13c,0x558faf][i],x,.72,0,.115,.216,.115)
      }
      B(cedar,0,1.455,0,2.29,.31,.22)
      B(ink,0,1.455,.11,2.19,.26,.026)
      if(game.r.isWebGLRenderer && !enamel){
        const canvas=document.createElement('canvas')
        canvas.width=768;canvas.height=96
        const ctx=canvas.getContext('2d')
        if(ctx?.fillText){
          ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff0be'
          ctx.font='bold 76px "STKaiti","KaiTi",serif'
          ctx.fillText('小 王 渔 具   ·   饵 料',384,50,728)
          const map=new T.Texture(canvas);map.colorSpace='srgb';map.needsUpdate=true
          enamel=new T.MeshBasicMaterial({map,alphaTest:.34})
          face=new T.PlaneGeometry()
        }
      }
      if(enamel){
        const plate=new T.Mesh(face,enamel)
        plate.scale.set(2.08,.25,1);plate.position.set(0,1.455,.129)
        plate.userData.dynamic=true
        game.holder.add(plate)
      }
    })
    game.batch(rack)
    if(outside){
      rack.rotation.y=Math.PI
      rack.position.set(game.shops7.sell19.x+2.45,.69,30.36)
      if(!enamel)game.label17('小王渔具 · 饵料',rack.position.x,2.15,30.2,2)
      game.targets.push([rack,rack.position.x,29.43,openTackle23])
    }else{
      rack.position.set(2.28,.72,.64)
      game.box(0x965d35,2.28,.36,.64,2.32,.72,.75)
      game.block(2.28,.64,2.32,.75)
      game.targets.push([rack,2.28,1.62,openTackle23])
      game.mark('渔具 · 鱼饵与窝料',2.28,2.5,.64,()=>game.move(2.28,1.62,openTackle23),9)
    }
  }
  Object.assign(game,{openTackle23,buyTackle23,equipBait23,bait23,baitName23,consumeBait23,
    chum23,chumLeft23,chumActive23:bank=>chumLeft23(bank)>0,tickChum23,tackleRack23:rack23})
}
