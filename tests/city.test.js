import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { Vector3 as V } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { layout } from '../src/city.js'
import { canal, groundAt } from '../src/canal.js'
import { flights, fly } from '../src/skylife.js'
import { races, courier, caches, clear } from '../src/routes.js'
import { advance, anchor, newPlayer, perch, press, STEP } from '../src/motion.js'

const city = layout()
const still = { x: 0, z: 0, yaw: 0, pitch: 0 }

test('the redesigned blocks mix many building forms with matching collision', () => {
  const names = new Set(city.forms.map((f) => f.name))
  assert.ok(names.size >= 10, [...names].join())
  assert.ok(city.forms.length > 50)
  for (const f of city.forms) {
    assert.ok(f.boxes.length && f.plates.length)
    assert.ok(f.boxes.every((b) => city.boxes.includes(b) && city.walls.includes(b)))
    // Facade and collision agree at the middle of every visible plate.
    for (const p of f.plates) {
      const at = new V(p.x, (p.y0 + p.y1) / 2 + 0.05, p.z)
      assert.ok(
        f.boxes.some((b) => at.y > b.lo[1] && at.y < b.hi[1] && press(b, at, 0).depth > 0),
        f.name + ' at ' + at.toArray()
      )
    }
  }
})

test('swing lines catch round, twisted and tapering towers', () => {
  let caught = 0
  for (const f of city.forms) {
    if (f.top < 60 || f.name === 'arcology') continue
    const p = new V(f.x, f.top - 40, f.z + 44)
    const hit = anchor(city.boxes, p, 0, 0.45)
    if (hit && f.boxes.includes(hit.box)) caught++
  }
  assert.ok(caught > 12, String(caught))
})

test('hovercars never cross a building, a gateway or a skybridge', () => {
  const at = new V()
  for (const c of flights())
    for (let t = 0; t < 700 / c.speed; t += 3 / c.speed) {
      fly(c, t, at)
      if (Math.abs(at.x) > 330 || Math.abs(at.z) > 330) continue
      assert.ok(clear(city.boxes, at, 1.6), 'vehicle blocked at ' + at.toArray().map(Math.round))
    }
})

test('every trial gate, chase point and iron core is in open, reachable air', () => {
  const list = races(city.boxes)
  assert.equal(list.length, 4)
  for (const { gates, name } of list) {
    assert.ok(gates.length >= 6, name)
    for (const [i, { p }] of gates.entries()) {
      assert.ok(clear(city.boxes, p, 4.5), name)
      if (i) assert.ok(p.distanceTo(gates[i - 1].p) < 95, name + ' gap at ' + i)
    }
  }
  const route = courier()
  for (let i = 0; i < 400; i++) {
    const p = route.getPointAt(i / 400)
    assert.ok(clear(city.boxes, p, 2), 'courier blocked at ' + p.toArray().map(Math.round))
  }
  const cores = caches(city)
  assert.equal(cores.length, 40)
  for (const p of cores) {
    assert.ok(p.y < 150 && clear(city.boxes, p, 0.6))
    const near = city.boxes.some((b) => press(b, p, 18).depth > 0 && p.y > b.lo[1] - 8 && p.y < b.hi[1] + 8)
    assert.ok(near || p.y < 12, 'stranded core at ' + p.toArray())
  }
})

test('the canal can be waded, vaulted and crossed on its bridges', () => {
  assert.equal(groundAt(26, canal.z), canal.floor)
  assert.equal(groundAt(0, canal.z), 0)
  const a = newPlayer()
  a.p.set(40, 1, canal.z - canal.half - 3)
  const keys = { ...still, yaw: Math.PI, z: 1 }
  let wet = 0,
    vault = false
  for (let i = 0; i < 700; i++) {
    advance(a, keys, [], STEP, (e) => (vault ||= e === 'splash' && wet > 20))
    if (a.wade) wet++
  }
  assert.ok(wet > 60)
  assert.ok(vault && a.p.z > canal.z + canal.half && a.p.y >= 1)
})

test('a dash travels, runs out in the air and comes back on landing', () => {
  const a = newPlayer()
  a.p.set(0, 60, 0)
  a.ground = false
  const keys = { ...still, z: 1, dash: true }
  advance(a, keys, [], STEP)
  assert.ok(a.v.z < -25 && a.evade > 0 && a.dashes === 0)
  for (let i = 0; i < 90; i++) advance(a, keys, [], STEP)
  const speed = a.v.z
  keys.dash = true
  advance(a, keys, [], STEP)
  assert.ok(a.v.z > speed - 5)
  for (let i = 0; i < 900 && !a.ground; i++) advance(a, keys, [], STEP)
  assert.equal(a.dashes, 1)
})

test('a slam hits hard without hurting the suit', () => {
  const a = newPlayer()
  a.p.set(0, 50, 0)
  a.ground = false
  const events = []
  const keys = { ...still, slam: true }
  for (let i = 0; i < 300 && !a.ground; i++) advance(a, keys, [], STEP, (e) => events.push(e))
  assert.ok(events.includes('slam'))
  assert.equal(a.hp, 100)
})

test('zip targets are standable ledges, with nothing in the way', () => {
  let found = 0
  for (const b of city.towers) {
    if (b.podium || b.hi[1] > 90) continue
    const from = new V(b.x, b.hi[1] + 4, b.z + b.d / 2 + 24)
    if (!clear(city.boxes, from, 1)) continue
    const spot = perch(city.boxes, from, 0, -0.12)
    if (!spot) continue
    found++
    const a = newPlayer()
    a.p.copy(spot.spot)
    a.ground = false
    for (let i = 0; i < 30; i++) advance(a, { ...still }, city.boxes, STEP)
    assert.ok(a.ground, 'no footing at ' + spot.spot.toArray())
  }
  assert.ok(found > 20, String(found))
})

test('the new Blender kit has every part the game asks for', async () => {
  const bytes = readFileSync(new URL('../public/models/skylife.glb', import.meta.url))
  const { scene } = await new GLTFLoader().parseAsync(
    bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length),
    ''
  )
  const names = new Set()
  scene.traverse((o) => names.add(o.name))
  for (const n of [
    'Spinner',
    'Hauler',
    'Airship',
    'Barge',
    'Koi',
    'Whale',
    'Drone',
    'Rotor3',
    'Shield',
    'Minigun',
    'Warden',
    'WardenTurret',
    'WardenPod3',
    'WardenCore3',
    'DustCore',
    'Gate',
    'Jammer',
    'JammerCore',
    'Tank',
    'Planter',
    'Lamp',
  ])
    assert.ok(names.has(n), n)
})
