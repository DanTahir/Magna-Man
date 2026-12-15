import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Group, Vector3 } from 'three'
import { poseHero } from '../src/actors.js'
import { newPlayer, forward } from '../src/motion.js'

function rig() {
  const hero = new Group()
  hero.j = {}
  for (const key of [
    'body',
    'head',
    'sword',
    ...['arm', 'fore', 'leg', 'shin'].flatMap((k) => [k + 'L', k + 'R']),
  ]) {
    hero.j[key] = new Group()
    hero.add(hero.j[key])
  }
  return hero
}
const bearing = (hero) => new Vector3(0, 0, -1).applyQuaternion(hero.quaternion).setY(0).normalize()
test('flight follows velocity in every quadrant while leaning, firing, switching hands and releasing', () => {
  const hero = rig(),
    a = newPlayer()
  a.ground = false
  for (let i = 0; i < 360; i++) {
    const yaw = (i * Math.PI) / 90
    const d = forward(yaw)
    a.v
      .copy(d)
      .multiplyScalar(25)
      .setY(27 * Math.sin(yaw))
    a.rope = i % 6 ? { point: new Vector3(6, 62, 44), age: 0.4 } : null
    a.hand = i % 2 ? -1 : 1
    a.fire = i % 4 ? 0.08 : 0
    a.blade = i % 5 ? 0 : 0.14
    poseHero(hero, a, { yaw: -yaw + 0.72, pitch: 0.3 }, i / 60, 1 / 60)
    assert.ok(bearing(hero).dot(d) > 0.999999, 'bearing at step ' + i)
  }
})
test('at the apex, camera motion does not turn the suit', () => {
  const hero = rig(),
    a = newPlayer()
  a.ground = false
  a.v.set(-12, 10, 17)
  poseHero(hero, a, { yaw: 0, pitch: 0 }, 0, 0.016)
  const old = bearing(hero)
  a.v.set(0, 18, 0)
  poseHero(hero, a, { yaw: 3, pitch: 1 }, 0.1, 0.05)
  assert.ok(old.dot(bearing(hero)) > 0.999999)
})
