import * as T from 'three'
import { rng } from './city.js'
import { solid } from './motion.js'

// Reuse the Sculta kit, with a shared set of structural and illuminated rails.
export function architecture(scene, city, models) {
  const rnd = rng(995)
  const runs = new Map(),
    temp = new T.Object3D()
  function place(name, x, y, z, yaw = 0, w = 1, h = 1, d = 1, roll = 0) {
    if (!runs.has(name)) runs.set(name, [])
    temp.position.set(x, y, z)
    temp.rotation.set(0, yaw, roll, 'YXZ')
    temp.scale.set(w, h, d)
    temp.updateMatrix()
    runs.get(name).push(temp.matrix.clone())
  }
  const shades = {
    frame: 0x1c2533,
    slab: 0x394859,
    ledge: 0x121b27,
    cyan: 0x5de7fe,
    rose: 0xff235e,
    hot: 0xffb158,
  }
  const wire = []
  for (const b of city.towers) {
    const { x, z, w, d, h } = b,
      base = b.lo[1],
      top = b.hi[1]
    const roof = !city.towers.some((o) => o.x === x && o.z === z && o.y > b.y)
    const style = Math.floor(rnd() * 4)
    const accent = ['rose', 'cyan', 'hot', 'cyan'][style]
    const belts = [8.9, 16.3, 11.6, 14.2][style]
    if (roof && top > 66 && rnd() > 0.43) {
      const size = 0.64 + rnd() * 0.46
      place('lantern', x, top, z, 0, size, size, size)
      city.boxes.push(solid(x, top + size * 2.6, z, size * 14, size * 5.2, size * 14, false))
      if (style === 1) place('spire', x, top + size * 7.82, z)
    }
    if (roof && !(x === 130 && z === -78)) {
      place('plant', x - 6.5, top, z + 7)
      city.boxes.push(solid(x - 6.5, top + 0.96, z + 7, 4.1, 1.92, 3.2, false))
    }
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2,
        c = Math.cos(a),
        s = Math.sin(a)
      const width = i % 2 ? d : w
      const face = (name, u, y, depth, sx = 1, sy = 1, sz = 1, roll = 0) =>
        place(name, x - s * (w / 2 + depth) + u * c, y, z - c * (d / 2 + depth) - u * s, a, sx, sy, sz, roll)
      // Recessed window banks separated by solid structural spines.
      for (const side of [-1, 1]) {
        const u = side * (width / 2 - 0.97)
        const start = base || 5.78
        face(
          style === 2 ? 'flute' : 'buttress',
          u,
          start,
          -0.083,
          style === 2 ? 0.55 : 0.85,
          (top - start) / (style === 2 ? 10 : 9.7),
          0.73
        )
        if (style === 3) face('frame', side * width * 0.27, (top + start) / 2, 0.14, 0.54, top - start, 0.49)
      }
      if (style === 0 || style === 2)
        face('flute', width * 0.125, base || 6, -0.075, 0.89, (h - (base ? 0 : 6)) / 10, 0.87)
      face('frame', 0, top - 0.26, 0.038, width, 0.44, 0.48)
      face('ledge', 0, top - 0.96, 0.067, width, 0.39, 0.59)
      if (roof) {
        for (const sign of [-1, 1])
          face('rose', sign * (width / 2 - 0.55), top + 0.075, -0.46, 0.189, 0.17, 0.19)
      }
      for (let y = top - belts; y > base + 7.5; y -= belts) {
        face('frame', 0, y, 0.18, width + 0.14, 0.64, 0.69)
        face('slab', 0, y + 0.31, 0.22, width + 0.24, 0.08, 0.79)
        face('ledge', 0, y - 0.55, 0.045, width, 0.44, 0.16)
        if (style === 2 || style === 1) {
          face(accent, width * 0.32, y - 0.093, 0.55, width * 0.24, 0.057, 0.086)
          for (let k = 0; k < 4; k++)
            face('ledge', -width * 0.32, y + 0.47 + k * 0.167, 0.18, width * 0.15, 0.105, 0.66)
        }
      }
      if (base === 0) {
        face('frame', 0, 5.56, 0.16, width, 1.63, 0.34)
        face('ledge', 0, 4.73, 0.57, width + 0.2, 0.18, 1.48)
        face(accent, 0, 4.61, 0.97, width - 0.67, 0.067, 0.17)
        for (let j = -2; j <= 2; j++) face('frame', (j * width) / 5, 2.36, 0.18, 0.31, 4.72, 0.43)
        face('lightbox', width * 0.3, 0, 0.58, 0.9, 0.93, 0.9)
        face('streetlight', -width * 0.23, 0, 1.11)
        if (rnd() > 0.75) wire.push([x - s * (w / 2 + 1), z - c * (d / 2 + 1), a, width])
      }
    }
  }
  for (const [x, z, a, width] of wire) {
    const h = 6 + rnd() * 2
    for (let i = 0; i < 9; i++) {
      const dx = width / 9,
        u = (i - 4) * dx
      const dip = (4 * u) / width ** 2
      place(
        'ledge',
        x + Math.cos(a) * u,
        h + u * dip,
        z - Math.sin(a) * u,
        a,
        dx * 1.03,
        0.051,
        0.051,
        Math.atan(dip * 2)
      )
    }
  }
  for (const b of city.decks) {
    const length = Math.max(b.w, b.d),
      a = b.w > b.d ? 0 : Math.PI / 2
    const y = b.hi[1]
    for (const sign of [-1, 1]) {
      const x = b.x + Math.sin(a) * sign * (Math.min(b.w, b.d) / 2 - 0.11)
      const z = b.z + Math.cos(a) * sign * (Math.min(b.w, b.d) / 2 - 0.11)
      place('frame', x, y + 0.69, z, a, length, 0.12, 0.15)
      place('frame', x, y + 0.27, z, a, length, 0.09, 0.11)
      for (let u = 1; u < length; u += 3.36) {
        place(
          'slab',
          x + Math.cos(a) * (u - length / 2),
          y + 0.355,
          z - Math.sin(a) * (u - length / 2),
          a,
          0.067,
          0.71,
          0.154
        )
      }
      place('ledge', x, y - 1.52, z, a, length, 0.4, 0.53)
      place('cyan', x, y - 1.71, z, a, length, 0.068, 0.48)
    }
  }
  for (const [key, instances] of runs) {
    const fixture = models.library.city[key] || (key === 'spire' ? models.library.spire.crown : null)
    const material = fixture
      ? models.material('city', 0xffffff)
      : ['cyan', 'hot', 'rose'].includes(key)
        ? new T.MeshBasicMaterial({ color: new T.Color(shades[key]).multiplyScalar(2.65) })
        : new T.MeshStandardMaterial({ color: shades[key], metalness: 0.66, roughness: 0.42 })
    const batch = new T.InstancedMesh(fixture || new T.BoxGeometry(), material, instances.length)
    instances.forEach((mx, i) => batch.setMatrixAt(i, mx))
    scene.add(batch)
  }
}
