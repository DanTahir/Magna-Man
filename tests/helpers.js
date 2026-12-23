import { advance, around, newPlayer, press, STEP } from '../src/motion.js'
import { Vector3 } from 'three'

// The game asks for raw mouse input. That reaches even a hidden browser from the
// real mouse, so a hand on it can turn the camera in the middle of a check. Plain
// pointer lock leaves only the movements a test makes itself.
export const steady = (page) =>
  page.addInitScript(() => {
    const lock = Element.prototype.requestPointerLock
    Element.prototype.requestPointerLock = function () {
      return lock.call(this)
    }
  })

// Run along a walkway the way a player would: hold forward and keep looking at a
// point a little further on. `side` picks a lane and `way` the direction.
export function follow(line, boxes, { way = 1, side = 0, lead = 1.5, each = () => {} } = {}) {
  const a = newPlayer(),
    at = {},
    keys = { yaw: 0, pitch: 0, x: 0, z: 1 }
  let s = way > 0 ? 0 : line.length
  line.at(s, side, at)
  a.p.set(at.x, at.y + 1, at.z)
  const finish = { ...line.at(line.length - s, side) }
  const limit = Math.ceil((line.length * 1.12) / (12 * STEP)) + 90
  for (let i = 0; i < limit; i++) {
    const here = line.near(a.p.x, a.p.z, a.p.y - 1)
    s = here.s
    if (Math.hypot(a.p.x - finish.x, a.p.z - finish.z) < 0.6) return { a, arrived: true, s }
    line.at(s + way * lead, side, at)
    // The last stretch heads straight for the finish.
    if (way > 0 ? s > line.length - lead : s < lead) Object.assign(at, finish)
    keys.yaw = Math.atan2(at.x - a.p.x, a.p.z - at.z)
    advance(a, keys, boxes, STEP)
    each(a, line.near(a.p.x, a.p.z, a.p.y - 1), i)
  }
  return { a, arrived: false, s }
}

// Everything solid that comes within r of a point, apart from traffic.
const probe = new Vector3()
export function touching(boxes, { x, y, z }, r) {
  probe.set(x, y, z)
  return [...around(boxes, x, z, r)].filter(
    (b) => !b.velocity && y + r > b.lo[1] && y - r < b.hi[1] && press(b, probe, r).depth > 0
  )
}
export const round = (p) => [p.x, p.y, p.z].map((v) => +v.toFixed(1)).join()
