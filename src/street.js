import * as T from 'three'
import { rng } from './city.js'
import { walk } from './actors.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

const hubs = [
  [-1, -1],
  [-1, 1],
  [1, -1],
  [1, 1],
]
const hubTransform = (s, end, angle = 0) =>
  new T.Matrix4()
    .makeRotationY(s === 1 ? 0 : Math.PI)
    .multiply(new T.Matrix4().makeRotationX(-angle * s))
    .setPosition(s * 0.945, 0.36, end * 1.48)
function coachwork(models, gt) {
  const { taxi } = models.library
  return mergeGeometries([taxi.chassis, gt ? taxi.touring : taxi.coupe])
}
export function displayCar(models, gt, color) {
  const car = new T.Group()
  car.add(new T.Mesh(coachwork(models, gt), models.material('taxi', color)))
  for (const [s, end] of hubs) {
    const mesh = new T.Mesh(models.library.wheel.hub, models.material('wheel', 0))
    mesh.applyMatrix4(hubTransform(s, end))
    car.add(mesh)
  }
  return car
}

function pool(scene, geometry, material, count) {
  const mesh = new T.InstancedMesh(geometry, material, count)
  mesh.frustumCulled = false
  mesh.count = 0
  scene.add(mesh)
  return mesh
}

export function streets(scene, models) {
  const rnd = rng(535),
    pop = []
  const colors = [0x2a3442, 0xff6605, 0x741233, 0x087f98, 0x1744b4, 0xc40119, 0xd8dadd, 0x908069]
  const shells = [coachwork(models, false), coachwork(models, true)]
  const fleets = colors.map((color, i) => pool(scene, shells[i % 2], models.material('taxi', color), 90))
  const wheels = pool(scene, models.library.wheel.hub, models.material('wheel', 0), 96)
  const distantWheel = new T.CylinderGeometry(0.36, 0.36, 0.23, 14).rotateZ(Math.PI / 2)
  const tires = pool(scene, distantWheel, new T.MeshStandardMaterial({ color: 0x0b0c11 }), 480)
  const footprint = new T.PlaneGeometry(2.82, 5.73).rotateX(-Math.PI / 2)
  const shadows = pool(
    scene,
    footprint,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader:
        'varying vec2 p; void main(){p=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}',
      fragmentShader:
        'varying vec2 p;void main(){gl_FragColor=vec4(.002,.002,.003,(1.-smoothstep(.48,1.,max(abs(p.x),abs(p.y))))*.92);}',
    }),
    120
  )
  const steps = pool(
    scene,
    new T.PlaneGeometry(1.1, 0.82).rotateX(-Math.PI / 2),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader:
        'varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}',
      fragmentShader:
        'varying vec2 p;void main(){gl_FragColor=vec4(.001,.003,.007,(1.-smoothstep(.07,1.,length(p)))*.9);}',
    }),
    410
  )
  const lights = pool(
    scene,
    new T.PlaneGeometry(2.45, 4.6).rotateX(-Math.PI / 2),
    new T.ShaderMaterial({
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      vertexShader:
        'varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}',
      fragmentShader:
        'varying vec2 p;void main(){vec2 q=vec2((p.x-.5)*2.,(p.y-.18)*1.25);float d=length(q);gl_FragColor=vec4(.21,.48,.69,.5*(1.-smoothstep(.03,.88,d)));}',
    }),
    240
  )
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
            fleet: fleets[Math.floor(rnd() * fleets.length)],
          })
        }
    }
  for (let i = 0; i < 410; i++) {
    const obj = models.actor(i % 2 ? 'local' : 'courier', colors[(i + Math.floor(i / 7)) % 8])
    obj.scale.setScalar((i % 2 ? 0.982 : 0.919) + rnd() * 0.06)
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
  const frustum = new T.Frustum(),
    vp = new T.Matrix4(),
    sphere = new T.Sphere(center, 3.5)
  const temp = new T.Matrix4(),
    lightOffset = [-1, 1].map((s) => new T.Matrix4().makeTranslation(s * 0.72, 0.03, -3.41))
  return (camera, t) => {
    camera.updateMatrixWorld()
    frustum.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse))
    wheels.count = tires.count = shadows.count = lights.count = 0
    const offsets = hubs.map(([s, end]) => hubTransform(s, end, (t * 10.4) / 0.36))
    for (const mesh of fleets) mesh.count = 0
    for (const { across, s, lane, offset, rotation, fleet } of cars) {
      const u = (((t * 10.4 + offset) % 624) - 312) * s
      center.set(across ? u : lane, 0, across ? lane : -u)
      const dist = center.distanceToSquared(camera.position)
      if (dist > 137 ** 2 || !frustum.intersectsSphere(sphere)) continue
      matrix.makeRotationY(rotation).setPosition(center)
      fleet.setMatrixAt(fleet.count++, matrix)
      const rolling = dist < 32 ** 2 ? wheels : tires
      for (const offset of offsets)
        rolling.setMatrixAt(rolling.count++, temp.multiplyMatrices(matrix, offset))
      shadows.setMatrixAt(shadows.count++, temp.copy(matrix).setPosition(center.x, 0.026, center.z))
      for (const offset of lightOffset)
        lights.setMatrixAt(lights.count++, temp.multiplyMatrices(matrix, offset))
    }
    for (const mesh of [...fleets, wheels, tires, shadows, lights]) mesh.instanceMatrix.needsUpdate = true
    steps.count = 0
    for (const { obj, speed, way, across, offset } of pop) {
      const u = ((((t * speed + offset) % 640) + 640) % 640) - 320
      obj.position.set(across ? u : way, 0, across ? way : -u)
      const d = obj.position.distanceToSquared(camera.position)
      center.copy(obj.position)
      center.y = 1
      obj.visible = d < 58 ** 2 && frustum.intersectsSphere(sphere)
      if (obj.visible) {
        steps.setMatrixAt(
          steps.count++,
          matrix.makeRotationY(obj.rotation.y).setPosition(center.x, 0.017, center.z)
        )
        obj.position.y = 0.021 * Math.cos(t * speed * 8 + offset * 2)
      }
      if (obj.visible) walk(obj, t * Math.abs(speed) * 4 + offset, 0.47)
    }
    steps.instanceMatrix.needsUpdate = true
  }
}
