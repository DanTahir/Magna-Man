import { centre, unwarp } from './plan.js'

// One street is water, and it winds with the plan. Bridges carry the cross
// streets, and the channel floor sits a metre down so the suit wades instead of
// walking on the surface. Past the ring road the district meets the bay.
export const canal = { v: 104, half: 4.8, floor: -1.05, bridge: 9.4, end: 318 }
export const bay = 324

// Signed distance from the middle of the channel and how far along it a point is.
export function channel(x, z) {
  const line = centre(true, canal.v),
    n = line.count - 2
  let i = Math.max(0, Math.min(n, Math.round((x + 340) / line.step)))
  while (i < n && line.x[i + 1] <= x) i++
  while (i > 0 && line.x[i] > x) i--
  const dx = x - line.x[i],
    dz = z - line.z[i]
  return { d: dz * line.tx[i] - dx * line.tz[i], u: i * line.step - 340 + dx * line.tx[i] + dz * line.tz[i] }
}
export function groundAt(x, z) {
  if (Math.max(Math.abs(x), Math.abs(z)) > 296) {
    const [u, v] = unwarp(x, z)
    if (Math.max(Math.abs(u), Math.abs(v)) > bay) return canal.floor
  }
  const { d, u } = channel(x, z)
  if (Math.abs(d) > canal.half || Math.abs(u) > canal.end) return 0
  const cross = Math.abs(((((u + 26) % 52) + 52) % 52) - 26)
  return cross < canal.bridge ? 0 : canal.floor
}
