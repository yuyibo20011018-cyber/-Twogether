export function registerPhone(game) {
  const scenes={morning:'早安',away:'离家',home:'回家',movie:'观影',dinner:'晚餐',sleep:'睡眠'}
  const labels={light:'客厅灯',hall:'玄关灯',dining:'餐厅灯',tv:'电视',ac:'空调',curtain:'窗帘'}
  const times={arrival:'姐姐回家',morning:'清晨 05:00',evening:'傍晚 17:00',hot:'升至 28°C'}
  const items=(obj,fn)=>Object.entries(obj).map(([k,v])=>fn(k,v)).join('')
  const options=obj=>items(obj,(k,v)=>'<option value="'+k+'">'+v+'</option>')
  const button=(id,text,on=false)=>'<button type="button" data-act="'+id+'" aria-pressed="'+on+'">'+text+'</button>'
  let panel, timer, page, reply
  function close(){
    clearInterval(timer)
    panel?.remove()
    panel=null
    game.resetKeys()
    game.save()
  }
  function run(id){
    const api=game.smart16,s=api.state
    if(id==='close')return close()
    if(id==='meal'){close();game.dinner10();return}
    reply=''
    if(id.startsWith('tab')) page=+id.slice(3)
    else if(Object.hasOwn(scenes,id)){
      api.scene(id)
      reply=scenes[id]+'模式已开启'
    }else if(Object.hasOwn(labels,id))api.apply(id,!s[id])
    else if(id==='add'){
      const [when,key,val]=[...panel.querySelectorAll('select')].map(el=>el.value)
      s.rules=s.rules.filter(r=>r.when!==when||r.key!==key)
      s.rules.push({when,key,value:val==='on'})
      game.save()
    }else if(id.startsWith('del')){
      s.rules.splice(+id.slice(3),1)
      game.save()
    }else if(id==='fill')api.apply('food',5)
    else if(id==='up'||id==='down')api.apply('temp',s.temp+(id==='up'?1:-1))
    else if(id==='ask'){
      const q=panel.querySelector('input').value.trim(),m=api.metrics()
      const key=Object.keys(labels).find(k=>q.includes(labels[k]))
      const scene=Object.keys(scenes).find(k=>q.includes(scenes[k]))
      const degree=q.match(/(1[6-9]|2\d|30)\s*(度|℃|°C)/i)
      if(/多少|怎样|如何|吗|查询|情况|还有|几度/.test(q)){
        reply=key?labels[key]+(s[key]?'开着':'关着'):'室温 '+m.temp+'℃，余粮 '+s.food+' 份，今日用电 '+m.kwh+' 度。'
      }else if(degree&&q.includes('空调')){
        api.apply('temp',+degree[1]);api.apply('ac',true);reply='空调已设为 '+s.temp+'℃'
      }else if(key&&/[关开拉上]/.test(q)){
        api.apply(key,!/关|拉上/.test(q));reply=labels[key]+(s[key]?'已打开':'已关闭')
      }else if(scene)return run(scene)
      else if(/补粮|加粮/.test(q)){api.apply('food',5);reply='已补满五份粮'}
      else reply='试试「打开客厅灯」「空调调到24度」或「家里情况」。'
    }
    paint()
  }
  function update(){
    const m=game.smart16.metrics()
    panel.querySelector('.climate').innerHTML='<strong>'+m.temp+'°</strong> 湿度 '+m.humidity+'%　AQI '+m.aqi+'　'+m.lux+' lx'
    if(page===1)panel.querySelector('.body16').innerHTML=game.twin16()
    if(page===3)panel.querySelector('.body16').innerHTML='<h4>模拟账单 · 最近七日</h4>'+[m,...game.smart16.state.history.slice().reverse()].map((b,i)=>'<p>第 '+b.day+' 天'+(i?'':' · 今日')+'　'+b.kwh+' 度　'+b.water+' L　¥'+b.cost.toFixed(2)+'</p>').join('')+'每个模拟日约 288 秒。电费 0.60 元/度，水费 4 元/吨。'
  }
  function paint(){
    const s=game.smart16.state
    const content=page===0?
      '<div class="grid16">'+items(scenes,(k,v)=>button(k,v))+'</div>'+
      (reply==='晚餐模式已开启'?button('meal','和家人一起入席'):'')+
      '<h4>家中设备</h4><div class="pair16">'+items(labels,(k,v)=>button(k,v+'　'+(s[k]?'开':'关'),s[k]))+'</div>'+
      '<p>设定温度　'+button('down','−')+'　'+s.temp+'℃　'+button('up','＋')+'</p><p>喂食器　'+s.food+' / 5 份　'+button('fill','补满')+'</p>':
      page===2?'<h4>当这些事发生时</h4>'+s.rules.map((r,i)=>'<p>'+times[r.when]+' · '+(r.value?'打开':'关闭')+labels[r.key]+'　'+button('del'+i,'移除')+'</p>').join('')+
      '<select>'+options(times)+'</select><select>'+options(labels)+'</select><select><option value="on">开</option><option value="off">关</option></select><p>'+button('add','保存联动')+'</p>相同条件和设备会替换旧设置。':''
    panel.innerHTML='<header><b>29 幢　·　智能空间</b>'+button('close','收起')+'</header><div class="climate"></div><nav>'+['控制','楼层','联动','能耗'].map((v,i)=>button('tab'+i,v,page===i)).join('')+'</nav>'+
      '<section class="body16">'+content+'</section><footer><form><input aria-label="本地管家" placeholder="试试说，打开电视" maxlength="60"><button>发送</button></form><small role="status">'+(reply||'本地管家 · 使用模拟数据')+'</small></footer>'
    update()
  }
  game.phone16=()=>{
    if(panel)return close()
    if(game.playing9||game.E13.running||game.dining10)return game.speak('先结束当前活动吧')
    game.resetKeys()
    panel=document.createElement('aside')
    panel.id='phone16'
    page=0;reply=''
    document.body.append(panel)
    panel.onclick=e=>{const id=e.target.closest('[data-act]')?.dataset.act;if(id)run(id)}
    panel.onsubmit=e=>{e.preventDefault();run('ask')}
    for(const event of ['pointerdown','pointerup','wheel','touchstart','touchmove','keyup','keydown']){
      panel.addEventListener(event,e=>{e.stopPropagation();if(e.key==='Escape')close()})
    }
    paint()
    timer=setInterval(update,1500)
  }
}
