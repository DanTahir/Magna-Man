import { spot } from './lots.js'
import { solid, turned } from './motion.js'

// The avenue is composed for both the initial rooftop jump and the higher title
// camera. Offsets move the small solar ring clear of the nearest roof edge.
const avenue = new Map([
  ['-26,-26', ['Solar', 0.47, 0, 4, -5.5]],
  ['-26,-78', ['Spinnaker', 1.04, 0]],
  ['26,-78', ['Vortex', 1.1, 0]],
  ['26,-182', ['Meridian', 1.23, 0]],
  ['-26,-182', ['Orbit', 1.23, 0]],
  ['-78,-130', ['Solar', 1.06, 0]],
  ['78,-182', ['Relay', 0.83, 1]],
  ['-130,-182', ['Relay', 0.96, 1]],
  ['-78,26', ['Meridian', 0.93, 0]],
  ['26,26', ['Solar', 1.18, 1]],
])

// Half-extents include the outermost structural members. The scale derived
// from each lot keeps even the tallest spires out of the street swing lanes.
const halfWidths = {
  Solar: 11.96,
  Spinnaker: 12.1,
  Vortex: 10.93,
  Meridian: 12.44,
  Orbit: 7.46,
  Relay: 6.5,
  Beacon: 5.41,
}
const styles = ['Vortex', 'Beacon', 'Orbit', 'Meridian', 'Solar', 'Relay', 'Spinnaker']

export function crown(place, city, b) {
  const { slot, lw: w, ld: d } = b
  const top = b.hi[1]
  if (slot === '-26,26' || slot === '130,-78' || (top < 60 && !avenue.has(slot))) return
  const u = (b.u + 286) / 52,
    v = (b.v + 286) / 52
  const key =
    (Math.imul(u + 97, 73856093) ^ Math.imul(v + 71, 19349663) ^ Math.imul(Math.round(top), 83492791)) >>> 0
  const [name, requested, quarter, dx = 0, dz = 0] = avenue.get(slot) || [
    /* Stagger rows so adjacent rooftops have different silhouettes. */
    styles[(u + 2 * v) % styles.length],
    0.82 + ((key >>> 5) % 44) * 0.01,
    (key >>> 13) % 4,
  ]
  const scale = Math.min(
    requested,
    (Math.min(w * 0.5 - Math.abs(dx), d * 0.5 - Math.abs(dz)) - 0.3) / halfWidths[name]
  )
  // Everything stands square to its own roof, whichever way that faces.
  const [x, z] = spot(b, dx, dz)
  const yaw = (quarter * Math.PI) / 2 + (b.turn ?? 0)
  place(name, x, top, z, yaw, scale, scale, scale)

  // All masses are local to the generated meshes. These coarse contacts block
  // passage and projectiles, and never nominate open air as an iron-dust grip.
  function volume(low, high, width, depth = width, cx = 0, cz = 0) {
    const c = Math.cos(yaw),
      s = Math.sin(yaw)
    const px = x + scale * (cx * c + cz * s),
      py = top + (low + high) * scale * 0.5,
      pz = z + scale * (cz * c - cx * s),
      h = scale * (high - low)
    city.boxes.push(
      b.turn
        ? turned(px, py, pz, scale * width, h, scale * depth, yaw, false)
        : solid(
            px,
            py,
            pz,
            scale * (quarter % 2 ? depth : width),
            h,
            scale * (quarter % 2 ? width : depth),
            false
          )
    )
  }

  switch (name) {
    case 'Solar':
      volume(0, 5.35, 22.5, 12.8)
      volume(5.35, 7.31, 15, 4.3)
      for (const side of [-1, 1]) {
        volume(5.35, 12.6, 4.2, 6, side * 8.82)
        volume(12.6, 19.7, 3.34, 4.8, side * 9.85)
        volume(19.7, 23.42, 3.78, 3.8, side * 8.37)
      }
      volume(23.42, 26.67, 13.6, 3.82)
      break
    case 'Spinnaker':
      volume(0, 4.2, 23.63, 20.42)
      volume(4.2, 15, 18.3, 16.57)
      volume(15, 25, 13.75, 14.33, -0.62)
      volume(25, 34.6, 8.93, 11, -2.27)
      volume(34.6, 42.98, 4.09, 7.75, -5.42)
      volume(42.98, 48.98, 1.15, 2.6, -7.1)
      volume(48.98, 56.09, 0.58, 0.58, -7.1)
      break
    case 'Meridian':
      for (let j = 0; j < 4; j++) volume(j * 7.2, j * 7.2 + 7.2, 22.4 - 3.6 * j, 19.5 - 3.19 * j)
      volume(28.8, 33.31, 8.47, 6.68)
      volume(33.31, 50.5, 1.12)
      break
    case 'Vortex':
      volume(0, 3.02, 20.3)
      volume(3.02, 16, 14.96)
      volume(16, 45.5, 12.8)
      volume(45.5, 50.28, 9.36)
      volume(50.28, 60.91, 0.65)
      break
    case 'Orbit':
      volume(0, 11, 7.3)
      volume(11, 15, 12.5)
      volume(15, 20, 4.65)
      volume(20, 32.8, 0.64)
      break
    case 'Relay':
      volume(0, 8.8, 12.6, 9.8)
      volume(11.5, 13.4, 4, 2.6)
      for (const s of [-1, 1]) {
        volume(8.8, 14, 4.5, 7.8, s * 3.86)
        volume(14, 21, 3.1, 6, s * 4.18)
        volume(21, 26.7, 1.8, 4, s * 4.33)
      }
      break
    case 'Beacon':
      volume(0, 7.6, 9.8)
      volume(7.6, 28.2, 1.3)
      break
  }
}
