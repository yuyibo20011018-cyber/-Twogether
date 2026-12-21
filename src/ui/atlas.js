export function registerAtlas(game){
  // Keep legacy catch totals (including released fish), never add the overlapping ledgers.
  const notes={
    白鲢:'一侧身，像有人把一片银纸贴在了水面上。',鲫鱼:'圆滚滚的肚皮，一点点试探。小波说它比自己还挑食。',餐条:'细长的银线在水里一闪。眨一下眼，已经游远了。',
    翘嘴:'下巴翘得很神气。对着它画侧脸，铅笔总要往上挑一下。',鲤鱼:'嘴角的两对小须，像爸爸茶杯上画的老先生。',草鱼:'背上的鳞片一排排叠着，像雨后屋顶的绿瓦。',
    鳜鱼:'鳍像一把扇子，身上的深色斑块让它很会藏。',鲈鱼:'背鳍竖起来，水里就多了一座小山。',青鱼:'背上有一层淡淡的青黑色。远看像一道游动的影子。',
    黄颡鱼:'胡须比画里的还长。Lion 盯着看了好一会儿。',黑鱼:'身上的花纹像碎石，转了弯才看清它的轮廓。',鳊鱼:'扁扁的身体一转，像一把晃动的蒲扇。',
    河虾:'小须轻轻扫过水草，弓起腰就向后弹了出去。',小龙虾:'两把大钳子高高举着，像在指挥一支小乐队。',河蟹:'横着走也很快。它和来喜比过一次，谁也没走直线。',
    泥鳅:'从泥底钻出个小脑袋，在纸上画了一道弯。',鳗鲡:'身子像一截长长的丝带，一摆尾就滑了出去。',银鱼:'背后映着水光，几乎能透过身体看见纸上的字。'
  }
  Object.assign(notes,{
    马口鱼:'翻过浅石，体侧一道蓝光，鳍尖带着橙红。',江团:'两根长须探过石头，尾鳍像一把剪刀。',赤眼鳟:'转身的一瞬，眼睛上方的红斑亮了。',
    罗非鱼:'背上的长鳍撑开，露出一道道竖纹。',镜鲤:'几片大鳞错落排在背脊边，像碎镜子。',加州鲈:'张开大嘴，沿体侧的黑线一直延伸到尾根。',
    黑鲷:'深色背鳍像一把细齿梳，侧面泛着银光。',真鲷:'粉红的背上散着几粒蓝，一转身就看不见了。',鲐鱼:'青蓝的背上，有谁画了一排弯弯的墨线。',
    鲅鱼:'银亮的身体两头尖，尾巴前还有两排小鳍。',黄姑鱼:'鳍边透着金黄，连水纹都像染了色。',石斑鱼:'大嘴圆尾，游近礁石就难找了。',
    鳙鱼:'脑门宽，眼睛长得低，侧面有淡淡的云斑。',湖鲚:'长长的小银刀，尾端收成细细一线。',团头鲂:'身体又高又扁，远远看像一片菱叶。'
  })
  const number=v=>Number.isFinite(+v)&&+v>0?+v:0
  const cm=v=>v?Number(v.toFixed(1))+' cm':'暂无'
  const crustaceans=new Set(['河虾','小龙虾','河蟹'])
  game.logPractice10=(name,len)=>{
    if(!notes[name]||!number(len))return
    const book=game.data.fishBook10??={},entry=book[name]??={count:0,best:0,spots:[]}
    entry.last=number(len)
    entry.best=Math.max(number(entry.best),entry.last)
    entry.count=Math.max(number(entry.count)+1,number(game.social12().fish[name]))
  }
  game.fishPages10=()=>{
    const old=game.social12(),raw=game.data.fishBook10||{}
    return game.species10.map(([name,min,max,spot],index)=>{
      const e=raw[name]||{},bag=(game.purse?.fish||[]).filter(f=>f.name===name)
      const lengths=(old.lengths||[]).filter(x=>typeof x==='string'&&x.startsWith(name+' ')).map(x=>number(parseFloat(x.slice(name.length)))).filter(Boolean)
      const best=Math.max(number(e.best),...lengths,...bag.map(f=>number(f.len)))
      const count=Math.max(number(old.fish?.[name]),number(e.count),lengths.length,bag.length,+!!best)
      const last=number(e.last)||lengths[0]||number(bag.at(-1)?.len)
      return {name,min,max,spot,index,count,best,last,kept:bag.length,where:e.spots||[],size:max<=20?'小型':max<=50?'中型':'大型',unit:crustaceans.has(name)?'只':'尾'}
    })
  }
  const css=`
  dialog:has(#atlas10){width:min(954px,96vw);padding:22px 24px 20px;background:#fff9e9;overflow:auto;overscroll-behavior:contain;max-height:94dvh}
  dialog:has(#atlas10) section>h2{text-align:left;color:#234d46;font:800 24px LionSerif,serif;margin:0 0 4px;letter-spacing:.06em}
  #atlas10{color:#284b43;line-height:1.45;text-align:left;font-size:14px}
  #atlas10 button{margin:0;color:inherit;box-shadow:none;font-size:inherit;padding:8px 13px;min-height:36px;border-radius:20px;background:#f0e8d1;transition:background .15s}
  #atlas10 button:hover{background:#e2edda;transform:none}
  #atlas10 button:focus-visible{outline:3px solid #df8551;outline-offset:-3px}
  #atlas10 button[aria-pressed=true],#atlas10 button.pond{color:#fffdf0;background:#246857}
  #atlas10 .tally{font-size:13px;color:#6d715a;display:flex;align-items:center;gap:12px;flex-wrap:wrap}
  #atlas10 .progress{width:116px;height:7px;border-radius:9px;overflow:hidden;background:#e8dec3}
  #atlas10 .progress b{background:#d47f49;display:block;height:100%}
  #atlas10 .filters{display:flex;flex-wrap:wrap;gap:5px;align-items:center;margin:14px 0 12px}
  #atlas10 .filters select{appearance:auto;min-height:36px;margin-left:auto;background:#fffcf2;color:#395b4e;font:inherit;border:1px solid #d6ceaf;border-radius:12px;padding:5px 8px}
  #atlas10 .spread{display:grid;grid-template-columns:1.6fr 1fr;gap:15px;align-items:start}
  #atlas10 .tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;padding:2px 6px 4px 1px;max-height:min(62dvh,485px);overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#a4bda8 transparent}
  #atlas10 .tiles button{position:relative;padding:6px 5px;border-radius:13px;background:#fcf6e3;border:1px solid #ded6bb;overflow:hidden}
  #atlas10 .tiles button[aria-pressed=true]{background:#e2f0dd;color:#1d5447;border-color:#297c61;box-shadow:inset 0 0 0 1px #297c61}
  #atlas10 .tiles svg{width:88%;height:auto;display:block;margin:0 auto;max-height:83px}
  #atlas10 .tiles .unseen svg{opacity:.58;filter:grayscale(.9) sepia(.32)}
  #atlas10 .tiles small{display:block;font-size:11px;color:#786c53}
  #atlas10 .tiles i{position:absolute;right:6px;top:6px;font:700 11px system-ui;color:#fff;background:#337a63;padding:1px 6px;border-radius:10px}
  #atlas10 .page{padding:16px;border:1px solid #d6ccb3;border-radius:17px;background:#fffdf3;box-shadow:0 3px 0 #9e79431c;overflow:hidden}
  #atlas10 .plate{border-radius:12px;background:linear-gradient(#e7f0db,#c0dfd6);padding:10px;position:relative;isolation:isolate}
  #atlas10 .plate svg{width:100%;height:auto;display:block;filter:drop-shadow(1px 5px 2px #296a681f)}
  #atlas10 .plate:after{content:'';position:absolute;left:5%;right:5%;bottom:8px;height:6px;background:repeating-linear-gradient(to right,#6c9a88 0 1px,transparent 1px 5%);border-bottom:1px solid #6c9a88}
  #atlas10 .folio{display:flex;justify-content:space-between;align-items:center;font-size:12px;letter-spacing:.04em;color:#805331;margin:0 0 8px}
  #atlas10 .name{font:800 23px LionSerif,serif;margin:11px 0 5px}
  #atlas10 .meta{font-size:13px;color:#557562}
  #atlas10 .note{font:500 15px/1.65 LionSerif,serif;margin:9px 0 12px}
  #atlas10 .stats{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px dashed #c2ba9e;padding-top:9px;gap:5px}
  #atlas10 .stats span{font-size:12px;color:#7e715c}
  #atlas10 .stats b{display:block;font-size:14px;color:#264c45}
  #atlas10 .pond{width:100%;margin-top:13px;border-radius:13px;min-height:42px}
  #atlas10 .footer{margin-top:11px;font-size:12px;color:#756c55}
  @media(max-width:710px){
    dialog:has(#atlas10){padding:16px 11px}
    #atlas10 .spread{grid-template-columns:1fr;gap:9px}
    #atlas10 .filters{margin:10px 0 8px;font-size:12px;gap:4px}
    #atlas10 .filters button{padding:5px 9px}
    #atlas10 .tiles{grid-template-columns:repeat(3,minmax(0,1fr));max-height:30dvh;gap:5px}
    #atlas10 .tiles svg{max-height:52px}
    #atlas10 .page{display:grid;grid-template-columns:42% 1fr;gap:5px 10px;padding:10px;align-items:center}
    #atlas10 .plate{grid-row:2/5;grid-column:1;padding:4px 4px 11px}
    #atlas10 .folio,#atlas10 .stats,#atlas10 .pond{grid-column:1/-1;margin:0}
    #atlas10 .name,#atlas10 .note{margin:0}
    #atlas10 .name{font-size:19px}
    #atlas10 .note,#atlas10 .meta{font-size:12px}
    #atlas10 .progress{display:none}
  }
  @media(max-height:540px) and (min-width:711px){
    dialog:has(#atlas10){padding:12px 16px}
    #atlas10 .spread{grid-template-columns:1.15fr 1fr}
    #atlas10 .filters{margin:6px 0}
    #atlas10 .tiles{max-height:57dvh}
    #atlas10 .plate{float:left;width:43%;margin:0 10px 5px 0}
    #atlas10 .stats{clear:both}
    #atlas10 .page{padding:9px}
    #atlas10 .note{font-size:13px;margin:5px 0}
    #atlas10 .name{font-size:18px;margin:0}
    #atlas10 .pond{margin-top:6px}
  }`
  game.atlas10=name=>{
    const pages=game.fishPages10(),types=['lake','river','bay','sea','pit'],spots=['湖泊','河道','洄水湾','近海','黑坑']
    const lives=(p,i)=>(game.habitats23?.(p.index)||[game.speciesWater23(p.index)]).includes(types[i])
    const area=p=>spots.filter((_,i)=>lives(p,i)).join(' · ')
    let selected=pages.find(p=>p.name===name)||pages.find(p=>p.count)||pages[0],spot=-1,size='全部体型'
    game.show('水域渔获图鉴','',[])
    const root=document.createElement('div')
    root.id='atlas10'
    game.$('section').append(root)
    const found=pages.filter(p=>p.count).length,total=pages.reduce((sum,p)=>sum+p.count,0)
    root.innerHTML='<style>'+css+'</style><div class="tally">已发现 '+found+' / '+pages.length+' 种　·　累计捕获 '+total+' 次<div class="progress"><b style="width:'+found*100/pages.length+'%"></b></div></div><div class="filters"></div><div class="spread"><div class="tiles"></div><div class="page" aria-live="polite"></div></div><div class="footer">浅色插画表示未发现。体型按游戏里的最大长度分组，放流和卖出都会保留记录。</div>'
    const bar=root.querySelector('.filters'),tiles=root.querySelector('.tiles'),page=root.querySelector('.page')
    const filters=['全部水域',...spots].map((text,index)=>{
      const btn=document.createElement('button')
      btn.textContent=index?text+' '+pages.filter(p=>lives(p,index-1)&&p.count).length+'/'+pages.filter(p=>lives(p,index-1)).length:text
      btn.onclick=()=>{spot=index-1;render()}
      bar.append(btn)
      return btn
    })
    const dropdown=document.createElement('select')
    dropdown.setAttribute('aria-label','按体型筛选')
    dropdown.innerHTML=['全部体型','小型','中型','大型'].map(v=>'<option>'+v+'</option>').join('')
    dropdown.onchange=()=>{size=dropdown.value;render()}
    bar.append(dropdown)
    function detail(p){
      selected=p
      for(const button of tiles.children)button.setAttribute('aria-pressed',String(+button.dataset.index===p.index))
      const badge=p.count?'已发现 · 鱼篓里有 '+p.kept+p.unit:'尚未发现'
      const code=String(p.index+1).padStart(2,'0')
      const played=game.E13.running||game.playing9
      page.innerHTML='<div class="folio"><span>水域手绘 · '+code+'</span><span>'+badge+'</span></div>'+
        '<div class="plate">'+game.aquaticArt10(p.name)+'</div><div class="name">'+p.name+'</div>'+
        '<div class="meta">'+p.size+' · '+p.min+' 至 '+p.max+' cm<br>'+area(p)+'</div>'+
        '<div class="note">'+notes[p.name]+'</div><div class="stats"><span>钓获<b>'+p.count+p.unit+'</b></span><span>最长<b>'+cm(p.best)+'</b></span><span>最近<b>'+cm(p.last)+'</b></span></div>'
      if(!played&&game.waterMap23){
        const go=document.createElement('button')
        go.className='pond'
        const type=spot>=0?types[spot]:(game.habitats23?.(p.index)?.[0]||game.speciesWater23(p.index))
        go.textContent='去'+spots[types.indexOf(type)]+'选钓位'
        go.onclick=()=>{game.dialog.close();game.waterMap23(type)}
        page.append(go)
      }
    }
    function render(){
      filters.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===spot+1)))
      const list=pages.filter(p=>(spot<0||lives(p,spot))&&(size==='全部体型'||p.size===size))
      tiles.replaceChildren()
      tiles.scrollTop=0
      page.hidden=!list.length
      if(!list.length){
        const reset=document.createElement('button')
        reset.style.gridColumn='1/-1'
        reset.textContent='这里没有这种体型，查看全部'
        reset.onclick=()=>{spot=-1;dropdown.value=size='全部体型';render()}
        tiles.append(reset);page.replaceChildren();return
      }
      for(const p of list){
        const button=document.createElement('button')
        button.className=p.count?'':'unseen'
        button.dataset.index=p.index
        button.setAttribute('aria-label',p.name+'，'+(p.count?'捕获 '+p.count+p.unit:'未发现'))
        button.innerHTML=game.aquaticArt10(p.name)+p.name+'<small>'+(p.count?'最长 '+cm(p.best):area(p))+'</small>'+(p.count?'<i>× '+p.count+'</i>':'')
        button.onclick=()=>detail(p)
        tiles.append(button)
      }
      detail(list.includes(selected)?selected:list[0])
      const current=tiles.querySelector('[aria-pressed=true]')
      if(current)tiles.scrollTop=Math.max(0,current.getBoundingClientRect().top-tiles.getBoundingClientRect().top-tiles.clientHeight/3)
    }
    render()
    game.dialog.scrollTop=0
  }
}
