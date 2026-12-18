export function registerStateSave(game) {
  return function initialize() {
    game.day = () => new Date().toLocaleDateString('sv-SE');
    game.speech = window.LionSpeech;
    game.data = {
      name: 'Lion',
      address: '',
      food: 82,
      water: 75,
      mood: 95,
      litter: 1,
      skin: 0,
      bed: 0,
      gifts: [],
      tree: [],
      last: '',
      time: 0,
      sound: true
    };
    const profile = game.profile19
    const store = game.store19
    const playerName = profile && (profile.pet ? profile.cat : profile.name)
    try {
      const raw = store.lionFamily8 || (!profile && store.lionGarden)
      if (raw) {
        const saved = JSON.parse(raw)
        if (saved && typeof saved === 'object' && !Array.isArray(saved)) {
          delete saved.__proto__
          Object.assign(game.data, saved)
        }
      }
    } catch {}
    if (profile) game.data.name = playerName
    game.save = () => {
      try {
        if (game.profileError19) return false
        if (profile) game.data.name = playerName
        store.lionFamily8 = JSON.stringify(game.data);
        return true;
      } catch { return false; }
    };
    game.smart16.restore(game.data.smart16);
    game.data.smart16 = game.smart16.state;
  };
}
