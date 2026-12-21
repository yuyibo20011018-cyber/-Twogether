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
    // Perspective uses positive view depth and interpolates its reciprocal.
    // Keep a separate path so the overhead camera and its cache remain linear.
    let perspective=false, sunR, sunG, sunB, fogR, fogG, fogB, mist
    const half=game.v()
    let specular=new Float32Array(0)
    function gloss(nx,ny,nz,len){
      const reflection=Math.max(0,(nx*half.x+ny*half.y+nz*half.z)*len)
      const c=reflection**8
      return 43*c+101*c**6
    }
    const clip = new Float64Array(4*9), modelView = new game.T.Matrix4()
    const grain = new Float32Array(128*128)
    for (let i=0, seed=33; i<grain.length; i++) {
      seed = (Math.imul(1664525,seed)+1013904223)>>>0
      grain[i]=(seed/4294967296-.5)*.084
    }
    function perspectivePass(g,mat,c,material) {
      // The analytic water pass already fills the submerged base slab.
      const transform=mat.elements
      if(lake15&&cam.position.y>-.24&&game.softwareLake22&&g===game.cube&&transform[12]>=5&&transform[13]+.5*(Math.abs(transform[1])+Math.abs(transform[5])+Math.abs(transform[9]))<-.24)return
      const m=modelView.multiplyMatrices(cam.matrixWorldInverse,mat).elements
      if(!g.boundingSphere)g.computeBoundingSphere()
      const {center, radius}=g.boundingSphere, r=radius*mat.getMaxScaleOnAxis()
      const px=cam.projectionMatrix.elements[0], py=cam.projectionMatrix.elements[5]
      const cx=m[0]*center.x+m[4]*center.y+m[8]*center.z+m[12],
        cy=m[1]*center.x+m[5]*center.y+m[9]*center.z+m[13],
        cz=-m[2]*center.x-m[6]*center.y-m[10]*center.z-m[14]
      if(cz+r<cam.near || cz-r>cam.far ||
         Math.abs(cx)*px>cz+r*Math.sqrt(px*px+1) ||
         Math.abs(cy)*py>cz+r*Math.sqrt(py*py+1) ||
         r*py*h<(cz-r)*(tier ? .93 : 1.36))return
      const e=mat.elements, pos=g.attributes.position.array,
        nor=g.attributes.normal?.array, rgb=material.vertexColors&&g.attributes.color?.array,
        vertices=pos.length/3, ix=g.index?.array, N=ix?ix.length:vertices,
        a=1/(e[0]**2+e[1]**2+e[2]**2||1),
        b=1/(e[4]**2+e[5]**2+e[6]**2||1),
        d=1/(e[8]**2+e[9]**2+e[10]**2||1)
      const wet=material.userData?.wet22
      const metallic=material.metalness>.1
      const illuminated=material.isMeshBasicMaterial || material===game.glow20
      const coarse=cz-r>32
      const rough=!illuminated&&!coarse&&r>.35&&material.roughness>.63
      const side=material.side
      if (vertices*9>A.length) A=new Float32Array(vertices*9)
      const R=c.r*255*(illuminated?1:sunR), G=c.g*255*(illuminated?1:sunG), B=c.b*255*(illuminated?1:sunB)
      let cuts=false
      for(let i=0,j=0;i<pos.length;i+=3,j+=9) {
        const x=pos[i], y=pos[i+1], z=pos[i+2]
        const Z=-(m[2]*x+m[6]*y+m[10]*z+m[14])
        const vis=Z>=cam.near, inv=vis?1/Z:0
        if (!vis)cuts=true
        const X=(m[0]*x+m[4]*y+m[8]*z+m[12])*px
        const Y=(m[1]*x+m[5]*y+m[9]*z+m[13])*py
        A[j]=vis?(1+X*inv)*w*.5:X
        A[j+1]=vis?(1-Y*inv)*h*.5:Y
        A[j+2]=vis?inv:Z-cam.near
        let intensity=1, flash=0
        if(nor&&!illuminated){
          const u=nor[i]*a, v=nor[i+1]*b, t=nor[i+2]*d
          const nx=e[0]*u+e[4]*v+e[8]*t,ny=e[1]*u+e[5]*v+e[9]*t,nz=e[2]*u+e[6]*v+e[10]*t
          const len=1/(Math.sqrt(nx*nx+ny*ny+nz*nz)||1)
          const q=Math.max(0,(D.x*nx+D.y*ny+D.z*nz)*len)
          intensity=.69+.082*ny*len+.38*q
          if (wet||metallic)flash=gloss(nx,ny,nz,len)*(wet ? 1 : .64)
        }
        const f=mist*Math.max(0,Z), haze=r>26?0:f*f/(1+f*f)
        const sun=intensity*(1-haze)
        A[j+3]=(R*sun*(rgb?Math.sqrt(rgb[i]):1)+haze*fogR+flash)
        A[j+4]=(G*sun*(rgb?Math.sqrt(rgb[i+1]):1)+haze*fogG+flash)
        A[j+5]=(B*sun*(rgb?Math.sqrt(rgb[i+2]):1)+haze*fogB+flash)
        if(!coarse){
          const worldY=e[1]*x+e[5]*y+e[9]*z+e[13]
          A[j+6]=(e[0]*x+e[4]*y+e[8]*z+e[12]-offsetX+.5*worldY)*25+466
          A[j+7]=(e[2]*x+e[6]*y+e[10]*z+e[14]-offsetZ-.5*worldY)*25+466
          A[j+8]=worldY
        }
      }
      for(let n=0;n<N;n+=3){
        const i=9*(ix?ix[n]:n), j=ix?9*ix[n+1]:i+9, k=ix?9*ix[n+2]:i+18
        if(cuts&&(A[i+2]<=0||A[j+2]<=0||A[k+2]<=0)){
          if (A[i+2]<=0 && A[j+2]<=0 && A[k+2]<=0)continue
          // Clip in camera space before dividing by w. This keeps a quay
          // spanning both sides of the lens from flipping over the horizon.
          let q=0
          for(let b=0,prev=k;b<3;b++){
            const next=b===0?i:b===1?j:k
            const from=A[prev+2]>0, to=A[next+2]>0
            if(from!==to){
              const l=from?prev:next, r=from?next:prev
              const z=1/A[l+2], t=(-A[r+2])/(z-cam.near-A[r+2])
              clip[q]=(1+(A[r]+t*((A[l]*2/w-1)*z-A[r]))/cam.near)*w*.5
              clip[q+1]=(1-(A[r+1]+t*((1-A[l+1]*2/h)*z-A[r+1]))/cam.near)*h*.5
              clip[q+2]=1/cam.near
              for(let ch=3;ch<9;ch++)clip[q+ch]=A[r+ch]+t*(A[l+ch]-A[r+ch])
              q+=9
            }
            if(to){
              for(let ch=0;ch<9;ch++)clip[q+ch]=A[next+ch]
              q+=9
            }
            prev=next
          }
          if(q>=27)raster(clip,0,9,18,side,coarse,rough,illuminated)
          if(q===36)raster(clip,0,18,27,side,coarse,rough,illuminated)
        }else raster(A,i,j,k,side,coarse,rough,illuminated)
      }
    }
    function raster(V,i,j,k,side,coarse,rough,illuminated) {
      const x=V[i], y=V[i+1], xx=V[j], yy=V[j+1], xxx=V[k], yyy=V[k+1]
      let dx=xx-x, dy=yy-y, ex=xxx-x, ey=yyy-y
      const area=dx*ey-dy*ex
      if(side===2?Math.abs(area)<.003:side===1?area<.003:area>-.003)return
      const x0=Math.max(0,Math.ceil(Math.min(x,xx,xxx))), x1=Math.min(w-1,Math.floor(Math.max(x,xx,xxx))),
        y0=Math.max(0,Math.ceil(Math.min(y,yy,yyy))), y1=Math.min(h-1,Math.floor(Math.max(y,yy,yyy)))
      if(x0>x1||y0>y1)return
      dx/=area; dy/=area; ex/=area; ey/=area
      const zi=V[i+2],zj=V[j+2],zk=V[k+2]
      const shades=tier>0&&!coarse&&!illuminated
      for(let Y=y0;Y<=y1;Y++){
        let u=(x0-x)*ey-(Y-y)*ex,t=(Y-y)*dx-(x0-x)*dy
        for(let X=x0,l=Y*w+X;X<=x1;X++,l++,u+=ey,t-=dy){
          const p=1-u-t
          if(p<-.000001||u<-.000001||t<-.000001)continue
          const a=p*zi,b=u*zj,c=t*zk,z=a+b+c
          if(z<=depth[l]||z<1/cam.far)continue
          depth[l]=z
          let f=1/z
          if(shades||rough){
            const sx=(a*V[i+6]+b*V[j+6]+c*V[k+6])*f,
              sy=(a*V[i+7]+b*V[j+7]+c*V[k+7])*f,
              h0=(a*V[i+8]+b*V[j+8]+c*V[k+8])*f
            if(shades&&sx>=0&&sx<1024&&sy>=0&&sy<1024&&shadow[(sy|0)*1024+(sx|0)]>h0+.071)f*=.78
            if(rough&&z>.1)f*=1+grain[((sx*3)&127)+(((sy*3+h0*31)&127)<<7)]
          }
          const red=(a*V[i+3]+b*V[j+3]+c*V[k+3])*f, green=(a*V[i+4]+b*V[j+4]+c*V[k+4])*f,
            blue=(a*V[i+5]+b*V[j+5]+c*V[k+5])*f
          buf[l]=0xff000000 | Math.min(255,blue)<<16 | Math.min(255,green)<<8 | Math.min(255,red)
        }
      }
    }
    function e0(mat, v, i) {
      let a = mat.elements;
      return v[i] * a[12] + v[i + 4] * a[13] + v[i + 8] * a[14] + v[i + 12];
    }
    function draw(g, mat, c, view, material) {
      if(perspective&&!light)return perspectivePass(g,mat,c,material)
      const rgb=!light&&material.vertexColors&&g.attributes.color?.array
      const wet=!light&&material.userData?.wet22
      if(light){
        if (!g.boundingSphere) g.computeBoundingSphere()
        const e=mat.elements, r=g.boundingSphere.radius*mat.getMaxScaleOnAxis()*1.12
        if (Math.abs(e[12]-offsetX+.5*e[13]-1.84)>20.5+r ||
            Math.abs(e[14]-offsetZ-.5*e[13]-1.84)>20.5+r)return
      }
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
      if(wet&&count>specular.length)specular=new Float32Array(count)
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
        if(wet)specular[i/3]=gloss(X,Y,Z,1/len)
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
            let f = .727 + .406 * q;
            if(rgb||wet){
              const flash=wet?p*specular[i/7]+u*specular[j/7]+t*specular[k/7]:0
              const a=i/7*3,b=j/7*3,c=k/7*3
              const red=rgb?Math.sqrt(Math.max(0,p*rgb[a]+u*rgb[b]+t*rgb[c])):1
              const green=rgb?Math.sqrt(Math.max(0,p*rgb[a+1]+u*rgb[b+1]+t*rgb[c+1])):1
              const blue=rgb?Math.sqrt(Math.max(0,p*rgb[a+2]+u*rgb[b+2]+t*rgb[c+2])):1
              buf[l]=0xff000000|Math.min(255,F*blue*(f-.051)+flash)<<16|Math.min(255,G*green*(f-.018)+flash)<<8|Math.min(255,R*red*f+flash)
              continue
            }
            buf[l] = 0xff000000 | Math.min(255, F * (f - .051)) << 16 | Math.min(255, G * (f - .018)) << 8 | Math.min(255, R * f);
          }
        }
      }
    }
    // The depth of fixed regional meshes is reusable only for an unchanged
    // view. Keep the rig, fish, water, pedestrians and boats live every frame.
    let staticHD = null,
      prevKeyHD = '';
    function render(s, camera) {
      tier = game.tier;
      cam = camera;
      perspective=cam.isPerspectiveCamera===true||cam.projectionMatrix.elements[11]===-1
      if(perspective){
        const sunlight=[[1.02,.927,.886],[1,.987,.97],[1,.835,.73],[.39,.488,.69]]
        ;[sunR,sunG,sunB]=sunlight[game.phase]||sunlight[1]
        if(s===game.scene&&game.sunOff7)D.copy(game.sunOff7).normalize()
        color.copy(s.fog?.color||s.background||new game.T.Color(0xd3e5eb)).convertLinearToSRGB()
        fogR=color.r*255; fogG=color.g*255; fogB=color.b*255
        mist=s.fog?Math.min(.016,Math.max(.002,s.fog.density??.007)):0
      }else D.set(-.408,.816,.408)
      lake15=s===game.scene&&game.level===4&&(perspective||game.cat.position.x>5&&cam.top<11)
      const tx=lake15?Math.round(game.cat.position.x/10)*10:0,tz=lake15?Math.round(game.cat.position.z/10)*10:0
      if(tx!==offsetX||tz!==offsetZ){offsetX=tx;offsetZ=tz;lastWorld=null}
      sz = w;
      cam.updateMatrixWorld();
      s.updateMatrixWorld();
      half.set(0,0,1).applyQuaternion(cam.quaternion).add(D).normalize()
      let view = new game.T.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).elements;
      depth.fill(perspective?0:-1e6);
      buf.fill(s.background ? (game.level===7&&game.shop7==='cottage19'?(game.night?0xff543628:0xffdcf3ff):0xffcee7ef) : 0);
      if(perspective&&s.background)buf.fill(0xff000000|fogB<<16|fogG<<8|fogR)
      function pass(o) {
        if (!o.isMesh || light && !o.castShadow || !o.material?.color || o.material.visible===false) return;
        if (o.isInstancedMesh) {
          for (let i = 0; i < o.count; i++) {
            o.getMatrixAt(i, inst);
            if (o.instanceColor) o.getColorAt(i, color);else color.copy(o.material.color);
            draw(o.geometry, M.multiplyMatrices(o.matrixWorld, inst), color.convertLinearToSRGB(), view, o.material);
          }
        } else draw(o.geometry, o.matrixWorld, color.copy(o.material.color).convertLinearToSRGB(), view, o.material);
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
      if(perspective&&s===game.scene&&game.world?.visible&&(game.level<=4||game.level===7)){
        const key=[w,h,tier,game.phase,game.regionRevision,offsetX,offsetZ,mist,fogR,fogG,fogB,...view,...game.world.matrixWorld.elements].join(',')
        if(prevKeyHD!==key){
          staticHD=null
          prevKeyHD=key
          s.traverseVisible(pass)
        }else{
          // Cache stationary batches, including nested building and foliage
          // groups. Once a batch moves it stays live for this camera position.
          if(!staticHD||staticHD.world!==game.world||staticHD.key!==key){
            const fixed=new Map()
            game.world.traverseVisible(o=>{
              if(!o.isInstancedMesh||o.userData.dynamic||o.material.transparent||!o.material.color) return
              fixed.set(o,{matrix:o.matrixWorld.clone(),geometry:o.geometry,material:o.material,
                tint:o.material.color.clone(),count:o.count,instances:o.instanceMatrix.version,colors:o.instanceColor?.version})
            })
            staticHD={world:game.world,key,fixed,rgba:buf.slice(),z:depth.slice(),dirty:true}
          }
          const layer=staticHD
          for(const [o,b] of layer.fixed){
            let a=o
            while(a&&a.visible&&a!==game.world)a=a.parent
            if(a===game.world&&o.matrixWorld.equals(b.matrix)&&o.geometry===b.geometry&&
              o.material===b.material&&o.material.visible&&o.material.color.equals(b.tint)&&
              o.count===b.count&&o.instanceMatrix.version===b.instances&&o.instanceColor?.version===b.colors)continue
            layer.fixed.delete(o)
            layer.dirty=true
          }
          if(layer.dirty){
            for(const o of layer.fixed.keys())pass(o)
            layer.rgba.set(buf)
            layer.z.set(depth)
            layer.dirty=false
          }else{
            buf.set(layer.rgba)
            depth.set(layer.z)
          }
          s.traverseVisible(o=>{if(o.isMesh&&!layer.fixed.has(o))pass(o)})
        }
      }else if (tier === 0 && s === game.scene && game.level >= 0 && game.level <= 3 && game.world && w > 120 && game.world.visible) {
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
      if(s===game.scene&&game.level===4){
        if(perspective) game.softwareLake22?.({cam,buf,depth,w,h})
        else game.inkPixels(buf,depth,w,h)
      }
      ctx.putImageData(pixels, 0, 0);
      if (!perspective && s === game.scene && w > 120 && game.level !== 7 && game.phase !== 1) {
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
