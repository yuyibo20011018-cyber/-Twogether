export function registerForecast(game){
  const cities={北京:[39.90,116.41],上海:[31.23,121.47],大连:[38.91,121.61],广州:[23.13,113.26],深圳:[22.54,114.06],杭州:[30.27,120.15],成都:[30.57,104.07],香港:[22.32,114.17]}
  let status='',kind='晴',ticket=0,updated=0,button,layer,previous=''
  const clean=x=>String(x||'').replace(/[<>&]/g,'').slice(0,40)
  const pick=k=>k===0?'晴':k<4?'多云':k<50?'雾':(k>=71&&k<=77||k===85||k===86)?'雪':k>=95?'雷雨':'雨'
  game.skyCode=pick
  game.weatherKind=()=>kind
  game.previewWeather=k=>{ticket++;updated=Date.now();status='模拟 · '+k;kind=k}
  async function get(url){
    const task=new AbortController(),timer=setTimeout(()=>task.abort(),6500)
    try{
      const res=await fetch(url,{signal:task.signal,credentials:'omit',referrerPolicy:'no-referrer'})
      if(!res.ok)throw Error('offline')
      return await res.json()
    }finally{clearTimeout(timer)}
  }
  function local(mode){
    ticket++;kind=mode;status='模拟 · '+mode
    game.data.climate={mode};game.save()
  }
  async function sync(city,coords){
    const id=++ticket
    updated=Date.now()
    game.data.climate={city,coords};game.save()
    status=city+' · 同步中';kind='晴'
    try{
      const {current:v}=await get('https://api.open-meteo.com/v1/forecast?latitude='+coords[0]+'&longitude='+coords[1]+'&current=temperature_2m,weather_code,wind_speed_10m&timezone=auto')
      if(id!==ticket)return
      if(!v||![v.temperature_2m,v.weather_code,v.wind_speed_10m].every(Number.isFinite))throw Error()
      kind=pick(v.weather_code)
      status=city+' · '+kind+' '+Math.round(v.temperature_2m)+'°'
      game.data.climate.last={kind,status,time:Date.now(),wind:v.wind_speed_10m}
      game.save()
    }catch{
      if(id!==ticket)return
      status=city+'离线 · 模拟晴'
    }
  }
  async function search(){
    game.show('查找城市','只输入城市名。确认查询后发送给 Open-Meteo。',[])
    const field=document.createElement('input')
    field.placeholder='例如 南京';field.maxLength=32;field.id='cityName'
    game.$('section').append(field)
    game.btn('section','查询',async()=>{
      const q=field.value.trim()
      if(!q)return
      const id=++ticket
      field.disabled=true
      try{
        const data=await get('https://geocoding-api.open-meteo.com/v1/search?language=zh&count=5&name='+encodeURIComponent(q))
        if(id!==ticket||!field.isConnected||!game.dialog.open)return
        game.dialog.close()
        game.show('选择城市',data.results?.length?'确认所在地区':'未找到，请换一个城市名。',[...(data.results||[]).map(p=>[[p.name,p.admin1,p.country].map(clean).filter(Boolean).join(' · '),()=>sync(clean(p.name),[p.latitude,p.longitude])]),['返回',menu]])
      }catch{if(field.isConnected){field.disabled=false;field.value='';field.placeholder='查询失败，可返回选预设城市'}}
    })
    game.btn('section','返回',()=>{game.dialog.close();menu()})
  }
  function menu(){
    const {city,coords,last}=game.data.climate||{}
    const state=status||'模拟 · 晴'
    game.show('小镇天气',state+(last?'　风速 '+last.wind+' km/h · '+new Date(last.time).toLocaleTimeString():'')+'。仅在室外显示。选城市后每 30 分钟同步，昼夜仍按游戏时间。',[
      ['选择城市',()=>game.show('城市天气','使用城市中心坐标，不读取设备定位。',[['搜索其他城市',search],...Object.entries(cities).map(([name,p])=>[name,()=>sync(name,p)])])],
      ...(city?[['重新同步',()=>sync(city,coords)]]:[]),
      ...['晴','多云','雨','雪','雾'].map(k=>['模拟'+k,()=>local(k)]),
      [game.summerDay?'恢复原季节与时间':'夏日花径',()=>{if(game.summerDay){game.summerDay=false;game.refreshTime(true)}else game.summerWalk()}]
    ])
    const link=document.createElement('a');link.href='https://open-meteo.com/';link.target='_blank';link.rel='noreferrer';link.textContent='天气数据 Open-Meteo · CC BY 4.0'
    game.$('section').append(link)
  }
  game.initForecast=()=>{
    button=game.$('#forecast');layer=game.$('#skyFX');button.onclick=menu
    const c=game.data.climate
    if(c?.city&&Array.isArray(c.coords))sync(c.city,c.coords)
    else if(c?.mode){kind=c.mode;status='模拟 · '+kind}
  }
  game.weatherFrame=()=>{
    game.storyButton()
    if(!button)return
    const outside=(game.level===4||game.level===0)&&!game.wide11&&!game.mini10&&!game.E13.props?.room
    button.hidden=!outside||game.E13.running||!!game.playing9
    layer.hidden=!outside||game.atLin()||kind==='晴'
    const label=status||'天气 · 晴'
    if(button.textContent!==label)button.textContent=label
    if(outside&&game.data.climate?.city&&Date.now()-updated>1800000)sync(game.data.climate.city,game.data.climate.coords)
    if(previous!==kind){
      previous=kind;layer.dataset.sky=kind;layer.replaceChildren()
      if(['雨','雪','雷雨'].includes(kind))for(let i=0;i<96;i++){
        const e=document.createElement('i')
        e.style.cssText='left:'+(i*39.6%110)+'%;animation-duration:'+((kind==='雪'?4:.65)*(1+i%6*.15))+'s;animation-delay:-'+(i*.37)+'s'
        layer.append(e)
      }
    }
  }
}
