import { CatmullRomCurve3, Vector3 as V } from 'three'
import { around, press, ray } from './motion.js'
import { centre, lane, warp } from './plan.js'

// Street-centre polylines on the plan, rounded at the corners and then bent with
// the city. Shared by the courier chase and the time trials, and checked against
// real collision in the tests.
export function path(points, closed = false, round = 15) {
  const list = points.map((p) => new V(...p)),
    out = []
  list.forEach((p, i) => {
    const before = list[i - 1] ?? (closed && list.at(-1)),
      after = list[i + 1] ?? (closed && list[0])
    if (!before || !after) return out.push(p)
    out.push(
      p.clone().add(before.clone().sub(p).clampLength(0, round)),
      p.clone().add(after.clone().sub(p).clampLength(0, round))
    )
  })
  const flat = new CatmullRomCurve3(out, closed, 'centripetal')
  const count = Math.round(flat.getLength() / 9)
  const bent = Array.from({ length: closed ? count : count + 1 }, (_, i) => {
    const p = flat.getPointAt(i / count),
      [x, z] = warp(p.x, p.z)
    return p.set(x, p.y, z)
  })
  const curve = new CatmullRomCurve3(bent, closed, 'centripetal')
  curve.arcLengthDivisions = count * 6
  return curve
}
export const courier = () =>
  path(
    [
      [0, 50, -40],
      [0, 52, -208],
      [104, 56, -208],
      [104, 50, -52],
      [208, 56, -52],
      [208, 58, 104],
      [0, 52, 104],
      [-104, 58, 104],
      [-104, 58, 30],
      [-104, 42, -20],
      [-104, 42, -104],
      [0, 50, -104],
      [0, 54, 52],
      [104, 58, 52],
      [104, 56, -104],
      [0, 58, -104],
    ],
    true
  )
const trials = [
  {
    name: 'Sunset Run',
    medals: [15, 19, 26],
    points: [
      [0, 46, -14],
      [0, 34, -120],
      [0, 50, -210],
      [0, 40, -300],
    ],
  },
  {
    name: 'Canal Line',
    medals: [24, 30, 40],
    points: [
      [262, 29, 104],
      [130, 29, 104],
      [20, 30, 104],
      [-120, 29.5, 104],
      [-262, 29, 104],
    ],
  },
  {
    name: 'Arcology Loop',
    medals: [27, 34, 45],
    points: [
      [-52, 30, -52],
      [-104, 26, -52],
      [-156, 24, -52],
      [-208, 28, -52],
      [-208, 40, -104],
      [-104, 46, -104],
      [-104, 44, 0],
      [-52, 40, 0],
    ],
  },
  {
    name: 'Crown Circuit',
    medals: [44, 54, 70],
    points: [
      [104, 60, 40],
      [104, 66, -104],
      [208, 70, -104],
      [208, 72, -208],
      [52, 76, -208],
      [52, 70, -52],
      [-52, 66, -52],
      [-52, 60, 60],
    ],
  },
]
export const clear = (boxes, p, r) =>
  ![...around(boxes, p.x, p.z, r)].some(
    (b) => !b.velocity && p.y + r > b.lo[1] && p.y - r < b.hi[1] && press(b, p, r).depth > 0
  )

export function races(boxes) {
  return trials.map((t) => {
    const curve = path(t.points)
    const count = Math.round(curve.getLength() / 42)
    const gates = []
    for (let i = 0; i <= count; i++) {
      const p = curve.getPointAt(i / count)
      // Nudge a gate up or down rather than leaving it inside a skybridge.
      for (const dy of [0, 4, -4, 8, -8, 12]) {
        const q = p.clone().setY(p.y + dy)
        if (q.y > 9 && clear(boxes, q, 4.6)) {
          gates.push({
            p: q,
            dir: curve
              .getTangentAt(i / count)
              .setY(0)
              .normalize(),
          })
          break
        }
      }
    }
    return { ...t, gates }
  })
}

// Collectible cores sit where a good line of travel already goes.
export function caches(city) {
  const list = []
  const add = (x, y, z) => {
    const p = new V(x, y, z)
    if (list.length < 40 && clear(city.boxes, p, 0.7) && !list.some((q) => q.distanceTo(p) < 24)) list.push(p)
  }
  for (const b of city.gates) add(b.x, b.hi[1] + 2.4, b.z)
  const hub = city.forms.find((f) => f.name === 'arcology'),
    halo = city.forms.find((f) => f.name === 'halo')
  for (const y of [44, 84, 122]) add(hub.x, y, hub.z)
  // One in the well beside the Halo's inner wall, and one over its running track.
  add(halo.x + 27.6, halo.base + 4, halo.z)
  add(halo.x, halo.top + 3, halo.z + 36)
  for (const f of city.forms) {
    if (f.name === 'eye') add(f.x, f.base + (f.top - f.base) * 0.73, f.z)
    if (['saucer', 'crates', 'steps', 'basalt', 'lily'].includes(f.name)) {
      const last = f.plates.at(-1)
      add(last.x, f.top + 2, last.z)
    }
  }
  for (const [i, p] of city.passages.entries()) if (i % 4 === 0) add(p.x, p.y + 5.6, p.z)
  for (const p of city.plazas) add(p.x + 5, 9.5, p.z + 5)
  for (const u of [-182, -26, 78, 234]) {
    const { x, z } = lane(centre(true, 104), u, 0)
    add(x, 6.2, z)
  }
  for (const r of [...city.bridges, ...city.links]) {
    const p = r.at(r.length / 2)
    if (r.length > 14) add(p.x, p.y - 4.5, p.z)
  }
  return list
}
export const visible = (boxes, a, b) => {
  const d = b.clone().sub(a),
    n = d.length()
  return !ray(boxes, a, d.divideScalar(n), n - 1.5)
}
