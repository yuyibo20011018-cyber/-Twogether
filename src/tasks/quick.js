export function registerTasksQuick(game) {
  function quick13(id, manual = id==='fish') {
    if (game.E13.running) game.stop13();
    game.E13.queue.unshift({
      id, instant10:true,
      manual, seconds: manual ? 60 : game.job13(id).seconds
    });
    game.persist13();
    game.startTasks13();
  }
  Object.assign(game, {
    quick13
  });
}
