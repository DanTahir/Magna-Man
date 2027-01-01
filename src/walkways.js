import * as T from 'three'
import { rng } from './city.js'
import { around } from './motion.js'
import { mix } from './plan.js'
import { TAU } from './walks.js'

// Everything you see of a walkway apart from its floor: edges, rails, lights and
// whatever holds it up. The deck follows the same samples as the solid one.
const neon = ['hot', 'cyan', 'jade'],
  rails = ['bronze', 'frame', 'bronze']
const glowing = {
  hot: 0xff8732,
  cyan: 0x4cddff,
  jade: 0x63ffc7,
  gold: 0xffcb79,
  ice: 0xffecd4,
  rose: 0xff1245,
}
const solidPaint = {
  frame: 0x313945,
  ledge: 0x101822,
  slab: 0x89939c,
  bronze: 0xaa7347,
  ceramic: 0xbdc1ba,
  timber: 0x784533,
  copper: 0x8a4a2a,
  stone: 0x6f716d,
  red: 0xa3221c,
}
const paints = Object.fromEntries([
  ...Object.entries(solidPaint).map(([k, hex]) => [k, new T.Color(hex).toArray()]),
  ...Object.entries(glowing).map(([k, hex]) => [k, new T.Color(hex).multiplyScalar(3.2).toArray()]),
])
export const slab = (o, y, w, h) => [
  [o - w / 2, y - h / 2],
  [o + w / 2, y - h / 2],
  [o + w / 2, y + h / 2],
  [o - w / 2, y + h / 2],
]

// Collects flat-shaded pieces for one walkway.
export function sculptor() {
  const position = [],
    normal = [],
    color = [],
    index = []
  const e = new T.Vector3(),
    f = new T.Vector3()
  function polygon(points, paint) {
    e.subVectors(points[1], points[0])
    f.subVectors(points[2], points[0])
    e.cross(f).normalize()
    const first = position.length / 3
    for (const p of points) {
      position.push(p.x, p.y, p.z)
      normal.push(e.x, e.y, e.z)
      color.push(...paints[paint])
    }
    for (let i = 2; i < points.length; i++) index.push(first, first + i - 1, first + i)
  }
  // Sweep an outline along a walkway. It is listed as [sideways, up] and may
  // change on the way. Stretches where `skip` holds are left out.
  function loft(r, section, paint, skip) {
    const rows = r.list.map((p) =>
      section(p.s).map(([o, y]) => new T.Vector3(p.x + p.tz * o, p.y + y, p.z - p.tx * o))
    )
    const n = rows[0].length
    let closed = false
    for (let i = 0; i < rows.length - 1; i++) {
      const gone = skip?.[i] || skip?.[i + 1]
      if (gone) {
        if (closed) polygon(rows[i], paint)
        closed = false
        continue
      }
      if (!closed && !(r.closed && !i)) polygon([...rows[i]].reverse(), paint)
      closed = true
      for (let k = 0; k < n; k++) {
        const j = (k + 1) % n
        polygon([rows[i][k], rows[i][j], rows[i + 1][j], rows[i + 1][k]], paint)
      }
    }
    if (closed && !r.closed) polygon(rows.at(-1), paint)
  }
  // A square bar between two points in the world.
  function strut(a, b, size, paint, wide = size) {
    const d = f.subVectors(b, a).clone().normalize()
    const side = new T.Vector3(d.z, 0, -d.x)
    if (side.lengthSq() < 1e-4) side.set(1, 0, 0)
    side.normalize()
    const up = new T.Vector3().crossVectors(d, side)
    const ring = (p) =>
      [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ].map(([x, y]) =>
        p
          .clone()
          .addScaledVector(side, (x * wide) / 2)
          .addScaledVector(up, (y * size) / 2)
      )
    const low = ring(a),
      high = ring(b)
    for (let k = 0; k < 4; k++) polygon([low[k], low[(k + 1) % 4], high[(k + 1) % 4], high[k]], paint)
    polygon([...low].reverse(), paint)
    polygon(high, paint)
  }
  function column(x, z, y0, y1, r0, r1, paint, sides = 10) {
    const ring = (y, r) =>
      Array.from({ length: sides }, (_, i) => {
        const a = (i / sides) * TAU
        return new T.Vector3(x + Math.sin(a) * r, y, z + Math.cos(a) * r)
      })
    const low = ring(y0, r0),
      high = ring(y1, r1)
    for (let k = 0; k < sides; k++)
      polygon([low[k], low[(k + 1) % sides], high[(k + 1) % sides], high[k]], paint)
    polygon(high, paint)
    polygon([...low].reverse(), paint)
  }
  function geometry() {
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(position, 3))
    g.setAttribute('normal', new T.Float32BufferAttribute(normal, 3))
    g.setAttribute('color', new T.Float32BufferAttribute(color, 3))
    g.setIndex(index)
    return g
  }
  return { polygon, loft, strut, column, geometry }
}

export function walkways(scene, city, material, place) {
  const random = rng(77),
    spans = []
  const all = [...city.ribbons]
  // True where a deck runs on into another one, so neither puts a rail across.
  function joined(r, x, y, z) {
    for (const o of all) {
      if (o === r || o.kind === 'rail') continue
      const [x0, z0, x1, z1] = o.box
      if (x < x0 - 6 || x > x1 + 6 || z < z0 - 6 || z > z1 + 6) continue
      const n = o.near(x, z, y)
      if (Math.abs(n.y - y) < 1.3 && n.d < o.reach(n.s) - 0.04) return true
    }
    return false
  }
  // A point beside the walkway, `o` metres from its middle and `y` above it.
  const beside = (r, d, o, y) => {
    const p = r.at(d, o)
    return new T.Vector3(p.x, p.y + y, p.z)
  }
  // The clear height over the deck, or under it.
  function room(r, up) {
    let best = 40
    for (let d = Math.min(3, r.length / 4); d < r.length - 2; d += 2.5)
      for (const k of [-1, 0, 1]) {
        const p = r.at(d, k * r.reach(d))
        for (const b of around(city.boxes, p.x, p.z, 0.6)) {
          if (b.velocity || r.boxes.includes(b)) continue
          if (p.x < b.lo[0] - 0.4 || p.x > b.hi[0] + 0.4 || p.z < b.lo[2] - 0.4 || p.z > b.hi[2] + 0.4)
            continue
          if (up && b.hi[1] > p.y + 1.5) best = Math.min(best, b.lo[1] - p.y)
          if (!up && b.lo[1] < p.y - r.thick - 0.5) best = Math.min(best, p.y - r.thick - b.hi[1])
        }
      }
    return best
  }

  // Masts like tuning forks, with a harp of cables down to both edges.
  function stays(g, r) {
    const half = r.width / 2,
      glow = r.across ? 'cyan' : 'rose'
    for (const m of r.masts) {
      const foot = -r.at(m).y - 1,
        high = 74
      const leg = (s, y) => {
        const t = (y - foot) / (high - foot)
        return beside(r, m, s * mix(8.6, 2.1, Math.min(1, t * 1.35)), y)
      }
      for (const s of [-1, 1]) {
        for (const [a, b, size] of [
          [foot, -3, 2.6],
          [-3, 40, 2.1],
          [40, high, 1.6],
        ])
          g.strut(leg(s, a), leg(s, b), size, 'ceramic', size * 0.72)
        g.strut(leg(s, 8).lerp(leg(-s, 8), 0.12), leg(s, high).lerp(leg(-s, high), 0.2), 0.16, 'ice')
        g.strut(leg(s, high), leg(s, high + 0.5), 0.6, 'rose')
      }
      g.strut(leg(-1, -3.2), leg(1, -3.2), 1.5, 'ceramic')
      for (const y of [44, 60, high - 2]) g.strut(leg(-1, y), leg(1, y), 0.9, 'ceramic')
      for (let k = 1; k <= 12; k++)
        for (const way of [-1, 1])
          for (const s of [-1, 1]) {
            const top = leg(s, 44 + k * 2.3),
              end = beside(r, m + way * (7 + k * 7.4), s * (half - 0.05), 0.35)
            g.strut(top, end, k % 4 ? 0.1 : 0.16, k % 4 ? 'slab' : glow)
          }
    }
    // Plain piers carry the deck between the masts.
    for (let s = 20; s < r.length; s += 100) {
      const p = r.at(s)
      g.column(p.x, p.z, -1, p.y - r.thick, 1.1, 0.9, 'stone', 10)
      g.column(p.x, p.z, 0.2, 0.7, 1.7, 1.7, 'stone', 10)
    }
  }

  function draw(r, id) {
    const g = sculptor(),
      { kind, tier, thick, length } = r
    const strip = neon[tier],
      metal = rails[tier]
    const open = { [-1]: [], 1: [] }
    for (const s of [-1, 1])
      for (const p of r.list) {
        const o = s * (r.reach(p.s) - 0.14)
        open[s].push(joined(r, p.x + p.tz * o, p.y, p.z - p.tx * o))
      }
    const rim = (s, inset, y, w, h, paint, all = false) =>
      g.loft(r, (d) => slab(s * (r.reach(d) - inset), y, w, h), paint, all ? undefined : open[s])
    // Evenly spaced stops along one side, leaving out the openings.
    const stops = (every, fn, whole = false) => {
      const n = Math.max(1, Math.round(length / every))
      for (let i = 0; i <= n - Number(r.closed); i++) {
        const d = (i / n) * length
        for (const s of [-1, 1]) {
          const p = beside(r, d, s * (r.reach(d) - 0.14), 0)
          if (whole || !joined(r, p.x, p.y, p.z)) fn(d, s, i, n)
        }
      }
    }
    const bar = (d, o0, y0, o1, y1, size, paint, wide) =>
      g.strut(beside(r, d, o0, y0), beside(r, d, o1, y1), size, paint, wide)
    // A box girder with sloping flanks reads lighter than a plank.
    const girder = (deep = thick, paint = 'ledge', narrow = 0.66) =>
      g.loft(
        r,
        (d) => {
          const h = r.reach(d),
            lip = Math.min(0.4, deep * 0.5)
          return [
            [-h * narrow, -deep],
            [h * narrow, -deep],
            [h, -lip],
            [h, -0.01],
            [-h, -0.01],
            [-h, -lip],
          ]
        },
        paint
      )
    function railing(paint = metal, light = strip, every = 3.1) {
      for (const s of [-1, 1]) {
        rim(s, 0.14, 0.135, 0.255, 0.27, 'frame')
        for (const y of [0.43, 0.92]) rim(s, 0.14, y, 0.125, 0.09, paint)
        rim(s, 0.14, 0.84, 0.072, 0.046, light)
      }
      stops(every, (d, s) =>
        bar(d, s * (r.reach(d) - 0.14), 0, s * (r.reach(d) - 0.14), 0.95, 0.156, 'frame')
      )
    }
    // Slim raking fins with one lit handrail.
    function fins(paint, light, every = 0.95) {
      for (const s of [-1, 1]) {
        rim(s, 0.12, 0.08, 0.24, 0.16, 'frame')
        rim(s, 0.02, 1.04, 0.13, 0.07, paint)
        rim(s, 0.03, 0.985, 0.06, 0.045, light)
      }
      stops(every, (d, s) =>
        bar(d, s * (r.reach(d) - 0.2), 0.1, s * (r.reach(d) - 0.02), 1.02, 0.045, paint, 0.13)
      )
    }
    const edges = (light = strip, y = -0.3) => {
      for (const s of [-1, 1]) rim(s, 0, y, 0.09, 0.13, light, true)
    }
    const at = (t) => 1 - (2 * t - 1) ** 2

    const over = {
      // Lattice girders under both edges.
      truss() {
        for (const s of [-1, 1]) {
          rim(s, 0.14, -0.72, 0.38, 0.54, metal, true)
          rim(s, 0.14, -2.04, 0.29, 0.214, 'ledge', true)
          rim(s, 0.14, -2.16, 0.16, 0.05, strip, true)
        }
        const n = Math.max(2, Math.round(length / 3.1))
        for (let i = 0; i < n; i++)
          for (const s of [-1, 1]) {
            const a = (i / n) * length,
              b = ((i + 1) / n) * length
            const o = (d) => s * (r.reach(d) - 0.14)
            const [from, to] = i % 2 ? [a, b] : [b, a]
            g.strut(beside(r, from, o(from), -0.8), beside(r, to, o(to), -2.02), 0.15, 'slab')
          }
        for (let i = 0; i <= n; i += 2)
          bar((i / n) * length, -r.reach(0), -2.04, r.reach(0), -2.04, 0.2, 'frame')
      },
      // Ribs overhead, half of them lit, like walking through a spine.
      hoops() {
        const n = Math.max(3, Math.round(length / 3.4)),
          high = 4.3
        const arc = (d, a, k = 1) => beside(r, d, Math.cos(a) * r.reach(d) * k, Math.sin(a) * high * k)
        for (let i = 0; i <= n; i++) {
          const d = (i / n) * length
          for (let k = 0; k < 10; k++) {
            const a = (k / 10) * Math.PI,
              b = ((k + 1) / 10) * Math.PI
            g.strut(arc(d, a), arc(d, b), 0.2, 'slab', 0.12)
            if (i % 2) g.strut(arc(d, a, 0.97), arc(d, b, 0.97), 0.05, strip, 0.07)
          }
        }
        for (const a of [0.62, 1.12, Math.PI - 1.12, Math.PI - 0.62])
          g.loft(r, (d) => slab(Math.cos(a) * r.reach(d), Math.sin(a) * high, 0.09, 0.09), metal)
      },
      // One raking mast and a fan of stays.
      mast() {
        const mid = length / 2,
          h = r.reach(mid),
          high = Math.max(8, Math.min(15, length * 0.42)),
          rake = (id % 2 ? 1 : -1) * 1.8
        const top = beside(r, mid + rake, 0, high)
        for (const s of [-1, 1]) g.strut(beside(r, mid, s * (h + 0.3), -thick - 0.4), top, 0.42, 'ceramic')
        g.strut(beside(r, mid, -h - 0.3, -0.5), beside(r, mid, h + 0.3, -0.5), 0.5, 'ceramic')
        g.strut(top, top.clone().setY(top.y + 1.6), 0.14, 'slab')
        g.strut(top.clone().setY(top.y + 1.6), top.clone().setY(top.y + 1.85), 0.24, 'rose')
        const n = Math.max(3, Math.min(7, Math.round(length / 5)))
        for (let k = 1; k <= n; k++)
          for (const way of [-1, 1])
            for (const s of [-1, 1]) {
              const d = mid + (way * k * (mid - 0.8)) / n
              const from = top.clone().lerp(beside(r, mid, s * h * 0.12, 0), 0.05 * (n - k) + 0.02)
              g.strut(from, beside(r, d, s * (r.reach(d) - 0.1), 0.1), 0.05, k === n ? strip : 'slab')
            }
      },
      // Two arches lean together over the deck and carry it on hangers.
      arch() {
        const rise = Math.max(5.2, Math.min(8.2, length * 0.24))
        const o = (d, s) => s * mix(r.reach(d) + 0.16, r.reach(d) * 0.42, at(d / length))
        for (const s of [-1, 1]) {
          g.loft(r, (d) => slab(o(d, s), rise * at(d / length) - 0.2, 0.34, 0.42), 'ceramic')
          g.loft(r, (d) => slab(o(d, s) - s * 0.2, rise * at(d / length) - 0.3, 0.06, 0.09), strip)
        }
        const n = Math.max(4, Math.round(length / 2.5))
        for (let i = 1; i < n; i++) {
          const d = (i / n) * length,
            y = rise * at(d / length) - 0.3
          for (const s of [-1, 1]) bar(d, o(d, s), y, s * (r.reach(d) - 0.08), 0, 0.05, 'slab')
          if (Math.abs(i - n / 2) < n * 0.23) bar(d, o(d, -1), y, o(d, 1), y, 0.16, 'ceramic')
        }
      },
      // Portals at both ends with cables slung between them.
      slung() {
        const high = 5.8,
          sag = (d) => 1.25 + (high - 1.55) * Math.max(0, 1 - at(d / length))
        for (const d of [0.9, length - 0.9]) {
          const h = r.reach(d) + 0.12
          for (const s of [-1, 1]) bar(d, s * h, -thick, s * (h - 0.35), high, 0.36, 'red')
          for (const y of [high - 0.35, high - 1.4]) bar(d, -h, y, h, y, 0.26, 'red')
          bar(d, -h * 0.7, high - 0.6, h * 0.7, high - 0.6, 0.07, 'gold')
        }
        for (const s of [-1, 1]) g.loft(r, (d) => slab(s * (r.reach(d) - 0.1), sag(d), 0.11, 0.11), 'red')
        const n = Math.max(4, Math.round(length / 1.7))
        for (let i = 1; i < n; i++) {
          const d = (i / n) * length
          for (const s of [-1, 1])
            bar(d, s * (r.reach(d) - 0.1), sag(d), s * (r.reach(d) - 0.1), 0.9, 0.035, 'slab')
        }
      },
      // Shelter on one side only.
      canopy() {
        const s = id % 2 ? 1 : -1
        const flip = (list) => (s > 0 ? list : list.map(([x, y]) => [-x, y]).reverse())
        g.loft(
          r,
          (d) => {
            const h = r.reach(d)
            return flip([
              [-h * 0.3, 3.36],
              [h + 0.35, 4.02],
              [h + 0.35, 4.14],
              [-h * 0.3, 3.48],
            ])
          },
          'frame'
        )
        g.loft(r, (d) => slab(-s * r.reach(d) * 0.3, 3.38, 0.09, 0.13), strip)
        g.loft(r, (d) => slab(s * (r.reach(d) * 0.4), 3.66, 0.5, 0.05), 'ice')
        const n = Math.max(2, Math.round(length / 4.2))
        for (let i = 0; i <= n; i++) {
          const d = (i / n) * length,
            h = r.reach(d)
          bar(d, s * (h - 0.1), -0.2, s * (h * 0.52), 3.62, 0.15, metal, 0.24)
          bar(d, s * (h * 0.8), 2.4, s * (h + 0.3), 3.96, 0.09, metal)
        }
      },
      // An arch springs from below each door and holds the middle up.
      strutted() {
        const drop = 3.6,
          y = (d) => -thick - 0.16 - drop * (1 - at(d / length))
        for (const s of [-1, 1]) {
          g.loft(r, (d) => slab(s * (r.reach(d) - 0.4), y(d), 0.36, 0.34), 'copper')
          g.loft(r, (d) => slab(s * (r.reach(d) - 0.4), y(d) - 0.2, 0.12, 0.05), strip)
        }
        const n = Math.max(4, Math.round(length / 2.4))
        for (let i = 0; i <= n; i++) {
          const d = (i / n) * length
          for (const s of [-1, 1])
            bar(d, s * (r.reach(d) - 0.4), y(d), s * (r.reach(d) - 0.4), -thick * 0.6, 0.13, 'copper')
          if (i % 2 === 0) bar(d, -r.reach(d) + 0.4, y(d), r.reach(d) - 0.4, y(d), 0.13, 'copper')
        }
      },
    }
    function carry(order) {
      const up = room(r, true),
        down = room(r, false)
      const need = { hoops: [5, 0], mast: [16, 0], arch: [9, 0], slung: [6.6, 0], canopy: [4.6, 0] }
      need.truss = [0, 2.6]
      need.strutted = [0, 5]
      const pick = order.find((name) => up > need[name][0] && down > need[name][1])
      if (pick && length > 9) over[pick]()
    }

    if (kind === 'link') {
      girder()
      edges()
      railing()
      const order = [
        ['arch', 'hoops', 'truss'],
        ['truss', 'canopy'],
        ['hoops', 'truss'],
        ['strutted', 'truss'],
        ['canopy', 'truss'],
      ]
      carry(order[id % 5])
    } else if (kind === 'bridge') {
      girder(thick, id % 3 ? 'ledge' : 'stone')
      edges(neon[(id + 1) % 3])
      if (!id) {
        // The first one crosses the opening view, so it stays low and slender.
        fins('slab', 'cyan', 1.1)
        g.loft(r, (d) => slab(0, -thick - 0.12, r.reach(d) * 0.5, 0.14), 'cyan')
      } else {
        id % 2 ? railing(rails[id % 3], neon[(id + 1) % 3]) : fins('slab', neon[(id + 1) % 3], 1.25)
        const order = ['mast', 'arch', 'hoops', 'slung', 'strutted', 'canopy']
        const turn = id % order.length
        carry([...order.slice(turn), ...order.slice(0, turn), 'truss'])
      }
    } else if (kind === 'crossing') {
      girder(thick, 'ledge', 0.8)
      edges(strip, -0.36)
      fins('bronze', strip, 1.4)
    } else if (kind === 'plaza' || kind === 'coil') {
      girder(thick, 'ceramic', 0.35)
      edges(strip, -0.24)
      g.loft(r, () => slab(0, -thick - 0.03, 0.2, 0.06), 'ice')
      fins('slab', strip)
    } else if (kind === 'garden') {
      girder(thick, 'ceramic', 0.42)
      edges('gold', -0.34)
      // Troughs of planting on both sides wherever there is width to spare.
      for (const s of [-1, 1]) {
        const slim = r.list.map((p, i) => open[s][i] || r.reach(p.s) < 2.3 || p.s < 5 || p.s > length - 5)
        g.loft(r, (d) => slab(s * (r.reach(d) - 0.45), 0.22, 0.86, 0.46), 'stone', slim)
        g.loft(r, (d) => slab(s * (r.reach(d) - 0.9), 0.05, 0.05, 0.05), 'gold', slim)
        rim(s, 0.06, 0.98, 0.1, 0.08, 'timber')
      }
      stops(2.2, (d, s) => bar(d, s * (r.reach(d) - 0.06), 0, s * (r.reach(d) - 0.06), 0.96, 0.08, 'frame'))
      let n = 0
      for (let d = 7; d < length - 6; d += 3.1)
        for (const s of [-1, 1]) {
          const h = r.reach(d)
          const p = r.at(d, s * (h - 0.45))
          if (h < 2.3 || joined(r, p.x, p.y, p.z)) continue
          // Follow the edge, not the middle, because the width changes along the way.
          const [a, b] = [-1.4, 1.4].map((t) => r.at(d + t, s * (r.reach(d + t) - 0.45)))
          const yaw = Math.atan2(a.z - b.z, b.x - a.x)
          const k = 0.42 + random() * 0.16
          if (n++ % 9 === 4) place('Sakura', p.x, p.y + 0.3, p.z, random() * 6, 0.62, 0.62, 0.62)
          // Slim enough that its straight base stays inside the curved trough.
          else place('Hedge', p.x, p.y + 0.02, p.z, yaw, 0.56, k + 0.2, 0.42)
        }
      for (const p of r.posts) {
        // Each column branches into four arms under the deck.
        const top = p.y - thick - 0.1,
          fork = Math.max(1.2, top - 2.6)
        g.column(p.x, p.z, 0, fork, 0.42, 0.3, 'ceramic')
        g.column(p.x, p.z, 0.5, 0.62, 0.47, 0.47, 'gold')
        const near = r.near(p.x, p.z, p.y)
        for (const [along, side] of [
          [-1, -1],
          [1, -1],
          [1, 1],
          [-1, 1],
        ]) {
          const d = near.s + along * 1.9
          const end = beside(r, d, side * r.reach(d) * 0.5, -thick * 0.9)
          g.strut(new T.Vector3(p.x, fork - 0.1, p.z), end, 0.24, 'ceramic')
        }
      }
    } else if (kind === 'timber') {
      g.loft(r, (d) => slab(0, -0.21, r.reach(d) * 2, 0.4), 'timber')
      for (const s of [-1, 1]) {
        rim(s, 0.1, -0.36, 0.2, 0.34, 'red', true)
        rim(s, 0.1, 0.96, 0.13, 0.12, 'red', true)
        rim(s, 0.1, 0.52, 0.08, 0.08, 'red', true)
        rim(s, 0.02, -0.12, 0.05, 0.06, 'gold', true)
      }
      stops(
        2.05,
        (d, s, i) => {
          const o = s * (r.reach(d) - 0.1)
          bar(d, o, -0.3, o, 1.16, 0.13, 'red')
          bar(d, o, 1.16, o, 1.24, 0.2, 'bronze')
          // Paper lanterns on every other post.
          if (i % 2) {
            bar(d, o, 1.26, o, 1.66, 0.26, 'hot')
            bar(d, o, 1.66, o, 1.72, 0.32, 'ledge')
          }
        },
        true
      )
    } else if (kind === 'rail') {
      const half = r.width / 2
      g.loft(
        r,
        () => [
          [-half * 0.4, -thick],
          [half * 0.4, -thick],
          [half, -0.5],
          [half, -0.02],
          [-half, -0.02],
          [-half, -0.5],
        ],
        'stone'
      )
      for (const s of [-1, 1]) {
        rim(s, 0.11, 0.2, 0.22, 0.46, 'stone', true)
        rim(s, -0.03, -0.2, 0.05, 0.12, r.across ? 'cyan' : 'rose', true)
        g.loft(r, () => slab(s * 1.05, 0.1, 0.24, 0.18), 'slab')
      }
      g.loft(r, () => slab(0, 0.06, 0.5, 0.1), 'frame')
      g.loft(r, () => slab(0, -thick - 0.02, 0.24, 0.05), r.across ? 'cyan' : 'rose')
      // Slim gantries carry the signals.
      const n = Math.round(length / 26)
      for (let i = 1; i < n; i++) {
        const d = (i / n) * length
        for (const s of [-1, 1]) bar(d, s * (half + 0.1), -0.6, s * (half - 0.1), 5.2, 0.17, 'frame')
        bar(d, -half, 5.15, half, 5.15, 0.24, 'frame')
        bar(d, -0.7, 4.98, 0.7, 4.98, 0.08, i % 2 ? 'jade' : 'ice')
      }
      if (r.masts) stays(g, r)
      for (const p of r.posts ?? []) {
        g.column(p.x, p.z, 0, p.y - thick - 1.3, 0.62, 0.44, 'stone', 12)
        g.column(p.x, p.z, p.y - thick - 1.3, p.y - thick + 0.05, 0.44, 1.25, 'stone', 12)
        g.column(p.x, p.z, 2.7, 2.86, 0.6, 0.6, r.across ? 'cyan' : 'rose', 12)
      }
    } else if (kind === 'park') {
      // The hull of a ship, moored to three towers.
      const hull = (d) => {
        const h = r.reach(d),
          deep = 0.8 + 2.3 * Math.min(1, h / 7)
        return [
          [-h * 0.34, -deep],
          [h * 0.34, -deep],
          [h * 0.78, -deep * 0.72],
          [h * 1.02, -0.7],
          [h, -0.01],
          [-h, -0.01],
          [-h * 1.02, -0.7],
          [-h * 0.78, -deep * 0.72],
        ]
      }
      g.loft(r, hull, 'ceramic')
      for (const s of [-1, 1]) {
        g.loft(r, (d) => slab(s * r.reach(d) * 1.03, -0.62, 0.1, 0.14), 'ice')
        g.loft(
          r,
          (d) =>
            slab(s * r.reach(d) * 0.8, -0.72 * (0.8 + 2.3 * Math.min(1, r.reach(d) / 7)) - 0.08, 0.1, 0.1),
          'cyan'
        )
        rim(s, 0.1, 1.06, 0.1, 0.07, 'slab', true)
        rim(s, 0.1, 0.12, 0.2, 0.24, 'slab', true)
      }
      stops(
        1.6,
        (d, s) => bar(d, s * (r.reach(d) - 0.1), 0.2, s * (r.reach(d) - 0.1), 1.05, 0.05, 'slab'),
        true
      )
      for (let d = 12; d < length - 10; d += 5.4) {
        const h = r.reach(d)
        for (const s of [-1, 1]) {
          const p = r.at(d + s * 1.3, s * (h - 1.9 - random() * 1.2))
          if (h > 5 && random() < 0.86)
            place(
              'Sakura',
              p.x,
              p.y,
              p.z,
              random() * 6,
              0.9 + random() * 0.4,
              0.9 + random() * 0.4,
              0.9 + random() * 0.4
            )
        }
      }
    }
    if (r.posts && kind === 'coil')
      for (const p of r.posts) {
        g.column(p.x, p.z, 0, p.y, 0.4, 0.31, 'ceramic', 12)
        for (let y = 3; y < p.y; y += 6.2) g.column(p.x, p.z, y, y + 0.1, 0.42, 0.42, strip, 12)
        g.column(p.x, p.z, p.y, p.y + 3.4, 0.31, 0.06, 'ceramic', 12)
      }

    const geometry = g.geometry()
    const mesh = new T.InstancedMesh(geometry, material, 1),
      still = new T.Matrix4()
    mesh.setMatrixAt(0, still)
    mesh.computeBoundingSphere()
    scene.add(mesh)
    spans.push({ geometry, matrices: [still] })
  }
  for (const list of [
    city.links,
    city.crossings.map((c) => c.bridge),
    city.bridges,
    city.promenades,
    city.rails,
    city.viaducts,
    [city.park],
  ])
    for (const [i, r] of list.entries()) draw(r, i)
  return spans
}
