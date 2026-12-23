import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { rng } from './city.js'
import { mood, lightGLSL } from './mood.js'
import { solid } from './motion.js'
import { movers } from './movers.js'

const V = T.Vector3
// Layers over each street. The lowest clears the gateways and the highest
// shopping level, and the avenue keeps its first grip points free.
const layers = [62, 74, 90, 112]

export function flights() {
  const random = rng(4711),
    list = []
  for (const across of [false, true])
    for (let i = -5; i <= 5; i++)
      for (const [n, y] of layers.entries())
        for (const s of [-1, 1]) {
          if (random() < 0.2 + n * 0.07) continue
          // The Arcology stands across these two streets.
          if (y < 150 && i * 52 === (across ? -52 : -156)) continue
          const count = n < 2 ? 4 : 3,
            speed = 15 + n * 5 + random() * 4
          for (let j = 0; j < count; j++)
            list.push({
              across,
              s,
              lane: i * 52 + s * (3.4 + n * 0.5),
              y: y + (across ? 5.5 : 0) + s * 1.1,
              speed,
              offset: (j / count + random() * 0.17) * 700,
              heavy: random() < 0.24,
              paint: Math.floor(random() * 6),
            })
        }
  return list
}
export function fly(c, t, out) {
  const u = (((t * c.speed + c.offset) % 700) - 350) * c.s
  return out.set(c.across ? u : c.lane, c.y + Math.sin(t * 0.7 + c.offset) * 0.35, c.across ? c.lane : u)
}

export function skylife(scene, city, assets, material) {
  const { kit, ad } = assets
  const cars = flights()
  const pool = (geometry, mat, count) => {
    const m = new T.InstancedMesh(geometry, mat, count)
    m.frustumCulled = false
    m.count = 0
    scene.add(m)
    return m
  }
  const colored = (geometry, hex, gain = 1) => {
    const c = new T.Color(hex).multiplyScalar(gain)
    const data = new Float32Array(geometry.attributes.position.count * 3)
    for (let i = 0; i < data.length; i += 3) c.toArray(data, i)
    geometry.setAttribute('color', new T.BufferAttribute(data, 3))
    return geometry
  }
  // Beyond 150 m a vehicle is a body, two headlamps and a tail bar.
  const speck = mergeGeometries([
    colored(new T.BoxGeometry(1.9, 0.8, 5).translate(0, 0.5, 0), 0x3b4552),
    colored(new T.BoxGeometry(1.5, 0.24, 0.3).translate(0, 0.45, -2.6), 0xdff1ff, 5),
    colored(new T.BoxGeometry(1.5, 0.2, 0.3).translate(0, 0.6, 2.6), 0xff1830, 5),
  ])
  const near = [pool(kit.Spinner, material, 120), pool(kit.Hauler, material, 70)],
    far = pool(speck, material, cars.length)
  const matrix = new T.Matrix4(),
    at = new V(),
    sphere = new T.Sphere(at, 6),
    frustum = new T.Frustum(),
    vp = new T.Matrix4()
  const decks = movers(city.boxes, 7)

  // Two airships circle above the towers. Both flanks run live campaigns.
  const ships = [0, 1].map((i) => {
    const hull = pool(kit.Airship, material, 1)
    hull.count = 1
    const screens = new T.Group()
    for (const s of [-1, 1]) {
      const g = new T.PlaneGeometry(26, 8.4)
      const uv = g.attributes.uv
      for (let k = 0; k < 4; k++) uv.setXY(k, uv.getX(k), 0.36 + uv.getY(k) * 0.16)
      const panel = new T.Mesh(
        g,
        new T.ShaderMaterial({
          uniforms: {
            ...mood,
            ad: { value: ad },
            time: { value: 0 },
            first: { value: (i * 2 + (s > 0 ? 1 : 0)) % 4 },
          },
          vertexShader:
            'varying vec2 q;varying vec3 world;void main(){q=uv;vec4 w=modelMatrix*vec4(position,1.);world=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
          fragmentShader: `
            varying vec2 q;varying vec3 world;uniform sampler2D ad;uniform float time,first;
            ${lightGLSL}
            void main(){
              float beat=time*.11,page=mod(first+floor(beat),4.);
              // Slices of the next poster slide across the current one.
              float turn=smoothstep(.86,1.,fract(beat)+.08*sin(floor(q.y*60.)));
              page=mod(page+step(q.x,turn),4.);
              vec3 c=texture2D(ad,vec2((page+.02+.96*q.x)*.25,q.y)).rgb;
              vec2 px=fract(q*vec2(26.,52.)*8.)-.5;
              c*=1.45*(.82+.18*step(abs(px.y),.36));
              vec3 v=world-cameraPosition;
              gl_FragColor=vec4(mix(c,haze(normalize(v),world.y),fogAt(length(v))*.85),1.);
            }`,
        })
      )
      panel.rotation.y = (s * Math.PI) / 2
      panel.position.set(s * 9.19, 0.6, -4)
      screens.add(panel)
    }
    scene.add(screens)
    const boxes = movers(city.boxes, 1)
    boxes[0].attach = true
    return { hull, screens, box: boxes[0], phase: i * Math.PI, radius: 150 + i * 45, height: 214 + i * 24 }
  })

  // Light sculptures. The mesh swims in the vertex stage, along its own length.
  const time = { value: 0 }
  const beam = (length, wave, pace) =>
    new T.ShaderMaterial({
      uniforms: { ...mood, time },
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      blending: T.AdditiveBlending,
      vertexShader: `
        uniform float time;varying vec3 tint,world,nor;varying float along;
        void main(){
          vec3 p=position;
          float u=clamp((p.z+${(length / 2).toFixed(2)})/${length.toFixed(2)},0.,1.4);
          float seed=instanceMatrix[3].x*.0137+instanceMatrix[3].z*.0071+float(gl_InstanceID)*1.7;
          float phase=u*4.6-time*${pace.toFixed(2)}+float(gl_InstanceID)*1.9;
          float bend=sin(phase)*u*u*${wave.toFixed(2)};
          ${wave > 1 ? 'p.y+=bend;' : 'p.x+=bend;'}
          vec4 w=instanceMatrix*vec4(p,1.);
          // An occasional tear in the projection, a few centimetres wide.
          float tear=step(.985,sin(time*1.3+seed*40.))*step(.6,sin(w.y*2.+time*30.));
          w.x+=tear*.7;
          world=w.xyz;nor=normalize(mat3(instanceMatrix)*normal);tint=color;along=u;
          gl_Position=projectionMatrix*viewMatrix*w;
        }`,
      fragmentShader: `
        uniform float time;varying vec3 tint,world,nor;varying float along;
        ${lightGLSL}
        void main(){
          vec3 v=world-cameraPosition;float d=length(v);
          float rim=pow(max(0.,1.-abs(dot(normalize(nor),v/d))),1.7);
          float size=fwidth(world.y);
          float scan=mix(1.,.55+.45*sin(world.y*26.-time*5.),1.-smoothstep(.05,.16,size));
          float sweep=smoothstep(.93,1.,sin(world.y*.35-time*1.1));
          vec3 body=min(tint,vec3(1.1));
          vec3 c=body*vec3(.62,.82,1.)*(.16+.12*scan)+mix(vec3(.10,.62,.95),body*1.4,.45)*rim*1.35*scan;
          c+=vec3(.25,.9,1.)*sweep*.35;
          c*=mix(.62,1.25,night)*(1.-fogAt(d)*.8)*smoothstep(1.5,9.,d);
          gl_FragColor=vec4(c,1.);
        }`,
    })
  const koi = pool(kit.Koi, beam(4.6, 0.62, 3.1), 14),
    whale = pool(kit.Whale, beam(12, 1.35, 1.15), 1)
  const swim = new T.Object3D(),
    ahead = new V()
  const court = city.plazas[3]
  // Position along a path, sampled twice for a heading.
  function shoal(i, t, out) {
    if (i < 5) {
      const a = t * (0.21 + 0.02 * i) + i * 1.257
      return out.set(
        court.x + Math.cos(a) * (9.5 + i),
        12 + i * 4.4 + Math.sin(t * 0.4 + i) * 2,
        court.z + Math.sin(a) * (9.5 + i)
      )
    }
    // The long run: up the avenue, over the canal, then back above the roofs.
    const u = ((t * 9 + (i - 5) * 17) % 900) / 900
    const z = Math.cos(u * Math.PI * 2) * 262,
      x = Math.sin(u * Math.PI * 2) * 104
    const lift = 1 - Math.exp(-((x / 34) ** 2))
    return out.set(
      (Math.abs(x) < 104 ? x * lift : x) + Math.sin(t * 0.5 + i * 2.3) * 3.4,
      96 + 74 * lift + Math.sin(t * 0.31 + i * 1.7) * 7,
      z + Math.cos(i * 1.9) * 6
    )
  }
  function place(mesh, i, p, q, size) {
    swim.position.copy(p)
    swim.up.set(0, 1, 0)
    // Models face -Z. Object3D.lookAt points +Z at its target.
    swim.lookAt(p.x * 2 - q.x, p.y * 2 - q.y, p.z * 2 - q.z)
    swim.scale.setScalar(size)
    swim.updateMatrix()
    mesh.setMatrixAt(i, swim.matrix)
  }

  // Rooftop searchlights come up as the sun goes down.
  const lamps = [
    [-156, 146, -52],
    [78, 172, -78],
    [234, 129, -78],
    [-78, 140, 234],
    [286, 147, 130],
    [130, 160, -130],
  ]
  const cone = new T.CylinderGeometry(9, 0.5, 190, 24, 1, true).translate(0, 95, 0)
  const rays = new T.InstancedMesh(
    cone,
    new T.ShaderMaterial({
      uniforms: { ...mood, time },
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      blending: T.AdditiveBlending,
      vertexShader:
        'varying vec3 n,w;varying float u;void main(){u=uv.y;vec4 p=instanceMatrix*vec4(position,1.);w=p.xyz;n=normalize(mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*p;}',
      fragmentShader:
        'uniform float night;varying vec3 n,w;varying float u;void main(){float f=pow(abs(dot(n,normalize(w-cameraPosition))),2.2);gl_FragColor=vec4(vec3(.35,.62,1.)*f*pow(max(0.,1.-u),1.6)*.32*night,1.);}',
    }),
    lamps.length
  )
  rays.frustumCulled = false
  scene.add(rays)

  const ranked = []
  let last = 0
  return (camera, t, focus) => {
    time.value = t
    const dt = Math.max(0.001, Math.min(0.1, t - last))
    last = t
    frustum.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse))
    for (const m of near) m.count = 0
    far.count = 0
    ranked.length = 0
    for (const c of cars) {
      fly(c, t, at)
      if (focus) {
        const d = at.distanceToSquared(focus)
        if (d < 34 ** 2) ranked.push([d, c])
      }
      const d = at.distanceToSquared(camera.position)
      if (d > 480 ** 2 || !frustum.intersectsSphere(sphere)) continue
      matrix.makeRotationY(c.across ? (-Math.PI / 2) * c.s : c.s > 0 ? Math.PI : 0).setPosition(at)
      const mesh = d < 150 ** 2 ? near[+c.heavy] : far
      if (mesh.count < mesh.instanceMatrix.count) mesh.setMatrixAt(mesh.count++, matrix)
    }
    for (const m of [...near, far]) if (m.count) m.instanceMatrix.needsUpdate = true
    ranked.sort((a, b) => a[0] - b[0])
    for (const [i, b] of decks.entries()) {
      const c = ranked[i]?.[1]
      if (!c) {
        if (b.y > -400) b.move(0, -500, 0, 1, 1, 1)
        b.velocity.set(0, 0, 0)
        continue
      }
      fly(c, t, at)
      const [w, h, l] = c.heavy ? [2.6, 2.9, 7] : [2.1, 1.35, 5]
      b.move(at.x, at.y + h / 2 - (c.heavy ? 0.15 : 0.2), at.z, c.across ? l : w, h, c.across ? w : l)
      b.velocity.set(c.across ? c.speed * c.s : 0, 0, c.across ? 0 : c.speed * c.s)
    }
    for (const s of ships) {
      const a = s.phase + t * 0.018
      const x = Math.cos(a) * s.radius,
        z = Math.sin(a) * s.radius
      swim.position.set(x, s.height + Math.sin(t * 0.2 + s.phase) * 2, z)
      swim.rotation.set(0, -a + Math.PI, 0)
      swim.scale.setScalar(1)
      swim.updateMatrix()
      s.hull.setMatrixAt(0, swim.matrix)
      s.hull.instanceMatrix.needsUpdate = true
      s.screens.position.copy(swim.position)
      s.screens.rotation.copy(swim.rotation)
      for (const p of s.screens.children) p.material.uniforms.time.value = t
      const c = Math.abs(Math.cos(a)),
        e = Math.abs(Math.sin(a))
      s.box.move(x, swim.position.y, z, 14 + 44 * e, 15, 14 + 44 * c)
      s.box.velocity.set(-Math.sin(a) * s.radius * 0.018, 0, Math.cos(a) * s.radius * 0.018)
    }
    koi.count = koi.instanceMatrix.count
    for (let i = 0; i < koi.count; i++) {
      shoal(i, t, at)
      shoal(i, t + 0.25, ahead)
      // The court shoal goes dark while there is a gunship over it.
      place(koi, i, at, ahead, i < 5 ? (city.alert ? 0.001 : 1.7 + i * 0.16) : 4.4 + (i % 3) * 1.1)
    }
    koi.instanceMatrix.needsUpdate = true
    whale.count = 1
    const w = (u, out) => out.set(Math.sin(u) * 170, 192 + Math.sin(u * 3) * 12, Math.sin(u * 2) * 120 - 40)
    w(t * 0.035, at)
    w(t * 0.035 + 0.02, ahead)
    place(whale, 0, at, ahead, 4.6)
    whale.instanceMatrix.needsUpdate = true
    rays.visible = mood.night.value > 0.03
    if (rays.visible) {
      lamps.forEach(([x, y, z], i) => {
        swim.position.set(x, y, z)
        swim.scale.setScalar(1)
        swim.rotation.set(0.55 * Math.sin(t * 0.23 + i * 2), 0, 0.55 * Math.cos(t * 0.19 + i * 1.3))
        swim.updateMatrix()
        rays.setMatrixAt(i, swim.matrix)
      })
      rays.instanceMatrix.needsUpdate = true
    }
    return dt
  }
}

// Water tanks, dishes, ducting and planting for roofs that carry no landmark.
export function roofscape(city, place) {
  const random = rng(616)
  const add = (name, x, y, z, yaw, w, h, d, k = 1) => {
    place(name, x, y, z, yaw, k, k, k)
    const turn = Math.abs(Math.sin(yaw)) > 0.7
    city.boxes.push(solid(x, y + (h * k) / 2, z, (turn ? d : w) * k, h * k, (turn ? w : d) * k, false))
  }
  for (const b of city.towers) {
    const top = b.hi[1]
    if (b.podium || top >= 60 || city.towers.some((o) => o !== b && o.x === b.x && o.z === b.z && o.y > b.y))
      continue
    if ((b.x === 130 && b.z === -78) || (Math.abs(b.x) === 26 && Math.abs(b.z) < 60)) continue
    if (random() < 0.8) add('Tank', b.x + 8, top, b.z + 7, random() * 6, 3.7, 5.6, 3.7, 0.85 + random() * 0.4)
    if (random() < 0.7) add('Dish', b.x + 8, top, b.z - 8, random() * 6, 2.2, 3.8, 2.2, 1 + random() * 0.6)
    if (random() < 0.45) add('Mast', b.x - 9, top, b.z - 9, random() * 6, 1.4, 15, 1.4)
    if (random() < 0.75) add('Pipes', b.x - 1, top, b.z - 9.5, Math.PI / 2, 2.8, 0.6, 8)
    if (random() < 0.35) add('Planter', b.x, top, b.z + 12, 0, 5.2, 0.9, 1.7)
  }
  for (const b of city.gates)
    for (const s of [-1, 1]) {
      const across = b.w > b.d
      add(
        'Planter',
        b.x + (across ? s * 9 : 0),
        b.hi[1],
        b.z + (across ? 0 : s * 9),
        across ? 0 : Math.PI / 2,
        5.2,
        0.9,
        1.7,
        1.2
      )
    }
  for (const f of city.forms) {
    if (f.name !== 'arcology') continue
    for (let t = 0; t < 6; t++) {
      const half = (86 - t * 7.6) / 2 - 1.9,
        y = f.y + (t + 1) * 5 * 3.15
      for (const s of [-1, 1])
        for (let j = -2; j <= 2; j++) {
          add('Planter', f.x + j * 12.5, y, f.z + s * half, 0, 5.2, 0.9, 1.7)
          add('Planter', f.x + s * half, y, f.z + j * 12.5, Math.PI / 2, 5.2, 0.9, 1.7)
        }
    }
  }
  // Covered market boats, moored clear of every bridge.
  for (let i = -5; i <= 5; i++) {
    const x = i * 52 + 26 + (i % 2) * 5,
      z = 104 + (i % 2 ? 2.4 : -2.4)
    add('Barge', x, -0.35, z, Math.PI / 2, 3.4, 3.9, 13.4, 0.92)
  }
  // One lamp on each corner. The road shader paints the matching pools of light.
  for (let i = -5; i <= 5; i++)
    for (let j = -5; j <= 5; j++)
      for (const s of [-1, 1]) {
        const x = i * 52 + s * 8.2,
          z = j * 52 - s * 8.2
        if (
          city.boxes.some(
            (b) => b.lo[1] < 7 && x > b.lo[0] - 1 && x < b.hi[0] + 1 && z > b.lo[2] - 1 && z < b.hi[2] + 1
          )
        )
          continue
        place('Lamp', x, 0, z, s > 0 ? Math.PI / 2 : -Math.PI / 2)
      }
}
