export function registerTasksQuick(game) {
  function quick13(id) {
    if (game.E13.running) game.stop13();
    game.E13.queue.unshift({
      id,
      seconds: game.job13(id).seconds
    });
    game.persist13();
    game.startTasks13();
  }
  Object.assign(game, {
    quick13
  });
}
