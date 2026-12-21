export function registerFishingBank21(game) {
  // These are waypoints for navigation, not a whitelist of places to fish.
  const banks = game.banks21 = [
    ['柳堤浅湾', 0, 4, -60],
    ['湖边栈道', 0, 3.75, -10],
    ['石拱桥', 2, 13, -44],
    ['李公堤', 1, 24, -40],
    ['湖心亭', 2, 50, -67],
    ['听潮埠', 1, 77, -33],
    ['南岸步道', 0, 52, -4],
    ['望湖角', 2, 117, -65]
  ].map(([name, spot, x, z]) => ({name, spot, x, z}))

  function district(x, z) {
    if (x < 5 && Math.abs(z+46) <= 5) return banks[2]
    if (x < 5) return z < -38 ? banks[0] : banks[1]
    if (x < 21 && z < -38) return banks[2]
    if (x >= 88 && z <= -28) return banks[7]
    if (x >= 45 && x <= 55 && z < -49) return banks[4]
    if (z < -38) return banks[3]
    return z < -5 ? banks[5] : banks[6]
  }

  // Project the whole casting lane (including both side throws) into the
  // lake. Testing only !free() would mistake trees, walls and shops for water.
  const directions = [[1,0], [0,-1], [0,1], [-1,0]]
  // A headland or bridge abutment may require an oblique cast. Prefer the
  // perpendicular line whenever all three lanes fit.
  for (const [x,z] of directions.slice()) for (const s of [-1,1]) {
    directions.push([(2*x-s*z)/Math.sqrt(5), (2*z+s*x)/Math.sqrt(5)])
  }
  function clearLane(x, z, dx, dz) {
    const a = x + 3.36 * dx, b = z + 3.36 * dz
    const w = Math.abs(dx)*1.44 + Math.abs(dz)*1.06
    const d = Math.abs(dz)*1.44 + Math.abs(dx)*1.06
    if (a - w <= 5) return false
    // Include the broken shelf around each main rock in all three lanes.
    // The angler can still cast obliquely into a channel between two reefs.
    if (a > 90 && b < -40 && game.reefs23) {
      for (const [rx, rz, r] of game.reefs23) {
        if (Math.abs(a-rx) <= w + 1.56*r && Math.abs(b-rz) <= d + 1.32*r) return false
      }
    }
    // Mooring platform, dinghy and SUP beside the western boardwalk.
    if (a - w <= 13.5 && b + d >= -23.4 && b - d <= -14.6 && a + w >= 7.8) return false
    if (a - w <= 7.66 && b + d >= -21.12 && b - d <= -16.6) return false
    for (const [left, right, south, north] of game.quays12) {
      if (a + w >= left && a - w <= right && b + d >= north && b - d <= south) return false
    }
    return true
  }
  game.bank21 = (x = game.cat.position.x, z = game.cat.position.z) => {
    if (game.level !== 4 || !Number.isFinite(x) || !Number.isFinite(z) || x < 3 || !game.free(x,z)) return null
    for (const [dx, dz] of directions) {
      if (!clearLane(x,z,dx,dz)) continue
      const {name, spot} = district(x,z)
      // Extend the cast where the terrain allows it. Check every half metre
      // along all three lanes, so a long throw cannot skip an intervening dock.
      const rise = game.bridgeRise12(x,z)
      let reach22 = 0
      for (let d=.5; d<=3+Math.floor(rise*2); d+=.5) {
        if (!clearLane(x+d*dx,z+d*dz,dx,dz)) break
        reach22=d
      }
      return {name, spot, x, z, dx, dz, reach22, angle:Math.atan2(dz, dx), rise}
    }
    return null
  }

  // Keep one manual destination out of the persistent task queue. quick13
  // dispatches synchronously; the walk callback closes over this destination.
  let requested
  game.castHere21 = (bank = game.bank21()) => {
    if (!bank || game.playing9 || game.E13.running || game.tourCode19 || game.mischiefActive20) return false
    const here = game.bank21()
    const target = here && here.x === bank.x && here.z === bank.z ? here :
      banks.find(b => b.x === bank.x && b.z === bank.z)
    if (!target) return false
    if (game.dialog.open) game.dialog.close()
    requested = target
    try {
      game.quick13('fish', true)
      return game.E13.running
    } finally {
      requested = null
    }
  }

  game.startBank21 = start => {
    if (!requested) return false
    const {x,z} = requested
    const arrived = () => {
      const bank = game.bank21()
      if (!bank || Math.hypot(bank.x-x, bank.z-z) > .8) {
        game.stop13()
        game.speak('这里不好下竿，再沿湖走几步吧。')
        return
      }
      game.wake()
      const {rot,tilt,zoom,manualView} = game, yaw = game.cat.rotation.y
      game.data.spot10 = bank.spot
      game.save()
      game.currentBank21 = bank
      try { start() } finally { game.currentBank21 = null }
      const p = game.E13.props, reset = p.reset
      p.bank21 = bank
      p.reset = () => {
        reset?.()
        Object.assign(game,{rot,tilt,zoom,manualView})
        game.cat.rotation.y = yaw
      }
      // Set the hook, fishing line and landing marker even before the first tick.
      game.fishTick13(p)
    }
    if (game.level === 4 && game.cat.position.x === x && game.cat.position.z === z) arrived()
    else game.toOutside13(x,z,arrived)
    return true
  }

  // Local +X is down the line and local +Z is the angler's right.
  // The camera, reel and line all use the same bank-to-world transform.
  game.bankView21 = p => {
    const bank = p?.bank21
    if (!bank || (!bank.angle && !bank.rise)) return
    const {x,z,dx,dz,angle,rise} = bank
    const rig = p.bankRig21 ??= new game.T.Group()
    rig.rotation.y = -angle
    rig.position.set(x - dx*x + dz*z, 0, z - dz*x - dx*z)
    const actor = game.petObj10 || game.cat, y = actor.position.y
    const objects = [actor, ...p.remove].filter(o => o.parent)
    const parents = objects.map(o => o.parent)
    actor.position.y = y + rise
    game.world.add(rig)
    for (const o of objects) rig.add(o)
    return () => {
      actor.position.y = y
      objects.forEach((o, i) => parents[i].add(o))
      rig.removeFromParent()
    }
  }
}
