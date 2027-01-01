import * as T from 'three'
import { maxWalkers, shoppers } from './shoppers.js'
import { hubs, hubTransform } from './fleet.js'
import { traffic } from './traffic.js'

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

export function streets(scene, models, city) {
  const crowd = shoppers(scene, models, city)
  const colors = [0x2a3442, 0xff6605, 0x741233, 0x087f98, 0x1744b4, 0xc40119, 0xd8dadd, 0x908069]
  const { geometry, metal } = models.fleet
  const sim = (city.traffic = traffic(city, { paints: colors.length }))
  const fleet = (name) => pool(scene, geometry[name], metal, 192)
  const modelsByRange = ['Apex', 'Nova'].map((name) => ({
    close: fleet(name),
    glass: pool(scene, models.fleet.windows[name], models.fleet.tint, 48),
    distance: fleet(name + 'LOD'),
    wheel: fleet(name + 'Wheel'),
  }))
  const brakes = fleet('Brake'),
    rims = pool(scene, geometry.WheelLOD, metal, 400)
  const distantWheel = new T.CylinderGeometry(0.38, 0.38, 0.254, 12).rotateZ(Math.PI / 2)
  const tires = pool(scene, distantWheel, new T.MeshStandardMaterial({ color: 0x14151c }), 800)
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
    200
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
    maxWalkers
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
    400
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
    600
  )
  const paintColors = colors.map((v) => new T.Color(v))
  const matrix = new T.Matrix4(),
    center = new T.Vector3(),
    along = new T.Vector3(),
    across = new T.Vector3(),
    up = new T.Vector3()
  const frustum = new T.Frustum(),
    vp = new T.Matrix4(),
    sphere = new T.Sphere(center, 3.5)
  const temp = new T.Matrix4(),
    lightOffset = [-1, 1].map((s) => new T.Matrix4().makeTranslation(s * 0.624, 0.028, -5.49)),
    rearOffset = new T.Matrix4().makeTranslation(0, 0.029, 2.53),
    fixed = hubs.map(([s, end]) => hubTransform(s, end, s === end ? Math.PI : 0)),
    flat = new T.Matrix4().makeTranslation(0, 0.026, 0),
    // One turn of a wheel, in steps too small to see.
    turns = 90,
    rolled = hubs.map(([s, end]) =>
      Array.from({ length: turns }, (_, i) => hubTransform(s, end, (i / turns) * Math.PI * 2))
    )
  const put = (mesh, m) => {
    if (mesh.count < mesh.instanceMatrix.count) mesh.setMatrixAt(mesh.count++, m)
  }
  return (camera, t) => {
    camera.updateMatrixWorld()
    frustum.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse))
    brakeLights.count = shadows.count = lights.count = 0
    for (const mesh of fleets) mesh.count = 0
    for (const car of sim.cars) {
      center.set(car.x, car.y, car.z)
      const dist = center.distanceToSquared(camera.position)
      if (dist > 137 ** 2 || !frustum.intersectsSphere(sphere)) continue
      // The bonnet points down the local -z axis.
      along.set(-car.tx, -car.slope, -car.tz).normalize()
      across.set(along.z, 0, -along.x).normalize()
      matrix.makeBasis(across, up.crossVectors(along, across), along).setPosition(center)
      const kit = modelsByRange[car.paint % 2]
      const body = dist < 19 ** 2 ? kit.close : kit.distance
      if (body.count < body.instanceMatrix.count) body.setColorAt(body.count, paintColors[car.paint])
      put(body, matrix)
      if (body === kit.close) put(kit.glass, matrix)
      const rolling = dist < 15 ** 2 ? kit.wheel : dist < 47 ** 2 ? rims : tires
      const turn = Math.floor(((car.roll / 0.38 / (Math.PI * 2)) % 1) * turns)
      for (let j = 0; j < 4; j++) {
        put(rolling, temp.multiplyMatrices(matrix, rolled[j][turn]))
        if (dist < 15 ** 2) put(brakes, temp.multiplyMatrices(matrix, fixed[j]))
      }
      // Tail lights flare when the driver is on the brakes.
      temp.multiplyMatrices(matrix, rearOffset)
      for (let k = car.brake > 0.3 ? 3 : 1; k > 0; k--) put(brakeLights, temp)
      put(shadows, temp.multiplyMatrices(matrix, flat))
      for (const offset of lightOffset) put(lights, temp.multiplyMatrices(matrix, offset))
    }
    for (const mesh of [...fleets, brakeLights, shadows, lights]) {
      if (!mesh.count) continue
      mesh.instanceMatrix.needsUpdate = true
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    }
    crowd(camera, t, frustum, steps)
  }
}
