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
    try {
      Object.assign(game.data, JSON.parse(localStorage.lionFamily8 || localStorage.lionGarden));
    } catch {}
    game.save = () => {
      try {
        localStorage.lionFamily8 = JSON.stringify(game.data);
        return true;
      } catch { return false; }
    };
    game.smart16.restore(game.data.smart16);
    game.data.smart16 = game.smart16.state;
  };
}
