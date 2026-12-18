export function registerMall(game){
  const stores=[
    ['花间书屋',-13,-17,0x53867a,'翻到一本夹着银杏叶的旧绘本。'],
    ['山野运动',-4.4,-17,0x537fb0,'沿着彩色脚印练了一次起跳。'],
    ['星星玩具',4.4,-17,0xdb8a57,'小火车绕着积木城堡跑了一圈。'],
    ['海风家居',13,-17,0x9081a6,'在亚麻靠垫上踩了踩奶。'],
    ['鲜果市集',-13,-8.5,0xcb754f,'闻到了刚切开的香瓜。'],
    ['猫咪衣橱',13,-8.5,0x956d88,'镜子里有一只和我一样的猫。'],
    ['麦穗烘焙',-13,.1,0xb47b45,'一炉面包刚刚出炉。'],
    ['湖畔咖啡',13,.1,0x397b80,'窗台暖暖的，适合打个盹。']
  ]
  game.mallStops=stores
  const stamps=()=>game.data.mallStamps??=[]
  function visit(i){
    const [name,,,c,description]=stores[i],card=stamps()
    if(!card.includes(i)){
      card.push(i)
      if(card.length===stores.length)game.effect('逛完整层，收集到晴湾纪念章！','mood',12)
      game.save()
    }
    if(game.storyStore(i))return game.storyOpen()
    game.browseMall(i,['阿禾','阿远','星星','佳佳','果姨','米米','麦叔','阿澄'][i]+'：'+['想给爸爸挑一枚书签吗？','看准绿色区间再起跳，连中三次有奖。','记住图案的位置，把四组都找出来吧！','带点材料回家，陪 Lion 做手工吧。','今天的苹果很脆，妈妈最喜欢。','看看新衣服吧，买下就能穿上。','面包刚出炉，给小波带一份？','花茶可以打包带给爸爸。'][i])
  }
  game.mallPlan=()=>{
    if(game.E13.running)return
    game.show('晴湾商场 · 1F','点选店铺，Lion 会沿通道走过去。已集章 '+stamps().length+' / 8',[])
    const plan=document.createElement('div')
    plan.id='mallMap'
    game.$('section').append(plan)
    function tile(name,x,z,w,h,color,fn){
      const el=document.createElement(fn?'button':'span')
      el.style.cssText='left:'+(50+x/36*100)+'%;top:'+((z+21)/26*100)+'%;width:'+w+'%;height:'+h+'%;background:'+color
      el.textContent=name
      if(fn)el.onclick=()=>{game.dialog.close();fn()}
      plan.append(el)
    }
    stores.forEach(([name,x,z,c],i)=>tile((stamps().includes(i)?'✓ ':'')+name,x,z,22,23,'#'+c.toString(16),()=>game.move(x,z+2,()=>visit(i))))
    tile('喷泉中庭',0,-7.5,29,22,'#327b93',()=>game.move(0,-4))
    tile('出口 · 南门街',0,3,38,12,'#214e43',()=>game.move(0,5))
    const p=game.cat.position
    tile('●',p.x,p.z,4,5,'transparent')
  }
  game.mallFront=()=>{
    const {box,cyl}=game
    box(0xdacdb7,-36,.01,29,34,.12,4)
    box(0xf1e0c6,-35,3,37,26,6,12)
    box(0x376862,-35,6,37,26.5,.3,12.4)
    box(0x75b6bc,-35,2.5,30.9,25,4.7,.15)
    for(let i=-6;i<=6;i++)box(0xffedce,-35+i*2,2.5,30.76,.12,4.9,.12)
    box(0x448b83,-35,3.3,30.5,9,.35,2.3)
    for(const x of [-46,-24]){cyl(0xe1a878,x,.43,29,1.3,.8);game.egg(0x669562,x,1.25,29,1.6,1.55,1.6);game.block(x,29,1.3,1.3)}
    game.label17('晴湾商场  1F',-35,4.4,30.44,6)
  }
  game.buildMall=()=>{
    const sky=game.scene.children.find(o=>o.isHemisphereLight)
    sky.intensity=2.05;sky.color.setHex(0xfff7e9);sky.groundColor.setHex(0xffdcb8)
    game.sun.color.setHex(0xffe3b4);game.sun.intensity=1.63
    const {box,egg,cyl,block}=game
    box(0xf4e9ce,0,-.1,-8,36,.2,26)
    box(0xfff2db,0,1.65,-21,36,3.3,.3)
    for(const x of [-18,18])box(0xf7ddbd,x,1.3,-8,.24,2.6,26)
    for(let i=-8;i<=8;i++)box(0xe6d6b8,i*2,.006,-8,.025,.01,26)
    for(let i=-10;i<=2;i++)box(0xe6d6b8,0,.006,i*2,36,.01,.025)
    for(const x of [-7,7])box(0x80b4a3,x,.02,-8,.19,.02,24)
    cyl(0xf0c791,0,.036,-8,9,.05)
    cyl(0xfbf3dc,0,.22,-8,5,.4)
    cyl(0x6ec6ca,0,.45,-8,4.55,.09)
    block(0,-8,4.45,4.45)
    cyl(0xf7e4bd,0,1,-8,.52,1.3)
    cyl(0xf9f0d5,0,1.58,-8,2.25,.22)
    for(let i=0;i<16;i++){
      const a=i*Math.PI/8
      const drop=egg(0x91dce6,0,0,0,.14,.33,.14)
      drop.userData.dynamic=true
      game.motions.push(()=>{let t=(game.clock+i/7)%1,r=1+t;drop.position.set(Math.cos(a)*r,1.7+1.7*t-2.9*t*t,-8+Math.sin(a)*r)})
    }
    stores.forEach((shop,i)=>game.fitShop(shop,i,visit))
    for(const x of [-7,7])for(const z of [-9,-4]){
      cyl(0xc98558,x,.45,z,1.15,.85)
      cyl(0x89522e,x,1.35,z,.21,1.4)
      for(let i=0;i<5;i++)egg(i%2?0x699b63:0x93b96a,x+.45*Math.cos(i*1.26),2+.22*(i%3),z+.44*Math.sin(i*1.26),1.1,1.2,1.1)
      block(x,z,1.22,1.22)
    }
    for(const x of [-4,4]){
      game.plant(x,.05,2,1.1,true)
      block(x,2,.7,.7)
      box(0x9e6542,x,.37,.35,2.5,.15,.75,.05)
      box(0xd89554,x,.66,.66,2.5,.58,.12,.05)
      for(const k of [-1,1])box(0x775344,x+k,.16,.35,.15,.34,.57)
      block(x,.35,2.5,.76)
    }
    game.mark('一层导览',0,.45,-3,game.mallPlan,8)
    box(0x387d74,0,.04,4,3,.06,1.75)
    game.motions.push(()=>{if(game.opts.doors&&game.level===7&&!game.E13.running&&game.cat.position.z>4.75)game.leave7()})
  }
  let markers=[]
  game.setupPan=()=>{
    markers=[]
    if(game.level!==4)return
    const add=(name,x,z,fn)=>{
      const b=document.createElement('button')
      b.className=markers.length?'mapPin':'mapPin lionDot';b.hidden=true;b.textContent=name
      b.onclick=()=>{game.overview11();fn()}
      game.$('#doorLights').append(b)
      markers.push({b,x,z})
    }
    add('● Lion',0,0,()=>{})
    add('商场',-35,32,()=>game.goShop7('mall'))
    add('南门街',-81,32,()=>game.move(-76,28))
    add('湖畔',1,-22,()=>game.move(3,-9))
    add('乐园',-63,-30,()=>game.move(-63,-23))
    add('西门',-130,-36,()=>game.move(-130,-36))
  }
  game.drawPan=()=>{
    for(let [i,m] of markers.entries()){
      m.b.hidden=!game.wide11||game.E13.running
      if(m.b.hidden)continue
      let v=(i?game.v(m.x,.3,m.z):game.cat.position.clone()).project(game.cam)
      m.b.style.left=(v.x+1)*50+'%'
      m.b.style.top=((1-v.y)*innerHeight*.5-(i?0:22))+'px'
    }
  }
}
