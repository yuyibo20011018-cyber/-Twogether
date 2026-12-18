// A portable postcard. CRC detects copy mistakes, not sender identity.
// Keep shared fields as plain text and use textContent to display them.
function letters18(){
  const fail=(message='卡片格式不对，请重新复制完整的分享码。')=>{throw new Error(message)}
  const id=value=>{
    if(typeof value!=='string'||!/^[0-9a-f]{32}$/.test(value)) fail()
    return value
  }
  const number=(value,max,min=0)=>{
    if(!Number.isInteger(value)||value<min||value>max) fail()
    return value
  }
  const bool=value=>{
    if(typeof value!=='boolean') fail()
    return value
  }
  const words=(s,max,optional=false)=>{
    if(typeof s!=='string'||s.length>max*2||Array.from(s).length>max||
       (!optional&&!s.trim())||/[<>\u0000-\u0009\u000b-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069\ud800-\udfff]/u.test(s)||
       (!optional&&s.includes('\n'))) fail('请检查昵称、家名或留言的长度和特殊字符。')
    return s
  }
  // Positional wire format keeps the payload small and excludes private fields.
  function invitation(h){
    if(!h) fail()
    const fields=[0,id(h.id),words(h.name,12),words(h.title,16),words(h.note,60,true),
      number(h.theme,2),number(h.layout,2),number(h.plant,2),number(h.spot,2),
      number(h.coat,3),bool(h.pet),bool(h.night),words(h.cat,12)]
    if(h.decor!==undefined){
      const d=h.decor
      if(!Array.isArray(d)||d.length!==5||typeof d[4]!=='string'||!/^([a-f0-9]{6})?$/.test(d[4])) fail()
      fields.push([number(d[0],485,315),number(d[1],396,320),number(d[2],681,565),number(d[3],373,305),d[4]])
    }
    return fields
  }
  function response(r){
    if(!r||r.kind!=='reply') fail('请使用朋友发来的回信码。')
    return [1,id(r.id),id(r.to),words(r.from,12),number(r.gift,3,1),words(r.text,60,true)]
  }
  function crc(bytes){
    let c=-1
    for(const b of bytes){
      c^=b
      for(let k=0;k<8;k++) c=(c>>>1)^((c&1)?0xedb88320:0)
    }
    return (c^-1)>>>0
  }
  function encode(fields){
    const data=new TextEncoder().encode(JSON.stringify(fields))
    const packet=new Uint8Array(data.length+4)
    packet.set(data)
    new DataView(packet.buffer).setUint32(data.length,crc(data))
    return 'TW18_'+btoa(String.fromCharCode(...packet)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')
  }
  function read(code){
    if(typeof code!=='string'||code.length>1024) fail()
    code=code.trim()
    if(!/^TW18_[a-zA-Z0-9_-]{12,}$/.test(code)) fail()
    let a
    try{
      const packet=Uint8Array.from(atob(code.slice(5).replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))
      const data=packet.subarray(0,-4)
      if(crc(data)!==new DataView(packet.buffer).getUint32(data.length)) fail()
      a=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(data))
    }catch{fail()}
    if(!Array.isArray(a)) fail()
    if(a[0]===0&&(a.length===13||a.length===14)){
      const [,id,name,title,note,theme,layout,plant,spot,coat,pet,night,cat]=a
      const home={id,name,title,note,theme,layout,plant,spot,coat,pet,night,cat}
      if(a.length===14)home.decor=a[13]
      if(encode(invitation(home))!==code) fail()
      return {kind:'invite',id,home}
    }
    if(a[0]===1&&a.length===6){
      const [,id,to,from,gift,text]=a
      const r={kind:'reply',id,to,from,gift,text}
      if(encode(response(r))!==code) fail()
      return r
    }
    fail()
  }
  function reply(inv,p,gift,text){
    if(inv?.kind!=='invite'||!inv.home||inv.home.id!==inv.id) fail('请先打开朋友的邀请。')
    const nonce=Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('')
    return encode(response({kind:'reply',id:nonce,to:inv.id,from:p?.name,gift,text}))
  }
  function accept(p,r){
    const [,key,to,from,gift,text]=response(r)
    if(id(p?.id)!==to) fail('这封信是寄给另一间小家的。')
    const saved=p.inbox??[]
    if(!Array.isArray(saved)) fail('信箱无法读取，请先备份存档。')
    if(saved.some(m=>m?.id===key)) fail('这封回信已经收下啦。')
    if(saved.length>=200) fail('信箱已满，请先整理信箱。')
    return [{kind:'reply',id:key,to,from,gift,text},...saved]
  }
  return {invite:p=>encode(invitation(p)),reply,read,accept}
}
