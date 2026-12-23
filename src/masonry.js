import * as T from 'three'
import { SEAM, centroid, margin, shrink, stars } from './lots.js'

// Window bay widths by facade style. The shader uses the same numbers.
export const bays = [2.21, 1.62, 2.21, 2.8, 2.21, 2.4, 3.1, 1.3, 1.3, 2.6, 2.4, 2.4]
const points = (ring) => ring.map((p) => (p.x === undefined ? { x: p[0], z: p[1] } : p))

// The interior on show at street level, by building and side.
export const shopAt = (seed, side) => Math.floor((((seed * 14 + side * 0.61) % 1) + 1) * 4) % 4

// Gathers every flat wall and roof of the city into one mesh. A tag holds the
// building's seed, the height its floors hang from, a kind and a facade style.
// Kinds: 0 wall, 2 slab, 3 lit band, -1 far skyline.
export function masonry() {
  const position = [],
    normal = [],
    data = [],
    run = [],
    uv = [],
    index = []
  function vertex(x, y, z, n, tag, u, s = 0, t = 0) {
    position.push(x, y, z)
    normal.push(...n)
    data.push(...tag)
    run.push(u)
    uv.push(s, t)
    return run.length - 1
  }
  // One wall, seen from outside with p on the left. P and Q are its top corners.
  // The run is the distance along the wall, so window bays carry on round bends.
  function wall(p, q, y0, y1, u, tag, P = p, Q = q, shop = 0) {
    const tx = q.x - p.x,
      tz = q.z - p.z,
      length = Math.hypot(tx, tz)
    if (length < 0.01 || y1 - y0 < 0.01) return u
    const h = y1 - y0
    const n = [-tz * h, tz * (P.x - p.x) - tx * (P.z - p.z), tx * h],
      k = 1 / Math.hypot(...n)
    const flat = n.map((v) => v * k)
    const inset = (P.x - p.x) * (tx / length) + (P.z - p.z) * (tz / length)
    const top = Math.hypot(Q.x - P.x, Q.z - P.z)
    const a = vertex(p.x, y0, p.z, flat, tag, u, shop)
    vertex(q.x, y0, q.z, flat, tag, u + length, shop)
    vertex(Q.x, y1, Q.z, flat, tag, u + inset + top, shop)
    vertex(P.x, y1, P.z, flat, tag, u + inset, shop)
    index.push(a, a + 1, a + 2, a, a + 2, a + 3)
    return u + length
  }
  // Roofs carry the distance to their own edge in the run, and coordinates in
  // the frame of the building, so parapets and helipads fit any outline.
  function cap(ring, y, up, tag, { x, z, c = 1, s = 0 }) {
    const n = [0, up, 0],
      pieces = stars(ring, x, z)
    const depths = pieces.map(({ ring, middle: [hx, hz] }) =>
      ring.map((p, i) => {
        const q = ring[(i + 1) % ring.length],
          length = Math.hypot(q.x - p.x, q.z - p.z)
        if (length < 0.01) return Infinity
        return Math.abs((q.x - p.x) * (hz - p.z) - (q.z - p.z) * (hx - p.x)) / length
      })
    )
    // A roof has no window style, so that slot says how much room there is. Tens
    // on the seed say what is up there already: 1 for plant, 2 for the Halo. A
    // cornice that covers a roof says so in `deck` and wears its design.
    const kind = up > 0 ? (tag.deck ?? tag[2]) : tag[2]
    const room = pieces.length > 1 ? margin(ring, x, z) : Math.min(...depths[0])
    tag = [tag[0] + 10 * (tag.roof ?? 0), tag[1], kind, room]
    for (const [k, { ring, middle }] of pieces.entries())
      ring.forEach((p, i) => {
        const q = ring[(i + 1) % ring.length],
          deep = depths[k][i]
        if (deep === Infinity) return
        const at = (x0, z0, d) =>
          vertex(x0, y, z0, n, tag, d, (x0 - x) * c - (z0 - z) * s, (x0 - x) * s + (z0 - z) * c)
        const [a, b] = up > 0 ? [p, q] : [q, p]
        const first = at(a.x, a.z, 0)
        at(b.x, b.z, 0)
        at(...middle, deep)
        if (p.side !== SEAM) return index.push(first, first + 1, first + 2)
        // No parapet along a seam: only its two ends are on the edge of the roof.
        at((a.x + b.x) / 2, (a.z + b.z) / 2, deep)
        index.push(first, first + 3, first + 2, first + 3, first + 1, first + 2)
      })
  }
  // An extruded outline. Sides in `seams` touch a neighbour and are left out.
  function prism(
    ring,
    y0,
    y1,
    tag,
    { crown, seams, frame, floor = y0 > 0.1, roof = true, straight = false } = {}
  ) {
    let low = points(ring),
      high = crown && points(crown)
    const n = low.length
    const area = low.reduce((a, p, i) => a + p.x * low[(i + 1) % n].z - low[(i + 1) % n].x * p.z, 0)
    let skip = seams
    if (area > 0) {
      // Walls are listed anticlockwise from above, which this plan calls negative.
      low = [...low].reverse()
      high = high && [...high].reverse()
      skip = seams?.map((i) => (2 * n - 2 - i) % n)
    }
    const [x, z] = centroid(low)
    const at = frame ?? { x, z }
    let u = 0
    low.forEach((p, i) => {
      const j = (i + 1) % n,
        q = low[j]
      if (skip?.includes(i)) return
      if (straight) {
        const l = Math.hypot(q.x - p.x, q.z - p.z) || 1
        u = ((q.x - p.x) * (p.x - at.x) + (q.z - p.z) * (p.z - at.z)) / l
      }
      u = wall(p, q, y0, y1, u, tag, high?.[i], high?.[j], shopAt(tag[0], p.side ?? i))
    })
    const middle = { ...at }
    if (!frame || straight) Object.assign(middle, { x, z })
    if (roof) {
      const [tx, tz] = high ? centroid(high) : [middle.x, middle.z]
      cap(high ?? low, y1, 1, tag, { ...middle, x: tx, z: tz })
    }
    if (floor) cap(low, y0, -1, tag, middle)
  }
  function box(x, y, z, w, h, d, tag, turn = 0, frame = undefined, options = {}) {
    const c = Math.cos(turn),
      s = Math.sin(turn)
    const ring = [
      [-w / 2, d / 2],
      [w / 2, d / 2],
      [w / 2, -d / 2],
      [-w / 2, -d / 2],
    ].map(([a, b]) => ({ x: x + a * c + b * s, z: z - a * s + b * c }))
    prism(ring, y - h / 2, y + h / 2, tag, { frame: frame ?? { x, z, c, s }, straight: true, ...options })
  }
  function drum({ x, z, r0, r1, y0, y1 }, tag, { caps = true, frame } = {}) {
    const bay = bays[tag[3]]
    const count = Math.max(12, Math.round((2 * Math.PI * Math.max(r0, r1)) / bay))
    const ring = (r) =>
      Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2
        return { x: x + Math.sin(a) * r, z: z + Math.cos(a) * r }
      })
    const low = ring(r0),
      high = r0 === r1 ? low : ring(r1)
    let u = 0
    for (let i = 0; i < count; i++) {
      const j = (i + 1) % count
      const from = run.length
      wall(low[i], low[j], y0, y1, u, tag, high[i], high[j])
      // Curved walls count one bay per facet, whatever the radius.
      if (run.length > from) for (let k = 0; k < 4; k++) run[from + k] = u + (k === 1 || k === 2 ? bay : 0)
      u += bay
    }
    if (caps) {
      const at = { c: 1, s: 0, ...frame, x, z }
      cap(low, y0, -1, tag, at)
      cap(high, y1, 1, tag, at)
    }
  }
  // Any plate or solid of a form, grown outwards for a ledge if asked.
  function piece(p, tag, { grow = 0, y0 = p.y0, y1 = p.y1, roof = true, floor, frame } = {}) {
    if (p.r) {
      const at = (y) => p.r0 + ((p.r1 - p.r0) * (y - p.y0)) / (p.y1 - p.y0) + grow
      if (grow) {
        const r = at((y0 + y1) / 2)
        return drum({ ...p, r0: r, r1: r, y0, y1 }, tag, { frame, caps: roof })
      }
      return drum(p, tag, { frame })
    }
    if (p.ring) {
      const ring = grow ? shrink(points(p.ring), -grow) : p.ring
      return prism(ring, y0, y1, tag, {
        crown: grow ? undefined : p.crown,
        seams: p.seams,
        roof,
        floor,
        frame: frame && { ...frame, x: p.x, z: p.z },
      })
    }
    box(p.x, (y0 + y1) / 2, p.z, p.w + grow * 2, y1 - y0, p.d + grow * 2, tag, p.turn, undefined, { roof })
  }
  // Thin tubes of light along an edge, for faceted towers.
  function edge(a, b, size, tag) {
    const d = new T.Vector3().subVectors(b, a),
      side = new T.Vector3(d.z, 0, -d.x)
    if (side.lengthSq() < 1e-4) side.set(1, 0, 0)
    side.normalize()
    const up = new T.Vector3().crossVectors(side, d).normalize()
    const at = (o, i) => {
      const t = (i / 3) * Math.PI * 2
      return o
        .clone()
        .addScaledVector(side, Math.cos(t) * size)
        .addScaledVector(up, Math.sin(t) * size)
    }
    for (let i = 0; i < 3; i++) {
      const list = [at(a, i), at(a, i + 1), at(b, i + 1), at(b, i)]
      const n = new T.Vector3()
        .crossVectors(list[1].clone().sub(list[0]), list[3].clone().sub(list[0]))
        .normalize()
      if (Math.abs(n.y) > 0.78) n.setY(Math.sign(n.y) * 0.78)
      const first = run.length
      for (const v of list) vertex(v.x, v.y, v.z, n.toArray(), tag, 0)
      index.push(first, first + 1, first + 2, first, first + 2, first + 3)
    }
  }
  function geometry() {
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(position, 3))
    g.setAttribute('normal', new T.Float32BufferAttribute(normal, 3))
    g.setAttribute('data', new T.Float32BufferAttribute(data, 4))
    g.setAttribute('run', new T.Float32BufferAttribute(run, 1))
    g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
    g.setIndex(index)
    return g
  }
  return { wall, cap, prism, box, drum, piece, edge, geometry }
}
