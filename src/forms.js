import { drum, prism, solid, turned } from './motion.js'
import { centroid, spot } from './lots.js'

// Everything that isn't a plain slab. Most forms are a stack of floor plates and
// a few are leaning solids. The same pieces drive the facade mesh and collision,
// so a twisted tower twists for the player as well.
export const floors = [3.8, 3.42, 3.6, 3.15, 4, 4.2, 3.5, 5.2, 3.3, 3.4, 3.6, 3.3]
const TAU = Math.PI * 2
const mix = (a, b, t) => a + (b - a) * t
const ease = (t) => t * t * (3 - 2 * t)
const fract = (n) => n - Math.floor(n)
const polar = (r, a) => [Math.sin(a) * r, Math.cos(a) * r]
const poly = (n, r, turn = 0, x = 0, z = 0) =>
  Array.from({ length: n }, (_, i) => {
    const [px, pz] = polar(r, turn + (i / n) * TAU)
    return [x + px, z + pz]
  })
const oval = (n, a, b, turn) =>
  Array.from({ length: n }, (_, i) => {
    const t = (i / n) * TAU,
      x = a * Math.sin(t),
      z = b * Math.cos(t)
    return [x * Math.cos(turn) + z * Math.sin(turn), z * Math.cos(turn) - x * Math.sin(turn)]
  })

// Local plan at height t. Return one or more masses: a round one has r, a
// polygon has a ring, and anything else is a rectangle.
const plans = {
  drum: () => [{ r: 13.4 }],
  bullet: (t) => [{ r: 14.2 * Math.sqrt(Math.max(0.05, 1 - Math.max(0, t - 0.34) ** 2 * 1.9)) }],
  waist: (t) => [{ r: mix(9.2, 14.3, Math.abs(t - 0.56) ** 1.4 * 2.35) }],
  twist: (t, k) => [{ w: 21.6, d: 21.6, turn: k.turn + k.spin * ease(t) * 1.9 }],
  screw: (t, k) => [{ w: 25 - 7 * t, d: 17 - 3 * t, turn: k.turn + k.spin * t * 2.9 }],
  prism: (t, k) => [{ w: 21.4, d: 21.4, turn: Math.PI / 4 + k.turn }],
  crates: (t, k, n) => {
    const g = Math.floor(n / 5),
      a = g * 2.4 + k.seed * TAU
    return [
      {
        w: 22 + 4 * ((g * 7) % 3 === 0),
        d: 21 + 4 * ((g * 5) % 3 === 1),
        x: 3.4 * Math.cos(a),
        z: 3.4 * Math.sin(a),
      },
    ]
  },
  steps: (t, k) => {
    const g = Math.floor(t * 5) / 5
    const w = mix(28, 11, g),
      d = mix(28, 13, g)
    return [{ w, d, x: k.sx * (14 - w / 2), z: k.sz * (14 - d / 2) }]
  },
  twins: (t, k, n) => {
    const link = n % 9 === 7 || n % 9 === 8
    const lean = 8 - 1.2 * Math.sin(t * Math.PI)
    const along = (s) => (k.side ? { x: 0, z: s * lean } : { x: s * lean, z: 0 })
    const list = [
      { r: 6.7, ...along(-1) },
      { r: 6.7, ...along(1) },
    ]
    if (link) list.push(k.side ? { w: 5, d: 10 } : { w: 10, d: 5 })
    return list
  },
  saucer: (t) => [{ r: t < 0.7 ? mix(7.4, 5.6, t / 0.7) : t < 0.93 ? 14.6 - Math.abs(t - 0.81) * 22 : 7 }],
  // A tall slab with an opening large enough to fly through.
  eye: (t, k) => {
    const [w, d] = k.side ? [14, 29] : [29, 14]
    if (t < 0.6 || t > 0.86) return [{ w, d }]
    const side = 7.6
    return [-1, 1].map((s) =>
      k.side ? { w, d: side, z: s * (14.5 - side / 2) } : { w: side, d, x: s * (14.5 - side / 2) }
    )
  },
  // Three shafts plaited round an open core, tied together by sky lobbies.
  braid: (t, k, n) => {
    const a = k.turn + k.spin * t * 4.4
    const list = [0, 1, 2].map((i) => {
      const [x, z] = polar(8.2 - 1.6 * Math.sin(t * Math.PI), a + (i * TAU) / 3)
      return { r: 5.7 - 1.1 * t, x, z }
    })
    if (n % 8 === 6) list.push({ r: 8.6 - 1.6 * t })
    return list
  },
  // Oval floors that turn a little on every storey, so each balcony overhangs.
  ripple: (t, k) => [
    { ring: oval(20, 14.6 - 1.8 * t, 9.6 - 1.4 * t, k.turn + k.spin * (0.25 * Math.sin(t * 7) + t * 2.1)) },
  ],
  // Three bars one way, three the other. There is air all the way through.
  jenga: (t, k, n) => {
    const g = Math.floor(n / 3),
      flip = (g + k.side) % 2
    return [-1, 0, 1].flatMap((i) => {
      if (fract(Math.sin(g * 7.3 + i * 2.7 + k.seed * 40) * 91.7) < 0.17 && g > 1) return []
      const slide = 2.4 * Math.sin(g * 1.9 + i * 2.1 + k.seed * 9)
      return [flip ? { w: 25, d: 5.8, x: slide, z: i * 9.4 } : { w: 5.8, d: 25, x: i * 9.4, z: slide }]
    })
  },
  // Hexagonal shafts packed like cooled basalt, every one a different height.
  basalt: (t, k) => {
    const list = []
    for (let q = -2; q <= 2; q++)
      for (let r = Math.max(-2, -q - 2); r <= Math.min(2, 2 - q); r++) {
        const x = 5.92 * (q + r / 2),
          z = 5.127 * r,
          far = Math.hypot(x, z) / 12
        const h = 1 - 0.62 * far ** 1.4 - 0.34 * fract(Math.sin(q * 12.9 + r * 78.2 + k.seed * 31) * 437.5)
        if (t < Math.max(0.16, h) || (!q && !r))
          list.push({ ring: poly(6, 3.418, 0, x, z), key: q + ':' + r })
      }
    return list
  },
  // A slim stem with garden decks growing out on alternate sides.
  lily: (t, k, n) => {
    const g = Math.floor(n / 4),
      list = [{ r: 5.1 }]
    if (n % 4 < 2 && g && t < 0.97) {
      const [x, z] = polar(5.6, g * 2.2 * k.spin + k.turn)
      list.push({ r: 9.4 - 2.2 * t + 1.1 * Math.sin(g * 2.6), x, z })
    }
    return list
  },
  // A curved street wall whose roofline climbs along the bend like a ramp.
  crescent: (t, k) => {
    const list = []
    for (let i = 0; i < 9; i++) {
      if (t > 0.34 + (0.66 * (i + 1)) / 9) continue
      const a = k.turn + k.spin * (i - 4.5) * 0.46,
        b = a + k.spin * 0.46
      const ring = [polar(15.6, a), polar(15.6, b), polar(7.2, b), polar(7.2, a)]
      list.push({
        ring,
        seams: [...(i < 8 && t <= 0.34 + (0.66 * (i + 2)) / 9 ? [1] : []), ...(i ? [3] : [])],
        key: i,
      })
    }
    return list
  },
  // A plain slab with a ribbon of missing rooms winding all the way up it.
  pixel: (t, k, n) => {
    const list = [{ w: 14.4, d: 14.4 }]
    const rim = [
      [-2, -2],
      [-1, -2],
      [0, -2],
      [1, -2],
      [2, -2],
      [2, -1],
      [2, 0],
      [2, 1],
      [2, 2],
      [1, 2],
      [0, 2],
      [-1, 2],
      [-2, 2],
      [-2, 1],
      [-2, 0],
      [-2, -1],
    ]
    for (const [i, [x, z]] of rim.entries()) {
      const g = Math.floor(n / 2)
      const wind = fract(i / 16 - g * 0.043 * k.spin + k.seed)
      const ragged = fract(Math.sin(i * 41.3 + g * 17.9 + k.seed * 77) * 913.1)
      if (wind < 0.2 + 0.16 * ragged && t > 0.1 && t < 0.94) continue
      list.push({ w: 4.8, d: 4.8, x: x * 4.8, z: z * 4.8, key: i })
    }
    return list
  },
  // A straight mast at the back and a full belly that catches the wind.
  sail: (t, k) => {
    const deep = 21 * Math.sqrt(Math.max(0.03, 1 - t ** 2.1)) + 3
    const w = 26 - 9 * t ** 2
    const ring = [
      [-w / 2, -11.5],
      [w / 2, -11.5],
    ]
    for (let i = 0; i <= 6; i++) {
      const s = 1 - i / 3
      ring.push([(s * w) / 2, -11.5 + deep * (0.24 + 0.76 * Math.cos((s * Math.PI) / 2.6) ** 1.2)])
    }
    return [{ ring: k.spin > 0 ? ring : ring.map(([x, z]) => [-x, -z]) }]
  },
  // Four petals that open towards the top.
  petals: (t, k) =>
    [0, 1, 2, 3].map((i) => {
      const a = k.turn + k.spin * t * 0.9 + (i * TAU) / 4
      const [x, z] = polar(5.6 + 3.3 * t * t, a)
      return { r: 7.2 - 1.3 * Math.sin(t * Math.PI * 0.9), x, z }
    }),
  slab: () => [{ w: 13, d: 27 }],
  orb: (t) => [{ r: t < 0.12 ? 8 : 16.4 * Math.sqrt(Math.max(0.06, 1 - ((t - 0.56) / 0.455) ** 2)) }],
  // A tall wheel standing on its rim. The hub is open to the sky.
  wheel: (t, k) => {
    const y = t * 2 - 1,
      half = 15.4 * Math.sqrt(Math.max(0.09, 1 - y * y)),
      gap = 8.4 * Math.sqrt(Math.max(0, 1 - (y / 0.56) ** 2))
    if (gap < 1.4) return [k.side ? { w: 12.4, d: half * 2 } : { w: half * 2, d: 12.4 }]
    return [-1, 1].map((s) => {
      const mid = (s * (half + gap)) / 2,
        size = half - gap
      return k.side ? { w: 12.4, d: size, z: mid } : { w: size, d: 12.4, x: mid }
    })
  },
}
// Solids with sloping walls. Each piece has a ring at the bottom and one on top.
const scale = (ring, s, x = 0, z = 0) => ring.map(([a, b]) => [x + (a - x) * s, z + (b - z) * s])
const shift = (ring, x, z) => ring.map(([a, b]) => [a + x, b + z])
const bar = (w, d, x = 0, z = 0) => [
  [x - w / 2, z + d / 2],
  [x + w / 2, z + d / 2],
  [x + w / 2, z - d / 2],
  [x - w / 2, z - d / 2],
]
const solids = {
  // Four slivers that taper to points at different heights.
  shard: (k, h) => {
    const c = 0.9
    return [
      [bar(12.6, 14.4, -7.2 - c, 5.6), -1.5, -0.6, 0.12, 1],
      [bar(13.2, 12.4, 6.8 + c, 7.2), 1.8, 0.6, 0.16, 0.86],
      [bar(12.6, 13, -6.9 - c, -8.4 - c), -1.2, -1.8, 0.18, 0.78],
      [bar(13.4, 15, 6.9 + c, -7.4), 1.2, -1.2, 0.1, 0.94],
    ].map(([ring, x, z, tip, tall]) => ({ ring, crown: scale(ring, tip, x, z), y0: 0, y1: h * tall }))
  },
  // Cut gemstones stacked point to base, each turned against the last.
  crystal: (k, h) => {
    const base = poly(6, 13, k.turn).map(([x, z], i) => [x * (i % 2 ? 1.08 : 0.94), z * (i % 3 ? 1 : 1.1)])
    const cuts = [0, 0.16, 0.42, 0.72, 1],
      size = [0.8, 1.08, 0.86, 0.98, 0.3],
      lean = [0, 0.8, -1.4, 1.6, 3.4]
    return cuts.slice(1).map((c, i) => ({
      ring: shift(scale(base, size[i]), lean[i] * k.sx, lean[i] * 0.4 * k.sz),
      crown: shift(scale(base, size[i + 1]), lean[i + 1] * k.sx, lean[i + 1] * 0.4 * k.sz),
      y0: h * cuts[i],
      y1: h * c,
    }))
  },
  // Two slabs lean in until they nearly touch, with a street of air between.
  leaners: (k, h) => {
    const list = []
    for (const s of [-1, 1]) {
      const low = bar(10.4, 21, s * 9.4, s * 2),
        high = shift(low, -s * 8.2, 0)
      list.push({ ring: low, crown: high, y0: 0, y1: h * (s > 0 ? 1 : 0.9) })
    }
    // A glazed hall joins them two thirds of the way up.
    list.push({ ring: bar(9.4, 9, 0, 0), crown: bar(6.2, 9, 0, 0), y0: h * 0.58, y1: h * 0.68 })
    return k.side
      ? list.map((p) => ({
          ...p,
          ring: p.ring.map(([x, z]) => [z, -x]),
          crown: p.crown.map(([x, z]) => [z, -x]),
        }))
      : list
  },
  // One block torn down the middle. The halves lean apart above a deep slot.
  cleft: (k, h) => {
    const turn = 0.32 * k.spin
    const half = (s) => [
      [s * 2.1 - 14 * Math.sin(turn), 14],
      [s * 14.4, 14],
      [s * 14.4, -14],
      [s * 2.1 + 14 * Math.sin(turn), -14],
    ]
    return [-1, 1].map((s) => {
      const low = half(s)
      const high = low.map(([x, z], i) => (i === 0 || i === 3 ? [x + s * 5.4, z] : [x, z]))
      return { ring: low, crown: high, y0: 0, y1: h * (s === k.sx ? 1 : 0.8) }
    })
  },
}
// How many plates may share one collision piece before the error shows.
const smooth = new Set(['bullet', 'waist', 'twins', 'saucer', 'orb', 'petals'])
const run = {
  twist: 1,
  screw: 1,
  bullet: 2,
  waist: 2,
  saucer: 2,
  twins: 2,
  petals: 2,
  braid: 2,
  ripple: 2,
  sail: 2,
  wheel: 1,
}
export const tapered = new Set(Object.keys(solids))

// A form in its own frame, carried into the world by its lot's position and turn.
export function massing(name, spec) {
  const { x, z, base, top, style, seed, turn = 0, size = 1 } = spec
  const frame = { x, z, c: Math.cos(turn), s: Math.sin(turn) }
  const h = floors[style]
  const k = {
    seed,
    turn: seed * 0.9,
    spin: seed > 0.5 ? 1 : -1,
    side: spec.side ?? (seed * 10) % 1 > 0.5,
    sx: seed > 0.5 ? 1 : -1,
    sz: (seed * 4) % 1 > 0.5 ? 1 : -1,
  }
  const place = (ring) => ring.map(([a, b]) => spot(frame, a * size, b * size))
  if (solids[name]) {
    const plates = solids[name](k, top - base).map((p, n) => {
      const ring = place(p.ring),
        crown = place(p.crown)
      const [cx, cz] = centroid(
        ring.map(([x, z], i) => ({ x: (x + crown[i][0]) / 2, z: (z + crown[i][1]) / 2 }))
      )
      return { ring, crown, y0: base + p.y0, y1: base + p.y1, x: cx, z: cz, n }
    })
    const boxes = plates.map((p) => prism(p.ring, p.y0, p.y1, true, p.crown))
    return { name, ...spec, turn, size, floor: h, count: Math.floor((top - base) / h), plates, boxes }
  }
  const count = Math.max(3, Math.floor((top - base) / h))
  const start = top - count * h
  const plates = [],
    hull = []
  let open = []
  const local = (t, n) =>
    plans[name](t, k, n).map((m) => {
      const [px, pz] = spot(frame, (m.x || 0) * size, (m.z || 0) * size)
      const out = { ...m, x: px, z: pz }
      if (m.r) out.r = m.r * size
      if (m.w)
        Object.assign(out, {
          w: m.w * size,
          d: m.d * size,
          turn: turn || m.turn ? turn + (m.turn ?? 0) : undefined,
        })
      if (m.ring) {
        out.ring = place(m.ring)
        const [cx, cz] = centroid(out.ring.map(([x, z]) => ({ x, z })))
        out.x = cx
        out.z = cz
      }
      return out
    })
  const alike = (a, b) =>
    ['r', 'w', 'd', 'x', 'z', 'turn', 'key'].every((f) =>
      typeof a[f] === 'string' || typeof b[f] === 'string'
        ? a[f] === b[f]
        : Math.abs((a[f] ?? 0) - (b[f] ?? 0)) < 0.02
    ) &&
    !a.ring === !b.ring &&
    (!a.ring ||
      a.ring.every(
        ([x, z], i) => b.ring[i] && Math.abs(x - b.ring[i][0]) + Math.abs(z - b.ring[i][1]) < 0.02
      )) &&
    String(a.seams) === String(b.seams)
  const skins = []
  for (let n = 0; n < count; n++) {
    const y0 = n ? start + n * h : base,
      y1 = start + (n + 1) * h
    const list = local((n + 0.5) / count, n).map((m) => ({ ...m, y0, y1 }))
    // Curved shells slope between floors. Everything else rises plumb.
    const curved = smooth.has(name)
    const lower = curved && local(n / count, n),
      upper = curved && local((n + 1) / count, n)
    for (const [i, m] of list.entries()) {
      const p = { ...m, n, r0: lower ? lower[i].r : m.r, r1: upper ? upper[i].r : m.r }
      // Join identical neighbours so a plumb shaft is a single piece of facade.
      const last = skins.findLast((o) => Math.abs(o.y1 - y0) < 1e-6 && alike(o, p))
      if (last && (!p.r || p.r0 === p.r1)) last.y1 = y1
      else skins.push(p)
      plates.push(p)
    }
    if (run[name]) {
      const fits = open.length === list.length && n % run[name] !== 0
      if (fits) open.forEach((o, i) => ((o.y1 = y1), (o.r = o.r && Math.max(o.r, list[i].r))))
      else {
        hull.push(...open)
        open = list.map((m) => ({ ...m }))
      }
    } else {
      // Every shaft keeps growing for as long as its outline stays the same.
      const next = list.map((m) => {
        const i = open.findIndex((o) => alike(o, m))
        if (i < 0) return { ...m }
        const [o] = open.splice(i, 1)
        o.y1 = y1
        return o
      })
      hull.push(...open)
      open = next
    }
  }
  hull.push(...open)
  const boxes = hull.map(({ r, w, d, ring, seams, turn, x, z, y0, y1 }) => {
    const y = (y0 + y1) / 2,
      H = y1 - y0
    if (ring) return prism(ring, y0, y1, true, undefined, seams)
    return r
      ? drum(x, y, z, r, H)
      : turn === undefined
        ? solid(x, y, z, w, H, d)
        : turned(x, y, z, w, H, d, turn)
  })
  return { name, ...spec, turn, size, floor: h, count, plates: skins, boxes }
}
