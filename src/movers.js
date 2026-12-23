import { Vector3 as V } from 'three'
import { solid } from './motion.js'

// A few boxes in the collision list move with nearby vehicles, so a hovercar
// roof is a real floor and an airship hull is a real wall.
export function movers(boxes, count) {
  return Array.from({ length: count }, () => {
    const b = solid(0, -500, 0, 1, 1, 1, false)
    b.velocity = new V()
    b.move = (x, y, z, w, h, d) => {
      Object.assign(b, { x, y, z, w, h, d })
      b.lo[0] = x - w / 2
      b.lo[1] = y - h / 2
      b.lo[2] = z - d / 2
      b.hi[0] = x + w / 2
      b.hi[1] = y + h / 2
      b.hi[2] = z + d / 2
    }
    boxes.push(b)
    return b
  })
}
