export function registerPeer(game) {
  let other,remote,stamp=0,waveUntil=0
  game.pairStart=()=>{
    if(!document.querySelector('meta[name="twogether-local"]')?.content ||
       location.protocol!=='http:' || !/^\/[0-9a-f]{36}\/$/.test(location.pathname))return
    const id=Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('')
    const scene=()=>game.level===7?'7:'+game.shop7:game.level<=4?String(game.level):'away'
    const button=game.$('#pairWave')
    button.hidden=false
    button.onclick=()=>{waveUntil=performance.now()+1600;game.speak('喵！我在这里')}
    other=game.cat.clone()
    other.visible=false
    const marker=new game.T.Mesh(game.orb,new game.T.MeshStandardMaterial({color:0x34cfc1,emissive:0x196958}))
    marker.scale.set(.32,.32,.32)
    marker.position.y=1.95
    other.add(marker)
    game.scene.add(other)
    async function send(){
      const ctrl=new AbortController(), timer=setTimeout(()=>ctrl.abort(),3000)
      let delay=150
      try{
        if(document.hidden)return
        const p=game.cat.position
        const response=await fetch('pose',{method:'POST',signal:ctrl.signal,headers:{'Content-Type':'application/json'},
          body:JSON.stringify({id,scene:scene(),pose:[p.x,p.y,p.z,game.cat.rotation.y],wave:performance.now()<waveUntil})})
        if(!response.ok)throw Error(String(response.status))
        remote=await response.json()
        stamp=performance.now()
        button.textContent=!remote?'等待好友加入':remote.scene!==scene()?'好友在别处':remote.wave?'好友说喵！':'打招呼'
      }catch(e){remote=null;delay=1500;button.textContent=e.message==='409'?'双人房已满':'正在重连'}
      finally{clearTimeout(timer);setTimeout(send,document.hidden?1200:delay)}
    }
    send()
  }
  game.pairFrame=dt=>{
    if(!other)return
    const match=remote && performance.now()-stamp<4500 && (game.level===7?'7:'+game.shop7:String(game.level))===remote.scene
    if(!match){other.visible=false;return}
    const [x,y,z,rot]=remote.pose
    const target=game.v(x,y,z)
    if(!other.visible||other.position.distanceTo(target)>4)other.position.copy(target)
    else other.position.lerp(target,1-Math.exp(-dt*15))
    other.visible=true
    other.rotation.y=rot
    if(remote.wave)other.position.y+=.13*Math.abs(Math.sin(game.clock*8))
  }
}
