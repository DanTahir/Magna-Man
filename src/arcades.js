import { passageSurfaces } from './passageSurfaces.js'
import { clearance, opening } from './skyways.js'

const neon = ['hot', 'cyan', 'jade']
const rail = ['bronze', 'frame', 'bronze']

// Every span uses the same frame as its collision hull. Local +Z follows the
// route and +X points at its right wall when looking toward the negative end.
export function arcades(scene, city, place, panel, assets) {
  function frame(p) {
    const m = { ...p, s: p.dx, c: p.dz, angle: Math.atan2(p.dx, p.dz) }
    function piece(name, u, h, v, turn = 0, ...dimensions) {
      place(
        name,
        p.x + p.dz * u + p.dx * v,
        p.y + h,
        p.z - p.dx * u + p.dz * v,
        turn + m.angle,
        ...dimensions
      )
    }
    function box(name, u, h, v, w, height, d, roll = 0) {
      piece(name, u, h, v, 0, w, height, d, roll)
    }
    return { m, piece, box }
  }
  for (const p of city.passages) {
    const { m, piece, box } = frame(p)
    const { length, tier, id } = p
    const half = length / 2,
      edge = opening / 2
    const bays = Math.round(length / 5)
    const strip = neon[tier]
    for (const s of [-1, 1]) {
      const yaw = s < 0 ? Math.PI : 0
      piece('Gate' + tier, 0, 0, s * half, yaw)
      panel(m, 0, 9.095, s * (half + 0.815), 7.52, 0.994, 1, 24 + tier, m.angle + yaw)
      // The cladding stops just behind the glazing. The opening is empty
      // all the way to the far bridge, including above the shop canopies.
      box('ledge', s * edge, clearance / 2, 0, 0.083, clearance, length)
      box('frame', s * (edge - 0.055), 6.8, 0, 0.09, 3.35, length)
      for (const height of [5.36, 7.86]) {
        box(rail[tier], s * (edge - 0.116), height, 0, 0.146, 0.255, length)
        box(strip, s * (edge - 0.198), height + 0.018, 0, 0.047, 0.057, length)
      }
      const bay = (length - 1) / 3
      for (let k = 0; k < 3; k++) {
        const v = bay * (k - 1),
          turn = (-s * Math.PI) / 2
        const index = (id * 3 + k + (s > 0 ? 2 : 0)) % 6
        piece('Shop' + tier, s * (edge - 0.04), 0, v, turn, bay / 9, 1, 0.69)
        panel(m, s * (edge - 0.15), 1.735, v, bay * 0.933, 3.11, 0, index, m.angle + turn)
        panel(m, s * (edge - 0.26), 3.93, v, bay * 0.931, 1.18, 1, 6 * tier + index, m.angle + turn)
        box('frame', s * (edge - 0.15), 0.098, v, 0.31, 0.194, bay)
        box(strip, s * (edge - 0.307), 0.132, v, 0.032, 0.052, bay - 0.23)
      }
      for (let n = 0; n < bays; n++) {
        const v = ((n + 0.5) * length) / bays - half
        const w = length / bays - 0.38
        // A clerestory with inset louvers and intermittent uplighting.
        box('ledge', s * (edge - 0.112), 6.65, v, 0.087, 1.74, w)
        for (let j = 0; j < 4; j++)
          box(
            j === 1 && n % 2 ? 'ice' : rail[tier],
            s * (edge - 0.187),
            6.04 + j * 0.35,
            v,
            0.092,
            0.087,
            w - 0.36
          )
      }
    }
    for (let i = 1; i < bays; i++) piece('Rib' + tier, 0, 0, (i * length) / bays - half)
  }
  for (const p of city.links) {
    const { piece, box } = frame(p)
    const { width, length, tier } = p
    const edge = width / 2 - 0.14,
      half = length / 2
    const strip = neon[tier],
      metal = rail[tier]
    box('ledge', 0, -0.534, 0, width, 1.061, length)
    if (p.junction) {
      // Four cabinets face inward, leaving both routes open.
      for (const s of [-1, 1])
        for (const t of [-1, 1]) {
          const u = s * 5.37,
            v = t * 5.37
          box('frame', u, 0.119, v, 2.86, 0.238, 2.86)
          box(strip, u, 0.164, v, 2.9, 0.043, 2.9)
          box('ledge', u, 0.27, v, 2.66, 0.066, 2.66)
          piece('Stand1', u, 0.303, v, Math.atan2(-s, -t), 0.82, 0.82, 0.82)
        }
      continue
    }
    const count = Math.ceil(length / 3.1),
      pitch = length / count
    for (const s of [-1, 1]) {
      const u = edge * s
      box(metal, u, -0.72, 0, 0.38, 0.54, length)
      box(strip, u, -0.32, 0, 0.41, 0.137, length)
      box('frame', u, 0.135, 0, 0.255, 0.27, length)
      for (const h of [0.43, 0.92]) box(metal, u, h, 0, 0.125, 0.09, length)
      box(strip, u, 0.84, 0, 0.072, 0.046, length)
      for (let i = 0; i <= count; i++) {
        const v = i * pitch - half
        box('frame', u, 0.47, v, 0.182, 0.95, 0.156)
        if (i === count) continue
        const angle = Math.atan2(1.19, pitch)
        const diag = Math.hypot(1.19, pitch)
        piece('slab', u, -1.44, v + pitch / 2, -Math.PI / 2, diag, 0.15, 0.16, (i % 2 ? 1 : -1) * angle)
      }
      box('ledge', u, -2.04, 0, 0.29, 0.214, length)
      box(strip, u, -2.14, 0, 0.16, 0.036, length)
    }
    for (let i = 0; i <= count; i += 2) box('frame', 0, -1.023, i * pitch - half, width, 0.263, 0.249)
  }
  return passageSurfaces(scene, city, assets)
}
