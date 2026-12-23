import { commerce } from './levels.js'
import { solid } from './motion.js'
import { reshape } from './forms.js'
export function rng(seed) {
  return () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
}
export function layout() {
  const random = rng(33),
    towers = [],
    decks = [],
    boxes = []
  function add(x, z, w, d, h, base = 0, attach = true) {
    const b = solid(x, base + h / 2, z, w, h, d, attach)
    boxes.push(b)
    if (attach) towers.push(b)
    else decks.push(b)
    return b
  }
  const plazas = [
    { x: 78, z: 78 },
    { x: -78, z: -26 },
    { x: 130, z: 130 },
    { x: 130, z: -182 },
  ]
  for (let i = -6; i < 6; i++)
    for (let j = -6; j < 6; j++) {
      const x = i * 52 + 26,
        z = j * 52 + 26
      const w = 28 + Math.floor(random() * 7),
        d = 29 + Math.floor(random() * 6)
      let h = 22 + Math.round(random() ** 1.55 * 103)
      if (i === -1 && j === 0) {
        add(x, z, 24, 34, 49)
        continue
      }
      if ((i === 0 || i === -1) && j < 0) h = [0, 56, 74, 44, 81, 62, 90][-j] - (i === -1 ? 14 : 0)
      if ((i === -5 || i === -4) && j === 4) h = 52
      if (i === 1 && j === 0) h = 67
      if (i === 2 && j === 0) h = 59
      if (i === -2 && j === -2) h = 55
      if (i === 4 && j === 3) h = 53
      if (i === 3 && j === 3) h = 54
      if (i === 1 && j === -2) h = 137
      if (i === -2 && j === -3) h = 121
      if (i === 1 && j === -4) h = 152
      if (i === 0 && j === 0) h = 68
      if (i === -2 && j === 1) h = 32
      if (i === 2 && j === -2) h = 34
      if (i === 0 && j === -3) h = 29
      // Hollow plazas and a cluster of stepped roofs around the central avenue.
      if (plazas.some((p) => p.x === x && p.z === z)) continue
      if (h > 88 && random() < 0.6) {
        const base = x === -78 || x === 234 ? 52 : 46
        add(x, z, w, d, base)
        add(x, z, w - 6, d - 6, h - base, base)
      } else add(x, z, w, d, h)
    }
  for (const [x, z, h, flip] of [
    [0, -78, 21],
    [0, 130, 17],
    [104, -130, 25],
    [-104, 130, 33],
    [-156, -78, 24],
    [156, 78, 22],
    [-52, -182, 20],
    [78, -52, 23, 1],
    [-78, 104, 17, 1],
    [26, 156, 22, 1],
  ]) {
    add(x, z, flip ? 7 : 34, flip ? 34 : 7, 1.6, h - 1.6, false)
  }
  // Two elevated rapid transit lines.
  add(-156, 0, 5.5, 648, 1.7, 13, false)
  add(0, -156, 648, 5.5, 1.7, 17, false)
  const city = { towers, decks, boxes, plazas, ...commerce(towers, boxes, plazas) }
  return reshape(city, rng(2089))
}
