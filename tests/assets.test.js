import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

// Inspect the two GLB chunks directly, including Blender's original weights.
// Three.js normalizes weights when loading a skin, masking broken exports.
function model(name) {
  const file = readFileSync(new URL('../public/models/' + name + '.glb', import.meta.url))
  assert.equal(file.toString('ascii', 0, 4), 'glTF')
  assert.equal(file.readUInt32LE(4), 2)
  assert.equal(file.readUInt32LE(8), file.length)
  assert.equal(file.toString('ascii', 16, 20), 'JSON')
  const end = 20 + file.readUInt32LE(12)
  const gltf = JSON.parse(file.toString('utf8', 20, end))
  assert.equal(file.toString('ascii', end + 4, end + 8), 'BIN\0')
  const binary = file.subarray(end + 8)
  assert.equal(binary.length, file.readUInt32LE(end))
  for (const view of gltf.bufferViews) assert.ok((view.byteOffset ?? 0) + view.byteLength <= binary.length)

  const nodes = new Map(gltf.nodes.map((n) => [n.name, n]))
  function geometry(key) {
    const mesh = gltf.meshes[nodes.get(key)?.mesh]
    assert.ok(mesh?.primitives.length, name + ' missing mesh ' + key)
    return mesh.primitives
  }
  function size(key) {
    const count = geometry(key).reduce((sum, p) => sum + gltf.accessors[p.indices].count, 0)
    assert.ok(count > 0 && count % 3 === 0, key + ' requires indexed triangles')
    return count
  }
  function rig(key, required) {
    const skin = gltf.skins[nodes.get(key)?.skin]
    assert.ok(skin, key + ' missing skin')
    const joints = skin.joints.map((i) => gltf.nodes[i].name)
    for (const bone of required) assert.ok(joints.includes(bone), key + ' missing ' + bone)
    for (const { attributes } of geometry(key)) {
      const weights = gltf.accessors[attributes.WEIGHTS_0]
      assert.equal(weights.type, 'VEC4')
      assert.equal(weights.componentType, 5126) // glTF FLOAT
      assert.equal(weights.count, gltf.accessors[attributes.JOINTS_0].count)
      assert.equal(weights.count, gltf.accessors[attributes.POSITION].count)
      const view = gltf.bufferViews[weights.bufferView]
      const start = (view.byteOffset ?? 0) + (weights.byteOffset ?? 0)
      for (let i = 0; i < weights.count; i++) {
        const offset = start + i * (view.byteStride ?? 16)
        let sum = 0
        for (let j = 0; j < 4; j++) {
          const w = binary.readFloatLE(offset + j * 4)
          assert.ok(w >= 0 && w <= 1, key + ' invalid weight at vertex ' + i)
          sum += w
        }
        assert.ok(Math.abs(sum - 1) < 1e-4, key + ' unnormalized weights at vertex ' + i)
      }
    }
    return joints
  }
  // A module built from several parts, counted together.
  function total(key) {
    const node = nodes.get(key)
    assert.ok(node, name + ' missing ' + key)
    const count = (n) =>
      (n.mesh === undefined
        ? 0
        : gltf.meshes[n.mesh].primitives.reduce((sum, p) => sum + gltf.accessors[p.indices].count, 0)) +
      (n.children ?? []).reduce((sum, i) => sum + count(gltf.nodes[i]), 0)
    const sum = count(node)
    assert.ok(sum > 0 && sum % 3 === 0, key + ' is empty')
    return sum
  }
  return { size, rig, total }
}

const limbs = (...bones) => bones.flatMap((bone) => [bone + 'L', bone + 'R'])
const body = ['body', 'head', ...limbs('leg', 'shin')]

test('Blender hero has a separate sword and weighted traversal rig', () => {
  const hero = model('hero')
  hero.size('Ironblade')
  hero.rig('Magna-Man', [...body, ...limbs('arm', 'fore', 'foot')])
})

test('pedestrians and mercenaries share joint order across skinned detail levels', () => {
  const people = model('people')
  for (const key of ['courier', 'local', 'merc']) {
    const upper = key === 'merc' ? ['aim'] : limbs('arm', 'fore')
    const joints = people.rig(key, [...body, ...limbs('ankle'), ...upper])
    assert.deepEqual(people.rig(key + 'Far', []), joints)
    assert.ok(people.size(key + 'Far') < people.size(key))
  }
})

test('traffic has lighter meshes for both cars and their wheels', () => {
  const { size } = model('fleet')
  size('Brake')
  for (const car of ['Apex', 'Nova']) {
    assert.ok(size(car + 'LOD') < size(car))
    assert.ok(size('WheelLOD') < size(car + 'Wheel'))
  }
})

test('New Meridian exports the district kit and moving transit', () => {
  const { size } = model('meridian')
  for (const key of 'Beacon Cooler Orbit Pier0 Pier1 Pier2 Rail Relay Sill Skiff Terrace Transit Vend'.split(
    ' '
  )) {
    size(key)
  }
})

test('the market kit contains whole storefronts, freestanding stalls and a flowering tree', () => {
  const { size } = model('market')
  for (const name of ['Shop0', 'Shop1', 'Shop2', 'Stand0', 'Stand1', 'Stand2', 'Sakura']) size(name)
})

test('each passage has its own Blender gate and structural rib', () => {
  const { size } = model('arcades')
  for (const tier of [0, 1, 2]) for (const name of ['Gate', 'Rib']) size(name + tier)
})

test('the metropolis kit has every piece the streets ask for, and lighter trees for far away', () => {
  const { total } = model('metropolis')
  const source = readFileSync(new URL('../src/furnish.js', import.meta.url), 'utf8')
  // Names passed straight to `place` or `even`, minus those from older kits.
  const older = new Set(['Sakura', 'Tank', 'Dish', 'Pipes', 'Mast'])
  const named = [...source.matchAll(/(?:place|even)\(\s*(?:across \? )?'([A-Z]\w+)'/g)].map((m) => m[1])
  assert.ok(new Set(named).size > 18)
  for (const name of new Set(named))
    if (!older.has(name) && !/^(Lantern|Laundry|Orrery)$/.test(name)) total(name)
  for (const name of ['Lantern', 'Laundry']) for (const k of [0, 1]) total(name + k)
  for (const k of [0, 1, 2]) total('Orrery' + k)
  for (const name of ['Elm', 'Ginkgo', 'Bower']) assert.ok(total(name + 'Far') * 4 < total(name))
  for (const name of ['SakuraFar', 'Hedge']) total(name)
})
