import * as T from 'three'
import { poseTitle, walk } from './actors.js'
import { rides } from './rides.js'
import { researcher } from './witness.js'
import { coats, equip, pose } from './troops.js'

export function gallery(models, environment, back, renderer, assets) {
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(35, 1, 0.07, 100)
  scene.environment = environment
  scene.environmentIntensity = 0.64
  const $ = (id) => document.getElementById(id)
  // Aircraft hover on the turntable. Each entry gives distance, height and lift.
  const hover = (name, scale, y) => {
    const o = models.gear[name]()
    const holder = new T.Group()
    o.scale.setScalar(scale)
    o.position.y = y
    o.traverse((part) => {
      // Outdoor paint values, brought down to studio lighting.
      if (!part.isMesh || !/Ceramic|Steel|Olive/.test(part.material.name)) return
      part.material = part.material.clone()
      part.material.color.multiplyScalar(0.4)
      part.material.envMapIntensity = 0.7
    })
    holder.add(o)
    holder.userData.spin = o.spin
    return holder
  }
  // A vehicle with its finish to choose. The van and the truck shrink to fit the turntable.
  const ride = (name, color, distance = 6.85, height = 0.63, scale = 1) => {
    const o = models.fleet.display(name, color),
      holder = new T.Group(),
      { width, length } = rides.find((r) => r.name === name)
    o.scale.setScalar(scale)
    holder.add(o)
    holder.userData.enamel = o.userData.enamel
    const foot = [width * 0.55 * scale, length * 0.533 * scale]
    return [holder, { kind: 'ride', distance, height, foot }]
  }
  const craft = (name, scale, lift, distance, height, size) => [
    hover(name, scale, lift),
    { kind: 'craft', distance, height, foot: [size, size] },
  ]
  // People stand on the turntable. What they do there is up to `act`.
  const person = (obj, act = (t) => walk(obj, t, 0.04)) => [
    obj,
    { kind: 'person', distance: 4.32, height: 1.02, foot: [0.44, 0.38], act },
  ]
  const suit = models.actor('hero'),
    duelist = models.actor('merc', coats.duelist)
  equip(duelist, 'duelist', models.gear)
  const stance = (t) => {
    poseTitle(suit, t)
    suit.rotation.y = 0
    suit.j.legR.rotation.set(0.07, 0, 0.159)
    suit.j.legL.rotation.set(0.042, 0, -0.159)
    suit.j.shinR.rotation.x = suit.j.shinL.rotation.x = -0.094
    suit.j.footR.rotation.z = -0.159
    suit.j.footL.rotation.z = 0.159
    suit.position.y = -0.011
  }
  const two = (n) => String(n).padStart(2, '0')
  const items = [
    ['APEX R', 'HYPERCAR', ...ride('Apex', 0xfe4106)],
    ['NOVA GT', 'GRAND TOURER', ...ride('Nova', 0x22a2bc)],
    ['LUMEN', 'CITY POD', ...ride('Lumen', 0xeae8e3, 6.1, 0.74)],
    ['VANTA', 'ELECTRIC LIFTBACK', ...ride('Vanta', 0x5039ad, 7, 0.66)],
    ['PORTER', 'DELIVERY VAN', ...ride('Porter', 0xfe4106, 8.3, 0.98, 0.94)],
    ['GOLIATH', 'HYDROGEN HAULER', ...ride('Goliath', 0x22a2bc, 9.7, 1.08, 0.82)],
    ['MAGNA-MAN', 'IRON DUST SUIT', ...person(suit, stance)],
    ['MERCENARY', 'INTERDICTION UNIT', ...person(models.actor('merc'))],
    ['DUELIST', 'WHITE BLADE', ...person(duelist, (t) => pose(duelist, 'duelist', t))],
    ['COURIER', 'NEW MERIDIAN', ...person(models.actor('courier', 0xc51832))],
    ['CIVILIAN', 'NEW MERIDIAN', ...person(models.actor('local', 0xcb690c))],
    ['EXECUTIVE', 'NEW MERIDIAN', ...person(models.actor('executive', 0x68547b))],
    ['ENGINEER', 'NEW MERIDIAN', ...person(models.actor('engineer', 0xde6a37))],
    ['KESTREL', 'PRIVATE HOVERCAR', ...craft('Spinner', 0.9, 0.42, 6.6, 0.85, 1.5)],
    ['WASP', 'HUNTER DRONE', ...craft('Drone', 1.3, 1.15, 4.4, 1.1, 1.1)],
    ['WARDEN', 'HALCYON GUNSHIP', ...craft('Warden', 0.34, 1.75, 8.4, 1.6, 2.3)],
    ['WHISTLEBLOWER', 'DR. ELIAS WREN', ...person(researcher(models))],
    ['WATCHER', 'HALCYON LIGHTNING EYE', ...craft('Eye', 0.85, 1.25, 5.2, 1.2, 1.1)],
    ['SOLDIER', 'HALCYON WAR MACHINE', ...craft('Soldier', 0.36, 0.21, 8, 1.35, 1.25)],
  ].map(([name, kind, ...rest], i, all) => [
    name,
    `${two(i + 1)} / ${two(all.length)}     ·     ${kind}`,
    ...rest,
  ])
  scene.background = new T.Color(0x0c1321)
  scene.fog = new T.FogExp2(0x101c30, 0.017)
  const stage = new T.Group()
  scene.add(stage)
  const reflected = new T.PerspectiveCamera()
  const mirror = new T.WebGLRenderTarget(880, 512, {
    type: renderer.extensions.has('EXT_color_buffer_float') ? T.HalfFloatType : T.UnsignedByteType,
  })
  const mat = new T.ShaderMaterial({
    uniforms: {
      reflection: { value: mirror.texture },
      granite: { value: assets.concrete },
      bump: { value: assets.concreteNormal },
      foot: { value: new T.Vector2() },
      turn: { value: 0 },
    },
    vertexShader:
      'varying vec3 pos;varying vec4 clip;void main(){pos=position;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);clip=gl_Position;}',
    fragmentShader: `
      varying vec3 pos;varying vec4 clip;uniform sampler2D granite,bump,reflection;
      uniform vec2 foot;
      uniform float turn;
      void main(){
        vec2 p=pos.xz;
        vec2 q=abs(mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*p)/foot;
        float shadow=smoothstep(.65,1.35,max(q.x,q.y));
        if(foot.x<1.) shadow=1.-exp(-dot(p,p)*9.);

        float r=length(p);
        float angle=atan(p.y,p.x);
        float floorMask=1.-smoothstep(3.7,13.,r);
        float spec=texture2D(granite,p*.325).r;
        vec2 n=texture2D(bump,p*.325).rg-.5;
        vec3 pool=vec3(.022,.035,.059)*exp(-.037*r*r);
        pool+=vec3(.006,.078,.118)*exp(-.52*abs(p.x-3.));
        pool+=vec3(.092,.009,.023)*exp(-.67*abs(p.x+3.));
        vec2 v=(clip.xy/clip.w)*vec2(.5,-.5)+.5;
        vec2 uv=v+n*.026+vec2(0.,.003);
        vec3 reflected=(texture2D(reflection,uv).rgb*2.+texture2D(reflection,uv+vec2(.001,.006)).rgb+texture2D(reflection,uv-vec2(.001,.006)).rgb)*.25;
        vec3 c=pool*(.36+.82*spec)*(.065+.935*shadow);
        c+=reflected*(.11+.08*shadow)*smoothstep(.02,.16,v.y);
        float edge=max(.002,fwidth(r));
        float rim=1.-smoothstep(.002,.009+edge,abs(r-3.42));
        float rim2=1.-smoothstep(.004,.018+edge,abs(r-3.53));
        float ticks=step(.76,cos(180.*angle))*smoothstep(3.26,3.29,r)*(1.-smoothstep(3.36,3.38,r));
        c+=vec3(.19,.364,.53)*(rim*.18+rim2*step(-.65,sin(6.*angle))*.77+ticks*.42);
        c+=vec3(.013,.064,.121)*exp(-abs(r-3.53)*6.);
        c=mix(vec3(.0036765,.0069954,.0152085),c,floorMask);
        gl_FragColor=vec4(c,1.);
      }`,
  })
  const floor = new T.Mesh(new T.PlaneGeometry(130, 130).rotateX(-Math.PI / 2), mat)
  scene.add(floor, new T.HemisphereLight(0xd9e7ff, 0x4a405e, 1.2))
  function lamp(color, power, x, y, z) {
    const light = new T.DirectionalLight(color, power)
    light.position.set(x, y, z)
    scene.add(light)
    if (z > 0) {
      light.castShadow = true
      light.shadow.mapSize.set(1536, 1536)
      Object.assign(light.shadow.camera, {
        left: -3.6,
        right: 3.6,
        bottom: -3.6,
        top: 3.6,
        near: 0.25,
        far: 14,
      })
      light.shadow.normalBias = 0.004
      light.shadow.bias = -0.00017
      light.shadow.radius = 2
    }
  }
  for (const [, , obj] of items)
    obj.traverse((o) => {
      if (o.isMesh) o.castShadow = o.receiveShadow = true
    })
  lamp(0xfff6ea, 2.6, 2, 5, 1)
  lamp(0x4ce8ff, 3.5, 3, 2, -4)
  lamp(0xff5936, 3.2, -4, 2, -2)
  let index = 0,
    turn,
    zoom,
    idle,
    drag = null,
    elevation = 0
  const paint = document.createElement('div')
  paint.id = 'finishes'
  paint.setAttribute('role', 'group')
  paint.setAttribute('aria-label', 'Showroom paint')
  const finishes = [
    ['Ember', 0xfe4106],
    ['Lagoon', 0x22a2bc],
    ['Pearl', 0xeae8e3],
    ['Violet', 0x5039ad],
    ['Graphite', 0x20242f],
  ]
  function repaint(index, code) {
    items[index][2].userData.enamel.color.setHex(code)
    for (const button of paint.children) button.setAttribute('aria-pressed', Number(button.value) === code)
  }
  for (const [name, color] of finishes) {
    const button = document.createElement('button')
    button.title = name
    button.setAttribute('aria-label', name)
    button.value = color
    button.style.setProperty('--paint', '#' + color.toString(16).padStart(6, '0'))
    button.onclick = () => repaint(index, color)
    paint.appendChild(button)
  }
  $('gallery').appendChild(paint)
  function select(i) {
    index = (i + items.length) % items.length
    const [name, label, obj, view] = items[index],
      car = view.kind === 'ride'
    $('modelName').textContent = name
    $('modelLabel').textContent = label
    paint.hidden = !car
    if (car) repaint(index, obj.userData.enamel.color.getHex())
    stage.clear()
    stage.add(obj)
    turn = car ? Math.PI + 0.92 : Math.PI - 0.44
    mat.uniforms.foot.value.set(...view.foot)
    elevation = 0
    zoom = 1
    idle = 2
  }
  $('prevModel').onclick = () => select(index - 1)
  $('nextModel').onclick = () => select(index + 1)
  $('closeGallery').onclick = back
  const panel = $('gallery')
  panel.onpointerdown = (e) => {
    if (!e.target.closest('button')) {
      drag = [e.clientX, e.clientY]
      panel.setPointerCapture(e.pointerId)
    }
  }
  panel.onpointermove = (e) => {
    if (drag === null) return
    turn += (e.clientX - drag[0]) * 0.009
    elevation = T.MathUtils.clamp(elevation + (e.clientY - drag[1]) * 0.003, -0.14, 1.05)
    drag = [e.clientX, e.clientY]
    idle = 4
  }
  panel.onpointerup = panel.onpointercancel = panel.onpointerleave = () => (drag = null)
  panel.onwheel = (e) => {
    zoom = T.MathUtils.clamp(zoom + e.deltaY * 0.00065, 0.49, 1.38)
  }
  return {
    scene,
    camera,
    open() {
      select(0)
    },
    step(dir) {
      select(index + dir)
    },
    update(t, dt) {
      const [, , obj, { kind, distance, height, act }] = items[index],
        standing = kind === 'person'
      act?.(t)
      if (kind === 'craft') {
        obj.position.y = Math.sin(t * 1.3) * 0.05
        obj.userData.spin?.(dt)
      }
      idle -= dt
      if (idle <= 0 && drag === null) turn += dt * 0.14
      stage.rotation.y = turn
      mat.uniforms.turn.value = turn
      camera.aspect = innerWidth / innerHeight
      const d = distance * zoom * Math.max(1, (standing ? 0.87 : 1.63) / camera.aspect)
      const h = height + (standing ? Math.max(0, 1 - zoom) * 0.895 : 0)
      const angle = elevation + (standing ? 0.06 : 0.2)
      camera.position.set(0, Math.max(0.19, h + d * Math.sin(angle)), d * Math.cos(angle))
      camera.lookAt(0, h, 0)
      camera.updateProjectionMatrix()
      reflected.copy(camera)
      reflected.position.y *= -1
      reflected.lookAt(0, -h, 0)
      floor.visible = false
      const bg = scene.background
      scene.background = null
      renderer.setRenderTarget(mirror)
      renderer.clear()
      renderer.render(scene, reflected)
      scene.background = bg
      floor.visible = true
    },
  }
}
