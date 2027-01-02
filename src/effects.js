import * as T from 'three'
import { rng } from './city.js'
import { clamp } from './motion.js'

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
export function bladeTrace(
  scene,
  [body, glow, heart] = [
    [1.72, 0.015, 0.071],
    [0, 0.15, 0.11],
    [0.16, 0.63],
  ]
) {
  // A frame's worth of a fast cut is a wide angle, so draw a curve through them.
  const samples = [],
    fine = 5,
    count = 12 * fine,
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
      uniforms: {
        body: { value: new V(...body) },
        glow: { value: new V(...glow) },
        heart: { value: new T.Vector2(...heart) },
      },
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      blending: T.AdditiveBlending,
      vertexShader: `attribute float age; varying vec2 coord;void main(){
      coord=vec2(float(gl_VertexID%2),age);
      gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 coord;uniform vec3 body,glow;uniform vec2 heart;void main(){
      float edge=pow(clamp(coord.x,0.,1.),7.);
      gl_FragColor=vec4(body+glow*edge,(heart.x*coord.x+heart.y*edge)*pow(clamp(1.-coord.y,0.,1.),2.));
    }`,
    })
  )
  trail.frustumCulled = false
  scene.add(trail)
  const point = new V()
  const curve = (key, i, u, to, at) => {
    const pick = (k) => samples[clamp(k, 0, samples.length - 1)][key]
    const [a, b, c, d] = [pick(i - 1), pick(i), pick(i + 1), pick(i + 2)]
    for (const axis of ['x', 'y', 'z'])
      point[axis] =
        b[axis] +
        0.5 *
          u *
          (c[axis] -
            a[axis] +
            u *
              (2 * a[axis] -
                5 * b[axis] +
                4 * c[axis] -
                d[axis] +
                u * (3 * (b[axis] - c[axis]) + d[axis] - a[axis])))
    point.toArray(to, at)
  }
  return (blade, t) => {
    if (blade.visible && blade.userData.edge !== false)
      samples.unshift({
        t,
        root: blade.localToWorld(new V(0, 0, -0.19)),
        tip: blade.localToWorld(new V(0, 0, -1.16)),
      })
    while (samples.length && (samples.length > 12 || t - samples.at(-1).t > 0.154 || samples.at(-1).t > t))
      samples.pop()
    trail.visible = samples.length > 1
    if (!trail.visible) return
    const pieces = (samples.length - 1) * fine
    for (let n = 0; n <= Math.min(pieces, count - 1); n++) {
      const i = Math.min(samples.length - 2, Math.floor(n / fine)),
        u = n / fine - i
      curve('root', i, u, position.array, n * 6)
      curve('tip', i, u, position.array, n * 6 + 3)
      const start = samples[i].t + (samples[i + 1].t - samples[i].t) * u
      age.array[n * 2] = age.array[n * 2 + 1] = (t - start) / 0.154
    }
    position.needsUpdate = age.needsUpdate = true
    strip.setDrawRange(0, Math.min(pieces, count - 1) * 6)
  }
}

// An expanding ring of displaced dust: flat for a slam, facing travel in air.
export function shockwave(scene) {
  const pool = Array.from({ length: 6 }, () => {
    const mesh = new T.Mesh(
      new T.PlaneGeometry(2, 2),
      new T.ShaderMaterial({
        uniforms: { age: { value: 0 }, tint: { value: new T.Color() } },
        transparent: true,
        depthWrite: false,
        side: T.DoubleSide,
        blending: T.AdditiveBlending,
        vertexShader:
          'varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: `varying vec2 p;uniform float age;uniform vec3 tint;void main(){
          float r=length(p),a=atan(p.y,p.x);
          float edge=1.-pow(1.-age,2.4);
          float grit=.65+.35*sin(a*37.+sin(a*11.)*4.);
          float w=exp(-abs(r-edge)*mix(34.,15.,age))*grit;
          gl_FragColor=vec4(tint*w*2.6*(1.-age),1.);}`,
      })
    )
    mesh.visible = false
    scene.add(mesh)
    return { mesh, life: 0, span: 1 }
  })
  let cursor = 0
  const show = (p, color, radius, span, facing) => {
    const o = pool[(cursor = (cursor + 1) % pool.length)]
    o.life = o.span = span
    o.mesh.visible = true
    o.mesh.position.copy(p)
    o.mesh.scale.setScalar(radius)
    o.mesh.material.uniforms.tint.value.setHex(color)
    if (facing) o.mesh.lookAt(p.clone().add(facing))
    else o.mesh.rotation.set(-Math.PI / 2, 0, 0)
  }
  show.tick = (dt) => {
    for (const o of pool) {
      if (!o.mesh.visible) continue
      o.life -= dt
      o.mesh.material.uniforms.age.value = Math.min(1, 1 - o.life / o.span)
      if (o.life <= 0) o.mesh.visible = false
    }
  }
  return show
}

// Lightning. A bolt is a jagged chain of thin rods with a few side branches, torn
// into a new shape many times a second. The faint copy is drawn over everything,
// so a charge behind a building can still be seen coming.
export function lightning(scene) {
  const limit = 420
  const layer = (gain, opacity, through) => {
    const mesh = new T.InstancedMesh(
      new T.CylinderGeometry(1, 1, 1, 5, 1, true),
      new T.MeshBasicMaterial({
        color: new T.Color(0.62, 0.72, 1).multiplyScalar(gain),
        transparent: true,
        opacity,
        blending: T.AdditiveBlending,
        depthWrite: false,
        depthTest: !through,
      }),
      limit
    )
    mesh.frustumCulled = false
    mesh.count = 0
    scene.add(mesh)
    return mesh
  }
  const bright = layer(6.5, 0.95, false),
    faint = layer(2.2, 0.3, true)
  const bolts = []
  const rod = new T.Object3D()
  const jitter = () => Math.random() - 0.5
  function chain(from, to, swing, count) {
    const points = [from.clone()],
      reach = from.distanceTo(to)
    for (let i = 1; i < count; i++) {
      const u = i / count,
        k = swing * reach * Math.sin(Math.PI * u) ** 0.6
      points.push(
        from
          .clone()
          .lerp(to, u)
          .add(new V(jitter() * k, jitter() * k, jitter() * k))
      )
    }
    points.push(to.clone())
    return points
  }
  function shape(b) {
    const reach = b.from.distanceTo(b.to)
    const main = chain(b.from, b.to, b.swing, clamp(Math.round(reach / 1.7), 4, 26))
    b.rods = main.slice(1).map((p, i) => [main[i], p, 1])
    for (let i = 0; i < b.forks; i++) {
      const at = 1 + Math.floor(Math.random() * (main.length - 2))
      const way = b.to
        .clone()
        .sub(b.from)
        .multiplyScalar(0.1 + Math.random() * 0.1)
      const side = new V().randomDirection().multiplyScalar(way.length() * 0.9)
      const fork = chain(main[at], main[at].clone().add(way).add(side), 0.16, 5)
      for (let k = 1; k < fork.length; k++) b.rods.push([fork[k - 1], fork[k], 0.5 * (1 - k / 7)])
    }
  }
  return {
    // With less flashing a bolt keeps one shape and stays dim.
    calm: false,
    // `life` of 0 shows it for this one frame, so call it again in the next.
    bolt(from, to, { life = 0, girth = 0.03, swing = 0.07, forks = 0, ghost = 1 } = {}) {
      if (bolts.length > 40) return
      const b = { from: from.clone(), to: to.clone(), life, span: life, girth, swing, forks, ghost, torn: 0 }
      shape(b)
      bolts.push(b)
    },
    tick(dt) {
      let n = 0,
        m = 0
      const put = (mesh, i, [from, to, k], girth) => {
        rod.position.lerpVectors(from, to, 0.5)
        const d = to.clone().sub(from)
        rod.scale.set(girth * k, d.length() * 1.04, girth * k)
        rod.quaternion.setFromUnitVectors(axis, d.normalize())
        rod.updateMatrix()
        mesh.setMatrixAt(i, rod.matrix)
      }
      for (let i = bolts.length - 1; i >= 0; i--) {
        const b = bolts[i]
        const k = b.span ? Math.max(0, b.life / b.span) : 1
        for (const one of b.rods) {
          if (n < limit) put(bright, n++, one, b.girth * (0.25 + 0.75 * k))
          if (b.ghost && m < limit) put(faint, m++, one, b.girth * b.ghost * k)
        }
        b.life -= dt
        b.torn += dt
        if (b.life <= 0) bolts.splice(i, 1)
        else if (b.torn > 0.045 && !this.calm) {
          b.torn = 0
          shape(b)
        }
      }
      bright.material.opacity = this.calm ? 0.35 : 0.95
      for (const [mesh, count] of [
        [bright, n],
        [faint, m],
      ]) {
        mesh.count = count
        mesh.visible = count > 0
        if (count) mesh.instanceMatrix.needsUpdate = true
      }
    },
    clear() {
      bolts.length = 0
      this.tick(0)
    },
  }
}
