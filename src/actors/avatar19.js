export function registerAvatar19(game) {
  let puppet, actor
  game.avatar19 = () => {
    const p = game.profile19, root = game.cat
    if (!p || !root || actor === root) return
    actor = root
    const original = root.clone()
    // Town, clinic and neighbour cats use the stock Lion meshes as templates.
    // Keep those clones independent of the private avatar and its custom dye.
    const strip = game.strip19
    game.strip19 = obj => {
      if (obj !== root && obj.userData?.privateAvatar19) {
        obj.clear()
        for (const part of original.children) obj.add(part.clone())
        delete obj.userData.privateAvatar19
      }
      return strip(obj)
    }
    root.userData.privateAvatar19 = true
    if (p.pet) {
      const tint = p.decor?.[4]
      const color = /^[a-f0-9]{6}$/i.test(tint || '') ? parseInt(tint,16) :
        [0xfffaf0,0xed9c48,0x3e3c48,0xa6a8ae][p.coat] ?? 0xfffaf0
      const materials = new Map()
      root.traverse(o => {
        if (o.material?.name !== 'fffaf5') return
        const stripe = p.coat === 1 && ['part005','part008','part011'].includes(o.name)
        const hex = stripe ? 0xb9592c : color
        if (!materials.has(hex)) {
          const mat = o.material.clone()
          // Stock scene preparation repaints 'fffaf5' from the legacy skin index.
          mat.name = 'personalFur19'
          mat.color.setHex(hex)
          materials.set(hex,mat)
        }
        o.material = materials.get(hex)
      })
      return
    }
    for (const part of root.children) part.visible = false
    const base = game.group(root)
    base.name = 'Walker19'
    const saved = game.holder
    const jacket = [0x308874,0xd17566,0x4886a3][p.theme] ?? 0x308874
    const skin = 0xffce9e, hair = 0x56392e, shoe = 0x693e2f, cream = 0xfff0d4
    const eyes = [], arms = [], legs = [], head = game.group(base)
    const {egg:e,box:b,cyl:c} = game
    try {
      game.holder = base
      e(0x374e66,0,.72,0,.72,.46,.56)
      e(jacket,0,1.05,0,.85,.88,.63)
      e(cream,0,1.38,0,.69,.25,.57)
      // Satchel with contrasting flap, clasp and straps.
      b(0xa65d34,0,1.04,-.34,.65,.62,.27,.1)
      b(0xefad51,0,1.16,-.445,.68,.32,.12,.06)
      b(cream,0,1.06,-.518,.11,.12,.045,.018)
      e(0xefad51,0,1.21,.283,.14,.16,.11)
      for(const sign of [-1,1]){
        game.holder=base
        e(0xba673e,.237*sign,1.15,.193,.086,.54,.13,-.12*sign)
        const leg=game.group(base), arm=game.group(base)
        legs.push(leg);arms.push(arm)
        leg.position.set(sign*.186,.68,0)
        arm.position.set(sign*.394,1.31,0)
        arm.rotation.z=.17*sign
        game.holder=leg
        c(0x374e66,0,-.19,0,.287,.42)
        c(cream,0,-.45,0,.24,.12)
        e(shoe,0,-.565,.055,.31,.27,.43)
        e(cream,0,-.635,.06,.32,.11,.44)
        game.holder=arm
        e(jacket,0,-.176,0,.251,.54,.31)
        e(skin,0,-.46,.02,.219,.25,.231)
      }
      game.holder=head
      head.position.y=1.81
      e(skin,0,0,.013,1.08,1.01,1.01)
      e(hair,0,.1,-.077,1.18,1.06,1.035)
      for(const sign of [-1,1]){
        e(skin,.505*sign,-.062,.04,.202,.234,.17)
        e(hair,.461*sign,.098,.23,.166,.48,.24,.25*sign)
        eyes.push(e(0x392832,.197*sign,-.018,.486,.088,.15,.068))
        e(0xef9484,.306*sign,-.137,.4,.142,.078,.085)
      }
      e(0x994833,0,-.164,.491,.112,.046,.026)
      for(let i=-1;i<=1;i++)e(hair,i*.242,.305,.372,.39,.318,.244,.49)
      // Soft beret with a stitched leaf.
      e(jacket,0,.474,-.052,1.27,.52,1.21,-.08)
      e(cream,0,.344,-.041,1.2,.132,1.135,-.08)
      e(jacket,-.059,.723,-.022,.143,.131,.142)
      e(0xffc64e,.336,.473,.455,.195,.104,.07,.52)
      e(0x99cd68,.424,.557,.39,.091,.186,.09,-.54)
    } finally { game.holder = saved }
    puppet = {base,head,eyes,arms,legs,phase:0,pace:0}
  }
  game.avatarTick19 = dt => {
    if (!puppet) return
    const a=puppet, t=game.clock
    const walk=game.walk && game.action!=='nap'
    a.pace+=((walk?1:0)-a.pace)*(1-Math.exp(-16*dt))
    a.phase+=dt*(walk?13:5)
    const swing=Math.sin(a.phase)*a.pace
    for (let i=0;i<2;i++) {
      const side=i?1:-1
      a.legs[i].rotation.x=.57*swing*side
      a.arms[i].rotation.x=-.54*swing*side-.07
      a.eyes[i].scale.y=t%4.3<.126?.022:.15
    }
    a.base.rotation.z=.035*swing
    a.head.rotation.y=(1-a.pace)*Math.sin(t*.97)*.196
    a.head.rotation.x=-.095+.04*Math.sin(t*2.5)
    if(game.outfit19)game.outfit19.visible=false
  }
}
