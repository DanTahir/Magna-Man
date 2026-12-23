import { mix, ease } from './plan.js'
import { path, ribbon } from './ribbons.js'

// Both transit lines leave the district over open water. Each end is carried out
// on stays from two tall masts and curves away into the haze.
const span = 610

export function viaducts(rails) {
  const list = []
  for (const [i, r] of rails.entries())
    for (const [j, end] of [r.list[0], r.list.at(-1)].entries()) {
      const out = j ? 1 : -1
      let heading = Math.atan2(end.tx * out, end.tz * out),
        { x, z } = end
      const points = [{ x, y: end.y, z, tx: end.tx * out, tz: end.tz * out }]
      const bend = [0.0011, -0.0009, 0.0012, -0.0011][i * 2 + j]
      for (let s = 6; s <= span; s += 6) {
        heading += bend * 6 * ease((s - 40) / 200)
        x += Math.sin(heading) * 6
        z += Math.cos(heading) * 6
        points.push({ x, y: mix(end.y, end.y + 7, ease(s / 260)), z })
      }
      const v = ribbon(points, { width: r.width, thick: r.thick, kind: 'rail', tier: r.tier })
      list.push({ ...v, across: r.across, rail: i, masts: [92, 292, 492], posts: [] })
    }
  return list
}
// The whole ride, from haze to haze, for the trains.
export const tracks = (rails, list) =>
  rails.map((r, i) => {
    const [a, b] = list.filter((v) => v.rail === i)
    const points = [...a.list.slice(1).reverse(), ...r.list, ...b.list.slice(1)]
    return path(points.map(({ x, y, z }) => ({ x, y, z })))
  })
