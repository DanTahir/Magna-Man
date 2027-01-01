import * as T from 'three'
import { around } from './motion.js'
import { sculptor, slab } from './walkways.js'

// What you see of a raised road apart from its tarmac: the girder, the walls
// under a ramp, crash barriers, lamps, chevrons round the bends and columns.
const neon = ['hot', 'cyan', 'jade'],
  // The girder stays well under the tarmac, because both bend a little differently.
  // Cut into lengths, so the ones out of sight are never drawn.
  piece = 26

export function roadworks(scene, city, material) {
  const spans = []
  const point = (r, d, o, y) => {
    const p = r.at(d, o)
    return new T.Vector3(p.x, p.y + y, p.z)
  }
  // Lamps only stand where nothing crosses close overhead.
  const open = (r, d) => {
    const p = r.at(d)
    return ![...around(city.boxes, p.x, p.z, 4)].some(
      (b) =>
        !b.velocity &&
        b.lo[1] < p.y + 7 &&
        b.hi[1] > p.y + 0.6 &&
        b.lo[0] < p.x + 4 &&
        b.hi[0] > p.x - 4 &&
        b.lo[2] < p.z + 4 &&
        b.hi[2] > p.z - 4 &&
        !r.boxes.includes(b)
    )
  }
  for (const r of city.roads) {
    const light = neon[r.id % 3],
      h = r.width / 2
    const wall = r.list.map((p) => p.y < r.solid)
    for (let first = 0; first < r.list.length - 1; first += piece) {
      const g = sculptor(),
        last = Math.min(r.list.length - 1, first + piece)
      const part = { list: r.list.slice(first, last + 1), closed: false }
      const filled = part.list.slice(1).map((_, i) => wall[first + i] || wall[first + i + 1])
      // Only points beside a filled stretch belong to the walls, and the reverse.
      const beside = (want) => part.list.map((_, i) => ![filled[i - 1], filled[i]].some((f) => f === want))
      g.loft(
        part,
        (s) => {
          const y = r.at(s).y + 0.06
          return [
            [-h, -y],
            [h, -y],
            [h, -0.07],
            [-h, -0.07],
          ]
        },
        'stone',
        beside(true)
      )
      g.loft(
        part,
        () => [
          [-h * 0.58, -r.thick],
          [h * 0.58, -r.thick],
          [h, -0.42],
          [h, -0.07],
          [-h, -0.07],
          [-h, -0.42],
        ],
        'ledge',
        beside(false)
      )
      const high = part.list.map((p) => p.y < 0.35)
      for (const s of [-1, 1]) {
        // A safety barrier that leans out, with the light tucked under its cap.
        const flip = (list) => (s > 0 ? list : list.map(([x, y]) => [-x, y]).reverse())
        g.loft(
          part,
          () =>
            flip([
              [h - 0.34, 0],
              [h, 0],
              [h, 0.72],
              [h - 0.14, 0.72],
              [h - 0.22, 0.3],
            ]),
          'slab',
          high
        )
        g.loft(part, () => slab(s * (h - 0.07), 0.96, 0.13, 0.1), 'frame', high)
        g.loft(part, () => slab(s * (h - 0.16), 0.66, 0.05, 0.05), light, high)
        g.loft(part, () => slab(s * (h + 0.03), -0.2, 0.07, 0.11), light, high)
      }
      for (let i = first; i < last; i++) {
        const p = r.list[i]
        if (p.y < 0.35) continue
        for (const s of [-1, 1])
          g.strut(point(r, p.s, s * (h - 0.07), 0.7), point(r, p.s, s * (h - 0.07), 0.94), 0.09, 'frame')
        // Arrows point the way round the outside of each bend.
        const a = r.list[Math.max(0, i - 3)],
          b = r.list[Math.min(r.list.length - 1, i + 3)]
        const turn = a.tx * b.tz - a.tz * b.tx
        if (Math.abs(turn) > 0.24 && i % 2) {
          const s = Math.sign(turn)
          for (const [from, to] of [
            [1.08, 1.5],
            [1.92, 1.5],
          ])
            g.strut(
              point(r, p.s - s * 0.3, s * (h - 0.04), from),
              point(r, p.s + s * 0.3, s * (h - 0.04), to),
              0.11,
              'hot',
              0.07
            )
        }
        // A lamp on alternate sides, leaning in over its lane.
        if (i % 12 === 6 && open(r, p.s)) {
          const s = i % 24 === 6 ? 1 : -1
          const foot = point(r, p.s, s * (h - 0.05), -0.4),
            neck = point(r, p.s, s * (h + 0.05), 4.6),
            tip = point(r, p.s, s * (h - 2.1), 5.25)
          g.strut(foot, neck, 0.15, 'frame')
          g.strut(neck, tip, 0.12, 'frame', 0.2)
          g.strut(
            tip.clone().setY(tip.y - 0.09),
            tip
              .clone()
              .lerp(neck, 0.55)
              .setY(tip.y - 0.35),
            0.06,
            'ice',
            0.17
          )
        }
      }
      for (const p of r.posts) {
        const { s } = r.near(p.x, p.z, p.y)
        if (s < r.list[first].s || s >= r.list[last].s) continue
        const top = p.y - r.thick
        g.column(p.x, p.z, 0, top - 0.9, 0.45, 0.4, 'stone', 12)
        g.column(p.x, p.z, top - 0.9, top + 0.05, 0.4, 1.3, 'stone', 12)
        g.column(p.x, p.z, 0.1, 0.9, 0.53, 0.5, 'bronze', 12)
        g.column(p.x, p.z, 2.6, 2.72, 0.47, 0.47, light, 12)
      }
      const geometry = g.geometry()
      const mesh = new T.InstancedMesh(geometry, material, 1),
        still = new T.Matrix4()
      mesh.setMatrixAt(0, still)
      mesh.computeBoundingSphere()
      scene.add(mesh)
      spans.push({ geometry, matrices: [still] })
    }
  }
  return spans
}
