import * as T from 'three'
import { bay } from './canal.js'
import { PITCH, centre, lane, street, unwarp, warp } from './plan.js'

const kinds = { road: 0, promenade: 1, canal: 2 }
const ticks = [0, 3.4, 6.9, 10.4, 15, 20.4, 26]

// Signed metres from a street's middle line to a point near it.
export function across(line, along, x, z) {
  const at = {}
  for (let i = 0; i < 4; i++) {
    lane(line, along, 0, at)
    along += (x - at.x) * at.tx + (z - at.z) * at.tz
    along = Math.max(-338, Math.min(338, along))
  }
  const d = (x - at.x) * -at.tz + (z - at.z) * at.tx
  return [line.across ? d : -d, along]
}

// Metres from any point to the middle of the closest street.
export function verge(x, z) {
  const [u, v] = unwarp(x, z)
  const near = (t) => Math.round(t / PITCH) * PITCH
  return Math.min(
    Math.abs(across(centre(false, near(u)), v, x, z)[0]),
    Math.abs(across(centre(true, near(v)), u, x, z)[0])
  )
}

// The whole district's paving as one flat mesh. Each corner of a block is its
// own patch and knows how far it is from the two streets that meet there, so
// lanes, kerbs and crossings stay a constant width however the streets bend.
export function ground() {
  const position = [],
    streets = [],
    kind = [],
    edge = [],
    index = []
  for (let i = -6; i <= 6; i++)
    for (let j = -6; j <= 6; j++)
      for (const su of [-1, 1])
        for (const sv of [-1, 1]) {
          const u0 = i * PITCH,
            v0 = j * PITCH
          const down = centre(false, u0),
            over = centre(true, v0)
          const pair = [kinds[street(false, u0)], kinds[street(true, v0)]]
          const first = edge.length
          for (const b of ticks)
            for (const a of ticks) {
              const u = u0 + su * a,
                v = v0 + sv * b
              const [x, z] = warp(u, v)
              const [du, along] = across(down, v, x, z),
                [dv, beside] = across(over, u, x, z)
              position.push(x, 0, z)
              streets.push(du, dv, along, beside)
              kind.push(...pair)
              edge.push(Math.max(Math.abs(u), Math.abs(v)))
            }
          const n = ticks.length
          for (let b = 0; b < n - 1; b++)
            for (let a = 0; a < n - 1; a++) {
              const p = first + b * n + a
              const quad = [p, p + n, p + 1, p + 1, p + n, p + n + 1]
              index.push(...(su * sv > 0 ? quad : quad.reverse()))
            }
        }
  // Open water all round, out to the far shore and beyond.
  const rim = []
  const shore = 336
  for (let side = 0; side < 4; side++)
    for (let k = 0; k < 104; k++) {
      const t = -shore + (k * shore) / 52
      rim.push(
        [
          [t, -shore],
          [shore, t],
          [-t, shore],
          [-shore, -t],
        ][side]
      )
    }
  const start = edge.length,
    rings = [0, 0.03, 0.09, 0.25, 0.55, 1]
  for (const r of rings)
    for (const [u, v] of rim) {
      const [x, z] = warp(u, v),
        far = 1700 / shore
      position.push(x + (u * far - x) * r, -0.03, z + (v * far - z) * r)
      streets.push(26, 26, 0, 0)
      kind.push(0, 0)
      edge.push(400)
    }
  for (let r = 0; r < rings.length - 1; r++)
    for (let k = 0; k < rim.length; k++) {
      const a = start + r * rim.length + k,
        b = start + r * rim.length + ((k + 1) % rim.length)
      index.push(a, b, a + rim.length, b, b + rim.length, a + rim.length)
    }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(position, 3))
  g.setAttribute('street', new T.Float32BufferAttribute(streets, 4))
  g.setAttribute('kinds', new T.Float32BufferAttribute(kind, 2))
  g.setAttribute('edge', new T.Float32BufferAttribute(edge, 1))
  g.setIndex(index)
  return g
}
// Points along the quay, with the direction to walk and the way to the water.
export function quay(step = 6.5, line = bay) {
  const out = []
  for (let side = 0; side < 4; side++)
    for (let t = -line; t < line; t += step) {
      const at = (t) =>
        side === 0 ? [t, -line] : side === 1 ? [line, t] : side === 2 ? [-t, line] : [-line, -t]
      const [x, z] = warp(...at(t)),
        [a, b] = warp(...at(t + step))
      out.push({
        x: (x + a) / 2,
        z: (z + b) / 2,
        length: Math.hypot(a - x, b - z),
        turn: Math.atan2(z - b, a - x),
        side,
      })
    }
  return out
}
