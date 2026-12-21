export function registerWorldRegions(game) {
  // Only immutable, repeated meshes at the district root are eligible.
  // The collision grid and interactive objects always stay in the world.
  let records = [], orb, tube;
  function clearRegions() {
    // Navigation disposes attached instances during world traversal.
    records = [];
    game.regionStats = {total:0, active:0, simplified:0, batches:0};
  }
  function queueRegion(objects) {
    const {geometry, material} = objects[0];
    const glow = material === game.glow20 || material === game.mist20;
    const count = objects.length;
    const matrices = new Float32Array(count*16);
    const colors = glow ? null : new Float32Array(count*3);
    if (!geometry.boundingBox) geometry.computeBoundingBox();
    const box = geometry.boundingBox.clone();
    const bounds = box.clone().makeEmpty();
    objects.forEach((o,i) => {
      o.matrix.toArray(matrices,i*16);
      if (colors) o.material.color.toArray(colors,i*3);
      bounds.union(box.copy(geometry.boundingBox).applyMatrix4(o.matrix));
    });
    let coarse = geometry;
    if (geometry === game.orb) coarse = orb ??= new game.T.SphereGeometry(.5, 7, 5);
    if (geometry === game.tube) coarse = tube ??= new game.T.CylinderGeometry(.5,.5,1,10);
    const center = bounds.getCenter(game.v(0,0,0));
    const half = bounds.getSize(game.v(0,0,0)).multiplyScalar(.5);
    records.push({geometry, coarse, material:glow ? material : center.x>5 ? game.lakeMaterial15() : game.neutral,
      matrices, colors, count, center, half, mesh:null, low:false});
    game.regionStats.total += count;
  }
  function mount(b) {
    const m = new game.T.InstancedMesh(b.geometry,b.material,b.count);
    m.matrixAutoUpdate = false;
    m.castShadow = m.receiveShadow = !!b.colors;
    m.instanceMatrix.array.set(b.matrices);
    if (b.colors) {
      m.setColorAt(0,new game.T.Color());
      m.instanceColor.array.set(b.colors);
    }
    game.world.add(m);
    b.mesh = m;
  }
  // Project each cell batch's entire bounding box onto the camera axes.
  // A wider exit margin prevents rapid mount/unmount at the viewport edge.
  function updateRegions() {
    if (!records.length) return;
    const cam = game.viewCam22||game.cam;
    cam.updateMatrixWorld();
    const e = cam.matrixWorldInverse.elements;
    const stats = game.regionStats;
    stats.active = stats.simplified = stats.batches = 0;
    let changed = false;
    for (const b of records) {
      const {center:c, half:h} = b;
      const x = Math.abs(e[0]*c.x+e[4]*c.y+e[8]*c.z+e[12])
        - Math.abs(e[0])*h.x - Math.abs(e[4])*h.y - Math.abs(e[8])*h.z;
      const y = Math.abs(e[1]*c.x+e[5]*c.y+e[9]*c.z+e[13])
        - Math.abs(e[1])*h.x - Math.abs(e[5])*h.y - Math.abs(e[9])*h.z;
      const pad = b.mesh ? 15 : 9;
      const depth=-(e[2]*c.x+e[6]*c.y+e[10]*c.z+e[14])
      const span=Math.abs(e[2])*h.x+Math.abs(e[6])*h.y+Math.abs(e[10])*h.z
      const far=depth+span
      const away=cam.isPerspectiveCamera
        ? far < cam.near-1 || depth-span > cam.far || x>far/cam.projectionMatrix.elements[0]+pad*.23 || y>far/cam.projectionMatrix.elements[5]+pad*.23
        : x > cam.right+pad || y > cam.top+pad
      if (!game.wide11 && away) {
        if (b.mesh) {
          b.mesh.removeFromParent();
          b.mesh.dispose();
          b.mesh = null;
          changed = true;
        }
        continue;
      }
      if (!b.mesh) {
        mount(b);
        changed = true;
      }
      const dx = Math.max(0, Math.abs(c.x-game.focus.x)-h.x);
      const dz = Math.max(0, Math.abs(c.z-game.focus.z)-h.z);
      const distance = b.low ? 28 : 36;
      b.low = b.coarse !== b.geometry && (game.wide11 || ((cam.isPerspectiveCamera || cam.top > 12) && dx*dx+dz*dz > distance*distance));
      const target = b.low ? b.coarse : b.geometry;
      if (b.mesh.geometry !== target) {
        b.mesh.geometry = target;
        b.mesh.boundingSphere = b.mesh.boundingBox = null;
        changed = true;
      }
      stats.batches++;
      stats.active += b.count;
      if (b.low) stats.simplified += b.count;
    }
    if (changed) {
      game.sun.shadow.needsUpdate = true;
      game.regionRevision = (game.regionRevision || 0)+1;
    }
  }
  Object.assign(game,{clearRegions,queueRegion,updateRegions});
  return clearRegions;
}
