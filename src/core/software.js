export function registerCoreSoftware(game) {
  function software() {
    const domElement = document.createElement('canvas'),
      ctx = domElement.getContext('2d'),
      shadow = new Float32Array(1024 * 1024),
      M = new game.T.Matrix4(),
      inst = new game.T.Matrix4(),
      color = new game.T.Color(),
      D = game.v(-.408, .816, .408);
    let lastWorld, lastRevision,
      baked = new Float32Array(shadow.length),
      pixels,
      depth,
      buf,
      w,
      h,
      sz = 0,
      A = new Float32Array(80000),
      idx,
      light = false;
    function setSize(W, H) {
      staticHD = null;
      let k = Math.min(1, [820, 960, 1280][game.tier] / W, [640, 720, 960][game.tier] / H);
      w = domElement.width = Math.round(W * k);
      h = domElement.height = Math.round(H * k);
      domElement.style.width = W + 'px';
      domElement.style.height = H + 'px';
      pixels = ctx.createImageData(w, h);
      buf = new Uint32Array(pixels.data.buffer);
      depth = new Float32Array(w * h);
    }
    let cam, tier, lake15=false, offsetX=0, offsetZ=0
    // In the lake district snap the software shadow pass to a moving tile.
    // Previously only the first 40 units around the house received shadows.
    function inkEdges15(){
      const delta=.54/(cam.far-cam.near)
      for(let i=w+1;i<buf.length-w-1;i++){
        const z=depth[i]
        if(z-Math.min(depth[i-1],depth[i+1],depth[i-w],depth[i+w])<delta)continue
        const c=buf[i]
        buf[i]=0xff000000|((c&255)*.66+13)|(((c>>8&255)*.68+15)<<8)|(((c>>16&255)*.68+21)<<16)
      }
    }
    function e0(mat, v, i) {
      let a = mat.elements;
      return v[i] * a[12] + v[i + 4] * a[13] + v[i + 8] * a[14] + v[i + 12];
    }
    function draw(g, mat, c, view) {
      if (!light) {
        let x = e0(mat, view, 0),
          y = e0(mat, view, 1);
        if (!g.boundingSphere) g.computeBoundingSphere();
        let radius = g.boundingSphere.radius * mat.getMaxScaleOnAxis();
        if (Math.abs(x) > 1 + 2 * radius / (cam.right - cam.left) || Math.abs(y) > 1 + 2 * radius / (cam.top - cam.bottom)) return;
      }
      let pos = g.attributes.position.array,
        nor = g.attributes.normal.array,
        e = mat.elements,
        count = pos.length / 3;
      if (count * 7 > A.length) A = new Float32Array(count * 7);
      let a = 1 / (e[0] ** 2 + e[1] ** 2 + e[2] ** 2),
        b = 1 / (e[4] ** 2 + e[5] ** 2 + e[6] ** 2),
        d = 1 / (e[8] ** 2 + e[9] ** 2 + e[10] ** 2);
      for (let i = 0, j = 0; i < pos.length; i += 3, j += 7) {
        let u = pos[i],
          v = pos[i + 1],
          t = pos[i + 2],
          x = e[0] * u + e[4] * v + e[8] * t + e[12],
          y = e[1] * u + e[5] * v + e[9] * t + e[13],
          z = e[2] * u + e[6] * v + e[10] * t + e[14];
        let sx = 0,
          sy = 0;
        if (tier > 0) {
          sx = (x-offsetX + .5 * y) * 25 + 466;
          sy = (z-offsetZ - .5 * y) * 25 + 466;
        }
        if (light) {
          A[j] = sx;
          A[j + 1] = sy;
          A[j + 2] = y;
          continue;
        }
        A[j] = (1 + view[0] * x + view[4] * y + view[8] * z + view[12]) * w * .5;
        A[j + 1] = (1 - view[1] * x - view[5] * y - view[9] * z - view[13]) * h * .5;
        A[j + 2] = -(view[2] * x + view[6] * y + view[10] * z + view[14]);
        u = nor[i] * a;
        v = nor[i + 1] * b;
        t = nor[i + 2] * d;
        let X = e[0] * u + e[4] * v + e[8] * t,
          Y = e[1] * u + e[5] * v + e[9] * t,
          Z = e[2] * u + e[6] * v + e[10] * t,
          len = Math.sqrt(X * X + Y * Y + Z * Z) || 1;
        A[j + 3] = Math.max(0, (D.x * X + D.y * Y + D.z * Z) / len);
        A[j + 4] = sx;
        A[j + 5] = sy;
        A[j + 6] = y;
      }
      let ix = g.index?.array,
        N = ix ? ix.length : count,
        W = light ? 1024 : w,
        H = light ? 1024 : h,
        B = light ? shadow : depth;
      let R = c.r * 255,
        G = c.g * 255,
        F = c.b * 255;
      for (let n = 0; n < N; n += 3) {
        let i = 7 * (ix ? ix[n] : n),
          j = ix ? 7 * ix[n + 1] : i + 7,
          k = ix ? 7 * ix[n + 2] : i + 14,
          x = A[i],
          y = A[i + 1],
          xx = A[j],
          yy = A[j + 1],
          xxx = A[k],
          yyy = A[k + 1],
          dx = xx - x,
          dy = yy - y,
          ex = xxx - x,
          ey = yyy - y,
          area = dx * ey - dy * ex;
        if (area >= -.001) continue;
        let x0 = Math.max(0, Math.ceil(Math.min(x, xx, xxx))),
          x1 = Math.min(W - 1, Math.max(x, xx, xxx) | 0),
          y0 = Math.max(0, Math.ceil(Math.min(y, yy, yyy))),
          y1 = Math.min(H - 1, Math.max(y, yy, yyy) | 0);
        if (x0 > x1 || y0 > y1) continue;
        dx /= area;
        dy /= area;
        ex /= area;
        ey /= area;
        for (let Y = y0; Y <= y1; Y++) {
          let u = (x0 - x) * ey - (Y - y) * ex,
            t = (Y - y) * dx - (x0 - x) * dy;
          for (let X = x0, l = Y * W + X; X <= x1; X++, l++, u += ey, t -= dy) {
            let p = 1 - u - t;
            if (u < -.00001 || t < -.00001 || p < -.00001) continue;
            let z = p * A[i + 2] + u * A[j + 2] + t * A[k + 2];
            if (B[l] >= z) continue;
            B[l] = z;
            if (light) continue;
            let q = p * A[i + 3] + u * A[j + 3] + t * A[k + 3];
            if (tier > 0 && sz > 120) {
              let sx = Math.round(p * A[i + 4] + u * A[j + 4] + t * A[k + 4]),
                sy = Math.round(p * A[i + 5] + u * A[j + 5] + t * A[k + 5]),
                h0 = p * A[i + 6] + u * A[j + 6] + t * A[k + 6];
              if (sx >= 0 && sx < 1024 && sy >= 0 && sy < 1024 && shadow[sy * 1024 + sx] > h0 + .047) q *= .12;
            }
            let f = lake15 ? .713+.24*Math.min(1,q*2.6)+.168*Math.min(1,Math.max(0,(q-.54)*6)) : .727 + .406 * q;
            buf[l] = 0xff000000 | Math.min(255, F * (f - .051)) << 16 | Math.min(255, G * (f - .018)) << 8 | Math.min(255, R * f);
          }
        }
      }
    }
    // Cache only immobile, opaque batches in the basic software path.
    let staticHD = null,
      prevKeyHD = '';
    function render(s, camera) {
      tier = game.tier;
      cam = camera;
      lake15=s===game.scene&&game.level===4&&game.cat.position.x>5&&cam.top<11
      const tx=lake15?Math.round(game.cat.position.x/10)*10:0,tz=lake15?Math.round(game.cat.position.z/10)*10:0
      if(tx!==offsetX||tz!==offsetZ){offsetX=tx;offsetZ=tz;lastWorld=null}
      sz = w;
      cam.updateMatrixWorld();
      s.updateMatrixWorld();
      let view = new game.T.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).elements;
      depth.fill(-1e6);
      buf.fill(s.background ? (game.level===7&&game.shop7==='cottage19'?(game.night?0xff543628:0xffdcf3ff):0xffcee7ef) : 0);
      function pass(o) {
        if (!o.isMesh || light && !o.castShadow) return;
        if (o.isInstancedMesh) {
          for (let i = 0; i < o.count; i++) {
            o.getMatrixAt(i, inst);
            if (o.instanceColor) o.getColorAt(i, color);else color.copy(o.material.color);
            draw(o.geometry, M.multiplyMatrices(o.matrixWorld, inst), color.convertLinearToSRGB(), view);
          }
        } else draw(o.geometry, o.matrixWorld, color.copy(o.material.color).convertLinearToSRGB(), view);
      }
      if (w > 120 && tier > 0 && game.world) {
        light = true;
        if (lastWorld !== game.world || lastRevision !== game.regionRevision) {
          lastRevision = game.regionRevision;
          shadow.fill(-100);
          game.world.traverseVisible(o => {
            if (!o.isMesh) return;
            let a = o;
            while (a && a !== game.world) {
              if (game.people.includes(a)) return;
              a = a.parent;
            }
            pass(o);
          });
          baked.set(shadow);
          lastWorld = game.world;
        }
        shadow.set(baked);
        game.cat.traverseVisible(pass);
        game.people.forEach(o => {
          if (o.parent === game.world) o.traverseVisible(pass);
        });
        light = false;
      }
      if (tier === 0 && s === game.scene && game.level >= 0 && game.level <= 3 && game.world && w > 120 && game.world.visible) {
        const keyHD = [w, h, buf[0], ...view.map(x => Math.round(x * 1e6)), ...game.world.matrixWorld.elements].join(',');
        if (prevKeyHD !== keyHD) {
          prevKeyHD = keyHD;
          s.traverseVisible(pass);
        } else {
          if (!staticHD || staticHD.world !== game.world || staticHD.key !== keyHD) {
            const fixed = new Set();
            for (const o of game.world.children) if (o.isInstancedMesh && o.visible && o.material === game.neutral) {
              fixed.add(o);
              pass(o);
            }
            staticHD = {
              world: game.world,
              key: keyHD,
              fixed,
              rgba: buf.slice(),
              z: depth.slice()
            };
          } else {
            buf.set(staticHD.rgba);
            depth.set(staticHD.z);
          }
          s.traverseVisible(o => {
            if (o.isMesh && !staticHD.fixed.has(o)) pass(o);
          });
        }
      } else {
        staticHD = null;
        s.traverseVisible(pass);
      }
      if(s===game.scene&&game.level===4)game.inkPixels(buf,depth,w,h)
      if(lake15)inkEdges15()
      ctx.putImageData(pixels, 0, 0);
      if (s === game.scene && w > 120 && game.level !== 7 && game.phase !== 1) {
        ctx.save();
        ctx.fillStyle = ['#ffb59324', '', '#e6a76b26', '#101b5487'][game.phase];
        ctx.fillRect(0, 0, w, h);
        ctx.globalCompositeOperation = 'screen';
        for (let [x, y, z, power] of game.lamps) {
          let p = game.v(x, y, z).project(cam),
            u = (1 + p.x) * w * .5,
            q = (1 - p.y) * h * .5,
            r = 3.54 * w / (cam.right - cam.left) * power;
          let g = ctx.createRadialGradient(u, q, 0, u, q, r);
          g.addColorStop(0, game.night ? '#ffbb523e' : '#ffba515a');
          g.addColorStop(.51, '#ff9f3b1e');
          g.addColorStop(1, '#ff902000');
          ctx.fillStyle = g;
          ctx.fillRect(u - r, q - r, 2 * r, 2 * r);
        }
        ctx.restore();
      }
    }
    return {
      domElement,
      setSize,
      render,
      setPixelRatio() {},
      shadowMap: {}
    };
  }
  Object.assign(game, {
    software
  });
}
