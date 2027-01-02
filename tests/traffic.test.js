import test from 'node:test'
import assert from 'node:assert/strict'
import { Vector3 } from 'three'
import { layout } from '../src/city.js'
import { advance, carry, newPlayer, perch, STEP } from '../src/motion.js'
import { centre, lane } from '../src/plan.js'
import { rides } from '../src/rides.js'
import { traffic } from '../src/traffic.js'
import { round } from './helpers.js'

const frame = 1 / 60
// How deep two cars overlap, by testing both of their axes.
function overlap(a, b) {
  const dx = b.x - a.x,
    dz = b.z - a.z
  if (Math.hypot(dx, dz) > a.ride.half + b.ride.half + 0.6 || Math.abs(a.y - b.y) > 2.2) return 0
  let best = Infinity
  for (const c of [a, b])
    for (const [ux, uz] of [
      [c.tx, c.tz],
      [c.tz, -c.tx],
    ]) {
      const reach = (o) =>
        Math.abs(o.tx * ux + o.tz * uz) * o.ride.half + (Math.abs(o.tz * ux - o.tx * uz) * o.ride.width) / 2
      best = Math.min(best, reach(a) + reach(b) - Math.abs(dx * ux + dz * uz))
    }
  return best
}
function check(cars, eye) {
  const near = cars.filter((c) => (c.x - eye.x) ** 2 + (c.z - eye.z) ** 2 < 140 ** 2)
  for (let i = 0; i < near.length; i++)
    for (let k = i + 1; k < near.length; k++)
      assert.ok(overlap(near[i], near[k]) < 0.12, 'two cars share ' + round(near[i]))
  return near
}
const stand = (across, line, t, side) => {
  const p = lane(centre(across, line), t, side, {})
  return { p: new Vector3(p.x, 1, p.z), v: new Vector3() }
}
// A point in the car's own frame: forward along the bonnet, and to its right.
const local = (car, p) => [
  (p.x - car.x) * car.tx + (p.z - car.z) * car.tz,
  (p.x - car.x) * car.tz - (p.z - car.z) * car.tx,
]

test('undisturbed traffic flows through every junction without slowing down', () => {
  const sim = traffic(layout()),
    eye = new Vector3(0, 1, 0)
  for (let i = 0; i < 60 * 15; i++) {
    sim.step(frame, eye)
    if (i % 12 === 0) for (const car of check(sim.cars, eye)) assert.ok(car.v > 7, 'slow at ' + round(car))
  }
})

test('cars use the ramps to get from the street to both upper levels and back', () => {
  const sim = traffic(layout()),
    eye = new Vector3(0, 1, 0)
  const climbers = sim.cars.filter((c) => c.ring.road)
  assert.ok(climbers.length > 40)
  const seen = climbers.map(() => new Set())
  for (let i = 0; i < 85 * 15; i++) {
    sim.step(1 / 15, eye)
    climbers.forEach((c, k) => {
      for (const [n, y] of [0, 8.4, 28].entries()) if (Math.abs(c.y - y) < 2.2) seen[k].add(n)
      // All four wheels stay on the road.
      const p = c.ring.at(c.s, {})
      assert.ok(Math.abs(c.y - p.y) < 0.12, 'off the road at ' + round(c))
    })
  }
  assert.ok(seen.every((s) => s.size === 3))
})

test('traffic stops short of somebody in the road, and drives on once they leave', () => {
  for (const [name, across, line, t, side] of [
    ['a lane', false, 0, 20, 1.76],
    ['a junction', true, 0, 0, 1],
    ['the foot of a ramp', true, 52, -130, 1.8],
  ]) {
    const sim = traffic(layout()),
      who = stand(across, line, t, side)
    // Arrive where no car happens to be.
    who.p.y = 30
    let waited = 0,
      slow = 0,
      total = 0
    for (let i = 0; i < 60 * 44; i++) {
      const free = sim.cars.every((c) => Math.hypot(c.x - who.p.x, c.z - who.p.z) > 9)
      if (who.p.y > 20 && i < 60 * 20 && free) who.p.y = 1
      if (i === 60 * 24) who.p.y = 30
      sim.step(frame, who.p, [who])
      if (who.p.y < 20)
        for (const car of sim.cars) {
          const [f, l] = local(car, who.p)
          assert.ok(
            car.y > 2 || Math.abs(f) > car.ride.half + 0.05 || Math.abs(l) > car.ride.width / 2 + 0.05,
            name + ': run over at ' + round(car)
          )
          if (car.held > 1) waited++
        }
      if (i % 12) continue
      const near = check(sim.cars, who.p)
      if (i < 60 * 40) continue
      // By now only a few still ease off to fall back into step.
      total += near.length
      slow += near.filter((c) => c.v < 6).length
      assert.ok(
        near.every((c) => c.still < 4),
        name + ': still standing'
      )
    }
    assert.ok(waited > 60, name + ': nobody had to wait')
    assert.ok(slow <= total * 0.05, name + ': still jammed')
  }
})

test('a car is solid: run into its side, land on its roof and ride along', () => {
  const city = layout(),
    sim = traffic(city)
  const a = newPlayer(),
    keys = { yaw: 0, pitch: 0, x: 0, z: 0 }
  const play = (frames, each) => {
    for (let i = 0; i < frames; i++) {
      sim.step(frame, a.p, [{ p: a.p, v: a.v }])
      for (let k = 0; k < 2; k++) {
        advance(a, keys, city.boxes, STEP)
        carry(a, city.boxes, STEP)
      }
      each?.(i)
    }
  }
  const pick = sim.cars.find(
    (c) => !c.ring.across && c.ring.line === 0 && Math.abs(c.z) < 90 && c.ride.name === 'Nova'
  )
  // Drop onto the roof of a moving car.
  a.p.set(pick.x + pick.tx * 1.5, 3.4, pick.z + pick.tz * 1.5)
  a.v.set(pick.tx * pick.v, 0, pick.tz * pick.v)
  a.ground = false
  play(40)
  assert.ok(a.ground && a.p.y > 1.8 && a.p.y < 2.5, 'not on the car but at ' + round(a.p))
  const from = a.p.clone()
  play(180, () => {
    const [f, l] = local(pick, a.p)
    assert.ok(Math.abs(f) < 2.6 && Math.abs(l) < 1.2, 'slid off')
    assert.ok(pick.v > 7, 'the driver brakes for somebody on the roof')
  })
  assert.ok(a.p.distanceTo(from) > 25, 'left behind')
  // Jumping keeps the speed of the ride.
  keys.jump = true
  play(6)
  assert.ok(a.v.dot(new Vector3(pick.tx, 0, pick.tz)) > 7)

  // Stand in front until it stops, then walk into its door.
  const ahead = { ...pick.ring.at(pick.s + 24, {}) }
  a.p.set(ahead.x, 1, ahead.z)
  a.v.set(0, 0, 0)
  play(300)
  assert.ok(pick.v < 0.1 && pick.held > 0.5, 'did not wait')
  const aside = pick.ring.at(pick.s, {})
  a.p.set(aside.x + aside.tz * 2.6, 1, aside.z - aside.tx * 2.6)
  keys.yaw = Math.atan2(-aside.tz, -aside.tx)
  keys.z = 1
  let closest = 9
  play(20, () => {
    const [f, l] = local(pick, a.p)
    if (Math.abs(f) < 2) closest = Math.min(closest, Math.abs(l))
  })
  assert.ok(closest < 1.7 && closest > pick.ride.width / 2 + 0.2, 'walked through the door: ' + closest)
})

test('every model drives in the city, and trucks keep to the outer lanes', () => {
  const { cars } = traffic(layout())
  for (const ride of rides) {
    const mine = cars.filter((c) => c.ride === ride)
    assert.ok(mine.length > cars.length * 0.03, ride.name + ' is missing')
    // Ramps of the raised roads hang low over some lanes. Tall vehicles stay out of those.
    assert.ok(mine.every((c) => ride.roof + 0.1 < c.ring.room))
    if (ride.slow) assert.ok(mine.every((c) => c.ring.road || Math.abs(c.ring.side) > 3))
    // The solid boxes stay inside the vehicle.
    for (const [from, to, wide, high] of ride.boxes)
      assert.ok(-ride.half <= from && to <= ride.half && wide <= ride.width && high < 3)
  }
})

test('a van and a truck can be stood on, and stop for somebody in front', () => {
  for (const name of ['Porter', 'Goliath']) {
    const city = layout(),
      sim = traffic(city),
      a = newPlayer(),
      keys = { yaw: 0, pitch: 0, x: 0, z: 0 }
    const pick = sim.cars.find(
      (c) => c.ride.name === name && !c.ring.road && Math.abs(c.x) < 130 && Math.abs(c.z) < 130
    )
    a.p.set(pick.x, pick.ride.roof + 2, pick.z)
    a.v.set(pick.tx * pick.v, 0, pick.tz * pick.v)
    a.ground = false
    for (let i = 0; i < 150; i++) {
      sim.step(frame, a.p, [{ p: a.p, v: a.v }])
      for (let k = 0; k < 2; k++) {
        advance(a, keys, city.boxes, STEP)
        carry(a, city.boxes, STEP)
      }
    }
    assert.ok(a.ground && Math.abs(a.p.y - 1 - pick.ride.roof) < 0.15, name + ' roof at ' + round(a.p))
    assert.ok(pick.v > 7)
    const ahead = pick.ring.at(pick.s + 30, {}),
      who = { p: new Vector3(ahead.x, 1, ahead.z), v: new Vector3() }
    for (let i = 0; i < 300; i++) sim.step(frame, who.p, [who])
    const [f] = local(pick, who.p)
    assert.ok(pick.v < 0.1 && f > pick.ride.half + 0.3, name + ' did not stop')
  }
})

test('a zip line never fixes to a street car', () => {
  const city = layout(),
    sim = traffic(city)
  sim.step(frame, new Vector3(0, 20, 0))
  const car = sim.bodies.find((b) => b.car)
  const from = new Vector3(car.x, car.y + 14, car.z + 9)
  const d = new Vector3(car.x, car.y, car.z).sub(from)
  const spot = perch(city.boxes, from, Math.atan2(d.x, -d.z), Math.atan2(d.y, Math.hypot(d.x, d.z)))
  assert.ok(!spot?.box.street)
})
