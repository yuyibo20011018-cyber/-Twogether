export function registerPortals(game) {
  let doors=[],locked=null,level=-1
  const distance=d=>Math.hypot(game.cat.position.x-d.x,game.cat.position.z-d.z)
  function jump(place) {
    if(game.E13.running||game.playing9)return game.speak('请先结束当前活动')
    if(place==='summer15'||place==='supper15'){
      if(game.auto10)game.halt11()
      game.wake();game.resetKeys();game.$('#district').classList.remove('large')
      return place==='summer15'?game.lakeAlbum15():game.restaurant15()
    }
    if(place==='quay')return game.quayIndex13()
    if(place==='story13')return game.lakeStory13()
    if(['north','wheel','marina','pavilion'].includes(place)){
      if(game.auto10)game.halt11()
      game.wake();game.resetKeys()
      game.$('#district').classList.remove('large')
      const [x,z]=place==='wheel'?[91,-58]:place==='pavilion'?[50,-57]:place==='north'?[2.5,-44]:[6,-19]
      if(place==='north'&&game.level===4&&game.onCauseway11(game.cat.position.x,game.cat.position.z))return game.causeway11()
      if(game.level!==4||Math.hypot(game.cat.position.x-x,game.cat.position.z-z)>3){
        game.shop7=game.keeper7=null
        game.go(4,x,z)
      }
      if(place==='pavilion')return game.northView12()
      if(place==='wheel')return game.quick13('pier19')
      if(place==='marina')return game.marina11()
      return game.causeway11()
    }
    if(place==='park'||place==='bath')return game.travel9(place)
    if(['clinic','spa'].includes(place))return game.openCare8(place)
    if(place==='neighbors')return game.directory()
    if(place==='summer')return game.summerWalk()
    if(game.auto10)game.halt11()
    game.walk10=false
    game.resetKeys()
    game.wake()
    game.$('#district').classList.remove('large')
    if(game.level===7 && !game.shops7[place]){
      if(place==='street')return game.leave7()
      game.shop7=game.keeper7=null
    }
    if(game.shops7[place]){
      if(game.level!==4 && game.level!==7)game.go(4,...game.gate13)
      game.enter7(place)
    } else if(place==='yard')game.go(0,-5.37,-6.55)
    else if(place==='home')game.go(1,-5.34,-2.43)
    else if(place==='gate')game.go(0,9.92,14.18)
    else if(place==='town')game.go(4,-22,16.25)
    else if(place==='lake')game.go(4,3,-9)
    else if(place==='street'){game.go(4,-76,27.6);if(!game.opts.view){game.rot=Math.PI;game.tilt=.82}}
    else game.go(+place)
  }
  function choose(){
    const rows=[['家门口 · 乘车去乐园','park'],['李公堤 · 夏日取景册','summer15'],['枇杷小馆','supper15'],['北岸 · 李公堤','north'],['湖心双檐亭','pavilion'],['逛六间小店','quay'],['相册里少了谁','story13'],['望湖角摩天轮','wheel'],['水上码头','marina'],['松风澡堂','bath'],['邻居簿 · 串门','neighbors'],['北岸宠物医院','clinic'],['泡泡宠物美容','spa'],['夏日花径','summer'],['庭院','yard'],['客厅','home'],['小区','town'],['湖边','lake'],['二楼','2'],['三楼','3'],['南门街','street'],
      ...Object.entries(game.shops7).map(([id,s])=>[s.name,id])]
    game.show('去哪里','点地点直接到达，也可以走上门口的光圈。',rows.map(([name,id])=>[name,()=>jump(id)]))
  }
  function setup(){
    const layer=game.$('#doorLights')
    layer.replaceChildren()
    const l=level=game.level
    const entries=l===1?[['去庭院',...game.arrival13,'yard']]:
      l===0?[['乘车去乐园',7.83,13.51,'park'],['进客厅',...game.front13,'home'],['去小区',9.95,15.84,'town']]:
      l===4?[['乘车去乐园',-23.45,12.72,'park'],['李公堤 · 导览',2.5,-44,'north'],['水上码头',6,-19,'marina'],['乘坐摩天轮',91,-58,'wheel'],['进医院',-85,-91.6,'clinic'],['进美容院',-66,-91.6,'spa'],['进庭院',...game.gate13,'gate'],...Object.entries(game.shops7).map(([id,s])=>[s.name,s.x,30.08,id])]:
      l===7&&game.shop7!=='drive'?[[game.shop7==='cottage19'?'出门去湖边':game.shop7==='park'?'乘车回小区':game.shop7==='bath'?'回小区':game.inQuay13()?'回李公堤':game.visiting()?'离开邻居家':game.inCare8()?'回北街':'回南门街',0,4.84,'street']]:[]
    doors=entries.map(([name,x,z,to])=>{
      const button=document.createElement('button')
      button.className='stepGate'
      button.textContent=name
      button.hidden=true
      button.onclick=()=>{
        if(game.E13.running||game.playing9)return
        if(game.auto10)game.halt11()
        const d={x,z}
        if(to==='park'||distance(d)<.78)return jump(to)
        game.move(x,z,()=>{if(game.level===l&&distance(d)<.81)jump(to)})
      }
      layer.append(button)
      return {x,z,button,to}
    })
    locked=doors.find(d=>distance(d)<1.02)
    game.$('#destinations').onclick=choose
    game.$('#straight').onclick=game.resetView
    game.hud10()
    game.setupPan()
  }
  function crossing(){
    if(level!==game.level||game.E13.running||game.auto10||game.playing9||game.walk10||game.stepNo||game.dialog.open||game.done)return
    if(locked&&distance(locked)>1.08)locked=null
    if(!game.walk||!game.opts.doors)return
    for(const d of doors){
      if(locked===d||['park','north','wheel','marina'].includes(d.to))continue
      const dx=Math.abs(game.cat.position.x-d.x),dz=Math.abs(game.cat.position.z-d.z)
      if(dx<.76&&dz<(level===7?.26:.59)&&(game.moving.length===0||Math.hypot(game.moving.at(-1)[0]-d.x,game.moving.at(-1)[1]-d.z)<.93)){
        jump(d.to)
        return
      }
    }
  }
  function draw(){
    const hide=game.E13.running||game.playing9||game.mini10||game.walk10||game.$('#district').classList.contains('large')
    game.$('#destinations').hidden=!!hide
    game.$('#straight').hidden=!!(!game.manualView||hide||game.wide11||level===7&&game.shop7!=='mall'||level===5||level===6)
    game.cam.updateMatrixWorld()
    game.drawPan()
    const visit=game.$('#knock7')
    visit.hidden=true
    if(level===4&&!hide&&!game.wide11){
      const shore=!game.moving.length&&!game.walk&&!game.tourCode19&&game.bank21?.()
      if(shore){
        visit.hidden=false
        visit.textContent='在这里钓 · '+shore.name
        visit.onclick=()=>game.startFishing20()
      }else if(!game.moving.length&&!game.walk&&!game.tourCode19&&game.bridgeRise12(game.cat.position.x,game.cat.position.z)>0){
        visit.hidden=false
        visit.textContent='走到桥边钓鱼'
        visit.onclick=()=>game.startFishing20()
      }else game.quayNearby13(visit)
      const house=game.homes16.find(([n,x,z])=>Math.abs(game.cat.position.x-x)<3.85&&(n===24?Math.abs(game.cat.position.z-z)<6.4:Math.abs(game.cat.position.z-z-4.4)<1.8))
      if(house){
        visit.hidden=false;visit.textContent=house[0]+' 幢 · 敲门'
        visit.onclick=()=>game.neighborMenu(house[0])
      }
    }
    for(const d of doors){
      const v=game.v(d.x,.12,d.z).project(game.viewCam22||game.cam)
      const x=(v.x+1)*innerWidth*.5,y=(1-v.y)*innerHeight*.5
      d.button.hidden=!!(hide||game.wide11||v.z < -1||v.z > 1||distance(d)>10||x<38||x>innerWidth-38||y<64||y>innerHeight-20)
      if(!d.button.hidden)d.button.style.transform='translate('+Math.round(x)+'px,'+Math.round(d.to==='park'?y-32:level===7?Math.min(y,innerHeight-92):y)+'px) translate(-50%,-165%)'
    }
  }
  Object.assign(game,{jumpTo:jump,setupDoors:setup,crossDoor:crossing,drawDoors:draw})
}
