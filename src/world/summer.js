export function registerSummer(game){
  // Both lenses look into the current world. Only the fish inspection screen
  // gets a separate scene, so a new cast never moves the player off the bank.
  let trophy
  game.initFishingView=p=>{
    const toggle=game.$('#fishView'),reset=p.reset
    toggle.hidden=false
    p.near=false
    document.body.classList.add('summerView')
    const label=()=>{
      toggle.textContent=p.near?'恢复广角':'拉近看漂'
      toggle.setAttribute('aria-pressed',String(p.near))
    }
    label()
    toggle.onclick=()=>{
      p.near=!p.near
      label()
    }
    p.reset=()=>{
      toggle.hidden=true
      toggle.onclick=null
      document.body.classList.remove('summerView')
      reset?.()
    }
  }
  game.fishPortrait22=(p,ratio)=>{
    if(!trophy){
      trophy=new game.T.Scene()
      game.lights(trophy)
    }
    game.renderTrophy21(p,trophy,game.cam,ratio)
  }
}
