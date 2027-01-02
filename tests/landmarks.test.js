import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { Box3, Vector3 } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { layout } from '../src/city.js'
import { crown } from '../src/landmarks.js'
import { advance, anchor, newPlayer, ray, SPAWN, STEP } from '../src/motion.js'

const city = layout()
const roofs = new Map()
for (const b of city.towers) {
  const key = [b.x, b.z].join(',')
  if ((roofs.get(key)?.hi[1] ?? 0) < b.hi[1]) roofs.set(key, b)
}
const placed = []
for (const roof of roofs.values()) {
  const first = city.boxes.length
  crown((name, x, y, z, yaw, scale) => placed.push({ name, x, y, z, yaw, scale, roof }), city, roof)
  if (city.boxes.length > first) placed.at(-1).contacts = city.boxes.slice(first)
}

test('Blender skyline meshes and contacts fit their roofs', async () => {
  const kit = new Map()
  for (const file of ['meridian', 'landmarks']) {
    const bytes = readFileSync(new URL('../public/models/' + file + '.glb', import.meta.url))
    const { scene } = await new GLTFLoader().parseAsync(
      bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length),
      ''
    )
    for (const o of scene.children) kit.set(o.name, o)
  }
  for (const { name, x, y, z, yaw, scale, roof, contacts } of placed) {
    const mesh = kit.get(name)
    assert.ok(mesh, name)
    mesh.position.set(x, y, z)
    mesh.rotation.y = yaw
    mesh.scale.setScalar(scale)
    const { min, max } = new Box3().setFromObject(mesh)
    assert.ok(Math.abs(min.y - roof.hi[1]) < 0.05, name)
    assert.ok(contacts.length)
    for (const contact of contacts) {
      assert.equal(contact.attach, false)
      assert.ok(contact.lo[1] >= roof.hi[1] - 0.001)
      min.min(new Vector3().fromArray(contact.lo))
      max.max(new Vector3().fromArray(contact.hi))
    }
    assert.ok(min.x >= roof.lo[0] && max.x <= roof.hi[0] && min.z >= roof.lo[2] && max.z <= roof.hi[2], name)
  }
})

test('landmark collisions leave the first grab and full avenue swing clear', () => {
  const baseline = layout().boxes
  // Neither winding in nor paying out keeps the whole flight at street canyon height.
  const controls = { yaw: 0, pitch: -0.18, x: 0, z: 0, swing: true }
  const a = newPlayer(),
    b = newPlayer()
  for (let i = 0; i < 8 / STEP; i++) {
    advance(a, controls, baseline, STEP)
    advance(b, controls, city.boxes, STEP)
    assert.ok(a.p.distanceTo(b.p) < 0.001)
  }
  assert.ok(b.p.z < -270)
  for (const hand of [-1, 1]) assert.ok(anchor(city.boxes, SPAWN, 0, -0.18, hand)?.box.attach)
})

test('each Solar ring blocks its supports but leaves room to fly through the opening', () => {
  const rings = placed.filter((o) => o.name === 'Solar')
  assert.ok(rings.length)
  for (const { contacts, x, y, z, yaw, scale } of rings) {
    const up = new Vector3(0, 1, 0)
    const normal = new Vector3(0, 0, -1).applyAxisAngle(up, yaw)
    const origin = new Vector3(x, y + 15.8 * scale, z).addScaledVector(normal, -8 * scale)
    assert.equal(ray(contacts, origin, normal, 16 * scale, 1), null)
    for (const side of [-1, 1]) {
      const post = origin.clone().add(new Vector3(side * 10 * scale, 0, 0).applyAxisAngle(up, yaw))
      assert.ok(ray(contacts, post, normal, 16 * scale))
    }
  }
})
