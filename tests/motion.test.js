import test from 'node:test'
import assert from 'node:assert/strict'
import { Vector3 as V } from 'three'
import { layout } from '../src/city.js'
import {
  solid,
  drum,
  turned,
  prism,
  deck,
  topAt,
  press,
  ray,
  anchor,
  STEP,
  advance,
  newPlayer,
  REACH,
} from '../src/motion.js'

const controls = (extra = {}) => ({ yaw: 0, pitch: 0, x: 0, z: 1, swing: true, ...extra })
const { boxes } = layout()

function checkSurface(hit, from) {
  const { point, box, dist } = hit
  assert.ok(box.attach)
  assert.ok(dist <= REACH)
  assert.ok(point.toArray().every((v, i) => v >= box.lo[i] - 1e-5 && v <= box.hi[i] + 1e-5))
  const capped = [box.lo[1], box.hi[1], topAt(box, point.x, point.z)].some(
    (y) => Math.abs(point.y - y) < 1e-4
  )
  if (box.r) assert.ok(capped || Math.abs(Math.hypot(point.x - box.x, point.z - box.z) - box.r) < 1e-5)
  else if (box.sides) {
    const over = box.sides.map(
      ([nx, nz, lean, reach]) => nx * point.x + nz * point.z + lean * point.y - reach
    )
    assert.ok(capped || Math.abs(Math.max(...over)) < 1e-4)
  } else if (box.turn !== undefined) assert.ok(capped || Math.abs(press(box, point, 0).depth) < 1e-5)
  else
    assert.ok(
      point.toArray().some((v, i) => Math.abs(v - box.lo[i]) < 1e-5 || Math.abs(v - box.hi[i]) < 1e-5)
    )
  assert.ok(Math.abs(point.distanceTo(from) - dist) < 1e-5)
}

test('no grip in the sky or beyond reach, even while holding swing', () => {
  assert.equal(anchor([], new V(0, 10, 0), 0, 0), null)
  assert.equal(anchor(boxes, new V(0, 190, 0), 0, 0.85), null)
  assert.equal(anchor([solid(0, 45, -170, 20, 90, 20)], new V(0, 1, 0), 0, 0.57), null)
  const a = newPlayer()
  for (let i = 0; i < 120; i++) advance(a, controls(), [], STEP)
  assert.equal(a.rope, null)
  assert.ok(a.p.y < 29)
})

test('aimed shot hits the nearest facade and a non-building occluder blocks it', () => {
  const tower = solid(0, 31, -32, 15, 62, 16),
    other = solid(0, 40, -62, 20, 80, 22)
  const p = new V(0, 1, 0)
  const hit = anchor([other, tower], p, 0, 0.6)
  checkSurface(hit, p)
  assert.equal(hit.box, tower)
  assert.equal(hit.point.z, -24)
  const obstacle = solid(0, 20, -12, 20, 40, 2, false)
  assert.equal(anchor([tower, obstacle], p, 0, 0.6), null)
})

test('parallel, grazing, and backwards rays', () => {
  const box = solid(0, 1, -10, 4, 2, 4)
  assert.equal(ray([box], new V(2, 1, 0), new V(0, 0, -1)).dist, 8)
  assert.equal(ray([box], new V(3, 1, 0), new V(0, 0, -1)), null)
  assert.equal(ray([box], new V(0, 1, 0), new V(0, 0, 1)), null)
})

test('sample the city from street level through the skyline', () => {
  let n = 0
  for (let x = -156; x <= 156; x += 52)
    for (let y = 2; y < 160; y += 19)
      for (let z = -156; z <= 156; z += 52) {
        const p = new V(x, y, z)
        for (const yaw of [0, 0.73, 1.94, 3, 4.06, 5.7]) {
          const hit = anchor(boxes, p, yaw, 0.1)
          if (!hit) continue
          checkSurface(hit, p)
          assert.equal(ray(boxes, p, hit.point.clone().sub(p).normalize(), hit.dist - 0.001), null)
          n++
        }
      }
  assert.ok(n > 600)
})

test('hold to chain down the starting avenue without clipping a tower or landing', () => {
  const a = newPlayer(),
    k = controls()
  const walls = new Set()
  for (let i = 0; i < 8 / STEP; i++) {
    advance(a, k, boxes, STEP)
    if (a.rope) {
      assert.ok(a.p.distanceTo(a.rope.point) <= a.rope.length + 0.01)
      walls.add(a.rope.box)
    }
    assert.ok(!a.wall && !a.ground)
    assert.ok(a.p.y > 20)
  }
  assert.ok(walls.size >= 6)
  assert.ok(a.p.z < -270)
})

test('on the line, forward winds him up and back lets him down, and neither stops him', () => {
  const fly = (z, seconds = 6) => {
    const a = newPlayer(),
      k = controls({ z })
    let low = Infinity
    for (let i = 0; i < seconds / STEP; i++) {
      advance(a, k, boxes, STEP)
      low = Math.min(low, a.p.y)
      if (a.rope) assert.ok(a.rope.length >= 5 && a.rope.length <= REACH)
    }
    return { y: a.p.y, z: a.p.z, low }
  }
  const [up, level, down] = [1, 0, -1].map((z) => fly(z))
  assert.ok(up.y > level.y + 20, up.y + ' above ' + level.y)
  assert.ok(down.y < level.y - 15, down.y + ' below ' + level.y)
  for (const { z } of [up, level, down]) assert.ok(z < -150, 'keeps moving down the avenue')
  // Letting the line out is no way to hit the street.
  assert.ok(down.low > 2, 'lowest point ' + down.low)
})

test('a single line gets shorter or longer on request', () => {
  const [short, plain, long] = [1, 0, -1].map((z) => {
    const a = newPlayer(),
      k = controls({ z })
    for (let i = 0; i < 1.3 / STEP; i++) advance(a, k, boxes, STEP)
    assert.ok(a.rope?.age > 1.2, 'still on the first line')
    return { length: a.rope.length, y: a.p.y }
  })
  assert.ok(short.length < plain.length - 2, short.length + ' wound in, ' + plain.length + ' left alone')
  assert.ok(long.length > plain.length + 3, long.length + ' paid out, ' + plain.length + ' left alone')
  assert.ok(short.y > plain.y + 2 && long.y < plain.y - 2)
})

test('release keeps momentum, and a timed launch gains height', () => {
  for (const jump of [false, true]) {
    const a = newPlayer(),
      k = controls()
    for (let i = 0; i < 120; i++) advance(a, k, boxes, STEP)
    assert.ok(a.rope)
    const speed = -a.v.z
    k.jump = jump
    k.swing = jump
    advance(a, k, boxes, STEP)
    assert.equal(a.rope, null)
    assert.ok(-a.v.z > speed - 0.2)
    if (jump) assert.ok(a.v.y > 14)
  }
})

test('a high impact costs suit health, a small landing does not', () => {
  for (const [height, damaged] of [
    [9, false],
    [56, true],
  ]) {
    const a = newPlayer()
    a.ground = false
    a.p.set(0, height, 0)
    for (let i = 0; i < 360 && !a.ground; i++) advance(a, controls({ swing: false, z: 0 }), [], STEP)
    assert.ok(a.ground)
    assert.equal(a.hp < 100, damaged)
  }
})

test('round and rotated walls stop rays and runners at their true surface', () => {
  const round = drum(0, 20, -20, 8, 40),
    square = turned(0, 20, -20, 12, 40, 12, Math.PI / 4)
  const p = new V(0, 5, 0),
    north = new V(0, 0, -1)
  assert.ok(Math.abs(ray([round], p, north).dist - 12) < 1e-9)
  assert.ok(Math.abs(ray([square], p, north).dist - (20 - 6 * Math.SQRT2)) < 1e-6)
  // The corner of the envelope is open air for both plans.
  for (const box of [round, square]) assert.equal(ray([box], new V(7.4, 5, -8), north, 6), null)
  for (const box of [round, square]) {
    const a = newPlayer()
    a.p.set(0, 1, -9)
    for (let i = 0; i < 90; i++) {
      advance(a, controls({ swing: false }), [box], STEP)
      assert.ok(press(box, a.p, 0.39).depth < 0.02)
    }
    assert.ok(a.p.y > 1.4, 'climbs the wall')
  }
})

test('leaning and wedge-shaped walls are solid exactly where they are drawn', () => {
  // A triangle that leans in towards a smaller one at the top.
  const base = [
      [-9, -30],
      [0, -14],
      [9, -30],
    ],
    top = [
      [-3, -28],
      [0, -22],
      [3, -28],
    ]
  const wedge = prism(base, 0, 40, true, top)
  const north = new V(0, 0, -1)
  // The front edge starts 14 m away and has moved 4 m back halfway up.
  assert.ok(Math.abs(ray([wedge], new V(0, 0.001, 0), north).dist - 14) < 0.01)
  assert.ok(Math.abs(ray([wedge], new V(0, 20, 0), north).dist - 18) < 1e-6)
  assert.equal(ray([wedge], new V(7, 20, 0), north), null)
  for (const x of [-4, 0, 4]) {
    const a = newPlayer()
    a.p.set(x, 1, -8)
    for (let i = 0; i < 120; i++) {
      advance(a, controls({ swing: false }), [wedge], STEP)
      assert.ok(press(wedge, a.p, 0.39).depth < 0.05)
    }
  }
})

test('boots follow a ramp both ways and step over a kerb, but not over a wall', () => {
  const edge = (z) => [
    [-3, z],
    [3, z],
  ]
  // Up three metres in ten, along the flat, then down again.
  const ramp = [
    deck(edge(-5), edge(-15), 0, 3),
    deck(edge(-15), edge(-25), 3, 3),
    deck(edge(-25), edge(-35), 3, 0),
  ]
  const a = newPlayer()
  a.p.set(0, 1, 0)
  let high = 0
  for (let i = 0; i < 3.4 / STEP; i++) {
    advance(a, controls({ swing: false }), ramp, STEP)
    assert.ok(a.ground, 'left the ground at ' + a.p.z)
    high = Math.max(high, a.p.y)
  }
  assert.ok(Math.abs(high - 4) < 1e-6 && a.p.z < -36 && Math.abs(a.p.y - 1) < 1e-6)
  for (const [height, over] of [
    [0.25, true],
    [0.6, false],
  ]) {
    const b = newPlayer()
    b.p.set(0, 1, 0)
    const kerb = solid(0, height / 2, -8, 6, height, 4, false)
    for (let i = 0; i < 1.4 / STEP; i++) advance(b, controls({ swing: false }), [kerb], STEP)
    assert.equal(b.p.z < -11, over, height + ' m')
  }
})
