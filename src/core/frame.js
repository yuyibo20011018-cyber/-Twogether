export function registerCoreFrame(game) {
  function tick(time) {
    if (document.hidden) return requestAnimationFrame(tick);
    const cap=game.opts.fps
    if(cap&&!game.bench){
      const interval=1000/cap
      if(game.nextFrame>time+.7&&game.nextFrame-time<=interval+1)return requestAnimationFrame(tick)
      game.nextFrame=Math.max(time-interval,game.nextFrame||time)+interval
      if(game.nextFrame<=time)game.nextFrame=time+interval
    }else game.nextFrame=0
    if (game.bench && game.dialog.open) game.finishBench("请关闭弹窗后重新测试。");
    let dt = Math.min(.33, (time - game.last) / 1000);
    game.last = time;game.dt8=dt;
    if (game.dialog.open || game.playing9 && game.paused9 || game.E13.paused || game.trophyOpen21) dt = 0;
    if(game.compareOpen20){game.resetTiming();return requestAnimationFrame(tick)}
    // Resizing a WebGL canvas clears it. Apply the new size immediately before
    // drawing, never between presenting a frame and the browser's composite.
    if(game.resizeNext22){game.resizeNext22=false;game.resize()}
    game.clock += dt;
    game.smart16.tick(dt);
    if (game.dialog.open) { game.resetTiming(); return requestAnimationFrame(tick); }
    if(game.marinaFrame11(dt)){game.sample(time);return requestAnimationFrame(tick)}
    game.advance9(dt);
    if (!game.E13.running) game.tourTick10(dt);
    let p = game.cat.position,
      k = game.dining10 || game.dialog.open || game.pcKeys.open || !game.$('#planner13').hidden || game.auto10 || game.walk10 || game.playing9 ? {} : game.keys,
      dx = +(k.d || k.arrowright || 0) - (k.a || k.arrowleft || 0),
      dz = +(k.s || k.arrowdown || 0) - (k.w || k.arrowup || 0),
      step = Math.min(.27, dt) * (game.level === 4 ? game.clock < game.rideUntil12 ? 13 : 8 : 5);
    game.walk = false;
    if(!dx&&!dz)game.heldHeading=null;else if(game.heldHeading==null)game.heldHeading=game.heading22()
    if (dt && !game.E13.running && (dx || dz)) {
    if(game.level===4&&game.zoom>2.05)game.resetView()
    step = Math.min(step*game.opts.speed, .32);
    if(game.opts.reverse)dz=-dz
    const tank=game.opts.direction===2&&!game.walkEye22
    if(tank)game.cat.rotation.y-=dx*2.8*dt
    game.wake();
    let a = tank?game.cat.rotation.y+(dz>0?Math.PI:0):Math.atan2(dx, dz) + (game.walkEye22?game.heading22():game.opts.direction?0:game.heldHeading),
      sx = tank&&!dz?0:Math.sin(a),
      sz = tank&&!dz?0:Math.cos(a),
      x = p.x + step * sx,
      z = p.z + step * sz;
    if (game.free(x, p.z) && game.free(x + sx * .34, p.z)) p.x = x;
    if (game.free(p.x, z) && game.free(p.x, z + sz * .34)) p.z = z;
    if(!tank)game.cat.rotation.y = a;
    game.walk = !tank||!!dz;
  } else if (dt && game.moving.length) {
      while (game.moving.length > 1 && Math.hypot(game.moving[0][0] - p.x, game.moving[0][1] - p.z) < step) {
        let [a, b] = game.moving.shift();
        step -= Math.hypot(a - p.x, b - p.z);
        p.x = a;
        p.z = b;
      }
      let [x, z] = game.moving[0],
        a = Math.atan2(x - p.x, z - p.z);
      if (Math.hypot(x - p.x, z - p.z) <= step) {
        p.x = x;
        p.z = z;
        game.moving.shift();
      } else {
        p.x += Math.sin(a) * step;
        p.z += Math.cos(a) * step;
      }
      game.cat.rotation.y = a;
      game.walk = true;
      game.idle = game.clock;
    } else if (game.done && dt) {
      let f = game.done;
      game.done = null;
      game.action = '';
      f();
    }
    game.crossDoor();
    game.trail17(dt);
    game.smartLife16(dt);
    game.smartArt16(dt);
    if (game.action && game.clock > game.end && game.action !== 'play') game.wake();
    if (!game.E13.running && !game.auto10 && !game.playing9 && game.level === 1 && !game.helpingActive() && !game.moving.length && !game.done && !game.stepNo && !game.action && !game.walk && game.clock - game.idle > 7 && game.clock > game.nextAuto && (game.data.water <= 35 || (game.smart16.state.food > 0 && game.data.food <= 35))) {
      game.nextAuto = game.clock + 15;
      let water = game.data.water <= 35 && (game.smart16.state.food === 0 || game.data.food > 35 || game.data.water <= game.data.food);
      game.move(-4.83, water ? -.77 : .66);
      game.speak(water ? '口渴啦，去电视下喝水。' : '闻到猫粮的香味啦。');
    }
    if (game.level < 4 && !game.E13.running && !game.auto10 && !game.playing9 && !game.moving.length && !game.stepNo && !game.helpingActive() && game.clock - game.idle > 25 && !game.action && !game.dialog.open) {
      if (game.clock - game.idle >= 300) game.nap(false);else if (Math.sin(game.clock * 1.3) > .997) {
        let rest = game.idle;
        game.move(p.x + game.rand() * 4 - 2, p.z + game.rand() * 4 - 2);
        game.idle = rest;
      }
    }
    let napTime = game.updateLionPose(p, dt);
    if(game.level===4&&!napTime)p.y+=game.bridgeRise12(p.x,p.z)
    game.familyTick(p);
    game.affection17(dt);
    game.companions14(dt);
    game.activityTick13(dt);
    if (game.E13.paused && game.E13.props?.id === 'pier19') game.E13.props.play(game.E13.elapsed);
    game.poseTick13();
    if(game.mischiefActive20)game.tickMischief20(dt)
    if (game.petObj10) {
      game.petObj10.position.copy(p);
      game.petObj10.rotation.y = game.cat.rotation.y;
      game.petObj10.getObjectByName('Curl').rotation.y = .46 * Math.sin(game.clock * 5);
      for (let i = 0; i < 4; i++) game.petObj10.getObjectByName('Shin' + i).rotation.x = game.walk ? .47 * Math.sin(game.clock * 13 + (i === 0 || i === 3 ? 0 : Math.PI)) : 0;
    }
    if (game.prop) {
      game.prop.position.lerp(game.v(p.x + .97, 1.37 + .18 * Math.sin(game.clock * 3), p.z - .23), .18);
      game.prop.rotation.y += dt * 2;
    }
    game.driveTick9(dt)
    game.evening10(dt)
    if(!game.firstFrame)game.encounterTick10(dt)
    let active = game.level;
    if (game.lastFloorHD !== active) {
      game.lastFloorHD = active;
      [...game.$('#floors').children].forEach((b, i) => b.className = i === (active === 4 ? 4 : 3 - active) ? 'on' : '');
    }
    game.locate();
    game.pairFrame(dt);
    game.avatarTick19(dt)
    game.follow8(dt)
    const ratio = game.updateCamera(p, dt);
    game.viewCam22=null;
    game.portraitFrame9?.(dt)
    let stage = game.E13.props;
    if (game.dinnerFrame10(dt)) {
      game.sample(time)
      return requestAnimationFrame(tick)
    } else if (stage?.type === "fish" && stage.trophyOpen21) {
      game.fishPortrait22(stage,ratio);
    } else if (stage?.room) {
      let h = Math.max(stage.span, stage.span * 1.08 / ratio),
        w = h * ratio;
      Object.assign(game.cam, {
        left: -w / 2,
        right: w / 2,
        top: h / 2,
        bottom: -h / 2
      });
      game.cam.position.set(2.6, 4.55, 10);
      game.cam.lookAt(game.v(0, 1.36, 0));
      game.cam.updateProjectionMatrix();
      for (let sign of Object.values(game.signs17)) sign.hidden = true;
      game.r.render(stage.room, game.cam);
    } else {
      game.renderLens22(stage, ratio, dt, time);
    }
    if (game.firstFrame) {
      game.firstFrame = false;
      lionDone();
      game.afterStart9?.()
    }
    game.drawMap16();game.weatherFrame();
    game.sample(time);
    game.map15();
    game.drawDoors();
    if(game.profile19)game.hud19();else game.dayViewTick()
    game.activitiesTick20()
    if ((game.level < 5 || game.level === 7) && !game.mini10 && !game.hideLabels && !game.E13.running) game.labels();
    let b = game.$('#say');
    if (b.hidden !== game.clock > game.until) b.hidden = game.clock > game.until;
    if (!b.hidden) {
      const q = p.clone();
      q.y += napTime ? .74 : 1.24;
      q.project(game.viewCam22||game.cam);
      if(game.walkEye22){q.x=0;q.y=.36}
      b.style.left = game.T.MathUtils.clamp((q.x + 1) * innerWidth / 2, b.offsetWidth / 2 + 6, innerWidth - b.offsetWidth / 2 - 6) + 'px';
      b.style.top = Math.max(innerWidth < 661 && innerHeight > 570 ? 214 : 83, (1 - q.y) * innerHeight / 2) + 'px';
    }
    requestAnimationFrame(tick);
  }
  Object.assign(game, {
    tick
  });
  return function initialize() {
    game.firstFrame = true;
  };
}
