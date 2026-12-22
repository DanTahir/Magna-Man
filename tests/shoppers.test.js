import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Frustum, Group, Matrix4, PerspectiveCamera } from 'three'
import { maxWalkers, shopperRoutes, shoppers } from '../src/shoppers.js'

const market = (tier, angle = 0, width = 26) => ({ x: 26, z: -10, angle, width, tier, y: tier * 21 })
const street = shopperRoutes({})

test('sidewalk circulation stays out of traffic even without markets', () => {
  for (const sector of street) {
    for (const p of sector.walkers) {
      for (const t of [0, 17, 64, 99]) {
        p.sample(t)
        const curb = (v) => Math.abs(v - 52 * Math.round(v / 52))
        assert.ok(Math.min(curb(p.position.x), curb(p.position.z)) > 6.5)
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

test('dense promenades reuse a bounded pool and cull the whole crowd at altitude', () => {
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
  const tick = shoppers(scene, models, { markets: Array.from({ length: 18 }, () => market(1)) })
  const shadows = {
    instanceMatrix: {},
    setMatrixAt(i, m) {
      assert.ok(i < maxWalkers && m.elements.every(Number.isFinite))
    },
  }
  for (const y of [22, 200, 22]) {
    camera.position.set(26, y, 15)
    camera.updateMatrixWorld()
    const frustum = new Frustum().setFromProjectionMatrix(
      new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
    )
    tick(camera, 10, frustum, shadows)
    assert.equal(shadows.count, y === 22 ? maxWalkers : 0)
    assert.equal(scene.children.length, maxWalkers)
    assert.equal(scene.children.filter((a) => a.visible).length, shadows.count)
  }
})
