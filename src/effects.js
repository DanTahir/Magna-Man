import * as T from 'three'
import { rng } from './city.js'

const V = T.Vector3
const axis = new V(0, 1, 0)
export function stretch(mesh, from, to, w) {
  const delta = to.clone().sub(from)
  mesh.position.lerpVectors(from, to, 0.5)
  mesh.scale.set(w, delta.length(), w)
  mesh.quaternion.setFromUnitVectors(axis, delta.normalize())
}

export function dust(scene, count) {
  const geo = new T.BufferGeometry()
  const positions = new T.BufferAttribute(new Float32Array(count * 3), 3)
  const colors = new T.BufferAttribute(new Float32Array(count * 3), 3)
  geo.setAttribute('position', positions)
  geo.setAttribute('color', colors)
  const sprite = new T.PointsMaterial({
    size: 0.045,
    vertexColors: true,
    transparent: true,
    blending: T.AdditiveBlending,
    depthWrite: false,
  })
  sprite.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <color_fragment>',
      `
      #include <color_fragment>
      float r=length(gl_PointCoord-.5);
      diffuseColor.rgb *= 2.5;
      diffuseColor.a*=1.-smoothstep(.06,.49,r);
    `
    )
  }
  const cloud = new T.Points(geo, sprite)
  cloud.frustumCulled = false
  scene.add(cloud)
  const particles = Array.from({ length: count }, () => ({ p: new V(), v: new V(), life: 0 }))
  let cursor = 0
  return {
    burst(pos, color, amount, speed, life, drift = new V()) {
      const c = new T.Color(color)
      for (let i = 0; i < amount; i++) {
        cursor = (cursor + 1) % count
        const bit = particles[cursor]
        bit.p.copy(pos)
        bit.v
          .randomDirection()
          .multiplyScalar(speed * (0.25 + Math.random() * 0.75))
          .add(drift)
        bit.life = life * (0.5 + Math.random() * 0.5)
        colors.setXYZ(cursor, c.r, c.g, c.b)
      }
      colors.needsUpdate = true
    },
    tick(dt) {
      particles.forEach(({ p, v, life }, i) => {
        if (life > 0) {
          particles[i].life -= dt
          p.addScaledVector(v, dt)
          v.y -= dt * 5
          positions.setXYZ(i, p.x, p.y, p.z)
        } else positions.setXYZ(i, 0, -2000, 0)
      })
      positions.needsUpdate = true
    },
  }
}

export function ironHalo(scene) {
  const rand = rng(826),
    count = 1450,
    dummy = new T.Object3D()
  const motes = new T.InstancedMesh(new T.OctahedronGeometry(1), new T.MeshBasicMaterial(), count)
  const seeds = Array.from({ length: count }, (_, i) => {
    motes.setColorAt(
      i,
      new T.Color([0xff1837, 0xfa3255, 0x070c18, 0x161227, 0x22223b, 0xff8465][Math.floor(rand() * 6)])
    )
    return [rand(), rand() * 7, 0.001 + rand() ** 3 * 0.007, rand() * 0.25 + 0.04]
  })
  motes.frustumCulled = false
  scene.add(motes)
  return (t) => {
    seeds.forEach(([start, phase, size, rate], i) => {
      const u = (start + t * rate * 0.4) % 1,
        a = phase + t * rate * 9 + u * 7
      const sign = i % 2 ? 1 : -1,
        radius = 0.055 + u * 0.28
      const x = sign * (0.375 + u ** 1.8 * 0.92) + Math.sin(a) * radius
      const y = 0.89 + Math.cos(a) * radius + u * (0.24 + rate * 3) - 0.2 * Math.sin(u * 4)
      dummy.position.set(x, y, sign * 0.2 + Math.sin(a * 0.8) * radius)
      dummy.rotation.set(a, a * 0.8, -sign * u)
      dummy.scale.set(size * (1 + u * 2), size, size)
      dummy.updateMatrix()
      motes.setMatrixAt(i, dummy.matrix)
    })
    motes.instanceMatrix.needsUpdate = true
  }
}

export function filament(scene) {
  const mesh = (col, r) => {
    const material =
      r > 1
        ? new T.MeshStandardMaterial({ color: 0x3a414c, metalness: 0.82, roughness: 0.29 })
        : new T.MeshBasicMaterial({ color: new T.Color(col).multiplyScalar(3.1) })
    const m = new T.Mesh(new T.CylinderGeometry(r, r, 1, 9), material)
    scene.add(m)
    return m
  }
  const cord = mesh(0x1c1228, 1.58),
    strand = mesh(0xff3955, 0.76)
  const wire = mesh(0xff4e43, 0.32)
  const cap = new T.Mesh(new T.IcosahedronGeometry(0.18), new T.MeshBasicMaterial({ color: 0xffccc7 }))
  scene.add(cap)
  const bits = new T.InstancedMesh(new T.OctahedronGeometry(), new T.MeshBasicMaterial(), 155)
  bits.frustumCulled = false
  const o = new T.Object3D()
  for (let i = 0; i < 155; i++) bits.setColorAt(i, new T.Color(i % 4 === 0 ? 0xff2244 : 0x17132e))
  scene.add(bits)
  return (from, line, t) => {
    bits.visible = cap.visible = cord.visible = wire.visible = strand.visible = !!line
    if (!line) return
    const to = from.clone().lerp(line.point, Math.min(1, line.age * 18))
    cap.position.copy(to)
    stretch(cord, from, to, 0.024)
    stretch(wire, from, to, 0.026)
    wire.position.add(new V(-0.031, 0, 0).applyQuaternion(cord.quaternion))
    stretch(strand, from, to, 0.021)
    strand.position.add(new V(0.029, 0, 0).applyQuaternion(cord.quaternion))
    for (let i = 0; i < 155; i++) {
      const u = (i / 155 + t * 1.37) % 1,
        r = (0.72 + Math.sin(i * 2.1) * 0.4) * 0.079
      o.position.lerpVectors(from, to, u)
      const a = u * 89 + t * 12
      o.position.add(new V(Math.cos(a) * r, 0, Math.sin(a) * r).applyQuaternion(cord.quaternion))
      o.rotation.copy(cord.rotation)
      o.scale.set(0.023, 0.1, 0.023)
      o.updateMatrix()
      bits.setMatrixAt(i, o.matrix)
    }
    bits.instanceMatrix.needsUpdate = true
  }
}

// A short ribbon follows the two edges of the actual blade. Previous samples
// stay in world space while the weapon moves, then fade as the dust disperses.
export function bladeTrace(scene) {
  const count = 12,
    strip = new T.BufferGeometry(),
    indices = []
  const position = new T.BufferAttribute(new Float32Array(count * 6), 3)
  const age = new T.BufferAttribute(new Float32Array(count * 2), 1)
  for (let i = 0; i < count * 2 - 2; i += 2) indices.push(i, i + 1, i + 2, i + 1, i + 2, i + 3)
  strip.setAttribute('position', position)
  strip.setAttribute('age', age)
  strip.setIndex(indices)
  const trail = new T.Mesh(
    strip,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      blending: T.AdditiveBlending,
      vertexShader: `attribute float age; varying vec2 coord;void main(){
      coord=vec2(float(gl_VertexID%2),age);
      gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 coord;void main(){
      float edge=pow(coord.x,7.);
      gl_FragColor=vec4(1.72,.015+.15*edge,.071+.11*edge,(.16*coord.x+.63*edge)*pow(1.-coord.y,2.));
    }`,
    })
  )
  trail.frustumCulled = false
  scene.add(trail)
  const samples = []
  return (blade, t) => {
    if (blade.visible)
      samples.unshift({
        t,
        root: blade.localToWorld(new V(0, 0, -0.19)),
        tip: blade.localToWorld(new V(0, 0, -1.16)),
      })
    while (samples.length && (samples.length > count || t - samples.at(-1).t > 0.154 || samples.at(-1).t > t))
      samples.pop()
    trail.visible = samples.length > 1
    if (!trail.visible) return
    samples.forEach(({ t: start, root, tip }, i) => {
      root.toArray(position.array, i * 6)
      tip.toArray(position.array, i * 6 + 3)
      age.array[i * 2] = age.array[i * 2 + 1] = (t - start) / 0.154
    })
    position.needsUpdate = age.needsUpdate = true
    strip.setDrawRange(0, (samples.length - 1) * 6)
  }
}

export function audioSystem() {
  let ctx,
    master,
    wind,
    active = true
  function init() {
    if (ctx) {
      ctx.resume()
      return
    }
    ctx = new AudioContext()
    master = ctx.createGain()
    master.connect(ctx.destination)
    master.gain.value = active ? 0.34 : 0
    const src = ctx.createBufferSource(),
      filter = ctx.createBiquadFilter()
    const b = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate)
    const data = b.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
    src.buffer = b
    src.loop = true
    wind = ctx.createGain()
    wind.gain.value = 0
    filter.type = 'lowpass'
    filter.frequency.value = 730
    src.connect(filter).connect(wind).connect(master)
    src.start()
  }
  function sound(key) {
    if (!ctx || !active) return
    const [a, b, duration, type, amount] = {
      catch: [170, 1310, 0.145, 'triangle', 0.38],
      leap: [216, 564, 0.17, 'sine', 0.27],
      fire: [620, 61, 0.097, 'sawtooth', 0.17],
      blade: [1330, 82, 0.27, 'triangle', 0.48],
      hurt: [110, 29, 0.21, 'sawtooth', 0.32],
      down: [232, 931, 0.23, 'sine', 0.33],
      arrival: [994, 994, 0.51, 'sine', 0.23],
      click: [466, 699, 0.13, 'sine', 0.3],
      land: [105, 25, 0.17, 'triangle', 0.48],
    }[key]
    const osc = ctx.createOscillator(),
      gain = ctx.createGain(),
      now = ctx.currentTime
    osc.type = type
    osc.frequency.setValueAtTime(a, now)
    osc.frequency.exponentialRampToValueAtTime(b, now + duration)
    gain.gain.setValueAtTime(amount, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration)
    osc.connect(gain).connect(master)
    osc.start()
    osc.stop(now + duration)
  }
  return {
    init,
    sound,
    wind(speed) {
      if (wind) wind.gain.setTargetAtTime(Math.min(0.53, speed ** 2 * 0.00035), ctx.currentTime, 0.09)
    },
    toggle() {
      active = !active
      init()
      master.gain.value = active ? 0.34 : 0
      sound('click')
      return active
    },
  }
}
