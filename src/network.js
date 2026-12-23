import { mix } from './plan.js'

// Shops fill one face of a block on three levels. No two blocks share a floor
// height, so walkways climb and dip between them. Rows are [u, v, side], and
// pairs also face each other across a street and share a bridge on one level.
export const stacks = [
  [26, -26, 3],
  [-26, -78, 2],
  [26, -78, 2],
  [-78, 26, 2],
  [-26, 78, 1],
  [130, 78, 3],
  [78, 130, 2],
  [234, 26, 3],
  [182, 234, 2],
  [286, -234, 3],
  [-286, 78, 1],
  [-78, 286, 2],
  [-130, 26, 1],
  [182, -26, 3],
  [78, 26, 0],
  [234, 234, 2],
  [-26, 130, 0],
  [-26, 286, 2],
  [130, 182, 3],
]
export const pairs = [
  [-26, 26, 1, 2],
  [78, -26, 1, 1],
  [26, -182, 1, 1],
  [26, -234, 2, 2],
  [182, -130, 0, 2],
  [234, 78, 0, 2],
  [26, 182, 1, 1],
  [-130, 130, 0, 1],
  [-286, -78, 0, 2],
  [-286, 234, 0, 1],
  [-78, -234, 0, 2],
]
// Through routes: tier, first block, last block.
export const runs = [
  [2, -130, 26, 234, 26],
  [1, -130, 26, 26, 26],
  [1, 26, -26, 182, -26],
  [1, -26, 78, 130, 78],
  [1, 78, 26, 78, 130],
  [2, -78, -182, -78, 26],
  [2, 234, 78, 234, 234],
  [2, -26, 130, -26, 286],
  [1, 26, 182, 130, 182],
]
// Street arcades stay inside their block: u, v, and whether they run along u.
export const arcades = [
  [-26, 26, 1],
  [26, 26, 1],
  [78, -26, 1],
  [-78, -78, 0],
  [234, 130, 0],
]
export const steps = [
  [0, 1],
  [1, 0],
  [0, -1],
  [-1, 0],
]
const slot = (u, v) => u + ',' + v

// Every block that holds shops or a passage, with the levels it needs.
export function members() {
  const all = new Map()
  const add = (u, v, tier) => {
    const key = slot(u, v)
    if (!all.has(key)) all.set(key, new Set())
    if (tier) all.get(key).add(tier)
  }
  for (const [u, v] of stacks) [1, 2].forEach((t) => add(u, v, t))
  for (const [u, v, side] of pairs)
    for (const k of [0, 52]) [1, 2].forEach((t) => add(u + steps[side][0] * k, v + steps[side][1] * k, t))
  for (const [tier, u, v, eu, ev] of runs)
    for (let k = 0; k <= Math.abs(eu - u) + Math.abs(ev - v); k += 52)
      add(u + Math.sign(eu - u) * k, v + Math.sign(ev - v) * k, tier)
  for (const [u, v] of arcades) add(u, v, 0)
  return all
}

// Which way the shops of each block look.
export function fronts() {
  const all = new Map(stacks.map(([u, v, side]) => [slot(u, v), side]))
  for (const [u, v, side] of pairs) {
    all.set(slot(u, v), side)
    all.set(slot(u + steps[side][0] * 52, v + steps[side][1] * 52), (side + 2) % 4)
  }
  return all
}

// Pick a height for each level of each block, then ease neighbours together
// until every bridge between them can be walked.
export function heights(random, open, gap, limit = () => 50) {
  const found = new Map()
  for (const key of members().keys())
    if (!open.has(key)) found.set(key, [0, mix(12.5, 24.5, random()), mix(31, 50, random())])
  // The first rooftop, its lift and the opening view stay where they were.
  const fixed = new Map([['-26,26', [0, 18, 38]]])
  for (const [key, y] of fixed) found.set(key, [...y])
  const edges = []
  for (const [u, v, side, tier] of pairs)
    edges.push([slot(u, v), slot(u + steps[side][0] * 52, v + steps[side][1] * 52), tier])
  for (const [tier, u, v, eu, ev] of runs) {
    let last = null
    for (let k = 0; k <= Math.abs(eu - u) + Math.abs(ev - v); k += 52) {
      const key = slot(u + Math.sign(eu - u) * k, v + Math.sign(ev - v) * k)
      if (!open.has(key) && last) edges.push([last, key, tier])
      if (!open.has(key)) last = key
    }
  }
  for (let pass = 0; pass < 400; pass++) {
    for (const [a, b, tier] of edges) {
      const p = found.get(a),
        q = found.get(b),
        most = 0.2 * gap(a, b)
      const over = Math.abs(p[tier] - q[tier]) - most
      if (over <= 0) continue
      const push = Math.sign(p[tier] - q[tier]) * over
      const pin = fixed.has(a) ? 1 : fixed.has(b) ? 0 : 0.5
      p[tier] -= push * (1 - pin)
      q[tier] += push * pin
    }
    // Leave a storey of tower between the two upper levels, and a roof above them.
    for (const [key, y] of found) {
      if (fixed.has(key)) continue
      if (y[2] - y[1] < 15) {
        y[1] -= (15 - y[2] + y[1]) / 2
        y[2] = y[1] + 15
      }
      y[1] = Math.max(11.4, y[1])
      y[2] = Math.min(limit(key), y[2])
    }
  }
  for (const y of found.values()) for (const t of [1, 2]) y[t] = Math.round(y[t] * 20) / 20
  return found
}
