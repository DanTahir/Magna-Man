import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Frustum, Group, Matrix4, PerspectiveCamera } from 'three'
import { verge } from '../src/ground.js'
import { solid } from '../src/motion.js'
import { path, through } from '../src/ribbons.js'
import { maxWalkers, shopperRoutes, shoppers } from '../src/shoppers.js'

const market = (tier, angle = 0, width = 26) => ({ x: 26, z: -10, angle, width, tier, y: tier * 21 })
const street = shopperRoutes({})
// A straight corridor, described by where it starts and which way it goes.
const straight = ({ x, z, dx, dz, length, y, tier }) => ({
  ...path([0, length / 2, length].map((d) => ({ x: x + dx * d, y, z: z + dz * d }))),
  tier,
})

test('sidewalk circulation stays out of traffic even without markets', () => {
  for (const sector of street) {
    for (const p of sector.walkers) {
      for (const t of [0, 17, 64, 99]) {
        p.sample(t)
        assert.ok(verge(p.position.x, p.position.z) > 6.9, 'in the road at ' + p.position.toArray())
      }
    }
  }
})

test('all market levels preserve walking lanes, smooth turns and window stops', () => {
  const markets = [market(0), market(1, Math.PI / 2), market(2, Math.PI, 34), market(2, Math.PI * 1.5, 29)]
  const sectors = shopperRoutes({ markets }).slice(street.length)
  assert.equal(sectors.length, markets.length)
  for (const [i, { walkers }] of sectors.entries()) {
    const { x, z, angle, y, width, tier } = markets[i]
    let paused = false,
      strolling = false
    for (const p of walkers) {
      p.sample(0)
      for (let k = 1; k <= 900; k++) {
        const yaw = p.yaw,
          px = p.position.x,
          pz = p.position.z
        p.sample(k * 0.1)
        const dx = p.position.x - x,
          dz = p.position.z - z
        const u = dx * Math.cos(angle) - dz * Math.sin(angle)
        const v = dx * Math.sin(angle) + dz * Math.cos(angle)
        assert.ok(Math.abs(u) < width / 2 - 1.5)
        assert.ok(tier ? v >= 2.45 && v <= 4.7 : v >= 2.4 && v <= 3)
        assert.ok(Math.hypot(u - (width / 2 - 1.88), v - 3.32) > 1.3, 'lift landing is clear')
        assert.equal(p.position.y, y)
        assert.ok(Math.hypot(p.position.x - px, p.position.z - pz) < 0.22)
        assert.ok(Math.cos(yaw - p.yaw) > 0.89)
        paused ||= p.pace === 0 && Math.cos(p.yaw - angle) > 0.85
        strolling ||= p.pace > 1
      }
    }
    assert.ok(paused && strolling)
  }
  // 34 m deep towers have no room for the second, window-shopping lane.
  assert.equal(shopperRoutes({ markets: [{ ...market(0), z: -9 }] }).length, street.length)
})

test('plaza walkers circle the central tree inside the vendor ring', () => {
  const plazas = [
    { x: -78, z: -26 },
    { x: 78, z: 78 },
    { x: 130, z: 130 },
  ]
  const sectors = shopperRoutes({ plazas }).slice(street.length)
  assert.equal(sectors.length, plazas.length)
  for (const [i, { walkers }] of sectors.entries()) {
    const { x, z } = plazas[i]
    assert.ok(walkers.length >= 5)
    for (const p of walkers) {
      for (let t = 0; t < 70; t++) {
        p.sample(t)
        const r = Math.hypot(p.position.x - x, p.position.z - z)
        assert.ok(r > 6.5 && r < 10 && p.pace > 0)
      }
    }
  }
})

test('corridor traffic uses opposite lanes and turns smoothly inside both ends', () => {
  const routes = [
    { x: 26, z: 7, dx: 0, dz: 1, length: 34, tier: 0, y: 0 },
    { x: -82, z: 26, dx: 1, dz: 0, length: 94, tier: 1, y: 18 },
    { x: 78, z: 46, dx: 0, dz: -1, length: 141, tier: 2, y: 38 },
    { x: 34, z: -26, dx: -1, dz: 0, length: 41, tier: 1, y: 18 },
  ]
  const sectors = shopperRoutes({ routes: routes.map(straight) }).slice(street.length)
  assert.equal(sectors.length, routes.length)
  for (const [i, { walkers }] of sectors.entries()) {
    const { x, z, dx, dz, length, y } = routes[i]
    assert.ok(Math.abs(walkers.length - length / 14) <= 0.5)
    let handedness
    for (const p of walkers) {
      let start = false,
        end = false
      p.sample(0)
      for (let t = 0.25; t < 2 * length + 8; t += 0.25) {
        const previous = p.yaw
        p.sample(t)
        const u = (p.position.x - x) * dx + (p.position.z - z) * dz
        const v = (p.position.z - z) * dx - (p.position.x - x) * dz
        assert.equal(p.position.y, y)
        assert.ok(Math.cos(previous - p.yaw) > 0.94)
        assert.ok(u > 0.99 && u < length - 0.99 && Math.abs(v) <= 1.6)
        start ||= u < 1.1
        end ||= u > length - 1.1
        if (u > 2.5 && u < length - 2.5) {
          assert.ok(Math.abs(v) >= 1.4)
          const heading = -Math.sin(p.yaw) * dx - Math.cos(p.yaw) * dz
          handedness ??= Math.sign(v * heading)
          assert.equal(Math.sign(v * heading), handedness)
        }
      }
      assert.ok(start && end)
    }
  }
})

test('a crowd on a winding ramp climbs with it and keeps to its lanes', () => {
  const line = path(
    through(
      [
        [0, 4, 0],
        [18, 6, -9],
        [30, 11, 6],
        [48, 15, 2],
      ],
      { step: 1.7 }
    )
  )
  const [{ walkers }] = shopperRoutes({ routes: [{ ...line, tier: 1 }] }).slice(street.length)
  assert.ok(walkers.length >= 3)
  for (const p of walkers) {
    let low = 99,
      high = 0
    p.sample(0)
    for (let t = 0.1; t < 2.2 * line.length; t += 0.1) {
      const before = p.position.clone()
      p.sample(t)
      const near = line.near(p.position.x, p.position.z)
      assert.ok(near.d < 1.62 && Math.abs(near.y - p.position.y) < 0.12)
      assert.ok(p.position.distanceTo(before) < 0.24)
      low = Math.min(low, p.position.y)
      high = Math.max(high, p.position.y)
    }
    assert.ok(low < 4.3 && high > 14.7)
  }
})

function preview(city) {
  const scene = new Group(),
    camera = new PerspectiveCamera(70, 2, 0.1, 500)
  const models = {
    actor: () => {
      const o = new Group()
      o.userData = { walk() {}, outfit() {} }
      o.j = Object.fromEntries(
        'head body armR foreR legL legR shinL shinR ankleL ankleR'.split(' ').map((k) => [k, new Group()])
      )
      return o
    },
  }
  const tick = shoppers(scene, models, city)
  const shadows = {
    instanceMatrix: {},
    setMatrixAt(i, m) {
      assert.ok(i < maxWalkers && m.elements.every(Number.isFinite))
    },
  }
  return (x, y, z) => {
    camera.position.set(x, y, z)
    camera.updateMatrixWorld()
    const frustum = new Frustum().setFromProjectionMatrix(
      new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
    )
    tick(camera, 10, frustum, shadows)
    assert.equal(scene.children.length, maxWalkers)
    assert.equal(scene.children.filter((a) => a.visible).length, shadows.count)
    return shadows.count
  }
}

test('dense promenades reuse a bounded pool and cull the whole crowd at altitude', () => {
  const count = preview({ markets: Array.from({ length: 18 }, () => market(1)) })
  for (const y of [22, 200, 22]) assert.equal(count(26, y, 15), y === 22 ? maxWalkers : 0)
})

test('corridor openings reveal pedestrians while full tower walls occlude them', () => {
  // Isolate the tunnel from the surrounding street population.
  const routes = [straight({ x: 500, z: 500, dx: 0, dz: -1, length: 42, tier: 2, y: 38 })]
  const towers = [solid(500, 40, 479, 32, 8, 46)]
  const walls = [490, 510].map((x) => solid(x, 40, 479, 12, 8, 46))
  assert.equal(preview({ routes, towers, walls })(500, 39, 504), 3)
  assert.equal(preview({ routes, towers })(500, 39, 504), 0)
})
