import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { Group, Vector3 } from 'three'
import { combat } from '../src/fight.js'
import { PLATE, newPlayer, solid } from '../src/motion.js'
import { layout } from '../src/city.js'
import { traffic } from '../src/traffic.js'
import { FREE, missions, opening } from '../src/missions.js'
import { witness } from '../src/witness.js'
import { HP, patrol, soldier } from '../src/mech.js'

const dt = 1 / 60
const quiet = () => {}
const V = Vector3
const actor = () => {
  const o = new Group()
  o.j = { legL: new Group(), legR: new Group(), foreR: new Group(), foreL: new Group(), sword: new Group() }
  o.add(...Object.values(o.j))
  return o
}
const camera = new Group()
camera.getWorldDirection = (v) => v.set(0, 0, -1)
// A fight in an empty place, with a record of everything that was reported.
function arena(boxes = []) {
  const seen = [],
    scene = new Group()
  const react = (name, info) => seen.push([name, info])
  const fight = combat(scene, { actor }, boxes, { burst: quiet }, quiet, quiet, react)
  const a = newPlayer(),
    hero = actor()
  a.p.set(0, 1, 0)
  let t = 0
  const step = (keys = {}, n = 1, each = quiet) => {
    for (let i = 0; i < n; i++) {
      t += dt
      fight.update(a, { yaw: 0, ...keys }, hero, camera, dt, t)
      a.fire = Math.max(0, a.fire - dt)
      a.blade = Math.max(0, a.blade - dt)
      a.hit = Math.max(0, a.hit - dt)
      each(t)
    }
  }
  return { fight, a, step, seen, scene, react, names: () => seen.map(([n]) => n) }
}

test('the shield takes hits from the front, recharges at rest and needs a moment once broken', () => {
  const { fight, a, step, names } = arena()
  step({ shield: true })
  assert.ok(a.guard)
  // From the front, travelling towards him.
  fight.hurt(a, 20, new V(0, 0, 1), null)
  assert.equal(a.hp, 100)
  assert.equal(a.plate, PLATE - 20)
  // While it is up it does not grow back.
  step({ shield: true }, 120)
  assert.equal(a.plate, PLATE - 20)
  step({}, 30)
  assert.equal(a.plate, PLATE - 20)
  step({}, 240)
  assert.equal(a.plate, PLATE)
  // Nothing covers his back.
  step({ shield: true })
  fight.hurt(a, 10, new V(0, 0, -1), null)
  assert.ok(a.hp < 100)
  a.hit = a.evade = 0
  fight.hurt(a, 500, new V(0, 0, 1), null)
  assert.ok(a.shattered && !a.guard && names().includes('shatter'))
  step({ shield: true }, 60)
  assert.equal(a.guard, false)
  step({}, 200)
  step({ shield: true })
  assert.ok(a.guard)
})

test('no shooting and no sword behind the shield, but it works on the line', () => {
  const { a, step } = arena()
  a.rope = { point: new V(0, 30, 0), length: 30 }
  step({ shield: true, fire: true, blade: true }, 20)
  assert.ok(a.guard && a.rope)
  assert.equal(a.fire, 0)
  assert.equal(a.blade, 0)
  step({ fire: true })
  assert.ok(!a.guard && a.fire > 0)
})

test('an eye hangs still while it charges, and its lightning goes through a building', () => {
  const wall = solid(0, 20, -12, 60, 60, 4)
  const strike = (dodge, shield = false) => {
    const { fight, a, step, names } = arena([wall])
    const e = fight.spawn('eye', 0, 12, -26, { team: 10, i: 0 })
    let charged = 0
    for (let i = 0; i < 900 && !names().includes('lightning'); i++) {
      step({ shield })
      if (e.windup <= 0) continue
      charged += dt
      if (charged > 0.4) assert.ok(e.v.length() < 0.35, 'speed ' + e.v.length())
      // Step aside after the aim has been fixed.
      if (dodge && e.windup < e.rules.lock - 0.02) a.p.x += 12 * dt
    }
    assert.ok(names().includes('lightning'))
    assert.ok(charged > 1.2, 'charged for ' + charged)
    return a
  }
  assert.ok(strike(false).hp < 100)
  assert.equal(strike(true).hp, 100)
  const held = strike(false, true)
  assert.equal(held.hp, 100)
  assert.ok(held.plate < PLATE)
})

// Everything a contract needs, on the real street plan.
function campaign() {
  const city = layout()
  city.traffic = traffic(city)
  const { fight, a, step: fights, scene, react, names } = arena(city.boxes)
  const ward = witness(scene, { actor }, city)
  const store = { data: { cores: [], medals: {}, best: 0, done: false, reach: {} }, save: quiet }
  const ends = []
  const idle = { start: quiet, stop: quiet, update: () => null }
  const mech = { ...idle, starts: 0, start: () => mech.starts++, update: () => ({ health: 0.5, note: '' }) }
  const quests = missions({
    scene,
    city,
    models: { actor },
    fight,
    boss: idle,
    mech,
    ward,
    audio: { sound: quiet },
    hud: { card: quiet, notify: quiet, objective: quiet, radio: quiet },
    store,
    end: (how) => ends.push(how),
  })
  let t = 0
  const before = new V()
  const step = (n = 1) => {
    for (let i = 0; i < n; i++) {
      t += dt
      const people = ward.walking ? [{ p: ward.p, v: ward.v }] : []
      city.traffic.step(dt, ward.p, people)
      quests.update(a, before, dt, t, { style: quiet, threats: [], keys: {} })
    }
  }
  return { city, fight, a, fights, names, ward, store, ends, mech, quests, step, react }
}

test('Smoking Gun starts at the checkpoint and the walk takes about two minutes', () => {
  const { city, fight, a, ward, quests, step, store } = campaign()
  quests.begin(4)
  step(120)
  assert.equal(ward.walking, false)
  assert.ok(quests.targets(a)[0].p.distanceTo(ward.p) < 3)
  a.p.copy(ward.p)
  step()
  assert.ok(ward.walking)
  let time = 0,
    waves = 0,
    drones = 0
  while (!ward.arrived && time < 200) {
    step()
    time += dt
    if (fight.foes.length) {
      waves++
      drones += fight.foes.filter((e) => e.type === 'drone').length
      // They arrive a little way off and go for him.
      for (const e of fight.foes) {
        const d = Math.hypot(e.point.x - ward.p.x, e.point.z - ward.p.z)
        assert.ok(d > 18 && d < 50, e.type + ' at ' + d)
        assert.equal(e.quarry, ward)
      }
      fight.clear()
    }
    for (const car of city.traffic.cars) {
      const dx = ward.p.x - car.x,
        dz = ward.p.z - car.z
      const inside =
        car.y < 1 &&
        Math.abs(dx * car.tx + dz * car.tz) < car.ride.half - 0.1 &&
        Math.abs(dx * car.tz - dz * car.tx) < car.ride.width / 2 - 0.1
      assert.ok(!inside, 'walks through a car at ' + ward.s)
    }
  }
  assert.ok(time > 105 && time < 145, 'took ' + time)
  assert.equal(waves, 6)
  assert.ok(drones >= 6)
  step(60 * 6)
  assert.equal(quests.chapter, 5)
  assert.equal(store.data.reach[4], 1)
})

test('hunters shoot the witness, turn on Magna-Man when hit, and losing the witness loses the contract', () => {
  const { fight, a, fights, ward, quests, step } = campaign()
  quests.begin(4)
  a.p.copy(ward.p)
  step(60 * 10)
  a.p.set(ward.p.x, 60, ward.p.z)
  const e = fight.foes[0]
  for (let i = 0; i < 60 * 12 && ward.hp === ward.max; i++) {
    step()
    fights()
  }
  assert.ok(ward.hp < ward.max)
  fight.hit(e, 1, new V(0, 0, -1), 'dust')
  assert.ok(e.anger > 0)
  assert.equal(quests.failed, null)
  ward.hurt(1e4, new V(1, 0, 0))
  step(150)
  assert.equal(quests.failed, 'ward')
  // A retry is a fresh start, and keeps the first half once he got that far.
  assert.equal(quests.again().walk, 0)
  assert.equal(quests.failed, null)
  assert.equal(ward.hp, ward.max)
  ward.s = ward.walk.length * 0.6
  assert.equal(quests.again().walk, 0.5)
  assert.equal(ward.share, 0.5)
})

test('Eight Eyes has four teams with two eyes each, and a retry keeps what is down', () => {
  const { fight, a, quests, step } = campaign()
  quests.begin(5)
  const marks = quests.targets(a).map((m) => m.p)
  assert.equal(marks.length, 4)
  for (const p of marks) {
    a.p.copy(p)
    step()
  }
  for (const team of [10, 11, 12, 13]) {
    const types = fight.foes.filter((e) => e.team === team).map((e) => e.type)
    assert.equal(types.filter((t) => t === 'eye').length, 2)
    assert.equal(types.filter((t) => t === 'drone').length, 2)
    assert.equal(types.length, 7)
  }
  for (const e of fight.foes) if (e.team === 12) e.hp = 0
  step()
  assert.equal(quests.standing().note, '1 of 4 teams down')
  assert.deepEqual(quests.again().squads, [2])
  step()
  assert.equal(quests.standing().note, '1 of 4 teams down')
  for (const p of marks) {
    a.p.copy(p)
    step()
  }
  for (const e of fight.foes) e.hp = 0
  step(60 * 4)
  assert.equal(quests.chapter, 6)
})

test('the story ends after SOLDIER, and old saves start at the first new contract', () => {
  const { a, quests, step, mech, store, ends } = campaign()
  quests.begin(6)
  step(60 * 5)
  assert.equal(mech.starts, 1)
  assert.equal(quests.standing().value, 0.5)
  quests.event('wreck', { at: a.p })
  mech.update = () => null
  step(60 * 5)
  assert.deepEqual(ends, ['won'])
  assert.equal(quests.chapter, FREE)
  assert.ok(store.data.done)
  assert.equal(opening({ done: false }), 0)
  assert.equal(opening({ done: true, reach: { 3: 1 } }), 4)
  assert.equal(opening({ done: true, reach: { 4: 1 } }), 5)
  assert.equal(opening({ done: true, reach: { 4: 1, 5: 1, 6: 1 } }), FREE)
})

function hunt() {
  const city = layout()
  city.traffic = traffic(city)
  const set = arena(city.boxes)
  const sounds = {}
  const mech = soldier(
    set.scene,
    { actor },
    city,
    set.fight,
    { burst: quiet },
    (name) => (sounds[name] = (sounds[name] ?? 0) + 1),
    set.react
  )
  let t = 0
  const step = (each = quiet) => {
    t += dt
    city.traffic.step(dt, set.a.p, [{ p: set.a.p, v: set.a.v }, ...mech.crowd])
    set.step()
    const bar = mech.update(set.a, dt, t, [])
    each(t, bar)
    return bar
  }
  return { ...set, city, mech, sounds, step }
}
const over = (car, p, room = 0) => {
  const dx = p.x - car.x,
    dz = p.z - car.z
  return (
    car.y < 1 &&
    Math.abs(dx * car.tx + dz * car.tz) < car.ride.half + room &&
    Math.abs(dx * car.tz - dz * car.tx) < car.ride.width / 2 + room
  )
}

test('SOLDIER walks over cars, jumps over vans and trucks, and cars stop for it', () => {
  const { city, mech, step, a, sounds } = hunt()
  assert.ok(patrol(city.boxes).filter((q) => q.main).length > 100)
  let steps = 0,
    hops = 0,
    high = 0,
    was = false
  for (const [x, z] of [
    [0, 0],
    [-100, -52],
  ]) {
    a.p.set(x, 1, z)
    mech.start(a)
    for (let i = 0; i < 60 * 70; i++) {
      a.p.set(x + Math.sin(i / 300) * 18, 1, z + Math.cos(i / 300) * 18 - 18)
      a.hp = 100
      step()
      const p = mech.position
      if (mech.hopping && !was) hops++
      was = mech.hopping
      if (mech.hopping) continue
      high = Math.max(high, p.y)
      for (const car of city.traffic.cars) {
        if (car.ride.roof > 1.9) assert.ok(!over(car, p, 0.9), 'stands in a ' + car.ride.name)
        // Whatever it has a foot on does not drive off.
        else if (over(car, p) && mech.feet.some((f) => f.t === 1 && over(car, f.at))) {
          steps++
          assert.ok(car.v < 3.5, 'a car drives under it at ' + car.v)
        }
      }
    }
  }
  assert.ok(steps > 60, steps + ' frames on a car')
  assert.ok(sounds.crunch > 5 && hops > 2)
  assert.ok(high > 0.5 && high < 2)
})

test('a missile goes off near him and its blast ignores the shield', () => {
  const { mech, step, a, fight, seen, names } = hunt()
  a.p.set(0, 1, 0)
  mech.start(a)
  for (let i = 0; i < 60 * 60 && !mech.darts.some((d) => d.life > 0 && d.age > 0.5); i++) step()
  const d = mech.darts.find((o) => o.life > 0)
  assert.ok(d, 'it fires missiles')
  assert.ok(d.v.length() < 16)
  a.hp = 100
  a.hit = a.evade = 0
  // Out in the open, with the missile coming straight at the shield.
  a.p.set(0, 80, 0)
  d.p.set(0, 80, -4)
  d.v.set(0, 0, 10)
  a.guard = true
  seen.length = 0
  for (let i = 0; i < 60 && d.life > 0; i++) {
    a.p.set(0, 80, 0)
    a.guard = true
    mech.update(a, dt, i * dt, [])
  }
  assert.ok(names().includes('blast') && !names().includes('block'))
  assert.ok(a.hp < 100)
  assert.ok(!fight.foes.includes(d.foe))
})

test('only the core on its chest can be hurt, and it explodes in the end', () => {
  const { mech, step, a, fight, names } = hunt()
  a.p.set(0, 1, 0)
  mech.start(a)
  for (let i = 0; i < 60 * 4; i++) step()
  assert.equal(fight.foes.filter((e) => e.type === 'core').length, 1)
  const { core } = mech,
    p = mech.position
  const front = new V(-Math.sin(mech.facing), 0, -Math.cos(mech.facing))
  const off = core.point.clone().sub(p)
  assert.ok(off.dot(front) > 1 && off.y > 4 && off.y < 6.5)
  fight.hit(core, HP / 2, new V(), 'dust')
  for (let i = 0; i < 10; i++) step()
  assert.ok(names().includes('stage'))
  fight.hit(core, HP, new V(), 'dust')
  let bar = true
  for (let i = 0; i < 60 * 8 && bar; i++) {
    a.hp = 100
    bar = step()
  }
  assert.equal(bar, null)
  assert.ok(names().includes('bossdown') && names().includes('wreck'))
  assert.equal(mech.active, false)
})

test('the model file has every part the code moves', () => {
  const data = readFileSync('public/models/skylife.glb')
  const nodes = JSON.parse(data.toString('utf8', 20, 20 + data.readUInt32LE(12))).nodes.map((n) => n.name)
  const sides = ['Thigh', 'Shin', 'Foot', 'Gun', 'Pod'].flatMap((n) => [
    'Soldier' + n + 'L',
    'Soldier' + n + 'R',
  ])
  for (const name of [
    'Eye',
    'EyeIris',
    'Missile',
    'Soldier',
    'SoldierTorso',
    'SoldierHips',
    'SoldierCore',
    ...sides,
  ])
    assert.ok(nodes.includes(name), name)
})
