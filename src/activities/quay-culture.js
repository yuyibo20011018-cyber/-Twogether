export function registerQuayCulture(game){
  // The same ink landscape becomes the bookshop's frontispiece and the studio's print.
  const lake=`<defs><linearGradient id="qcSky" x2="0" y2="1"><stop stop-color="#91cfce"/><stop offset=".6" stop-color="#fff1c7"/><stop offset="1" stop-color="#7ab8ae"/></linearGradient></defs>
    <rect width="600" height="300" fill="url(#qcSky)"/>
    <circle cx="450" cy="85" r="39" fill="#ff9873"/>
    <path fill="#a5c4ad" d="M0 120Q96 5 162 78T269 88Q333 12 407 99T600 54V156H0Z"/>
    <path fill="#679b8c" d="M0 63Q83 55 142 113T309 115Q332 96 389 132T600 81V159H0Z"/>
    <path fill="#38685c" d="M0 100L222 154L0 166ZM600 82Q528 134 425 150L600 160Z"/>
    <g fill="#284e49"><path d="M111 141V86L107 83H122L118 86V142ZM149 141V86H156V142Z"/><path d="M78 76Q122 80 133 45Q146 80 187 76L174 88H91Z"/></g>
    <path d="M0 160H600M396 171H506M420 182H482M408 194H484M434 214H462" stroke="#fff3c6" stroke-width="5"/>
    <path d="M345 191l17 12h75l22 -12zM367 192q12 -38 46 0z" fill="#79503d"/>
    <path d="M288 52q12 -3 17 5q1 -10 15 -13M318 73q8 -3 13 3q1 -10 11 -11" stroke="#375450" stroke-width="3" fill="none"/>
    <path d="M0 259 Q160 230 330 272T600 231V300H0Z" fill="#537c54"/>
    <path d="M0 292 Q210 223 405 300" fill="#efbd80"/>
    ${Array.from({length:14},(_,i)=>'<ellipse fill="'+(i%2?'#fff5bd':'#feb087')+'" cx="'+(i*37+50)+'" cy="'+(279+12*Math.sin(i*41))+'" rx="5" ry="4"/>').join('')}`
  const lion=`<g stroke="#735543" stroke-width="3" stroke-linejoin="round" fill="#fffaed">
    <path d="M-23 49Q-83 50 -64 3Q-51 -11 -49 13Q-56 38 -21 30Z"/>
    <path d="M-21 13Q-47 43 -26 49Q-19 57 -9 49H9Q19 57 26 49Q47 43 21 13Z"/>
    <path d="M-31 15Q0 38 31 15L23 32L0 44L-26 30Z" fill="#dd6040"/>
    <path d="M-36 -9L-33 -40L-14 -25Q0 -29 14 -25L33 -40L36 -9Q52 26 0 26T-36 -9Z"/>
    <path d="M-29 -16L-29 -31L-20 -22M29 -16L29 -31L20 -22" stroke="none" fill="#f5b3a0"/>
    <path d="M-5 6Q-4 10 0 6Q4 10 5 6M-37 2L-48 0M37 2L48 0M-36 7L-46 10M36 7L46 10" fill="none" stroke-width="2"/>
    <g stroke="none"><circle cx="-15" cy="-2" r="5" fill="#392f35"/><circle cx="15" cy="-2" r="5" fill="#392f35"/><circle cy="3" r="3" fill="#dc8d83"/><circle cy="34" r="5" fill="#ffcc46"/></g></g>`
  const scripts=[
    ['花窗书屋 · 湖边小诗','看上句，依次点字补齐下句。点错可以退回。'],
    ['评弹馆 · 小桥流水','看谱拨弦，依次弹亮两行音符。按错可接着试。'],
    ['湖光照相馆 · 三分构图','拖动 Lion，把眼睛移入金圈。调焦让脸宽与圆环相近，再按快门。']
  ]
  game.quayCulture13=(id,done)=>{
    if(!scripts[id-3])return
    game.show(...scripts[id-3],[])
    const root=document.createElement('div')
    root.id='quayCulture'
    root.innerHTML=`<style>
    dialog:has(#quayCulture){width:min(534px,96vw);padding:14px}
    dialog:has(#quayCulture) section>h2{margin:4px 24px;font:700 20px LionSerif,serif}
    dialog:has(#quayCulture) section>p{font-size:14px;margin:7px auto}
    #quayCulture{color:#285950;touch-action:manipulation}
    #quayCulture svg{display:block;width:100%;height:auto;border-radius:15px;touch-action:none}
    #quayCulture output{display:block;font-size:14px;margin:10px 0}
    #quayCulture button,#quayCulture a{display:inline-block;margin:2px;padding:10px 12px;border-radius:12px;background:#27685d;box-shadow:inset 0 -3px #13352c44;color:#fff8de;min-height:40px;text-decoration:none;touch-action:manipulation}
    #quayCulture button:disabled{opacity:.32}
    #quayCulture button:hover{transform:none}
    #quayCulture button:active{background:#b6543a}
    #quayCulture .tiles button{min-width:0;padding:9px 2px;font-size:clamp(13px,3.8vw,17px)}#quayCulture .tiles{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));font:700 21px LionSerif,serif}
    #quayCulture .score{background:#f5e5bc;padding:8px;border-radius:14px;display:grid;grid-template-columns:repeat(6,1fr);gap:6px}
    #quayCulture .score span{border-radius:50%;padding:6px 0;font-size:18px}
    #quayCulture .score .next{background:#b84c34;color:white}
    #quayCulture .score .past{background:#a9c8a1}
    @media(max-height:500px){#quayCulture svg{max-height:43dvh}dialog:has(#quayCulture){padding:8px}#quayCulture output{margin:4px}}
    </style><div class="scene"></div><output></output><div class="controls"></div><div class="actions"></div>`
    game.$('section').append(root)
    game.dialog.scrollTop=0
    const $=s=>root.querySelector(s),scene=$('.scene'),controls=$('.controls'),actions=$('.actions')
    const status=s=>{$('output').textContent=s}
    let settled=false
    const active=()=>!settled&&game.dialog.open&&root.isConnected
    function finish(){
      if(!active())return
      settled=true
      game.dialog.close()
      done()
    }
    function button(text,fn,parent=controls){
      const b=document.createElement('button')
      b.textContent=text;b.type='button';b.onclick=()=>{if(active())fn(b)}
      parent.append(b)
      return b
    }
    if(id===3){
      const pairs=[['一叶轻舟过','半湖明月摇','星云'],['白猫眠柳下','黄鸟唱枝头','水光'],['雨落青石巷','风吹纸伞斜','花船']]
      const [line,answer,extra]=pairs[Math.floor(Math.random()*pairs.length)]
      const tiles=[...answer+extra],chosen=[]
      for(let i=tiles.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1))
        ;[tiles[i],tiles[j]]=[tiles[j],tiles[i]]
      }
      scene.innerHTML=`<svg viewBox="0 0 600 216">${lake}<rect width="306" height="152" x="148" y="31" rx="6" fill="#fffae9" opacity=".93"/><g font-family="LionSerif,serif" letter-spacing="9" fill="#244a43" text-anchor="middle" font-size="36"><text x="305" y="90">${line}</text><text id="poem13" x="305" y="148"></text></g></svg>`
      controls.classList.add('tiles')
      function update(){
        const word=chosen.map(b=>b.textContent).join('')
        $('#poem13').textContent=word.padEnd(5,'□')
        status(word===answer?'上下句合上了，收进诗笺吧。':answer.startsWith(word)?'下句共五字，首字为「'+answer[0]+'」':'读起来有点别扭，试试退一字。')
        submit.disabled=word!==answer
        undo.disabled=!word
      }
      for(const tile of tiles)button(tile,b=>{if(chosen.length<5){b.disabled=true;chosen.push(b);update()}})
      const undo=button('退',()=>{chosen.pop().disabled=false;update()})
      button('提示',()=>{const n=chosen.findIndex((b,i)=>b.textContent!==answer[i]);status(n<0?chosen.length===5?'诗已齐，收下吧。':'再接一个「'+answer[chosen.length]+'」':'第 '+(n+1)+' 字应为「'+answer[n]+'」')})
      const submit=button('收下诗笺',finish)
      update()
    }else if(id===4){
      const notes='宫商角徵羽',tune=[0,2,1,3,4,3,2,1,2,3,1,0]
      let index=0
      scene.innerHTML='<div class="score">'+tune.map(i=>'<span>'+notes[i]+'</span>').join('')+'</div>'
      const score=scene.querySelectorAll('span')
      controls.classList.add('tiles')
      function cue(){
        if(index===tune.length){
          status('余音绕梁，十二音齐了。')
          controls.innerHTML=''
          button('谢幕',finish,actions)
          return
        }
        score[index].className='next'
        status('第 '+(index+1)+' / 12 音　拨「'+notes[tune[index]]+'」弦')
      }
      Array.from(notes).forEach((n,i)=>{
        const key=button(n,()=>{
          if(index>=tune.length)return
          const f=[392,440,494,587,659][i]
          if(game.data.sound&&window.AudioContext){
            const ac=game.ac??=new AudioContext(),t=ac.currentTime
            if(ac.state==='suspended')ac.resume().catch(()=>{})
            for(const harmonic of [1,2,3]){
              const o=ac.createOscillator(),g=ac.createGain()
              o.frequency.value=f*harmonic;g.gain.setValueAtTime(.09/harmonic,t)
              g.gain.exponentialRampToValueAtTime(.0001,t+.7/harmonic)
              o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.71)
            }
          }
          if(i!==tune[index])return status('慢一点，这一拍拨「'+notes[tune[index]]+'」。')
          score[index++].className='past'
          cue()
        })
        key.style.cssText='background:linear-gradient(90deg,#8c4e36 47%,#ffdc90 48% 52%,#8c4e36 53%);height:clamp(72px,19dvh,146px);text-shadow:0 1px 4px #3a150e,1px 1px 2px black'
      })
      cue()
    }else{
      let x=310,y=188,zoom=.84,lock=null
      const clamp=(n,min,max)=>Math.max(min,Math.min(max,n))
      const print=()=>`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="600" viewBox="0 0 600 300">${lake}<g transform="translate(${x} ${y}) scale(${zoom})">${lion}</g><text x="570" y="270" font-family="serif" font-size="19" fill="#fffde3" text-anchor="end">湖光照相馆 · Lion</text></svg>`
      scene.innerHTML=`<svg viewBox="0 0 600 300" style="cursor:grab">${lake}<g id="qcLion">${lion}</g><path d="M200 0V300M400 0V300M0 100H600M0 200H600" stroke="#fff" opacity=".65" stroke-width="2" stroke-dasharray="6 5"/><circle cx="200" cy="200" r="54" fill="none" stroke="#ffde65" stroke-width="5"/></svg>`
      const frame=$('svg')
      function update(){
        x=clamp(x,80*zoom,600-54*zoom);y=clamp(y,44*zoom,300-54*zoom)
        $('#qcLion').setAttribute('transform','translate('+x+' '+y+') scale('+zoom+')')
        const msg=Math.hypot(x-200,y-200)>24?'把脸移到左下方金圈':zoom<1.21?'再拉近一点':zoom>1.55?'稍微拉远':'构图正好，按下快门！'
        status(zoom.toFixed(2)+' 倍　'+msg)
      }
      function drag(e){
        if(e.pointerId!==lock)return
        const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(frame.getScreenCTM().inverse())
        x=p.x;y=p.y;update()
      }
      frame.onpointerdown=e=>{if(lock===null){lock=e.pointerId;frame.setPointerCapture(lock);drag(e)}}
      frame.onpointermove=drag
      frame.onpointerup=frame.onpointercancel=frame.onlostpointercapture=e=>{if(lock===e.pointerId)lock=null}
      button('拉远',()=>{zoom=Math.max(.6,zoom-.14);update()})
      button('快门',()=>{
        if(Math.hypot(x-200,y-200)>24||zoom<1.21||zoom>1.55){update();return}
        game.ding(830)
        const image=print()
        scene.innerHTML=image.replace('width="1200" height="600"','')
        controls.innerHTML=''
        status('相片冲洗好了，保存一张作纪念吧。')
        const link=document.createElement('a')
        link.download='Lion-湖光照相馆.svg';link.href='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(image)
        link.textContent='保存相片';controls.append(link)
        button('收好留影',finish)
      })
      button('拉近',()=>{zoom=Math.min(1.82,zoom+.14);update()})
      update()
    }
  }
}
