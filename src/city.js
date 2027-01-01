import { bridges, promenades, pylons, rails } from './walks.js'
import { commerce, depth } from './levels.js'
import { crowned, reshape, vacant } from './quarters.js'
import { block, fit, lot } from './lots.js'
import { fronts, heights, members } from './network.js'
import { PITCH } from './plan.js'
import { roads } from './roads.js'
import { tracks, viaducts } from './viaducts.js'

export function rng(seed) {
  return () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
}
const plots = [
  [78, 78],
  [-78, -26],
  [130, 130],
  [130, -182],
]
// Four lots inside the ring road make one round square. Four more carry the Arcology.
const reserved = new Set(
  [
    [-234, -234],
    [-182, -234],
    [-234, -182],
    [-182, -182],
    [-182, -78],
    [-130, -78],
    [-182, -26],
    [-130, -26],
    [286, -130],
    [286, -78],
    [286, -26],
  ].map(String)
)
// Heights the opening flight, the fights and the skyline were composed for.
const composed = new Map(
  Object.entries({
    '-26,26': 49,
    '26,26': 68,
    '26,-26': 56,
    '-26,-26': 42,
    '26,-78': 74,
    '-26,-78': 60,
    '26,-182': 81,
    '-26,-182': 67,
    '26,-234': 62,
    '26,-286': 60,
    '78,26': 67,
    '130,26': 59,
    '-78,-78': 55,
    '-78,-130': 121,
    '78,-182': 152,
    '130,-78': 34,
    '234,182': 54,
    '130,78': 53,
  })
)

export function layout() {
  const random = rng(33)
  const lots = new Map(),
    towers = [],
    boxes = []
  for (let i = -6; i < 6; i++)
    for (let j = -6; j < 6; j++) {
      const l = lot(i * PITCH + PITCH / 2, j * PITCH + PITCH / 2)
      lots.set(l.slot, l)
    }
  const open = new Set(plots.map(String))
  const plazas = plots.map((p, i) => {
    const l = lots.get(String(p)),
      [w, d] = fit(l, 34, 34)
    // The second square is given over to the ramp that winds up through it.
    return { ...l, half: Math.min(w, d) / 2, open: i === 1 }
  })
  // Blocks with shops or passages stay square inside. Work out their footprints
  // first, because the gap between two of them limits how far a bridge can climb.
  const shops = members(),
    sizes = new Map()
  for (const l of lots.values()) {
    const w = 28 + Math.floor(random() * 6),
      d = 29 + Math.floor(random() * 5),
      h = 24 + Math.round(random() ** 1.55 * 84)
    if (open.has(l.slot) || reserved.has(l.slot) || vacant.has(l.slot)) continue
    sizes.set(l.slot, l.slot === '-26,26' ? [24, 34, h] : [...fit(l, w, d), h])
  }
  const front = fronts()
  const floors = heights(
    rng(8),
    open,
    (a, b) => {
      const p = lots.get(a),
        q = lots.get(b),
        across = p.v === q.v ? 0 : 1
      // Terraces that reach towards each other shorten the bridge between them.
      const side = across ? (q.v > p.v ? 0 : 2) : q.u > p.u ? 1 : 3
      const decks = Number(front.get(a) === side) + Number(front.get(b) === (side + 2) % 4)
      return Math.max(
        3.4,
        Math.hypot(p.x - q.x, p.z - q.z) - (sizes.get(a)[across] + sizes.get(b)[across]) / 2 - depth * decks
      )
    },
    (slot) => (composed.has(slot) && !crowned.has(slot) ? composed.get(slot) - 11.6 : 50)
  )
  for (const [slot, [w, d, h]] of sizes) {
    const levels = shops.has(slot) ? floors.get(slot) : null
    const least = levels ? levels[2] + 12.4 : 0
    const top = crowned.has(slot) ? Math.max(least, 46 + (h % 9)) : Math.max(least, composed.get(slot) ?? h)
    const b = block(lots.get(slot), w, d, 0, top)
    if (levels) b.floors = levels
    towers.push(b)
    boxes.push(b)
  }
  const city = { towers, boxes, plazas, lots }
  Object.assign(city, commerce(city))
  city.rails = rails()
  for (const r of city.rails) boxes.push(...r.boxes)
  // Scenery beyond the edge of the district, so it has no solid parts.
  city.viaducts = viaducts(city.rails)
  city.tracks = tracks(city.rails, city.viaducts)
  reshape(city, rng(2089))
  city.promenades = promenades(city, rng(77))
  city.bridges = bridges(city, rng(451))
  pylons(city)
  // Cars climb between three levels, in the gaps the walkways leave.
  city.roads = roads(city)
  // Every walkway that can carry a route label.
  city.ribbons = [
    ...city.links,
    ...city.crossings.map((c) => c.bridge),
    ...city.rails,
    ...city.promenades,
    ...city.bridges,
    city.park,
  ]
  // Solid walls only, for hiding crowds and picking grips.
  const loose = new Set([...city.ribbons.flatMap((r) => r.boxes)])
  city.walls = boxes.filter((b) => b.attach && !loose.has(b)).concat(city.park.boxes)
  return city
}
