import { CatmullRomCurve3, CubicBezierCurve3, Vector3 as V } from 'three'
import { deck } from './motion.js'
import { ease, mix } from './plan.js'

// Walkways are curves with a width and a climb. One list of samples drives the
// solid deck, the mesh, the crowds and the route label, so they always agree.
// The sideways axis is (tz, -tx), the same as inside the passages.
export function path(points, closed = false) {
  const list = []
  let s = 0
  points.forEach((p, i) => {
    const n = points.length
    const a = points[i ? i - 1 : closed ? n - 2 : 0],
      b = points[i < n - 1 ? i + 1 : closed ? 1 : n - 1]
    const l = Math.hypot(b.x - a.x, b.z - a.z) || 1
    if (i) s += Math.hypot(p.x - points[i - 1].x, p.z - points[i - 1].z)
    list.push({ x: p.x, y: p.y, z: p.z, tx: p.tx ?? (b.x - a.x) / l, tz: p.tz ?? (b.z - a.z) / l, s })
  })
  const { length } = list.at(-1) ? { length: s } : { length: 0 }
  function at(d, side = 0, out = {}) {
    if (closed) d = ((d % length) + length) % length
    d = Math.max(0, Math.min(length, d))
    let lo = 0,
      hi = list.length - 1
    while (hi - lo > 1) {
      const m = (lo + hi) >> 1
      if (list[m].s <= d) lo = m
      else hi = m
    }
    const p = list[lo],
      q = list[hi],
      f = (d - p.s) / (q.s - p.s || 1)
    const tx = mix(p.tx, q.tx, f),
      tz = mix(p.tz, q.tz, f),
      n = Math.hypot(tx, tz) || 1
    out.tx = tx / n
    out.tz = tz / n
    out.x = mix(p.x, q.x, f) + out.tz * side
    out.y = mix(p.y, q.y, f)
    out.z = mix(p.z, q.z, f) - out.tx * side
    return out
  }
  // Distance along and to the side of the closest point on the centre line.
  function near(x, z, y) {
    let best = null
    for (let i = 1; i < list.length; i++) {
      const p = list[i - 1],
        q = list[i],
        dx = q.x - p.x,
        dz = q.z - p.z
      const t = Math.max(0, Math.min(1, ((x - p.x) * dx + (z - p.z) * dz) / (dx * dx + dz * dz || 1)))
      const d = Math.hypot(p.x + dx * t - x, p.z + dz * t - z)
      const h = mix(p.y, q.y, t)
      const score = d + (y === undefined ? 0 : Math.abs(y - h) * 0.7)
      if (!best || score < best.score) best = { score, d, y: h, s: mix(p.s, q.s, t) }
    }
    return best
  }
  const center = new V(),
    box = [Infinity, Infinity, -Infinity, -Infinity]
  for (const p of list) {
    box[0] = Math.min(box[0], p.x)
    box[1] = Math.min(box[1], p.z)
    box[2] = Math.max(box[2], p.x)
    box[3] = Math.max(box[3], p.z)
    center.y += p.y / list.length
  }
  center.x = (box[0] + box[2]) / 2
  center.z = (box[1] + box[3]) / 2
  return { list, length, closed, at, near, center, box }
}

// Evenly spaced points on a smooth curve through [x, y, z] stops.
export function through(stops, { closed = false, step = 2, tension } = {}) {
  const list = stops.map((p) => new V(...p))
  const curve = new CatmullRomCurve3(
    list,
    closed,
    tension === undefined ? 'centripetal' : 'catmullrom',
    tension
  )
  curve.arcLengthDivisions = Math.max(200, list.length * 24)
  return curve.getSpacedPoints(Math.max(4, Math.round(curve.getLength() / step)))
}
// Leave one doorway square on, arrive square on at the next, and climb between.
export function between(a, b, { step = 1.7, bow = 0.42, lift = 0 } = {}) {
  const span = Math.hypot(b.x - a.x, b.z - a.z),
    k = span * bow
  const curve = new CubicBezierCurve3(
    new V(a.x, 0, a.z),
    new V(a.x + a.nx * k, 0, a.z + a.nz * k),
    new V(b.x + b.nx * k, 0, b.z + b.nz * k),
    new V(b.x, 0, b.z)
  )
  const count = Math.max(4, Math.round(curve.getLength() / step))
  return curve.getSpacedPoints(count).map((p, i) => {
    const t = i / count
    const point = { x: p.x, y: mix(a.y, b.y, ease(t)) + lift * Math.sin(Math.PI * t) ** 2, z: p.z }
    if (!i) Object.assign(point, { tx: a.nx, tz: a.nz })
    if (i === count) Object.assign(point, { tx: -b.nx, tz: -b.nz })
    return point
  })
}

// A walkway with its solid deck. `half` may vary along the length.
export function ribbon(
  points,
  { width = 7.6, tier = 1, closed = false, kind = 'link', half, thick = 1 } = {}
) {
  const line = path(points, closed)
  const reach = (s) => (half ? half(s, line.length) : width / 2)
  const edges = line.list.map((p) => {
    const h = reach(p.s)
    return [
      [p.x + p.tz * h, p.z - p.tx * h],
      [p.x - p.tz * h, p.z + p.tx * h],
    ]
  })
  const boxes = []
  for (let i = 1; i < edges.length; i++)
    boxes.push(deck(edges[i - 1], edges[i], line.list[i - 1].y, line.list[i].y, thick))
  return { ...line, width, tier, kind, reach, edges, boxes, thick }
}

// Join stretches of route end to end into one path to stroll along.
export const chain = (...parts) => {
  const points = []
  for (const part of parts)
    for (const p of part) {
      const last = points.at(-1)
      if (!last || Math.hypot(p.x - last.x, p.z - last.z) > 0.05) points.push({ x: p.x, y: p.y, z: p.z })
    }
  return path(points)
}
