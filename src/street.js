import * as T from 'three'
import { rng } from './city.js'
import { walk } from './actors.js'

export function streets(scene, models) {
  const rnd = rng(535),
    pop = []
  const colors = [0x343754, 0xffbd29, 0x9841ac, 0x25bfc6, 0x10658b, 0xef4357, 0xeeeeff]
  // Perpendicular traffic streams pass intersections half a cycle apart.
  // Instance each paint color in one batch to keep street-level rendering cheap.
  const fleets = colors.map((color) => {
    const mesh = new T.InstancedMesh(models.library.taxi.chassis, models.material('taxi', color), 80)
    mesh.frustumCulled = false
    scene.add(mesh)
    return mesh
  })
  const cars = [],
    matrix = new T.Matrix4(),
    center = new T.Vector3()
  for (const across of [true, false])
    for (const s of [-1, 1]) {
      for (let i = -5; i <= 5; i++)
        for (let j = 0; j < 12; j++) {
          const lane = i * 52 + (rnd() > 0.56 ? 4.8 : 1.76) * s
          const rotation = (across ? -Math.PI / 2 : 0) + (s < 0 ? Math.PI : 0)
          cars.push({
            across,
            s,
            lane,
            offset: j * 52 + (across ? 0 : 26),
            rotation,
            fleet: fleets[Math.floor(rnd() * 7)],
          })
        }
    }
  for (let i = 0; i < 410; i++) {
    const obj = models.actor('local', colors[i % colors.length])
    const s = rnd() < 0.5 ? -1 : 1,
      across = i % 2 === 0
    const way = (Math.floor(rnd() * 11) - 5) * 52
    const lane = (7.18 + rnd() * 1.08) * (rnd() < 0.5 ? 1 : -1)
    const speed = (1.1 + rnd() * 0.75) * s
    const offset = rnd() * 640
    obj.rotation.y = (across ? -Math.PI / 2 : 0) + (s < 0 ? Math.PI : 0)
    pop.push({ obj, speed, way: way + lane, across, offset })
    scene.add(obj)
  }
  return (camera, t) => {
    for (const mesh of fleets) mesh.count = 0
    for (const { across, s, lane, offset, rotation, fleet } of cars) {
      const u = (((t * 10.4 + offset) % 624) - 312) * s
      center.set(across ? u : lane, 0, across ? lane : -u)
      if (center.distanceToSquared(camera.position) > 175 ** 2) continue
      matrix.makeRotationY(rotation).setPosition(center)
      fleet.setMatrixAt(fleet.count++, matrix)
    }
    for (const mesh of fleets) mesh.instanceMatrix.needsUpdate = true
    for (const { obj, speed, way, across, offset } of pop) {
      const u = ((((t * speed + offset) % 640) + 640) % 640) - 320
      obj.position.set(across ? u : way, 0, across ? way : -u)
      const d = obj.position.distanceToSquared(camera.position)
      obj.visible = d < 83 ** 2
      if (obj.visible) walk(obj, t * speed * 4 + offset, 0.47)
    }
  }
}
