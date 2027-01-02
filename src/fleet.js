import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { rides } from './rides.js'

// Street cars share paint, light and trim data in one draw per model and LOD.
// The clear coat and see-through glazing are reserved for the showroom.
function trafficGeometry(group, windows) {
  const parts = []
  group.traverse((part) => {
    if (!part.isMesh) return
    if (windows && part.material.name === 'Glazing') {
      windows[group.name] = part.geometry
      return
    }
    const g = part.geometry.clone()
    const m = part.material,
      count = g.attributes.position.count
    const paint = m.name === 'Coachwork'
    const c = new Float32Array(3 * count),
      f = new Float32Array(3 * count)
    const emission = m.emissiveIntensity * (m.emissive.r + m.emissive.g + m.emissive.b > 0 ? 1 : 0)
    for (let i = 0; i < count; ++i) {
      m.color.toArray(c, i * 3)
      f.set([m.roughness, m.metalness, paint ? -1 : emission], i * 3)
    }
    g.setAttribute('color', new T.BufferAttribute(c, 3))
    g.setAttribute('finish', new T.BufferAttribute(f, 3))
    parts.push(g)
  })
  return mergeGeometries(parts)
}

function trafficMaterial() {
  const mat = new T.MeshStandardMaterial({ vertexColors: true, envMapIntensity: 1.23 })
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader =
      'attribute vec3 finish; varying vec3 vFinish;\n' +
      shader.vertexShader.replace(
        '#include <color_vertex>',
        `
        vFinish = finish;
        vColor = vec4(color,1.);
        #ifdef USE_INSTANCING_COLOR
          if(finish.z < 0.) vColor.rgb=instanceColor;
        #endif
      `
      )
    shader.fragmentShader =
      'varying vec3 vFinish;\n' +
      shader.fragmentShader
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=vFinish.x;')
        .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vFinish.y;')
        .replace(
          '#include <emissivemap_fragment>',
          'totalEmissiveRadiance=diffuseColor.rgb*max(0.,vFinish.z);'
        )
  }
  return mat
}

// Each wheel of a vehicle as [side, axle].
export const hubs = (ride) => [-1, 1].flatMap((s) => ride.axles.map((_, k) => [s, k]))
export function hubTransform(ride, s, k, angle = 0) {
  return new T.Matrix4()
    .makeRotationY(s === 1 ? 0 : Math.PI)
    .multiply(new T.Matrix4().makeRotationX(-angle * s))
    .scale(new T.Vector3().setScalar(ride.wheel / 0.38))
    .setPosition(s * ride.track, ride.wheel, -ride.axles[k])
}
// Only the two sports cars have see-through glass, open spokes and brakes behind them.
export const open = (ride) => ride.name === 'Apex' || ride.name === 'Nova'
// The caliper sits at the back of a front wheel and at the front of a rear one.
export const caliper = (s, k) => (s > 0 === k > 0 ? Math.PI : 0)

export async function loadFleet() {
  const { scene } = await new GLTFLoader().loadAsync(import.meta.env.BASE_URL + 'models/fleet.glb')
  const windows = {}
  const geometry = Object.fromEntries(
    scene.children.map((part) => [
      part.name,
      trafficGeometry(part, /^(Apex|Nova)$/.test(part.name) ? windows : null),
    ])
  )
  const tint = new T.MeshStandardMaterial({
    color: 0x12222e,
    metalness: 0.32,
    roughness: 0.089,
    opacity: 0.755,
    transparent: true,
    depthWrite: false,
  })
  const metal = trafficMaterial()
  function display(name, color) {
    const ride = rides.find((r) => r.name === name)
    const car = scene.getObjectByName(name).clone()
    car.traverse((o) => {
      if (!o.isMesh) return
      const m = o.material
      if (m.name === 'Coachwork') {
        o.material = new T.MeshPhysicalMaterial({
          color,
          roughness: m.roughness,
          metalness: m.metalness,
          clearcoat: 1,
          clearcoatRoughness: 0.124,
          envMapIntensity: 1.1,
        })
        car.userData.enamel = o.material
        // Fine metallic flake resolves only near the lens. Filter it away
        // across grazing surfaces before it can shimmer at speed.
        o.material.onBeforeCompile = (shader) => {
          shader.vertexShader =
            'varying vec3 vPaint;\n' +
            shader.vertexShader.replace(
              '#include <begin_vertex>',
              '#include <begin_vertex>\nvPaint=position;'
            )
          shader.fragmentShader =
            'varying vec3 vPaint;\n' +
            shader.fragmentShader.replace(
              '#include <roughnessmap_fragment>',
              `
            #include <roughnessmap_fragment>
            vec3 a=fract(floor(vPaint*533.)*vec3(.1031,.107,.0942));
            a+=dot(a,a.yzx+19.21);
            float d=(fract((a.x+a.y)*a.z)-.5)*(1.-smoothstep(.002,.009,length(fwidth(vPaint))));
            roughnessFactor+=d*.062;
            diffuseColor.rgb*=.78+.22*smoothstep(.115,.72,vPaint.y)+.121*d;
          `
            )
        }
      }
      if (m.name === 'Glazing') {
        o.material = new T.MeshPhysicalMaterial({
          color: m.color,
          transparent: true,
          opacity: 0.675,
          depthWrite: false,
          roughness: 0.07,
          metalness: 0.2,
          clearcoat: 1,
          clearcoatRoughness: 0.076,
          envMapIntensity: 1.05,
        })
      }
    })
    for (const [s, k] of hubs(ride)) {
      for (const part of open(ride) ? [name + 'Wheel', 'Brake'] : ['DiscWheel']) {
        const obj = scene.getObjectByName(part).clone()
        obj.applyMatrix4(hubTransform(ride, s, k, part === 'Brake' ? caliper(s, k) : 0))
        car.add(obj)
      }
    }
    return car
  }
  return { geometry, metal, tint, windows, display }
}
