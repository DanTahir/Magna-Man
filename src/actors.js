import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { forward, clamp } from './motion.js'

const V = T.Vector3
const identity = new T.Quaternion()
const down = new V(0, -1, 0)
const pivots = { body: [0, 1, 0], head: [0, 1.62, 0], sword: [0.29, 0.78, 0] }
for (const s of [-1, 1]) {
  const l = s < 0 ? 'L' : 'R'
  pivots['arm' + l] = [s * 0.29, 1.46, 0]
  pivots['fore' + l] = [s * 0.29, 1.15, 0]
  pivots['leg' + l] = [s * 0.1, 0.95, 0]
  pivots['shin' + l] = [s * 0.1, 0.52, 0]
}

// Bake Sculta's shared primitives into a mesh per joint. Per-vertex glow preserves
// illuminated inlays without a draw call for each material on each character.
export async function loadModels() {
  const { scene } = await new GLTFLoader().loadAsync(import.meta.env.BASE_URL + 'models/cast.glb')
  const library = {}
  scene.updateMatrixWorld()
  for (const model of scene.children) {
    const bones = (library[model.name] = {})
    for (const joint of model.children) {
      const parts = []
      joint.traverse((o) => {
        if (!o.isMesh) return
        const g = o.geometry.clone().applyMatrix4(o.matrixWorld)
        const m = o.material,
          n = g.attributes.position.count
        const c = new Float32Array(3 * n),
          e = new Float32Array(3 * n),
          tint = new Float32Array(n)
        for (let i = 0; i < n; i++) {
          m.color.toArray(c, i * 3)
          m.emissive.toArray(e, i * 3)
          tint[i] = ['paint', 'coat'].includes(m.name) ? 1 : 0
        }
        g.setAttribute('color', new T.BufferAttribute(c, 3))
        g.setAttribute('glow', new T.BufferAttribute(e, 3))
        g.setAttribute('tint', new T.BufferAttribute(tint, 1))
        parts.push(g)
      })
      const name = joint.name.split('_')[1]
      bones[name] = mergeGeometries(parts)
      const p = pivots[name] || [0, 0, 0]
      bones[name].translate(-p[0], -p[1], -p[2])
    }
  }
  const materials = {}
  function material(name, color) {
    const id = name + color
    if (materials[id]) return materials[id]
    const m = new T.MeshStandardMaterial({
      vertexColors: true,
      roughness: name === 'hero' ? 0.4 : 0.64,
      metalness: 0.23,
    })
    m.onBeforeCompile = (shader) => {
      shader.uniforms.trim = { value: new T.Color(color) }
      shader.vertexShader =
        'attribute float tint; attribute vec3 glow; varying vec3 vGlow; uniform vec3 trim;\n' +
        shader.vertexShader.replace(
          '#include <color_vertex>',
          '#include <color_vertex>\nvGlow=glow; vColor.rgb=mix(vColor.rgb,trim,tint);'
        )
      shader.fragmentShader =
        'varying vec3 vGlow;\n' +
        shader.fragmentShader.replace(
          '#include <emissivemap_fragment>',
          '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vGlow*1.65;'
        )
    }
    return (materials[id] = m)
  }
  function actor(name, color = 0xffffff) {
    const group = new T.Group(),
      joints = {}
    for (const [key, geo] of Object.entries(library[name])) {
      const mesh = (joints[key] = new T.Mesh(geo, material(name, color)))
      mesh.position.fromArray(pivots[key] || [0, 0, 0])
      group.add(mesh)
    }
    if (name === 'hero') {
      for (const side of ['L', 'R']) {
        joints['arm' + side].attach(joints['fore' + side])
        joints['leg' + side].attach(joints['shin' + side])
      }
      joints.foreR.attach(joints.sword)
      joints.sword.visible = false
    }
    group.j = joints
    return group
  }
  return { actor, library, material }
}

export function poseTitle(hero, t) {
  const j = hero.j
  hero.rotation.set(0.025, Math.PI - 0.61, 0)
  hero.position.y = 0.009 * Math.sin(t * 1.85)
  j.body.rotation.y = 0.05
  j.head.rotation.set(-0.035, -0.18 + 0.025 * Math.sin(t * 0.84), -0.08)
  for (const s of [-1, 1]) {
    const l = s === 1 ? 'R' : 'L'
    j['arm' + l].rotation.set(s === 1 ? -0.24 : 0.02, 0, s * (0.255 + 0.016 * Math.sin(t * 1.85)))
    j['fore' + l].rotation.set(s === 1 ? 0.53 : 0.32, 0, -s * 0.15)
    j['leg' + l].rotation.set(0.24 * s, 0, 0.24 * s)
    j['shin' + l].rotation.x = -0.18
  }
}
export function poseHero(hero, a, keys, t, dt) {
  const j = hero.j
  const speed = Math.hypot(a.v.x, a.v.z)
  // Keep the world heading separate from Euler decomposition of the flight pose.
  // Local forward is -Z. At a vertical apex retain the last horizontal bearing.
  const flight = a.rope || (!a.ground && !a.wall)
  const previous = hero.userData.heading ?? -keys.yaw
  const velocityYaw = Math.atan2(-a.v.x, -a.v.z)
  let heading
  if (flight) heading = speed > 0.05 ? velocityYaw : previous
  else {
    const target = a.wall
      ? Math.atan2(a.wall.x, a.wall.z)
      : !a.fire && !a.blade && speed > 2
        ? velocityYaw
        : -keys.yaw
    const delta = Math.atan2(Math.sin(target - previous), Math.cos(target - previous))
    heading = previous + delta * (1 - Math.exp(-dt * 19))
  }
  hero.userData.heading = heading
  const running = a.ground || a.wall
  const stride = running ? Math.sin(t * 14) * clamp((a.wall ? 16 : speed) / 10, 0, 1) : 0
  hero.position.copy(a.p)
  const tilt =
    a.wall && !a.rope
      ? -0.19
      : a.ground
        ? (-0.14 * speed) / 14
        : a.rope
          ? clamp(a.v.y / 49, -0.52, 0.51)
          : keys.dive
            ? -1.25
            : -0.31
  const bank = a.rope ? -a.hand * clamp(a.rope.age * 1.6, 0, 0.15) : 0
  const lean = T.MathUtils.damp(hero.userData.bank || 0, bank, 11, dt)
  hero.userData.bank = lean
  hero.rotation.set(tilt, heading, lean, 'YXZ')
  hero.position.add(new V(0, -0.98, 0).applyQuaternion(hero.quaternion))
  hero.position.y += (running ? 0.055 * Math.abs(stride) : 0) - a.land * 0.15
  j.body.rotation.set(0, !flight && a.blade ? Math.sin(9 * a.blade) * 0.56 : 0, 0)
  j.head.rotation.set(-tilt * 0.55 + keys.pitch * 0.38, 0, 0)
  hero.updateMatrixWorld()
  const blend = 1 - Math.exp(-dt * 21)
  for (const s of [-1, 1]) {
    const l = s === 1 ? 'R' : 'L',
      arm = j['arm' + l],
      fore = j['fore' + l]
    const attached = a.rope && a.hand === s
    const aim = a.fire && s === (a.rope ? a.hand * -1 : 1)
    const attack = a.blade && s === 1
    const q = new T.Quaternion()
    if (attached || aim) {
      const dst = attached
        ? a.rope.point.clone().sub(arm.getWorldPosition(new V())).normalize()
        : forward(keys.yaw).multiplyScalar(Math.cos(keys.pitch)).setY(Math.sin(keys.pitch))
      q.setFromUnitVectors(down, dst.applyQuaternion(hero.quaternion.clone().invert()))
    } else if (attack) {
      q.setFromEuler(new T.Euler(1, -1.45 + a.blade * 8, 0.28, 'YXZ'))
    } else {
      q.setFromEuler(
        new T.Euler(
          running ? -0.18 - s * stride * 0.96 : -0.63 + s * 0.22,
          0,
          s * (running ? 0.18 : a.rope ? 0.65 : 1.26)
        )
      )
    }
    arm.quaternion.slerp(q, attached || aim ? 1 : blend)
    fore.quaternion.slerp(
      attached || aim
        ? identity
        : new T.Quaternion().setFromAxisAngle(
            new V(1, 0, 0),
            attack ? 0.31 : running ? 0.65 + Math.abs(stride) * 0.48 : 0.35
          ),
      blend
    )
    const leg = j['leg' + l],
      shin = j['shin' + l]
    leg.rotation.z = s * (running ? 0.11 : 0.24)
    leg.rotation.x = T.MathUtils.lerp(
      leg.rotation.x,
      running ? 0.21 + s * stride * 0.96 + a.land * 0.65 : keys.dive ? 0.05 : s === a.hand ? 1.03 : -0.13,
      blend
    )
    shin.rotation.x = T.MathUtils.lerp(
      shin.rotation.x,
      running
        ? -0.19 - Math.max(0, -stride * s) * 0.93 - a.land * 1.2
        : keys.dive
          ? -0.24
          : s === a.hand
            ? -1.32
            : -0.77,
      blend
    )
  }
  j.sword.visible = a.blade > 0
  j.sword.scale.z = clamp(a.blade * 16, 0.03, 1)
}
export function wrist(hero, s) {
  return hero.j[s === 1 ? 'foreR' : 'foreL'].localToWorld(new V(0, -0.28, -0.08))
}
export function walk(actor, t, pace) {
  for (const s of [-1, 1]) {
    const side = s === 1 ? 'R' : 'L'
    actor.j['leg' + side].rotation.x = s * Math.sin(t) * pace
    const arm = actor.j['arm' + side]
    if (arm) arm.rotation.x = -s * Math.sin(t) * pace
  }
}
