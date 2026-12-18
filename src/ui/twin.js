export function registerTwin(game) {
  // Reuse the game's own floor boundaries, including the separate entry courtyard.
  const palette = ['#f7e6cc','#f3decd','#f9edcf','#e6dfcf','#dcead8','#f7dbce','#dbece9','#e4e6e3']
  const floors = ['庭院','一楼','二楼','三楼']
  const pine = '#23564b', amber = '#b35a29'
  const short = {爸妈洗手间:'卫浴',爸妈衣帽间:'衣帽',小波房间:'小波房',圆桌餐厅:'餐厅',洗烘区:'洗烘',活动区:'活动',进客厅:'门'}
  game.twin16 = () => {
    const s = game.smart16.state
    const devices = [
      [['玄关灯',s.hall,9.97,6.97]],
      [['客厅灯',s.light,-2.3,2.4],['窗帘',s.curtain,-2.03,-4.4],['空调',s.ac,-6.7,-.08,s.ac?s.temp+'°':'关'],['电视',s.tv,-6.72,-.08],['喂食器',s.food>0,-5.7,.66,s.food+'/5']],
      [['餐灯',s.dining,-3.29,-1.73]], []
    ]
    const cat = game.cat?.position
    const residents = ['爸爸','妈妈','小波','姐姐'].map((name,i)=>[name,...(game.spots[i] || [])])
    if(cat) residents.unshift(['Lion',game.level,cat.x,cat.z])
    const outside = residents.filter(([,f])=>f<0 || f>3).map(([name])=>name)
    const cards = [1,2,3,0].map(f=>{
      const [x0,z0,w,h]=game.layouts[f]
      const X=x=>10+158*(x-x0)/w, Y=z=>10+160*(z-z0)/h
      const labels=[], rooms=game.plans[f]
      const people=residents.filter(([,floor,x,z])=>floor===f&&Number.isFinite(x)&&Number.isFinite(z))
      const tiles=rooms.map(([room,x,z,a,b,,,c])=>{
        let name=short[room]||room
        const dx=X(x+a)-X(x),dy=Y(z+b)-Y(z)
        const vertical=dx<dy && dx<name.length*11
        const size=Math.min(11,(vertical?dy:dx)/name.length-1)
        const lit=(room==='客厅'&&s.light)||(room==='圆桌餐厅'&&s.dining)||(room==='玄关'&&s.hall)
        labels.push(`<text x="${X(x+a/2)}" y="${Y(z+b/2)}" font-size="${size}" ${vertical?'writing-mode="vertical-rl"':''}>${name}</text>`)
        return `<rect x="${X(x)+.7}" y="${Y(z)+.7}" width="${dx-1.4}" height="${dy-1.4}" rx="3" fill="${lit?'#ffe39b':palette[c]}" stroke="${lit?'#eab24f':'#c5d3c6'}" stroke-width=".8"/>`
      })
      // Devices sharing the west TV wall have one common locator.
      const pins=devices[f].map(([name,on,x,z],i)=>{
        if(name==='电视'||name==='喂食器')return ''
        if(name==='空调')on=on||s.tv||s.food>0
        return `<circle cx="${X(x)}" cy="${Y(z)}" r="4.3" fill="${on?amber:'#96a6a2'}" stroke="#fff" stroke-width="1.5"/>`
      })
      const dots=people.map(([name,,x,z])=>`<circle cx="${X(x)}" cy="${Y(z)}" r="${name==='Lion'?6:4.6}" fill="${name==='Lion'?'#fff':pine}" stroke="${name==='Lion'?pine:'#fff'}" stroke-width="2"><title>${name}</title></circle>`).reverse()
      const list = people.map(([name,,x,z])=>{
        const room=rooms.find(([,a,b,u,v])=>x>=a&&x<a+u&&z>=b&&z<b+v)?.[0]
        return `<div style="color:${pine};font-weight:600">${name==='Lion'?'◎':'●'} ${name}　${short[room]||room||'门边'}</div>`
      }).join('')
      const rows=devices[f].map(([name,on,,,status])=>`<div style="display:flex;justify-content:space-between;color:${on?amber:'#687a74'}"><span>● ${name}</span><span>${status??(on?'开':'关')}</span></div>`).join('')
      return `<div style="display:grid;grid-template-columns:58% 1fr;align-items:center;border:1px solid #e2e5d8;border-radius:16px;background:#fffdf6;padding:6px 10px 6px 0;gap:3px">
        <svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${floors[f]}平面示意" viewBox="0 0 178 180" style="display:block;width:100%;height:auto;max-width:220px" fill="${pine}" text-anchor="middle" dominant-baseline="central">${[...tiles,...labels,...pins,...dots].join('')}</svg>
        <div><div style="font-size:15px;font-weight:750;margin-bottom:3px">${floors[f]}</div>${list||'无人'}${rows?'<div style="border-top:1px solid #e4e9df;margin:5px 0"></div>'+rows:''}</div></div>`
    })
    return `<div style="display:grid;gap:8px;color:${pine};font-size:12px;line-height:1.55;text-align:left">
      <div>北 ↑　◎ Lion　● 家人　<span style="color:${amber}">● 设备组</span></div>
      ${outside.length?'<div>在外　'+outside.join('、')+'</div>':''}
      ${cards.join('')}
      <div style="color:#647970">空调、电视和喂食器共用客厅西墙定位点。家人在其他楼层时按日程显示。</div></div>`
  }
}
