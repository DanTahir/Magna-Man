import { solid, drum, turned } from './motion.js'

// Everything that isn't a plain slab. Each form is a stack of floor plates. The
// same plates drive the facade mesh, and short runs of them become collision,
// so a twisted tower twists for the player as well.
const floors = [3.8, 3.42, 3.6, 3.15, 4]
const TAU = Math.PI * 2
const mix = (a, b, t) => a + (b - a) * t
const ease = (t) => t * t * (3 - 2 * t)

// Local plan at height t. Return one or more masses: a round one has r.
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
}
// How many plates may share one collision piece before the error shows.
const smooth = new Set(['bullet', 'waist', 'twins'])
const run = { twist: 1, screw: 1, bullet: 2, waist: 2, saucer: 2, twins: 2 }

export function massing(name, spec) {
  const { x, z, base, top, style, seed } = spec
  const h = floors[style]
  const count = Math.max(3, Math.floor((top - base) / h))
  const start = top - count * h
  const k = {
    seed,
    turn: seed * 0.9,
    spin: seed > 0.5 ? 1 : -1,
    side: (seed * 10) % 1 > 0.5,
    sx: seed > 0.5 ? 1 : -1,
    sz: (seed * 4) % 1 > 0.5 ? 1 : -1,
  }
  const plates = [],
    hull = []
  let open = []
  for (let n = 0; n < count; n++) {
    const y0 = n ? start + n * h : base,
      y1 = start + (n + 1) * h
    const list = plans[name]((n + 0.5) / count, k, n).map((m) => ({
      ...m,
      x: x + (m.x || 0),
      z: z + (m.z || 0),
      y0,
      y1,
    }))
    // Curved shells slope between floors. Everything else rises plumb.
    const curved = smooth.has(name)
    const lower = curved && plans[name](n / count, k, n),
      upper = curved && plans[name]((n + 1) / count, k, n)
    plates.push(
      ...list.map((m, i) => ({ ...m, n, r0: lower ? lower[i].r : m.r, r1: upper ? upper[i].r : m.r }))
    )
    const same = (a, b) =>
      ['r', 'w', 'd', 'x', 'z', 'turn'].every((f) => Math.abs((a[f] ?? 0) - (b[f] ?? 0)) < 0.02)
    const fits =
      open.length === list.length &&
      (list.every((m, i) => same(m, open[i])) || (run[name] && n % run[name] !== 0))
    if (fits) open.forEach((o, i) => ((o.y1 = y1), (o.r = o.r && Math.max(o.r, list[i].r))))
    else {
      hull.push(...open)
      open = list.map((m) => ({ ...m }))
    }
  }
  hull.push(...open)
  // Join identical neighbours so a plumb shaft is a single piece of facade.
  const skins = []
  for (const p of plates) {
    const last = skins.findLast(
      (o) => o.y1 === p.y0 && ['r0', 'r1', 'w', 'd', 'x', 'z', 'turn'].every((f) => o[f] === p[f])
    )
    if (last && (p.w || p.r0 === p.r1)) last.y1 = p.y1
    else skins.push({ ...p })
  }
  const boxes = hull.map(({ r, w, d, turn, x, z, y0, y1 }) => {
    const y = (y0 + y1) / 2,
      H = y1 - y0
    return r
      ? drum(x, y, z, r, H)
      : turn === undefined
        ? solid(x, y, z, w, H, d)
        : turned(x, y, z, w, H, d, turn)
  })
  return { name, ...spec, floor: h, count, plates: skins, boxes }
}

// Hand-composed landmarks first, then a mix weighted by neighbourhood.
const heroes = new Map(
  Object.entries({
    '78,-78': ['twist', 171],
    '26,-130': ['bullet', 118],
    '-26,-130': ['prism', 74],
    '130,-130': ['screw', 158],
    '234,-78': ['drum', 128],
    '-182,-130': ['waist', 96],
    '-26,-234': ['twist', 104],
    '-130,26': null,
    '78,234': ['bullet', 96],
    '-78,234': ['screw', 139],
    '-182,130': ['saucer', 126],
    '286,130': ['twist', 146],
    '286,-26': ['eye', 122],
    '-26,-286': ['eye', 98],
    '234,286': ['twins', 132],
    '-130,286': ['drum', 104],
    '-182,286': ['twins', 118],
    '130,-26': null,
    '182,-182': ['crates', 82],
    '286,26': ['crates', 104],
    '78,-286': ['twins', 121],
    '182,-286': ['waist', 97],
    '-286,-26': ['eye', 104],
    '-130,234': ['bullet', 126],
    '286,182': ['steps', 132],
    '130,234': ['prism', 78],
    '182,286': ['saucer', 88],
  })
)
const quarters = [
  // north-west hill, north-east finance, south-west works, south-east old town
  ['crates', 'steps', 'prism', 'drum', 'crates'],
  ['twist', 'bullet', 'eye', 'screw', 'steps'],
  ['waist', 'drum', 'twins', 'saucer', 'steps'],
  ['crates', 'crates', 'steps', 'prism', 'twins'],
]
// Lots whose exact silhouette the opening flight, combat or crowns depend on.
const kept = new Set(['130,-78', '-26,-182', '-130,-182', '-78,-130', '-26,-26', '26,26', '-78,26', '130,26'])

export function reshape(city, random) {
  const { towers, boxes, plazas } = city
  const forms = []
  const lots = new Map()
  for (const b of towers) {
    const key = b.x + ',' + b.z
    if (!lots.has(key)) lots.set(key, [])
    lots.get(key).push(b)
  }
  const drop = (list, b) => list.splice(list.indexOf(b), 1)
  function clear(stack) {
    for (const b of stack) {
      drop(towers, b)
      drop(boxes, b)
    }
  }
  function raise(name, spec) {
    const f = massing(name, spec)
    forms.push(f)
    boxes.push(...f.boxes)
    return f
  }

  // The Arcology fills four lots. Both streets and the train run through its
  // base, and an open well drops sunlight down through the middle.
  const hub = { x: -156, z: -52, y: 31 }
  const quads = [
    [-182, -78],
    [-130, -78],
    [-182, -26],
    [-130, -26],
  ]
  for (const [x, z] of quads) {
    const stack = lots.get(x + ',' + z)
    clear(stack)
    lots.delete(x + ',' + z)
    const leg = solid(x, hub.y / 2, z, 32, hub.y, 32)
    leg.podium = true
    towers.push(leg)
    boxes.push(leg)
  }
  const arcology = {
    name: 'arcology',
    ...hub,
    style: 3,
    seed: 0.62,
    floor: 3.15,
    plates: [],
    boxes: [],
    gardens: [],
  }
  const tiers = 7
  arcology.top = hub.y + tiers * 5 * 3.15
  for (let t = 0; t < tiers; t++) {
    const outer = 86 - t * 7.6,
      well = 25 + t * 1.6
    const y0 = hub.y + t * 5 * 3.15,
      y1 = y0 + 5 * 3.15
    const band = (outer - well) / 2,
      mid = (outer + well) / 4
    for (const s of [-1, 1]) {
      // Alternate which pair of wings spans the corners.
      const [a, b] = t % 2 ? [outer, well] : [well, outer]
      for (const [x, z, w, d] of [
        [0, s * mid, a, band],
        [s * mid, 0, band, b],
      ]) {
        const wing = { x: hub.x + x, z: hub.z + z, w, d, y0, y1 }
        arcology.boxes.push(solid(wing.x, (y0 + y1) / 2, wing.z, w, y1 - y0, d))
        for (let n = 0; n < 5; n++)
          arcology.plates.push({ ...wing, y0: y0 + n * 3.15, y1: y0 + (n + 1) * 3.15, n: t * 5 + n })
      }
    }
    for (const sx of [-1, 1])
      for (const sz of [-1, 1])
        arcology.gardens.push([hub.x + sx * (outer / 2 - 2), y1, hub.z + sz * (outer / 2 - 2 - (t % 3) * 6)])
  }
  arcology.gardens.splice(-4)
  forms.push(arcology)
  boxes.push(...arcology.boxes)

  for (const [key, stack] of lots) {
    const ground = stack.find((b) => !b.lo[1])
    if (ground.marketSide !== undefined || ground.passages || ground.parts || kept.has(key)) continue
    const { x, z } = ground
    const height = Math.max(...stack.map((b) => b.hi[1]))
    const seed = random(),
      pick = random()
    const hero = heroes.get(key)
    if (!hero && (pick < 0.2 || (Math.abs(x) < 30 && z < 0))) continue
    const list = quarters[Number(x > 0) + 2 * Number(z > 0)]
    const name = hero?.[0] ?? list[Math.floor(pick * 7919) % list.length]
    const top = hero?.[1] ?? Math.max(42 + ((seed * 13) % 1) * 52, height * (0.95 + seed * 0.5))
    clear(stack)
    const base = 9.6 + 3.2 * Math.floor(seed * 3)
    const podium = solid(x, base / 2, z, ground.w, base, ground.d)
    podium.podium = true
    towers.push(podium)
    boxes.push(podium)
    raise(name, { x, z, base, top, seed, style: Math.floor(pick * 977) % 5 })
  }

  // Inhabited gateways span the outer avenues, several storeys above traffic.
  const gates = []
  for (const [x, z, across, y, h] of [
    [-208, 130, 1, 27, 18],
    [-208, -286, 1, 24, 14.4],
    [208, 286, 1, 33, 21.6],
    [208, -182, 1, 30, 18],
    [-286, 208, 0, 25, 14.4],
    [130, 208, 0, 31, 21.6],
    [286, -52, 0, 36, 18],
    [-234, 0, 0, 22, 14.4],
    [104, 234, 1, 26, 14.4],
  ]) {
    const b = solid(x, y + h / 2, z, across ? 34 : 17, h, across ? 17 : 34)
    const clash = [
      ...city.decks,
      ...city.links.map((l) => l.box),
      ...city.crossings.map((c) => c.box),
      ...city.markets.map((m) => m.deck).filter(Boolean),
    ]
    if (clash.some((o) => [0, 1, 2].every((i) => b.lo[i] < o.hi[i] + 3 && b.hi[i] > o.lo[i] - 3))) continue
    b.gateway = true
    gates.push(b)
    boxes.push(b)
  }
  city.forms = forms
  city.gates = gates
  city.walls = city.walls
    .filter((b) => boxes.includes(b))
    .concat(
      towers.filter((b) => b.podium),
      forms.flatMap((f) => f.boxes),
      gates
    )
  return city
}
