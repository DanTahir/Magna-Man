// The city is drawn on a square plan and then bent. Everything keeps simple plan
// coordinates (u east, v south, one block every 52 m) and `warp` carries them into
// the world, so streets, facades, traffic, rails and water all curve together.
export const PITCH = 52
export const EDGE = 350

export const ease = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t))
export const mix = (a, b, t) => a + (b - a) * t

// Square rings of streets close into circles around the Halo.
export const circus = { u: -208, v: -208, ring: 52, plaza: 43, fade: 130 }
// A pedestrian cut runs corner to corner through four blocks and Koi Court.
export const cut = { u0: 52, v0: -104, u1: 260, v1: -312, half: 9.4 }
function morph(u, v) {
  const a = u - circus.u,
    b = v - circus.v
  const r = Math.max(Math.abs(a), Math.abs(b))
  if (r >= circus.fade || !r) return [u, v]
  const t = 1 - ease((r - circus.ring) / (circus.fade - circus.ring))
  const k = (r / Math.hypot(a, b)) ** t
  return [circus.u + a * k, circus.v + b * k]
}
// Two swirls turn whole neighbourhoods without shearing their corners, and a
// slower wave on top keeps any two streets from bending alike. The numbers come
// from a search for strong curves that leave the shopping lots nearly square.
// size, u wave, v wave, u and v centre, then the drift added along x and z.
const west = [1096, 0.01863, 0.01867, -284.7, -49.9, -2.84, -18.87]
const east = [580, 0.0228, 0.01296, 271.4, 109.9, 11.4, 10.4]
// The avenue stays dead straight from the first rooftop to the northern edge,
// and so does everything the opening flight passes.
function reach(u, v) {
  const south = 1 - ease((v - 46) / 234)
  return (
    (1 - (1 - ease((Math.abs(u) - 44) / 180)) * south) *
    ease((Math.hypot(u - circus.u, v - circus.v) - 60) / 69)
  )
}
function swirl(u, v) {
  const k = reach(u, v)
  if (!k) return 0
  const wave = ([size, a, b, cu, cv]) => size * Math.cos(a * (u - cu)) * Math.cos(b * (v - cv))
  return k * mix(wave(west), wave(east), ease((u + 90) / 180))
}
export function warp(u, v) {
  const [a, b] = morph(u, v)
  const k = reach(a, b),
    h = 0.5
  if (!k && !reach(a + h, b) && !reach(a - h, b) && !reach(a, b + h)) return [a, b]
  const side = ease((a + 90) / 180)
  return [
    a + swirl(a, b + h) - swirl(a, b - h) + k * mix(west[5], east[5], side) * Math.sin(b * 0.02262 + 0.893),
    b - swirl(a + h, b) + swirl(a - h, b) + k * mix(west[6], east[6], side) * Math.sin(a * 0.01596 + 0.313),
  ]
}

// World to plan, by damped Newton steps.
export function unwarp(x, z) {
  let u = x,
    v = z
  for (let i = 0; i < 24; i++) {
    const [a, b] = warp(u, v)
    const ex = x - a,
      ez = z - b
    if (Math.abs(ex) + Math.abs(ez) < 1e-5) break
    const { ux, uz, vx, vz } = basis(u, v, 0.05)
    const det = ux * vz - uz * vx
    const k = Math.min(1, 20 / Math.hypot(ex, ez))
    u += (k * (ex * vz - ez * vx)) / det
    v += (k * (ez * ux - ex * uz)) / det
  }
  return [u, v]
}

// How the plan's axes land in the world around one point.
export function basis(u, v, h = 0.5) {
  const [ax, az] = warp(u - h, v),
    [bx, bz] = warp(u + h, v),
    [cx, cz] = warp(u, v - h),
    [dx, dz] = warp(u, v + h)
  const k = 1 / (2 * h)
  return { ux: (bx - ax) * k, uz: (bz - az) * k, vx: (dx - cx) * k, vz: (dz - cz) * k }
}
// The best rigid frame for something that must not bend. `turn` follows
// three.js rotation.y, and su and sv are the stretch along each plan axis.
export function frame(u, v, reach = 14) {
  const [x, z] = warp(u, v)
  const { ux, uz, vx, vz } = basis(u, v, reach)
  const a = Math.atan2(-uz, ux),
    b = Math.atan2(vx, vz)
  const turn = Math.abs(a + b) < 1e-9 ? 0 : a + 0.5 * Math.atan2(Math.sin(b - a), Math.cos(b - a))
  return { x, z, turn, su: Math.hypot(ux, uz), sv: Math.hypot(vx, vz), skew: Math.abs(b - a) }
}

// Real metres across a street for each plan unit, for streets running along v
// and along u. Carriageways keep one width and the blocks take up the slack.
export function girth(u, v) {
  const { ux, uz, vx, vz } = basis(u, v, 1)
  const area = Math.abs(ux * vz - uz * vx)
  return [area / Math.hypot(vx, vz), area / Math.hypot(ux, uz)]
}

// Two long streets each way belong to people on foot. One more is water.
export const walking = (line) => Math.abs(line) === 208
export function street(across, line) {
  if (across && line === 104) return 'canal'
  return walking(line) ? 'promenade' : 'road'
}
// A point `r` metres out from both streets at a crossing. su and sv pick the corner.
export function corner(u, v, su, sv, r) {
  const e = lane(centre(true, v), u, 0, {}),
    n = lane(centre(false, u), v, 0, {})
  const k = r / Math.max(0.5, Math.abs(e.tx * n.tz - e.tz * n.tx))
  return {
    x: (e.x + n.x) / 2 + k * (su * e.tx + sv * n.tx),
    z: (e.z + n.z) / 2 + k * (su * e.tz + sv * n.tz),
    turn: Math.atan2(-e.tz, e.tx),
  }
}
// Everything in the city that follows a street reads the same smoothed centre
// line, with a sideways direction so that lanes keep their width in bends.
const lines = new Map()
export function centre(across, line) {
  const key = (across ? 'v' : 'u') + line
  if (lines.has(key)) return lines.get(key)
  const step = 2,
    count = 341,
    raw = []
  for (let i = -4; i < count + 4; i++) {
    const t = i * step - 340
    raw.push(across ? warp(t, line) : warp(line, t))
  }
  const list = { across, line, step, count, x: [], z: [], tx: [], tz: [] }
  for (let i = 4; i < count + 4; i++) {
    let x = 0,
      z = 0
    for (let k = -4; k <= 4; k++) {
      const w = (5 - Math.abs(k)) / 25
      x += raw[i + k][0] * w
      z += raw[i + k][1] * w
    }
    const dx = raw[i + 3][0] - raw[i - 3][0],
      dz = raw[i + 3][1] - raw[i - 3][1],
      n = Math.hypot(dx, dz)
    list.x.push(x)
    list.z.push(z)
    list.tx.push(dx / n)
    list.tz.push(dz / n)
  }
  lines.set(key, list)
  return list
}
// Fill `out` with x, z and the direction of travel along +u or +v. `offset` is
// measured in metres towards +v on a cross street and towards +u on the others.
export function lane(list, along, offset, out = {}) {
  const t = Math.max(0, Math.min(list.count - 1.001, (along + 340) / list.step)),
    i = Math.floor(t),
    f = t - i
  let tx = list.tx[i] + (list.tx[i + 1] - list.tx[i]) * f,
    tz = list.tz[i] + (list.tz[i + 1] - list.tz[i]) * f
  const n = Math.hypot(tx, tz) || 1
  tx /= n
  tz /= n
  const k = list.across ? offset : -offset
  out.x = list.x[i] + (list.x[i + 1] - list.x[i]) * f - tz * k
  out.z = list.z[i] + (list.z[i + 1] - list.z[i]) * f + tx * k
  out.tx = tx
  out.tz = tz
  return out
}
