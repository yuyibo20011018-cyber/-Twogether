export function registerProfile19(game) {
  // Bind once for the lifetime of this 3D session. Changing the URL or the
  // editor's active home must never redirect an in-flight save.
  const hash = typeof location === 'undefined' ? '' : location.hash
  game.profile19 = null
  game.profileError19 = ''
  game.updateProfile19 = () => false
  // A visit never loads the owner's private state, even on the same device.
  if (/^#(?:soft-)?tour19-/.test(hash)) {
    try {
      const code=hash.replace(/^#(?:soft-)?tour19-/,'')
      const invitation=letters18().read(code)
      if(invitation.kind!=='invite')throw Error()
      game.tourCode19=code
      game.profile19={...invitation.home,inbox:[],friends:[]}
      game.store19={getItem(k){return this[k]??null},setItem(k,v){this[k]=String(v)}}
      game.updateProfile19=patch=>{Object.assign(game.profile19,patch);return true}
    }catch{game.profileError19='邀请已损坏，请重新打开。'}
    return
  }
  if (!/^#(?:soft-)?world/i.test(hash)) {
    try { game.store19 = typeof localStorage === 'undefined' ? null : localStorage }
    catch { game.store19 = null }
    return
  }

  const key = 'twogether.homes.v1'
  const id = /^#(?:soft-)?world-([a-f0-9]{32})(?:~fish20-F20_[a-zA-Z0-9_-]{12,300})?$/.exec(hash)?.[1]
  const prefix = 'twogether.world.v1.' + id + '.'
  const seen = new Map()
  let api, snapshot, locked = false
  function lock() {
    if (locked) return
    locked = true
    game.profileError19 = '小家已在另一页更新或无法读取。请刷新后继续，当前页已暂停保存。'
    game.speak?.(game.profileError19, 6)
  }
  function readHome() {
    const raw = localStorage.getItem(key)
    const db = JSON.parse(raw)
    const matches = db.homes.filter(h => h?.id === id)
    if (matches.length !== 1) throw Error('小家不存在或编号重复')
    const record = matches[0]
    const stamp = api.invite(record)
    const home = api.read(stamp).home
    if (!Array.isArray(record.inbox) || record.inbox.length > 200 ||
        !Array.isArray(record.friends) || record.friends.length > 60) throw Error('无效的小家档案')
    home.inbox = []
    for (const mail of record.inbox.slice().reverse()) home.inbox = api.accept(home, mail)
    home.friends = record.friends.map(c => {
      if (api.read(c).kind !== 'invite') throw Error('无效的收藏')
      return c
    })
    return {raw, db, record, stamp, home}
  }

  function read(k) {
    if (locked || !game.profile19) return null
    const value = localStorage.getItem(prefix + k)
    if (!seen.has(k)) seen.set(k, value)
    return value
  }
  function write(k, v) {
    if (locked || !game.profile19) throw Error('小家不可写')
    const current = read(k)
    if (current !== seen.get(k)) {
      lock()
      throw Error(game.profileError19)
    }
    localStorage.setItem(prefix + k, String(v))
    seen.set(k, String(v))
  }
  game.store19 = {
    getItem: read, setItem: write,
    get lionTasks13() { return read('lionTasks13') },
    set lionTasks13(v) { write('lionTasks13', v) },
    get lionFamily8() { return read('lionFamily8') },
    set lionFamily8(v) { write('lionFamily8', v) }
  }
  if (id) {
    try {
      api = letters18()
      const {stamp, home} = readHome()
      snapshot = stamp
      game.profile19 = home
    } catch {}
  }
  if (!game.profile19) {
    game.profileError19 = '找不到这间小家，请回到首页重新选择。'
    return
  }

  game.updateProfile19 = patch => {
    if (locked || !patch || typeof patch !== 'object' || Array.isArray(patch)) return false
    const keys = Object.keys(patch)
    if (!keys.length || keys.some(k => k !== 'night' && k !== 'theme')) return false
    if (keys.includes('night') && typeof patch.night !== 'boolean') return false
    if (keys.includes('theme') && ![0,1,2].includes(patch.theme)) return false
    try {
      // Merge only our two settings into the latest copy, keeping incoming
      // letters, other rooms, unknown future fields and the active ID intact.
      const {raw, db, record, stamp, home} = readHome()
      if (stamp !== snapshot || localStorage.getItem(key) !== raw) { lock(); return false }
      Object.assign(record, patch)
      const next = api.invite(record)
      localStorage.setItem(key, JSON.stringify(db))
      snapshot = next
      Object.assign(game.profile19, home, patch)
      return true
    } catch { return false }
  }
  if (typeof window !== 'undefined') window.addEventListener?.('storage', e => {
    if (e.key === null || e.key?.startsWith(prefix)) return lock()
    if (e.key !== key || locked) return
    try {
      const {stamp, home} = readHome()
      if (snapshot !== stamp) return lock()
      Object.assign(game.profile19, home)
    } catch { lock() }
  })
}
