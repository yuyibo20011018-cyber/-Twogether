export function registerEvening(game) {
  let elapsed=0, invitation, until=0, today=''
  function dismiss(){
    invitation?.remove()
    invitation=null
  }
  game.evening10=dt=>{
    if(game.dining10){
      today=game.day()
      if(game.data.invited10!==today){game.data.invited10=today;game.save()}
      dismiss()
      return
    }
    if(game.level<1||game.level>3||game.firstFrame||game.mini10||game.dialog.open||!game.$('#planner13').hidden||
       game.E13.running||game.playing9||game.auto10||game.walk10||game.action||game.moving.length||game.done){
      elapsed=0
      if(invitation)dismiss()
      return
    }
    if(invitation){
      if(game.clock>until)dismiss()
      return
    }
    elapsed+=dt
    if(elapsed<3)return
    elapsed=0
    const min=game.nowMin()
    if(min<1080||min>=1290)return
    const day=game.day()
    if(today===day||game.data.invited10===day)return
    today=day
    const box=invitation=document.createElement('aside')
    box.style.cssText='position:fixed;z-index:24;bottom:calc(94px + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);max-width:94vw;width:max-content;padding:9px 12px;background:#fff7e7;color:#633d2f;box-shadow:0 6px 24px #48260933;border-radius:22px;display:flex;align-items:center;gap:9px;font-size:14px;line-height:1.5'
    const msg=document.createElement('div')
    msg.innerHTML='<b>妈妈 · 饭好啦</b><br>小波给你留了靠窗的位置。'
    box.append(msg)
    for(const [text,go] of [['去吃饭',true],['稍后',false]]){
      const btn=document.createElement('button')
      btn.textContent=text
      btn.style.cssText='flex:none;padding:10px;border:0;border-radius:16px;font-size:14px;background:'+(go?'#aa522c;color:white':'#f4e4cb;color:#633d2f')
      btn.onclick=()=>{dismiss();if(go)game.dinner10()}
      box.append(btn)
    }
    document.body.append(box)
    until=game.clock+19
  }
}
