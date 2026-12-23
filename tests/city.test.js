import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { Vector3 as V } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { layout } from '../src/city.js'
import { canal, channel, groundAt } from '../src/canal.js'
import { furnish } from '../src/furnish.js'
import { across } from '../src/ground.js'
import { basis, centre, circus, lane, street, unwarp, warp } from '../src/plan.js'
import { flights, fly } from '../src/skylife.js'
import { sites } from '../src/fight.js'
import { stop } from '../src/levels.js'
import { races, courier, caches, clear } from '../src/routes.js'
import { advance, anchor, newPlayer, perch, press, STEP } from '../src/motion.js'
import { round, touching } from './helpers.js'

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

test('streets bend and turn, and the plan maps both ways', () => {
  const turned = city.towers.filter((b) => Math.abs(b.turn ?? 0) > 0.05)
  assert.ok(turned.length > city.towers.length / 3, 'most blocks have left the grid')
  const headings = new Set(city.towers.map((b) => (b.turn ?? 0).toFixed(2)))
  assert.ok(headings.size > 30)
  for (let u = -300; u <= 300; u += 37)
    for (let v = -300; v <= 300; v += 37) {
      const [x, z] = warp(u, v),
        [a, b] = unwarp(x, z)
      assert.ok(Math.hypot(a - u, b - v) < 0.01, 'no way back from ' + [u, v])
      // Never folded over, and never squeezed out of shape.
      const { ux, uz, vx, vz } = basis(u, v)
      const area = ux * vz - uz * vx
      assert.ok(area > 0.35 && area < 2.2, 'plan torn at ' + [u, v])
    }
  // The avenue of the opening flight stays dead straight.
  for (let v = -300; v <= 40; v += 10) assert.deepEqual(warp(0, v), [0, v])
})

test('no building stands in a street, and every road is wide enough to drive', () => {
  const solids = new Set([
    ...city.towers.flatMap((b) => b.parts ?? [b]),
    ...city.forms.flatMap((f) => f.boxes),
  ])
  for (const across of [false, true])
    for (let i = -5; i <= 5; i++) {
      const line = centre(across, i * 52)
      for (let s = -310; s <= 310; s += 2.5) {
        const { x, z } = lane(line, s, 0, {})
        if (Math.hypot(x - circus.u, z - circus.v) < 46) continue
        for (const b of touching(city.boxes, { x, y: 2, z }, 6.9))
          assert.ok(!solids.has(b), 'building in the road at ' + round({ x, y: 2, z }))
      }
      // Cars keep to four lanes, clear of the columns on the median.
      if (street(across, i * 52) !== 'road') continue
      for (const side of [-4.8, -1.76, 1.76, 4.8])
        for (let s = -310; s <= 310; s += 1.5) {
          const { x, z } = lane(line, s, side, {})
          if (Math.hypot(x - circus.u, z - circus.v) < 46) continue
          const hit = touching(city.boxes, { x, y: 1.3, z }, 0.95).filter((b) => !b.climb)
          assert.ok(!hit.length, 'something in a traffic lane at ' + round({ x, y: 1, z }))
        }
    }
})

test('the drawn face of every tower lies on its solid wall', () => {
  for (const b of city.towers)
    for (const face of b.faces) {
      if (face.length < 2) continue
      for (const t of [-0.3, 0.3]) {
        const y = b.hi[1] - 0.6
        const probe = (out) => {
          const [x, z] = face.at(t * face.length, out)
          return (b.parts ?? [b]).some(
            (p) => y > p.lo[1] && y < p.hi[1] && press(p, new V(x, y, z), 0).depth > 0
          )
        }
        assert.ok(probe(-0.15) && !probe(0.15), b.slot + ' face ' + face.side)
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
  const water = centre(true, canal.v)
  // One crossing keeps the water open on each side of it, all the way along.
  for (const u of [-182, -26, 26, 182]) {
    const { x, z } = lane(water, u, 0, {}),
      over = lane(water, u + 26, 0, {})
    assert.equal(groundAt(x, z), canal.floor)
    assert.equal(groundAt(over.x, over.z), 0)
  }
  for (const u of [-130, 40, 190]) {
    const from = lane(water, u, -canal.half - 3, {}),
      to = lane(water, u, canal.half + 3, {})
    const a = newPlayer()
    a.p.set(from.x, 1, from.z)
    const keys = { ...still, yaw: Math.atan2(to.x - from.x, from.z - to.z), z: 1 }
    let wet = 0,
      vault = false
    for (let i = 0; i < 700; i++) {
      advance(a, keys, [], STEP, (e) => (vault ||= e === 'splash' && wet > 20))
      if (a.wade) wet++
    }
    assert.ok(wet > 60)
    assert.ok(vault && channel(a.p.x, a.p.z).d > canal.half && a.p.y >= 1)
  }
})

test('street furniture stays out of the way of traffic, runners and flights', () => {
  const full = layout(),
    bare = full.boxes.length,
    placed = []
  furnish(full, (name, x, y, z, yaw, w = 1, h = 1, d = 1) => {
    assert.ok([x, y, z, yaw ?? 0, w, h, d].every(Number.isFinite), name)
    placed.push({ name, x, y, z })
    return {}
  })
  const added = full.boxes.slice(bare)
  assert.ok(added.length > 100 && placed.length > 3000)
  assert.ok(added.every((b) => b.lo.concat(b.hi).every(Number.isFinite)))
  // Trees and benches keep to the pavement. Promenades and the circus have none.
  const driven = (x, z) => {
    const [u, v] = unwarp(x, z)
    return [false, true].some((over) => {
      const line = Math.round((over ? v : u) / 52) * 52
      return (
        street(over, line) === 'road' && Math.abs(across(centre(over, line), over ? u : v, x, z)[0]) < 6.9
      )
    })
  }
  for (const { name, x, y, z } of placed)
    if (y === 0 && /^(Elm|Ginkgo|Bench|Cafe|Kiosk|Shelter|Scooter|Clutter)$/.test(name)) {
      if (Math.hypot(x - circus.u, z - circus.v) > 46)
        assert.ok(!driven(x, z), name + ' in the road at ' + round({ x, y, z }))
    }
  const near = (p, r) => touching(added, p, r).length
  for (const m of full.markets.filter((m) => !m.tier))
    for (const tier of [0, 1, 2]) assert.equal(near(stop(m, tier), 0.5), 0)
  for (const [x, y, z] of sites) assert.equal(near({ x, y: y + 1, z }, 3), 0)
  for (const r of full.ribbons)
    for (let s = 1; s < r.length - 1; s += 2) {
      const p = r.at(s)
      assert.equal(near({ x: p.x, y: p.y + 1.4, z: p.z }, 1), 0, (r.label ?? r.kind) + ' at ' + round(p))
    }
  const at = new V()
  for (const c of flights())
    for (let t = 0; t < 700 / c.speed; t += 3 / c.speed) {
      fly(c, t, at)
      assert.equal(near(at, 1.6), 0, 'vehicle blocked at ' + round(at))
    }
  const route = courier()
  for (let i = 0; i < 400; i++) assert.equal(near(route.getPointAt(i / 400), 2), 0)
  for (const { gates } of races(full.boxes)) assert.ok(gates.length >= 6)
  // The first swing goes exactly as it does without them.
  const a = newPlayer(),
    b = newPlayer(),
    keys = { yaw: 0, pitch: 0, x: 0, z: 1, swing: true }
  for (let i = 0; i < 8 / STEP; i++) {
    advance(a, { ...keys }, city.boxes, STEP)
    advance(b, { ...keys }, full.boxes, STEP)
  }
  assert.ok(a.p.distanceTo(b.p) < 0.001)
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
    'Lamp',
  ])
    assert.ok(names.has(n), n)
})
