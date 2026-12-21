export function registerShore21(game){
  // One still gouache layer per viewpoint. A much smaller transparent layer
  // carries the moving ripples and birds without repainting the city.
  const H=820,tau=Math.PI*2
  function paint(canvas,spot,name,px,py,unit){
    const c=canvas.getContext('2d'),s=canvas.height/H,W=canvas.width/s
    const narrow=W<640,twilight=spot===2,amber=spot===1
    const lake=277,gateX=W*(amber?.34:.687),sunX=W*(amber?.69:.315)
    const arch=/桥|堤/.test(name),wheel=/摩天轮|湖角|望湖|东岸/.test(name)||twilight
    let seed=12375+spot*217
    for(const ch of name)seed=(Math.imul(seed,31)+ch.charCodeAt(0))>>>0
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
    const pick=a=>a[Math.floor(rand()*a.length)]
    function fade(x,y,a,b,colors){
      const g=c.createLinearGradient(x,y,a,b)
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
      return g
    }
    const grad=(a,b,...colors)=>fade(0,a,0,b,colors)
    const box=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(x,y,w,h)}
    function dot(x,y,w,h,k,r=0){
      c.beginPath();c.ellipse(x,y,w,h,r,0,tau);c.fillStyle=k;c.fill()
    }
    function glow(x,y,r,k){
      const g=c.createRadialGradient(x,y,0,x,y,r)
      g.addColorStop(0,k);g.addColorStop(1,k.slice(0,7)+'00')
      box(x-r,y-r,r*2,r*2,g)
    }
    function path(k,pts,line=0){
      c.beginPath();c.moveTo(pts[0],pts[1])
      for(let i=2;i<pts.length;){
        const a=pts[i++]
        if(Array.isArray(a)){
          if(a.length===4)c.quadraticCurveTo(...a)
          else c.bezierCurveTo(...a)
        }else c.lineTo(a,pts[i++])
      }
      if(line){c.strokeStyle=k;c.lineWidth=line;c.stroke()}
      else{c.closePath();c.fillStyle=k;c.fill()}
    }
    const line=(x,y,u,v,d,k)=>path(k,[x,y,u,v],d)
    const tint=(day,golden,night)=>twilight?night:amber?golden:day
    c.setTransform(s,0,0,s,0,0)
    c.lineCap=c.lineJoin='round'
    box(0,0,W,H,grad(0,lake,...tint(['#207cd5','#60caff','#c0eeee','#fff9d5'],
      ['#479ac7','#bbdeea','#ffe4ac','#ffce78'],['#262663','#7564bd','#ff938b','#ffdc90'])))
    if(twilight)for(let i=0;i<W*.09;i++)dot(rand()*W,rand()*132,.4+rand(),.75,'#fffadcaa')
    const sunY=twilight?171:amber?167:114
    glow(sunX,sunY,172,twilight?'#ff875baf':'#fffad1b0')
    glow(sunX,sunY,76,'#ffebb4b2')
    dot(sunX,sunY,twilight?32:21,twilight?32:21,'#fffddc')
    // Cloud banks are shaded from below and feather out at their trailing edges.
    function cloud(x,y,r){
      c.save();c.translate(x,y);c.scale(r,r)
      const shade=tint('#b9e9f7','#ffe7c2','#cb7ab6'),light=tint('#fffef4','#fffad9','#ffbd9c')
      const parts=[]
      for(let j=0;j<33;j++){
        const a=rand()*2-1,h=10+rand()*36*(1-Math.abs(a))
        parts.push([a*124,-h+rand()*13,21+rand()*36,h])
      }
      for(const [a,b,d,h] of parts)dot(a,b,d,h,light)
      for(const [a,b,d,h] of parts)dot(a+5,b+6,d*.93,h*.89,shade)
      for(let j=0;j<35;j++)dot(rand()*300-156,rand()*24-21,rand()*58+4,rand()*5+1,light+'90',-.035)
      c.restore()
    }
    c.globalAlpha=.78
    cloud(W*.06,164,narrow?.64:1.17);cloud(W*.95,136,narrow?.71:1.45)
    cloud(W*.59,190,.58)
    for(let i=0;i<9;i++)cloud(W*rand(),60+rand()*138,rand()*.34+.12)
    c.globalAlpha=1
    // Distant, misty mountain ranges.
    for(let j=0;j<3;j++){
      const ridge=[-5,lake]
      let noise=0
      for(let x=-5;x<W+8;x+=4){
        noise=noise*.83+(rand()-.5)*3
        const y=221+j*19+Math.sin(x*.017+j)*12+Math.sin(x*.038-j)*7+noise
        ridge.push(x,y)
      }
      path(grad(185,lake,tint('#589fc5','#709db8','#774e91'),tint('#c9efde','#ffd995','#f8a686')),ridge.concat(W+5,lake))
    }
    const dark=tint('#457d94','#507b93','#424470'),bright=tint('#addaeb','#f7d89f','#f79d77')
    function tower(x,b,w,h){
      const top=b-h
      box(x,top,w,h,grad(top,b,dark,bright))
      box(x+1,top,w*.32,h,bright)
      for(let i=3;i<h-5;i+=4){
        if(rand()>.17)box(x+w*.4,top+i,w*.51,1.32,twilight&&rand()>.55?'#ffcc7c':'#fff9ef68')
      }
      if(h>50){box(x+w*.2,top-5,w*.61,5,dark);box(x+w*.5,top-12,1,9,dark)}
    }
    for(let i=0;i<W/11;i++){
      const x=rand()*W
      const width=6+rand()*22, height=(10+rand()*62)*(.65+.35*Math.cos((x-gateX)/57))
      const frame=Math.abs(x+width/2-gateX)<width/2+19
      tower(x,269,width,frame?Math.min(height,14):height)
    }
    // The Gate of the Orient. Separate jambs retain the opening at small widths.
    c.save();c.translate(gateX,266)
    const scale=narrow?.72:1
    c.scale(scale,scale)
    for(let d of [-1,1]){
      c.save();c.scale(d,1)
      path(fade(0,0,38,0,[dark,'#9fc1d1',dark]),[0,-123,[29,-123,34,-111,35,-83],39,1,13,1,12,-63,[11,-83,7,-91,0,-92]])
      path(bright,[0,-123,[30,-123,33,-107,34,-80],37,0],2.5)
      path(dark,[0,-93,[14,-92,14,-66],16,2],3)
      for(let j=0;j<28;j++)box(j<6?0:14,-116+j*4.1,j<6?17+j*2:18,1.15,j%3||!twilight?'#fffde651':'#ffd283')
      c.restore()
    }
    c.restore()
    if(wheel){
      const x=W*.15,r=narrow?32:52,y=lake-r-9
      for(const k of [-1,1])line(x,y,x+k*r*.47,lake,3,dark)
      for(let j=0;j<22;j++){
        const a=j*tau/22,u=x+r*Math.cos(a),v=y+r*Math.sin(a)
        line(x,y,u,v,.8,dark)
        line(u,v,x+r*Math.cos(a+tau/22),y+r*Math.sin(a+tau/22),2,dark)
        dot(u,v,3.3,3.7,j%2?'#ffcf72':'#fff7e6')
      }
      dot(x,y,5,5,'#ffeeaf')
    }
    const foliage=tint(['#174e58','#297765','#54974c','#99c450','#d4e76f'],
      ['#245157','#477261','#82a24d','#c1bd49','#ffe385'],['#203352','#334365','#585479','#834d70','#da8668'])
    function bush(x,y,r){
      for(let j=0;j<4;j++){
        const angle=rand()*tau
        const bx=x+.55*r*Math.cos(angle),by=y+r*.43*Math.sin(angle)
        dot(bx,by,r*.68,r*.52,foliage[j%2])
        for(let k=0;k<21;k++){
          const a=rand()*tau,d=Math.sqrt(rand())*.73
          const v=d*Math.sin(a),u=d*Math.cos(a)
          dot(bx+u*r,by+r*(v*.72-.15),r*(.075+rand()*.23),r*(.06+rand()*.14),foliage[1+Math.floor((1-v-u*.27)*2)],a*.15-.5)
        }
      }
    }
    for(let x=-4;x<W+15;x+=13)bush(x,270,7+rand()*14)
    box(0,lake-6,W,6,dark)
    box(0,lake-7,W,2,bright)
    for(let i=0;i<W/19;i++)box(rand()*W,lake-4,3,1.6,'#fff1af')
    const water=tint(['#9adcc9','#6ac7cc','#2b9caf','#18798d','#094760'],
      ['#f7d88f','#8dbdbb','#5a9da4','#307e8b','#123b51'],['#fc9c89','#926594','#504b87','#233e77','#0c214c'])
    box(0,lake,W,H-lake,grad(lake,H,...water))
    // Mirror narrow strips independently to break up the reflected skyline.
    const skyline=document.createElement('canvas')
    skyline.width=canvas.width;skyline.height=Math.ceil(lake*s)
    skyline.getContext('2d').drawImage(canvas,0,0)
    for(let i=0;i<187;){
      const h=1+Math.floor(rand()*4)
      c.globalAlpha=.66*(1-i/187)
      const drift=(rand()-.5)*(2+i*.12)
      c.drawImage(skyline,0,(lake-i-h)*s,canvas.width,h*s,drift,lake+i,W,h+.45)
      i+=h
    }
    skyline.width=skyline.height=1
    c.globalAlpha=1
    for(let i=0;i<W*1.2;i++){
      const d=rand()**2,y=lake+(H-lake)*d,x=rand()*W
      dot(x,y,.7+rand()**3*(25+58*d),.36+rand()*(.6+d*.78),pick(['#11265221','#05617b1b','#b5f7ea42','#fffbdc4a']),.04*(rand()-.5))
    }
    // Thin shafts of refracted light catch the crests of the nearer waves.
    for(let i=0;i<W*.16;i++){
      const v=rand(),x=rand()*W,y=lake+(H-lake)*v
      const span=6+rand()*(15+v*78),depth=(.23+v)*rand()*6
      path('#0e405134',[x,y,[x+span*.36,y-depth,x+span*.72,y+depth,x+span,y]],.6+v)
      path('#fffee246',[x,y-1,[x+span*.23,y-depth*.66,x+span*.52,y-1]],.39+rand()*v)
    }
    for(let i=0;i<W*.29;i++){
      const d=rand(),x=sunX+(rand()-.5)*(.065+d*.18)*W
      dot(x,lake+rand()*246,1+rand()**2*17,.34+rand()*1.1,twilight?'#ffb77385':'#fffdde99')
    }
    // A carved bridge and a pavilion on a point of land, reflected in the bay.
    function causeway(x,y,k,dir){
      c.save();c.translate(x,y);c.scale(dir*k,k)
      const ink=twilight?'#2b304e':'#235059',tile=twilight?'#383250':'#306071',painted=twilight?'#b15452':'#994f35'
      const stucco=tint('#eee4bd','#ffdf9a','#b7888b')
      const archShape=[-8,1,-8,-10,[97,-24,155,-96,301,-12],310,1,241,1,[213,-63,145,-63,114,1]]
      for(let pass=0;pass<2;pass++){
        c.save()
        if(!pass){c.scale(1,-.61);c.globalAlpha=.36}
        path(ink,archShape)
        path(stucco,[0,-8,[129,-41,163,-96,302,-11],286,-6,[170,-62,170,-62,68,-10]])
        path(stucco,[101,1,[132,-67,216,-67,248,1]],4)
        for(let j=0;j<12;j++){
          const a=(j+.5)*Math.PI/12
          line(175+71*Math.cos(a),-51*Math.sin(a),175+76*Math.cos(a),-55*Math.sin(a),1.4,ink)
        }
        let prev
        for(let j=0;j<=24;j++){
          const a=62+j*9.7,b=-17-38*Math.sin(j/24*Math.PI)
          line(a,b,a,b-9,2,stucco)
          if(prev)line(prev[0],prev[1]-8,a,b-8,2,stucco)
          prev=[a,b]
        }
        box(286,-14,76,15,ink)
        c.translate(300,-13)
        box(-10,-8,74,8,stucco)
        box(0,-44,52,36,twilight?'#ffa155':painted)
        for(let j=0;j<6;j++){
          box(j*10,-40,3,32,ink)
          box(j*10+1,-39,1,31,bright)
        }
        for(const j of [0,1]){
          c.save();c.translate(26,-42-j*22)
          const b=j?.72:1
          c.scale(b,b)
          path(tile,[-57,-11,[-19,1,-9,-24,0,-24],[9,-24,19,1,57,-11],[44,9,19,5,0,4],[-19,5,-44,9,-57,-11]])
          path(ink,[-57,-11,[-26,3,16,7,57,-11],[47,17,-47,17,-57,-11]])
          path(stucco,[-56,-11,[-18,0,-9,-23,0,-24],[9,-23,18,0,56,-11]],1.5)
          for(const d of [-1,1]){
            line(d*42,1,d*42,9,1,ink)
            dot(d*42,11,3,5,twilight?'#ffbe68':'#ef6a41')
            if(twilight)glow(d*42,11,10,'#ff9044ce')
          }
          c.restore()
        }
        line(26,-82,26,-100,2,ink)
        dot(26,-93,3,4,stucco)
        c.restore()
      }
      for(let j=0;j<38;j++)dot(rand()*330,rand()*50,rand()*19,1,water[1]+'bd')
      for(const a of [0,44,378,415]){
        bush(a,-7,19+rand()*17)
        box(a-22,-3,47,5,ink)
        line(a-27,3,a+20,3,2,stucco)
      }
      c.restore()
    }
    const right=/亭|东|埠/.test(name)||amber||twilight
    causeway(right?W:0,337,Math.min(arch?1.53:1.08,W/(narrow?620:810)),right?-1:1)
    if(!narrow){
      const x=right?0:W
      for(let j=0;j<12;j++)bush(x+(right?1:-1)*j*14,303,10+rand()*38)
      box(right?0:x-180,309,180,6,foliage[0])
    }
    function skiff(x,y,k){
      c.save();c.translate(x,y);c.scale(k,k)
      dot(0,4,52,3,'#15395368')
      path('#422f2d',[-44,-8,[-27,-3,17,-2,46,-9],33,0,-29,0])
      path('#e3be75',[-42,-8,[-21,-4,14,-3,45,-9]],1.5)
      path('#2a464a',[-18,-4,[-15,-24,12,-24,18,-5]])
      for(let i=-10;i<=10;i+=5)line(i,-13,i-2,-5,1,'#fff3b644')
      dot(26,-17,2.8,3.5,'#472e23')
      line(26,-14,22,-7,5,amber?'#fffdd5':'#d56137')
      line(16,-16,42,2,1.6,'#704636')
      if(twilight)glow(-17,-11,11,'#ffbb55f0')
      c.restore()
    }
    skiff(W*(narrow?.4:right?.26:.42),383,narrow?.35:amber?1:.71)

    // A short timber landing aligned to Lion's projected paws. The front edge
    // stops before the nearest cast lane, including in portrait orientation.
    c.save();c.translate(px,py);c.scale(unit,unit)
    const u=(W-px)/unit+2
    const shade=tint('#77482c','#85432c','#513547'),plank=tint('#dfaa67','#eba762','#ab6961')
    const top=d=>-.28+d*.1
    const slope=d=>.23+d*.21
    const x0=-.49,x1=-.99
    path('#10375277',[x0,-.27,x1,.04,x1+(amber?-.28:.23),.56,u,slope(u)+.53,u,-.1])
    for(let j=0;j<23;j++){
      const x=x1+rand()*(u-x1)
      dot(x,slope(x)+.56+rand()*.24,rand()*.34,.01,'#10375244')
    }
    path(grad(-.3,.4,shade,'#432f2b'),[x0,top(x0),x1,slope(x1),x1,slope(x1)+.12,u,slope(u)+.12,u,top(u)])
    path(grad(-.28,.53,plank,'#edbf84',plank),[x0,top(x0),x1,slope(x1),u,slope(u),u,top(u)])
    c.save();c.clip()
    for(let j=0;j<130;j++){
      const x=(u+1)*rand()-1,y=top(x)+rand()*(slope(x)-top(x))
      dot(x,y,.03+rand()*.22,.003+rand()*.006,j%3?'#69423448':'#fffbc66e',-.61)
    }
    for(let j=0;j<32;j++){
      const x=.45*j+x0,b=x-.5-j*.06
      if(b>u)break
      line(x,top(x),b,slope(b),.018,shade)
      line(x+.03,top(x),b+.03,slope(b),.017,'#ffeeba9f')
      dot(b+.26,slope(b)-.022,.017,.011,shade)
    }
    c.restore()
    line(x1,slope(x1),u,slope(u),.019,'#fff2b3')
    line(x0,top(x0),x1,slope(x1),.015,'#ffe7a1')
    for(let j=1;j<u;j+=1.7){
      const y=slope(j)
      box(j-.085,y+.03,.17,.32,grad(y,.65+y,shade,'#432f2b'))
      dot(j,y+.06,.087,.028,plank)
      for(let l=0;l<3;l++)line(j-.09,y+.1+l*.026,j+.09,y+.115+l*.026,.017,'#d4a770')
      dot(j,y+.36,.24,.023,'#ecf6c370')
    }
    dot(.12,.012,.66,.076,'#573d3266',.12)
    dot(.045,-.018,.35,.045,'#47303285',.1)
    c.restore()

    // Willows hang across the upper frame, never in front of the 3D line.
    function willow(x,k,dir){
      c.save();c.translate(x,0);c.scale(k*dir,k)
      path('#433c34',[-21,89,[69,49,105,45,213,-13],150,-13,[82,22,40,12,-11,48]])
      for(let i=0;i<46;i++){
        const v=rand()*284,t=rand()*28,l=(80+rand()*147)*(1-v/341),a=rand()*6
        const bend=y=>v+Math.sin(y/52+a)*14-y*.09
        const color=foliage[1+i%3]
        for(let y=-16;y<l;y+=10){
          const u=bend(y)
          line(u,y,bend(y+10),y+10,1.34,color)
          const sign=((y+t)%20)<10?1:-1
          dot(u+sign*6,y+10,3.9,15,color,-sign*.44)
        }
      }
      for(let i=0;i<22;i++)bush(rand()*249,-17,11+rand()*42)
      c.restore()
    }
    const leafScale=Math.min(1.33,W/834)
    willow(0,leafScale*(amber?.63:twilight?.8:1.13),1)
    willow(W,leafScale*(amber?1.12:.77),-1)
    function lotus(x,y,k){
      c.save();c.translate(x,y);c.scale(k,k)
      dot(1,5,41,10,'#112f42a8')
      dot(4,9,39,7,'#9ce4c64f')
      const v=foliage[2+Math.floor(rand()*2)]
      dot(0,0,38,11,grad(-10,12,foliage[1],v))
      for(let j=0;j<8;j++)line(0,0,Math.cos(j*.8)*36,Math.sin(j*.8)*10,.73,'#fffb9c6b')
      path(water[3],[0,0,23,10,31,8])
      if(rand()>.65){
        line(0,0,1,-33,2,foliage[1])
        for(let j=-3;j<=3;j++)dot(j*4,-39+Math.abs(j)*2,5,14,grad(-52,-25,'#ef6c89','#ffdccd','#e26982'),j*.32)
        for(let j=-3;j<=3;j++)dot(j*4,-31,4.6,11,grad(-41,-24,'#fff6db','#ffaab0','#ce5064'),j*.42)
      }
      c.restore()
    }
    if(!amber)for(let j=0;j<22;j++)lotus(rand()*Math.min(285,W*.29),H-163+j*7,narrow?.59+rand()*.34:rand()*.76+.58)
    for(const d of [-1,1]){
      c.save();c.translate(d===1?0:W,H)
      const size=narrow?.58:1
      c.scale(d*size,size)
      const n=amber?94:46
      for(let j=0;j<n;j++){
        const x=rand()*(amber?271:147),h=rand()*156+55+(amber?86:0)-x*.32,a=rand()*142-46
        const v=pick(foliage)
        path(v,[x,16,[x+a*.21,-h*.61,x+a,-h],[x+a*.37,-h*.47,x+9,16]])
        if(j%4===0){
          line(x,9,x+a*.52,-h,1.8,v)
          for(let z=0;z<24;z++)dot(x+a*.52+z*a*.005,-h-z*1.5,3.9,9,tint('#f4e6b9','#ffe1ab','#e4a993'),z%2?.52:-.5)
        }
      }
      c.restore()
    }
    if(twilight){
      box(0,H*.71,W,H*.29,grad(.71*H,H,'#061d4600','#13194179'))
    }
    return {W,px,py,unit,lake,sunX}
  }

  function ripple(state,time){
    const {breeze,W,px,py,unit,lake,sunX}=state
    const c=breeze.getContext('2d'),s=breeze.height/H
    c.setTransform(s,0,0,s,0,0)
    c.clearRect(0,0,W,H)
    c.fillStyle='#fffbd3'
    for(let i=0;i<58;i++){
      const u=i*.381966%1,t=time*.87+i*47.94
      const x=i%3?(i*.707107%1)*W:sunX+Math.cos(i*4.13)*W*.06
      const y=lake+65+u*296
      if(x>px-unit*1.28&&y>py-.41*unit&&y<py+.71*unit+.23*(x-px))continue
      const pulse=(.5+.5*Math.sin(t))**5
      c.globalAlpha=.82*pulse
      c.beginPath()
      c.ellipse(x+Math.sin(t*.8)*7,y+Math.cos(t)*1.74,2+9*pulse,.4+pulse,0,0,tau)
      c.fill()
    }
    c.globalAlpha=.78
    c.lineWidth=1.7;c.strokeStyle='#244668'
    for(let i=0;i<4;i++){
      const x=(W*.44+time*16)%(W+120)-60+i*19,y=142+Math.sin(i*7.7)*11+Math.sin(time*.91+i*.28)*4
      const beat=2+Math.sin(time*5.41+i)*2
      c.beginPath();c.moveTo(x-8,y-beat)
      c.quadraticCurveTo(x-3,y-2.2,x,y+1)
      c.quadraticCurveTo(x+2,y-2.2,x+7,y-beat-.3);c.stroke()
    }
    c.globalAlpha=1
  }
  game.paintShore21=(p,sky,cam)=>{
    const layer=p.scenery
    if(!layer?.getContext)return true
    const prev=p.shore21
    if(p.near){
      if(!layer.hidden)layer.hidden=true
      if(prev&&!prev.breeze.hidden)prev.breeze.hidden=true
      return true
    }
    if(!sky?.width||!sky?.height||!cam)return true
    const name=p.bank21?.name||''
    const key=[sky.width,sky.height,p.spot,name].join('/')
    if(prev?.key!==key){
      const breeze=prev?.breeze||document.createElement('canvas')
      breeze.style.cssText=layer.style.cssText
      layer.width=sky.width;layer.height=sky.height
      const W=H*sky.width/sky.height
      breeze.height=Math.min(660,sky.height)
      breeze.width=Math.round(W*breeze.height/H)
      const at=game.v(game.cat.position.x,.12,p.z).project(cam)
      const backdrop=paint(layer,p.spot,name,(1+at.x)*W/2,(1-at.y)*H/2,H/(cam.top-cam.bottom))
      p.shore21={...backdrop,breeze,key,last:-1}
      game.canvas.before(layer,breeze)
    }
    const state=p.shore21
    if(layer.hidden)layer.hidden=false
    if(state.breeze.hidden)state.breeze.hidden=false
    if(game.clock-state.last>1/16||state.last>game.clock){
      ripple(state,game.clock)
      state.last=game.clock
    }
    return true
  }
  game.cleanShore21=p=>{
    p.shore21?.breeze.remove()
    p.shore21=null
  }
}
