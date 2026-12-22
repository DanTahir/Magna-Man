import * as T from 'three'
import { rng } from './city.js'
import { walk } from './actors.js'
import { hubs, hubTransform } from './fleet.js'

export function displayCar(models, gt, color) {
  return models.fleet.display(gt, color)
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
  const { geometry, metal } = models.fleet
  const fleet = (name) => pool(scene, geometry[name], metal, 128)
  const modelsByRange = ['Apex', 'Nova'].map((name) => ({
    close: fleet(name),
    glass: pool(scene, models.fleet.windows[name], models.fleet.tint, 16),
    distance: fleet(name + 'LOD'),
    wheel: fleet(name + 'Wheel'),
  }))
  const brakes = fleet('Brake'),
    rims = pool(scene, geometry.WheelLOD, metal, 256)
  const distantWheel = new T.CylinderGeometry(0.38, 0.38, 0.254, 12).rotateZ(Math.PI / 2)
  const tires = pool(scene, distantWheel, new T.MeshStandardMaterial({ color: 0x14151c }), 480)
  const fleets = [
    ...modelsByRange.flatMap((f) => [f.close, f.glass, f.distance, f.wheel]),
    brakes,
    rims,
    tires,
  ]
  const footprint = new T.PlaneGeometry(3.09, 5.98).rotateX(-Math.PI / 2)
  const shadows = pool(
    scene,
    footprint,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader:
        'varying vec2 p; void main(){p=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 p; void main(){
          vec2 q=abs(p);
          float body=1.-smoothstep(.49,.99,max(q.x,q.y));
          float tires=1.-smoothstep(.063,.201,length(q-vec2(.575,.49)));
          gl_FragColor=vec4(.001,.002,.003,.972*max(body,tires));
        }`,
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
    new T.PlaneGeometry(2.85, 7.2).rotateX(-Math.PI / 2),
    new T.ShaderMaterial({
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      vertexShader:
        'varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 p;void main(){float w=pow(p.y,.5);float edge=abs(p.x-.5);
       float f=(1.-smoothstep(.0,.96,p.y))*smoothstep(0.,.11,p.y)*(1.-smoothstep(.03+.12*w,.08+.405*w,edge));
       gl_FragColor=vec4(.35,.70,1.,.55*f);}`,
    }),
    240
  )
  const brakeLights = pool(
    scene,
    new T.PlaneGeometry(2.35, 2.1).rotateX(-Math.PI / 2),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      vertexShader:
        'varying vec2 p; void main(){p=uv;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}',
      fragmentShader:
        'varying vec2 p;void main(){float k=1.-smoothstep(.14,.55,abs(p.x-.5));gl_FragColor=vec4(1.,.007,.022,.31*k*(1.-smoothstep(.01,.98,abs(p.y-.64)*1.91)));}',
    }),
    120
  )
  const paintColors = colors.map((v) => new T.Color(v))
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
            paint: Math.floor(rnd() * colors.length),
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
    lightOffset = [-1, 1].map((s) => new T.Matrix4().makeTranslation(s * 0.624, 0.028, -5.49)),
    rearOffset = new T.Matrix4().makeTranslation(0, 0.029, 2.53),
    fixed = hubs.map(([s, end]) => hubTransform(s, end, s === end ? Math.PI : 0))
  return (camera, t) => {
    camera.updateMatrixWorld()
    frustum.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse))
    brakeLights.count = shadows.count = lights.count = 0
    const offsets = hubs.map(([s, end]) => hubTransform(s, end, (t * 10.4) / 0.38))
    for (const mesh of fleets) mesh.count = 0
    for (const { across, s, lane, offset, rotation, paint } of cars) {
      const u = (((t * 10.4 + offset) % 624) - 312) * s
      center.set(across ? u : lane, 0, across ? lane : -u)
      const dist = center.distanceToSquared(camera.position)
      if (dist > 137 ** 2 || !frustum.intersectsSphere(sphere)) continue
      matrix.makeRotationY(rotation).setPosition(center)
      const kit = modelsByRange[paint % 2]
      const fleet = dist < 19 ** 2 ? kit.close : kit.distance
      if (fleet === kit.close) kit.glass.setMatrixAt(kit.glass.count++, matrix)
      fleet.setColorAt(fleet.count, paintColors[paint])
      fleet.setMatrixAt(fleet.count++, matrix)
      const rolling = dist < 15 ** 2 ? kit.wheel : dist < 47 ** 2 ? rims : tires
      for (let j = 0; j < 4; j++) {
        rolling.setMatrixAt(rolling.count++, temp.multiplyMatrices(matrix, offsets[j]))
        if (dist < 15 ** 2) brakes.setMatrixAt(brakes.count++, temp.multiplyMatrices(matrix, fixed[j]))
      }
      brakeLights.setMatrixAt(brakeLights.count++, temp.multiplyMatrices(matrix, rearOffset))
      shadows.setMatrixAt(shadows.count++, temp.copy(matrix).setPosition(center.x, 0.026, center.z))
      for (const offset of lightOffset)
        lights.setMatrixAt(lights.count++, temp.multiplyMatrices(matrix, offset))
    }
    for (const mesh of [...fleets, brakeLights, shadows, lights]) {
      if (!mesh.count) continue
      mesh.instanceMatrix.needsUpdate = true
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    }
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
