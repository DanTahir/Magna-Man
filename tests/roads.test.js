import test from 'node:test'
import assert from 'node:assert/strict'
import { layout } from '../src/city.js'
import { advance, newPlayer, STEP } from '../src/motion.js'
import { centre, lane, street } from '../src/plan.js'
import { SIDE, taken } from '../src/roads.js'
import { follow, round, touching } from './helpers.js'

const city = layout()

test('every raised road is a closed loop that climbs through three levels', () => {
  assert.equal(city.roads.length, 3)
  for (const { loop, label } of city.roads) {
    const { list } = loop
    const ends = [list[0], list.at(-1)]
    assert.ok(Math.hypot(ends[0].x - ends[1].x, ends[0].z - ends[1].z) < 0.01, label + ' closes')
    assert.equal(ends[0].y, 0)
    // Cars share the street, the height of the first walkways and that of the upper ones.
    for (const [low, high] of [
      [-0.01, 0.01],
      [8, 9],
      [26.5, 30],
    ]) {
      const at = list.filter((p) => p.y >= low && p.y <= high).length * (loop.length / list.length)
      assert.ok(at > 9, `${label} runs at ${low} to ${high} m for only ${at.toFixed(0)} m`)
    }
    for (let i = 1; i < list.length; i++) {
      const [a, b] = [list[i - 1], list[i]]
      assert.ok(Math.abs(b.y - a.y) / (b.s - a.s) < 0.17, label + ' is too steep at ' + round(b))
      assert.ok(b.tx * a.tx + b.tz * a.tz > 0.97, label + ' kinks at ' + round(b))
    }
  }
})

test('nothing stands in the lanes of a raised road or hangs low over them', () => {
  for (const { loop, boxes, label } of city.roads) {
    const own = new Set(boxes)
    for (let s = 0; s < loop.length; s += 1.5)
      for (const side of [-SIDE, SIDE]) {
        const p = loop.at(s, side)
        // A column may stand on the middle line, where no car goes.
        for (const h of [0.9, 1.5, 2.2]) {
          const hit = touching(city.boxes, { x: p.x, y: p.y + h, z: p.z }, 0.72).filter(
            (b) => !own.has(b) && b.hi[1] > p.y + 0.3
          )
          assert.ok(!hit.length, `${label} blocked at ${round(p)}`)
        }
      }
  }
})

test('street lanes stay clear of ramps, columns and the feet of the High Line', () => {
  for (const across of [true, false])
    for (let line = -260; line <= 260; line += 52) {
      if (street(across, line) !== 'road') continue
      for (const side of taken(across, line) ? [-4.8, 4.8] : [-4.8, -1.76, 1.76, 4.8])
        for (let t = -300; t <= 300; t += 1.5) {
          const p = lane(centre(across, line), t, side, {})
          const hit = touching(city.boxes, { x: p.x, y: 0.75, z: p.z }, 0.72).filter((b) => b.hi[1] > 0.12)
          assert.ok(!hit.length, `lane ${side} of ${line} blocked at ${round({ ...p, y: 0 })}`)
        }
    }
})

test('the suit can run up every ramp and along the whole road', () => {
  for (const r of city.roads)
    for (const way of [1, -1]) {
      const { arrived, a } = follow(r, city.boxes, {
        way,
        side: way * -SIDE,
        each: (p) => assert.ok(p.ground && !p.wall, `${r.label} gap near ${round(p.p)}`),
      })
      assert.ok(arrived, `${r.label} stuck at ${round(a.p)}`)
    }
})

test('a fall from above lands on the road, and a jump from below stops under it', () => {
  const r = city.roads[0]
  const p = r.loop.at(300, SIDE)
  const a = newPlayer(),
    keys = { yaw: 0, pitch: 0, x: 0, z: 0 }
  a.p.set(p.x, p.y + 9, p.z)
  for (let i = 0; i < 240; i++) advance(a, keys, city.boxes, STEP)
  assert.ok(a.ground && Math.abs(a.p.y - 1 - p.y) < 0.05)
  a.p.set(p.x, p.y - r.thick - 1.4, p.z)
  a.v.set(0, 30, 0)
  a.ground = false
  for (let i = 0; i < 20; i++) advance(a, keys, city.boxes, STEP)
  assert.ok(a.p.y + 1 < p.y - r.thick + 0.05)
})
