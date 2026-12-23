import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Vector3 } from 'three'
import { layout } from '../src/city.js'
import { entrance } from '../src/levels.js'
import { clearance, opening, promenade } from '../src/skyways.js'
import { advance, anchor, newPlayer, ray, STEP } from '../src/motion.js'

const city = layout()
const axis = (p) => new Vector3(p.dx, 0, p.dz)
const move = (d) => ({ x: 0, z: 1, yaw: Math.atan2(d.x, -d.z), pitch: 0 })

test('open passages admit sightlines and leave solid, grippable sides and ceilings', () => {
  assert.deepEqual(
    [0, 1, 2].map((i) => city.passages.filter((p) => p.tier === i).length),
    [5, 8, 13]
  )
  for (const p of city.passages) {
    const d = axis(p),
      side = new Vector3(p.dz, 0, -p.dx)
    const center = new Vector3(p.x, p.y + 1, p.z)
    for (const offset of [-3, 0, 3]) {
      const from = center
        .clone()
        .addScaledVector(d, -p.length / 2 - 1)
        .addScaledVector(side, offset)
      for (const height of [1.1, 5.5, 7.5]) {
        from.y = p.y + height
        assert.equal(ray(city.boxes, from, d, p.length + 2, 0.39), null, 'blocked at ' + from.toArray())
      }
    }
    for (const s of [1, -1]) {
      const hit = ray(city.boxes, center, side.clone().multiplyScalar(s))
      assert.ok(hit.box.attach && city.walls.includes(hit.box))
      assert.equal(hit.dist, opening * 0.5)
    }
    const target = anchor(city.boxes, center, move(d).yaw, Math.PI / 3)
    assert.ok(city.walls.includes(target.box))
    assert.equal(target.point.y, p.y + clearance)
  }
})

test('a runner can cross each entire route in both directions without a jump or drop', () => {
  const upper = city.routes.filter((p) => p.tier)
  assert.equal(upper.length, 9)
  assert.ok(upper.some((r) => r.length > 320))
  assert.equal(city.links.filter((b) => b.junction).length, 1)
  for (const r of city.routes)
    for (const sign of [-1, 1])
      for (const lane of [-1.6, 0, 1.6]) {
        const d = axis(r).multiplyScalar(sign),
          keys = move(d)
        const start = new Vector3(r.x + lane * r.dz, r.y + 1, r.z - lane * r.dx)
        if (sign < 0) start.addScaledVector(d, -r.length)
        const a = newPlayer()
        a.p.copy(start)
        for (let i = 0; i < Math.ceil(r.length / (12 * STEP)) + 10; i++) {
          advance(a, keys, city.boxes, STEP)
          if (!a.ground || a.p.y !== r.y + 1 || a.wall) assert.fail('obstruction near ' + a.p.toArray())
        }
        const end = start.addScaledVector(d, r.length)
        assert.ok(a.p.distanceTo(end) < 0.25, 'route ends early at ' + a.p.toArray())
      }
})

test('airborne traversal clears both ends of every arcade at swing speeds', () => {
  for (const p of city.passages)
    for (const s of [-1, 1]) {
      const center = new Vector3(p.x, p.y + 3.5, p.z)
      const d = axis(p).multiplyScalar(s),
        keys = move(d)
      const a = newPlayer()
      a.p.copy(center).addScaledVector(d, -p.length / 2 - 0.8)
      a.ground = false
      a.v.copy(d).multiplyScalar(36).setY(11)
      const progress = () => a.p.clone().sub(center).dot(d)
      for (let i = 0; i < 125 && progress() < p.length / 2 + 0.5; i++) {
        advance(a, keys, city.boxes, STEP)
        assert.equal(a.wall, null)
        assert.equal(a.ground, false)
        assert.ok(a.p.y < p.y + clearance - 1)
      }
      assert.ok(progress() >= p.length / 2 + 0.5)
    }
})

test('the lift shortcut lands outside the opening, facing down the same level', () => {
  for (const m of city.markets) {
    const exit = entrance(m)
    if (!m.gate) {
      assert.equal(exit, null)
      continue
    }
    const a = newPlayer()
    a.p.copy(exit)
    assert.equal(a.p.y, m.y + 1)
    assert.equal(promenade(city, a.p), null)
    const keys = { x: 0, z: 1, yaw: exit.yaw, pitch: 0 }
    for (let i = 0; i < 110; i++) advance(a, keys, city.boxes, STEP)
    assert.deepEqual(promenade(city, a.p), { tier: m.tier, label: 'PASSAGE' })
  }
})

test('holding swing through a gate releases each short line before it pulls the runner backwards', () => {
  for (const p of city.passages)
    for (const sign of [-1, 1])
      for (const speed of [0, 31]) {
        const d = axis(p).multiplyScalar(sign)
        const center = new Vector3(p.x, p.y + (speed ? 3 : 1), p.z)
        const a = newPlayer()
        a.p.copy(center).addScaledVector(d, -p.length / 2 - 3)
        a.ground = speed === 0
        a.v.copy(d).multiplyScalar(speed)
        const keys = { ...move(d), swing: true, pitch: 0.08 }
        const progress = () => a.p.clone().sub(center).dot(d)
        for (let i = 0; i < 240 && progress() < p.length / 2 + 0.5; i++) {
          advance(a, keys, city.boxes, STEP)
          if (i === 0) {
            assert.equal(a.rope?.box.passage, p)
            assert.ok(Math.abs(a.rope.point.y - p.y - clearance) < 1e-6)
          }
          assert.ok(a.v.dot(d) > 0)
          assert.equal(a.wall, null)
        }
        assert.ok(progress() >= p.length / 2 + 0.5)
      }
})

test('the route label follows a swing across the open gap at the starting lift', () => {
  for (const tier of [1, 2]) {
    const exit = entrance(city.markets[tier])
    const a = newPlayer()
    a.p.copy(exit)
    const steps = []
    for (let i = 0; i < 280; i++) {
      advance(a, { x: 0, z: 1, swing: true, yaw: exit.yaw, pitch: 0.08 }, city.boxes, STEP)
      const name = promenade(city, a.p)?.label
      if (name && steps.at(-1) !== name) steps.push(name)
    }
    assert.deepEqual(steps, ['PASSAGE', 'BRIDGE', 'PASSAGE'])
  }
})
