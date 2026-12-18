export function registerQuayGames(game) {
  const shops = [
    ['桂香茶楼 · 三盏春','按住注水，茶面进入绿带时松手。三杯水位各不同。'],
    ['绣坊 · 一线牵','丝线移入针眼时点穿针。穿过三根针，失手两次就得重新理线。'],
    ['船点铺 · 花样蒸笼','按左边的样品做右边的船点。依次选面皮、塑形、点蕊，连做三道。']
  ]
  const colors=['#ffddd1','#fdf1ce','#a9d4b7'],toppings=['#ae4855','#efaa35','#55474a']
  const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
  const oval=(x,y,a,b,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'"/>'
  function sweet(x,parts){
    const [skin,shape,center]=parts, color=colors[skin]||'#d4ad7f'
    const count=[5,8,2][shape]||1
    return '<g transform="translate('+x+' 100)">'+oval(0,6,72,68,'#af6845')+oval(0,0,72,68,'#f4c489')+
      oval(0,0,63,59,'#ca905f')+many(9,i=>'<path d="M'+(i*12-48)+' -'+(53-Math.pow(i-4,2)*1.4)+'v'+(106-Math.pow(i-4,2)*2.8)+'" stroke="#e5ad74" stroke-width="8"/>')+
      (skin==null?'':oval(0,5,43,42,'#71432e47')+oval(0,0,37,37,color)+
      (shape==null?'':many(count,i=>'<g transform="rotate('+(360*i/count)+')">'+oval(0,-26,shape===2?29:19,23,color)+'<path d="M0 -39Q5 -27 0 -14" stroke="#ab6d5e66" fill="none" stroke-width="3" stroke-linecap="round"/></g>'))+
      (center==null?'':oval(0,0,13,13,toppings[center])+oval(-4,-5,4,3,'#ffffff96')))+ '</g>'
  }
  game.quayGame13=(id,done)=>{
    if(!shops[id]||typeof done!=='function')return
    const [title,hint]=shops[id]
    game.show(title,hint,[])
    const root=document.createElement('div')
    root.id='quayCraft'
    root.innerHTML=`<style>
      dialog:has(#quayCraft){width:min(94vw,510px);max-height:94dvh;overflow:auto;padding:20px 16px}
      dialog:has(#quayCraft) section>h2{margin:3px 0 8px;font-size:20px}
      dialog:has(#quayCraft) section>p{margin:5px;font-size:14px;line-height:1.45}
      #quayCraft svg{display:block;width:100%;height:auto;max-height:43dvh;border-radius:16px}
      #quayCraft text{font:bold 14px sans-serif;fill:#fff4d5;text-anchor:middle}
      #quayCraft output{display:block;color:#6b4531;font-size:14px;font-weight:bold;margin:8px 0}
      #quayCraft footer{display:flex;gap:6px}
      #quayCraft button{flex:1;min-height:46px;touch-action:none;user-select:none;-webkit-touch-callout:none;margin:0;padding:6px 3px;background:#23685a;color:#fff6e3;border-radius:12px;font-size:15px;transform:none}
      #quayCraft button:active{background:#b15738}
      @media(max-height:450px){dialog:has(#quayCraft){padding:7px 12px}dialog:has(#quayCraft) section>p{font-size:12px}#quayCraft output{margin:4px 0}}
    </style><svg viewBox="0 0 380 192"></svg><output aria-live="polite"></output><footer></footer>`
    game.$('section').append(root)
    game.dialog.scrollTop=0
    const svg=root.querySelector('svg'),status=root.querySelector('output'),controls=root.querySelector('footer')
    let ended=false,frame,round=0,mistakes=0,last=performance.now(),clock=0,held=false,amount=0,thread=68
    const alive=()=>!ended&&root.isConnected&&game.dialog.open
    function finish(reason){
      if(!alive())return
      ended=true
      cancelAnimationFrame(frame)
      game.dialog.close()
      if(!reason)return done()
      game.show(title,reason,[['再试一次',()=>game.quayGame13(id,done)],['先歇一会',()=>{}]])
    }
    function next(){
      game.ding(660+80*round)
      if(++round===3)return finish()
      setup()
    }
    function button(label,action){
      const b=document.createElement('button')
      b.type='button';b.textContent=label
      if(action)b.onclick=()=>{if(alive()&&b.isConnected)action()}
      controls.append(b)
      return b
    }
    const bg='<rect width="380" height="192" rx="16" fill="'+['#325a51','#594257','#794735'][id]+'"/>'+
      many(24,i=>'<path d="M'+(i*22-150)+' 192l150 -192" stroke="#ffe7a50c" stroke-width="9"/>')+
      many(2,i=>'<g transform="translate('+(i?352:28)+' '+(i?166:26)+')">'+many(5,j=>'<g transform="rotate('+j*72+')">'+oval(0,-10,5,9,'#f7c67666')+'</g>')+oval(0,0,4,4,'#fff4c2')+'</g>')
    const water=[58,77,46],eye=[190,138,234],width=[26,23,21]
    let sample,parts,moving,stream,surface
    function say(s){status.textContent='第 '+(round+1)+' / 3 道　'+s}
    function setup(){
      controls.replaceChildren()
      if(id===0){
        const target=water[round]
        amount=0;held=false
        svg.innerHTML=bg+`<path d="M238 67C329 39 304 151 239 139" fill="none" stroke="#c1d5c4" stroke-width="14"/>
          <ellipse cx="190" cy="163" rx="107" ry="16" fill="#1e3c35"/>
          <ellipse cx="190" cy="158" rx="98" ry="12" fill="#abc9b5"/>
          <rect x="125" y="49" width="130" height="110" rx="13" fill="#ffefd0"/>
          <rect x="132" y="52" width="116" height="100" rx="5" fill="#d5b690"/>
          <rect class="water" x="132" width="116" y="152" height="0" fill="#d77f26"/>
          <path class="jet" d="M190 4V151" stroke="#ffe387" stroke-width="8" opacity="0"/>
          <rect x="117" y="${152-target-10}" width="146" height="20" rx="6" fill="#32906c88" stroke="#167457" stroke-width="2"/>
          <path d="M131 152h118" stroke="#fff6de" stroke-width="3"/>
          <path d="M153 8H188Q189 19 178 20L150 19" fill="#f0ca83"/>
          <text x="77" y="${157-target}">停在这里</text>`
        moving=svg.querySelector('.water');stream=svg.querySelector('.jet')
        say('按住注水 · 松开停水')
        const b=button('按住注水')
        const start=()=>{if(alive()&&b.isConnected)held=true}
        const release=()=>{
          if(!alive()||!held||!b.isConnected)return
          held=false
          if(amount<target-10)return finish('茶水还没到绿带。等茶面再升高一点。')
          if(amount>target+10)return finish('水位太高，下次早点松手。')
          next()
        }
        b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);start()}
        b.onpointerup=release
        b.onlostpointercapture=b.onpointercancel=b.onblur=()=>{if(b.isConnected)held=false}
        b.onkeydown=e=>{if(e.code==='Space'||e.code==='Enter'){e.preventDefault();start()}}
        b.onkeyup=e=>{if(e.code==='Space'||e.code==='Enter')release()}
        b.focus({preventScroll:true})
      }else if(id===1){
        const x=eye[round],r=width[round]
        clock=0;thread=68
        svg.innerHTML=bg+`<path d="M27 79H353" stroke="#edd4bb88" stroke-width="2" stroke-dasharray="4 5"/>
        <g transform="translate(${x} 79)">
          <path d="M-6 33L0 104 6 33Z" fill="#fff6d3"/>
          <ellipse rx="${r+5}" ry="36" fill="#fff6d3"/>
          <ellipse rx="${r}" ry="29" fill="#7da98b"/>
          <ellipse rx="${r-3}" ry="26" fill="#346356"/>
        </g>
        <g class="thread"><path d="M0 0C-28 26 20 52 0 79" fill="none" stroke="#ff9b7e" stroke-width="5"/>
          <circle cy="79" r="8" fill="#ff774e" stroke="#ffe3ae" stroke-width="3"/></g>`
        moving=svg.querySelector('.thread')
        moving.setAttribute('transform','translate(68 0)')
        say('橙点进入绿圈时穿针')
        button('穿针',()=>{
          if(Math.abs(thread-x)<=r)return next()
          if(++mistakes===2)return finish('线头散了。下一次让橙点靠近绿圈中心。')
          game.ding(220);say('偏了一点，还能再试一次')
        }).focus({preventScroll:true})
      }else{
        sample=Array.from({length:3},()=>Math.floor(Math.random()*3))
        parts=[]
        recipe()
      }
    }
    function recipe(){
      const groups=[['桃粉','米白','青团'],['五瓣','八瓣','双叶'],['红豆','桂花','芝麻']]
      const step=parts.length
      svg.innerHTML=bg+sweet(94,sample)+sweet(286,parts)+'<text x="94" y="21">样品</text><text x="286" y="21">我的船点</text>'
      controls.replaceChildren()
      if(step===3){
        say('核对样品，准备上笼')
        button('重做这道',()=>{parts=[];recipe()})
        button('上笼',()=>parts.every((v,i)=>v===sample[i])?next():finish('这道船点的配方是 '+sample.map((v,i)=>groups[i][v]).join('、')+'。'))
      }else{
        say(['选面皮','捏花形','点花蕊'][step])
        groups[step].forEach((label,i)=>button(label,()=>{parts.push(i);game.ding(380+i*90);recipe()}))
      }
    }
    function tick(now){
      if(!alive())return
      const dt=document.hidden?0:Math.min(.08,(now-last)/1000)
      last=now;clock+=dt
      if(id===0){
        if(held)amount+=dt*(35+round*7)
        if(amount>=100)return finish('茶水漫出来了。看准绿带就松手。')
        moving.setAttribute('y',152-amount)
        moving.setAttribute('height',amount)
        stream.setAttribute('opacity',held?.8:0)
      }else{
        thread=190-122*Math.cos(clock*(1.65+round*.28))
        moving.setAttribute('transform','translate('+thread+' 0)')
      }
      frame=requestAnimationFrame(tick)
    }
    setup()
    if(id!==2)frame=requestAnimationFrame(tick)
  }
}
